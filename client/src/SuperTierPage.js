import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import TierGrid from './components/TierGrid';
import ElementPanel from './components/ElementPanel';
import SubThemeSelector from './components/SubThemeSelector';
import './App.css';

const UNCLASSIFIED_ID = 'unclassified';

const initializeRankings = (template, elements) => {
    const rankings = { main: {}, subThemes: {} };
    const tierIds = template.tierDefinitions.map(t => t.id);

    tierIds.forEach(tierId => {
        rankings.main[tierId] = [];
    });
    rankings.main[UNCLASSIFIED_ID] = [];

    template.subThemes.forEach(subTheme => {
        rankings.subThemes[subTheme.id] = {};
        tierIds.forEach(tierId => {
            rankings.subThemes[subTheme.id][tierId] = [];
        });
        rankings.subThemes[subTheme.id][UNCLASSIFIED_ID] = [];
    });
    
    const pendingElementIds = elements.map(el => el.id);
    return { rankings, pendingElementIds };
};

function SuperTierPage({ initialData }) {
    const { template, elements } = initialData;
    
    const { rankings: initialRankings, pendingElementIds: initialPendingElementIds } = useMemo(
        () => initializeRankings(template, elements),
        [template, elements]
    );

    const [rankings, setRankings] = useState(initialRankings);
    const [pendingElementIds, setPendingElementIds] = useState(initialPendingElementIds);
    const [activeSubTheme, setActiveSubTheme] = useState(template.subThemes.length > 0 ? template.subThemes[0] : null);
    const [isDragging, setIsDragging] = useState(false);
    const [gridKey, setGridKey] = useState(0);
    
    const [activeElement, setActiveElement] = useState(() => {
        if (initialPendingElementIds.length > 0) {
            return elements.find(el => el.id === initialPendingElementIds[0]) || null;
        }
        return null;
    });

    useEffect(() => {
        setGridKey(prevKey => prevKey + 1);
    }, [activeSubTheme]);

    useEffect(() => {
        setGridKey(prevKey => prevKey + 1);
    }, [rankings]);

    const findElementById = useCallback((id) => {
        return elements.find(el => el.id === id);
    }, [elements]);
    
    const hasSubThemes = template.subThemes && template.subThemes.length > 0;

    const activeElementSubThemeStatus = useMemo(() => {
        if (!activeElement || !hasSubThemes) return {};

        const status = {};
        template.subThemes.forEach(subTheme => {
            const subThemeGrid = rankings.subThemes[subTheme.id];
            let foundStatus = 'unplaced';
            
            for (const tierId in subThemeGrid) {
                if (subThemeGrid[tierId].includes(activeElement.id)) {
                    foundStatus = (tierId === UNCLASSIFIED_ID) ? 'unclassified' : 'placed';
                    break;
                }
            }
            status[subTheme.id] = foundStatus;
        });
        return status;
    }, [activeElement, rankings, template.subThemes, hasSubThemes]);

    const handleAdvanceElement = useCallback((target, options = {}) => {
        let currentPendingIds = [...pendingElementIds];
        
        if (activeElement && activeElement.id !== target) {
            const isFullyPlaced = !Object.values(activeElementSubThemeStatus).includes('unplaced');
            if (isFullyPlaced && options.source !== 'pass') {
                 currentPendingIds = currentPendingIds.filter(id => id !== activeElement.id);
                 setPendingElementIds(currentPendingIds);
            }
        }

        if (currentPendingIds.length === 0) {
            setActiveElement(null);
            return;
        }

        let nextElementId;
        const currentIdx = activeElement ? currentPendingIds.indexOf(activeElement.id) : -1;
        
        if (options.source === 'next' || options.source === 'pass') {
            const nextIdx = currentIdx === -1 ? 0 : (currentIdx + 1) % currentPendingIds.length;
            nextElementId = currentPendingIds[nextIdx];
        } else if (options.source === 'prev') {
            const prevIdx = currentIdx === -1 ? 0 : (currentIdx - 1 + currentPendingIds.length) % currentPendingIds.length;
            nextElementId = currentPendingIds[prevIdx];
        } else {
            nextElementId = target;
        }

        setActiveElement(findElementById(nextElementId));

    }, [activeElement, activeElementSubThemeStatus, pendingElementIds, findElementById]);

    useEffect(() => {
        if (!activeElement || !hasSubThemes) return;

        const isFullyUnclassified = template.subThemes.every(subTheme => {
            return activeElementSubThemeStatus[subTheme.id] === 'unclassified';
        });

        if (isFullyUnclassified) {
            handleAdvanceElement(null, { source: 'next' });
        }
    }, [activeElement, activeElementSubThemeStatus, handleAdvanceElement, hasSubThemes, template.subThemes]);

    const handleElementPlaceByClick = (elementId, tierId, index) => {
        if (!activeSubTheme) return;
        const subThemeId = activeSubTheme.id;

        setRankings(prevRankings => {
            const gridToUpdate = { ...prevRankings.subThemes[subThemeId] };

            for (const tier in gridToUpdate) {
                gridToUpdate[tier] = gridToUpdate[tier].filter(id => id !== elementId);
            }

            const destinationTier = Array.from(gridToUpdate[tierId] || []);
            destinationTier.splice(index, 0, elementId);
            gridToUpdate[tierId] = destinationTier;
            
            const newSubThemes = { ...prevRankings.subThemes, [subThemeId]: gridToUpdate };
            return { ...prevRankings, subThemes: newSubThemes };
        });
    };

    const onDragStart = () => {
        setIsDragging(true);
    };

    const onDragEnd = (result) => {
        setIsDragging(false);
        const { source, destination } = result;

        if (!destination || !activeSubTheme) {
            return;
        }

        const sourceTierId = source.droppableId.split('-')[1];
        const destinationTierId = destination.droppableId.split('-')[1];

        if (source.droppableId === destination.droppableId && source.index === destination.index) {
            return;
        }
        
        setRankings(prevRankings => {
            const currentGrid = prevRankings.subThemes[activeSubTheme.id];
            const newGrid = { ...currentGrid };

            const sourceTierItems = Array.from(currentGrid[sourceTierId]);
            const [movedItem] = sourceTierItems.splice(source.index, 1);
            newGrid[sourceTierId] = sourceTierItems;

            const destTierItems = (source.droppableId === destination.droppableId)
                ? sourceTierItems
                : Array.from(currentGrid[destinationTierId] || []);
            
            destTierItems.splice(destination.index, 0, movedItem);
            newGrid[destinationTierId] = destTierItems;
            
            const newSubThemes = { ...prevRankings.subThemes, [activeSubTheme.id]: newGrid };
            return { ...prevRankings, subThemes: newSubThemes };
        });
    };

    const handleDontClassify = () => {
        if (!activeElement) return;

        setRankings(prevRankings => {
            const newSubThemes = { ...prevRankings.subThemes };
            template.subThemes.forEach(subTheme => {
                const status = activeElementSubThemeStatus[subTheme.id];
                if (status === 'unplaced') {
                    const gridToUpdate = { ...newSubThemes[subTheme.id] };

                    for (const tier in gridToUpdate) {
                         gridToUpdate[tier] = gridToUpdate[tier].filter(id => id !== activeElement.id);
                    }

                    if (!gridToUpdate[UNCLASSIFIED_ID].includes(activeElement.id)) {
                        gridToUpdate[UNCLASSIFIED_ID] = [...gridToUpdate[UNCLASSIFIED_ID], activeElement.id];
                    }
                    newSubThemes[subTheme.id] = gridToUpdate;
                }
            });
            return { ...prevRankings, subThemes: newSubThemes };
        });
    };

    const derivedMainGridItems = useMemo(() => {
        const newMainRankings = {};
        template.tierDefinitions.forEach(t => { newMainRankings[t.id] = [] });
        newMainRankings[UNCLASSIFIED_ID] = [...(rankings.main[UNCLASSIFIED_ID] || [])];

        const tierScoreMap = Object.fromEntries(template.tierDefinitions.map(t => [t.id, t.score]));
        
        const allSubThemeRankedIds = new Set(Object.values(rankings.subThemes).flatMap(grid => Object.values(grid).flat()));

        allSubThemeRankedIds.forEach(elementId => {
            if (newMainRankings.unclassified.includes(elementId)) return;

            let totalWeightedScore = 0;
            let totalEffectiveWeight = 0;

            template.subThemes.forEach(subTheme => {
                const subThemeRanks = rankings.subThemes[subTheme.id];
                for (const tierId in subThemeRanks) {
                    if (subThemeRanks[tierId].includes(elementId)) {
                        if (tierId !== UNCLASSIFIED_ID) {
                            totalWeightedScore += (tierScoreMap[tierId] || 0) * subTheme.weight;
                            totalEffectiveWeight += subTheme.weight;
                        }
                        break;
                    }
                }
            });

            if (totalEffectiveWeight === 0) {
                if (!newMainRankings.unclassified.includes(elementId)) {
                    newMainRankings.unclassified.push(elementId);
                }
                return;
            }

            const finalScore = totalWeightedScore / totalEffectiveWeight;
            
            let assignedTier = 'D';
            const sortedBoundaries = Object.entries(template.scoreBoundaries).sort((a, b) => b[1] - a[1]);
            for (const [tierId, score] of sortedBoundaries) {
                if (finalScore >= score) {
                    assignedTier = tierId;
                    break;
                }
            }
            newMainRankings[assignedTier].push(elementId);
        });

        return newMainRankings;
    }, [rankings, template]);

    const pendingElementsDetails = pendingElementIds.map(findElementById).filter(Boolean);

    return (
        <DragDropContext onDragStart={onDragStart} onDragEnd={onDragEnd}>
            <div className="super-tier-page-container">
                <div className="tier-metadata">
                    <div>Template: <strong>{template.title}</strong></div>
                    <div>Thème: <strong>{template.mainTheme}</strong></div>
                    <button>Exporter</button>
                </div>

                <div className="main-content-area">
                    <div className="left-panel">
                        {hasSubThemes && activeSubTheme && (
                            <div className={`sub-theme-section ${isDragging ? 'is-dragging-active' : ''}`}>
                                <SubThemeSelector 
                                    subThemes={template.subThemes} 
                                    activeSubTheme={activeSubTheme}
                                    setActiveSubTheme={setActiveSubTheme} 
                                    subThemeStatus={activeElementSubThemeStatus}
                                />
                                <TierGrid
                                    key={gridKey}
                                    gridId={activeSubTheme.id}
                                    tiers={template.tierDefinitions}
                                    itemsByTier={rankings.subThemes[activeSubTheme.id]} 
                                    allItems={elements}
                                    activeElement={activeElement}
                                    onElementPlace={handleElementPlaceByClick}
                                    onElementClick={(elementId) => handleAdvanceElement(elementId, { source: 'click' })}
                                    isInteractive={true}
                                />
                            </div>
                        )}
                        <div className="main-grid-section">
                            <h4>Classement Général ({template.mainTheme})</h4>
                            <TierGrid 
                                gridId="main-grid"
                                tiers={template.tierDefinitions}
                                itemsByTier={derivedMainGridItems}
                                allItems={elements}
                                onElementClick={(elementId) => handleAdvanceElement(elementId, { source: 'click' })}
                                isInteractive={false}
                            />
                        </div>
                    </div>
                    <div className="right-panel">
                        <ElementPanel
                            unrankedItems={pendingElementsDetails}
                            activeElement={activeElement}
                            onAdvanceElement={handleAdvanceElement}
                            onDontClassify={handleDontClassify}
                        />
                    </div>
                </div>
            </div>
        </DragDropContext>
    );
}

export default SuperTierPage;