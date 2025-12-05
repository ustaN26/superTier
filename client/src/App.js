import React, { useState, useEffect } from 'react';
import './App.css';
import SuperTierPage from './SuperTierPage';
import { getMockTemplateData } from './mockData';

function App() {
  const [templateData, setTemplateData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await getMockTemplateData();
        setTemplateData(data);
      } catch (error) {
        console.error("Failed to load template data", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <span>logo</span>
        <span>bandeau du site</span>
        <span>profil</span>
      </header>
      <main>
        {isLoading ? (
          <div>Chargement...</div>
        ) : (
          <SuperTierPage initialData={templateData} />
        )}
      </main>
    </div>
  );
}

export default App;