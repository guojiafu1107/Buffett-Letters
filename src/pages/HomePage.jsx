import { BookOpen, Lightbulb, FileText, BarChart3, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { englishLetters, chineseLetters } from '../data/letters'

function HomePage() {
  const enCount = englishLetters.length
  const zhCount = chineseLetters.length

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>巴菲特致股东信知识库</h1>
          <p className="hero-subtitle">
            基于1956-2025年巴菲特致股东信原文构建的结构化知识库，
            系统梳理价值投资的核心理念、方法与实践智慧
          </p>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">{enCount}</span>
              <span className="stat-label">封英文原文</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{zhCount}</span>
              <span className="stat-label">封中文译文</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">60</span>
              <span className="stat-label">个核心概念</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">120</span>
              <span className="stat-label">个专业词条</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">
            <BookOpen size={28} />
            知识库内容
          </h2>
          <p className="section-subtitle">四大模块，系统构建价值投资知识体系</p>
          
          <div className="cards-grid">
            <Link to="/letters" className="card">
              <div className="card-icon">
                <FileText size={24} />
              </div>
              <h3 className="card-title">致股东信原文</h3>
              <p className="card-desc">
                收录1956-2025年共{enCount}封英文原文信件，涵盖合伙基金时期和伯克希尔时期，
                包括{zhCount}封中文翻译，可按年代浏览查阅。
              </p>
              <div className="card-meta">浏览信件 →</div>
            </Link>

            <Link to="/concepts" className="card">
              <div className="card-icon">
                <Lightbulb size={24} />
              </div>
              <h3 className="card-title">60个核心概念</h3>
              <p className="card-desc">
                从投资基础、企业分析、投资心理、伯克希尔特色四个维度，
                提炼巴菲特投资哲学的60个核心概念，每个概念配有详细解读。
              </p>
              <div className="card-meta">查看概念 →</div>
            </Link>

            <Link to="/entries" className="card">
              <div className="card-icon">
                <BookOpen size={24} />
              </div>
              <h3 className="card-title">120个专业词条</h3>
              <p className="card-desc">
                涵盖投资基础术语、企业分析指标、行为金融学、伯克希尔专属概念
                等四大类别的120个专业词条，构建完整的价值投资词汇体系。
              </p>
              <div className="card-meta">浏览词条 →</div>
            </Link>

            <Link to="/analysis" className="card">
              <div className="card-icon">
                <BarChart3 size={24} />
              </div>
              <h3 className="card-title">10个深度分析</h3>
              <p className="card-desc">
                深入剖析核心概念之间的相互关系，如安全边际与能力圈、
                护城河与复利、情绪控制与市场先生等10个深度主题分析。
              </p>
              <div className="card-meta">阅读分析 →</div>
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section" style={{background: 'white'}}>
        <div className="container">
          <h2 className="section-title">
            <BookOpen size={28} />
            关于巴菲特致股东信
          </h2>
          <p className="section-subtitle">70年投资智慧的结晶</p>
          
          <div className="analysis-grid">
            <div className="analysis-card">
              <h3>合伙基金时期（1956-1969）</h3>
              <div className="analysis-content">
                <p>
                  1956年，26岁的巴菲特创立巴菲特合伙基金，管理资金10.5万美元。
                  在接下来的13年里，基金年化回报率达到29.5%，远超同期道琼斯指数7.4%的回报。
                </p>
                <p>
                  这一时期的信件展现了格雷厄姆式价值投资的特点：寻找烟蒂股、套利机会、
                  清算价值。同时，巴菲特也开始思考优质企业的价值。
                </p>
              </div>
            </div>

            <div className="analysis-card">
              <h3>早期伯克希尔（1970-1989）</h3>
              <div className="analysis-content">
                <p>
                  1969年关闭合伙基金后，巴菲特将精力转向伯克希尔·哈撒韦。
                  这一时期，他在芒格的影响下，投资风格从"烟蒂股"转向"伟大企业"。
                </p>
                <p>
                  华盛顿邮报、可口可乐等经典投资都发生在这一时期。
                  巴菲特开始强调护城河、管理层品质和长期持有的价值。
                </p>
              </div>
            </div>

            <div className="analysis-card">
              <h3>黄金发展期（1990-2009）</h3>
              <div className="analysis-content">
                <p>
                  这一时期伯克希尔成长为多元化控股巨头，保险浮存金成为重要资金来源。
                  巴菲特完成了多项重大收购，包括盖可保险、通用再保险等。
                </p>
                <p>
                   dot-com泡沫期间，巴菲特坚持不投科技股，遭受嘲笑但避免了随后的崩盘。
                  2008年金融危机中，他果断出手投资高盛、通用电气。
                </p>
              </div>
            </div>

            <div className="analysis-card">
              <h3>现代投资期（2010-至今）</h3>
              <div className="analysis-content">
                <p>
                  这一时期巴菲特开始进行科技投资，如苹果成为伯克希尔最大持仓。
                  同时，由于规模过大，寻找超额回报变得更加困难。
                </p>
                <p>
                  巴菲特开始更多关注接班人的培养和伯克希尔文化的传承。
                  股东信的内容也更加侧重企业管理和资本配置的教诲。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
