export default function App() {
  const appTitle = import.meta.env.VITE_APP_TITLE || 'React App'

  return (
    <main className="app">
      <h1>{appTitle}</h1>
      <p>Your React app is ready. Edit <code>src/App.jsx</code> to get started.</p>
    </main>
  )
}
