import { useState } from 'react'
import Icon from './Icon.jsx'
import { SectionHead } from './Section.jsx'
import { company } from '../data/company.js'

const interests = [
  'Polymer xử lý nước thải / ép bùn',
  'Hóa chất tháp giải nhiệt',
  'Hóa chất RO / NF / UF',
  'Hóa chất lò hơi',
  'Khác',
]

export default function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setStatus('sending')
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'form-name': 'contact', ...data }).toString(),
      })
      if (!res.ok) throw new Error(String(res.status))
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="container">
        <SectionHead eyebrow="Liên hệ" title="Cùng tìm giải pháp phù hợp cho hệ thống của bạn">
          Gửi thông tin nhu cầu để SHENYING tiếp nhận và trao đổi thêm về sản phẩm, ứng dụng và hỗ trợ kỹ thuật.
        </SectionHead>
        <div className="contact-grid">
          <div className="contact-panel">
            <h2>SHENYING VIỆT NAM</h2>
            <p>{company.legalName}</p>
            <ContactItem icon="pin" label="Địa chỉ">{company.address}</ContactItem>
            <ContactItem icon="phone" label="Điện thoại"><a href={`tel:${company.phone}`}>{company.phone}</a></ContactItem>
            <ContactItem icon="mail" label="Email"><a href={`mailto:${company.email}`}>{company.email}</a></ContactItem>
            <ContactItem icon="globe" label="Website">{company.website}</ContactItem>
          </div>

          <form className="contact-form" name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={onSubmit}>
            <h3>Gửi yêu cầu tư vấn</h3>
            <input type="hidden" name="form-name" value="contact" />
            <p className="hp"><label>Đừng điền vào ô này <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
            <div className="form-row">
              <Field label="Họ và tên *" id="name"><input id="name" name="name" required autoComplete="name" placeholder="Tên của bạn" /></Field>
              <Field label="Công ty" id="company"><input id="company" name="company" autoComplete="organization" placeholder="Tên công ty" /></Field>
            </div>
            <div className="form-row">
              <Field label="Số điện thoại *" id="phone"><input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="Số điện thoại liên hệ" /></Field>
              <Field label="Email" id="email"><input id="email" name="email" type="email" autoComplete="email" placeholder="Email của bạn" /></Field>
            </div>
            <Field label="Sản phẩm / nhu cầu quan tâm" id="interest">
              <select id="interest" name="interest" defaultValue="">
                <option value="" disabled>Chọn nhu cầu</option>
                {interests.map((i) => <option key={i} value={i}>{i}</option>)}
              </select>
            </Field>
            <Field label="Thông tin thêm" id="message">
              <textarea id="message" name="message" placeholder="Mô tả hệ thống hoặc nhu cầu của bạn..." />
            </Field>
            <button className="btn btn-block" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Đang gửi…' : <>Gửi yêu cầu <Icon name="arrow" size={16} /></>}
            </button>
            <p className={`form-status ${status}`} role="status">
              {status === 'sent' && 'Cảm ơn bạn! SHENYING đã nhận được yêu cầu và sẽ liên hệ sớm.'}
              {status === 'error' && `Chưa gửi được. Vui lòng thử lại hoặc gọi ${company.phone} / email ${company.email}.`}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

function Field({ label, id, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
    </div>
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
