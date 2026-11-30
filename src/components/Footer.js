import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaPhoneAlt, FaWhatsapp, FaMapMarkerAlt } from "react-icons/fa";
import { AiOutlineMail } from "react-icons/ai";
import { personal } from "../data/portfolioData";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <Container fluid className="footer">
      <Row>
        <Col md="4" className="footer-copywright">
          <h3>تصميم وتطوير {personal.nameAr}</h3>
        </Col>
        <Col md="4" className="footer-copywright">
          <h3>
            جميع الحقوق محفوظة © {year} {personal.nameAr}
          </h3>
        </Col>
        <Col md="4" className="footer-body">
          <ul className="footer-icons">
            <li className="social-icons">
              <a
                href={personal.phoneHref}
                aria-label="اتصل بي"
              >
                <FaPhoneAlt />
              </a>
            </li>
            <li className="social-icons">
              <a
                href={personal.emailHref}
                aria-label="أرسل بريداً إلكترونياً"
              >
                <AiOutlineMail />
              </a>
            </li>
            <li className="social-icons">
              <a
                href={personal.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="واتساب"
              >
                <FaWhatsapp />
              </a>
            </li>
            <li className="social-icons">
              <a
                href="https://maps.google.com/?q=Sidi+Kacem,Morocco"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="الموقع الجغرافي"
              >
                <FaMapMarkerAlt />
              </a>
            </li>
          </ul>
        </Col>
      </Row>
    </Container>
  );
}

export default Footer;
