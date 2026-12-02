import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'

export default function ProductModal({ product, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    const prevFocus = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
      prevFocus?.focus?.()
    }
  }, [onClose])

  return (
    <div className="modal" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <button ref={closeRef} className="modal-close" onClick={onClose} aria-label="Đóng">
          <Icon name="close" size={18} />
        </button>
        <div className="modal-head">
          <span className="product-tag">{product.tag}</span>
          <h3 id="modalTitle">{product.name}</h3>
        </div>
        <a href={product.image} target="_blank" rel="noreferrer" title="Mở ảnh đầy đủ">
          <img className="modal-poster" src={product.image} alt={product.imageAlt} />
        </a>
        <p>{product.desc}</p>
        <ul>
          {product.facts.map((f) => <li key={f}>{f}</li>)}
        </ul>
        <p className="modal-note">
          <strong>Lưu ý:</strong> Liều lượng và hiệu quả thực tế phụ thuộc chất lượng nước, đặc tính bùn và điều kiện vận hành.
          Nên thử nghiệm và trao đổi với bộ phận kỹ thuật trước khi áp dụng.
        </p>
        <Link className="btn" to="/#contact" onClick={onClose}>
          Yêu cầu tư vấn <Icon name="arrow" size={16} />
        </Link>
      </div>
    </div>
  )
}
