import { BookOpen, Tag } from 'lucide-react'
import { entries } from '../data/entries'

function EntriesPage() {
  const categories = [
    { key: 'basics', title: '投资基础术语', count: entries.basics.length },
    { key: 'business', title: '企业分析指标', count: entries.business.length },
    { key: 'psychology', title: '行为金融学', count: entries.psychology.length },
    { key: 'berkshire', title: '伯克希尔与巴菲特', count: entries.berkshire.length },
  ]

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <h1>120个专业词条</h1>
          <p>价值投资知识体系的完整词汇库，涵盖四大类别</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {categories.map(cat => (
            <div key={cat.key} className="concept-category">
              <h2 className="category-title">
                {cat.title}
                <span style={{
                  marginLeft: 12,
                  fontSize: '0.85rem',
                  color: 'var(--text-muted)',
                  fontWeight: 400
                }}>
                  ({cat.count}个词条)
                </span>
              </h2>
              
              <div className="entries-list">
                {entries[cat.key].map((entry, idx) => (
                  <div key={idx} className="entry-item">
                    <h4>
                      <Tag size={14} style={{marginRight: 8, color: 'var(--primary)'}} />
                      {entry.term}
                    </h4>
                    <p>{entry.definition}</p>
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

export default EntriesPage
