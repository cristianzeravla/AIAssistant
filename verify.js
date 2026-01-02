const fs = require('fs')
/**
 * Script de verificación del proyecto
 * Ejecutar: node verify.js
 */

const path = require('path')

const projectRoot = __dirname

// Archivos esperados
const expectedFiles = [
  'package.json',
  'tsconfig.json',
  'tailwind.config.ts',
  'postcss.config.js',
  'next.config.js',
  '.eslintrc.json',
  '.env.local',
  '.gitignore',
  'README.md',
  'QUICKSTART.md',
  'DEPLOYMENT.md',
  'VALIDATION.md',
  'PROJECT_SUMMARY.md',
  'WINDOWS_POWERSHELL.md',
  'setup.js',
  'info.js',
]

// Archivos de código esperados
const expectedCodeFiles = [
  'src/types/assistant.ts',
  'src/types/index.ts',
  'src/hooks/useAssistants.ts',
  'src/hooks/index.ts',
  'src/app/layout.tsx',
  'src/app/page.tsx',
  'src/app/globals.css',
  'src/components/index.ts',
  'src/utils/examples.tsx',
]

console.log(
  '\n╔════════════════════════════════════════════════════════════╗'
)
console.log('║     ✅ VERIFICACIÓN DEL PROYECTO                         ║')
console.log(
  '╚════════════════════════════════════════════════════════════╝\n'
)

// Verificar archivos raíz
console.log('📁 Verificando archivos de configuración...\n')
let configOk = 0
expectedFiles.forEach((file) => {
  const fullPath = path.join(projectRoot, file)
  const exists = fs.existsSync(fullPath)
  const status = exists ? '✅' : '❌'
  console.log(`  ${status} ${file}`)
  if (exists) configOk++
})

// Verificar archivos de código
console.log('\n📝 Verificando archivos de código...\n')
let codeOk = 0
expectedCodeFiles.forEach((file) => {
  const fullPath = path.join(projectRoot, file)
  const exists = fs.existsSync(fullPath)
  const status = exists ? '✅' : '❌'
  console.log(`  ${status} ${file}`)
  if (exists) codeOk++
})

// Verificar carpetas
console.log('\n📂 Verificando carpetas...\n')
const expectedDirs = [
  'src',
  'src/app',
  'src/types',
  'src/hooks',
  'src/components',
  'src/context',
  'src/utils',
]

let dirsOk = 0
expectedDirs.forEach((dir) => {
  const fullPath = path.join(projectRoot, dir)
  const exists = fs.existsSync(fullPath)
  const status = exists ? '✅' : '❌'
  console.log(`  ${status} ${dir}`)
  if (exists) dirsOk++
})

// Verificar contenido de archivos clave
console.log('\n🔍 Verificando contenido de archivos clave...\n')

const verificarArchivo = (filePath, searchStrings) => {
  const fullPath = path.join(projectRoot, filePath)
  if (!fs.existsSync(fullPath)) {
    console.log(`  ❌ ${filePath} (no existe)`)
    return false
  }

  const content = fs.readFileSync(fullPath, 'utf-8')
  let allFound = true

  searchStrings.forEach((searchStr) => {
    if (!content.includes(searchStr)) {
      allFound = false
    }
  })

  if (allFound) {
    console.log(`  ✅ ${filePath}`)
  } else {
    console.log(`  ⚠️  ${filePath} (contenido parcial)`)
  }

  return allFound
}

// Verificar tipos
verificarArchivo('src/types/assistant.ts', [
  'interface Assistant',
  'INITIAL_ASSISTANTS',
  'Asistente de Ventas',
])

// Verificar hook
verificarArchivo('src/hooks/useAssistants.ts', [
  'export function useAssistants',
  'addAssistant',
  'updateAssistant',
  'deleteAssistant',
  'localStorage',
])

// Verificar página
verificarArchivo('src/app/page.tsx', [
  'useAssistants',
  'assistants',
  'loading',
])

// Verificar estilos
verificarArchivo('src/app/globals.css', ['@tailwind', '@layer', '.btn-primary'])

// Resumen
console.log('\n' + '='.repeat(60))
console.log('📊 RESUMEN DE VERIFICACIÓN')
console.log('='.repeat(60))

const totalFiles = expectedFiles.length + expectedCodeFiles.length
const totalOk = configOk + codeOk
const percentComplete = Math.round((totalOk / totalFiles) * 100)

console.log(`\nArchivos de configuración:  ${configOk}/${expectedFiles.length}`)
console.log(`Archivos de código:         ${codeOk}/${expectedCodeFiles.length}`)
console.log(`Carpetas:                   ${dirsOk}/${expectedDirs.length}`)
console.log(`\nCompleción total:           ${percentComplete}%`)

if (percentComplete === 100) {
  console.log('\n✅ ¡PROYECTO COMPLETAMENTE INICIALIZADO!')
  console.log(
    '\n🚀 Próximos pasos:\n   npm install\n   npm run dev\n   http://localhost:3000'
  )
} else if (percentComplete >= 90) {
  console.log('\n⚠️  El proyecto está casi completo. Verifica los archivos faltantes.')
} else {
  console.log('\n❌ Algunos archivos faltan. Revisa la estructura.')
}

console.log('\n' + '='.repeat(60) + '\n')
