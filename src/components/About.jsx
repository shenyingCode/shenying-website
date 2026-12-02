import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { SectionHead } from './Section.jsx'
import { company, clients, industries } from '../data/company.js'

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <SectionHead eyebrow="Về chúng tôi" title={company.legalName}>
          Đơn vị cung cấp dịch vụ tích hợp hệ thống xử lý nước và các giải pháp hóa chất, thiết bị cho khách hàng công nghiệp.
        </SectionHead>

        <div className="about-grid">
          <div className="about-visual">
            <img src="/assets/gemd520vsun.jpg" alt="Giải pháp hóa chất xử lý nước SHENYING" loading="lazy" width="360" height="509" />
          </div>
          <div className="about-copy">
            <div className="eyebrow">Giải pháp xử lý nước toàn diện</div>
            <h2>Đồng hành cùng doanh nghiệp tối ưu vận hành</h2>
            <p>
              Shenying Việt Nam chuyên cung cấp dịch vụ tích hợp hệ thống xử lý nước. Phạm vi kinh doanh bao gồm xử lý nước cấp,
              xử lý nước thải sinh hoạt, xử lý nước thải công nghiệp, tái sử dụng nước sau xử lý, xử lý chuyên sâu bằng công nghệ
              thẩm thấu ngược RO, xử lý nước làm mát tuần hoàn công nghiệp, xử lý nước lạnh cho hệ thống điều hòa trung tâm và
              xử lý nước lò hơi.
            </p>
            <p>
              Công ty cung cấp đầy đủ các loại hóa chất xử lý nước, bao gồm hóa chất phân tách rắn – lỏng trong xử lý nước thải,
              thiết bị châm hóa chất tự động và thiết bị màng lọc. Shenying cung cấp giải pháp hỗ trợ khách hàng tối ưu hóa quy
              trình phân tách rắn – lỏng, nâng cao hiệu quả tách nước bùn và giảm chi phí xử lý.
            </p>
            <ul className="check-list">
              {[
                'Tích hợp hệ thống xử lý nước cấp và nước thải.',
                'Hóa chất xử lý nước, thiết bị châm hóa chất tự động và thiết bị màng lọc.',
                'Giải pháp tối ưu phân tách rắn – lỏng và tách nước bùn.',
              ].map((t) => (
                <li key={t}><span className="check"><Icon name="check" size={14} /></span><span>{t}</span></li>
              ))}
            </ul>
            <Link className="btn" to="/#contact">Kết nối với chúng tôi <Icon name="arrow" size={16} /></Link>
          </div>
        </div>

        <div className="about-details">
          <article className="card pad">
            <div className="eyebrow">Năng lực sản phẩm</div>
            <h3>Giải pháp keo tụ và phân tách rắn – lỏng</h3>
            <p>
              Việc ứng dụng chất keo tụ trong quá trình tách bùn nước thải đã có lịch sử nhiều năm. Các sản phẩm chất keo tụ của
              Shenying có nhiều dòng với trọng lượng phân tử từ thấp đến cao, mức độ ion hóa từ thấp đến cao, đáp ứng các nhu cầu
              khác nhau trong quá trình phân tách rắn – lỏng và sản xuất của các ngành công nghiệp.
            </p>
          </article>
          <article className="card pad">
            <div className="eyebrow">Lĩnh vực ứng dụng</div>
            <h3>Đồng hành cùng nhiều ngành công nghiệp</h3>
            <p>
              Sản phẩm của công ty được ứng dụng trong xử lý nước thải đô thị, sản xuất giấy, điện tử, khai khoáng, gia công kim
              loại, ô tô và thực phẩm.
            </p>
            <div className="tags">
              {industries.map((i) => <span className="tag" key={i}>{i}</span>)}
            </div>
          </article>
        </div>

        <div className="clients">
          <div className="eyebrow">Khách hàng &amp; dự án tiêu biểu</div>
          <h3>Kinh nghiệm ứng dụng đa ngành</h3>
          <p>Theo thông tin giới thiệu do công ty cung cấp, các khách hàng và dự án tiêu biểu bao gồm:</p>
          <div className="tags">
            {clients.map((c) => <span className="tag" key={c}>{c}</span>)}
          </div>
        </div>
      </div>
    </section>
  )
}
