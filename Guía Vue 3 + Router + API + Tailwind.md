# Guía Vue 3 + Router + API + Tailwind 🚀

## 📚 Tabla de Contenidos
1. [Conceptos Básicos](#conceptos-básicos)
2. [Setup Inicial del Proyecto](#setup-inicial)
3. [Estructura de Carpetas](#estructura-de-carpetas)
4. [Consumir una API](#consumir-una-api)
5. [Router y Navegación](#router-y-navegación)
6. [Nested Routes (Rutas Anidadas)](#nested-routes)
7. [Pasar Datos entre Componentes](#pasar-datos)
8. [Ejemplo Completo Paso a Paso](#ejemplo-completo)

---

## Conceptos Básicos

### ¿Qué es Vue?
Vue es un framework de JavaScript para construir interfaces de usuario. Piensa en él como LEGO: tienes piezas pequeñas (componentes) que armas para crear algo grande (tu aplicación).

### ¿Qué es un Componente?
Un componente es una pieza reutilizable de tu interfaz. Por ejemplo:
- Un botón
- Una tarjeta de producto
- Una barra de navegación

### ¿Qué es una Vista?
Una vista es como una "página" completa de tu aplicación. Las vistas:
- Se guardan en la carpeta `views/` (o `assets/views/`)
- Se asocian a una ruta URL específica
- Pueden contener múltiples componentes dentro

**Ejemplos de vistas:**
- `Home.vue` → Vista de inicio (lista de pokémon)
- `Detail.vue` → Vista de detalle (información de un pokémon)
- `NotFound.vue` → Vista de error 404

**Diferencia clave: Vista vs Componente**

| Aspecto | Vista | Componente |
|---------|-------|------------|
| **Ubicación** | `src/views/` o `src/assets/views/` | `src/components/` |
| **Propósito** | Página completa | Parte reutilizable |
| **Router** | ✅ Se registra en el router | ❌ No se registra |
| **URL** | ✅ Tiene su propia URL | ❌ No tiene URL |
| **Ejemplo** | `Home.vue`, `Detail.vue` | `PokemonCard.vue`, `PokemonStats.vue` |

**Ejemplo práctico:**
```
Home.vue (Vista)
  └── PokemonCard.vue (Componente) × 20
  
Detail.vue (Vista)
  ├── PokemonStats.vue (Componente)
  ├── PokemonAbilities.vue (Componente)
  └── PokemonMoves.vue (Componente)
```

### ¿Qué es el Router?
El router controla qué vista mostrar según la URL. Es como un GPS que sabe a dónde llevarte.

---

## Setup Inicial

### 1. Crear el proyecto
```bash
npm create vite@latest mi-proyecto -- --template vue
cd mi-proyecto
npm install
```

### 2. Instalar dependencias necesarias
```bash
# Vue Router para navegación
npm install vue-router

# Tailwind CSS para estilos
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 3. Configurar Tailwind

**Editar `tailwind.config.js`:**
```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

**Editar `src/style.css`:**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### 4. Iniciar el servidor de desarrollo
```bash
npm run dev
```

---

## Estructura de Carpetas

### Opción 1: Estructura Recomendada (Más organizada)
```
mi-proyecto/
├── src/
│   ├── assets/          # Imágenes, logos, etc.
│   ├── components/      # Componentes reutilizables (Card, Button, etc.)
│   ├── views/           # Vistas/Páginas (Home, Detail, etc.)
│   ├── App.vue          # Componente raíz
│   ├── main.js          # Punto de entrada
│   ├── router.js        # Configuración de rutas
│   └── style.css        # Estilos globales
├── index.html           # HTML principal
└── package.json         # Dependencias
```

**Router para esta estructura:**
```javascript
import Home from "./views/Home.vue";
import Detail from "./views/Detail.vue";
```

### Opción 2: Vistas dentro de assets (Proyecto actual)
```
mi-proyecto/
├── src/
│   ├── assets/          
│   │   ├── views/       # Vistas aquí
│   │   └── images/      # Imágenes
│   ├── components/      
│   ├── App.vue          
│   ├── main.js          
│   ├── router.js        
│   └── style.css        
└── ...
```

**Router para esta estructura:**
```javascript
import Home from "./assets/views/Home.vue";
import Detail from "./assets/views/Detail.vue";
```

**Componentes dentro de views:**
```javascript
// En src/assets/views/Home.vue
import Card from "../../components/Card.vue";  // Sube 2 niveles
```

### 🔑 Regla de oro para imports

```
Desde: src/router.js
Hasta: src/views/Home.vue
Ruta:  "./views/Home.vue"

Desde: src/router.js
Hasta: src/assets/views/Home.vue
Ruta:  "./assets/views/Home.vue"

Desde: src/assets/views/Home.vue
Hasta: src/components/Card.vue
Ruta:  "../../components/Card.vue"  (sube 2 carpetas)
```

**💡 Tip:** Usa tu editor de código (VSCode) para autocompletar rutas. Escribe `"./` y presiona Ctrl+Espacio para ver opciones.

---

## Consumir una API

### ¿Qué es una API?
Una API es como un mesero en un restaurante: tú pides (request) algo y él te trae (response) lo que pediste.

---

## 🔍 PASO 0: Explorar la API ANTES de programar

**⚠️ IMPORTANTE:** Antes de escribir código, **SIEMPRE** explora la API primero.

### ¿Qué es Postman?

**Postman** es una herramienta para probar APIs sin escribir código. Es como un navegador especializado para APIs.

#### Opciones para usar Postman:

**1. Versión Web (más rápida):**
- URL: https://www.postman.com/
- Click en "Try Postman for Web"
- No requiere instalación

**2. Extensión de VS Code (más cómoda):**
- Abrir VS Code
- Ir a Extensions (Ctrl+Shift+X)
- Buscar "Thunder Client" o "REST Client"
- Instalar y usar desde VS Code

### Cómo explorar la PokeAPI con Postman:

```
1. Abrir Postman (web o extensión)
2. Crear nueva petición
3. Seleccionar método: GET (el más común para obtener datos)
4. Pegar la URL: https://pokeapi.co/api/v2/pokemon/1
5. Click en "Send"
6. Ver la respuesta en formato JSON
```

### Ejemplo de exploración paso a paso:

```
Prueba 1: https://pokeapi.co/api/v2/pokemon/1
¿Qué devuelve? → Datos de Bulbasaur
¿Qué campos tiene? → name, id, sprites, stats, abilities, etc.

Prueba 2: https://pokeapi.co/api/v2/pokemon?limit=20
¿Qué devuelve? → Lista de 20 pokémon
¿Qué campos tiene? → results (array), next, previous

Prueba 3: https://pokeapi.co/api/v2/pokemon/9999
¿Qué devuelve? → Error 404 (no existe)
¿Cómo lo manejo? → Con try/catch en el código
```

### Métodos HTTP comunes:

| Método | Uso | Ejemplo |
|--------|-----|---------|
| **GET** | Obtener datos | Listar pokémon, ver detalles |
| **POST** | Crear datos | Crear nuevo usuario (requiere autenticación) |
| **PUT** | Actualizar completo | Actualizar perfil completo |
| **PATCH** | Actualizar parcial | Cambiar solo el nombre |
| **DELETE** | Eliminar | Borrar un registro |

**Para PokeAPI solo usamos GET** porque es una API pública de solo lectura.

### Checklist antes de programar:

- [ ] Probé la URL en Postman
- [ ] Vi qué datos devuelve
- [ ] Identifiqué los campos que necesito
- [ ] Probé casos de error (IDs inexistentes)
- [ ] Entiendo la estructura del JSON

**💡 Tip:** Copia la respuesta de Postman y pégala en tu código como comentario para recordar la estructura.

---

### Anatomía de una llamada a API

```javascript
// 1. Hacer la petición
const response = await fetch('https://swapi.info/api/films');

// 2. Convertir respuesta a JSON (formato que JavaScript entiende)
const data = await response.json();

// 3. Usar los datos
console.log(data); // Array de películas
```

### Ejemplo completo en un componente Vue

```vue
<script>
export default {
  data() {
    return {
      peliculas: [],      // Aquí guardaremos los datos
      loading: false,     // Para mostrar "Cargando..."
      error: false        // Para manejar errores
    }
  },
  methods: {
    async obtenerPeliculas() {
      this.loading = true;  // Activar loading
      
      try {
        // 1. FETCH: Pedir datos a la API
        const response = await fetch('https://swapi.info/api/films');
        
        // 2. Verificar que la respuesta sea correcta
        if (!response.ok) {
          throw new Error('Error en la respuesta');
        }
        
        // 3. CONVERTIR a JSON: De texto a objeto JavaScript
        const data = await response.json();
        
        // 4. GUARDAR en data para usarlo en el template
        this.peliculas = data;
        
      } catch (error) {
        // Si algo falla, activar error
        this.error = true;
        console.error(error);
        
      } finally {
        // Siempre desactivar loading al final
        this.loading = false;
      }
    }
  },
  mounted() {
    // mounted = cuando el componente está listo
    // Es el mejor momento para cargar datos
    this.obtenerPeliculas();
  }
}
</script>

<template>
  <div>
    <!-- Mostrar mientras carga -->
    <p v-if="loading">Cargando películas...</p>
    
    <!-- Mostrar si hay error -->
    <p v-else-if="error">Error al cargar películas</p>
    
    <!-- Mostrar los datos -->
    <ul v-else>
      <li v-for="pelicula in peliculas" :key="pelicula.title">
        {{ pelicula.title }}
      </li>
    </ul>
  </div>
</template>
```

### Explicación de async/await

```javascript
// ❌ SIN async/await (código complicado)
fetch('url')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));

// ✅ CON async/await (código limpio)
async function obtenerDatos() {
  const response = await fetch('url');
  const data = await response.json();
  console.log(data);
}
```

**`async`** = "Esta función va a esperar cosas"
**`await`** = "Espera a que esto termine antes de continuar"

---

## Router y Navegación

### 1. Crear el archivo de rutas (`src/router.js`)

```javascript
import { createRouter, createWebHashHistory } from 'vue-router';
import Home from './views/Home.vue';
import Detail from './views/Detail.vue';
import NotFound from './views/NotFound.vue';

const routes = [
  {
    path: '/',           // URL: /#/
    component: Home      // Componente a mostrar
  },
  {
    path: '/detail/:id', // URL: /#/detail/1
    name: 'detail',      // Nombre para usar en router-link
    component: Detail,
    props: true          // Pasar :id como prop al componente
  },
  {
    path: '/:pathMatch(.*)*',  // Cualquier URL que no exista
    component: NotFound
  }
];

export const router = createRouter({
  history: createWebHashHistory(),  // URLs con # (no necesita servidor)
  routes
});
```

### 2. Registrar el router en `main.js`

```javascript
import { createApp } from 'vue';
import App from './App.vue';
import { router } from './router.js';
import './style.css';

createApp(App)
  .use(router)  // ← Registrar router
  .mount('#app');
```

### 3. Usar el router en `App.vue`

**⚠️ IMPORTANTE: App.vue cambia cuando usas Router**

#### SIN Router (App normal):
```vue
<!-- App.vue sin router -->
<template>
  <div>
    <h1>Mi Aplicación</h1>
    <MiComponente />  <!-- Componente fijo, siempre visible -->
  </div>
</template>
```

#### CON Router (App con navegación):
```vue
<!-- App.vue CON router -->
<template>
  <div class="min-h-screen bg-gray-100">
    <!-- RouterView = contenedor DINÁMICO -->
    <!-- Aquí se muestran las VISTAS según la URL -->
    <RouterView />
  </div>
</template>
```

**¿Qué hace RouterView?**
- Es un **contenedor dinámico**
- Muestra diferentes vistas según la URL
- `/#/` → Muestra `Home.vue`
- `/#/detail/1` → Muestra `Detail.vue`
- Es como un "marco" que cambia su contenido

**Analogía:**
```
App.vue es el marco de la casa (estructura fija)
RouterView es la puerta que cambia de habitación (contenido dinámico)
```

### 4. Navegación con router-link

```vue
<!-- ❌ NO HACER (recarga la página) -->
<a href="/#/detail/1">Ver detalle</a>

<!-- ✅ HACER (navegación sin recargar) -->
<router-link to="/detail/1">Ver detalle</router-link>

<!-- ✅ Con nombre de ruta y parámetros -->
<router-link :to="{ name: 'detail', params: { id: 1 } }">
  Ver detalle
</router-link>
```

### Comparación: Links normales vs Router-link

| Tipo | Comportamiento | Cuándo usar |
|------|---------------|-------------|
| `<a href="...">` | Recarga toda la página | Links externos (Google, etc.) |
| `<router-link to="...">` | Solo cambia la vista actual | Links internos de tu app |

---

## Nested Routes (Rutas Anidadas)

### ¿Qué son las rutas anidadas?
Son rutas "dentro" de otras rutas. Como pestañas o secciones dentro de una página.

**Ejemplo visual:**
```
Página de Detalle (padre)
  ├── Tab 1: Estadísticas (hijo)
  ├── Tab 2: Habilidades (hijo)
  ├── Tab 3: Movimientos (hijo)
  └── Tab 4: Información (hijo)
```

### URLs resultantes:
```
/#/detail/1             → Estadísticas (por defecto)
/#/detail/1/abilities   → Habilidades
/#/detail/1/moves       → Movimientos
/#/detail/1/info        → Información
```

---

### Paso 1: Configurar el router con children

```javascript
// src/router.js
import PokemonStats from "./components/PokemonStats.vue";
import PokemonAbilities from "./components/PokemonAbilities.vue";
import PokemonMoves from "./components/PokemonMoves.vue";
import PokemonTypes from "./components/PokemonTypes.vue";

const routes = [
  {
    path: "/detail/:id",    // Ruta PADRE
    component: Detail,
    props: true,
    children: [             // ← Rutas HIJAS (nested)
      {
        path: '',           // /detail/:id (por defecto)
        name: 'detail-stats',
        component: PokemonStats
      },
      {
        path: 'abilities',  // /detail/:id/abilities
        name: 'detail-abilities',
        component: PokemonAbilities
      },
      {
        path: 'moves',      // /detail/:id/moves
        name: 'detail-moves',
        component: PokemonMoves
      },
      {
        path: 'info',       // /detail/:id/info
        name: 'detail-info',
        component: PokemonTypes
      }
    ]
  }
];
```

**⚠️ Importante:**
- Los `children` van dentro de la ruta padre
- El `path: ''` (vacío) es la ruta por defecto
- Los paths de hijos son **relativos** al padre (no llevan `/` al inicio)

---

### Paso 2: Componente padre con RouterView

El componente padre (Detail.vue) debe tener **2 partes**:

```vue
<script>
export default {
  props: ['id'],
  
  data() {
    return {
      pokemon: null
    }
  },
  
  methods: {
    isActiveRoute(routeName) {
      return this.$route.name === routeName;
    }
  }
}
</script>

<template>
  <div class="grid grid-cols-3">
    
    <!-- PARTE FIJA: Sidebar con navegación -->
    <div class="col-span-1">
      <img :src="pokemon.sprites.front_default" />
      <h1>{{ pokemon.name }}</h1>
      
      <!-- Links de navegación -->
      <nav>
        <router-link
          :to="{ name: 'detail-stats', params: { id: id } }"
          :class="{ 'active': isActiveRoute('detail-stats') }"
        >
          📊 Estadísticas
        </router-link>
        
        <router-link
          :to="{ name: 'detail-abilities', params: { id: id } }"
          :class="{ 'active': isActiveRoute('detail-abilities') }"
        >
          🎯 Habilidades
        </router-link>
        
        <router-link
          :to="{ name: 'detail-moves', params: { id: id } }"
        >
          ⚔️ Movimientos
        </router-link>
      </nav>
    </div>
    
    <!-- PARTE DINÁMICA: Aquí se renderizan las rutas hijas -->
    <div class="col-span-2">
      <router-view
        :stats="pokemon.stats"
        :abilities="pokemon.abilities"
        :moves="pokemon.moves"
      />
    </div>
    
  </div>
</template>
```

**🔑 Conceptos clave:**

1. **`<router-view />`**: Aquí se renderiza el componente hijo según la URL
2. **Pasar props**: Los datos del padre se pasan como props a los hijos
3. **`isActiveRoute()`**: Método para detectar qué ruta está activa
4. **Layout 2 columnas**: Sidebar fijo + contenido dinámico

---

### Paso 3: Componentes hijos

Cada componente hijo recibe datos del padre mediante props:

```vue
<!-- src/components/PokemonStats.vue -->
<script>
export default {
  name: "PokemonStats",
  props: {
    stats: {
      type: Array,
      required: true
    }
  },
  computed: {
    totalStats() {
      return this.stats.reduce((sum, stat) => sum + stat.base_stat, 0);
    }
  }
}
</script>

<template>
  <div>
    <h3>📊 Estadísticas</h3>
    <p>Total: {{ totalStats }}</p>
    
    <div v-for="stat in stats" :key="stat.stat.name">
      <span>{{ stat.stat.name }}</span>
      <span>{{ stat.base_stat }}</span>
    </div>
  </div>
</template>
```

```vue
<!-- src/components/PokemonAbilities.vue -->
<script>
export default {
  props: {
    abilities: {
      type: Array,
      required: true
    }
  }
}
</script>

<template>
  <div>
    <h3>🎯 Habilidades</h3>
    
    <div v-for="ability in abilities" :key="ability.ability.name">
      <h4>{{ ability.ability.name }}</h4>
      <p v-if="ability.is_hidden">⭐ Habilidad Oculta</p>
    </div>
  </div>
</template>
```

---

### Paso 4: Navegación entre rutas anidadas

#### Con router-link:
```vue
<!-- Navegación con nombre de ruta -->
<router-link :to="{ name: 'detail-abilities', params: { id: 1 } }">
  Ver habilidades
</router-link>

<!-- Navegación con path completo -->
<router-link :to="`/detail/${id}/abilities`">
  Ver habilidades
</router-link>
```

#### Programáticamente:
```vue
<script>
export default {
  methods: {
    verHabilidades() {
      this.$router.push({
        name: 'detail-abilities',
        params: { id: this.pokemon.id }
      });
    }
  }
}
</script>

<button @click="verHabilidades()">Ver habilidades</button>
```

---

### Detectar ruta activa

```vue
<script>
export default {
  computed: {
    isStatsRoute() {
      return this.$route.name === 'detail-stats';
    },
    
    currentSection() {
      // Devuelve el nombre de la sección actual
      const routeNames = {
        'detail-stats': 'Estadísticas',
        'detail-abilities': 'Habilidades',
        'detail-moves': 'Movimientos',
        'detail-info': 'Información'
      };
      return routeNames[this.$route.name] || 'Desconocido';
    }
  }
}
</script>

<template>
  <div>
    <p>Estás viendo: {{ currentSection }}</p>
    
    <div :class="{ 'bg-blue-500': isStatsRoute }">
      Este div se pone azul en la sección de stats
    </div>
  </div>
</template>
```

---

### Watch para cambios de ID

Si el usuario navega de `/detail/1` a `/detail/2`, necesitas recargar los datos:

```vue
<script>
export default {
  props: ['id'],
  
  data() {
    return {
      pokemon: null
    }
  },
  
  methods: {
    async getPokemon() {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${this.id}`);
      this.pokemon = await res.json();
    }
  },
  
  watch: {
    // ← Recargar cuando cambia el ID
    id() {
      this.getPokemon();
    }
  },
  
  mounted() {
    this.getPokemon();
  }
}
</script>
```

---

### Ejemplo completo: Layout con tabs

```vue
<template>
  <div class="container mx-auto p-4">
    
    <!-- Volver al home -->
    <router-link to="/" class="text-blue-500 mb-4 block">
      ← Volver
    </router-link>
    
    <div v-if="pokemon" class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <!-- SIDEBAR: Información básica + Navegación -->
      <div class="lg:col-span-1">
        <div class="bg-white p-6 rounded-lg shadow sticky top-4">
          
          <!-- Imagen -->
          <img 
            :src="pokemon.sprites.other['official-artwork'].front_default" 
            class="w-full"
          >
          
          <!-- Nombre -->
          <h1 class="text-3xl font-bold capitalize text-center">
            {{ pokemon.name }}
          </h1>
          <p class="text-center text-gray-500">
            #{{ pokemon.id.toString().padStart(3, '0') }}
          </p>
          
          <!-- Navegación -->
          <nav class="mt-6 space-y-2">
            <router-link
              :to="{ name: 'detail-stats', params: { id } }"
              :class="[
                'block px-4 py-3 rounded font-semibold',
                isActiveRoute('detail-stats')
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 hover:bg-gray-200'
              ]"
            >
              📊 Estadísticas
            </router-link>
            
            <router-link
              :to="{ name: 'detail-abilities', params: { id } }"
              :class="[
                'block px-4 py-3 rounded font-semibold',
                isActiveRoute('detail-abilities')
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-100 hover:bg-gray-200'
              ]"
            >
              🎯 Habilidades
            </router-link>
            
            <router-link
              :to="{ name: 'detail-moves', params: { id } }"
              :class="[
                'block px-4 py-3 rounded font-semibold',
                isActiveRoute('detail-moves')
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 hover:bg-gray-200'
              ]"
            >
              ⚔️ Movimientos
            </router-link>
          </nav>
          
        </div>
      </div>
      
      <!-- CONTENIDO DINÁMICO: RouterView -->
      <div class="lg:col-span-2">
        <router-view
          :stats="pokemon.stats"
          :abilities="pokemon.abilities"
          :moves="pokemon.moves"
          :types="pokemon.types"
          :weight="pokemon.weight"
          :height="pokemon.height"
        />
      </div>
      
    </div>
  </div>
</template>
```

---

### Errores comunes con nested routes

#### 1. Olvidar el RouterView en el padre
```vue
<!-- ❌ INCORRECTO -->
<template>
  <div>
    <h1>{{ pokemon.name }}</h1>
    <!-- ¡Falta el RouterView! -->
  </div>
</template>

<!-- ✅ CORRECTO -->
<template>
  <div>
    <h1>{{ pokemon.name }}</h1>
    <router-view />
  </div>
</template>
```

#### 2. Path absoluto en rutas hijas
```javascript
// ❌ INCORRECTO
children: [
  { path: '/abilities' }  // No debe tener / al inicio
]

// ✅ CORRECTO
children: [
  { path: 'abilities' }   // Relativo al padre
]
```

#### 3. No pasar props a RouterView
```vue
<!-- ❌ INCORRECTO -->
<router-view />  <!-- Los hijos no recibirán datos -->

<!-- ✅ CORRECTO -->
<router-view :stats="pokemon.stats" />
```

#### 4. Olvidar declarar props en componentes hijos
```vue
<!-- ❌ INCORRECTO -->
<script>
export default {
  // No hay props
}
</script>

<!-- ✅ CORRECTO -->
<script>
export default {
  props: {
    stats: Array
  }
}
</script>
```

---

## Componentes Reutilizables: Loader, ErrorMsg y NotFound

### ¿Por qué crear componentes reutilizables?

Si usas el mismo código en varios lugares (Home y Detail), es mejor crear un componente.

**❌ Código duplicado (malo):**
```vue
<!-- En Home.vue -->
<div v-if="loading">Cargando...</div>

<!-- En Detail.vue -->
<div v-if="loading">Cargando...</div>

<!-- En About.vue -->
<div v-if="loading">Cargando...</div>
```

**✅ Componente reutilizable (bueno):**
```vue
<!-- En Home.vue, Detail.vue, About.vue -->
<Loader v-if="loading" />
```

---

### Loader.vue - Componente de carga

**Ubicación:** `src/components/Loader.vue`

```vue
<script>
export default {
  name: "Loader"
}
</script>

<template>
  <!-- Contenedor centrado -->
  <div class="flex flex-col items-center justify-center h-64">
    <!-- Emoji de reloj de arena con animación de giro -->
    <div class="text-5xl animate-spin">⏳</div>

    <!-- Texto de carga con pulso -->
    <p class="mt-4 text-xl text-gray-400 font-semibold animate-pulse">Loading data...</p>
  </div>
</template>
```

**🔑 Conceptos:**
- `flex flex-col` → Columna vertical
- `items-center justify-center` → Centrar contenido
- `h-64` → Altura fija
- `animate-spin` → Rotación continua del emoji
- `animate-pulse` → Pulso en el texto
- `text-5xl` → Emoji grande (5xl)
- `text-gray-400` → Texto gris claro

**💡 Tip para verlo en acción:**

Agrega un delay artificial en tu código para ver el loader funcionando:

```javascript
async getPokemons() {
  this.loading = true;

  // ⏱️ SOLO PARA DESARROLLO: Delay artificial para ver el loader
  // Comenta esta línea en producción
  await new Promise(resolve => setTimeout(resolve, 1000));

  try {
    const res = await fetch("...");
    // ...
  }
}
```

**Explicación:**
- `new Promise(resolve => setTimeout(resolve, 1000))` → Espera 1 segundo
- `await` → Pausa la función hasta que termine el timeout
- **Por qué:** Las APIs locales son muy rápidas, el loader desaparece en 0.1s
- **Solución:** Agregar delay artificial de 1 segundo para verlo
- **Producción:** Comentar esta línea (la API real puede ser lenta por sí misma)

---

### ErrorMsg.vue - Componente de error

**Ubicación:** `src/components/ErrorMsg.vue`

```vue
<script>
export default {
  name: "ErrorMsg",
  props: {
    error: {
      type: [String, Error, Object],  // Acepta varios tipos
      default: "Unknown error"
    }
  },
  computed: {
    errorMessage() {
      // Extraer el mensaje del error según su tipo
      if (typeof this.error === 'string') return this.error;
      if (this.error?.message) return this.error.message;
      return "An error occurred";
    }
  }
}
</script>

<template>
  <!-- Contenedor centrado -->
  <div class="flex flex-col items-center justify-center h-64">
    <!-- Emoji de exclamación con animación de pulso -->
    <div class="text-6xl animate-pulse">❗</div>

    <!-- Mensaje de error -->
    <p class="mt-4 text-xl text-red-600 font-semibold">Error:</p>
    <p class="mt-2 text-gray-700">{{ errorMessage }}</p>
  </div>
</template>
```

**🔑 Conceptos:**
- `props: { error }` → Recibe el error como prop
- `type: [String, Error, Object]` → Acepta múltiples tipos
- `computed: errorMessage()` → Procesa el error
- `animate-pulse` → Pulsación continua de Tailwind
- `error?.message` → Optional chaining (evita errores si error es null)

---

### NotFound.vue - Página 404

**Ubicación:** `src/assets/views/NotFound.vue`

```vue
<script>
export default {
  name: "NotFound"
};
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-900">
    <div class="text-center">
      <!-- Mensaje de disculpa -->
      <p class="text-2xl text-gray-300 mb-8">Lo sentimos...</p>
      
      <!-- Mensaje 404 -->
      <h1 class="text-9xl font-bold text-gray-600">404</h1>
      <p class="text-2xl text-gray-300 mb-8">Página no encontrada</p>
      
      <!-- Botón para volver -->
      <router-link
        to="/"
        class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition"
      >
        ← Volver al inicio
      </router-link>
    </div>
  </div>
</template>
```

**🔑 Cómo funciona NotFound:**

1. **Router catch-all:**
```javascript
// En router.js
{
  path: "/:pathMatch(.*)*",  // Cualquier ruta no encontrada
  component: NotFound,
}
```

2. **Qué significa `/:pathMatch(.*)*`:**
- `:pathMatch` → Nombre del parámetro
- `(.*)` → Expresión regular: cualquier carácter
- `*` → Modo repetitivo (múltiples segmentos)

3. **Cuándo se activa:**
```
Usuario escribe: /#/pokemon123    → NotFound ✅
Usuario escribe: /#/asdfgh        → NotFound ✅
Usuario escribe: /#/detail/abc    → NotFound ✅
Usuario escribe: /#/               → Home (ruta válida) ❌
```

---

### ¿Cómo usar estos componentes en Home y Detail?

**Paso 1: Importar los componentes**

```vue
<script>
import Loader from "../../components/Loader.vue";
import ErrorMsg from "../../components/ErrorMsg.vue";

export default {
  components: {
    Loader,
    ErrorMsg
  }
}
</script>
```

**Paso 2: Cambiar el estado de error**

```vue
data() {
  return {
    loading: false,
    error: null  // ← null en vez de false
  }
}
```

**Paso 3: Guardar el error completo en el catch**

```vue
try {
  const res = await fetch(url);
  const data = await res.json();
} catch (error) {
  this.error = error;  // ← Guardar el objeto Error completo
  console.error(error);
}
```

**Paso 4: Usar los componentes en el template**

```vue
<template>
  <div>
    <!-- Loader cuando está cargando -->
    <Loader v-if="loading" />

    <!-- ErrorMsg cuando hay error -->
    <ErrorMsg v-else-if="error" :error="error" />

    <!-- Contenido cuando todo OK -->
    <div v-else>
      <!-- Datos aquí -->
    </div>
  </div>
</template>
```

### Ventajas de esta arquitectura:

✅ **Reutilizable:** Usa `<Loader />` en cualquier vista  
✅ **Consistente:** Mismo diseño en toda la app  
✅ **Mantenible:** Cambiar el loader en un solo lugar  
✅ **Limpio:** Menos código en Home.vue y Detail.vue  
✅ **Flexible:** ErrorMsg muestra el mensaje técnico real  

### Comparación antes vs después:

**❌ Antes (código inline):**
```vue
<template>
  <div v-if="loading" class="flex justify-center items-center h-64">
    <div class="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
  </div>
  <div v-else-if="error" class="bg-red-100 border...">
    Error al cargar
  </div>
</template>
```

**✅ Después (componentes):**
```vue
<template>
  <Loader v-if="loading" />
  <ErrorMsg v-else-if="error" :error="error" />
</template>
```

**Líneas de código:** 6 → 2 (67% menos)  
**Mantenibilidad:** Baja → Alta  
**Consistencia:** Variable → 100%

---

## Pasar Datos entre Componentes

### Método 1: Props (Padre → Hijo)

```vue
<!-- Componente Padre -->
<template>
  <Card :titulo="'Star Wars'" :year="1977" />
</template>

<!-- Componente Hijo (Card.vue) -->
<script>
export default {
  props: {
    titulo: String,
    year: Number
  }
}
</script>

<template>
  <div>
    <h2>{{ titulo }}</h2>
    <p>{{ year }}</p>
  </div>
</template>
```

### Método 2: Router State (entre vistas)

```vue
<!-- Vista A: Enviar datos -->
<router-link :to="{
  name: 'detail',
  params: { id: 1 },
  state: { filmData: { title: 'Star Wars', year: 1977 } }
}">
  Ver detalle
