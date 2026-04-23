import { BarChart3, Quote, Link2 } from 'lucide-react'
import { deepAnalysis } from '../data/analysis'

function AnalysisPage() {
  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <h1>10个深度分析</h1>
          <p>核心概念之间的相互关系与系统思考</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="analysis-grid">
            {deepAnalysis.map((analysis, idx) => (
              <div key={analysis.id} className="analysis-card" style={{marginBottom: 32}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16}}>
                  <span style={{
                    background: 'var(--primary)',
                    color: 'white',
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '0.9rem'
                  }}>
                    {analysis.id}
                  </span>
                  <h3 style={{margin: 0, color: 'var(--primary)'}}>{analysis.title}</h3>
                </div>
                
                <div style={{
                  background: '#f8fafc',
                  padding: 16,
                  borderRadius: 8,
                  marginBottom: 20,
                  borderLeft: '4px solid var(--primary)'
                }}>
                  <p style={{margin: 0, color: 'var(--text)', fontWeight: 500}}>
                    {analysis.summary}
                  </p>
                </div>

                <div className="analysis-content" style={{
                  whiteSpace: 'pre-line',
                  lineHeight: 1.8,
                  color: 'var(--text)'
                }}>
                  {analysis.content.trim()}
                </div>

                {analysis.keyQuote && (
                  <div style={{
                    background: '#fef3c7',
                    padding: 16,
                    borderRadius: 8,
                    marginTop: 24,
                    display: 'flex',
                    gap: 12
                  }}>
                    <Quote size={20} style={{color: '#92400e', flexShrink: 0}} />
                    <p style={{margin: 0, color: '#92400e', fontStyle: 'italic'}}>
                      "{analysis.keyQuote}"
                    </p>
                  </div>
                )}

                <div style={{marginTop: 20}}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: 12,
                    color: 'var(--text-muted)',
                    fontSize: '0.85rem'
                  }}>
                    <Link2 size={16} />
                    相关概念：
                  </div>
                  <div className="relation-list">
                    {analysis.relations.map((rel, idx) => (
                      <span key={idx} className="relation-tag">{rel}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default AnalysisPage
