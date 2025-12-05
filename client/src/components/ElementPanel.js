import React from 'react';
import './ElementPanel.css';

function ElementPanel({ unrankedItems, activeElement, onAdvanceElement, onDontClassify }) {

    const handlePass = () => {
        if (onAdvanceElement) {
            onAdvanceElement(null, { source: 'pass' });
        }
    };
    
    const handleNext = () => {
        if (onAdvanceElement) {
            onAdvanceElement(null, { source: 'next' });
        }
    };

    const handlePrev = () => {
        if (onAdvanceElement) {
            onAdvanceElement(null, { source: 'prev' });
        }
    };

    const handleElementSelect = (item) => {
        if (onAdvanceElement) {
            onAdvanceElement(item.id, { source: 'click' });
        }
    };

    const handleDontClassifyClick = () => {
        if (onDontClassify) {
            onDontClassify();
        }
    };

    return (
        <div className="element-panel">
            <div className="action-bar">
                <button className="nav-arrow" onClick={handlePrev}>{'<'}</button>
                <div className="element-name-display">
                    {activeElement ? activeElement.name : 'Aucun élément sélectionné'}
                </div>
                <button className="nav-arrow" onClick={handleNext}>{'>'}</button>
                <button className="action-button yellow" onClick={handlePass}>Passer</button>
                <button className="action-button red" onClick={handleDontClassifyClick}>Ne pas classer</button>
            </div>

            <div className="active-item-details">
                {activeElement ? (
                    <>
                        <img src={activeElement.imageUrl} alt={activeElement.name} className="active-item-image" />
                        <div className="active-item-info">
                            <p>{activeElement.info}</p>
                        </div>
                    </>
                ) : (
                    <div className="no-active-item">
                        {unrankedItems.length > 0
                            ? 'Cliquez sur une vignette pour la sélectionner.'
                            : 'Tous les éléments ont été classés !'
                        }
                    </div>
                )}
            </div>
            
            <div className="all-items-list">
                <h4>Éléments à classer ({unrankedItems.length})</h4>
                <div className="item-container-small">
                    {unrankedItems.map(item => (
                        <div key={item.id} onClick={() => handleElementSelect(item)}>
                            <img
                                src={item.imageUrl}
                                alt={item.name}
                                className={`item-image-small ${activeElement && activeElement.id === item.id ? 'active' : ''}`}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default ElementPanel;