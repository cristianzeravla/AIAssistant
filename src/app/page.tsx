'use client'

import { useAssistants } from '@/hooks/useAssistants'
import { useTheme } from '@/context/ThemeContext'
import { AssistantCard, AssistantModal } from '@/components'
import { useState } from 'react'
import { Plus, Moon, Sun } from 'lucide-react'
import { Assistant, AssistantInput } from '@/types/assistant'

export default function Home() {
  const { assistants, loading, error, addAssistant, updateAssistant, deleteAssistant } = useAssistants()
  const { theme, toggleTheme } = useTheme()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedAssistant, setSelectedAssistant] = useState<Assistant | null>(null)
  const year = new Date().getFullYear()

  const handleCreateClick = () => {
    setSelectedAssistant(null)
    setIsModalOpen(true)
  }

  const handleEditClick = (assistant: Assistant) => {
    setSelectedAssistant(assistant)
    setIsModalOpen(true)
  }

  const handleSaveAssistant = async (assistantData: AssistantInput) => {
    try {
      if (selectedAssistant) {
        // Editar
        await updateAssistant(selectedAssistant.id, assistantData)
      } else {
        // Crear
        await addAssistant(assistantData)
      }
    } catch (err) {
      console.error('Error al guardar:', err)
      throw err
    }
  }

  const handleDeleteAssistant = async (id: string) => {
    try {
      await deleteAssistant(id)
    } catch (err) {
      console.error('Error al eliminar:', err)
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header Skeleton */}
          <div className="flex items-center justify-between mb-12">
            <div>
              <div className="h-10 bg-gray-200 dark:bg-gray-800 rounded-lg w-64 mb-4 skeleton"></div>
              <div className="h-5 bg-gray-200 dark:bg-gray-800 rounded-lg w-96 skeleton"></div>
            </div>
            <div className="h-10 bg-gray-200 dark:bg-gray-800 rounded-lg w-40 skeleton"></div>
          </div>

          {/* Cards Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 skeleton h-64"
              ></div>
            ))}
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-gray-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2">
              Asistentes IA
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Crea y gestiona asistentes inteligentes personalizados
            </p>
          </div>
          <div className="flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors duration-200"
              title={`Cambiar a modo ${theme === 'dark' ? 'claro' : 'oscuro'}`}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Create Assistant Button */}
            <button
              onClick={handleCreateClick}
              className="btn-primary flex items-center gap-2"
            >
              <Plus size={20} />
              <span>Crear Asistente</span>
            </button>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="error-message mb-6">
            <strong>⚠️ Error:</strong> {error}
          </div>
        )}

        {/* Empty State */}
        {assistants.length === 0 ? (
          <div className="card text-center py-16 mb-8">
            <div className="mb-4">
              <div className="inline-block text-5xl mb-4">🤖</div>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              No hay asistentes creados
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Comienza creando tu primer asistente inteligente. Personaliza su idioma, tono y comportamiento.
            </p>
            <button
              onClick={handleCreateClick}
              className="btn-primary inline-flex items-center gap-2"
            >
              <Plus size={20} />
              <span>Crear tu primer asistente</span>
            </button>
          </div>
        ) : (
          <>
            {/* Assistants Count */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Tus Asistentes ({assistants.length})
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Gestiona y personaliza tus asistentes de IA
              </p>
            </div>

            {/* Assistants Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {assistants.map((assistant, idx) => (
                <div key={assistant.id} className="animate-slide-up" style={{ animationDelay: `${idx * 50}ms` }}>
                  <AssistantCard
                    assistant={assistant}
                    onDelete={handleDeleteAssistant}
                    onEdit={handleEditClick}
                  />
                </div>
              ))}
            </div>
          </>
        )}
        
      </div>

      {/* Footer */}
      <footer className="w-full mt-10 py-6 text-center text-sm text-gray-600 dark:text-gray-400">
        © {year} Cristian Esteban Alvarez Peña. Todos los derechos reservados.
      </footer>

      {/* Modal */}
      <AssistantModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedAssistant(null)
        }}
        onSave={handleSaveAssistant}
        editingAssistant={selectedAssistant || undefined}
      />
    </main>
  )
}
