"use client"

import { useEffect, useRef, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useAssistants } from '@/hooks/useAssistants'
import { Assistant } from '@/types/assistant'
import { ArrowRight, RefreshCw, ChevronLeft } from 'lucide-react'

export default function TrainingPage() {
  const params = useParams()
  const router = useRouter()
  const id = params?.id as string | undefined
  const { getAssistantById, updateAssistant } = useAssistants()

  const [assistant, setAssistant] = useState<Assistant | null>(null)
  const [trainingText, setTrainingText] = useState('')
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null)

  // Chat state
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'assistant'; text: string }>>([])
  const [inputText, setInputText] = useState('')
  const [typing, setTyping] = useState(false)
  const chatEndRef = useRef<HTMLDivElement | null>(null)

  const RESPONSES = [
    'Entendido, ¿en qué más puedo ayudarte?',
    '¿Quieres que te ayude a complementar la información?',
    'Esa es una excelente pregunta. Déjame explicarte...',
    'Claro, con gusto te ayudo con eso.',
    '¿Podrías darme más detalles sobre tu consulta?',
    'Perfecto, he registrado esa información.',
  ]

  useEffect(() => {
    if (!id) return
    const a = getAssistantById(id)
    if (a) {
      setAssistant(a)
      setTrainingText(a.rules || '')
    } else {
      setAssistant(null)
    }
  }, [id, getAssistantById])

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, typing])

  const handleSaveTraining = async () => {
    if (!assistant) return
    try {
      await updateAssistant(assistant.id, { rules: trainingText })
      setToastMessage({ text: '✓ Instrucciones guardadas correctamente', type: 'success' })
      setTimeout(() => setToastMessage(null), 3000)
    } catch (err) {
      setToastMessage({ text: '✗ Error al guardar las instrucciones', type: 'error' })
      setTimeout(() => setToastMessage(null), 3000)
    }
  }

  const handleSend = () => {
    const text = inputText.trim()
    if (!text) return
    setMessages((m) => [...m, { sender: 'user', text }])
    setInputText('')

    setTyping(true)
    setTimeout(() => {
      const resp = RESPONSES[Math.floor(Math.random() * RESPONSES.length)]
      setMessages((m) => [...m, { sender: 'assistant', text: resp }])
      setTyping(false)
    }, 1500)
  }

  const handleResetConversation = () => {
    setMessages([])
  }

  if (!id) {
    return (
      <main className="min-h-screen p-8 bg-gradient-to-br from-white via-gray-50 to-gray-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-800">
        <div className="max-w-4xl mx-auto">ID de asistente no proporcionado.</div>
      </main>
    )
  }

  if (!assistant) {
    return (
      <main className="min-h-screen p-8 bg-gradient-to-br from-white via-gray-50 to-gray-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-800">
        <div className="max-w-4xl mx-auto card">
          <h2 className="text-xl font-bold mb-2">Asistente no encontrado</h2>
          <p className="text-sm text-gray-600 dark:text-gray-300">No se encontró un asistente con el ID proporcionado.</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen p-6 bg-gradient-to-br from-white via-gray-50 to-gray-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <button
          onClick={() => router.back()}
          className="inline-flex items-center gap-2 mb-6 px-3 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg transition-all duration-200"
        >
          <ChevronLeft size={18} />
          Volver
        </button>

        {/* Header: Nombre, idioma, tono */}
        <header className="mb-6 animate-slide-down">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Entrenar: {assistant.name}</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">Idioma: <span className="font-semibold">{assistant.language}</span> • Tono: <span className="font-semibold">{assistant.tone}</span></p>
        </header>

        {/* Main grid: Training | Chat */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Training */}
          <div className="card p-6 animate-fade-in" style={{ animationDelay: '100ms' }}>
            <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">📝 Prompts / Instrucciones</h2>
            <textarea
              className="w-full min-h-[300px] p-4 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
              value={trainingText}
              onChange={(e) => setTrainingText(e.target.value)}
              placeholder="Añade instrucciones que el asistente debe seguir..."
            />

            <div className="flex items-center justify-between gap-3 mt-4">
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {trainingText.length} caracteres
              </div>
              <button onClick={handleSaveTraining} className="btn-primary">
                Guardar
              </button>
            </div>
          </div>

          {/* Right: Chat Simulado */}
          <div className="card p-6 flex flex-col h-full animate-fade-in" style={{ animationDelay: '150ms' }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">💬 Chat</h2>
              <button
                title="Reiniciar conversación"
                onClick={handleResetConversation}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-all duration-200"
              >
                <RefreshCw size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-auto mb-4 space-y-3 p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg min-h-[300px]">
              {messages.length === 0 && !typing ? (
                <div className="text-sm text-gray-500 dark:text-gray-400 text-center py-12">
                  La conversación está vacía<br/>Envía un mensaje para empezar
                </div>
              ) : (
                messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`flex gap-2 animate-slide-up ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {m.sender === 'assistant' && <div className="text-lg">🤖</div>}
                    <div
                      className={`max-w-[75%] px-4 py-2.5 rounded-lg ${
                        m.sender === 'user'
                          ? 'bg-blue-600 text-white rounded-br-none'
                          : 'bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-bl-none'
                      }`}
                    >
                      <div className="text-sm">{m.text}</div>
                    </div>
                    {m.sender === 'user' && <div className="text-lg">👤</div>}
                  </div>
                ))
              )}

              {typing && (
                <div className="flex gap-2 justify-start animate-slide-up">
                  <div className="text-lg">🤖</div>
                  <div className="bg-gray-200 dark:bg-gray-800 px-4 py-2.5 rounded-lg rounded-bl-none">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-600 dark:bg-gray-400 rounded-full animate-typing-dot" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 bg-gray-600 dark:bg-gray-400 rounded-full animate-typing-dot" style={{ animationDelay: '200ms' }}></div>
                      <div className="w-2 h-2 bg-gray-600 dark:bg-gray-400 rounded-full animate-typing-dot" style={{ animationDelay: '400ms' }}></div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            <div className="flex items-center gap-2">
              <input
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    handleSend()
                  }
                }}
                placeholder="Escribe un mensaje..."
                className="flex-1 p-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              <button onClick={handleSend} className="btn-primary inline-flex items-center gap-2 px-4">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div
          className={`fixed bottom-6 right-6 px-6 py-4 rounded-lg shadow-lg font-semibold text-white animate-slide-up ${
            toastMessage.type === 'success'
              ? 'bg-green-500 dark:bg-green-600'
              : 'bg-red-500 dark:bg-red-600'
          }`}
        >
          {toastMessage.text}
        </div>
      )}
    </main>
  )
}
