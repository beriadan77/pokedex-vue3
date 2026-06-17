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
    component: Home,            // Componente a mostrar
  },
  {
    path: "/detail/:id",        // URL: /#/detail/1
    name: 'detail',             // Nombre para la ruta padre
    component: Detail,
    props: true,                // Pasar :id como prop al componente
    children: [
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
    path: "/:pathMatch(.*)*",   // Cualquier URL que no exista
    component: NotFound,
  },
];

export const router = createRouter({
  history: createWebHashHistory(),      // URLs con # (no necesita servidor)
  routes
});
