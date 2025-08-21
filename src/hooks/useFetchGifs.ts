import { useState, useEffect, } from 'react'; // 
import { getGifs } from '../services/getGif';
import type { Gif, GifState } from '../interface/index';

export const useFetchGifs = (category: string): GifState => {
  const [images, setImages] = useState<Gif[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // Definimos la función aquí adentro
    const getImages = async () => {
      // Como esta función está en el scope del efecto, 
      // ya no necesita setIsLoading o setImages como dependencias.
      const newImages = await getGifs(category);
      setImages(newImages);
      setIsLoading(false);
    };

    getImages();
  }, [category]); // El efecto ahora solo depende de 'category', lo cual es correcto.

  return {
    images,
    isLoading,
  };
};