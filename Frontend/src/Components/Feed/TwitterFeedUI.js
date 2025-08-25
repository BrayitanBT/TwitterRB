import React from 'react';
import Header from './Header';
import ComposeTweet from './ComposeTweet';
import TweetList from './TweetList';
import BottomNav from './BottomNav';
import './TwitterFeed.css';
import '../Tweet/Tweet.css'; // Importamos los estilos del tweet individual también

const TwitterFeedUI = ({ tweets, onAddTweet }) => {
  return (
    <div className="phone-frame">
      <div className="twitter-feed">
        <Header />
        <main className="feed-content">
          <ComposeTweet onAddTweet={onAddTweet} />
          <TweetList tweets={tweets} />
        </main>
        <BottomNav />
      </div>
    </div>
  );
};

export default TwitterFeedUI;