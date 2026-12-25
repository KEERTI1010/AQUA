import OceanScene from './components/OceanScene'

function App() {
  console.log('App rendered')
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="fixed inset-0">
        <OceanScene />
      </div>
    </main>
  )
}

export default App