// src/components/GifItem.tsx

// src/components/GifItem.tsx

interface Props {
  title: string;
  url: string;
}

export const GifItem = ({ title, url }: Props) => {
  return (
    // Contenedor de la tarjeta
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg 
                   transition-transform transform hover:scale-105 duration-300">
      <img 
        src={url} 
        alt={title} 
        className="w-full h-48 object-cover" // La imagen ocupa todo el ancho y tiene una altura fija
      />
      <p className="p-4 text-center text-gray-300 text-sm truncate">
        {title}
      </p>
    </div>
  );
};