import React from 'react';
import './Tweet.css';

// --- Los mismos iconos SVG que antes ---
const VerifiedBadge = () => ( <svg viewBox="0 0 24 24" aria-label="Verified account" className="icon verified-badge"><g><path d="M22.5 12.5c0-1.58-.875-2.95-2.148-3.6.154-.435.238-.905.238-1.4 0-2.21-1.79-4-4-4-1.855 0-3.443 1.266-3.898 2.998-.48-.09-.97-.145-1.482-.145-2.39 0-4.47 1.455-5.322 3.5-.965-.325-2.015-.5-3.178-.5-2.21 0-4 1.79-4 4s1.79 4 4 4c.835 0 1.603-.255 2.25-.694.91 1.255 2.295 2.094 3.85 2.094 1.175 0 2.24-.46 3.03-1.22.83.43 1.785.67 2.77.67 2.21 0 4-1.79 4-4 0-.68-.17-1.32-.47-1.875.905-.59 1.57-1.59 1.57-2.725zM20 12.5c0 .414-.336.75-.75.75s-.75-.336-.75-.75-.336-.75-.75-.75-.75.336-.75.75c0 .414-.336.75-.75.75s-.75-.336-.75-.75-.336-.75-.75-.75-.75.336-.75.75c0 .414-.336.75-.75.75s-.75-.336-.75-.75-.336-.75-.75-.75-.75.336-.75.75c0 .414-.336.75-.75.75s-.75-.336-.75-.75-.336-.75-.75-.75-.75.336-.75.75zm-5.45-2.28l-3.5-3.5-1.414 1.414 3.5 3.5 1.414-1.414z"></path></g></svg>);
const MoreIcon = () => ( <svg viewBox="0 0 24 24" aria-hidden="true" className="icon more-icon"><g><path d="M3 12c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2zm9 2c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm7 0c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z"></path></g></svg>);
const ReplyIcon = () => (<svg viewBox="0 0 24 24" className="icon action-icon"><g><path d="M14.046 2.242l-4.148-.01h-.002c-4.374 0-7.8 3.427-7.8 7.802 0 4.098 3.186 7.206 7.465 7.37v3.828c0 .108.044.286.12.403.142.225.384.36.656.36.272 0 .514-.135.656-.36l6.088-7.705c.22-.28.34-.633.34-1.002s-.12-.722-.34-1.002L15.422 3.12c-.142-.225-.384-.36-.656-.36-.272 0-.514.135-.656-.36-.076.117-.12.295-.12.403v3.58z"></path></g></svg>);
const RetweetIcon = () => (<svg viewBox="0 0 24 24" className="icon action-icon"><g><path d="M23.77 15.67c-.297-.297-.77-.297-1.06 0l-2.22 2.22V7.65c0-2.068-1.683-3.75-3.75-3.75h-5.85c-.414 0-.75.336-.75.75s.336.75.75.75h5.85c1.24 0 2.25 1.01 2.25 2.25v10.24l-2.22-2.22c-.297-.297-.77-.297-1.06 0s-.297.77 0 1.06l3.5 3.5c.145.147.337.22.53.22s.383-.072.53-.22l3.5-3.5c.298-.297.298-.77 0-1.06zM.23 8.33c.297.297.77.297 1.06 0l2.22-2.22V16.35c0 2.068 1.683 3.75 3.75 3.75h5.85c.414 0 .75-.336.75-.75s-.336-.75-.75-.75h-5.85c-1.24 0-2.25-1.01-2.25-2.25V6.11l2.22 2.22c.297.297.77.297 1.06 0s.297-.77 0-1.06l-3.5-3.5c-.145-.147-.337-.22-.53-.22s-.383-.072.53-.22l-3.5 3.5c-.298.297-.298-.77 0-1.06z"></path></g></svg>);
const LikeIcon = () => (<svg viewBox="0 0 24 24" className="icon action-icon"><g><path d="M12 21.638h-.014C9.403 21.59 1.95 14.856 1.95 8.478c0-3.064 2.525-5.754 5.403-5.754 2.29 0 3.83 1.58 4.646 2.73.814-1.148 2.354-2.73 4.645-2.73 2.88 0 5.404 2.69 5.404 5.754 0 6.376-7.454 13.11-10.037 13.157H12z"></path></g></svg>);
const ShareIcon = () => (<svg viewBox="0 0 24 24" className="icon action-icon"><g><path d="M12 2.59l5.7 5.7-1.41 1.42L13 6.41V16h-2V6.41l-3.3 3.3-1.41-1.42L12 2.59zM21 15v4c0 1.1-.9 2-2 2H5c-1.1 0-2-.9-2-2v-4H1v4c0 2.21 1.79 4 4 4h14c2.21 0 4-1.79 4-4v-4h-2z"></path></g></svg>);


function TweetUI({ tweetData, onReply, onRetweet, onLike, onShare }) {
  // Nota como todos los datos vienen de "tweetData" y las funciones son pasadas como props
  const { user, content, timestamp, stats } = tweetData;

  return (
    <div className="tweet-container">
      <div className="tweet">
        <div className="tweet-header">
          <img 
            src={user.profilePicUrl}
            alt={`${user.name} profile`} 
            className="profile-pic"
          />
          <div className="user-info">
            <span className="user-name">{user.name}</span>
            <VerifiedBadge />
            <span className="user-handle">@{user.handle}</span>
          </div>
          <div className="more-options">
            <MoreIcon />
          </div>
        </div>
        
        <div className="tweet-content">
          <p>{content}</p>
        </div>
        
        <div className="tweet-timestamp">
          <span>{timestamp}</span>
        </div>
        
        <div className="tweet-stats">
          <div className="stat">
            <span className="stat-number">{stats.retweets}</span>
            <span className="stat-label">Retweets</span>
          </div>
          <div className="stat">
            <span className="stat-number">{stats.quoteTweets}</span>
            <span className="stat-label">Quote Tweets</span>
          </div>
          <div className="stat">
            <span className="stat-number">{stats.likes}</span>
            <span className="stat-label">Likes</span>
          </div>
        </div>
        
        <div className="tweet-actions">
          <div className="action-button reply" onClick={onReply}>
            <ReplyIcon />
          </div>
          <div className="action-button retweet" onClick={onRetweet}>
            <RetweetIcon />
          </div>
          <div className="action-button like" onClick={onLike}>
            <LikeIcon />
          </div>
          <div className="action-button share" onClick={onShare}>
            <ShareIcon />
          </div>
        </div>

        <div className="show-thread">
            <a href="#">Show this thread</a>
        </div>
      </div>
    </div>
  );
}

export default TweetUI;