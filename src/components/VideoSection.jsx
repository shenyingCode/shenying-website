import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'

export default function VideoSection() {
  return (
    <section className="video-section" id="video">
      <div className="container video-grid">
        <div>
          <div className="eyebrow">Video doanh nghiệp</div>
          <h2>Khám phá SHENYING Việt Nam</h2>
          <p>
            Xem video giới thiệu doanh nghiệp để tìm hiểu thêm về SHENYING và định hướng giải pháp trong lĩnh vực xử lý nước,
            bảo vệ môi trường.
          </p>
          <Link className="btn btn-light" to="/#contact">Liên hệ tư vấn <Icon name="arrow" size={16} /></Link>
        </div>
        <div className="video-wrap">
          <video controls preload="none" playsInline>
            <source src="/assets/gioi-thieu-shenying.mp4" type="video/mp4" />
            Trình duyệt của bạn không hỗ trợ video.
          </video>
        </div>
      </div>
    </section>
  )
}
