# 🎓 Mates Divertidas - Sitio Web Educativo de Matemáticas

Un sitio web interactivo y colorido diseñado para niños que están aprendiendo conceptos básicos de matemáticas.

## 🌟 Características

- **Diseño amigable para niños**: Colores vibrantes, emojis y explicaciones simples
- **4 Minicursos interactivos**:
  - 📈 Funciones Lineales y Cuadráticas
  - ➗ Funciones Racionales
  - 🔢 Ecuaciones
  - ⚖️ Inecuaciones

## 🚀 Tecnologías

- **React** - Framework de JavaScript para interfaces de usuario
- **Tailwind CSS** - Framework de CSS para estilos modernos
- **Bun** - Runtime y gestor de paquetes JavaScript ultrarrápido
- **Vite** - Build tool y servidor de desarrollo
- **React Router** - Navegación entre páginas

## 📦 Instalación

1. Asegúrate de tener Bun instalado. Si no lo tienes, visita [bun.sh](https://bun.sh)

2. Clona el repositorio e instala las dependencias:

```bash
cd matematicas-kids
bun install
```

## 🏃 Ejecutar el Proyecto

Para iniciar el servidor de desarrollo:

```bash
bun vite
```

El sitio estará disponible en `http://localhost:5173/`

## 🏗️ Construir para Producción

Para crear una versión optimizada para producción:

```bash
bun run build
```

Para previsualizar la versión de producción:

```bash
bun run preview
```

## 📁 Estructura del Proyecto

```
matematicas-kids/
├── src/
│   ├── components/      # Componentes reutilizables
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── CourseCard.jsx
│   ├── pages/          # Páginas de cada curso
│   │   ├── Home.jsx
│   │   ├── LinearQuadratic.jsx
│   │   ├── RationalFunctions.jsx
│   │   ├── Equations.jsx
│   │   └── Inequalities.jsx
│   ├── App.jsx         # Componente principal con routing
│   ├── main.jsx        # Punto de entrada
│   └── index.css       # Estilos globales con Tailwind
├── vite.config.js      # Configuración de Vite
└── package.json        # Dependencias y scripts
```

## 🎨 Características del Diseño

- Gradientes coloridos y atractivos
- Tarjetas con efectos hover
- Iconos emoji para mayor diversión
- Diseño responsivo que se adapta a diferentes pantallas
- Navegación intuitiva

## 📚 Contenido Educativo

Cada minicurso incluye:
- Explicaciones simples y claras
- Ejemplos paso a paso
- Tips y reglas importantes
- Visualizaciones amigables
- Contenido apropiado para principiantes

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Si tienes ideas para mejorar el contenido educativo o el diseño, no dudes en crear un pull request.

## 📄 Licencia

Este proyecto es de código abierto y está disponible para fines educativos.

---

Hecho con ❤️ para ayudar a los niños a aprender matemáticas de forma divertida
