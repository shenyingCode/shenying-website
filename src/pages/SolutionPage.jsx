import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import Icon from '../components/Icon.jsx'
import { SectionHead } from '../components/Section.jsx'
import { getSolution } from '../data/solutions.js'
import { getProduct } from '../data/products.js'
import NotFound from './NotFound.jsx'
import { company } from '../data/company.js'

export default function SolutionPage() {
  const { slug } = useParams()
  const s = getSolution(slug)

  useEffect(() => {
    if (s) document.title = `${s.pageTitle} | SHENYING Việt Nam`
  }, [s])

  if (!s) return <NotFound />
  const related = s.related.map(getProduct).filter(Boolean)

  return (
    <>
      <section className="hero hero-sm">
        <div className="container hero-grid">
          <div className="hero-copy">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Trang chủ</Link> / <Link to="/#solutions">Giải pháp</Link> / <span>{s.title}</span>
            </nav>
            <div className="eyebrow">{s.eyebrow}</div>
            <h1>{s.pageTitle}<br /><span>SHENYING Việt Nam</span></h1>
            <p>{s.lead}</p>
            <div className="hero-actions">
              <Link className="btn" to="/#contact">Yêu cầu tư vấn <Icon name="arrow" size={16} /></Link>
              <Link className="btn btn-outline" to="/#products">Xem sản phẩm</Link>
            </div>
          </div>
          <div className="hero-art">
            <div className="orb" />
            <img src={s.heroImage} alt={s.heroAlt} />
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <SectionHead eyebrow="Giới thiệu giải pháp" title="Tiếp cận theo điều kiện vận hành thực tế">{s.intro}</SectionHead>
          <div className="three">
            {s.steps.map((st, i) => (
              <article className="card tile" key={st.t}>
                <div className="num">{String(i + 1).padStart(2, '0')}</div>
                <h3>{st.t}</h3>
                <p>{st.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="products">
        <div className="container">
          <SectionHead eyebrow="Sản phẩm đề xuất tham khảo" title="Danh mục sản phẩm liên quan">
            Sản phẩm được giới thiệu theo tài liệu SHENYING cung cấp. Việc lựa chọn cuối cùng cần dựa trên phân tích mẫu và điều kiện hệ thống.
          </SectionHead>
          <div className="product-grid related">
            {related.map((p) => (
              <Link className="product-card" key={p.id} to="/#products" aria-label={`Xem ${p.name} trong danh mục`}>
                <img src={p.image} alt={p.imageAlt} loading="lazy" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container narrow">
          <SectionHead eyebrow="Lưu ý kỹ thuật" title="Thông tin tham khảo khi triển khai" />
          <div className="card pad">
            <ul className="notes-list">
              {s.notes.map((n) => <li key={n}><span className="check"><Icon name="check" size={14} /></span>{n}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="callout">
            <div>
              <h2>Cần tư vấn cho hệ thống của nhà máy?</h2>
              <p>Liên hệ SHENYING để trao đổi về mẫu nước, đặc tính bùn và điều kiện vận hành.</p>
            </div>
            <a className="btn btn-light" href={`tel:${company.phone}`}><Icon name="phone" size={16} /> Gọi {company.phone}</a>
          </div>
        </div>
      </section>
    </>
  )
}
