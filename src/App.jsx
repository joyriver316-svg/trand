import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import NewsDashboard from './components/NewsDashboard';
import NewsletterPreview from './components/NewsletterPreview';
import SourceAdmin from './components/SourceAdmin';
import ScrapList from './components/ScrapList';
import { mockData } from './data/mockData';

import TrendAnalysis from './components/TrendAnalysis';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [scrappedItems, setScrappedItems] = useState([]);

  useEffect(() => {
    const initialScraps = mockData.filter(item => item.isScrapped);
    setScrappedItems(initialScraps);
  }, []);

  const handleToggleScrap = (id) => {
    const isAlreadyScrapped = scrappedItems.some(item => item.id === id);
    if (isAlreadyScrapped) {
      setScrappedItems(scrappedItems.filter(item => item.id !== id));
    } else {
      const itemToAdd = mockData.find(item => item.id === id);
      if (itemToAdd) {
        setScrappedItems([...scrappedItems, itemToAdd]);
      }
    }
  };

  const renderContent = () => {
    switch (currentView) {
      case 'trend':
        return <TrendAnalysis />;
      case 'admin':
        return <SourceAdmin />;
      case 'scrap':
        return <ScrapList items={scrappedItems} onToggleScrap={handleToggleScrap} />;
      default:
        return (
          <>
            <NewsDashboard onToggleScrap={handleToggleScrap} scrappedItems={scrappedItems} />
            <NewsletterPreview />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar currentView={currentView} onNavigate={setCurrentView} />
      <Header />

      {/* Main Content Area: Offset by sidebar width and header height */}
      <main className="pl-64 pt-14 min-h-screen">
        <div className="p-6">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default App;
