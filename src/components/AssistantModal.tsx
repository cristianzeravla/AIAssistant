'use client'

import { Assistant, Language, Tone, AssistantInput } from '@/types/assistant'
import { useState, useEffect } from 'react'
import { ChevronRight, ChevronLeft, Save, X } from 'lucide-react'

interface AssistantModalProps {
  isOpen: boolean
  onClose: () => void
  onSave: (assistant: AssistantInput) => Promise<void>
  editingAssistant?: Assistant
}

type FormStep = 1 | 2

const LANGUAGES: Language[] = ['Español', 'Inglés', 'Portugués']
const TONES: Tone[] = ['Formal', 'Casual', 'Profesional', 'Amigable']

export function AssistantModal({
  isOpen,
  onClose,
  onSave,
  editingAssistant,
}: AssistantModalProps) {
  const [step, setStep] = useState<FormStep>(1)
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  // Paso 1: Datos Básicos
  const [name, setName] = useState('')
  const [language, setLanguage] = useState<Language>('Español')
  const [tone, setTone] = useState<Tone>('Profesional')

  // Paso 2: Configuración
  const [shortLength, setShortLength] = useState(30)
  const [mediumLength, setMediumLength] = useState(50)
  const [longLength, setLongLength] = useState(20)
  const [audioEnabled, setAudioEnabled] = useState(true)
  const [rules, setRules] = useState('')

  // Inicializar con datos del asistente si es edición
  useEffect(() => {
    if (editingAssistant) {
      setName(editingAssistant.name)
      setLanguage(editingAssistant.language)
      setTone(editingAssistant.tone)
      setShortLength(editingAssistant.responseLength.short)
      setMediumLength(editingAssistant.responseLength.medium)
      setLongLength(editingAssistant.responseLength.long)
      setAudioEnabled(editingAssistant.audioEnabled)
      setRules(editingAssistant.rules)
    }
    setStep(1)
    setErrorMessage('')
  }, [editingAssistant, isOpen])

  // Validaciones
  const isStep1Valid = name.trim().length >= 3
  const totalPercentage = shortLength + mediumLength + longLength
  const isStep2Valid = totalPercentage === 100

  const handleNextStep = () => {
    setErrorMessage('')
    if (!isStep1Valid) {
      setErrorMessage('El nombre debe tener al menos 3 caracteres')
      return
    }
    setStep(2)
  }

  const handlePrevStep = () => {
    setStep(1)
    setErrorMessage('')
  }

  const handleSave = async () => {
    setErrorMessage('')

    if (!isStep1Valid) {
      setErrorMessage('El nombre debe tener al menos 3 caracteres')
      return
    }

    if (!isStep2Valid) {
      setErrorMessage(`La suma de porcentajes debe ser 100 (actual: ${totalPercentage}%)`)
      return
    }

    if (!rules.trim()) {
      setErrorMessage('Las reglas de entrenamiento son requeridas')
      return
    }

    try {
      setLoading(true)
      const assistantData: AssistantInput = {
        name: name.trim(),
        language,
        tone,
        responseLength: {
          short: shortLength,
          medium: mediumLength,
          long: longLength,
        },
        audioEnabled,
        rules: rules.trim(),
      }

      await onSave(assistantData)
      resetForm()
      onClose()
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'Error al guardar el asistente'
      )
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setName('')
    setLanguage('Español')
    setTone('Profesional')
    setShortLength(30)
    setMediumLength(50)
    setLongLength(20)
    setAudioEnabled(true)
    setRules('')
    setStep(1)
    setErrorMessage('')
  }

  const handleClose = () => {
    resetForm()
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 dark:bg-opacity-70 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto animate-scale-in">
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {editingAssistant ? 'Editar Asistente' : 'Crear Nuevo Asistente'}
          </h2>
          <button
            onClick={handleClose}
            className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 p-1 rounded-lg transition-colors"
            disabled={loading}
          >
            <X size={24} />
          </button>
        </div>

        {/* Progress Indicator con Dots */}
        <div className="px-6 pt-6">
          <div className="flex items-center justify-center gap-3 mb-6">
            {/* Dot 1 */}
            <div className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              step >= 1 ? 'bg-blue-600 dark:bg-blue-500 scale-125' : 'bg-gray-300 dark:bg-gray-600'
            }`}></div>
            {/* Connector */}
            <div className={`flex-1 h-0.5 transition-all duration-300 ${
              step >= 2 ? 'bg-blue-600 dark:bg-blue-500' : 'bg-gray-300 dark:bg-gray-600'
            }`}></div>
            {/* Dot 2 */}
            <div className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              step >= 2 ? 'bg-blue-600 dark:bg-blue-500 scale-125' : 'bg-gray-300 dark:bg-gray-600'
            }`}></div>
          </div>
          <p className="text-sm font-semibold text-center text-gray-600 dark:text-gray-400 mb-6">
            Paso {step} de 2
          </p>
        </div>

        {/* Content */}
        <div className="px-6 pb-6">
          {/* Error Message con Pulse */}
          {errorMessage && (
            <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg animate-pulse-ring">
              <p className="text-sm font-medium text-red-600 dark:text-red-400">
                {errorMessage}
              </p>
            </div>
          )}

          {/* Step 1: Datos Básicos */}
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              {/* Nombre */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Nombre del Asistente *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    setErrorMessage('')
                  }}
                  placeholder="Ej: Asistente de Ventas"
                  className={`input-field border-2 transition-colors ${
                    name.length === 0
                      ? 'border-gray-300 dark:border-gray-600'
                      : name.length >= 3
                      ? 'border-green-500 dark:border-green-500 focus:ring-green-500'
                      : 'border-yellow-500 dark:border-yellow-500 focus:ring-yellow-500'
                  }`}
                  disabled={loading}
                />
                <p className={`text-xs mt-1 ${
                  name.length === 0
                    ? 'text-gray-500 dark:text-gray-400'
                    : name.length >= 3
                    ? 'text-green-600 dark:text-green-400'
                    : 'text-yellow-600 dark:text-yellow-400'
                }`}>
                  Mínimo 3 caracteres {name.length > 0 && `(${name.length}/${3}+)`} {name.length >= 3 && '✓'}
                </p>
              </div>

              {/* Idioma */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Idioma *
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  className="input-field"
                  disabled={loading}
                >
                  {LANGUAGES.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>
              </div>

              {/* Tono */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Tono *
                </label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value as Tone)}
                  className="input-field"
                  disabled={loading}
                >
                  {TONES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Step 2: Configuración de Respuestas */}
          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              {/* Porcentajes */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Distribución de Respuestas *
                  </label>
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded-lg transition-all ${
                      isStep2Valid
                        ? 'text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30'
                        : 'text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/30 animate-pulse-ring'
                    }`}
                  >
                    {totalPercentage}%
                  </span>
                </div>

                <div className="space-y-4">
                  {/* Respuestas Cortas */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2">
                      Respuestas Cortas
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={shortLength}
                        onChange={(e) => {
                          setShortLength(Math.max(0, Math.min(100, parseInt(e.target.value) || 0)))
                          setErrorMessage('')
                        }}
                        className="input-field w-20 border-2 border-blue-500 dark:border-blue-500 focus:ring-blue-500 text-center"
                        disabled={loading}
                      />
                      <span className="text-sm text-gray-600 dark:text-gray-400">%</span>
                      <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-500 dark:bg-blue-400 transition-all duration-200"
                          style={{ width: `${shortLength}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  {/* Respuestas Medias */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2">
                      Respuestas Medias
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={mediumLength}
                        onChange={(e) => {
                          setMediumLength(Math.max(0, Math.min(100, parseInt(e.target.value) || 0)))
                          setErrorMessage('')
                        }}
                        className="input-field w-20 border-2 border-purple-500 dark:border-purple-500 focus:ring-purple-500 text-center"
                        disabled={loading}
                      />
                      <span className="text-sm text-gray-600 dark:text-gray-400">%</span>
                      <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-purple-500 dark:bg-purple-400 transition-all duration-200"
                          style={{ width: `${mediumLength}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  {/* Respuestas Largas */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2">
                      Respuestas Largas
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="number"
                        min="0"
                        max="100"
                        value={longLength}
                        onChange={(e) => {
                          setLongLength(Math.max(0, Math.min(100, parseInt(e.target.value) || 0)))
                          setErrorMessage('')
                        }}
                        className="input-field w-20"
                        disabled={loading}
                      />
                      <span className="text-sm text-gray-600 dark:text-gray-400">%</span>
                      <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-green-500 dark:bg-green-400 transition-all"
                          style={{ width: `${longLength}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reglas de Entrenamiento */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Reglas de Entrenamiento *
                </label>
                <textarea
                  value={rules}
                  onChange={(e) => {
                    setRules(e.target.value)
                    setErrorMessage('')
                  }}
                  placeholder="Describe el comportamiento y reglas para entrenar este asistente..."
                  rows={4}
                  className="input-field resize-none border-2 border-green-500 dark:border-green-500 focus:ring-green-500"
                  disabled={loading}
                />
                <p className={`text-xs mt-1 ${
                  rules.length === 0
                    ? 'text-gray-500 dark:text-gray-400'
                    : 'text-green-600 dark:text-green-400'
                }`}>
                  {rules.length > 0 ? `${rules.length} caracteres ✓` : 'Requerido'}
                </p>
              </div>

              {/* Audio */}
              <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                <input
                  type="checkbox"
                  id="audioEnabled"
                  checked={audioEnabled}
                  onChange={(e) => setAudioEnabled(e.target.checked)}
                  className="w-4 h-4 rounded cursor-pointer accent-blue-600 dark:accent-blue-500"
                  disabled={loading}
                />
                <label
                  htmlFor="audioEnabled"
                  className="text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer"
                >
                  Habilitar respuestas de audio
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-6 flex gap-3">
          {step === 2 && (
            <button
              onClick={handlePrevStep}
              disabled={loading}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 font-semibold rounded-lg transition-all duration-200 disabled:opacity-50 hover:border-gray-400 dark:hover:border-gray-500"
            >
              <ChevronLeft size={18} />
              Atrás
            </button>
          )}

          {step === 1 ? (
            <button
              onClick={handleNextStep}
              disabled={!isStep1Valid || loading}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors disabled:opacity-50"
            >
              Siguiente
              <ChevronRight size={18} />
            </button>
          ) : (
            <button
              onClick={handleSave}
              disabled={!isStep2Valid || loading}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-green-600 hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-700 text-white font-semibold rounded-lg transition-colors disabled:opacity-50"
            >
              <Save size={18} />
              {loading ? 'Guardando...' : 'Guardar'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
