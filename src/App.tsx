// src/App.tsx

import {useCategoryStore} from "./stores/categoriesStore"; // Asegúrate de importar el store
import  AddCategory  from "./components/AddCategory"; // Asegúrate de importar AddCategory
import GifGrid from "./components/GifGrid";


export const App = () => {
  // 1. CONEXIÓN: Usamos el selector para obtener solo las categorías.
  const categories = useCategoryStore((state) => state.categories);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
            GifExpertApp
          </h1>
          <p className="text-gray-400 mt-2">
            Hecho con React + TS + Zustand
          </p>
        </header>

        {/* El componente para añadir categorías ya lo teníamos */}
        <AddCategory />
        <main>
          {categories.map((category) => (
            <GifGrid key={category} category={category} />
          ))}
        </main>
        
        
        
        
      </div>
    </div>
  );
};

export default App;