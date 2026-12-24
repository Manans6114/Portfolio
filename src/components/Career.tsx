import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          <span></span>
          <br /> Experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Machine Learning Intern</h4>
                <h5>Innovartan Technologies, Noida</h5>
              </div>
              <h3>October 2026 - Present</h3>
            </div>
            <p>
              Building AI-powered applications by integrating Large Language
              Models (LLMs) into new and existing systems. Designing autonomous
              AI agents and multi-agent workflows to automate business and
              educational processes. Collaborating with product and engineering
              teams to prototype, test, and improve scalable AI solutions.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Associate Software Engineer</h4>
                <h5>Sysfore Technologies, Bengaluru</h5>
              </div>
                <h3>May 2026 - August</h3>
            </div>
            <p>
Developed backend functionality for the Bajaj FCR application using Java, Spring Boot, and REST APIs, contributing to the Failure and Complaint Management workflow. Developed and integrated 10+ REST APIs with request validation, business logic, and exception handling using Spring Boot. Designed database operations using Microsoft SQL Server, wrote SQL queries and stored procedures using SSMS, integrated database access with JPA, and implemented JUnit tests to ensure reliable backend functionality.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Java Developer (Intern)</h4>
                <h5>Tap Academy</h5>
              </div>
              <h3>January to April 2026</h3>
            </div>
            <p>
              Gained practical experience in Java, OOP, SQL, Spring Boot, and Full Stack Development through project-based learning and hands-on implementation. Designed backend modules, developed REST APIs, integrated databases, and solved algorithmic challenges to strengthen software engineering fundamentals. Applied industry-standard development practices while building real-world applications.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
