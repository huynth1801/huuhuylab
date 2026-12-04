import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Check } from "lucide-react";
import { RevealSection } from "./RevealSection";

const SERVICES = [
  {
    number: "01",
    title: "Website giới thiệu & bán hàng",
    result: "Khách xem sản phẩm, giá tham khảo, khu vực giao hàng rồi liên hệ hoặc đặt mua.",
    fit: "Phù hợp cửa hàng, nông sản, OCOP, dịch vụ và doanh nghiệp địa phương.",
  },
  {
    number: "02",
    title: "Phần mềm quản lý bán hàng",
    result: "Theo dõi đơn, tồn kho và công nợ theo cách cửa hàng đang vận hành.",
    fit: "Bắt đầu từ một quy trình cụ thể; không buộc thay hết sổ sách cùng lúc.",
  },
  {
    number: "03",
    title: "Ứng dụng di động",
    result: "Nhân viên hoặc khách hàng dùng một luồng thao tác riêng khi website chưa đủ.",
    fit: "Chỉ đề xuất app khi có nhu cầu dùng thường xuyên hoặc cần tính năng của điện thoại.",
  },
  {
    number: "04",
    title: "Kết nối Zalo & thanh toán",
    result: "Đưa khách đến đúng kênh tư vấn, nhận thông báo đơn hoặc thanh toán trực tuyến.",
    fit: "Chốt rõ tài khoản, phí nền tảng và điều kiện từ bên cung cấp trước khi tích hợp.",
  },
];

const INDUSTRIES = [
  {
    name: "Nông sản & OCOP",
    detail: "Làm website bán nông sản với mùa vụ, quy cách đóng gói, nguồn gốc và cách đặt hàng sỉ/lẻ.",
  },
  {
    name: "Du lịch miệt vườn",
    detail: "Giới thiệu trải nghiệm, lịch đón khách, đường đi và cách đặt chỗ.",
  },
  {
    name: "Gốm & sản phẩm thủ công",
    detail: "Kể câu chuyện lò nghề, bộ sưu tập, kích thước sản phẩm và cách vận chuyển.",
  },
  {
    name: "Nhà hàng",
    detail: "Đăng thực đơn, giờ mở cửa, chỉ đường và nhận đặt bàn qua kênh phù hợp.",
  },
  {
    name: "Phòng khám",
    detail: "Nêu dịch vụ, lịch làm việc, hướng dẫn đặt hẹn và thông tin cần chuẩn bị.",
  },
];

const PACKAGES = [
  {
    number: "01",
    name: "Website hiện diện",
    price: "Liên hệ báo giá",
    description: "Cho cơ sở cần trang giới thiệu gọn, dễ xem trên điện thoại.",
    includes: ["Trang giới thiệu và dịch vụ", "Nút gọi / Zalo", "Hướng dẫn cập nhật nội dung"],
    featured: false,
  },
  {
    number: "02",
    name: "Website bán hàng",
    price: "Liên hệ báo giá",
    description: "Cho cửa hàng cần danh mục sản phẩm và tiếp nhận đơn trực tuyến.",
    includes: ["Danh mục sản phẩm", "Luồng nhận và xác nhận đơn", "Bàn giao tài liệu sử dụng"],
    featured: true,
  },
  {
    number: "03",
    name: "Phần mềm theo quy trình",
    price: "Liên hệ báo giá",
    description: "Cho đội ngũ muốn gom một nghiệp vụ như đơn hàng hoặc kho.",
    includes: ["Khảo sát một quy trình", "Phân quyền theo phạm vi đã chốt", "Bàn giao theo từng mốc"],
    featured: false,
  },
];

