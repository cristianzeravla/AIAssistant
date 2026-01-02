import type { Metadata } from 'next'
import './globals.css'
import { RootLayoutClient } from './layout-client'

export const metadata: Metadata = {
  title: 'Gestor de Asistentes IA',
  description: 'Plataforma de gestión y configuración de asistentes de IA con soporte multiidioma',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-50 transition-colors duration-300">
        <RootLayoutClient>{children}</RootLayoutClient>
      </body>
    </html>
  )
}
