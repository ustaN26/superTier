import React from 'react';
import './SubThemeSelector.css';

const statusClassMap = {
  placed: 'status-placed',
  unclassified: 'status-unclassified',
  unplaced: 'status-unplaced',
};

function SubThemeSelector({ subThemes, activeSubTheme, setActiveSubTheme, subThemeStatus }) {
  if (!subThemes || subThemes.length === 0) {
    return (
      <div className="sub-theme-selector">
        Aucun sous-thème défini.
      </div>
    );
  }

  const handleNext = () => {
    const currentIndex = subThemes.findIndex(t => t.id === activeSubTheme.id);
    const nextIndex = (currentIndex + 1) % subThemes.length;
    setActiveSubTheme(subThemes[nextIndex]);
  };

  const handlePrev = () => {
    const currentIndex = subThemes.findIndex(t => t.id === activeSubTheme.id);
    const prevIndex = (currentIndex - 1 + subThemes.length) % subThemes.length;
    setActiveSubTheme(subThemes[prevIndex]);
  };
  
  return (
    <div className="sub-theme-selector">
      <button onClick={handlePrev} className="arrow">‹</button>
      
      <div className="tabs">
        {subThemes.map(theme => (
          <div
            key={theme.id}
            className={`tab-item ${activeSubTheme && activeSubTheme.id === theme.id ? 'active' : ''}`}
            onClick={() => setActiveSubTheme(theme)}
          >
            {subThemeStatus && 
              <span className={`status-indicator ${statusClassMap[subThemeStatus[theme.id]] || ''}`}></span>
            }
            {theme.name}
          </div>
        ))}
      </div>
      
      <div className="weight-display">
        Poids : {activeSubTheme ? activeSubTheme.weight : 'N/A'}
      </div>
      
      <button onClick={handleNext} className="arrow">›</button>
    </div>
  );
}

export default SubThemeSelector;