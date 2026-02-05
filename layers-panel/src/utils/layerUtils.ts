import { LayerType } from '../types/layer';

export const getLayerTypeColor = (type: LayerType): string => {
  const colors = {
    frame: '#3b82f6', // blue
    group: '#8b5cf6', // purple
    text: '#10b981', // emerald
    rectangle: '#f59e0b', // amber
    circle: '#ef4444', // red
    image: '#06b6d4', // cyan
    component: '#ec4899', // pink
  };
  return colors[type];
};

export const getLayerTypeIcon = (type: LayerType): string => {
  const icons = {
    frame: 'Square',
    group: 'Folder',
    text: 'Type',
    rectangle: 'Square',
    circle: 'Circle',
    image: 'Image',
    component: 'Component',
  };
  return icons[type];
};

export const formatLastModified = (date: Date): string => {
  const now = new Date();
  const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));

  if (diffInMinutes < 1) return 'Just now';
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}h ago`;

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) return `${diffInDays}d ago`;

  return date.toLocaleDateString();
};

export const calculateIndentLevel = (layerId: string, layers: any[], level = 0): number => {
  for (const layer of layers) {
    if (layer.id === layerId) {
      return level;
    }
    if (layer.children) {
      const childLevel = calculateIndentLevel(layerId, layer.children, level + 1);
      if (childLevel !== -1) return childLevel;
    }
  }
  return 0;
};