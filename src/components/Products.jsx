import { useState } from 'react'
import ProductModal from './ProductModal.jsx'
import { SectionHead } from './Section.jsx'
import { products, productFilters } from '../data/products.js'

export default function Products() {
  const [filter, setFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const visible = products.filter((p) => filter === 'all' || p.categories.includes(filter))

  return (
    <section className="products" id="products">
      <div className="container">
        <SectionHead eyebrow="Danh mục sản phẩm" title="Hóa chất xử lý nước SHENYING">
          Khám phá các sản phẩm tiêu biểu trong bộ tài liệu giới thiệu. Nhấn vào hình sản phẩm để xem mô tả và ứng dụng tham khảo.
        </SectionHead>

        <div className="filters" role="group" aria-label="Lọc sản phẩm">
          {productFilters.map((f) => (
            <button
              key={f.id}
              className={`filter${filter === f.id ? ' active' : ''}`}
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {visible.map((p) => (
            <button
              type="button"
              className="product-card"
              key={p.id}
              onClick={() => setSelected(p)}
              aria-label={`Xem thông tin ${p.name}`}
            >
              <img src={p.image} alt={p.imageAlt} loading="lazy" />
            </button>
          ))}
        </div>
      </div>
      {selected && <ProductModal product={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
