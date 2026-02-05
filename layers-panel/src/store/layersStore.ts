import { create } from 'zustand';
import { Layer, LayerPanelState } from '../types/layer';
import { mockLayers } from '../data/mockLayers';

interface LayersStore extends LayerPanelState {
  // Selection actions
  selectLayer: (id: string, isShiftClick?: boolean) => void;
  clearSelection: () => void;
  selectMultiple: (ids: string[]) => void;

  // Visibility actions
  toggleVisibility: (id: string) => void;

  // Lock actions
  toggleLock: (id: string) => void;

  // Expand/collapse actions
  toggleExpand: (id: string) => void;

  // Hover actions
  setHovered: (id: string | null) => void;

  // Layer manipulation
  updateLayer: (id: string, updates: Partial<Layer>) => void;

  // Utility functions
  findLayer: (id: string) => Layer | null;
  getFlatLayersList: () => Layer[];
  getVisibleLayers: () => Layer[];
  getNextSelectableLayer: (currentId: string) => Layer | null;
  getPrevSelectableLayer: (currentId: string) => Layer | null;
}

const flattenLayers = (layers: Layer[]): Layer[] => {
  const result: Layer[] = [];

  const traverse = (layerList: Layer[]) => {
    layerList.forEach(layer => {
      result.push(layer);
      if (layer.children) {
        traverse(layer.children);
      }
    });
  };

  traverse(layers);
  return result;
};

const updateLayerInTree = (layers: Layer[], targetId: string, updates: Partial<Layer>): Layer[] => {
  return layers.map(layer => {
    if (layer.id === targetId) {
      return { ...layer, ...updates };
    }
    if (layer.children) {
      return {
        ...layer,
        children: updateLayerInTree(layer.children, targetId, updates)
      };
    }
    return layer;
  });
};

const findLayerInTree = (layers: Layer[], targetId: string): Layer | null => {
  for (const layer of layers) {
    if (layer.id === targetId) {
      return layer;
    }
    if (layer.children) {
      const found = findLayerInTree(layer.children, targetId);
      if (found) return found;
    }
  }
  return null;
};

export const useLayersStore = create<LayersStore>((set, get) => ({
  layers: mockLayers,
  selection: {
    selectedIds: new Set(),
    lastSelectedId: null
  },
  hoveredId: null,
  expandedIds: new Set(['1', '2', '9']), // Initially expanded

  selectLayer: (id: string, isShiftClick = false) => {
    const { selection, getFlatLayersList } = get();

    if (isShiftClick && selection.lastSelectedId) {
      const flatLayers = getFlatLayersList();
      const lastIndex = flatLayers.findIndex(l => l.id === selection.lastSelectedId);
      const currentIndex = flatLayers.findIndex(l => l.id === id);

      if (lastIndex !== -1 && currentIndex !== -1) {
        const start = Math.min(lastIndex, currentIndex);
        const end = Math.max(lastIndex, currentIndex);
        const idsToSelect = flatLayers.slice(start, end + 1).map(l => l.id);

        set(state => ({
          selection: {
            selectedIds: new Set([...state.selection.selectedIds, ...idsToSelect]),
            lastSelectedId: id
          }
        }));
        return;
      }
    }

    set({
      selection: {
        selectedIds: new Set([id]),
        lastSelectedId: id
      }
    });
  },

  clearSelection: () => {
    set({
      selection: {
        selectedIds: new Set(),
        lastSelectedId: null
      }
    });
  },

  selectMultiple: (ids: string[]) => {
    set(state => ({
      selection: {
        selectedIds: new Set([...state.selection.selectedIds, ...ids]),
        lastSelectedId: ids[ids.length - 1] || state.selection.lastSelectedId
      }
    }));
  },

  toggleVisibility: (id: string) => {
    set(state => {
      const layer = state.findLayer(id);
      if (!layer) return state;

      return {
        layers: updateLayerInTree(state.layers, id, {
          isVisible: !layer.isVisible,
          lastModified: new Date()
        })
      };
    });
  },

  toggleLock: (id: string) => {
    set(state => {
      const layer = state.findLayer(id);
      if (!layer) return state;

      return {
        layers: updateLayerInTree(state.layers, id, {
          isLocked: !layer.isLocked,
          lastModified: new Date()
        })
      };
    });
  },

  toggleExpand: (id: string) => {
    set(state => {
      const newExpandedIds = new Set(state.expandedIds);
      if (newExpandedIds.has(id)) {
        newExpandedIds.delete(id);
      } else {
        newExpandedIds.add(id);
      }
      return { expandedIds: newExpandedIds };
    });
  },

  setHovered: (id: string | null) => {
    set({ hoveredId: id });
  },

  updateLayer: (id: string, updates: Partial<Layer>) => {
    set(state => ({
      layers: updateLayerInTree(state.layers, id, {
        ...updates,
        lastModified: new Date()
      })
    }));
  },

  findLayer: (id: string) => {
    const { layers } = get();
    return findLayerInTree(layers, id);
  },

  getFlatLayersList: () => {
    const { layers } = get();
    return flattenLayers(layers);
  },

  getVisibleLayers: () => {
    const { getFlatLayersList } = get();
    return getFlatLayersList().filter(layer => layer.isVisible);
  },

  getNextSelectableLayer: (currentId: string) => {
    const flatLayers = get().getFlatLayersList();
    const currentIndex = flatLayers.findIndex(l => l.id === currentId);

    if (currentIndex === -1 || currentIndex === flatLayers.length - 1) return null;
    return flatLayers[currentIndex + 1];
  },

  getPrevSelectableLayer: (currentId: string) => {
    const flatLayers = get().getFlatLayersList();
    const currentIndex = flatLayers.findIndex(l => l.id === currentId);

    if (currentIndex <= 0) return null;
    return flatLayers[currentIndex - 1];
  }
}));