import React from 'react';
import { Layer } from '../types/layer';
import { useLayersStore } from '../store/layersStore';
import { getLayerTypeColor, getLayerTypeIcon, formatLastModified } from '../utils/layerUtils';
import * as Icons from './Icons';
import clsx from 'clsx';

interface LayerItemProps {
  layer: Layer;
  depth: number;
  isSelected: boolean;
  isHovered: boolean;
}

const iconComponents: Record<string, React.ComponentType<any>> = {
  Square: Icons.Square,
  Circle: Icons.Circle,
  Type: Icons.Type,
  Image: Icons.Image,
  Folder: Icons.Folder,
  Component: Icons.Component,
};

export const LayerItem: React.FC<LayerItemProps> = ({
  layer,
  depth,
  isSelected,
  isHovered
}) => {
  const {
    selectLayer,
    toggleExpand,
    toggleVisibility,
    toggleLock,
    setHovered,
    expandedIds
  } = useLayersStore();

  const hasChildren = layer.children && layer.children.length > 0;
  const isExpanded = expandedIds.has(layer.id);
  const IconComponent = iconComponents[getLayerTypeIcon(layer.type)];
  const indentSize = depth * 20;

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    selectLayer(layer.id, e.shiftKey);
  };

  const handleExpandClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (hasChildren) {
      toggleExpand(layer.id);
    }
  };

  const handleVisibilityClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleVisibility(layer.id);
  };

  const handleLockClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!layer.isLocked) {
      toggleLock(layer.id);
    }
  };

  const handleMouseEnter = () => setHovered(layer.id);
  const handleMouseLeave = () => setHovered(null);

  return (
    <div
      className={clsx(
        'group relative flex items-center h-8 px-3 cursor-pointer select-none',
        'hover:bg-gray-700/50 transition-colors duration-150',
        {
          'bg-blue-600/20 border-l-2 border-blue-500': isSelected,
          'bg-gray-700/30': isHovered && !isSelected,
        }
      )}
      style={{ paddingLeft: `${12 + indentSize}px` }}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      role="treeitem"
      tabIndex={0}
      aria-selected={isSelected}
      aria-expanded={hasChildren ? isExpanded : undefined}
    >
      {/* Expand/Collapse Button */}
      <div className="w-4 h-4 mr-2 flex items-center justify-center">
        {hasChildren && (
          <button
            className="w-4 h-4 flex items-center justify-center text-gray-400 hover:text-gray-200 transition-colors"
            onClick={handleExpandClick}
            tabIndex={-1}
          >
            {isExpanded ? <Icons.ChevronDown /> : <Icons.ChevronRight />}
          </button>
        )}
      </div>

      {/* Layer Type Icon */}
      <div
        className="w-4 h-4 mr-3 flex items-center justify-center flex-shrink-0"
        style={{ color: getLayerTypeColor(layer.type) }}
      >
        {IconComponent && <IconComponent />}
      </div>

      {/* Layer Name */}
      <div className="flex-1 min-w-0">
        <span
          className={clsx(
            'text-sm font-medium truncate',
            {
              'text-gray-300': layer.isVisible && !layer.isLocked,
              'text-gray-500': !layer.isVisible || layer.isLocked,
              'text-blue-200': isSelected,
            }
          )}
          title={layer.name}
        >
          {layer.name}
        </span>

        {/* Developer Enhancement: Metadata tooltip */}
        {layer.metadata && (isHovered || isSelected) && (
          <div className="text-xs text-gray-500 truncate">
            {layer.metadata.dimensions &&
              `${layer.metadata.dimensions.width}×${layer.metadata.dimensions.height}`
            }
            {layer.metadata.color && ` • ${layer.metadata.color}`}
            {layer.lastModified && ` • ${formatLastModified(layer.lastModified)}`}
          </div>
        )}
      </div>

      {/* Status Badges */}
      <div className="flex items-center space-x-1 ml-2">
        {!layer.isVisible && (
          <span className="px-1.5 py-0.5 text-xs font-medium bg-gray-600 text-gray-300 rounded">
            H
          </span>
        )}
        {layer.isLocked && (
          <span className="px-1.5 py-0.5 text-xs font-medium bg-red-900/50 text-red-300 rounded">
            L
          </span>
        )}
        {layer.metadata?.hasEffects && (
          <span className="px-1.5 py-0.5 text-xs font-medium bg-purple-900/50 text-purple-300 rounded">
            FX
          </span>
        )}
      </div>

      {/* Action Buttons - shown on hover */}
      <div className={clsx(
        'flex items-center space-x-1 ml-2 transition-opacity',
        isHovered ? 'opacity-100' : 'opacity-0'
      )}>
        {/* Visibility Toggle */}
        <button
          className={clsx(
            'w-6 h-6 flex items-center justify-center rounded transition-colors',
            'hover:bg-gray-600/50',
            layer.isVisible ? 'text-blue-400' : 'text-gray-500'
          )}
          onClick={handleVisibilityClick}
          title={layer.isVisible ? 'Hide layer' : 'Show layer'}
        >
          {layer.isVisible ? <Icons.Eye /> : <Icons.EyeOff />}
        </button>

        {/* Lock Toggle */}
        <button
          className={clsx(
            'w-6 h-6 flex items-center justify-center rounded transition-colors',
            'hover:bg-gray-600/50',
            layer.isLocked ? 'text-red-400' : 'text-gray-500'
          )}
          onClick={handleLockClick}
          title={layer.isLocked ? 'Unlock layer' : 'Lock layer'}
          disabled={layer.isLocked}
        >
          {layer.isLocked ? <Icons.Lock /> : <Icons.Unlock />}
        </button>
      </div>
    </div>
  );
};