// src/components/GifGrid.tsx

import type { CategoryProps } from "../interface/index";
import { useFetchGifs } from "../hooks/useFetchGifs";
import { GifItem } from "./GifItem";

export const GifGrid = ({ category }: CategoryProps) => {
  // 1. Obtenemos los datos y el estado de carga del custom hook
  const { images, isLoading } = useFetchGifs(category);
  return (
    <div className="mb-10">
      {/* Título de la sección estilizado */}
      <h3 className="text-3xl font-bold mb-6 border-l-4 border-cyan-400 pl-4">
        {category}
      </h3>

      {/* 2. Si isLoading es true, mostramos un mensaje de carga estilizado */}
      {isLoading && (
        <p className="text-center text-gray-500 animate-pulse">Cargando...</p>
      )}

      {/* 3. El contenedor principal con las clases para la cuadrícula (grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {images.map((image) => (
          <GifItem key={image.id} {...image} />
        ))}
      </div>
    </div>
  );
};

export default GifGrid;