const VISUAL_EXAMPLES = [
  {
    image: "/showcase/erp.png",
    alt: "Minh họa màn hình quản lý kho và đơn hàng",
    category: "Giao diện minh họa",
    name: "Theo dõi đơn hàng và kho",
    challenge: "Bố cục mẫu cho việc xem đơn mới, trạng thái xử lý và mặt hàng cần kiểm tra.",
    outcome: "Chỉ là hình minh họa chức năng, không đại diện cho dự án khách hàng.",
  },
  {
    image: "/showcase/mobile.png",
    alt: "Minh họa giao diện ứng dụng trên điện thoại",
    category: "Giao diện minh họa",
    name: "Ứng dụng trên điện thoại",
    challenge: "Bố cục mẫu cho thao tác thường dùng trên màn hình nhỏ.",
    outcome: "Chỉ là hình minh họa giao diện, không đại diện cho sản phẩm đã bàn giao.",
  },
  {
    image: "/showcase/logistics.png",
    alt: "Minh họa màn hình theo dõi hoạt động giao hàng",
    category: "Giao diện minh họa",
    name: "Theo dõi hoạt động giao hàng",
    challenge: "Bố cục mẫu cho việc xem lộ trình và trạng thái chuyến giao.",
    outcome: "Chỉ là hình minh họa giao diện, không đại diện cho kết quả vận hành thực tế.",
  },
];

export const FAQ_ITEMS = [
  {
    question: "Làm website hoặc phần mềm hết khoảng bao nhiêu tiền?",
    answer:
      "Chi phí phụ thuộc số trang, chức năng và dữ liệu cần nhập. Sau khi nghe quy trình, chúng tôi gửi phạm vi, phần chưa bao gồm và báo giá theo từng mốc để bạn duyệt trước.",
  },
  {
    question: "Bao lâu thì có thể đưa website vào sử dụng?",
    answer:
      "Thời gian phụ thuộc nội dung, số vòng góp ý và chức năng. Sau khi chốt phạm vi, hai bên ghi lịch dự kiến cho từng mốc; nếu nội dung hoặc phản hồi trễ, lịch cũng cần điều chỉnh cùng nhau.",
  },
  {
    question: "Tôi có được sở hữu mã nguồn và tài khoản không?",
    answer:
      "Có thể ghi rõ trong thỏa thuận quyền sở hữu, tài khoản quản trị và phần bàn giao. Hãy hỏi trước về tên miền, hosting, mã nguồn, tài khoản dịch vụ ngoài và chi phí gia hạn hằng năm.",
  },
  {
    question: "Sau khi bàn giao, ai hỗ trợ khi cần sửa?",
    answer:
      "Phạm vi bảo hành lỗi và thời gian hỗ trợ cần được ghi trong báo giá hoặc hợp đồng. Việc thêm chức năng mới, đổi nội dung lớn hay chăm sóc định kỳ nên tách rõ để bạn biết khoản nào phát sinh.",
  },
  {
    question: "Hosting và tên miền có nằm trong giá không?",
    answer:
      "Chưa mặc định. Tên miền, hosting, email doanh nghiệp và dịch vụ bên thứ ba có thể tính riêng theo nhà cung cấp. Báo giá cần ghi đơn vị đứng tên tài khoản và ngày gia hạn để bạn chủ động.",
  },
  {
    question: "Làm app Vĩnh Long hay thiết kế website trước?",
    answer:
      "Nếu khách cần tìm thông tin, xem sản phẩm hoặc liên hệ thì thường nên bắt đầu bằng website dùng tốt trên điện thoại. Chỉ làm app khi khách hoặc nhân viên cần dùng thường xuyên một luồng riêng mà website không đáp ứng.",
  },
  {
    question: "Tôi ở Bến Tre hoặc Trà Vinh, có làm việc được không?",
    answer:
      "Có thể trao đổi trực tuyến hoặc hẹn gặp theo lịch tại Vĩnh Long và khu vực lân cận. Hình thức làm việc, địa điểm gặp và chi phí đi lại (nếu có) sẽ được thống nhất trước.",
  },
  {
    question: "Tôi chưa biết rõ cần chức năng gì thì sao?",
    answer:
      "Bạn chỉ cần kể cách đang nhận đơn, quản lý hàng hoặc phục vụ khách. Cùng vẽ lại một quy trình trước, chọn việc tốn thời gian nhất rồi mới quyết định có cần website, phần mềm hay chưa cần làm gì.",
  },
];