</router-link>

<!-- Vista B: Recibir datos -->
<script>
export default {
  data() {
    return {
      film: history.state.filmData || {}
    }
  }
}
</script>
```

### Método 3: Parámetros de URL

```javascript
// Router
{ path: '/film/:id', component: Film, props: true }

// Vista Film.vue recibe automáticamente
props: ['id']  // id viene de /film/1, /film/2, etc.
```

---

## Ejemplo Completo Paso a Paso

### Objetivo: App de Pokémon con Nested Routes
- ✅ Lista de pokémon (Home)
- ✅ Detalle de pokémon con tabs (Detail)
  - Tab 1: Estadísticas
  - Tab 2: Habilidades
  - Tab 3: Movimientos
  - Tab 4: Información general

### Paso 1: Estructura de carpetas

**IMPORTANTE:** Este proyecto usa `assets/views/` en vez de solo `views/`

```
src/
├── assets/
│   └── views/              # Vistas aquí (páginas)
│       ├── Home.vue
│       ├── Detail.vue
│       └── NotFound.vue
├── components/             # Componentes reutilizables
│   ├── PokemonCard.vue     # Tarjeta individual
│   ├── PokemonStats.vue    # Stats (nested route)
│   ├── PokemonAbilities.vue # Habilidades (nested route)
│   ├── PokemonMoves.vue    # Movimientos (nested route)
│   ├── PokemonTypes.vue    # Tipos (nested route)
│   ├── Loader.vue          # ⏳ Componente de carga
│   └── ErrorMsg.vue        # ❗ Componente de error
├── App.vue                 # Componente raíz con RouterView
├── main.js                 # Punto de entrada
├── router.js               # Configuración de rutas
└── style.css               # Estilos Tailwind
```

**💡 Recuerda:** Si tus vistas están en `assets/views/`, los imports deben ser:
```javascript
import Home from "./assets/views/Home.vue";  // ← Con assets
```

### Paso 2: Router con Nested Routes (`router.js`)

```javascript
import { createRouter, createWebHashHistory } from "vue-router";
import Home from "./assets/views/Home.vue";
import Detail from "./assets/views/Detail.vue";
import NotFound from "./assets/views/NotFound.vue";

