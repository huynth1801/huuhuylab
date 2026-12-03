import { RevealSection } from "./RevealSection";

const PAIN_POINTS = [
  {
    number: "01",
    title: "Khách tìm trên Google nhưng không thấy cửa hàng",
    before: "Người mới chỉ thấy đối thủ có website; trang Facebook của mình trôi giữa nhiều bài đăng.",
    after: "Một website rõ ngành hàng, khu vực phục vụ và cách liên hệ giúp khách tìm hiểu trước khi gọi.",
  },
  {
    number: "02",
    title: "Đơn hàng nằm rải rác trong Zalo và Facebook",
    before: "Tin nhắn đến nhiều nơi, nhân viên đổi ca là dễ sót đơn hoặc quên hẹn khách.",
    after: "Gom thông tin đơn về một quy trình dễ theo dõi, để cả chủ và nhân viên biết việc nào cần xử lý.",
  },
  {
    number: "03",
    title: "Tồn kho, công nợ vẫn ghi sổ hoặc Excel",
    before: "Muốn biết mặt hàng nào sắp hết hay khách nào còn nợ lại phải có mặt hoặc gọi hỏi.",
    after: "Xem tồn kho và công nợ trên một màn hình chung; chốt cách quản lý theo đúng quy trình đang dùng.",
  },
  {
    number: "04",
    title: "Bán qua sàn nhưng phí ăn vào phần lời",
    before: "Khách mua trên sàn, còn dữ liệu và cách liên hệ với khách chủ yếu nằm ở nền tảng đó.",
    after: "Website riêng giúp giới thiệu sản phẩm, nhận yêu cầu trực tiếp và xây kênh bán hàng của mình.",
  },
  {
    number: "05",
    title: "Ngại thuê vì sợ xa mặt, khó làm việc",
    before: "Agency lớn khó gặp, còn freelancer có thể biến mất khi cần sửa sau bàn giao.",
    after: "Trao đổi phạm vi và từng mốc với người làm; nghiệm thu xong mốc nào, thanh toán mốc đó.",
  },
  {
    number: "06",
    title: "Sản phẩm địa phương tốt nhưng ít người biết",
    before: "Đặc sản, đồ gốm hay dịch vụ miệt vườn khó kể hết câu chuyện qua vài bài đăng ngắn.",
    after: "Có nơi trưng bày nguồn gốc, hình ảnh, quy cách đặt mua và thông tin liên hệ bằng tiếng Việt.",
  },
];

export function LocalBusinessSolutions() {
  return (
    <RevealSection id="vi-sao-can-website" className="pain-section section-space">
      <div className="content-width">
        <div className="section-heading pain-heading">
          <div>
            <p className="eyebrow">Những chuyện quen thuộc ở cửa hàng địa phương</p>
            <h2>Việc đang làm mỗi ngày không nên giữ doanh nghiệp đứng yên.</h2>
          </div>
          <p>
            Không phải cơ sở nào cũng cần một hệ thống lớn. Bắt đầu từ chỗ khách đang khó tìm,
            đơn đang dễ sót hoặc số liệu đang khó nắm.
          </p>
        </div>

        <div className="pain-list">
          {PAIN_POINTS.map((item) => (
            <article className="pain-row" key={item.number}>
              <span className="pain-number" aria-hidden="true">{item.number}</span>
              <div className="pain-problem">
                <h3>{item.title}</h3>
                <p>{item.before}</p>
              </div>
              <div className="pain-outcome">
                <span className="outcome-label">Trước → sau</span>
                <p>{item.after}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
