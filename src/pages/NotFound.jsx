import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section>
      <div className="container narrow not-found">
        <div className="eyebrow">404</div>
        <h1>Không tìm thấy trang</h1>
        <p>Trang bạn đang tìm không tồn tại hoặc đã được di chuyển.</p>
        <Link className="btn" to="/">Về trang chủ</Link>
      </div>
    </section>
  )
}