// Componentes para nested routes
import PokemonStats from "./components/PokemonStats.vue";
import PokemonAbilities from "./components/PokemonAbilities.vue";
import PokemonMoves from "./components/PokemonMoves.vue";
import PokemonTypes from "./components/PokemonTypes.vue";

const routes = [
  {
    path: "/",                  // URL: /#/
    component: Home,            // Vista de lista
  },
  {
    path: "/detail/:id",        // URL: /#/detail/1
    name: 'detail',             // Nombre para router-link
    component: Detail,          // Vista padre
    props: true,                // Pasar :id como prop
    children: [                 // ← NESTED ROUTES
      {
        path: '',               // /detail/:id (por defecto)
        name: 'detail-stats',
        component: PokemonStats
      },
      {
        path: 'abilities',      // /detail/:id/abilities
        name: 'detail-abilities',
        component: PokemonAbilities
      },
      {
        path: 'moves',          // /detail/:id/moves
        name: 'detail-moves',
        component: PokemonMoves
      },
      {
        path: 'info',           // /detail/:id/info
        name: 'detail-info',
        component: PokemonTypes
      }
    ]
  },
  {
    path: "/:pathMatch(.*)*",   // 404 - cualquier URL no encontrada
    component: NotFound,
  },
];

export const router = createRouter({
  history: createWebHashHistory(),  // URLs con #
  routes
});
```

**🔑 Puntos clave:**
- ✅ Rutas padre tienen `name` para usar en `router-link`
- ✅ `children` define las nested routes
- ✅ `path: ''` es la ruta por defecto (muestra Stats)
- ✅ Paths de hijos son **relativos** (sin `/` inicial)

### Paso 3: Componente Card (`components/PokemonCard.vue`)

```vue
<script>
export default {
  props: {
    pokemon: {
      type: Object,
      required: true
    }
  }
}
</script>

