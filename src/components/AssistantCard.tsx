'use client'

import { Assistant } from '@/types/assistant'
import { useState } from 'react'
import Link from 'next/link'
import { Trash2, Edit, BookOpen } from 'lucide-react'

interface AssistantCardProps {
  assistant: Assistant
  onDelete: (id: string) => void
  onEdit: (assistant: Assistant) => void
}

export function AssistantCard({ assistant, onDelete, onEdit }: AssistantCardProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const handleDelete = () => {
    onDelete(assistant.id)
    setShowDeleteConfirm(false)
  }

  const getLanguageCode = (lang: string) => {
    const codes: Record<string, string> = {
      'Español': 'es',
      'Inglés': 'en',
      'Portugués': 'pt',
    }
    return codes[lang] || 'i18n'
  }

  const getToneIcon = (tone: string) => {
    const icons: Record<string, string> = {
      'Formal': '🎩',
      'Casual': '😄',
      'Profesional': '💼',
      'Amigable': '😊',
    }
    return icons[tone] || '✨'
  }

  const getToneBorderColor = (tone: string) => {
    const colors: Record<string, string> = {
      'Formal': 'border-blue-500',
      'Casual': 'border-green-500',
      'Profesional': 'border-purple-500',
      'Amigable': 'border-pink-500',
    }
    return colors[tone] || 'border-gray-500'
  }

  return (
    <div className={`group bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-lg border-2 ${getToneBorderColor(assistant.tone)} border-opacity-30 dark:border-opacity-30 p-6 hover:shadow-xl dark:hover:shadow-2xl hover:border-opacity-60 dark:hover:border-opacity-60 transition-all duration-300 animate-fade-in flex flex-col h-full`}>
      {/* Header */}
      <div className="mb-4">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
          {assistant.name}
        </h3>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 text-xs font-semibold rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
            <span className="text-xs font-mono font-bold">{getLanguageCode(assistant.language)}</span> {assistant.language}
          </span>
          <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200`}>
            {getToneIcon(assistant.tone)} {assistant.tone}
          </span>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-200 dark:border-gray-700 my-4"></div>

      {/* Content */}
      <div className="space-y-4 mb-6 flex-1 min-h-[160px]">
        {/* Rules */}
        <div>
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-2">
            Reglas de Entrenamiento
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-3 min-h-[56px]">
            {assistant.rules}
          </p>
        </div>

        {/* Response Distribution */}
        <div>
          <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-3">
            Distribución de Respuestas
          </p>
          <div className="space-y-2">
            {/* Short */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-gray-600 dark:text-gray-300 w-12">
                Corta:
              </span>
              <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-500 dark:bg-blue-400 transition-all"
                  style={{ width: `${assistant.responseLength.short}%` }}
                ></div>
              </div>
              <span className="text-xs font-semibold text-gray-600 dark:text-gray-300 w-10 text-right">
                {assistant.responseLength.short}%
              </span>
            </div>

            {/* Medium */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-gray-600 dark:text-gray-300 w-12">
                Media:
              </span>
              <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-purple-500 dark:bg-purple-400 transition-all"
                  style={{ width: `${assistant.responseLength.medium}%` }}
                ></div>
              </div>
              <span className="text-xs font-semibold text-gray-600 dark:text-gray-300 w-10 text-right">
                {assistant.responseLength.medium}%
              </span>
            </div>

            {/* Long */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-gray-600 dark:text-gray-300 w-12">
                Larga:
              </span>
              <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500 dark:bg-green-400 transition-all"
                  style={{ width: `${assistant.responseLength.long}%` }}
                ></div>
              </div>
              <span className="text-xs font-semibold text-gray-600 dark:text-gray-300 w-10 text-right">
                {assistant.responseLength.long}%
              </span>
            </div>
          </div>
        </div>

        {/* Audio Status */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">
            Audio:
          </span>
          <span
            className={`text-sm font-semibold ${
              assistant.audioEnabled
                ? 'text-green-600 dark:text-green-400'
                : 'text-gray-500 dark:text-gray-400'
            }`}
          >
            {assistant.audioEnabled ? '✓ Habilitado' : '✗ Deshabilitado'}
          </span>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-200 dark:border-gray-700 my-4"></div>

      {/* Actions */}
      <div className="flex gap-2 mt-4">
        {/* Edit Button */}
        <button
          onClick={() => onEdit(assistant)}
          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-medium text-sm transition-colors duration-200"
        >
          <Edit size={16} />
          Editar
        </button>

        {/* Train Button (Link) */}
        {assistant.id ? (
          <Link
            href={`/assistants/${assistant.id}`}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-green-600 hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-700 text-white font-medium text-sm transition-colors duration-200"
          >
            <BookOpen size={16} />
            Entrenar
          </Link>
        ) : (
          <button
            disabled
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-gray-300 text-white font-medium text-sm cursor-not-allowed"
          >
            <BookOpen size={16} />
            Entrenar
          </button>
        )}

        {/* Delete Button */}
        <button
          onClick={() => setShowDeleteConfirm(true)}
          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-red-600 hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-700 text-white font-medium text-sm transition-colors duration-200"
        >
          <Trash2 size={16} />
          Eliminar
        </button>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 dark:bg-opacity-70 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 max-w-sm w-full">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
              Confirmar eliminación
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              ¿Estás seguro de que deseas eliminar el asistente <strong>{assistant.name}</strong>?
              Esta acción no se puede deshacer.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
              >
                Cancelar
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-700 text-white font-medium transition-colors duration-200"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
