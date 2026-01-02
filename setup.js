/**
 * Archivo de configuración inicial del proyecto
 * Ejecuta este archivo después de instalar las dependencias
 */

const fs = require('fs')
const path = require('path')

const projectRoot = __dirname

// Estructura de directorios a crear
const directories = [
  'src/types',
  'src/hooks',
  'src/components',
  'src/app',
  'src/context',
  'src/utils',
  'public',
]

// Crear directorios
directories.forEach((dir) => {
  const dirPath = path.join(projectRoot, dir)
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true })
    console.log(`✓ Directorio creado: ${dir}`)
  }
})

console.log('\n✅ Proyecto inicializado correctamente!')
console.log('\n📋 Próximos pasos:')
console.log('1. npm install (instalar dependencias)')
console.log('2. npm run dev (ejecutar servidor de desarrollo)')
console.log('3. Abre http://localhost:3000 en tu navegador')
console.log('\n📚 Documentación: Ver README.md')
