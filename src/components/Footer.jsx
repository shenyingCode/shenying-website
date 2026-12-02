import { Link } from 'react-router-dom'
import { company } from '../data/company.js'
import { solutions } from '../data/solutions.js'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <img className="footer-logo" src="/assets/shenying-logo.png" alt="SHENYING Việt Nam" width="220" height="66" />
          <p className="footer-legal">{company.legalName}</p>
          <p>{company.address}</p>
        </div>
        <div>
          <h4>Giải pháp</h4>
          <ul>
            {solutions.filter((s) => s.slug).map((s) => (
              <li key={s.slug}><Link to={`/giai-phap/${s.slug}`}>{s.title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Liên hệ</h4>
          <ul>
            <li><a href={`tel:${company.phone}`}>{company.phone}</a></li>
            <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
            <li>{company.website}</li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} SHENYING VIỆT NAM. Nội dung giới thiệu sản phẩm mang tính tham khảo.</span>
      </div>
    </footer>
  )
}
