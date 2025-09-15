// src/NewsItem.jsx
import React from 'react';
import './NewsItem.css';

// Add the onClick prop to the component
const NewsItem = ({ headline, story, source, link, onClick }) => {
  return (
    <div className="news-item-card" onClick={onClick}>
      <h2 className="news-headline">{headline}</h2>
      <img src={link} alt={headline} className="news-image" />
      <p className="news-story">{story}</p>
      <p className="news-source">Source: **{source}**</p>
    </div>
  );
};

export default NewsItem;