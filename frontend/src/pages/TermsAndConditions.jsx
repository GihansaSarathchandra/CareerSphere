import '../css/TermsAndConditions.css';

const TermsAndConditions = () => {
  return (
    <div className="terms-page">
      <div className="terms-container">
        <div className="terms-header">
          <img src="/Logo.png" alt="CareerSphere" className="terms-logo" />
          <h1 className="terms-title">Terms and Conditions</h1>
          <p className="terms-updated">Last updated: May 2026</p>
        </div>

        <div className="terms-disclaimer">
          <p>
            By creating an account and using CareerSphere, you agree to these Terms and Conditions.
            These terms are presented during sign-up, and continued use of the platform constitutes
            acceptance of them.
          </p>
        </div>

        <section className="terms-section">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By creating an account and using CareerSphere, you agree to these Terms and Conditions.
            These terms are presented during sign-up, and continued use of the platform constitutes
            acceptance of them.
          </p>
        </section>

        <section className="terms-section">
          <h2>2. About CareerSphere</h2>
          <p>
            CareerSphere is a career support platform designed to assist users, particularly
            international students, in finding job opportunities, improving CVs, and preparing for
            interviews. The platform provides tools, resources, and aggregated job listings to
            support career development.
          </p>
        </section>

        <section className="terms-section">
          <h2>3. User Accounts and Registration</h2>
          <p>When signing up:</p>
          <ul>
            <li>You must provide accurate and complete information (you have the option to skip certain steps)</li>
            <li>You are responsible for maintaining the confidentiality of your account</li>
            <li>You agree not to misuse the platform or access it in an unauthorised way</li>
          </ul>
          <p>All passwords are <strong>securely stored using industry-standard encryption methods</strong>.</p>
        </section>

        <section className="terms-section">
          <h2>4. Data Collection and Usage</h2>
          <p>CareerSphere collects and processes the following types of data:</p>
          <ul>
            <li>Personal information provided during sign-up</li>
            <li>Profile information</li>
            <li>CV data uploaded by users, along with generated feedback, is securely stored within the system for users to access and review at any time</li>
            <li>Mock interview responses including questions, user answers, and corresponding feedback, are stored for future reference</li>
          </ul>

          <h3>CV Data Handling</h3>
          <p>
            CVs uploaded by users are processed to generate analysis and feedback. CareerSphere does
            <strong> not permanently store the original CV files</strong>. Only the generated scores
            and feedback are retained so users can review or download their results at a later time.
          </p>

          <h3>Mock Interview Data Handling</h3>
          <p>
            Mock interview responses are stored for users to revisit and track their progress.
            CareerSphere does <strong>not record or store audio</strong> during mock interviews. If
            voice input is used, only the <strong>transcribed text of the user's answer</strong> is
            captured. Users must explicitly grant permission to access their device microphone before
            using this feature.
          </p>
          <p>This data is used to:</p>
          <ul>
            <li>Allow users to revisit and track their progress over time</li>
            <li>Improve platform functionality and overall user experience</li>
          </ul>
        </section>

        <section className="terms-section">
          <h2>5. Third-Party Processing</h2>
          <p>
            Some features, such as CV analysis and interview feedback, rely on third-party processing
            services (including the OpenAI API).
          </p>
          <p>
            By using these features, you acknowledge that content you submit (including CVs and
            interview responses) may be processed by these external services. CareerSphere ensures
            that this is clearly disclosed to users at the point of submission.
          </p>
        </section>

        <section className="terms-section">
          <h2>6. Job Listings and External Content</h2>
          <ul>
            <li>Job listings are sourced from <strong>publicly available listings on company websites</strong></li>
            <li>CareerSphere does <strong>not collect personal data</strong> from job listings</li>
            <li>Users are redirected to original job postings for application, ensuring proper attribution and traffic to source websites</li>
          </ul>
          <p>Additional content such as blogs and resources:</p>
          <ul>
            <li>Are curated by the CareerSphere team</li>
            <li>Are selected based on relevance and usefulness</li>
            <li>Are publicly available and credited where appropriate</li>
          </ul>
        </section>

        <section className="terms-section">
          <h2>7. Ethical Web Scraping</h2>
          <p>CareerSphere:</p>
          <ul>
            <li>Only accesses <strong>publicly available data</strong></li>
            <li>Does <strong>not bypass authentication, CAPTCHAs, or access restrictions</strong></li>
            <li>Respects the <strong>Robots Exclusion Protocol (robots.txt guidelines)</strong></li>
          </ul>
        </section>

        <section className="terms-section">
          <h2>8. AI Usage, Limitations, and Bias</h2>
          <p>
            CareerSphere uses Artificial Intelligence, including Large Language Models (LLMs), to
            provide features such as CV analysis and mock interview feedback.
          </p>
          <p><strong>Important considerations:</strong></p>
          <ul>
            <li>AI outputs may reflect biases present in training data</li>
            <li>Outputs are continuously reviewed, but bias cannot be fully eliminated</li>
          </ul>
          <p><strong>Users must understand:</strong></p>
          <ul>
            <li>AI feedback is <strong>advisory only</strong></li>
            <li>It is <strong>not a professional or definitive assessment</strong></li>
            <li>Suggestions are explicitly labelled as recommendations rather than definitive assessments, preserving user agency</li>
            <li>CareerSphere <strong>cannot guarantee employment</strong> outcomes based on AI recommendations</li>
          </ul>
        </section>

        <section className="terms-section">
          <h2>9. Scoring and Feedback Transparency</h2>
          <p>The interview simulator uses Natural Language Processing (NLP)-based metrics such as:</p>
          <ul>
            <li>Readability</li>
            <li>Lexical diversity</li>
            <li>Sentiment analysis</li>
          </ul>
          <p>These metrics are:</p>
          <ul>
            <li>More transparent and explainable than purely AI-generated judgments</li>
            <li>Designed to provide structured, understandable feedback</li>
          </ul>

          <h3>CV Evaluation</h3>
          <p>
            CV scores are calculated using a mix of measurable factors (such as structure,
            readability, length, and use of action-oriented language) and AI-based assessment of
            content quality and relevance. The final score is a weighted combination of these factors.
          </p>

          <h3>Mock Interview Evaluation</h3>
          <p>
            Interview scores are based on three main areas: technical knowledge, communication, and
            confidence. Technical knowledge is assessed using AI, while communication and confidence
            are calculated using objective measures such as answer length, clarity, and language use.
          </p>
          <p>
            All scores and feedback are <strong>automatically generated</strong> and provided as
            guidance only. They are not definitive assessments of a user's abilities or professional
            performance.
          </p>
        </section>

        <section className="terms-section">
          <h2>10. User Responsibility and Reliance on AI</h2>
          <p>Users agree that:</p>
          <ul>
            <li>AI-generated suggestions should be used as <strong>guidance only</strong></li>
            <li>CareerSphere does <strong>not guarantee employment outcomes</strong></li>
            <li>Over-reliance on AI recommendations is at the user's own risk</li>
          </ul>
        </section>

        <section className="terms-section">
          <h2>11. No Legal or Immigration Advice</h2>
          <p>CareerSphere:</p>
          <ul>
            <li>Does <strong>not provide legal or immigration advice</strong></li>
            <li>Only provides informational references to publicly available government resources</li>
            <li>All references to visa sponsorship direct users to the official UK Government register of licensed sponsors</li>
          </ul>
          <p>
            The platform explicitly notes that it is a career support tool and not a source of legal
            guidance.
          </p>
        </section>

        <section className="terms-section">
          <h2>12. Data Security</h2>
          <p>CareerSphere takes reasonable measures to protect user data:</p>
          <ul>
            <li>Secure database access controls</li>
            <li>Encrypted password storage using industry-standard hashing algorithms</li>
            <li>Protection against unauthorised access</li>
          </ul>
          <p>
            However, no system is completely secure, and users share data at their own risk.
          </p>
        </section>

        <section className="terms-section">
          <h2>13. Intellectual Property</h2>
          <ul>
            <li>CareerSphere owns the platform design, features, and generated outputs (excluding user-uploaded content)</li>
            <li>Users retain ownership of their uploaded CVs and personal data</li>
            <li>External job listings and resources remain the property of their original owners</li>
          </ul>
        </section>

        <section className="terms-section">
          <h2>14. System Availability</h2>
          <p>CareerSphere aims to provide reliable service but:</p>
          <ul>
            <li>Does not guarantee uninterrupted or error-free operation</li>
            <li>May experience downtime, maintenance, or partial feature availability</li>
          </ul>
          <p>
            The system is designed to handle failures gracefully (e.g., showing partial results where
            possible).
          </p>
        </section>

        <section className="terms-section">
          <h2>15. Professional and Ethical Standards</h2>
          <p>
            CareerSphere is developed in line with professional standards such as those outlined by
            the British Computer Society (BCS). This includes:
          </p>
          <ul>
            <li>Protecting confidential information</li>
            <li>Preventing misuse of data</li>
            <li>Acting with integrity and responsibility</li>
            <li>Ensuring confidential information is not disclosed or used for personal gain except where required by law</li>
          </ul>
        </section>

        <section className="terms-section">
          <h2>16. Limitation of Liability</h2>
          <p>CareerSphere is not liable for:</p>
          <ul>
            <li>Job application outcomes</li>
            <li>Decisions made based on AI recommendations</li>
            <li>Errors, omissions, or outdated information in job listings or resources</li>
          </ul>
          <p>Use of the platform is at the user's own discretion and risk.</p>
        </section>

        <section className="terms-section">
          <h2>17. Changes to Terms</h2>
          <p>
            CareerSphere reserves the right to update these Terms and Conditions. Users will be
            notified of significant changes, and continued use of the platform constitutes acceptance
            of the updated terms.
          </p>
        </section>

        <section className="terms-section">
          <h2>18. Contact</h2>
          <p>
            For questions or concerns regarding these Terms, users can contact the CareerSphere
            support team.
          </p>
        </section>

        <div className="terms-footer">
          <a href="/" className="terms-back-link">← Back to CareerSphere</a>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;
