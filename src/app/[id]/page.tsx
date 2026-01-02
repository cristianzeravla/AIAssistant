"use client"

import { useEffect, useRef, useState } from 'react'
import { useParams } from 'next/navigation'
import { useAssistants } from '@/hooks/useAssistants'
import { Assistant } from '@/types/assistant'
import { ArrowRight, RefreshCw } from 'lucide-react'

export default function TrainingPage() {
  const params = useParams()
  const id = params?.id as string | undefined
  const { getAssistantById, updateAssistant } = useAssistants()

  const [assistant, setAssistant] = useState<Assistant | null>(null)
  const [trainingText, setTrainingText] = useState('')
  const [saveMessage, setSaveMessage] = useState<string | null>(null)

  // Chat state
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'assistant'; text: string }>>([])
  const [inputText, setInputText] = useState('')
  const [typing, setTyping] = useState(false)
  const chatEndRef = useRef<HTMLDivElement | null>(null)

  const RESPONSES = [
    'Entendido, ¿en qué más puedo ayudarte?',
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
    // Scroll to bottom when messages update
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, typing])

  const handleSaveTraining = async () => {
    if (!assistant) return
    try {
      await updateAssistant(assistant.id, { rules: trainingText })
      setSaveMessage('Instrucciones guardadas correctamente')
      setTimeout(() => setSaveMessage(null), 3000)
    } catch (err) {
      setSaveMessage('Error al guardar las instrucciones')
      setTimeout(() => setSaveMessage(null), 3000)
    }
  }

  const handleSend = () => {
    const text = inputText.trim()
    if (!text) return
    // add user message
    setMessages((m) => [...m, { sender: 'user', text }])
    setInputText('')

    // simulate assistant typing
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
      <main className="min-h-screen p-8">
        <div className="max-w-4xl mx-auto">ID de asistente no proporcionado.</div>
      </main>
    )
  }

  if (!assistant) {
    return (
      <main className="min-h-screen p-8">
        <div className="max-w-4xl mx-auto card">
          <h2 className="text-xl font-bold mb-2">Asistente no encontrado</h2>
          <p className="text-sm text-gray-600 dark:text-gray-300">No se encontró un asistente con el ID proporcionado.</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen p-6 bg-white dark:bg-gray-950 transition-colors duration-200">
      <div className="max-w-7xl mx-auto">
        {/* Header: Nombre, idioma, tono */}
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Entrenar: {assistant.name}</h1>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Idioma: {assistant.language} • Tono: {assistant.tone}</p>
        </header>

        {/* Main grid: Training | Chat */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left: Training */}
          <div className="card p-4">
            <h2 className="text-lg font-semibold mb-2">Prompts / Instrucciones de entrenamiento</h2>
            <textarea
              className="w-full min-h-[220px] p-3 border border-gray-200 dark:border-gray-700 rounded-md bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
              value={trainingText}
              onChange={(e) => setTrainingText(e.target.value)}
              placeholder="Añade instrucciones que el asistente debe seguir..."
            />

            <div className="flex items-center gap-3 mt-3">
              <button onClick={handleSaveTraining} className="btn-primary">
                Guardar
              </button>
              {saveMessage && (
                <div className="text-sm text-green-600 dark:text-green-400">{saveMessage}</div>
              )}
            </div>
          </div>

          {/* Right: Chat Simulado */}
          <div className="card p-4 flex flex-col h-full">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold">Chat Simulado</h2>
              <button
                title="Reiniciar conversación"
                onClick={handleResetConversation}
                className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <RefreshCw size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-auto mb-3 space-y-3 p-2 bg-gray-50 dark:bg-gray-900 rounded-md">
              {messages.length === 0 && !typing ? (
                <div className="text-sm text-gray-500 dark:text-gray-400">La conversación está vacía. Envía un mensaje para empezar.</div>
              ) : (
                messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`max-w-[85%] ${m.sender === 'user' ? 'ml-auto bg-blue-600 text-white' : 'mr-auto bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-gray-100'} px-4 py-2 rounded-lg`}
                  >
                    <div className="text-sm">{m.text}</div>
                  </div>
                ))
              )}

              {typing && (
                <div className="max-w-[40%] mr-auto bg-gray-200 dark:bg-gray-800 px-4 py-2 rounded-lg">
                  <div className="text-sm text-gray-600 dark:text-gray-300">Typing...</div>
                </div>
              )}

              <div ref={chatEndRef} />
            </div>

            <div className="mt-2 flex items-center gap-2">
              <input
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    handleSend()
                  }
                }}
                placeholder="Escribe un mensaje..."
                className="flex-1 p-2 border rounded-md border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"
              />
              <button onClick={handleSend} className="btn-primary inline-flex items-center gap-2">
                Enviar <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
