import React, { useState } from 'react';

const ComposeTweet = ({ onAddTweet }) => {
  const [text, setText] = useState('');

  const handleSubmit = () => {
    if (text.trim()) {
      onAddTweet(text);
      setText(''); // Limpiar el input después de enviar
    }
  };

  return (
    <div className="compose-tweet">
      <img 
        src="https://pbs.twimg.com/profile_images/1590968738358079488/IY9Gx6Ok_400x400.jpg" // Usamos la misma foto para simplificar
        alt="Profile"
        className="compose-profile-pic"
      />
      <div className="compose-input-area">
        <textarea
          className="compose-input"
          placeholder="What's happening?"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="compose-actions">
          <button 
            className="tweet-button" 
            onClick={handleSubmit}
            disabled={!text.trim()} // El botón se deshabilita si no hay texto
          >
            Tweet
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComposeTweet;