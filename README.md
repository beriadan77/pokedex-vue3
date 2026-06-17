# 🎮 Pokédex - Vue 3 + Router + API + Tailwind

> Proyecto educativo de Pokédex construido con Vue 3, Vue Router, Tailwind CSS y la PokeAPI.

![Vue 3](https://img.shields.io/badge/Vue-3.5-4FC08D?logo=vue.js)
![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?logo=vite)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

---

## 📖 Acerca de este proyecto

Este es un **proyecto educativo completo** diseñado para aprender Vue 3, Vue Router y consumo de APIs. Incluye:

- ✅ **Código funcional** con comentarios explicativos
- ✅ **Guía completa** de 80+ páginas paso a paso
- ✅ **Nested routes** implementadas
- ✅ **Componentes reutilizables** (Loader, ErrorMsg)
- ✅ **Buenas prácticas** del mundo real
- ✅ **Ejercicios prácticos** de 4 niveles

---

## 🚀 Inicio Rápido

```bash
# 1. Clonar el repositorio
git clone https://github.com/TU_USUARIO/pokedex-vue3.git
cd pokedex-vue3

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev

# 4. Abrir en navegador
# http://localhost:5173/
```

---

## ✨ Características

### Funcionalidades
- 🎴 **Lista de 20 Pokémon** con imágenes de alta calidad
- 📊 **Detalle con 4 tabs:** Estadísticas, Habilidades, Movimientos, Info
- 🔀 **Nested routes** para navegación dentro de detalles
- ⏳ **Loading states** con componente reutilizable animado
- ❗ **Error handling** con mensajes técnicos
- 🔍 **Página 404** personalizada con tema oscuro
- 📱 **Diseño responsive** (móvil, tablet, desktop)

### Técnicas
- ✅ Consumo de API REST con `fetch` y `async/await`
- ✅ Componentes reutilizables (DRY principle)
- ✅ Props validation
- ✅ Computed properties para optimización
- ✅ Watch para cambios reactivos
- ✅ Animaciones con Tailwind CSS
- ✅ Router con parámetros dinámicos

---

## 📚 Documentación Incluida

### 📘 Guía Completa (~80 páginas)

El archivo **`Guía Vue 3 + Router + API + Tailwind .md`** contiene:

#### 1. Conceptos Fundamentales
- Qué es Vue, componente, vista, router
- **Vista vs Componente** (tabla comparativa)
- **App.vue con/sin Router** (ejemplos lado a lado)
- RouterView explicado

#### 2. Exploración de APIs
- **PASO 0:** Explorar con Postman antes de programar
- Métodos HTTP (GET, POST, PUT, DELETE)
- Cómo probar endpoints
- Checklist antes de empezar

#### 3. Ejemplo Completo Paso a Paso
- Estructura de carpetas
- Router con nested routes
- Todos los componentes explicados línea por línea
- Home.vue, Detail.vue completos
- PokemonStats, Abilities, Moves, Types

#### 4. Componentes Reutilizables
- Loader.vue (con animación)
- ErrorMsg.vue (muestra errores técnicos)
- NotFound.vue (404 personalizado)
- Ventajas y comparaciones

#### 5. Conceptos JavaScript Modernos
- Optional chaining (`?.`)
- `padStart()` para formatear
- Template literals
- Array methods (reduce, slice, filter)
- Destructuring
- **Computed vs Methods**
- Async/await explicado

#### 6. Flujo Completo
- 12 pasos desde URL hasta render
- Qué pasa al hacer click
- Qué pasa al cambiar de tab
- Diagramas visuales

#### 7. Troubleshooting
- Errores comunes con soluciones
- Script de verificación
- Checklist de diagnóstico

#### 8. Ejercicios Prácticos
- **Nivel 1:** Básico (CSS y HTML)
- **Nivel 2:** Intermedio (JavaScript y Vue)
- **Nivel 3:** Avanzado (Nuevas features)
- **Nivel 4:** Experto (APIs y Router)

---

## 🛠️ Stack Tecnológico

| Tecnología | Versión | Uso |
|------------|---------|-----|
| **Vue 3** | 3.5 | Framework JavaScript |
| **Vue Router** | 5.1 | Navegación SPA |
| **Tailwind CSS** | 3.4 | Estilos utility-first |
| **Vite** | 8.0 | Build tool |
| **PokeAPI** | v2 | API REST pública |

---

## 📂 Estructura del Proyecto

```
pokedex/
├── src/
│   ├── assets/views/           # 📄 Vistas (páginas)
│   │   ├── Home.vue           # Lista de Pokémon
│   │   ├── Detail.vue         # Detalle con nested routes
│   │   └── NotFound.vue       # Página 404
│   │
│   ├── components/             # 🧩 Componentes reutilizables
│   │   ├── PokemonCard.vue    # Tarjeta individual
│   │   ├── PokemonStats.vue   # Estadísticas (nested)
│   │   ├── PokemonAbilities.vue # Habilidades (nested)
│   │   ├── PokemonMoves.vue   # Movimientos (nested)
│   │   ├── PokemonTypes.vue   # Tipos e info (nested)
│   │   ├── Loader.vue         # ⏳ Loading spinner
│   │   └── ErrorMsg.vue       # ❗ Error message
│   │
│   ├── App.vue                 # Componente raíz
│   ├── main.js                 # Punto de entrada
│   ├── router.js               # Configuración de rutas
│   └── style.css               # Estilos Tailwind
│
├── public/                     # Archivos estáticos
├── Guía Vue 3 + Router + API + Tailwind .md  # 📚 Guía completa
├── README.md                   # Este archivo
├── package.json
└── vite.config.js
```

---

## 🎯 Rutas de la Aplicación

### Rutas principales:
- **`/`** → Home (lista de 20 Pokémon)
- **`/detail/:id`** → Detalle de Pokémon (con nested routes)
- **`/*`** → NotFound (404)

### Nested routes (dentro de `/detail/:id`):
- **`/detail/1`** → Estadísticas (por defecto)
- **`/detail/1/abilities`** → Habilidades
- **`/detail/1/moves`** → Movimientos
- **`/detail/1/info`** → Información general

---

## 🎓 ¿Qué aprenderás?

Si sigues la guía completa aprenderás:

1. ✅ **Vue 3 Options API** desde cero
2. ✅ **Vue Router** básico y avanzado (nested routes)
3. ✅ **Consumo de APIs REST** con fetch y async/await
4. ✅ **Tailwind CSS** completo (responsive, animaciones)
5. ✅ **JavaScript moderno** (ES6+, optional chaining, etc.)
6. ✅ **Componentes reutilizables** y arquitectura
7. ✅ **Manejo de estados** (loading, error, success)
8. ✅ **Debugging** con Vue DevTools
9. ✅ **Mejores prácticas** del mundo real
10. ✅ **Estructura de proyecto** profesional

**Nivel:** Principiante → Intermedio  
**Tiempo estimado:** 8-12 horas

---

## 🧪 Comandos Disponibles

```bash
# Desarrollo
npm run dev          # Servidor de desarrollo (http://localhost:5173)
npm run build        # Build para producción
npm run preview      # Preview del build de producción

# Limpieza (si hay problemas)
rm -rf node_modules package-lock.json
npm install
```

---

## 💡 Características Educativas

### Comentarios en el código
Cada archivo tiene comentarios explicativos:
```vue
<!-- Home.vue -->
<script>
// Importar componentes (ajustar path según estructura)
import PokemonCard from "../../components/PokemonCard.vue";

export default {
  data() {
    return {
      pokemons: [],      // Array para guardar los pokémon
      loading: false,    // Estado de carga
      error: null        // Guardar el error completo
    };
  },
  // ...
}
</script>
```

### Delay artificial para ver el loader
```javascript
// ⏱️ SOLO PARA DESARROLLO: Delay artificial para ver el loader
// Comenta esta línea en producción
await new Promise(resolve => setTimeout(resolve, 1000));
```

---

## 🐛 Troubleshooting

### Problema: El servidor no inicia
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Problema: Los estilos de Tailwind no funcionan
Verifica `src/style.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Problema: Error "Cannot find module"
Verifica los imports en `src/router.js`. Las vistas están en `assets/views/`:
```javascript
import Home from "./assets/views/Home.vue";  // ✅ Correcto
```

---

## 📚 Recursos Externos

- [Vue 3 Docs](https://vuejs.org/) - Documentación oficial
- [Vue Router Docs](https://router.vuejs.org/) - Guía del router
- [Tailwind CSS Docs](https://tailwindcss.com/) - Clases utility
- [PokeAPI Docs](https://pokeapi.co/docs/v2) - Endpoints de la API
- [Vite Docs](https://vitejs.dev/) - Build tool

---

## 🤝 Contribuciones

Este es un proyecto educativo de **solo lectura**. Si encuentras errores o tienes sugerencias:

1. Abre un **Issue** describiendo el problema
2. **NO** hagas Pull Requests (es un proyecto educativo fijo)

---

## 📄 Licencia

MIT License - Este proyecto es de código abierto para uso educativo.

---

## ⭐ Agradecimientos

- **PokeAPI** por la API pública gratuita
- **Vue.js Team** por el framework
- **Tailwind Labs** por Tailwind CSS

---

## 📧 Contacto

¿Preguntas sobre el proyecto? Abre un Issue en GitHub.

---

**Estado:** ✅ Funcionando correctamente  
**Versión:** 1.0.0  
**Última actualización:** Junio 2026
