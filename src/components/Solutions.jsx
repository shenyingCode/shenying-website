import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { SectionHead } from './Section.jsx'
import { solutions } from '../data/solutions.js'

export default function Solutions() {
  return (
    <section id="solutions">
      <div className="container">
        <SectionHead eyebrow="Ứng dụng" title="Giải pháp theo từng hệ thống">
          Các nhóm ứng dụng được tổng hợp từ tài liệu sản phẩm SHENYING cung cấp.
        </SectionHead>
        <div className="solutions-grid">
          {solutions.map((s) => {
            const body = (
              <>
                <div className="solution-icon"><Icon name={s.icon} size={24} /></div>
                <h3>{s.title}</h3>
                <p>{s.short}</p>
                {s.slug && (
                  <strong className="solution-more">Khám phá giải pháp <Icon name="arrow" size={14} /></strong>
                )}
              </>
            )
            return s.slug ? (
              <Link key={s.title} className="solution link" to={`/giai-phap/${s.slug}`}>{body}</Link>
            ) : (
              <div key={s.title} className="solution">{body}</div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
