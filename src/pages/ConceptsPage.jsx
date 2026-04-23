import { Lightbulb, ChevronRight } from 'lucide-react'
import { coreConcepts } from '../data/concepts'

function ConceptsPage() {
  const categories = Object.values(coreConcepts)

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <h1>60个核心概念</h1>
          <p>从股东信原文提炼的价值投资核心理念，分为四大类别</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {categories.map((category, idx) => (
            <div key={idx} className="concept-category">
              <h2 className="category-title">{category.title}</h2>
              <p style={{color: 'var(--text-muted)', marginBottom: 20}}>{category.description}</p>
              
              <div className="concepts-grid">
                {category.concepts.map(concept => (
                  <div key={concept.id} className="concept-card">
                    <div style={{display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8}}>
                      <span style={{
                        background: 'var(--primary)', 
                        color: 'white', 
                        padding: '2px 8px', 
                        borderRadius: 12,
                        fontSize: '0.75rem',
                        fontWeight: 600
                      }}>
                        {concept.id}
                      </span>
                      <h4>{concept.name}</h4>
                    </div>
                    <p>{concept.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default ConceptsPage
