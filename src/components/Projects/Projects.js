import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import ProjectCard from "./ProjectCards";
import { projects } from "../../data/portfolioData";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Container>
        <h1 className="project-heading">
          أحدث <strong className="purple">أعمالي</strong>
        </h1>
        <p className="project-intro">
          هنا تجد مجموعة من المشاريع التي عملت عليها.
        </p>

        {projects.length > 0 ? (
          <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
            {projects.map((project, index) => (
              <Col xs={12} md={6} lg={4} className="project-card" key={index}>
                <ProjectCard
                  iconKey={project.iconKey}
                  isBlog={project.isBlog ?? false}
                  title={project.title}
                  description={project.description}
                  features={project.features}
                  technologies={project.technologies}
                  ghLink={project.ghLink}
                  demoLink={project.demoLink}
                />
              </Col>
            ))}
          </Row>
        ) : (
          <Row style={{ justifyContent: "center", paddingBottom: "60px" }}>
            <Col md={8} className="projects-empty">
              <h3>أعمالي القادمة قريباً</h3>
              <p>
                أعمل حالياً على تجهيز نماذج من مشاريعي لعرضها في هذا القسم. يمكنك
                التواصل معي للاطلاع على أعمالي أو لمناقشة أي فكرة أو مشروع.
              </p>
              <Link className="btn btn-primary" to="/contact">
                تواصل معي
              </Link>
            </Col>
          </Row>
        )}
      </Container>
    </Container>
  );
}

export default Projects;
