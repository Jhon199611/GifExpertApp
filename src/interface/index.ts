// Interfaz para definir la forma de los objetos de imagen que retornaremos
export interface Gif {
  id: string;
  title: string;
  url: string;
}

// Interfaz para el estado de nuestro Hook
export interface GifState {
  images: Gif[];
  isLoading: boolean;
}


export interface CategoryProps {
  category: string;
}

// 1. Nueva interfaz para tipar el objeto 'img' que viene de la API
export interface GiphyImage {
  id: string;
  title: string;
  images: {
    downsized_medium: {
      url: string;
    };
  };
}

