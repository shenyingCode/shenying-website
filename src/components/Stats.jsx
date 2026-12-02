const stats = [
  ['7 dòng', 'Sản phẩm tiêu biểu'],
  ['Đa ứng dụng', 'Nhiều hệ thống xử lý nước'],
  ['Hỗ trợ kỹ thuật', 'Tư vấn theo điều kiện vận hành'],
  ['SHENYING', 'Đồng hành cùng phát triển bền vững'],
]

export default function Stats() {
  return (
    <div className="stats">
      <div className="container stats-grid">
        {stats.map(([a, b]) => (
          <div className="stat" key={a}>
            <strong>{a}</strong>
            <span>{b}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
