"use client";

import { useState, type FormEvent } from "react";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatusMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok || !data.ok) {
        setStatusMessage(data.message || "Không thể gửi tin nhắn lúc này.");
      } else {
        setStatusMessage(
          data.message || "Đã gửi và lưu tin nhắn vào PostgreSQL."
        );
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      }
    } catch {
      setStatusMessage("Lỗi kết nối mạng. Vui lòng thử lại.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-header" data-reveal="">
          <span className="section-index">04 — CONTACT</span>
          <h2 className="section-heading">CONTACT</h2>
        </div>

        <div className="contact-frame" data-reveal="">
          <div className="contact-form-panel">
            <div className="contact-form-head">
              <span className="contact-panel-kicker-dark">DIRECT INQUIRY</span>
              <p className="contact-form-note">
                Điền thông tin bên dưới — tin nhắn sẽ được lưu trực tiếp vào hệ
                thống cơ sở dữ liệu PostgreSQL.
              </p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    NAME
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Nhập họ và tên"
                    className="form-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    EMAIL
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="email@domain.com"
                    className="form-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject" className="form-label">
                  SUBJECT
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Chủ đề liên hệ"
                  className="form-input"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  placeholder="Nhập nội dung lời nhắn của bạn..."
                  className="form-textarea"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <div className="form-actions">
                <button
                  type="submit"
                  className="btn-primary"
                  disabled={submitting}
                >
                  {submitting ? "SENDING..." : "SEND MESSAGE →"}
                </button>
                {statusMessage ? (
                  <p className="form-status" role="status">
                    {statusMessage}
                  </p>
                ) : null}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