<template>
  <!-- Tarjeta individual de Pokémon -->
  <div class="border-4 border-blue-500 p-4 rounded-lg hover:scale-105 transition">
    <!-- Imagen del Pokémon -->
    <img 
      :src="pokemon.sprites.front_default" 
      :alt="pokemon.name" 
      class="w-32 mx-auto"
    >
    
    <!-- Nombre capitalizado -->
    <h2 class="text-2xl capitalize">{{ pokemon.name }}</h2>
    
    <!-- ID del Pokémon -->
    <p class="text-gray-500">ID: {{ pokemon.id }}</p>
  </div>
</template>
```

**💡 Comentarios clave:**
- `pokemon.sprites.front_default` → Imagen de la API
- `capitalize` → Primera letra mayúscula
- `hover:scale-105` → Efecto zoom al pasar el mouse
- `transition` → Animación suave

### Paso 4: Vista Home (`assets/views/Home.vue`)

```vue
<script>
// Importar componente (ajustar path según estructura)
import PokemonCard from "../../components/PokemonCard.vue";

export default {
  name: "Home",
  components: { PokemonCard },  // Registrar componente

  data() {
    return {
      pokemons: [],      // Array para guardar los pokémon
      loading: false,    // Estado de carga
      error: false       // Estado de error
    };
  },

  methods: {
    async getPokemons() {
      this.loading = true;  // Activar loading

      // ⏱️ SOLO PARA DESARROLLO: Delay artificial para ver el loader
      // Comenta esta línea en producción
      await new Promise(resolve => setTimeout(resolve, 2000));

      try {
        // 1. Obtener lista de 20 pokémon
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
        const data = await res.json();

        // 2. Para cada pokémon, obtener sus detalles completos
        for (let pokemon of data.results) {
          const detailRes = await fetch(pokemon.url);
          const detail = await detailRes.json();
          this.pokemons.push(detail);  // Agregar al array
        }
        
      } catch (error) {
        this.error = true;
        console.error(error);
        
      } finally {
        this.loading = false;  // Desactivar loading siempre
      }
    },
  },

  mounted() {
    // Cargar pokémon cuando el componente esté listo
    this.getPokemons();
  }
};
</script>

<template>
  <div class="container mx-auto p-4">
    <!-- Título -->
    <h1 class="text-4xl font-bold mb-8">Pokédex</h1>

    <!-- Estado: Cargando (componente reutilizable) -->
    <Loader v-if="loading" />

    <!-- Estado: Error (componente reutilizable) -->
    <ErrorMsg v-else-if="error" :error="error" />

    <!-- Estado: Datos cargados -->
    <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <!-- Cada pokémon es un router-link clickeable -->
      <router-link 
        v-for="pokemon in pokemons" 
        :key="pokemon.id"
        :to="{ name: 'detail', params: { id: pokemon.id } }"
      >
        <!-- Pasar datos al componente hijo -->
        <PokemonCard :pokemon="pokemon" />
      </router-link>
    </div>
  </div>
