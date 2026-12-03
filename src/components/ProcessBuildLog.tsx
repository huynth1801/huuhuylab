import { RevealSection } from "./RevealSection";

const STEPS = [
  {
    number: "01",
    title: "Nghe bài toán, xem quy trình",
    detail: "Trao đổi cách nhận khách, chốt đơn hoặc quản lý hiện tại. Chọn đúng việc cần giải quyết trước.",
    delivery: "Đầu ra: phạm vi sơ bộ và câu hỏi cần làm rõ",
  },
  {
    number: "02",
    title: "Chốt phạm vi, giá và mốc nghiệm thu",
    detail: "Ghi rõ phần có làm, phần chưa làm, thời gian dự kiến và điều kiện thanh toán trước khi bắt đầu.",
    delivery: "Đầu ra: báo giá và kế hoạch theo mốc",
  },
  {
    number: "03",
    title: "Làm từng phần, xem được thường xuyên",
    detail: "Bạn xem bản chạy thử, góp ý trên phần đã thống nhất và duyệt trước khi chuyển sang mốc tiếp theo.",
    delivery: "Đầu ra: sản phẩm theo từng mốc đã duyệt",
  },
  {
    number: "04",
    title: "Bàn giao, hướng dẫn và thống nhất hỗ trợ",
    detail: "Nhận tài khoản, tài liệu và hướng dẫn sử dụng; chốt riêng thời gian bảo hành và cách yêu cầu hỗ trợ.",
    delivery: "Đầu ra: biên bản bàn giao và đầu mối hỗ trợ",
  },
];

export function ProcessBuildLog() {
  return (
    <RevealSection id="quy-trinh" className="process-section section-space">
      <div className="content-width process-layout">
        <div className="process-intro">
          <p className="eyebrow">Cùng làm, không mất hút</p>
          <h2>Rõ việc trước khi code. Thanh toán theo từng mốc.</h2>
          <p>
            Bạn biết mình đang duyệt phần nào, số tiền nào đến hạn và điều gì sẽ được bàn giao.
            Thay đổi ngoài phạm vi sẽ được báo lại để bạn quyết định trước.
          </p>
          <div className="milestone-note">
            <span aria-hidden="true">↗</span>
            <p><strong>Không cần trả hết từ đầu.</strong> Mỗi mốc có đầu ra và điều kiện nghiệm thu đã thống nhất.</p>
          </div>
        </div>
        <ol className="process-list">
          {STEPS.map((step) => (
            <li className="process-step" key={step.number}>
              <span className="process-number">{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
                <span className="process-delivery">{step.delivery}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </RevealSection>
  );
}
