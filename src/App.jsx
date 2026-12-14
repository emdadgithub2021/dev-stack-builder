import { useEffect, useState } from 'react'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import technologiesData from './data/technologies.json'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TechnologySection from './components/TechnologySection'
import { ProjectSection, AboutSection, Footer } from './components/InfoSections'

export default function App() {
  const [technologies, setTechnologies] = useState([])
  const [selected, setSelected] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true
    const loadTechnologies = async () => {
      try {
        // Fetch the local JSON file so the UI has a real loading lifecycle.
        const response = await fetch(`${import.meta.env.BASE_URL}data/technologies.json`)
        if (!response.ok) throw new Error('Could not load technology data')
        const data = await response.json()
        if (isMounted) setTechnologies(data)
      } catch (error) {
        // Vite also bundles imported JSON; use it as a graceful fallback.
        if (isMounted) {
          setTechnologies(technologiesData)
          toast.error('Live data request failed. Loaded the bundled technology list instead.')
        }
      } finally {
        if (isMounted) setLoading(false)
      }
    }
    loadTechnologies()
    return () => { isMounted = false }
  }, [])

  const addTechnology = (technology) => {
    if (selected.some((item) => item.id === technology.id)) {
      toast.warning(`${technology.name} is already in your stack.`)
      return
    }
    setSelected((previous) => [...previous, technology])
    toast.success(`${technology.name} added to your stack.`)
  }

  const removeTechnology = (technology) => {
    setSelected((previous) => previous.filter((item) => item.id !== technology.id))
    toast.info(`${technology.name} removed from your stack.`)
  }

  const clearStack = () => {
    if (!selected.length) return
    const count = selected.length
    setSelected([])
    toast.success(`${count} ${count === 1 ? 'technology' : 'technologies'} removed from your stack.`)
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero technologyCount={technologies.length || 15} />
        {loading ? (
          <section className="loading-section"><span className="loader" /><strong>Loading your technology toolbox...</strong><p>Getting the tools ready for you.</p></section>
        ) : (
          <TechnologySection technologies={technologies} selected={selected} onAdd={addTechnology} onRemove={removeTechnology} onClear={clearStack} />
        )}
        <ProjectSection />
        <AboutSection />
      </main>
      <Footer />
      <ToastContainer position="bottom-right" autoClose={2600} theme="dark" newestOnTop closeOnClick pauseOnFocusLoss draggable />
    </>
  )
}