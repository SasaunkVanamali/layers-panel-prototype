import React, { useEffect, useRef } from 'react';
import { Layer } from '../types/layer';
import { useLayersStore } from '../store/layersStore';
import { LayerItem } from './LayerItem';
import clsx from 'clsx';

interface LayerTreeProps {
  layers: Layer[];
  depth: number;
}

const LayerTree: React.FC<LayerTreeProps> = ({ layers, depth }) => {
  const { selection, hoveredId, expandedIds } = useLayersStore();

  return (
    <>
      {layers.map((layer) => {
        const isSelected = selection.selectedIds.has(layer.id);
        const isHovered = hoveredId === layer.id;
        const isExpanded = expandedIds.has(layer.id);

        return (
          <div key={layer.id}>
            <LayerItem
              layer={layer}
              depth={depth}
              isSelected={isSelected}
              isHovered={isHovered}
            />
            {layer.children && isExpanded && (
              <LayerTree
                layers={layer.children}
                depth={depth + 1}
              />
            )}
          </div>
        );
      })}
    </>
  );
};

export const LayersPanel: React.FC = () => {
  const {
    layers,
    selection,
    clearSelection,
    selectLayer,
    getNextSelectableLayer,
    getPrevSelectableLayer,
    getFlatLayersList
  } = useLayersStore();

  const panelRef = useRef<HTMLDivElement>(null);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!panelRef.current?.contains(document.activeElement)) return;

      const { lastSelectedId } = selection;
      if (!lastSelectedId) return;

      switch (e.key) {
        case 'ArrowDown': {
          e.preventDefault();
          const nextLayer = getNextSelectableLayer(lastSelectedId);
          if (nextLayer) {
            selectLayer(nextLayer.id, e.shiftKey);
          }
          break;
        }
        case 'ArrowUp': {
          e.preventDefault();
          const prevLayer = getPrevSelectableLayer(lastSelectedId);
          if (prevLayer) {
            selectLayer(prevLayer.id, e.shiftKey);
          }
          break;
        }
        case 'Enter': {
          e.preventDefault();
          // Focus on selected layer for actions
          break;
        }
        case 'Escape': {
          e.preventDefault();
          clearSelection();
          break;
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selection, selectLayer, getNextSelectableLayer, getPrevSelectableLayer, clearSelection]);

  // Click outside to clear selection
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        clearSelection();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [clearSelection]);

  return (
    <div
      ref={panelRef}
      className="w-80 h-screen bg-gray-800 border-r border-gray-700 flex flex-col"
      tabIndex={0}
      role="tree"
      aria-label="Layers Panel"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700 bg-gray-850">
        <h2 className="text-sm font-semibold text-gray-200">Layers</h2>
        <div className="flex items-center space-x-2">
          <span className="text-xs text-gray-400">
            {getFlatLayersList().length} items
          </span>
        </div>
      </div>

      {/* Layer Tree */}
      <div className="flex-1 overflow-auto">
        <div className="py-2">
          <LayerTree layers={layers} depth={0} />
        </div>
      </div>

      {/* Footer with selection info */}
      {selection.selectedIds.size > 0 && (
        <div className="px-4 py-2 border-t border-gray-700 bg-gray-850">
          <span className="text-xs text-gray-400">
            {selection.selectedIds.size} layer{selection.selectedIds.size === 1 ? '' : 's'} selected
          </span>
        </div>
      )}
    </div>
  );
};