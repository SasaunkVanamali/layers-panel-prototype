import { LayersPanel } from './components/LayersPanel'

function App() {
  return (
    <div className="flex h-screen bg-gray-900">
      <LayersPanel />
      <div className="flex-1 flex items-center justify-center bg-gray-750">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-200 mb-4">
            Developer Layers Panel
          </h1>
          <p className="text-gray-400 max-w-md">
            A high-fidelity Layers Panel inspired by Figma with developer-focused enhancements.
            Interact with the layers on the left to see selection, hover states, and contextual actions.
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
