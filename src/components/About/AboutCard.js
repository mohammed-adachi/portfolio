import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";
import { personal } from "../../data/portfolioData";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            مرحباً! أنا <span className="purple">{personal.nameAr}</span> من{" "}
            <span className="purple">{personal.cityAr}</span>.
            <br />
            أعمل في مجال{" "}
            <span className="purple">تطوير الويب والتنمية المعلوماتية</span>،
            وأهتم ببناء تطبيقات وواجهات ويب حديثة وسهلة الاستخدام.
            <br />
            أحمل صفة{" "}
            <span className="purple">
              تقني متخصص في التنمية المعلوماتية ومطور ويب
            </span>
            .
            <br />
            <br />
            أختار دائماً أن أطوّر مهاراتي وأتعلم تقنيات جديدة، وأركز في عملي على:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> تطوير تطبيقات وواجهات الويب
            </li>
            <li className="about-activity">
              <ImPointRight /> كتابة كود نظيف وقابل للصيانة
            </li>
            <li className="about-activity">
              <ImPointRight /> تحسين أداء المواقع وتجربة المستخدم
            </li>
          </ul>

          <p style={{ color: "#64748b" }}>
            «اسعَ دائماً لبناء ما يصنع الفرق.»
          </p>
          <footer className="blockquote-footer">{personal.nameAr}</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
