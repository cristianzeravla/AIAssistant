/**
 * Tipos para la gestión de Asistentes IA
 */

export type Language = 'Español' | 'Inglés' | 'Portugués'
export type Tone = 'Formal' | 'Casual' | 'Profesional' | 'Amigable'

export interface ResponseLength {
  short: number
  medium: number
  long: number
}

export interface Assistant {
  id: string
  name: string
  language: Language
  tone: Tone
  responseLength: ResponseLength
  audioEnabled: boolean
  rules: string
  createdAt?: string
  updatedAt?: string
}

export interface AssistantInput extends Omit<Assistant, 'id' | 'createdAt' | 'updatedAt'> {}

export interface UseAssistantsReturn {
  assistants: Assistant[]
  loading: boolean
  error: string | null
  addAssistant: (assistant: AssistantInput) => Promise<void>
  updateAssistant: (id: string, assistant: Partial<Assistant>) => Promise<void>
  deleteAssistant: (id: string) => Promise<void>
  getAssistantById: (id: string) => Assistant | undefined
  clearError: () => void
}

/**
 * Datos iniciales de ejemplo
 */
export const INITIAL_ASSISTANTS: Assistant[] = [
  {
    id: '1',
    name: 'Asistente de Ventas',
    language: 'Español',
    tone: 'Profesional',
    responseLength: {
      short: 30,
      medium: 50,
      long: 20,
    },
    audioEnabled: true,
    rules: `Eres un asistente especializado en ventas. Siempre sé cordial y enfócate en identificar necesidades del cliente antes de
ofrecer productos.`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Soporte Técnico',
    language: 'Español',
    tone: 'Amigable',
    responseLength: {
      short: 40,
      medium: 40,
      long: 20,
    },
    audioEnabled: false,
    rules: `Ayudas a resolver problemas técnicos de manera clara y paso a paso. Siempre confirma que el usuario haya entendido antes
de continuar.`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
]
