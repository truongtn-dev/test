// src/components/Footer.jsx
import { Layout, Row, Col, Typography, Space } from "antd";
import {
  EnvironmentFilled,
  PhoneFilled,
  MailFilled,
  FacebookFilled,
  YoutubeFilled,
} from "@ant-design/icons";
import PropTypes from "prop-types";

const { Footer: AntFooter } = Layout;
const { Text } = Typography;

const BRAND = "#DD673C";

export default function AppFooter() {
  return (
    <AntFooter style={{ padding: 0, background: "transparent" }}>
      <div
        style={{
          position: "relative",
          background:
            "url('/images/abstract_gradient_circle_banner_design.jpg') center/cover no-repeat",
          color: "#fff",
        }}
      >
        {/* Lớp ép hue/saturation để về tông cam theo Figma */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "#DD673C",
            mixBlendMode: "color",
            pointerEvents: "none",
          }}
        />
        {/* Lớp gradient tạo chiều sâu cam, dịu hơn để lộ texture */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(221,103,60,0.62) 0%, rgba(192,72,39,0.74) 100%)",
            opacity: 1,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "56px 16px 32px",
          }}
        >
          {/* logo giữa trong hộp trắng */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: 20,
            }}
          >
            <div
              style={{
                background: "#fff",
                borderRadius: 14,
                padding: 12,
                boxShadow: "0 6px 16px rgba(0,0,0,0.12)",
              }}
            >
              <img
                src="/images/logo.png"
                alt="Mankai"
                style={{ height: 56, display: "block" }}
              />
            </div>
          </div>

          {/* Tiêu đề */}
          <div
            style={{
              textAlign: "center",
              fontWeight: 700,
              fontSize: 20,
              textTransform: "uppercase",
              letterSpacing: 0.4,
              marginBottom: 18,
            }}
          >
            MANKAI ACADEMY - HỌC VIỆN ĐÀO TẠO PHÁT TRIỂN TIẾNG NHẬT THỰC CHIẾN
          </div>

          {/* Gạch ngang */}
          <div
            style={{
              width: "84%",
              height: 1,
              background: "rgba(255,255,255,0.5)",
              margin: "0 auto 28px",
            }}
          />

          {/* 3 cột nội dung */}
          <Row gutter={[24, 24]}>
            <Col xs={24} md={10}>
              <Text strong style={{ color: "#fff" }}>
                THÔNG TIN LIÊN HỆ
              </Text>
              <Space direction="vertical" size={18} style={{ marginTop: 14 }}>
                <Line
                  icon={<EnvironmentFilled />}
                  label="Địa chỉ:"
                  text="Tòa Sông Đà, Đường Phạm Hùng, Mỹ Đình, Nam Từ Liêm, Hà Nội"
                />
                <Line
                  icon={<PhoneFilled />}
                  label="Hotline:"
                  text="0835 662 538"
                />
                <Line
                  icon={<MailFilled />}
                  label="Email:"
                  text="support@mankai.edu.vn"
                />
              </Space>
            </Col>

            <Col xs={24} md={6}>
              <Text strong style={{ color: "#fff" }}>
                THEO DÕI CHÚNG TÔI TẠI
              </Text>
              <Space size={16} style={{ marginTop: 14 }}>
                <a href="#" className="footer-social-circle" aria-label="Facebook">
                  <FacebookFilled />
                </a>
                <a href="#" className="footer-social-circle" aria-label="YouTube">
                  <YoutubeFilled />
                </a>
              </Space>
            </Col>

            <Col xs={24} md={8}>
              <div style={{ lineHeight: 1.8, color: "rgba(255,255,255,0.92)" }}>
                <em>
                  “Hạnh phúc là điểm khởi đầu của giáo dục và cũng là đích đến
                  cuối cùng. Giang, với hơn 10 năm kinh nghiệm giảng dạy và
                  luyện thi JLPT, mong muốn giúp các bạn rút ngắn thời gian,
                  vượt qua khó khăn trong việc học tiếng Nhật, và chinh phục tấm
                  bằng JLPT…”
                </em>
              </div>
              <div style={{ marginTop: 10, fontWeight: 700, fontStyle: "italic" }}>
                Giang Suke Sensei – CEO Mankai Academy
              </div>
            </Col>
          </Row>

          {/* Copyright */}
          <div
            style={{
              textAlign: "left",
              marginTop: 32,
              fontSize: 12,
              color: "rgba(255,255,255,0.85)",
            }}
          >
            © 2024 By Rikkei Academy – Rikkei Education – All rights reserved.
          </div>
        </div>
      </div>
      {/* CSS nhỏ cho social buttons để giống bản thiết kế */}
      <style>{`
        .footer-social-circle {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          color: #fff;
          border: 1px solid rgba(255, 255, 255, 0.8);
          font-size: 18px;
          transition: all .2s ease;
        }
        .footer-social-circle:hover {
          background: rgba(255, 255, 255, 0.15);
          border-color: #fff;
        }
      `}</style>
    </AntFooter>
  );
}

/* Component Line cho mỗi dòng liên hệ */
function Line({ icon, label, text }) {
  return (
    <Space align="start" size={12}>
      <span
        style={{
          width: 42,
          height: 42,
          borderRadius: "50%",
          background: "#fff",
          color: BRAND,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 18,
          boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
          flex: "0 0 42px",
        }}
      >
        {icon}
      </span>
      <div>
        <Text strong style={{ color: "#fff" }}>
          {label}{" "}
        </Text>
        <span style={{ color: "rgba(255,255,255,0.92)" }}>{text}</span>
      </div>
    </Space>
  );
}

/* PropTypes cho Line để ESLint không báo lỗi */
Line.propTypes = {
  icon: PropTypes.node.isRequired,
  label: PropTypes.oneOfType([PropTypes.string, PropTypes.node]).isRequired,
  text: PropTypes.oneOfType([PropTypes.string, PropTypes.node]).isRequired,
};

Line.defaultProps = {
  label: "",
  text: "",
};
