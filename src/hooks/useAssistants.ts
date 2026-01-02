'use client'

import { useState, useEffect, useCallback } from 'react'
import {
  Assistant,
  AssistantInput,
  UseAssistantsReturn,
  INITIAL_ASSISTANTS,
} from '@/types/assistant'

const STORAGE_KEY = 'ai_assistants'

export function useAssistants(): UseAssistantsReturn {
  const [assistants, setAssistants] = useState<Assistant[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  /**
   * Cargar assistants desde LocalStorage al montar el componente
   */
  useEffect(() => {
    const loadAssistants = () => {
      try {
        setLoading(true)
        const stored = localStorage.getItem(STORAGE_KEY)

        if (stored) {
          const parsed = JSON.parse(stored)

          const hasOldIds = Array.isArray(parsed) && parsed.some((a) => typeof a.id === 'string' && a.id.startsWith('asst_'))

          if (hasOldIds) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_ASSISTANTS))
            setAssistants(INITIAL_ASSISTANTS)
          } else {
            if (Array.isArray(parsed)) {
              const needsReassign = parsed.some((a) => !a || !a.id || typeof a.id !== 'string' || a.id.trim() === '')
              if (needsReassign) {
                const reassigned = parsed.map((a: any, idx: number) => ({
                  ...a,
                  id: String(idx + 1),
                  createdAt: a.createdAt || new Date().toISOString(),
                  updatedAt: new Date().toISOString(),
                }))
                localStorage.setItem(STORAGE_KEY, JSON.stringify(reassigned))
                setAssistants(reassigned)
              } else {
                setAssistants(parsed)
              }
            } else {
              setAssistants(parsed)
            }
          }
        } else {
          // Inicializar con datos de ejemplo si no hay datos guardados
          localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_ASSISTANTS))
          setAssistants(INITIAL_ASSISTANTS)
        }

        setError(null)
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : 'Error al cargar los asistentes'
        setError(errorMessage)
        console.error('Error loading assistants:', err)
      } finally {
        setLoading(false)
      }
    }

    loadAssistants()
  }, [])

  /**
   * Agregar un nuevo asistente
   */
  const addAssistant = useCallback(async (input: AssistantInput) => {
    try {
      setError(null)

      // Validaciones básicas
      if (!input.name || input.name.length < 3) {
        throw new Error('El nombre del asistente debe tener al menos 3 caracteres')
      }

      const { short, medium, long } = input.responseLength
      if (short + medium + long !== 100) {
        throw new Error(
          'La suma de short, medium y long en responseLength debe ser 100'
        )
      }

      // Crear nuevo asistente con ID secuencial (numérico en string)
      setAssistants((prev) => {
        const maxId = prev.reduce((m, a) => {
          const n = parseInt(String(a.id), 10)
          return Number.isFinite(n) && !Number.isNaN(n) ? Math.max(m, n) : m
        }, 0)
        const nextId = String(maxId + 1)

        const newAssistant: Assistant = {
          ...input,
          id: nextId,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }

        const updated = [...prev, newAssistant]
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
        return updated
      })
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Error al agregar el asistente'
      setError(errorMessage)
      throw err
    }
  }, [])

  /**
   * Actualizar un asistente existente
   */
  const updateAssistant = useCallback(async (id: string, updates: Partial<Assistant>) => {
    try {
      setError(null)

      // Validar si el asistente existe
      const assistantExists = assistants.some((a) => a.id === id)
      if (!assistantExists) {
        throw new Error(`Asistente con ID ${id} no encontrado`)
      }

      // Validaciones de los updates
      if (updates.name && updates.name.length < 3) {
        throw new Error('El nombre debe tener al menos 3 caracteres')
      }

      if (updates.responseLength) {
        const { short, medium, long } = updates.responseLength
        if (short + medium + long !== 100) {
          throw new Error('La suma de responseLength debe ser 100')
        }
      }

      // Actualizar estado y persistencia
      setAssistants((prev) => {
        const updated = prev.map((a) =>
          a.id === id
            ? {
                ...a,
                ...updates,
                updatedAt: new Date().toISOString(),
              }
            : a
        )
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
        return updated
      })
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Error al actualizar el asistente'
      setError(errorMessage)
      throw err
    }
  }, [assistants])

  /**
   * Eliminar un asistente
   */
  const deleteAssistant = useCallback(async (id: string) => {
    try {
      setError(null)

      // Validar si el asistente existe
      const assistantExists = assistants.some((a) => a.id === id)
      if (!assistantExists) {
        throw new Error(`Asistente con ID ${id} no encontrado`)
      }

      // Actualizar estado y persistencia
      setAssistants((prev) => {
        const updated = prev.filter((a) => a.id !== id)
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated))
        return updated
      })
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Error al eliminar el asistente'
      setError(errorMessage)
      throw err
    }
  }, [assistants])

  /**
   * Obtener un asistente por ID
   */
  const getAssistantById = useCallback(
    (id: string): Assistant | undefined => {
      return assistants.find((a) => a.id === id)
    },
    [assistants]
  )

  /**
   * Limpiar error
   */
  const clearError = useCallback(() => {
    setError(null)
  }, [])

  return {
    assistants,
    loading,
    error,
    addAssistant,
    updateAssistant,
    deleteAssistant,
    getAssistantById,
    clearError,
  }
}
