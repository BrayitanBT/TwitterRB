import React from 'react';
import TweetUI from '../Tweet/TweetPresentational'; // Importamos el componente de presentación del tweet

const TweetList = ({ tweets }) => {
  return (
    <div>
      {tweets.map(tweet => (
        <TweetUI key={tweet.id} tweetData={tweet} />
      ))}
    </div>
  );
};

export default TweetList;