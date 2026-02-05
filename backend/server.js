const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Data storage file
const DATA_FILE = path.join(__dirname, 'layers-data.json');

// Default data
const defaultLayers = [
  {
    id: '1',
    name: 'App Layout',
    type: 'frame',
    isVisible: true,
    isLocked: false,
    isExpanded: true,
    lastModified: new Date().toISOString(),
    metadata: {
      dimensions: { width: 1200, height: 800 },
      position: { x: 0, y: 0 }
    },
    children: [
      {
        id: '2',
        name: 'Header',
        type: 'group',
        isVisible: true,
        isLocked: false,
        isExpanded: true,
        parentId: '1',
        lastModified: new Date().toISOString(),
        children: []
      }
    ]
  }
];

// Ensure data file exists
const initializeDataFile = async () => {
  try {
    await fs.access(DATA_FILE);
  } catch (error) {
    // File doesn't exist, create it with default data
    await fs.writeFile(DATA_FILE, JSON.stringify({ layers: defaultLayers }, null, 2));
  }
};

// Helper function to read layers data
const readLayersData = async () => {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading layers data:', error);
    return { layers: defaultLayers };
  }
};

// Helper function to write layers data
const writeLayersData = async (data) => {
  try {
    await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Error writing layers data:', error);
    throw error;
  }
};

// Routes

// Get all layers
app.get('/api/layers', async (req, res) => {
  try {
    const data = await readLayersData();
    res.json(data.layers);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read layers data' });
  }
});

// Update layers
app.post('/api/layers', async (req, res) => {
  try {
    const { layers } = req.body;

    if (!Array.isArray(layers)) {
      return res.status(400).json({ error: 'Layers must be an array' });
    }

    await writeLayersData({ layers });
    res.json({ success: true, message: 'Layers updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to save layers data' });
  }
});

// Update specific layer
app.put('/api/layers/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const data = await readLayersData();

    // Helper function to update layer in tree
    const updateLayerInTree = (layers) => {
      return layers.map(layer => {
        if (layer.id === id) {
          return { ...layer, ...updates, lastModified: new Date().toISOString() };
        }
        if (layer.children) {
          return { ...layer, children: updateLayerInTree(layer.children) };
        }
        return layer;
      });
    };

    const updatedLayers = updateLayerInTree(data.layers);
    await writeLayersData({ layers: updatedLayers });

    res.json({ success: true, message: 'Layer updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update layer' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
const startServer = async () => {
  try {
    await initializeDataFile();
    app.listen(PORT, () => {
      console.log(`✅ Layers Panel Backend running on http://localhost:${PORT}`);
      console.log(`📁 Data stored in: ${DATA_FILE}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();