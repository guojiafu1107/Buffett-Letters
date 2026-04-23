import { Routes, Route, NavLink } from 'react-router-dom'
import { BookOpen, Lightbulb, FileText, BarChart3, Home } from 'lucide-react'
import HomePage from './pages/HomePage'
import LettersPage from './pages/LettersPage'
import ConceptsPage from './pages/ConceptsPage'
import EntriesPage from './pages/EntriesPage'
import AnalysisPage from './pages/AnalysisPage'

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="container nav-content">
          <NavLink to="/" className="logo">
            <BookOpen size={24} />
            巴菲特致股东信知识库
          </NavLink>
          <div className="nav-links">
            <NavLink to="/" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} end>
              <Home size={18} style={{marginRight: 6}} />
              首页
            </NavLink>
            <NavLink to="/letters" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
              <FileText size={18} style={{marginRight: 6}} />
              股东信
            </NavLink>
            <NavLink to="/concepts" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
              <Lightbulb size={18} style={{marginRight: 6}} />
              核心概念
            </NavLink>
            <NavLink to="/entries" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
              <BookOpen size={18} style={{marginRight: 6}} />
              词条
            </NavLink>
            <NavLink to="/analysis" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
              <BarChart3 size={18} style={{marginRight: 6}} />
              深度分析
            </NavLink>
          </div>
        </div>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/letters" element={<LettersPage />} />
          <Route path="/concepts" element={<ConceptsPage />} />
          <Route path="/entries" element={<EntriesPage />} />
          <Route path="/analysis" element={<AnalysisPage />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="container footer-content">
          <p>巴菲特致股东信知识库 | The Buffett Letters Compendium</p>
          <p style={{marginTop: 8, fontSize: '0.85rem', opacity: 0.7}}>
            基于1956-2025年巴菲特致股东信原文构建 | 仅供学习研究使用
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