export function StudioServices() {
  return (
    <RevealSection id="dich-vu" className="services-section section-space">
      <div className="content-width">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Làm đúng việc đang vướng</p>
            <h2>Website, phần mềm hay app: chọn theo việc cần giải quyết.</h2>
          </div>
          <p>
            Thuê lập trình tại Vĩnh Long không có nghĩa là phải bắt đầu bằng dự án lớn. Chốt một
            phạm vi vừa sức, làm xong rồi mới tính bước kế tiếp.
          </p>
        </div>

        <div className="service-list">
          {SERVICES.map((service) => (
            <article className="service-row" key={service.number}>
              <span className="service-number">{service.number}</span>
              <h3>{service.title}</h3>
              <div>
                <p>{service.result}</p>
                <span>{service.fit}</span>
              </div>
              <ArrowDownRight className="service-arrow" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

export function LocalUseCases() {
  return (
    <RevealSection id="nganh-nghe" className="industry-section section-space">
      <div className="content-width industry-layout">
        <div className="industry-intro">
          <p className="eyebrow">Làm cho cách kinh doanh ở đây</p>
          <h2>Ngành nghề khác nhau, bài toán cũng khác nhau.</h2>
          <p>
            Từ Vĩnh Long đến Bến Tre, Trà Vinh và các tỉnh ĐBSCL, mỗi nơi có cách bán hàng,
            mùa vụ và khách quen riêng. Website cần nói đúng điều khách muốn biết.
          </p>
          <a className="text-link" href="#lien-he">
            Kể về mô hình của bạn <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className="industry-list">
          {INDUSTRIES.map((industry, index) => (
            <article className="industry-item" key={industry.name}>
              <span aria-hidden="true">0{index + 1}</span>
              <div>
                <h3>{industry.name}</h3>
                <p>{industry.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

export function StarterPackages() {
  return (
    <RevealSection id="bang-gia" className="pricing-section section-space">
      <div className="content-width">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Phạm vi trước, giá sau</p>
            <h2>Ba điểm bắt đầu. Báo giá theo việc cần làm.</h2>
          </div>
          <p>
            Chi phí được báo sau khi thống nhất chức năng, dữ liệu, nội dung, thời hạn và tiêu chí nghiệm thu.
          </p>
        </div>
        <div className="package-grid">
          {PACKAGES.map((pack) => (
            <article
              className={`package-item${pack.featured ? " package-featured" : ""}`}
              key={pack.number}
            >
              <div className="package-topline">
                <span>{pack.number} / GÓI KHỞI ĐẦU</span>
                {pack.featured && <span className="package-note">Phổ biến</span>}
              </div>
              <h3>{pack.name}</h3>
              <p className="package-description">{pack.description}</p>
              <p className="package-price">
                {pack.price}
              </p>
              <ul>
                {pack.includes.map((item) => (
                  <li key={item}><Check aria-hidden="true" />{item}</li>
                ))}
              </ul>
              <p className="package-exclusions">
                Chưa bao gồm nếu chưa ghi trong báo giá: tên miền, hosting, phí dịch vụ ngoài,
                nhập liệu số lượng lớn và chức năng ngoài phạm vi.
              </p>
              <a href="#lien-he" className="text-link">
                Hỏi phạm vi phù hợp <ArrowUpRight aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

export function ProjectProof() {
  return (
    <RevealSection id="du-an" className="proof-section section-space">
      <div className="content-width">
        <div className="section-heading proof-heading">
          <div>
            <p className="eyebrow">Dự án website</p>
            <h2>Một cửa hàng trực tuyến đang hoạt động.</h2>
          </div>
          <p>
            Thuy Shop là website bán hàng thực tế. Các màn hình phía dưới là minh họa giao diện,
            không đại diện cho dự án khách hàng.
          </p>
        </div>
        <a
          className="live-project"
          href="https://thuyshop.store/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Mở website Thuy Shop trong thẻ mới"
        >
          <div className="live-project-preview" aria-hidden="true">
            <div className="live-project-topline">
              <span>THUY SHOP.</span>
              <span className="live-indicator"><i /> WEBSITE ĐANG HOẠT ĐỘNG</span>
            </div>
            <div className="live-project-menu">SẢN PHẨM <span>ĐƠN MUA</span> <span>BỘ SƯU TẬP</span> <span>BLOG</span></div>
            <div className="live-project-hero">
              <span>ĐỒ DÙNG HÀNG NGÀY ĐƯỢC CHỌN KỸ</span>
              <strong>Chọn ít.<br />Dùng lâu.</strong>
              <i>THUYSHOP.STORE ↗</i>
            </div>
            <span className="live-project-orbit" />
          </div>
          <div className="live-project-copy">
            <div>
              <p className="eyebrow">Thương mại điện tử · Thuy Shop</p>
              <h3>Cửa hàng trực tuyến cho đồ dùng hằng ngày</h3>
              <p>
                Danh mục sản phẩm, bộ sưu tập, blog và giỏ hàng; giao hàng miễn phí từ 99K,
                đổi trả trong 14 ngày theo thông tin trên website.
              </p>
            </div>
            <span className="live-project-action">Xem website <ArrowUpRight aria-hidden="true" /></span>
          </div>
        </a>
        <div className="case-grid">
          {VISUAL_EXAMPLES.map((study, index) => (
            <article className={`case-item case-item-${index + 1}`} key={study.image}>
              <div className="case-image">
                <Image
                  src={study.image}
                  alt={study.alt}
                  fill
                  sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  className="case-visual"
                />
                <span className="image-caption">Minh họa giao diện</span>
              </div>
              <div className="case-copy">
                <p className="eyebrow">{study.category}</p>
                <h3>{study.name}</h3>
                <dl>
                  <div><dt>Bài toán</dt><dd>{study.challenge}</dd></div>
                  <div><dt>Kết quả</dt><dd>{study.outcome}</dd></div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

export function FrequentlyAskedQuestions() {
  return (
    <RevealSection id="cau-hoi" className="faq-section section-space">
      <div className="content-width faq-layout">
        <div className="faq-intro">
          <p className="eyebrow">Nói rõ trước khi bắt đầu</p>
          <h2>Câu hỏi thường gặp trước khi thuê làm website hoặc phần mềm.</h2>
          <p>Chưa rõ có cần làm không cũng là câu trả lời hợp lệ.</p>
        </div>
        <div className="faq-list">
          {FAQ_ITEMS.map((item, index) => (
            <details className="faq-item" key={item.question}>
              <summary>
                <span className="faq-index">0{index + 1}</span>
                <span>{item.question}</span>
                <span className="faq-toggle" aria-hidden="true">+</span>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}

export function FinalCallToAction() {
  return (
    <section className="final-cta">
      <div className="content-width final-cta-inner">
        <p className="eyebrow">Bắt đầu bằng một cuộc trao đổi</p>
        <h2>Kể việc đang vướng. Cùng xem có nên làm website hay phần mềm không.</h2>
        <p>Không cần chuẩn bị tài liệu kỹ thuật. Mô tả cách bạn đang bán hàng hoặc phục vụ khách là đủ.</p>
        <a href="#lien-he" className="button button-paper">
          Trao đổi với đội ngũ địa phương <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
      <svg className="delta-lines" viewBox="0 0 640 220" fill="none" aria-hidden="true">
        <path d="M5 185C116 174 158 63 282 68c98 4 120 102 222 80 50-11 84-48 131-79" />
        <path d="M0 207c115-8 177-109 283-105 91 4 123 82 216 64 58-11 99-50 141-74" />
        <path d="M14 160C119 148 156 39 281 44c106 4 129 120 229 95 56-13 81-43 125-68" />
      </svg>
    </section>
  );
}
