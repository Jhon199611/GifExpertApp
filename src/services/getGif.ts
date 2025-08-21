// src/services/getGifs.ts

import type { Gif } from '../interface/index';
import type { GiphyImage } from '../interface/index';

// Esta función hace la petición a la API y devuelve un array de objetos Gif
export const getGifs = async (category: string): Promise<Gif[]> => {
  // 1. URL de la API de Giphy, incluyendo la categoría de búsqueda y la API Key
  const url = `https://api.giphy.com/v1/gifs/search?api_key=IKh91ebCGyO2622iqjYLhIyqUFQFA70S&q=${category}&limit=4`;
  
  // 2. Usamos 'fetch' para realizar la petición HTTP
  const resp = await fetch(url);
  
  // 3. Extraemos los datos de la respuesta en formato JSON
  const { data } = await resp.json();

  // 4. Mapeamos la data para extraer solo los campos que nos interesan (id, title, url)
  //    Esto simplifica la estructura de nuestros datos y evita manejar información innecesaria.
  const gifs: Gif[] = data.map((img: GiphyImage) => ({
    id: img.id,
    title: img.title,
    url: img.images.downsized_medium.url,
  }));

  // 5. Devolvemos el array de GIFs procesado
  return gifs;
};