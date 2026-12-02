import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import Icon from './Icon.jsx'
import { company } from '../data/company.js'

const links = [
  { to: '/', label: 'Trang chủ' },
  { to: '/#about', label: 'Về chúng tôi' },
  { to: '/#products', label: 'Sản phẩm' },
  { to: '/#solutions', label: 'Giải pháp' },
  { to: '/#video', label: 'Video' },
  { to: '/#contact', label: 'Liên hệ' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => setOpen(false), [pathname, hash])

  return (
    <>
      <div className="topline">
        <div className="container topline-inner">
          <span>CÔNG TY TNHH CÔNG NGHỆ BẢO VỆ MÔI TRƯỜNG SHENYING VIỆT NAM</span>
          <span>
            <a href={`tel:${company.phone}`}>{company.phone}</a>
            <i aria-hidden="true">|</i>
            {company.addressShort}
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="container nav">
          <Link className="brand" to="/" aria-label={company.name}>
            <img src="/assets/shenying-logo.png" alt="SHENYING Việt Nam" width="250" height="75" />
          </Link>
          <nav className={`navlinks${open ? ' open' : ''}`} aria-label="Điều hướng chính">
            {links.map((l) => (
              <Link key={l.to} to={l.to}>{l.label}</Link>
            ))}
          </nav>
          <Link className="btn btn-sm nav-cta" to="/#contact">
            Nhận tư vấn <Icon name="arrow" size={16} />
          </Link>
          <button
            className="menu-btn"
            aria-label={open ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} size={26} />
          </button>
        </div>
      </header>
    </>
  )
}
