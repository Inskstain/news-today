import React, { useState, useEffect } from 'react';
import NewsItem from './NewsItem.jsx';
import NewsArticle from './NewsArticle.jsx'; // Import the new modal component
import './App.css'; // For styling

const newsFeed = [
  {
    headline: 'Breaking News: AI Surpasses Human Creativity',
    story: 'In a recent study, an AI-powered artist created a masterpiece that was indistinguishable from human work. This new breakthrough is set to revolutionize creative industries worldwide. The AI, named "Muse," analyzed millions of artworks to develop its unique style, leading to a new era of human-machine collaboration.',
    source: 'Tech Daily',
    link: 'https://images.unsplash.com/photo-1549080775-b6d091a13473?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8M...D&auto=format&fit=crop&w=1770&q=80',
  },
  {
    headline: 'New Solar Panels for Sustainable Energy',
    story: 'A new type of solar panel promises 30% higher efficiency, making green energy more accessible than ever. The panels use a revolutionary graphene-based material that allows them to absorb sunlight even on cloudy days, a major leap forward for clean energy.',
    source: 'Green Planet',
    link: 'https://images.unsplash.com/photo-1621478142999-0d05c065f42f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8M...D&auto=format&fit=crop&w=1770&q=80',
  },
  {
    headline: 'Global Economy Shows Signs of Recovery',
    story: 'Financial markets are rebounding as key economic indicators show a positive trend worldwide. Analysts are cautiously optimistic that the worst of the economic downturn is over, citing strong job growth and stable inflation rates in major economies.A new type of solar panel promises 30% higher efficiency, making green energy more accessible than ever. The panels use a revolutionary graphene-based material that allows them to absorb sunlight even on cloudy days, a major leap forward for clean energy.',
    source: 'World Finance News',
    link: 'https://images.unsplash.com/photo-1620023194002-c8402128711e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8M...D&auto=format&fit=crop&w=1770&q=80',
  },
];

function App() {
  const [selectedArticle, setSelectedArticle] = useState(null);

  const openModal = (article) => {
    setSelectedArticle(article);
  };

  const closeModal = () => {
    setSelectedArticle(null);
  };

  return (
    <div className="app-container">
      <header>
        <h1>News Today 📰</h1>
      </header>
      <div className="news-list">
        {newsFeed.map((newsItem, index) => (
          <NewsItem
            key={index}
            headline={newsItem.headline}
            story={newsItem.story}
            source={newsItem.source}
            link={newsItem.link}
            onClick={() => openModal(newsItem)}
          />
        ))}
      </div>
      {selectedArticle && (
        <NewsArticle article={selectedArticle} onClose={closeModal} />
      )}
    </div>
  );
}

export default App;