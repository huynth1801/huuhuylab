"use client";

import { useState } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { RevealSection } from "./RevealSection";

export function EngagementContact() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");
  const [feedback, setFeedback] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !contact.trim() || !notes.trim()) {
      setFeedback("Vui lòng điền tên, thông tin liên hệ và điều bạn cần giải quyết.");
      return;
    }

    const subject = `Trao đổi dự án: ${name.trim()}`;
    const body = [
      `Họ tên hoặc cơ sở: ${name.trim()}`,
      `Thông tin liên hệ: ${contact.trim()}`,
      "",
      "Nhu cầu:",
      notes.trim(),
    ].join("\n");
    window.location.href = `mailto:huuhuy1801@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setFeedback(
      "Đã yêu cầu mở ứng dụng email. Thư chỉ được gửi sau khi bạn kiểm tra và bấm Gửi; nếu không mở được, gửi đến huuhuy1801@gmail.com."
    );
  }

  return (
    <>
      <RevealSection id="lien-he" className="contact-section section-space">
        <div className="content-width contact-layout">
          <div className="contact-copy">
            <p className="eyebrow">Gặp người làm, hỏi thẳng điều cần biết</p>
            <h2>Đội ngũ ở gần. Phạm vi và chi phí nói rõ từ đầu.</h2>
            <p>
              Huu Huy Lab nhận trao đổi tại Vĩnh Long và làm việc cùng cơ sở ở Bến Tre, Trà Vinh,
              khu vực ĐBSCL. Địa chỉ gặp trực tiếp:{" "}
              <strong>Ấp Hoà Ninh, xã An Bình, tỉnh Vĩnh Long</strong>.
            </p>
            <div className="contact-facts">
              <a href="mailto:huuhuy1801@gmail.com">
                <Mail aria-hidden="true" />
                <span><small>Email</small>huuhuy1801@gmail.com</span>
              </a>
              <a href="tel:+84782882729">
                <Phone aria-hidden="true" />
                <span><small>Điện thoại</small>0782882729</span>
              </a>
              <div>
                <MapPin aria-hidden="true" />
                <span><small>Địa chỉ</small>Ấp Hoà Ninh, xã An Bình, tỉnh Vĩnh Long</span>
              </div>
            </div>
            <div className="map-frame">
              <iframe
                title="Bản đồ địa chỉ Huu Huy Lab tại Vĩnh Long"
                src="https://www.google.com/maps?q=%E1%BA%A4p%20Ho%C3%A0%20Ninh%2C%20x%C3%A3%20An%20B%C3%ACnh%2C%20t%E1%BB%89nh%20V%C4%A9nh%20Long&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <p>Ấp Hoà Ninh, xã An Bình, tỉnh Vĩnh Long</p>
            </div>
          </div>

          <div className="contact-form-panel">
            <p className="eyebrow">Trao đổi ban đầu</p>
            <h3>Cho biết việc đang làm bạn mất thời gian.</h3>
            <p className="form-intro">Không cần biết thuật ngữ kỹ thuật. Mô tả theo cách bạn vẫn làm mỗi ngày.</p>
            <form onSubmit={handleSubmit} className="contact-form">
              <label htmlFor="lead-name">Tên bạn hoặc cơ sở</label>
              <input
                id="lead-name"
                name="name"
                autoComplete="name"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Ví dụ: Cửa hàng trái cây An Bình"
              />

              <label htmlFor="lead-contact">Số điện thoại hoặc email để phản hồi</label>
              <input
                id="lead-contact"
                name="contact"
                autoComplete="email"
                required
                value={contact}
                onChange={(event) => setContact(event.target.value)}
                placeholder="Bạn muốn nhận phản hồi qua đâu?"
              />

              <label htmlFor="lead-notes">Bạn muốn giải quyết việc gì?</label>
              <textarea
                id="lead-notes"
                name="notes"
                rows={4}
                required
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Ví dụ: Khách nhắn đặt hàng nhiều nơi, đôi khi bị sót..."
              />

              <button type="submit" className="button button-terracotta">
                Soạn email trao đổi <ArrowUpRight aria-hidden="true" />
              </button>
              <p className="form-feedback" role="status" aria-live="polite">{feedback}</p>
            </form>
            <p className="contact-note">
              Zalo: <a href="https://zalo.me/0782882729">0782882729</a>
            </p>
          </div>
        </div>
      </RevealSection>
      <div className="mobile-contact-bar" aria-label="Liên hệ nhanh">
        <a href="https://zalo.me/0782882729" className="mobile-zalo">
          Zalo <span>0782882729</span>
        </a>
        <a href="tel:+84782882729" className="mobile-call">
          Gọi <span>0782882729</span>
        </a>
      </div>
    </>
  );
}
