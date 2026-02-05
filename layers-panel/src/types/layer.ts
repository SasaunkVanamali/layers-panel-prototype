export type LayerType = 'frame' | 'group' | 'text' | 'rectangle' | 'circle' | 'image' | 'component';

export interface Layer {
  id: string;
  name: string;
  type: LayerType;
  isVisible: boolean;
  isLocked: boolean;
  isExpanded: boolean;
  children?: Layer[];
  parentId?: string;
  lastModified?: Date;
  metadata?: {
    dimensions?: { width: number; height: number };
    position?: { x: number; y: number };
    color?: string;
    hasEffects?: boolean;
  };
}

export interface LayerSelection {
  selectedIds: Set<string>;
  lastSelectedId: string | null;
}

export interface LayerPanelState {
  layers: Layer[];
  selection: LayerSelection;
  hoveredId: string | null;
  expandedIds: Set<string>;
}