// src/stores/categoriesStore.ts
import { create } from 'zustand';

// 1. Definimos la interfaz para el estado del store
interface CategoryState {
  categories: string[]; 
  addCategory: (category: string) => void; // Recibe un SOLO string
}

// 2. Creamos el store de Zustand
export const useCategoryStore = create<CategoryState>((set) => ({
  // 3. Estado inicial
  categories: ['One Punch Man', 'Dragon Ball'],
  
  // 4. Funciones para modificar el estado
  addCategory: (newCategory) => {
    set((state) => ({
      // Copiamos las categorías que ya existían...
      // y añadimos la nueva categoria al inicio. ¡Inmutabilidad!
      ...state,
      categories: [ newCategory, ...state.categories]
    }));
  },
}));

