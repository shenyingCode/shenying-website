// `slug` present => has a detail page. Others are summary-only cards.
export const solutions = [
  {
    slug: 'xu-ly-nuoc-thai',
    icon: 'wastewater',
    title: 'Xử lý nước thải',
    short: 'Keo tụ, tạo bông, trợ lắng và phân tách rắn – lỏng.',
    eyebrow: 'WASTEWATER TREATMENT',
    pageTitle: 'Giải pháp xử lý nước thải',
    lead: 'Keo tụ, tạo bông, trợ lắng và phân tách rắn – lỏng trong hệ thống xử lý nước thải sinh hoạt và công nghiệp.',
    heroImage: '/assets/anion-a740.jpg',
    heroAlt: 'Polymer Anion SINE-A740',
    intro:
      'Chất lượng nước thải và đặc tính bùn có thể thay đổi theo nguồn phát sinh và điều kiện vận hành. SHENYING cung cấp các dòng polymer hỗ trợ lựa chọn giải pháp theo từng công đoạn.',
    steps: [
      { t: 'Keo tụ – tạo bông', d: 'Hỗ trợ kết dính các hạt phân tán và hình thành bông cặn để thuận lợi cho quá trình lắng, lọc.' },
      { t: 'Trợ lắng – làm trong', d: 'Hỗ trợ phân tách pha rắn – lỏng và cải thiện chất lượng nước sau xử lý theo điều kiện thực tế.' },
      { t: 'Cô đặc và xử lý bùn', d: 'Hỗ trợ gom giữ chất rắn và nâng cao hiệu quả tách nước bùn.' },
    ],
    related: ['a740', 'k9090'],
    notes: [
      'SINE-A740: liều lượng tham khảo 0,1–2,0 ppm theo chất lượng nước thải; tối ưu bằng Jar Test.',
      'SINE-K9090: tài liệu nêu mức tham khảo 0,5–3,0 kg polymer/tấn bùn khô; cần thử nghiệm theo đặc tính bùn.',
      'Liều lượng, điểm châm và hiệu quả cần được xác nhận bằng thử nghiệm tại hệ thống.',
    ],
  },
  {
    slug: 'ep-bun',
    icon: 'sludge',
    title: 'Ép bùn công nghiệp',
    short: 'Polymer cation hỗ trợ tạo bông và tách nước bùn.',
    eyebrow: 'SLUDGE DEWATERING',
    pageTitle: 'Giải pháp keo tụ và ép bùn',
    lead: 'Tối ưu quá trình tạo bông bùn, phân tách rắn – lỏng và hỗ trợ giảm độ ẩm bánh bùn trong hệ thống xử lý nước thải.',
    heroImage: '/assets/cation-k9090.jpg',
    heroAlt: 'Polymer Cation SINE-K9090',
    intro:
      'Đặc tính bùn đầu vào có thể biến động và ảnh hưởng trực tiếp đến khả năng tách nước cũng như chi phí xử lý. SINE-K9090 được giới thiệu nhằm tạo bông bùn lớn, chắc và hỗ trợ ép tách nước.',
    steps: [
      { t: 'Pha dung dịch polymer', d: 'Tài liệu hướng dẫn pha dung dịch tham khảo 0,1–0,2% và khuấy đều trong 30–60 phút.' },
      { t: 'Châm polymer vào bùn', d: 'Châm dung dịch vào bùn trước thiết bị ép bùn, điều chỉnh theo đặc tính bùn thực tế.' },
      { t: 'Ép và tách nước', d: 'Bông bùn lớn, chắc hỗ trợ quá trình lắng và tách nước; hiệu quả cần kiểm tra trên thiết bị thực tế.' },
    ],
    related: ['k9090', 'a740'],
    notes: [
      'Tài liệu SINE-K9090 nêu liều lượng tham khảo 0,5–3,0 kg polymer/tấn bùn khô, tùy tính chất bùn.',
      'Nên thử nghiệm Jar Test/hiện trường để xác định chủng loại và liều lượng phù hợp.',
      'Độ ẩm bánh bùn và hiệu suất tách nước phụ thuộc đặc tính bùn, thiết bị ép và điều kiện vận hành.',
    ],
  },
  {
    slug: 'thap-giai-nhiet',
    icon: 'cooling',
    title: 'Tháp giải nhiệt',
    short: 'Kiểm soát cáu cặn, ăn mòn và vi sinh trong nước tuần hoàn.',
    eyebrow: 'COOLING WATER TREATMENT',
    pageTitle: 'Giải pháp xử lý nước tháp giải nhiệt',
    lead: 'Kiểm soát cáu cặn, ăn mòn, vi khuẩn, tảo và rong rêu trong hệ thống nước làm mát tuần hoàn công nghiệp.',
    heroImage: '/assets/csi60.jpg',
    heroAlt: 'Hóa chất SINE-CSI60',
    intro:
      'Hệ thống nước làm mát tuần hoàn cần quản lý đồng thời cáu cặn, ăn mòn và phát triển vi sinh. Danh mục SHENYING có các sản phẩm phục vụ các mục tiêu xử lý này.',
    steps: [
      { t: 'Kiểm soát cáu cặn và ăn mòn', d: 'SINE-CSI60 được giới thiệu là chất ức chế cáu cặn và chống ăn mòn tổng hợp.' },
      { t: 'Kiểm soát vi sinh và rong rêu', d: 'SINE-GEMD520VSUN và SINE-905C được giới thiệu cho mục tiêu kiểm soát vi sinh, vi khuẩn và tảo.' },
      { t: 'Theo dõi chất lượng nước', d: 'Đánh giá điều kiện nước tuần hoàn và vận hành để lựa chọn chương trình phù hợp.' },
    ],
    related: ['csi60', 'gemd520vsun', '905c'],
    notes: [
      'SINE-CSI60: pH dung dịch 1% từ 2,0–3,5; tỷ trọng ở 20°C ≥ 1,05 theo tài liệu.',
      'SINE-GEMD520VSUN: pH dung dịch 1% ≥ 8,0; tỷ trọng ở 20°C ≥ 1,02 theo tài liệu.',
      'Liều lượng và chế độ châm cần xác định theo chất lượng nước, vật liệu hệ thống và điều kiện vận hành.',
    ],
  },
  {
    slug: 'ro-nf-uf',
    icon: 'membrane',
    title: 'Hệ thống RO / NF / UF',
    short: 'Hỗ trợ kiểm soát cáu cặn và phân tán trong hệ thống màng.',
    eyebrow: 'MEMBRANE SYSTEMS',
    pageTitle: 'Giải pháp cho hệ thống RO / NF / UF',
    lead: 'Hỗ trợ kiểm soát cáu cặn và phân tán trong hệ thống thẩm thấu ngược RO, nanofiltration NF và siêu lọc UF.',
    heroImage: '/assets/si125.png',
    heroAlt: 'Hóa chất chống cáu cặn SINE-SI125',
    intro:
      'Các hệ thống màng cần kiểm soát nguy cơ đóng cặn và các chất có thể ảnh hưởng đến vận hành. SINE-SI125 được giới thiệu là chất chống cáu cặn và phân tán cho RO, NF và UF.',
    steps: [
      { t: 'Đánh giá nước cấp', d: 'Xem xét chất lượng nước đầu vào, thành phần ion và điều kiện vận hành.' },
      { t: 'Châm hóa chất chống cáu cặn', d: 'SINE-SI125 được châm định lượng theo thiết kế và kết quả đánh giá kỹ thuật.' },
      { t: 'Theo dõi vận hành', d: 'Theo dõi các chỉ số vận hành và điều chỉnh theo dữ liệu thực tế.' },
    ],
    related: ['si125'],
    notes: [
      'Tài liệu sản phẩm nêu pH dung dịch 2%: 1,5–3,5; tỷ trọng tham khảo: 1,0–1,4.',
      'Tài liệu giới thiệu khả năng kiểm soát cáu cặn vô cơ và phân tán hợp chất sắt, nhôm, silica.',
      'Liều châm cần tính theo phân tích nước cấp, thiết kế màng và hướng dẫn kỹ thuật.',
    ],
  },
  {
    slug: 'lo-hoi',
    icon: 'boiler',
    title: 'Lò hơi',
    short: 'Hóa chất hỗ trợ chống cáu cặn và ăn mòn cho hệ thống hơi.',
    eyebrow: 'BOILER WATER TREATMENT',
    pageTitle: 'Giải pháp xử lý nước lò hơi',
    lead: 'Hóa chất hỗ trợ chống cáu cặn và ăn mòn cho lò hơi công nghiệp, đường ống và thiết bị trong hệ thống hơi nước.',
    heroImage: '/assets/gsi60.jpg',
    heroAlt: 'Hóa chất lò hơi SINE-GSI60',
    intro:
      'Cáu cặn và ăn mòn có thể ảnh hưởng đến bề mặt truyền nhiệt và tuổi thọ thiết bị. SINE-GSI60 được giới thiệu là hóa chất chống cáu cặn và ăn mòn dành cho hệ thống lò hơi.',
    steps: [
      { t: 'Đánh giá hệ thống', d: 'Xem xét loại lò hơi, nguồn nước cấp, chế độ vận hành và chương trình xử lý hiện hữu.' },
      { t: 'Sử dụng hóa chất phù hợp', d: 'SINE-GSI60 được giới thiệu cho lò hơi công nghiệp, bao gồm lò hơi đốt than, dầu và khí.' },
      { t: 'Theo dõi và điều chỉnh', d: 'Theo dõi các chỉ tiêu nước và tình trạng vận hành để điều chỉnh chương trình xử lý.' },
    ],
    related: ['gsi60'],
    notes: [
      'Sản phẩm được giới thiệu cho các loại lò hơi công nghiệp và hệ thống hơi nước.',
      'Tài liệu nhấn mạnh mục tiêu duy trì hiệu suất truyền nhiệt và hỗ trợ bảo vệ bề mặt kim loại.',
      'Thông số kiểm soát và liều lượng cần theo tư vấn kỹ thuật và điều kiện vận hành thực tế.',
    ],
  },
  {
    icon: 'industrial',
    title: 'Nước công nghiệp',
    short: 'Hỗ trợ lựa chọn hóa chất theo chất lượng nước đầu vào và điều kiện vận hành.',
  },
  {
    icon: 'thickening',
    title: 'Cô đặc – trợ lắng',
    short: 'Hỗ trợ cô đặc, tách nước và cải thiện hiệu quả lắng trong xử lý bùn.',
  },
  {
    icon: 'microbe',
    title: 'Kiểm soát vi sinh',
    short: 'Ứng dụng hóa chất diệt khuẩn và kiểm soát phát triển vi sinh trong hệ thống nước.',
  },
]

export const getSolution = (slug) => solutions.find((s) => s.slug === slug)
