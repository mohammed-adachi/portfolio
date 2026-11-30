import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Tilt from "react-parallax-tilt";
import { personal } from "../../data/portfolioData";

const myImg = `${process.env.PUBLIC_URL}/photo.png`;

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              دعني <span className="purple"> أعرّفك بنفسي </span>
            </h1>
            <p className="home-about-body">
              أنا <b className="purple">{personal.nameAr}</b>،{" "}
              <b className="purple">{personal.titleAr}</b> من{" "}
              <b className="purple">{personal.cityAr}</b>. أهتم بتحويل الأفكار إلى
              تطبيقات ويب عملية وسهلة الاستخدام، وأحرص على كتابة كود واضح وقابل
              للتطوير.
              <br />
              <br />
              أعمل على تطوير واجهات المستخدم وتجربتها، وأتابع باستمرار التقنيات
              الحديثة في مجال تطوير الويب.
              <br />
              <br />
              تشمل مجالات اهتمامي
              <i>
                <b className="purple"> تطوير تطبيقات الويب، تحسين الأداء، </b>
              </i>
              والحرص على تقديم تجربة مستخدم بسيطة وفعّالة.
              <br />
              <br />
              أؤمن بأن
              <b className="purple"> التعلم المستمر </b> والعمل الجاد هما أساس
              تقديم حلول رقمية ذات قيمة.
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt
              glareEnable={true}
              glareMaxOpacity={0.15}
              glareColor="#B967F5"
              glarePosition="all"
              tiltMaxAngleX={10}
              tiltMaxAngleY={10}
            >
              <div className="profile-photo-frame">
                <img
                  src={myImg}
                  className="profile-photo"
                  alt={personal.nameAr}
                />
              </div>
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
