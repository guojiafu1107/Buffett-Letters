import { useState } from 'react'
import { FileText, Download, ExternalLink } from 'lucide-react'
import { englishLetters, chineseLetters, letterPeriods } from '../data/letters'

function LettersPage() {
  const [activeTab, setActiveTab] = useState('all')
  const [showLang, setShowLang] = useState('both') // 'both', 'en', 'zh'

  const filterByPeriod = (letters, periodId) => {
    const period = letterPeriods.find(p => p.id === periodId)
    if (!period) return letters
    const [start, end] = period.years.split('-').map(Number)
    return letters.filter(l => l.year >= start && l.year <= end)
  }

  const getFilteredLetters = () => {
    let en = englishLetters
    let zh = chineseLetters
    
    if (activeTab !== 'all') {
      en = filterByPeriod(en, activeTab)
      zh = filterByPeriod(zh, activeTab)
    }
    
    // 合并两个列表
    const allYears = new Set([...en.map(l => l.year), ...zh.map(l => l.year)])
    return Array.from(allYears).sort((a, b) => b - a).map(year => ({
      year,
      en: en.filter(l => l.year === year),
      zh: zh.filter(l => l.year === year),
    }))
  }

  const filteredLetters = getFilteredLetters()

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <h1>致股东信原文</h1>
          <p>收录1956-2025年共{englishLetters.length}封英文原文，{chineseLetters.length}封中文译文</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Period Tabs */}
          <div className="letters-tabs">
            <button 
              className={`tab-btn ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              全部时期
            </button>
            {letterPeriods.map(period => (
              <button 
                key={period.id}
                className={`tab-btn ${activeTab === period.id ? 'active' : ''}`}
                onClick={() => setActiveTab(period.id)}
              >
                {period.name} ({period.years})
              </button>
            ))}
          </div>

          {/* Language Filter */}
          <div className="letters-tabs" style={{marginBottom: 32}}>
            <span style={{marginRight: 12, color: 'var(--text-muted)', fontSize: '0.9rem'}}>显示语言：</span>
            <button 
              className={`tab-btn ${showLang === 'both' ? 'active' : ''}`}
              onClick={() => setShowLang('both')}
            >
              全部
            </button>
            <button 
              className={`tab-btn ${showLang === 'en' ? 'active' : ''}`}
              onClick={() => setShowLang('en')}
            >
              仅英文
            </button>
            <button 
              className={`tab-btn ${showLang === 'zh' ? 'active' : ''}`}
              onClick={() => setShowLang('zh')}
            >
              仅中文
            </button>
          </div>

          {/* Letters List */}
          <div className="letters-list">
            {filteredLetters.map(({year, en, zh}) => (
              <div key={year} className="letter-item">
                <div className="letter-info">
                  <h4>{year}年</h4>
                  <span>{en.length > 0 ? `${en.length}封英文` : ''} {zh.length > 0 ? `${zh.length}封中文` : ''}</span>
                </div>
                <div className="letter-lang">
                  {(showLang === 'both' || showLang === 'en') && en.map((letter, idx) => (
                    <a 
                      key={`en-${idx}`}
                      href={`./英文原文/${letter.file}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="lang-badge en"
                      title={letter.title}
                    >
                      <FileText size={12} style={{marginRight: 4}} />
                      英文{en.length > 1 ? `(${idx + 1})` : ''}
                    </a>
                  ))}
                  {(showLang === 'both' || showLang === 'zh') && zh.map((letter, idx) => (
                    <a 
                      key={`zh-${idx}`}
                      href={`./中文译文/${letter.file}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="lang-badge zh"
                      title={letter.title}
                    >
                      <FileText size={12} style={{marginRight: 4}} />
                      中文{zh.length > 1 ? `(${idx + 1})` : ''}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default LettersPage
