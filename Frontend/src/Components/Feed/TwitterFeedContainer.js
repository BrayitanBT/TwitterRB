import React, { useState, useEffect } from 'react';
import { useAuth } from '../Context/AuthContext';
import TwitterFeedUI from './TwitterFeedUI';

const TwitterFeedContainer = () => {
  const { currentUser } = useAuth();
  const [tweets, setTweets] = useState([]);

  // ¡NUEVO! Obtener los tweets de la API al cargar el componente
  useEffect(() => {
    const fetchTweets = async () => {
      try {
        const token = localStorage.getItem('authToken'); // Obtenemos el token guardado
        const response = await fetch('/api/tweets', {
          headers: {
            'Authorization': `Bearer ${token}` // ¡Importante! Enviamos el token para la autenticación
          }
        });

        if (!response.ok) {
          throw new Error('No se pudieron cargar los tweets.');
        }

        const data = await response.json();
        setTweets(data); // Actualizamos el estado con los tweets de la BD
      } catch (error) {
        console.error(error);
      }
    };

    fetchTweets();
  }, []); // El array vacío asegura que se ejecute solo una vez

  const handleAddTweet = async (text) => {
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch('/api/tweets', { // Llama a tu endpoint para crear tweets
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ content: text }),
      });

      if (!response.ok) {
        throw new Error('No se pudo publicar el tweet.');
      }

      const newTweet = await response.json(); // La API debe devolver el tweet recién creado

      // Añadimos el nuevo tweet (que viene de la BD) al principio de la lista
      setTweets(prevTweets => [newTweet, ...prevTweets]);

    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  return <TwitterFeedUI tweets={tweets} onAddTweet={handleAddTweet} currentUser={currentUser} />;
};

export default TwitterFeedContainer;