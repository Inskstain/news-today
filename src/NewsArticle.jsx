// src/NewsArticle.jsx
import React from 'react';
import './NewsArticle.css';

const NewsArticle = ({ article, onClose }) => {
  if (!article) return null; // Don't render if there's no article data

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>
        <h1 className="article-headline">{article.headline}</h1>
        <div className="article-body">
          <img src={article.link} alt={article.headline} className="article-image" />
          <p className="article-story">{article.story}</p>
        </div>
        <p className="article-source">Source: {article.source}</p>
      </div>
    </div>
  );
};

export default NewsArticle;