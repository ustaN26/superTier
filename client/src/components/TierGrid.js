import React, { useRef, useState, useMemo } from 'react';
import { Droppable, Draggable } from '@hello-pangea/dnd';
import './TierGrid.css';

const UNCLASSIFIED_ID = 'unclassified';

const UNCLASSIFIED_TIER_DEFINITION = {
    id: UNCLASSIFIED_ID,
    name: 'Non Classé',
    color: '#6c757d'
};

const TierItem = ({ element, index, onElementClick, isDraggable }) => {
    const isDraggingRef = useRef(false);

    const handleClick = (e) => {
        if (isDraggingRef.current) {
            return;
        }
        e.stopPropagation();
        if (onElementClick) {
            onElementClick(element.id);
        }
    };

    return (
        <Draggable draggableId={element.id} index={index} isDragDisabled={!isDraggable}>
            {(provided, snapshot) => {
                isDraggingRef.current = snapshot.isDragging;
                return (
                    <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className={`tier-item ${snapshot.isDragging ? 'is-dragging' : ''}`}
                        onClick={handleClick}
                        style={provided.draggableProps.style}
                    >
                        <img src={element.imageUrl} alt={element.name} />
                    </div>
                );
            }}
        </Draggable>
    );
};

const TierRow = ({ gridId, tier, items, findElementById, activeElement, isInteractive, onElementClick, onTierClick, onMouseMove, onMouseLeave, shouldShowGhost, ghostIndex }) => {
    const tierItemsRef = useRef(null);

    let displayItems = [...items];
    if (shouldShowGhost) {
        displayItems.splice(ghostIndex, 0, { id: 'ghost' });
    }

    return (
        <div className="tier-row">
            <div className="tier-label" style={{ backgroundColor: tier.color }}>
                {tier.name}
            </div>
            <Droppable droppableId={`${gridId}-${tier.id}`} direction="horizontal" isDropDisabled={!isInteractive}>
                {(provided, snapshot) => (
                    <div
                        ref={node => {
                            provided.innerRef(node);
                            tierItemsRef.current = node;
                        }}
                        {...provided.droppableProps}
                        className={`tier-items ${snapshot.isDraggingOver ? 'is-dragging-over' : ''}`}
                        onClick={isInteractive && activeElement ? () => onTierClick(tier.id) : undefined}
                        onMouseMove={isInteractive ? (e) => onMouseMove(e, tier.id, tierItemsRef.current) : undefined}
                        onMouseLeave={isInteractive ? onMouseLeave : undefined}
                    >
                        {displayItems.map((item, index) => {
                            if (item.id === 'ghost') {
                                return (
                                    <div key="ghost" className="ghost-placeholder">
                                        <img src={activeElement.imageUrl} alt="ghost" />
                                    </div>
                                );
                            }

                            const element = findElementById(item);
                            if (!element) return null;
                            return (
                                <TierItem 
                                    key={element.id}
                                    element={element} 
                                    index={index} 
                                    onElementClick={onElementClick}
                                    isDraggable={isInteractive}
                                />
                            );
                        })}
                        {provided.placeholder}
                    </div>
                )}
            </Droppable>
        </div>
    );
};

function TierGrid({ gridId, tiers, itemsByTier, allItems, activeElement, onElementPlace, isInteractive, onElementClick }) {
    const [hoveredTierId, setHoveredTierId] = useState(null);
    const [ghostIndex, setGhostIndex] = useState(null);
    
    const isElementInThisGrid = useMemo(() => {
        if (!activeElement || !itemsByTier) return false;
        return Object.values(itemsByTier).flat().includes(activeElement.id);
    }, [itemsByTier, activeElement]);

    if (!tiers || !itemsByTier || !allItems) {
        return null;
    }

    const findElementById = (id) => allItems.find(el => el.id === id);

    const handleMouseMove = (e, tierId, tierRowElement) => {
        if (!isInteractive || !activeElement || isElementInThisGrid || !tierRowElement) return;

        setHoveredTierId(tierId);
        
        const { left } = tierRowElement.getBoundingClientRect();
        const itemWidthAndGap = 90 + 4; // 90px width + 2*2px padding
        const relativeX = e.clientX - left;

        const newIndex = Math.round(relativeX / itemWidthAndGap);
        const currentTierItems = itemsByTier[tierId] || [];
        setGhostIndex(Math.max(0, Math.min(newIndex, currentTierItems.length)));
    };

    const handleMouseLeave = () => {
        setHoveredTierId(null);
        setGhostIndex(null);
    };

    const handleTierClick = (tierId) => {
        if (activeElement && !isElementInThisGrid && onElementPlace) {
            const indexToPlace = (hoveredTierId === tierId && ghostIndex !== null) ? ghostIndex : (itemsByTier[tierId] || []).length;
            onElementPlace(activeElement.id, tierId, indexToPlace);
        }
    };
    
    const standardTiers = tiers.filter(t => t.id !== UNCLASSIFIED_ID);

    return ( 
        <div className="tier-grid-container" onMouseLeave={handleMouseLeave}>
            {standardTiers.map(tier => (
                <TierRow
                    key={`${gridId}-${tier.id}`}
                    gridId={gridId}
                    tier={tier}
                    items={itemsByTier[tier.id] || []}
                    findElementById={findElementById}
                    activeElement={activeElement}
                    isInteractive={isInteractive}
                    onElementClick={onElementClick}
                    onTierClick={handleTierClick}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    shouldShowGhost={isInteractive && !isElementInThisGrid && activeElement && hoveredTierId === tier.id}
                    ghostIndex={ghostIndex}
                />
            ))}
            <>
                <div className="tier-separator"></div>
                <TierRow
                    key={`${gridId}-${UNCLASSIFIED_TIER_DEFINITION.id}`}
                    gridId={gridId}
                    tier={UNCLASSIFIED_TIER_DEFINITION}
                    items={itemsByTier[UNCLASSIFIED_TIER_DEFINITION.id] || []}
                    findElementById={findElementById}
                    activeElement={activeElement}
                    isInteractive={isInteractive}
                    onElementClick={onElementClick}
                    onTierClick={handleTierClick}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    shouldShowGhost={isInteractive && !isElementInThisGrid && activeElement && hoveredTierId === UNCLASSIFIED_TIER_DEFINITION.id}
                    ghostIndex={ghostIndex}
                />
            </>
        </div>
    );
}

export default TierGrid;