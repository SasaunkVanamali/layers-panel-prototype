# Developer Layers Panel

A high-fidelity functional prototype inspired by Figma's Layers Panel, redesigned with developer-focused enhancements while preserving the core interaction model.

## What This Component Is Inspired By

This project is inspired by **Figma's Layers Panel** - the essential design tool that allows users to navigate, organize, and manage design elements in a hierarchical tree structure. The original Layers Panel is crucial for designers to maintain organized project structures and efficiently manipulate complex designs.

Our implementation is a developer-centric re-imagining that:
- Preserves the core interaction model (expand/collapse, selection, visibility toggles)
- Adds semantic meaning through color-coded layer types
- Includes developer-friendly metadata (dimensions, last modified timestamps)
- Provides contextual status badges for quick identification
- Maintains the clean, professional aesthetic with enhanced usability

## Features

### Core Functionality
- ✅ **Hierarchical Tree Structure** - Nested layers with proper indentation
- ✅ **Expand/Collapse Groups** - Toggle visibility of child layers
- ✅ **Single & Multi-Selection** - Click to select, Shift+click for range selection
- ✅ **Hover States** - Contextual actions appear on hover
- ✅ **Visibility Toggle** - Show/hide layers with eye icon
- ✅ **Lock Toggle** - Lock/unlock layers to prevent accidental changes
- ✅ **Keyboard Navigation** - Arrow keys (↑↓) and Enter for interaction

### Developer-Focused Enhancements
- 🎨 **Semantic Color Indicators** - Each layer type has a distinct color
- 🏷️ **Status Badges** - Visual indicators for hidden (H), locked (L), and effects (FX)
- 📊 **Metadata Tooltips** - Dimensions, last modified time, and layer properties
- 🎯 **Type-Specific Icons** - Clear visual differentiation between layer types
- 🎨 **Professional Dark Theme** - Clean contrast and typography alignment

### Visual Specifications
- **Fixed-width sidebar**: 320px (optimal for layer names and actions)
- **Precise indentation**: 20px per hierarchy level
- **Subtle state feedback**: Hover, active, and disabled states
- **Neutral dark theme**: Gray-800 base with blue accent colors
- **Exact typography alignment**: System font stack with proper spacing

## How to Run the Project

### Prerequisites
- Node.js 20.19+ or 22.12+
- npm or yarn package manager

### Frontend Setup
```bash
# Navigate to the frontend directory
cd layers-panel

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will be available at `http://localhost:5173`

### Backend Setup (Optional)
```bash
# Navigate to the backend directory
cd backend

# Install dependencies
npm install

# Start the Express server
npm run dev
```

The backend API will be available at `http://localhost:3001`

## How to Use the Layers Panel

### Basic Interactions
1. **Selection**: Click on any layer to select it
2. **Multi-Selection**: Hold Shift and click to select a range of layers
3. **Expand/Collapse**: Click the chevron icon (>) next to groups/frames
4. **Hover Actions**: Hover over a layer to see visibility and lock controls

### Keyboard Navigation
- **↑/↓ Arrow Keys**: Navigate between layers
- **Shift + ↑/↓**: Extend selection range
- **Enter**: Focus selected layer for actions
- **Escape**: Clear all selections

### Layer Management
- **Eye Icon**: Toggle layer visibility (blue = visible, gray = hidden)
- **Lock Icon**: Toggle layer lock state (red = locked, gray = unlocked)
- **Status Badges**:
  - `H` = Hidden layer
  - `L` = Locked layer
  - `FX` = Layer has effects applied

### Developer Information
- **Color-Coded Types**:
  - 🔵 Frame (blue)
  - 🟣 Group (purple)
  - 🟢 Text (emerald)
  - 🟠 Rectangle (amber)
  - 🔴 Circle (red)
  - 🩵 Image (cyan)
  - 🩷 Component (pink)

## Libraries and Tools Used

### Frontend
- **React** (18.x) - Component-based UI framework
- **Vite** (7.x) - Fast build tool and dev server
- **Tailwind CSS** (3.x) - Utility-first CSS framework
- **Zustand** (4.x) - Lightweight state management
- **clsx** - Conditional className utility
- **Lucide React** - Icon components (custom implementations)

### Backend
- **Express.js** (5.x) - Web application framework
- **CORS** - Cross-origin resource sharing middleware
- **Node.js** - JavaScript runtime
- **Nodemon** - Development auto-reload utility

### Development Tools
- **TypeScript/JavaScript** - Type safety and modern syntax
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

## Project Structure

```
layers-panel/
├── src/
│   ├── components/
│   │   ├── Icons.tsx          # Custom SVG icon components
│   │   ├── LayerItem.tsx      # Individual layer row component
│   │   └── LayersPanel.tsx    # Main panel container
│   ├── store/
│   │   └── layersStore.ts     # Zustand state management
│   ├── types/
│   │   └── layer.ts          # TypeScript type definitions
│   ├── utils/
│   │   └── layerUtils.ts     # Helper functions and utilities
│   ├── data/
│   │   └── mockLayers.ts     # Sample layer data
│   └── App.jsx               # Main application component

backend/
├── server.js                 # Express server with REST API
├── layers-data.json          # Persistent data storage
└── package.json              # Backend dependencies
```

## Architecture Highlights

### State Management
- **Zustand** for lightweight, performant state management
- Flat store design with computed selectors
- Immutable updates with tree manipulation utilities

### Component Design
- **Recursive rendering** for nested layer trees
- **Compound component pattern** for LayersPanel + LayerItem
- **Clean separation** between presentation and business logic

### Performance Optimizations
- **Minimal re-renders** through precise state updates
- **Event delegation** for efficient event handling
- **CSS transitions** for smooth interactions

## API Endpoints (Backend)

- `GET /api/layers` - Retrieve all layers
- `POST /api/layers` - Update entire layer tree
- `PUT /api/layers/:id` - Update specific layer
- `GET /api/health` - Health check endpoint

---

*Built with precision and attention to detail for the modern developer workflow.*