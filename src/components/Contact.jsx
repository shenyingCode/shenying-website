import Icon from './Icon.jsx'
import { SectionHead } from './Section.jsx'
import { company } from '../data/company.js'

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <SectionHead eyebrow="Liên hệ" title="Cùng tìm giải pháp phù hợp cho hệ thống của bạn">
          Liên hệ SHENYING để trao đổi về sản phẩm, ứng dụng và hỗ trợ kỹ thuật theo điều kiện vận hành của bạn.
        </SectionHead>
        <div className="contact-panel">
          <div className="contact-head">
            <h2>SHENYING VIỆT NAM</h2>
            <p>{company.legalName}</p>
          </div>
          <div className="contact-items">
            <ContactItem icon="pin" label="Địa chỉ">{company.address}</ContactItem>
            <ContactItem icon="phone" label="Điện thoại"><a href={`tel:${company.phone}`}>{company.phone}</a></ContactItem>
            <ContactItem icon="mail" label="Email"><a href={`mailto:${company.email}`}>{company.email}</a></ContactItem>
            <ContactItem icon="globe" label="Website">{company.website}</ContactItem>
          </div>
          <a className="btn btn-light" href={`tel:${company.phone}`}><Icon name="phone" size={16} /> Gọi ngay {company.phone}</a>
        </div>
      </div>
    </section>
  )
}

function ContactItem({ icon, label, children }) {
  return (
    <div className="contact-item">
      <span className="contact-icon"><Icon name={icon} size={18} /></span>
      <div>
        <small>{label.toUpperCase()}</small>
        <strong>{children}</strong>
      </div>
    </div>
  )
}
