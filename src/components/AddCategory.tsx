// src/components/AddCategory.tsx
import { useState } from "react";
import { useCategoryStore } from "../stores/categoriesStore"; // Importamos el store

const AddCategory = () => {
  // 1. Estado local para manejar el input del usuario
  const [newCategory, setNewCategory] = useState("");
  const addCategory = useCategoryStore((state) => state.addCategory); // Obtenemos la función del store para añadir categorías

  const handleSubmit = (e: React.FormEvent) => {

    e.preventDefault(); // Evita que la página se recargue al enviar el formulario

    if (newCategory.trim().length > 0) {
      // 2. Llamamos a la función del store para añadir la nueva categoría
      addCategory(newCategory);
      console.log("Nueva categoría añadida:", newCategory);
      setNewCategory(""); // Limpiamos el input después de añadir la categoría

    }
  }
  return (
    // El formulario actua como un contenedor flex para alinear el input y el botón
    <form className="flex gap-2 mb-8" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Buscar GIFs..."
        value={newCategory}
        onChange ={(e) => setNewCategory(e.target.value)}
        // El input ocupa todo el espacio disponible, tiene padding, borde y esquinas redondeadas
        className="
          w-full 
          p-2 
          border border-gray-300 
          rounded-md 
          focus:outline-none 
          focus:ring-2 
          focus:ring-blue-500
        "
      />
      
      <button
        type="submit"
        // El botón tiene colores, padding, esquinas redondeadas y un efecto visual al pasar el mouse
        className="
          bg-blue-600 
          text-white 
          p-2 
          rounded-md 
          hover:bg-blue-700 
          transition-colors
        "
      >
        Buscar
      </button>
    </form>
  );
};

export default AddCategory;