import { Layer } from '../types/layer';

export const mockLayers: Layer[] = [
  {
    id: '1',
    name: 'App Layout',
    type: 'frame',
    isVisible: true,
    isLocked: false,
    isExpanded: true,
    lastModified: new Date('2024-02-05T10:30:00'),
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
        lastModified: new Date('2024-02-05T09:15:00'),
        metadata: {
          dimensions: { width: 1200, height: 80 },
          position: { x: 0, y: 0 }
        },
        children: [
          {
            id: '3',
            name: 'Logo',
            type: 'image',
            isVisible: true,
            isLocked: false,
            isExpanded: false,
            parentId: '2',
            lastModified: new Date('2024-02-05T08:45:00'),
            metadata: {
              dimensions: { width: 120, height: 40 },
              position: { x: 24, y: 20 }
            }
          },
          {
            id: '4',
            name: 'Navigation Menu',
            type: 'group',
            isVisible: true,
            isLocked: false,
            isExpanded: false,
            parentId: '2',
            lastModified: new Date('2024-02-05T09:00:00'),
            metadata: {
              dimensions: { width: 400, height: 40 },
              position: { x: 400, y: 20 }
            },
            children: [
              {
                id: '5',
                name: 'Home',
                type: 'text',
                isVisible: true,
                isLocked: false,
                isExpanded: false,
                parentId: '4',
                lastModified: new Date('2024-02-05T08:30:00'),
                metadata: {
                  color: '#ffffff'
                }
              },
              {
                id: '6',
                name: 'Products',
                type: 'text',
                isVisible: true,
                isLocked: false,
                isExpanded: false,
                parentId: '4',
                lastModified: new Date('2024-02-05T08:30:00'),
                metadata: {
                  color: '#ffffff'
                }
              },
              {
                id: '7',
                name: 'About',
                type: 'text',
                isVisible: false,
                isLocked: false,
                isExpanded: false,
                parentId: '4',
                lastModified: new Date('2024-02-05T08:30:00'),
                metadata: {
                  color: '#ffffff'
                }
              }
            ]
          },
          {
            id: '8',
            name: 'User Avatar',
            type: 'circle',
            isVisible: true,
            isLocked: true,
            isExpanded: false,
            parentId: '2',
            lastModified: new Date('2024-02-04T16:20:00'),
            metadata: {
              dimensions: { width: 40, height: 40 },
              position: { x: 1136, y: 20 },
              color: '#3b82f6'
            }
          }
        ]
      },
      {
        id: '9',
        name: 'Main Content',
        type: 'group',
        isVisible: true,
        isLocked: false,
        isExpanded: true,
        parentId: '1',
        lastModified: new Date('2024-02-05T11:00:00'),
        metadata: {
          dimensions: { width: 1200, height: 600 },
          position: { x: 0, y: 80 }
        },
        children: [
          {
            id: '10',
            name: 'Hero Section',
            type: 'rectangle',
            isVisible: true,
            isLocked: false,
            isExpanded: false,
            parentId: '9',
            lastModified: new Date('2024-02-05T10:45:00'),
            metadata: {
              dimensions: { width: 1200, height: 400 },
              position: { x: 0, y: 80 },
              color: '#1f2937',
              hasEffects: true
            }
          },
          {
            id: '11',
            name: 'Feature Cards',
            type: 'group',
            isVisible: true,
            isLocked: false,
            isExpanded: false,
            parentId: '9',
            lastModified: new Date('2024-02-05T10:30:00'),
            metadata: {
              dimensions: { width: 1200, height: 200 },
              position: { x: 0, y: 480 }
            },
            children: [
              {
                id: '12',
                name: 'Card 1',
                type: 'component',
                isVisible: true,
                isLocked: false,
                isExpanded: false,
                parentId: '11',
                lastModified: new Date('2024-02-05T10:15:00'),
                metadata: {
                  dimensions: { width: 360, height: 200 },
                  position: { x: 24, y: 480 }
                }
              },
              {
                id: '13',
                name: 'Card 2',
                type: 'component',
                isVisible: true,
                isLocked: false,
                isExpanded: false,
                parentId: '11',
                lastModified: new Date('2024-02-05T10:15:00'),
                metadata: {
                  dimensions: { width: 360, height: 200 },
                  position: { x: 408, y: 480 }
                }
              },
              {
                id: '14',
                name: 'Card 3',
                type: 'component',
                isVisible: true,
                isLocked: false,
                isExpanded: false,
                parentId: '11',
                lastModified: new Date('2024-02-05T10:15:00'),
                metadata: {
                  dimensions: { width: 360, height: 200 },
                  position: { x: 792, y: 480 }
                }
              }
            ]
          }
        ]
      },
      {
        id: '15',
        name: 'Footer',
        type: 'rectangle',
        isVisible: true,
        isLocked: false,
        isExpanded: false,
        parentId: '1',
        lastModified: new Date('2024-02-04T14:30:00'),
        metadata: {
          dimensions: { width: 1200, height: 120 },
          position: { x: 0, y: 680 },
          color: '#111827'
        }
      }
    ]
  }
];