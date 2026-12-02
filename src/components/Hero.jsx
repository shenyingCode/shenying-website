import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">Cleaner water · Better future</div>
          <h1>
            Giải pháp toàn diện<br />
            <span>cho xử lý nước</span>
          </h1>
          <p>
            SHENYING cung cấp các dòng hóa chất và giải pháp ứng dụng trong xử lý nước, xử lý nước thải, ép bùn,
            hệ thống tuần hoàn, RO và lò hơi cho khách hàng công nghiệp.
          </p>
          <div className="hero-actions">
            <Link className="btn" to="/#products">Khám phá sản phẩm <Icon name="arrow" size={16} /></Link>
            <Link className="btn btn-outline" to="/#about">Tìm hiểu SHENYING</Link>
          </div>
          <ul className="hero-note">
            {['Hóa chất xử lý nước', 'Tư vấn kỹ thuật', 'Giải pháp công nghiệp'].map((t) => (
              <li key={t}><Icon name="check" size={16} /> {t}</li>
            ))}
          </ul>
        </div>
        <div className="hero-art">
          <div className="orb" />
          <img src="/assets/si125.png" alt="Hóa chất chống cáu cặn SINE-SI125" width="420" height="630" fetchPriority="high" />
          <div className="float-card">
            <strong>Water Treatment</strong>
            Giải pháp cho hệ thống công nghiệp
          </div>
        </div>
      </div>
    </section>
  )
}
