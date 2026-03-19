import { useState } from 'react'
import Hero from './components/Hero'
import Timeline from './components/Timeline'
import Museum from './components/Museum'
import Gallery from './components/Gallery'
import ExpeditionMap from './components/ExpeditionMap'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('hero')

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setActiveSection(sectionId)
    }
  }

  return (
    <div className="app">
      {/* Sidebar Navigation */}
      <nav className="sidebar">
        <div className="sidebar-header">
          <h1 className="font-playfair text-xl font-semibold text-dark-slate mb-1">
            桑志华档案
          </h1>
          <p className="font-sans text-sm text-gray-600">
            Émile Licent Archive
          </p>
        </div>

        <ul className="nav-menu">
          <li>
            <button
              onClick={() => scrollToSection('hero')}
              className={`nav-btn ${activeSection === 'hero' ? 'active' : ''}`}
            >
              <svg className="nav-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2V7" />
              </svg>
              <span>首页展示</span>
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection('timeline')}
              className={`nav-btn ${activeSection === 'timeline' ? 'active' : ''}`}
            >
              <svg className="nav-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>时间线</span>
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection('gallery')}
              className={`nav-btn ${activeSection === 'gallery' ? 'active' : ''}`}
            >
              <svg className="nav-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span>影像档案</span>
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection('expedition-map')}
              className={`nav-btn ${activeSection === 'expedition-map' ? 'active' : ''}`}
            >
              <svg className="nav-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
              </svg>
              <span>科考地图</span>
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection('museum')}
              className={`nav-btn ${activeSection === 'museum' ? 'active' : ''}`}
            >
              <svg className="nav-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h3M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <span>北疆博物院</span>
            </button>
          </li>
        </ul>

        <div className="sidebar-footer">
          <p className="font-sans text-xs text-gray-500">
            © 2024 Émile Licent Archive
          </p>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="main-content">
        <Hero />
        <Timeline />
        <Gallery />
        <ExpeditionMap />
        <Museum />

        <footer className="py-8 px-6 text-center border-t border-gray-200">
          <p className="font-sans text-sm text-gray-600">
            致敬桑志华 • 致敬科学探索精神
          </p>
        </footer>
      </main>
    </div>
  )
}

export default App
