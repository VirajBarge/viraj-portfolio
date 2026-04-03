import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>SDE 1 (Full Stack)</h4>
                <h5>Defyd India Pvt Ltd</h5>
              </div>
              <h3>Feb 2025 – Mar 2026</h3>
            </div>
            <p>
              Led development of HeartBox offline-first social media app using React Native and GraphQL, 
              built scalable backend APIs with Fastify and RESTful architecture, engineered AI-powered automation 
              systems including WhatsApp chatbots and Temporal workflows, and implemented Redis queue systems 
              for calendar image generation with AWS S3 integration.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Intern</h4>
                <h5>CommScope India Pvt Ltd</h5>
              </div>
              <h3>Jul 2024 – Aug 2024</h3>
            </div>
            <p>
              Transformed raw business metrics into actionable insights through advanced KPI analysis, 
              engineered sophisticated Power BI dashboards that empowered executive decision-making, 
              and delivered data-driven strategic recommendations that optimized operational performance 
              across the organization.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
