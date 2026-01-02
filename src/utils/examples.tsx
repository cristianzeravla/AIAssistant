/**
 * Ejemplos avanzados de uso del hook useAssistants
 * Este archivo sirve como referencia para implementar funcionalidades adicionales
 */

'use client'

import { useAssistants } from '@/hooks/useAssistants'
import { Assistant, AssistantInput } from '@/types/assistant'
import { useState } from 'react'

/**
 * Ejemplo 1: Crear un nuevo asistente
 */
export function CreateAssistantExample() {
  const { addAssistant, error } = useAssistants()
  const [isLoading, setIsLoading] = useState(false)

  const handleCreate = async () => {
    setIsLoading(true)
    try {
      const newAssistant: AssistantInput = {
        name: 'Mi Asistente Custom',
        language: 'Español',
        tone: 'Profesional',
        responseLength: {
          short: 25,
          medium: 55,
          long: 20,
        },
        audioEnabled: true,
        rules: 'Este es mi asistente personalizado...',
      }

      await addAssistant(newAssistant)
      // Mostrar mensaje de éxito
      console.log('Asistente creado exitosamente')
    } catch (err) {
      console.error('Error al crear:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <button onClick={handleCreate} disabled={isLoading}>
      {isLoading ? 'Creando...' : 'Crear Asistente'}
    </button>
  )
}

/**
 * Ejemplo 2: Listar y filtrar asistentes
 */
export function FilterAssistantsExample() {
  const { assistants, loading } = useAssistants()

  // Filtrar por idioma
  const spanishAssistants = assistants.filter((a) => a.language === 'Español')

  // Filtrar por tono
  const formalAssistants = assistants.filter((a) => a.tone === 'Formal')

  // Filtrar por audio habilitado
  const withAudio = assistants.filter((a) => a.audioEnabled)

  return (
    <div>
      <h3>Asistentes en Español: {spanishAssistants.length}</h3>
      <h3>Asistentes Formales: {formalAssistants.length}</h3>
      <h3>Asistentes con Audio: {withAudio.length}</h3>
    </div>
  )
}

/**
 * Ejemplo 3: Buscar asistente y editar
 */
export function EditAssistantExample({ assistantId }: { assistantId: string }) {
  const { getAssistantById, updateAssistant } = useAssistants()
  const [isLoading, setIsLoading] = useState(false)

  const handleUpdate = async () => {
    setIsLoading(true)
    try {
      const assistant = getAssistantById(assistantId)
      if (!assistant) throw new Error('Asistente no encontrado')

      // Actualizar tono
      await updateAssistant(assistantId, {
        tone: 'Casual',
        responseLength: {
          ...assistant.responseLength,
          short: 35,
        },
      })

      console.log('Asistente actualizado')
    } catch (err) {
      console.error('Error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <button onClick={handleUpdate} disabled={isLoading}>
      {isLoading ? 'Actualizando...' : 'Cambiar a Casual'}
    </button>
  )
}

/**
 * Ejemplo 4: Estadísticas de asistentes
 */
export function AssistantsStatsExample() {
  const { assistants } = useAssistants()

  const stats = {
    total: assistants.length,
    withAudio: assistants.filter((a) => a.audioEnabled).length,
    byLanguage: {
      español: assistants.filter((a) => a.language === 'Español').length,
      ingles: assistants.filter((a) => a.language === 'Inglés').length,
      portugues: assistants.filter((a) => a.language === 'Portugués').length,
    },
    byTone: {
      formal: assistants.filter((a) => a.tone === 'Formal').length,
      casual: assistants.filter((a) => a.tone === 'Casual').length,
      profesional: assistants.filter((a) => a.tone === 'Profesional').length,
      amigable: assistants.filter((a) => a.tone === 'Amigable').length,
    },
  }

  return (
    <div>
      <p>Total de asistentes: {stats.total}</p>
      <p>Con audio habilitado: {stats.withAudio}</p>
      <p>Español: {stats.byLanguage.español}</p>
      <p>Inglés: {stats.byLanguage.ingles}</p>
      <p>Portugués: {stats.byLanguage.portugues}</p>
    </div>
  )
}

/**
 * Ejemplo 5: Exportar asistentes a JSON
 */
export function ExportAssistantsExample() {
  const { assistants } = useAssistants()

  const handleExport = () => {
    const dataStr = JSON.stringify(assistants, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'assistants-export.json'
    link.click()
  }

  return (
    <button onClick={handleExport}>
      Descargar asistentes ({assistants.length})
    </button>
  )
}

/**
 * Ejemplo 6: Importar asistentes desde JSON
 */
export function ImportAssistantsExample() {
  const { addAssistant } = useAssistants()

  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    try {
      const text = await file.text()
      const data = JSON.parse(text) as AssistantInput[]

      for (const assistant of data) {
        await addAssistant(assistant)
      }

      console.log(`${data.length} asistentes importados`)
    } catch (err) {
      console.error('Error al importar:', err)
    }
  }

  return (
    <input
      type="file"
      accept=".json"
      onChange={handleImport}
      placeholder="Selecciona archivo JSON"
    />
  )
}

/**
 * Ejemplo 7: Validar y normalizar datos
 */
export function ValidateAssistantExample(input: AssistantInput) {
  // Validar nombre
  if (input.name.length < 3) {
    throw new Error('Nombre muy corto')
  }

  if (input.name.length > 100) {
    throw new Error('Nombre muy largo')
  }

  // Validar responseLength
  const { short, medium, long } = input.responseLength
  if (short < 0 || medium < 0 || long < 0) {
    throw new Error('Los valores deben ser positivos')
  }

  if (short + medium + long !== 100) {
    throw new Error('La suma debe ser 100')
  }

  // Normalizar
  return {
    ...input,
    name: input.name.trim(),
    rules: input.rules.trim(),
  }
}

/**
 * Ejemplo 8: Búsqueda avanzada
 */
export function SearchAssistantsExample(query: string) {
  const { assistants } = useAssistants()

  const results = assistants.filter((assistant) => {
    const lowerQuery = query.toLowerCase()
    return (
      assistant.name.toLowerCase().includes(lowerQuery) ||
      assistant.rules.toLowerCase().includes(lowerQuery) ||
      assistant.language.toLowerCase().includes(lowerQuery) ||
      assistant.tone.toLowerCase().includes(lowerQuery)
    )
  })

  return results
}

/**
 * Ejemplo 9: Ordenamiento
 */
export function SortAssistantsExample() {
  const { assistants } = useAssistants()

  // Por nombre (A-Z)
  const byName = [...assistants].sort((a, b) => a.name.localeCompare(b.name))

  // Por fecha de creación (más reciente primero)
  const byDate = [...assistants].sort(
    (a, b) =>
      new Date(b.createdAt || '').getTime() -
      new Date(a.createdAt || '').getTime()
  )

  // Por cantidad de respuestas largas
  const byLongResponses = [...assistants].sort(
    (a, b) => b.responseLength.long - a.responseLength.long
  )

  return { byName, byDate, byLongResponses }
}

/**
 * Ejemplo 10: Duplicar asistente
 */
export function DuplicateAssistantExample(
  sourceId: string
) {
  const { getAssistantById, addAssistant } = useAssistants()

  const handleDuplicate = async () => {
    try {
      const source = getAssistantById(sourceId)
      if (!source) throw new Error('Asistente fuente no encontrado')

      const duplicate: AssistantInput = {
        name: `${source.name} (Copia)`,
        language: source.language,
        tone: source.tone,
        responseLength: { ...source.responseLength },
        audioEnabled: source.audioEnabled,
        rules: source.rules,
      }

      await addAssistant(duplicate)
      console.log('Asistente duplicado exitosamente')
    } catch (err) {
      console.error('Error:', err)
    }
  }

  return (
    <button onClick={handleDuplicate}>
      Duplicar asistente
    </button>
  )
}
