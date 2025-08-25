import React, { useState } from 'react';
import TweetUI from './InicioPresentational';

function TweetContainer() {
  // 1. MANEJO DE DATOS Y ESTADO
  // En una app real, esto vendría de una API.
  // Usamos useState para simular un estado que podría cambiar.
  const [tweetData] = useState({
    user: {
      name: 'Elon Musk',
      handle: 'elonmusk',
      profilePicUrl: 'https://pbs.twimg.com/profile_images/1590968738358079488/IY9Gx6Ok_400x400.jpg'
    },
    content: 'Just launched my new crypto app!',
    timestamp: '1:11 PM · Mar 23, 2024',
    stats: {
      retweets: '142.7K',
      quoteTweets: '34.9K',
      likes: '652.3K'
    }
  });

  // 2. LÓGICA Y MANEJADORES DE EVENTOS
  // Aquí viviría la lógica para interactuar con una API, etc.
  const handleReply = () => {
    console.log('Reply button clicked!');
    // Lógica para abrir un modal de respuesta, etc.
  };

  const handleRetweet = () => {
    console.log('Retweet button clicked!');
    // Lógica para hacer retweet (y actualizar el estado de `tweetData`)
  };

  const handleLike = () => {
    console.log('Like button clicked!');
    // Lógica para dar like (y actualizar el estado de `tweetData`)
  };

  const handleShare = () => {
    console.log('Share button clicked!');
    // Lógica para compartir
  };
  
  // 3. RENDERIZADO DEL COMPONENTE DE PRESENTACIÓN
  // El contenedor no tiene casi JSX. Su única misión es
  // renderizar el componente de presentación pasándole los datos y la lógica.
  return (
    <TweetUI 
      tweetData={tweetData}
      onReply={handleReply}
      onRetweet={handleRetweet}
      onLike={handleLike}
      onShare={handleShare}
    />
  );
}

export default TweetContainer;