</template>
```

**🔑 Conceptos importantes:**

1. **Import path:** `"../../components/"` porque estamos en `assets/views/`
2. **Componentes reutilizables:** `Loader` y `ErrorMsg` se usan igual en Home y Detail
3. **error: null vs error: false:** `null` permite guardar el objeto Error completo
4. **:error="error":** Pasar el error como prop a ErrorMsg
5. **v-if / v-else-if / v-else:** Mostrar diferentes estados
6. **router-link con name:** Navegación sin recargar página
7. **:to="{ name: 'detail', params: { id } }":** Pasar parámetros en la URL

### Paso 5: Vista Detail con Nested Routes (`assets/views/Detail.vue`)

```vue
<script>
export default {
  name: "Detail",
  props: ['id'],  // ID del pokémon desde la URL

  data() {
    return {
      pokemon: null,    // Datos del pokémon
      loading: false,   // Estado de carga
      error: false      // Estado de error
    }
  },

  methods: {
    async getPokemon() {
      this.loading = true;

      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${this.id}`);
        this.pokemon = await res.json();

      } catch (error) {
        this.error = true;
        console.error(error);

      } finally {
        this.loading = false;
      }
    },

    isActiveRoute(routeName) {
      // Detectar si una ruta nested está activa
      return this.$route.name === routeName;
    }
  },

  watch: {
    // Recargar datos cuando cambia el ID en la URL
    id() {
      this.getPokemon();
    }
  },

  mounted() {
    // Cargar pokémon al montar el componente
    this.getPokemon();
  }
};
</script>

<template>
  <div class="container mx-auto p-4">
    <!-- Botón volver -->
    <router-link to="/" class="text-blue-500 hover:underline mb-4 inline-block">
      ← Volver a la lista
    </router-link>

    <!-- Loading: Spinner animado -->
    <div v-if="loading" class="flex justify-center items-center h-64">
      <div class="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
    </div>

    <!-- Error: Mensaje de error -->
    <div v-else-if="error" class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
      Error al cargar el Pokémon
    </div>

    <!-- Contenido: Layout de 2 columnas -->
    <div v-else-if="pokemon" class="grid grid-cols-1 lg:grid-cols-3 gap-6">

      <!-- COLUMNA IZQUIERDA: Sidebar fijo con imagen y navegación -->
      <div class="lg:col-span-1">
        <div class="bg-gray-600 p-6 rounded-lg shadow-xl sticky top-4">
          
          <!-- Imagen de alta calidad -->
          <div class="text-center mb-4">
            <img
              :src="pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default"
              :alt="pokemon.name"
              class="w-full max-w-xs mx-auto"
            >
          </div>

          <!-- Nombre y número -->
          <div class="text-center mb-6">
            <p class="text-gray-200 text-sm">
              ID #{{ pokemon.id.toString().padStart(3, '0') }}
            </p>
            <h1 class="text-4xl font-bold capitalize">{{ pokemon.name }}</h1>
          </div>

          <!-- NAVEGACIÓN LATERAL: Links a nested routes -->
          <nav class="space-y-2">
            <!-- Stats -->
            <router-link
              :to="{ name: 'detail-stats', params: { id: id } }"
              :class="[
                'block px-4 py-3 rounded-lg font-semibold transition',
                isActiveRoute('detail-stats')
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-300 hover:bg-gray-400 text-gray-700'
              ]"
            >
              📊 Estadísticas
            </router-link>

            <!-- Abilities -->
            <router-link
              :to="{ name: 'detail-abilities', params: { id: id } }"
              :class="[
                'block px-4 py-3 rounded-lg font-semibold transition',
                isActiveRoute('detail-abilities')
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-300 hover:bg-gray-400 text-gray-700'
              ]"
            >
              🎯 Habilidades
            </router-link>

            <!-- Moves -->
            <router-link
              :to="{ name: 'detail-moves', params: { id: id } }"
              :class="[
                'block px-4 py-3 rounded-lg font-semibold transition',
                isActiveRoute('detail-moves')
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-300 hover:bg-gray-400 text-gray-700'
              ]"
            >
              ⚔️ Movimientos
            </router-link>

            <!-- Info -->
            <router-link
              :to="{ name: 'detail-info', params: { id: id } }"
              :class="[
                'block px-4 py-3 rounded-lg font-semibold transition',
                isActiveRoute('detail-info')
                  ? 'bg-green-500 text-white'
                  : 'bg-gray-300 hover:bg-gray-400 text-gray-700'
              ]"
            >
              📋 Información
            </router-link>
          </nav>

        </div>
      </div>

      <!-- COLUMNA DERECHA: RouterView para nested routes -->
      <div class="lg:col-span-2">
        <!-- Aquí se renderizan los componentes hijos según la ruta -->
        <router-view
          v-if="pokemon"
          :stats="pokemon.stats"
          :abilities="pokemon.abilities"
          :moves="pokemon.moves"
          :types="pokemon.types"
          :weight="pokemon.weight"
          :height="pokemon.height"
        />
      </div>

    </div>
  </div>
</template>

<style scoped>
/* Animaciones suaves para transiciones entre routes */
.v-enter-active,
.v-leave-active {
  transition: opacity 0.3s ease;
}

.v-enter-from,
.v-leave-to {
  opacity: 0;
}
</style>
```

**🔑 Conceptos clave:**

1. **`props: ['id']`:** Recibe el ID desde la URL (`/detail/1` → id = "1")
2. **`watch: { id() }`:** Recarga datos si cambias de `/detail/1` a `/detail/2`
3. **`isActiveRoute()`:** Detecta qué tab está activo para resaltarlo
4. **`sticky top-4`:** El sidebar se queda fijo al hacer scroll
5. **`<router-view />`:** Aquí se renderizan los componentes nested (Stats, Abilities, etc.)
6. **Pasar props a RouterView:** Los datos del pokémon se pasan a los hijos
7. **`:class="[...]"`:** Array de clases dinámicas para botones activos

### Paso 6: Componentes Nested (`components/Pokemon*.vue`)

#### A) PokemonStats.vue - Estadísticas con animación

```vue
<script>
export default {
  name: "PokemonStats",
  props: {
    stats: { type: Array, required: true }
  },
  
  data() {
    return {
      animated: false  // Controla la animación de las barras
    }
  },
  
  computed: {
    totalStats() {
      return this.stats.reduce((sum, stat) => sum + stat.base_stat, 0);
    }
  },
  
  methods: {
    getStatColor(value) {
      // Color según el valor del stat
      if (value >= 100) return 'bg-green-500';
      if (value >= 70) return 'bg-blue-500';
      if (value >= 50) return 'bg-yellow-500';
      return 'bg-red-500';
    },
    
    getStatWidth(value) {
      // Si no está animado, retornar 0 (inicio de animación)
      if (!this.animated) return 0;
      // Si está animado, calcular porcentaje
      return Math.min((value / 255) * 100, 100);
    }
  },
  
  mounted() {
    // Activar animación después de 100ms
    setTimeout(() => {
      this.animated = true;
    }, 100);
  }
}
</script>

<template>
  <div class="p-4 bg-gray-600 rounded-lg shadow-xl">
    <h3 class="text-2xl font-bold mb-4 text-orange-300">📊 Estadísticas</h3>

    <!-- Total de stats -->
    <div class="bg-gray-800 p-4 rounded-lg shadow-inner shadow-black mb-4">
      <p class="text-center text-2xl font-bold text-white">
        Total de puntos: {{ totalStats }}
      </p>
    </div>

    <!-- Lista de stats con barras animadas -->
    <div class="space-y-3">
      <div v-for="stat in stats" :key="stat.stat.name" class="bg-gray-700 p-3 rounded-lg shadow">
        
        <!-- Nombre y valor -->
        <div class="flex justify-between mb-1">
          <span class="font-semibold capitalize text-sm text-gray-300">
            {{ stat.stat.name.replace('-', ' ') }}
          </span>
          <span class="font-bold text-gray-300">{{ stat.base_stat }}</span>
        </div>

        <!-- Barra de progreso animada -->
        <div class="w-full bg-gray-600 rounded-full h-3">
          <div
            :class="`${getStatColor(stat.base_stat)} h-3 rounded-full transition-all duration-1000`"
            :style="`width: ${getStatWidth(stat.base_stat)}%`"
          ></div>
        </div>
        
      </div>
    </div>
  </div>
</template>
```

**🔑 Puntos clave:**
- `animated: false` → Las barras empiezan en 0
- `setTimeout()` en `mounted()` → Activa la animación
- `transition-all duration-1000` → Animación de 1 segundo
- `getStatWidth()` retorna 0 o el valor real según `animated`

---

#### B) PokemonAbilities.vue - Habilidades

```vue
<script>
export default {
  name: "PokemonAbilities",
  props: {
    abilities: { type: Array, required: true }
  }
}
</script>

<template>
  <div class="p-4 bg-gray-600 rounded-lg shadow-xl">
    <h3 class="text-2xl font-bold mb-4 text-purple-300">🎯 Habilidades</h3>

    <div class="space-y-3">
      <div
        v-for="ability in abilities"
        :key="ability.ability.name"
        class="bg-gray-700 p-4 rounded-lg shadow border-l-8 border-purple-500"
      >
        <!-- Nombre de la habilidad -->
        <h4 class="font-bold text-lg capitalize mb-1 text-gray-200">
          {{ ability.ability.name.replace('-', ' ') }}
        </h4>
        
        <!-- Marca si es habilidad oculta -->
        <p v-if="ability.is_hidden" class="text-sm text-purple-300">
          ⭐ Habilidad Oculta
        </p>
      </div>
    </div>
  </div>
</template>
```

---

#### C) PokemonMoves.vue - Movimientos

```vue
<script>
export default {
  name: "PokemonMoves",
  props: {
    moves: { type: Array, required: true }
  },
  
  computed: {
    firstTenMoves() {
      // Mostrar solo los primeros 10
      return this.moves.slice(0, 10);
    }
  }
}
</script>

<template>
  <div class="p-4 bg-gray-600 rounded-lg shadow-xl">
    <h3 class="text-2xl font-bold mb-4 text-blue-300">⚔️ Movimientos</h3>

    <!-- Contador -->
    <div class="bg-gray-800 p-4 rounded-lg shadow-inner shadow-black mb-4">
      <p class="text-center text-sm font-bold text-white">
        Mostrando 10 de {{ moves.length }} movimientos
      </p>
    </div>

    <!-- Grid de movimientos -->
    <div class="grid grid-cols-2 gap-2">
      <div
        v-for="move in firstTenMoves"
        :key="move.move.name"
        class="bg-gray-700 px-3 py-2 rounded shadow text-sm capitalize text-gray-300"
      >
        {{ move.move.name.replace('-', ' ') }}
      </div>
    </div>
  </div>
</template>
```

---

#### D) PokemonTypes.vue - Tipos e información

```vue
<script>
export default {
  name: "PokemonTypes",
  props: {
    types: { type: Array, required: true },
    weight: { type: Number, required: true },
    height: { type: Number, required: true }
  },
  
  computed: {
    typeColors() {
      // Colores por tipo de Pokémon
      return {
        normal: 'bg-gray-400',
        fire: 'bg-red-500',
        water: 'bg-blue-500',
        electric: 'bg-yellow-400',
        grass: 'bg-green-500',
        ice: 'bg-blue-200',
        fighting: 'bg-red-700',
        poison: 'bg-purple-500',
        ground: 'bg-yellow-600',
        flying: 'bg-indigo-400',
        psychic: 'bg-pink-500',
        bug: 'bg-green-400',
        rock: 'bg-yellow-700',
        ghost: 'bg-purple-700',
        dragon: 'bg-indigo-700',
        dark: 'bg-gray-800',
        steel: 'bg-gray-500',
        fairy: 'bg-pink-300'
      };
    }
  }
}
</script>

<template>
  <div class="p-4 bg-gray-600 rounded-lg shadow-xl">
    <h3 class="text-2xl font-bold mb-4 text-green-300">📋 Información General</h3>

    <div class="space-y-4">
      
      <!-- Card de Tipos -->
      <div class="bg-gray-700 p-4 rounded-lg shadow">
        <h4 class="font-bold mb-2 text-gray-200">Tipos</h4>
        <div class="flex gap-2">
          <span
            v-for="type in types"
            :key="type.type.name"
            :class="`${typeColors[type.type.name] || 'bg-gray-400'} text-white px-4 py-2 rounded-full text-sm font-bold capitalize`"
          >
            {{ type.type.name }}
          </span>
        </div>
      </div>

      <!-- Card de Medidas -->
      <div class="bg-gray-700 p-4 rounded-lg shadow">
        <h4 class="font-bold mb-2 text-gray-200">Medidas</h4>
        <div class="grid grid-cols-2 gap-4">
          <!-- Peso -->
          <div>
            <p class="text-gray-300 text-sm">Peso</p>
            <p class="text-2xl font-bold text-white">
              {{ (weight / 10).toFixed(1) }} kg
            </p>
          </div>
          
          <!-- Altura -->
          <div>
            <p class="text-gray-300 text-sm">Altura</p>
            <p class="text-2xl font-bold text-white">
              {{ (height / 10).toFixed(1) }} m
            </p>
          </div>
        </div>
      </div>
      
    </div>
  </div>
</template>
```

---

### Paso 7: App principal (`App.vue`)

**⚠️ IMPORTANTE:** Con router, App.vue es SOLO un contenedor con `<RouterView />`

```vue
<template>
  <!-- Contenedor principal con fondo gris -->
  <div class="min-h-screen bg-gray-100">
    <!-- RouterView: aquí se renderizan las vistas según la URL -->
    <RouterView />
  </div>
</template>
```

**🔑 Conceptos:**
- `min-h-screen` → Altura mínima de 100vh (toda la pantalla)
- `bg-gray-100` → Fondo gris claro
- `<RouterView />` → Muestra `Home.vue` o `Detail.vue` según la URL
- **NO hay `<script>`** → App.vue no necesita lógica cuando usa router

---

### Paso 8: Punto de entrada (`main.js`)

```javascript
import { createApp } from 'vue';
import App from './App.vue';
import { router } from './router.js';  // Importar router
import './style.css';  // Importar estilos Tailwind

// 1. Crear la aplicación
// 2. Usar el router
// 3. Montar en el div#app del index.html
createApp(App)
  .use(router)  // ← OBLIGATORIO: Registrar router
  .mount('#app');
```

**🔑 Conceptos:**
- `createApp(App)` → Crea la instancia de Vue
- `.use(router)` → Registra el router (OBLIGATORIO)
- `.mount('#app')` → Monta la app en `<div id="app"></div>` del HTML
- **Orden importante:** Primero `use()`, luego `mount()`

---

## 🔄 Flujo Completo: Cómo Funciona el Proyecto

### Paso a paso cuando el usuario abre la app:

```
1. Usuario abre: http://localhost:5173/
   ↓
2. index.html carga main.js
   ↓
3. main.js crea la app y registra el router
   ↓
4. App.vue se monta con <RouterView />
   ↓
5. Router ve la URL "/" 
   ↓
6. Router carga Home.vue dentro de RouterView
   ↓
7. Home.vue ejecuta mounted() → llama a getPokemons()
   ↓
8. getPokemons() hace fetch a la API
   ↓
9. API devuelve 20 pokémon
   ↓
10. Home.vue guarda los datos en this.pokemons
    ↓
11. Template de Home.vue renderiza las PokemonCard
    ↓
12. Usuario ve 20 tarjetas en pantalla ✅
```

### ¿Qué pasa cuando hacen click en un Pokémon?

```
1. Usuario hace click en tarjeta de Bulbasaur
   ↓
2. router-link navega a: /#/detail/1
   ↓
3. Router ve "/detail/1"
   ↓
4. Router carga Detail.vue con id=1
   ↓
5. Router también carga la ruta nested por defecto (detail-stats)
   ↓
6. Detail.vue ejecuta mounted() → llama a getPokemon()
   ↓
7. getPokemon() hace fetch a la API con id=1
   ↓
8. API devuelve datos de Bulbasaur
   ↓
9. Detail.vue guarda datos en this.pokemon
   ↓
10. Template renderiza:
    - Sidebar con imagen y navegación
    - RouterView interno carga PokemonStats.vue
    ↓
11. PokemonStats.vue recibe stats como prop
    ↓
12. PokemonStats activa animación de barras
    ↓
13. Usuario ve detalle de Bulbasaur con stats animados ✅
```

### ¿Qué pasa al cambiar de tab?

```
1. Usuario hace click en "🎯 Habilidades"
   ↓
2. router-link navega a: /#/detail/1/abilities
   ↓
3. Router ve "/detail/1/abilities"
   ↓
4. Router mantiene Detail.vue (componente padre)
   ↓
5. Router cambia el RouterView interno a PokemonAbilities.vue
   ↓
6. Detail.vue pasa abilities como prop
   ↓
7. PokemonAbilities renderiza las habilidades
   ↓
8. Usuario ve la sección de habilidades ✅
```

### Diagrama visual:

```
┌─────────────────────────────────────────┐
│ index.html                              │
│  └─ <div id="app"></div>               │
└─────────────────┬───────────────────────┘
                  │
                  ▼
         ┌────────────────┐
         │ main.js        │
         │ - createApp()  │
         │ - use(router)  │
         │ - mount()      │
         └────────┬───────┘
                  │
                  ▼
         ┌────────────────┐
         │ App.vue        │
         │ <RouterView /> │ ← Contenedor dinámico
         └────────┬───────┘
                  │
      ┌───────────┴────────────┐
      │                        │
      ▼                        ▼
┌──────────┐          ┌──────────────────┐
│ Home.vue │          │ Detail.vue       │
│          │          │  <RouterView />  │ ← Segundo nivel
│ Lista de │          │                  │
│ Pokémon  │          └────────┬─────────┘
└──────────┘                   │
                   ┌───────────┼───────────┬───────────┐
                   │           │           │           │
                   ▼           ▼           ▼           ▼
              PokemonStats PokemonAbilities PokemonMoves PokemonTypes
```

---

## 🎯 Checklist de Conceptos Clave

### API y Fetch
- [ ] Entiendo qué es una API
- [ ] Sé usar `fetch()` para obtener datos
- [ ] Sé convertir respuesta a JSON con `.json()`
- [ ] Uso `async/await` correctamente
- [ ] Manejo errores con `try/catch`
- [ ] Guardo datos en `data()` de Vue

### Router
- [ ] Sé configurar rutas en `router.js`
- [ ] Uso `<RouterView>` para mostrar vistas
- [ ] Uso `<router-link>` en lugar de `<a>`
- [ ] Entiendo parámetros dinámicos (`:id`)
- [ ] Sé usar `props: true` para recibir parámetros

### Nested Routes
- [ ] Entiendo qué son rutas anidadas
- [ ] Sé configurar `children` en el router
- [ ] Detecto ruta activa con `this.$route.name`

### Componentes
- [ ] Sé crear componentes reutilizables
- [ ] Uso `props` para recibir datos
- [ ] Diferencio entre componentes y vistas

### Vue Básico
- [ ] Entiendo `data()` para guardar estado
- [ ] Uso `computed` para cálculos derivados
- [ ] Uso `methods` para funciones
- [ ] Uso `mounted()` para cargar datos iniciales
- [ ] Uso directivas: `v-if`, `v-for`, `v-bind` (`:`)

---

## 📖 Recursos Adicionales

- **Vue Docs:** https://vuejs.org
- **Vue Router Docs:** https://router.vuejs.org
- **Tailwind Docs:** https://tailwindcss.com
- **PokeAPI:** https://pokeapi.co
- **SWAPI:** https://swapi.info

---

## 🔧 Conceptos JavaScript Útiles en el Proyecto

### 1. Optional Chaining (`?.`)

**¿Qué es?** Acceder a propiedades sin causar error si son `null` o `undefined`.

```javascript
// ❌ Sin optional chaining (puede dar error)
const imagen = pokemon.sprites.other['official-artwork'].front_default;
// Si pokemon.sprites.other es undefined → ERROR

// ✅ Con optional chaining (seguro)
const imagen = pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites.front_default;
// Si algo es undefined → devuelve undefined (no error)
```

**En el proyecto:**
```vue
<!-- Detail.vue -->
<img :src="pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default" />
```

**Explicación:**
- `||` → Operador OR: si lo primero falla, usa lo segundo
- Fallback: Si no hay artwork oficial, usa el sprite normal

---

### 2. `padStart()` - Rellenar con ceros

**¿Qué hace?** Agregar caracteres al inicio de un string hasta alcanzar una longitud.

```javascript
// ❌ Sin padStart
pokemon.id  // → 1, 25, 150

// ✅ Con padStart
pokemon.id.toString().padStart(3, '0')  // → 001, 025, 150
```

**Parámetros:**
- `3` → Longitud total deseada
- `'0'` → Carácter de relleno

**En el proyecto:**
```vue
<!-- Detail.vue -->
<p>ID #{{ pokemon.id.toString().padStart(3, '0') }}</p>
<!-- Resultado: ID #001, ID #025, ID #150 -->
```

---

### 3. Template Literals (backticks)

**¿Qué son?** Strings con variables interpoladas usando `${}`.

```javascript
// ❌ Concatenación antigua
const url = "https://pokeapi.co/api/v2/pokemon/" + this.id;

// ✅ Template literal (moderno)
const url = `https://pokeapi.co/api/v2/pokemon/${this.id}`;
```

**Ventajas:**
- Más legible
- Permite expresiones: `${this.id * 2}`
- Permite multi-línea

---

### 4. Array Methods: `.reduce()`, `.slice()`, `.filter()`

#### `.reduce()` - Sumar valores
```javascript
// Calcular total de stats
const total = pokemon.stats.reduce((sum, stat) => sum + stat.base_stat, 0);
// sum = acumulador (empieza en 0)
// stat = cada elemento del array
// sum + stat.base_stat = nueva suma
```

#### `.slice()` - Extraer porción
```javascript
// Primeros 10 movimientos
const firstTen = pokemon.moves.slice(0, 10);
// 0 = índice inicial
// 10 = índice final (no incluido)
```

#### `.filter()` - Filtrar elementos
```javascript
// Pokémon que contienen "char" en el nombre
const filtered = pokemons.filter(p => 
  p.name.toLowerCase().includes('char')
);
```

---

### 5. Destructuring

**¿Qué es?** Extraer valores de objetos/arrays en variables.

```javascript
// ❌ Sin destructuring
const name = pokemon.name;
const id = pokemon.id;
const types = pokemon.types;

// ✅ Con destructuring
const { name, id, types } = pokemon;
```

**En arrays:**
```javascript
const [first, second] = pokemon.types;
// first = pokemon.types[0]
// second = pokemon.types[1]
```

---

### 6. Computed vs Methods

**Computed (propiedades calculadas):**
```javascript
computed: {
  totalStats() {
    return this.stats.reduce((sum, stat) => sum + stat.base_stat, 0);
  }
}
```
- ✅ Se **cachea** (solo recalcula si cambian sus dependencias)
- ✅ Uso: `{{ totalStats }}` (sin paréntesis)
- ✅ Mejor para valores derivados

**Methods (métodos):**
```javascript
methods: {
  getStatColor(value) {
    if (value >= 100) return 'bg-green-500';
    return 'bg-red-500';
  }
}
```
- ✅ Se ejecuta **cada vez** que se llama
- ✅ Uso: `{{ getStatColor(stat.value) }}` (con paréntesis)
- ✅ Mejor para acciones o con parámetros

**Cuándo usar cada uno:**
```javascript
// ✅ Computed: Valor que depende de data
computed: {
  pokemonName() {
    return this.pokemon.name.toUpperCase();
  }
}

// ✅ Method: Función que recibe parámetros
methods: {
  formatName(name) {
    return name.toUpperCase();
  }
}
```

---

### 7. Async/Await explicado paso a paso

```javascript
async function getPokemon() {
  // 1. async → Esta función retorna una Promise
  // 2. Permite usar await dentro
  
  const res = await fetch(url);
  // 3. await → Pausa la ejecución hasta que fetch termine
  // 4. res = Response object
  
  const data = await res.json();
  // 5. await → Pausa hasta que .json() termine
  // 6. data = objeto JavaScript
  
  return data;
  // 7. return en async → retorna Promise.resolve(data)
}
```

**Equivalente con Promises:**
```javascript
function getPokemon() {
  return fetch(url)
    .then(res => res.json())
    .then(data => data);
}
```

---

### 8. Try/Catch/Finally

```javascript
try {
  // Código que puede fallar
  const res = await fetch(url);
  const data = await res.json();
  
} catch (error) {
  // Se ejecuta SI hay error
  this.error = error;
  console.error(error);
  
} finally {
  // Se ejecuta SIEMPRE (error o no)
  this.loading = false;
}
```

**Flujo:**
```
1. Intenta ejecutar try
2. Si falla → ejecuta catch
3. SIEMPRE ejecuta finally (al final)
```

---

## 🛠️ Herramientas de Desarrollo

### Vue DevTools (extensión de navegador)

**¿Qué es?** Extensión para Chrome/Firefox que te permite inspeccionar componentes Vue.

**Instalación:**
1. Chrome: https://chrome.google.com/webstore → Buscar "Vue DevTools"
2. Firefox: https://addons.mozilla.org → Buscar "Vue DevTools"

**Funciones:**
- Ver componentes en árbol
- Inspeccionar data, props, computed
- Ver eventos emitidos
- Time-travel debugging
- Ver rutas de Vue Router

**Cómo usar:**
1. Instalar extensión
2. Abrir DevTools (F12)
3. Ir a tab "Vue"
4. Explorar componentes

**Ventajas:**
- Ver `this.pokemon` en tiempo real
- Ver si props llegan correctamente
- Debuggear rutas y navegación
- Ver performance de computed

---

## 💡 Consejos Finales

1. **Empieza simple:** Primero haz que funcione, luego mejóralo
2. **Console.log es tu amigo:** Úsalo para ver qué datos recibes
3. **Lee los errores:** Casi siempre te dicen qué está mal
4. **Practica con APIs públicas:** Pokémon, Rick & Morty, Star Wars
5. **No copies código sin entenderlo:** Lee línea por línea
6. **Usa las DevTools de Vue:** Extensión de Chrome/Firefox muy útil
7. **Verifica las rutas de importación:** El 80% de errores son rutas incorrectas
8. **Usa autocompletado:** Ctrl+Espacio en VSCode te ayuda con las rutas

## 🎨 Mejoras opcionales para tu proyecto

### 1. Loading spinner animado
```vue
<template>
  <div v-if="loading" class="flex justify-center items-center h-screen">
    <div class="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
  </div>
</template>
```

### 2. Búsqueda de Pokémon
```vue
<script>
export default {
  data() {
    return {
      searchQuery: '',
      pokemons: []
    }
  },
  computed: {
    filteredPokemons() {
      return this.pokemons.filter(p => 
        p.name.toLowerCase().includes(this.searchQuery.toLowerCase())
      )
    }
  }
}
</script>

<template>
  <input 
    v-model="searchQuery" 
    placeholder="Buscar Pokémon..."
    class="border p-2 rounded w-full mb-4"
  >
  <div v-for="pokemon in filteredPokemons" :key="pokemon.id">
    <!-- Cards -->
  </div>
</template>
```

### 3. Infinite scroll (cargar más)
```vue
<script>
export default {
  data() {
    return {
      offset: 0,
      limit: 20
    }
  },
  methods: {
    async loadMore() {
      this.offset += this.limit;
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon?offset=${this.offset}&limit=${this.limit}`);
      const data = await res.json();
      // Agregar nuevos pokémon al array existente
    }
  },
  mounted() {
    window.addEventListener('scroll', () => {
      if (window.scrollY + window.innerHeight >= document.body.scrollHeight) {
        this.loadMore();
      }
    });
  }
}
</script>
```

---

## 🚨 Errores Comunes

### 1. "Module not found" - Rutas de importación incorrectas
```javascript
// ❌ Problema: El router busca las vistas en la ruta equivocada
import Home from "./views/Home.vue";  // No existe esta carpeta

// ✅ Solución: Verificar dónde están realmente las vistas
import Home from "./assets/views/Home.vue";  // Ruta correcta

// 💡 Regla: Cuenta los niveles de carpetas
// src/router.js → src/assets/views/Home.vue = "./assets/views/Home.vue"
// src/assets/views/Home.vue → src/components/Card.vue = "../../components/Card.vue"
```

**Cómo diagnosticar:**
- Mira el error en consola: `Could not resolve './views/Home.vue'`
- Verifica dónde están tus archivos: `ls src/`
- Ajusta la ruta del import según la estructura real

### 2. "Cannot read property of undefined"
```javascript
// ❌ Problema
const name = pokemon.name;  // pokemon es undefined

// ✅ Solución
const name = pokemon?.name || 'Sin nombre';
```

### 3. "Forgot to await"
```javascript
// ❌ Problema
const data = fetch(url).json();  // Faltan los await

// ✅ Solución
const response = await fetch(url);
const data = await response.json();
```

### 4. "Router-link no funciona"
```javascript
// ❌ Problema
<router-link to="{ name: 'detail', params: { id: 1 } }">

// ✅ Solución (falta el : antes de to)
<router-link :to="{ name: 'detail', params: { id: 1 } }">
```

### 5. "Props no llegan"
```javascript
// ❌ Problema: router sin props: true
{ path: '/detail/:id', component: Detail }

// ✅ Solución
{ path: '/detail/:id', component: Detail, props: true }
```

### 6. Error 404 en producción (GitHub Pages, Netlify, etc.)
```javascript
// ❌ Problema: createWebHistory() no funciona sin configuración del servidor
export const router = createRouter({
  history: createWebHistory()
});

// ✅ Solución temporal: Usar hash mode
export const router = createRouter({
  history: createWebHashHistory()  // URLs con #
});
```

### 7. Error de sintaxis en finally
```javascript
// ❌ INCORRECTO (paréntesis en vez de llaves)
try {
  // código
} catch (error) {
  // manejo de error
} finally (      // ← ERROR: debería ser {
  this.loading = false;
)                // ← ERROR: debería ser }

// ✅ CORRECTO
try {
  // código
} catch (error) {
  // manejo de error
} finally {      // ← llaves correctas
  this.loading = false;
}
```

### 8. NotFound.vue vacío
```vue
<!-- ❌ Problema: Componente vacío, no muestra nada -->
<template>
  <div></div>
</template>

<!-- ✅ Solución: Agregar contenido al 404 -->
<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="text-center">
      <h1 class="text-9xl font-bold text-gray-800">404</h1>
      <p class="text-2xl text-gray-600 mb-8">Página no encontrada</p>
      <router-link to="/" class="bg-blue-500 text-white py-3 px-6 rounded-lg">
        ← Volver al inicio
      </router-link>
    </div>
  </div>
</template>
```

---

## ✅ Checklist: Archivos necesarios para que funcione

Antes de empezar a debuggear, **verifica que existan todos estos archivos**:

```
src/
├── App.vue ✅ (debe tener <RouterView />)
├── main.js ✅ (debe importar y usar el router)
├── router.js ✅ (configuración de rutas)
├── style.css ✅ (debe tener @tailwind directives)
├── components/
│   └── PokemonCard.vue ✅
└── views/ (o assets/views/)
    ├── Home.vue ✅
    ├── Detail.vue ✅
    └── NotFound.vue ✅
```

### Verificación rápida de archivos:

```bash
# Listar todos los archivos Vue y JS
find src -name "*.vue" -o -name "*.js"

# Deberías ver exactamente estos archivos:
# src/App.vue
# src/main.js
# src/router.js
# src/components/PokemonCard.vue
# src/assets/views/Home.vue (o src/views/Home.vue)
# src/assets/views/Detail.vue
# src/assets/views/NotFound.vue
```

### Contenido mínimo de cada archivo:

#### `src/App.vue` (OBLIGATORIO)
```vue
<template>
  <div class="min-h-screen bg-gray-100">
    <RouterView />
  </div>
</template>
```
❌ **Error común:** Archivo vacío o sin `<RouterView />`

#### `src/main.js` (OBLIGATORIO)
```javascript
import { createApp } from 'vue';
import App from './App.vue';
import { router } from './router.js';
import './style.css';

createApp(App).use(router).mount('#app');
```
❌ **Error común:** Falta `.use(router)`

#### `src/style.css` (OBLIGATORIO)
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```
❌ **Error común:** Archivo sin las directivas de Tailwind

---

## 🔧 Troubleshooting: Proyecto no funciona

### Checklist de diagnóstico

Cuando el proyecto no funcione, verifica en este orden:

#### 1️⃣ ¿Están todas las dependencias instaladas?
```bash
npm install
```
**Síntoma:** Error `Cannot find module 'vue-router'`

#### 2️⃣ ¿Las rutas de importación son correctas?
```bash
# Ver estructura de carpetas
ls -R src/

# Verificar dónde están las vistas
find src/ -name "*.vue"
```
**Síntoma:** Error `[UNRESOLVED_IMPORT] Could not resolve './views/Home.vue'`

**Solución:**
- Abre `src/router.js`
- Verifica que las rutas coincidan con tu estructura:
  ```javascript
  // Si views está en src/views/
  import Home from "./views/Home.vue";
  
  // Si views está en src/assets/views/
  import Home from "./assets/views/Home.vue";
  ```

#### 3️⃣ ¿Los imports dentro de componentes son correctos?
**Síntoma:** Error `Failed to resolve component: PokemonCard`

**Solución en `Home.vue`:**
```javascript
// Si estás en: src/views/Home.vue
import Card from "../components/Card.vue";  // Sube 1 nivel

// Si estás en: src/assets/views/Home.vue
import Card from "../../components/Card.vue";  // Sube 2 niveles
```

#### 4️⃣ ¿El router está registrado en main.js?
```javascript
import { createApp } from 'vue';
import App from './App.vue';
import { router } from './router.js';  // ← Debe estar importado
import './style.css';

createApp(App)
  .use(router)  // ← Debe estar registrado
  .mount('#app');
```

#### 5️⃣ ¿App.vue tiene RouterView?
```vue
<template>
  <div>
    <RouterView />  <!-- ← Debe estar aquí -->
  </div>
</template>
```

#### 6️⃣ ¿Tailwind está configurado correctamente?
**Verifica `src/style.css`:**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

**Verifica `tailwind.config.js`:**
```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",  // ← Debe incluir .vue
  ],
  // ...
}
```

#### 7️⃣ ¿El servidor está corriendo?
```bash
# Detener servidor anterior (si hay conflictos de puerto)
pkill -f vite

# Iniciar de nuevo
npm run dev
```

### 🚑 Fix rápido completo

Si nada funciona, ejecuta esto paso a paso:

```bash
# 1. Limpiar node_modules
rm -rf node_modules package-lock.json

# 2. Reinstalar
npm install

# 3. Verificar estructura
ls -la src/
ls -la src/views/ || ls -la src/assets/views/

# 4. Iniciar servidor
npm run dev
```

### 🔍 Script de verificación automática

Copia y pega esto en tu terminal para verificar todo:

```bash
echo "🔍 VERIFICANDO PROYECTO POKEDEX..."
echo ""

# Verificar archivos obligatorios
echo "📁 Archivos necesarios:"
files=(
  "src/App.vue"
  "src/main.js"
  "src/router.js"
  "src/style.css"
  "src/components/PokemonCard.vue"
  "package.json"
  "index.html"
  "tailwind.config.js"
)

for file in "${files[@]}"; do
  if [ -f "$file" ]; then
    echo "✅ $file"
  else
    echo "❌ FALTA: $file"
  fi
done

# Verificar vistas (pueden estar en 2 ubicaciones)
echo ""
echo "📄 Vistas:"
if [ -f "src/views/Home.vue" ]; then
  echo "✅ src/views/Home.vue"
  echo "✅ src/views/Detail.vue (asumiendo que existe)"
  echo "✅ src/views/NotFound.vue (asumiendo que existe)"
elif [ -f "src/assets/views/Home.vue" ]; then
  echo "✅ src/assets/views/Home.vue"
  echo "✅ src/assets/views/Detail.vue (asumiendo que existe)"
  echo "✅ src/assets/views/NotFound.vue (asumiendo que existe)"
else
  echo "❌ NO SE ENCONTRARON VISTAS"
fi

# Verificar node_modules
echo ""
if [ -d "node_modules" ]; then
  echo "✅ node_modules instalado"
else
  echo "❌ FALTA: Ejecuta 'npm install'"
fi

# Verificar contenido de archivos clave
echo ""
echo "🔧 Verificando configuraciones:"

if grep -q "@tailwind base" src/style.css 2>/dev/null; then
  echo "✅ Tailwind configurado en style.css"
else
  echo "❌ style.css sin directivas Tailwind"
fi

if grep -q "RouterView" src/App.vue 2>/dev/null; then
  echo "✅ RouterView en App.vue"
else
  echo "❌ App.vue sin RouterView"
fi

if grep -q ".use(router)" src/main.js 2>/dev/null; then
  echo "✅ Router registrado en main.js"
else
  echo "❌ main.js sin .use(router)"
fi

echo ""
echo "✨ Verificación completa!"
```

**Interpretación de resultados:**
- Si ves ✅ en todo: El proyecto debería funcionar
- Si ves ❌: Ese archivo falta o tiene problemas

### 📋 Template de reporte de error

Si sigues teniendo problemas, comparte esto:

```
1. Error exacto: [copia el mensaje de error completo]
2. Estructura de carpetas: [resultado de: ls -R src/]
3. Contenido de router.js: [primeras 10 líneas]
4. Versión de Node: [resultado de: node -v]
5. Lo que intentaste: [pasos que ya probaste]
```

---

## 🎯 Resumen: Qué debe tener tu proyecto funcionando

### Archivos OBLIGATORIOS (7 archivos esenciales):

1. **`src/App.vue`** - Componente raíz con `<RouterView />`
2. **`src/main.js`** - Punto de entrada que registra el router
3. **`src/router.js`** - Configuración de rutas
4. **`src/style.css`** - Estilos con directivas Tailwind
5. **`src/components/PokemonCard.vue`** - Componente de tarjeta
6. **`src/assets/views/Home.vue`** - Vista principal (lista)
7. **`src/assets/views/Detail.vue`** - Vista de detalle

### Archivos OPCIONALES pero recomendados:

8. **`src/assets/views/NotFound.vue`** - Página 404

### Configuración OBLIGATORIA:

- ✅ `package.json` con `vue`, `vue-router`, y `tailwindcss`
- ✅ `tailwind.config.js` configurado
- ✅ `index.html` con `<div id="app">`
- ✅ `node_modules` instalado (`npm install`)

### Flujo de funcionamiento:

```
1. index.html carga main.js
2. main.js crea la app Vue y registra el router
3. App.vue muestra RouterView
4. Router decide qué vista mostrar según la URL
5. La vista (Home/Detail) se renderiza dentro de RouterView
```

### Comandos esenciales:

```bash
# Instalar dependencias (primera vez o después de clonar)
npm install

# Iniciar servidor de desarrollo
npm run dev

# Verificar que todo esté bien
find src -name "*.vue" -o -name "*.js"

# Ver si hay errores de sintaxis
npm run dev
# Si da error, leer el mensaje completo
```

### URLs que deberían funcionar:

- `http://localhost:5173/` → Home (lista de Pokémon)
- `http://localhost:5173/#/detail/1` → Detalle de Pikachu
- `http://localhost:5173/#/detail/25` → Detalle de otro Pokémon
- `http://localhost:5173/#/asdfgh` → NotFound (404)

---

---

## 🎓 Ejercicios Prácticos (de fácil a difícil)

### Nivel 1: Básico (CSS y HTML)

#### Ejercicio 1.1: Cambiar colores
```vue
<!-- En PokemonCard.vue -->
<!-- Cambia el borde de azul a rojo -->
<div class="border-4 border-red-500 ...">
```

#### Ejercicio 1.2: Agregar más información
```vue
<!-- En PokemonCard.vue, agrega el peso del Pokémon -->
<p>Peso: {{ pokemon.weight }} kg</p>
```

#### Ejercicio 1.3: Cambiar el título
```vue
<!-- En Home.vue -->
<h1 class="text-4xl font-bold mb-8">Mi Pokédex Personal</h1>
```

---

### Nivel 2: Intermedio (JavaScript y Vue)

#### Ejercicio 2.1: Cargar más Pokémon
```vue
<!-- En Home.vue, cambia de 20 a 50 -->
<script>
methods: {
  async getPokemons() {
    const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=50'); // ← aquí
  }
}
</script>
```

#### Ejercicio 2.2: Agregar un contador
```vue
<!-- En Home.vue -->
<script>
computed: {
  totalPokemons() {
    return this.pokemons.length;
  }
}
</script>

<template>
  <h1>Pokédex ({{ totalPokemons }} Pokémon)</h1>
</template>
```

#### Ejercicio 2.3: Barra de búsqueda
```vue
<script>
data() {
  return {
    searchQuery: '',
    pokemons: []
  }
},
computed: {
  filteredPokemons() {
    return this.pokemons.filter(p => 
      p.name.toLowerCase().includes(this.searchQuery.toLowerCase())
    )
  }
}
</script>

<template>
  <input 
    v-model="searchQuery" 
    placeholder="Buscar Pokémon..."
    class="border-2 p-3 rounded w-full mb-4"
  >
  <div v-for="pokemon in filteredPokemons" :key="pokemon.id">
    <!-- Cards -->
  </div>
</template>
```

---

### Nivel 3: Avanzado (Nuevas features)

#### Ejercicio 3.1: Favoritos con localStorage
```vue
<script>
data() {
  return {
    favorites: JSON.parse(localStorage.getItem('favorites')) || []
  }
},
methods: {
  toggleFavorite(id) {
    const index = this.favorites.indexOf(id);
    if (index > -1) {
      this.favorites.splice(index, 1);
    } else {
      this.favorites.push(id);
    }
    localStorage.setItem('favorites', JSON.stringify(this.favorites));
  },
  isFavorite(id) {
    return this.favorites.includes(id);
  }
}
</script>

<template>
  <button 
    @click="toggleFavorite(pokemon.id)"
    :class="isFavorite(pokemon.id) ? 'text-red-500' : 'text-gray-400'"
  >
    ❤️
  </button>
</template>
```

#### Ejercicio 3.2: Tipos de Pokémon con colores
```vue
<script>
computed: {
  typeColor() {
    const colors = {
      fire: 'bg-red-500',
      water: 'bg-blue-500',
      grass: 'bg-green-500',
      electric: 'bg-yellow-500',
      // ... más tipos
    };
    return colors[this.pokemon.types[0].type.name] || 'bg-gray-500';
  }
}
</script>

<template>
  <span :class="`${typeColor} text-white px-3 py-1 rounded`">
    {{ pokemon.types[0].type.name }}
  </span>
</template>
```

#### Ejercicio 3.3: Paginación
```vue
<script>
data() {
  return {
    offset: 0,
    limit: 20,
    hasMore: true
  }
},
methods: {
  async loadMore() {
    this.offset += this.limit;
    const res = await fetch(
      `https://pokeapi.co/api/v2/pokemon?offset=${this.offset}&limit=${this.limit}`
    );
    const data = await res.json();
    
    for (let pokemon of data.results) {
      const detail = await fetch(pokemon.url);
      this.pokemons.push(await detail.json());
    }
    
    this.hasMore = data.next !== null;
  }
}
</script>

<template>
  <!-- Grid de Pokémon -->
  
  <button 
    v-if="hasMore" 
    @click="loadMore"
    class="bg-blue-500 text-white px-6 py-3 rounded mt-8"
  >
    Cargar más
  </button>
</template>
```

---

### Nivel 4: Experto (Nested Routes y APIs)

#### Ejercicio 4.1: Agregar una nueva sección nested

Crea un componente `PokemonEvolution.vue` que muestre las evoluciones del Pokémon:

```vue
<!-- src/components/PokemonEvolution.vue -->
<script>
export default {
  props: {
    speciesUrl: String  // pokemon.species.url
  },
  data() {
    return {
      evolutions: [],
      loading: false
    }
  },
  async mounted() {
    // Cargar cadena de evolución desde la API
    this.loading = true;
    const res = await fetch(this.speciesUrl);
    const species = await res.json();
    const chainRes = await fetch(species.evolution_chain.url);
    const chain = await chainRes.json();
    this.evolutions = this.parseChain(chain.chain);
    this.loading = false;
  },
  methods: {
    parseChain(chain) {
      // Parsear la cadena de evolución
      const evos = [chain.species.name];
      if (chain.evolves_to.length > 0) {
        chain.evolves_to.forEach(evo => {
          evos.push(evo.species.name);
        });
      }
      return evos;
    }
  }
}
</script>

<template>
  <div class="p-4 bg-indigo-50 rounded-lg">
    <h3 class="text-2xl font-bold mb-4">🔄 Evoluciones</h3>
    <div v-if="loading">Cargando...</div>
    <div v-else class="flex gap-4">
      <div v-for="evo in evolutions" :key="evo" class="text-center">
        <p class="capitalize font-bold">{{ evo }}</p>
      </div>
    </div>
  </div>
</template>
```

**Pasos:**
1. Crea el archivo en `src/components/PokemonEvolution.vue`
2. Agrega la ruta en `router.js`:
   ```javascript
   {
     path: 'evolution',
     name: 'detail-evolution',
     component: PokemonEvolution
   }
   ```
3. Agrega el botón en `Detail.vue`:
   ```vue
   <router-link :to="{ name: 'detail-evolution', params: { id } }">
     🔄 Evoluciones
   </router-link>
   ```
4. Pasa el prop en `Detail.vue`:
   ```vue
   <router-view :species-url="pokemon.species.url" />
   ```

#### Ejercicio 4.2: Cambiar de API (Rick & Morty)
```vue
<script>
// En Home.vue
async getCharacters() {
  const res = await fetch('https://rickandmortyapi.com/api/character');
  const data = await res.json();
  this.characters = data.results;
}
</script>

<!-- Ajusta el template y router para esta nueva API -->
```

#### Ejercicio 4.2: Nested Routes para habilidades
```javascript
// En router.js
{
  path: '/pokemon/:id',
  component: Detail,
  children: [
    {
      path: 'abilities',
      component: Abilities
    }
  ]
}
```

#### Ejercicio 4.3: Composables reutilizables
```javascript
// src/composables/usePokemon.js
import { ref } from 'vue';

export function usePokemon() {
  const pokemon = ref(null);
  const loading = ref(false);
  const error = ref(false);

  async function fetchPokemon(id) {
    loading.value = true;
    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
      pokemon.value = await res.json();
    } catch (e) {
      error.value = true;
    } finally {
      loading.value = false;
    }
  }

  return { pokemon, loading, error, fetchPokemon };
}

// Usar en Detail.vue
import { usePokemon } from '@/composables/usePokemon';

const { pokemon, loading, error, fetchPokemon } = usePokemon();
```

---

## 📝 Proyectos completos sugeridos

### 1. **Rick & Morty Explorer**
- Lista de personajes
- Detalle con episodios
- Filtros por especie, género, estado
- API: https://rickandmortyapi.com

### 2. **Movie Database**
- Películas populares
- Búsqueda
- Detalle con reparto
- API: https://www.themoviedb.org/settings/api

### 3. **GitHub Profile Viewer**
- Buscar usuarios
- Ver repos
- Estadísticas
- API: https://api.github.com

### 4. **Weather App**
- Clima por ciudad
- Pronóstico de 5 días
- Geolocalización
- API: https://openweathermap.org/api

---

¡Buena suerte! 🚀

**¿Todavía no funciona?** Ejecuta el script de verificación de la sección "Troubleshooting" y comparte los resultados ✅/❌

---

**📚 Documentos adicionales:**
- Ver `RESUMEN_PROYECTO.md` para estado actual del proyecto
- Ver documentación oficial de Vue 3: https://vuejs.org
