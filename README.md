# Gestor de Asistentes IA

Una app web para crear, entrenar y gestionar asistentes inteligentes con configuración personalizada de idioma, tono y distribución de respuestas. Los datos se guardan en el navegador automáticamente.

## Cómo correr el proyecto

### Requisitos
- Node.js 18 o superior
- npm
- Git instalado en tu máquina

### Pasos

#### 1. Clona el repositorio desde GitHub

Abre la terminal en la carpeta donde quieras guardar el proyecto y ejecuta:

```bash
git clone https://github.com/cristianzeravla/AIAssistant
```

#### 2. Entra a la carpeta del proyecto

```bash
cd nombre-repositorio
```

#### 3. Instala las dependencias

```bash
npm install
```

Si tienes problemas durante la instalación, intenta:
```bash
npm cache clean --force
npm install
```

#### 4. Corre el servidor de desarrollo

```bash
npm run dev
```

#### 5. Abre la app en tu navegador

Ve a `http://localhost:3000` en tu navegador.

Listo. Verás la app con 2 asistentes de ejemplo y lista para usar.

## Decisiones técnicas tomadas y por qué

Aunque de primera mano fue solicitado realizar el proyecto con estas tecnologias, reafirmo cuales son los pro de las mismas.

### Next.js + App Router
Da páginas y rutas fácil sin configurar mucho. El App Router (más nuevo) es más simple que las versiones viejas.

### React + Hooks
React es lo estándar para apps web. Los hooks personalizados (`useAssistants`) centralizan toda la lógica de guardar/cargar datos en un solo lugar.

### TypeScript
Evita errores. Cuando escribes algo mal te lo avisa antes de ejecutar. Ayuda a entender qué valores espera cada función.

### Tailwind CSS
Escribes clases en el HTML en lugar de CSS separado. Es más rápido y los estilos quedan con el código.

### LocalStorage
Los datos se guardan en el navegador. No se necesita servidor ni base de datos. Es suficiente para una app de prueba.

### Componentes separados
Cada parte de la UI (tarjeta de asistente, modal, etc.) es su propio componente. Fácil de encontrar y modificar.

### Tema oscuro/claro
Me parecio interesante implementarlo para una interfaz mas personalizada de acuerdo al gusto del usuario, ademas que ayuda tambien a algunas personas el modo oscuro para no cansar tanto la vista, pero algunas personas se sienten mas comodos con el modo claro.

## Características implementadas

   **Crear asistentes**
- Formulario de 2 pasos (datos básicos + configuración)
- Validaciones en tiempo real
- IDs secuenciales (1, 2, 3...)

   **Editar asistentes**
- Cambiar nombre, idioma, tono
- Ajustar distribución de respuestas (cortas, medias, largas)
- Las reglas de entrenamiento se guardan

   **Eliminar asistentes**
- Confirmación antes de eliminar
- Se borra del almacenamiento

   **Entrenar asistentes**
- Página dedicada para cada asistente
- Chat simulado para probar respuestas
- Indicador visual de simulando que el sistema esta escribiendo

   **Tema oscuro/claro**
- Toggle en la esquina superior
- Todos los componentes adaptados

   **Interfaz responsiva**
- Funciona en móvil, tablet y desktop
- Grid de tarjetas que se adapta
- Diseño limpio y moderno

   **Validaciones**
- Nombre mínimo 3 caracteres
- Porcentajes de respuestas deben sumar 100
- Campos obligatorios marcados
- Mensajes de error claros

   **Interfaz sin asistentes**
- Interfaz que indica cuando no hay asistentes existentes, se pueden eliminar todos, incluso los de prueba y ahi aparecera una interfaz   guiandonos para crear alguno

   **Animaciones**
- Transiciones suaves entre estados
- Tarjetas con efecto al pasar el mouse
- Aparecer/desaparecer suave

## Qué se dejó fuera y por qué

  Intente no dejar nada por fuera y abarcar todo lo posible con este interesante reto, asi que creo que no deje nada por fuera de lo solicitado, quizas se podria implementar otras cosas como por ejemplo temas como filtros y eso, pero seria necesario conexion a bases de datos lo cual no entra en el caso.

## Tiempo de dedicación

  En cuanto al tiempo dedicado, diria que entre 8 y 10 horas mas o menos.

## 🤵 Autor

  Cristian Esteban Alvarez Peña

**Última actualización:** 31 de Diciembre de 2025