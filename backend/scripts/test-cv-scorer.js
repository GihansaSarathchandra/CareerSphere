const { calculateDeterministicScore } = require('../utils/cvScorer');

const mockCvText = `
John Doe
Email: john.doe@example.com
Phone: (123) 456-7890
LinkedIn: linkedin.com/in/johndoe

Summary
Experienced Software Engineer with a passion for building scalable web applications.

Experience
Senior Software Engineer | Tech Corp | 2020 - Present
- Led the development of a high-traffic e-commerce platform.
- Improved system performance by 30% through caching strategies.
- Managed a team of 5 developers and delivered projects on time.
- Engineered a new microservices architecture using Node.js and AWS.

Education
Bachelor of Science in Computer Science | State University | 2016 - 2020

Skills
JavaScript, Node.js, React, AWS, MongoDB, SQL, Git, Docker

Projects
Personal Portfolio: Developed a React-based portfolio to showcase projects.
E-commerce Bot: Built a telegram bot for automated orders.
`;

const poorCvText = `
John Doe
I want a job. I know computers.
`;

console.log("--- Testing Good CV ---");
const goodResult = calculateDeterministicScore(mockCvText);
console.log(JSON.stringify(goodResult, null, 2));

console.log("\n--- Testing Poor CV ---");
const poorResult = calculateDeterministicScore(poorCvText);
console.log(JSON.stringify(poorResult, null, 2));
