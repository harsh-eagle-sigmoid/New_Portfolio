const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Skills",
    link: "#skills",
  },
  {
    name: "Testimonials",
    link: "#testimonials",
  },
];

const words = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

const counterItems = [
  { value: 15, suffix: "+", label: "Years of Experience" },
  { value: 200, suffix: "+", label: "Satisfied Clients" },
  { value: 108, suffix: "+", label: "Completed Projects" },
  { value: 90, suffix: "%", label: "Client Retention Rate" },
];

const logoIconsList = [
  {
    imgPath: "/images/logos/company-logo-1.png",
  },
  {
    imgPath: "/images/logos/company-logo-2.png",
  },
  {
    imgPath: "/images/logos/company-logo-3.png",
  },
  {
    imgPath: "/images/logos/company-logo-4.png",
  },
  {
    imgPath: "/images/logos/company-logo-5.png",
  },
  {
    imgPath: "/images/logos/company-logo-6.png",
  },
  {
    imgPath: "/images/logos/company-logo-7.png",
  },
  {
    imgPath: "/images/logos/company-logo-8.png",
  },
  {
    imgPath: "/images/logos/company-logo-9.png",
  },
  {
    imgPath: "/images/logos/company-logo-10.png",
  },
  {
    imgPath: "/images/logos/company-logo-11.png",
  },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Quality Focus",
    desc: "Delivering high-quality results while maintaining attention to every detail.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Reliable Communication",
    desc: "Keeping you updated at every step to ensure transparency and clarity.",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    desc: "Making sure projects are completed on schedule, with quality & attention to detail.",
  },
];

const techStackImgs = [
  {
    name: "React Developer",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "Python Developer",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "Backend Developer",
    imgPath: "/images/logos/FastAPI-Logo.png",
  },
  {
    name: "Interactive Developer",
    imgPath: "/images/logos/FastAPI-Logo.png",
  },
  {
    name: "Project Manager",
    imgPath: "/images/logos/Docker-Logo.png",
  },
];

const techStackIcons = [
  {
    name: "React Developer",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Python Developer",
    modelPath: "/models/python-transformed.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "Backend Developer",
    modelPath: "models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "GIT",
    modelPath: "/models/1.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "DevOps",
    modelPath: "/models/1661752955.glb",
    scale: 9,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const expCards = [
  {
    review: "Harshal brought creativity and technical expertise to the team, significantly improving our frontend performance. His work has been invaluable in delivering faster experiences.",
    imgPath: "/images/exp1.png",
    logoPath: "/images/logo1.png",
    title: "Customer Churn Prediction",
    date: "Dec 2025 - Present",
    responsibilities: [
      "Customer Churn Prediction is a machine learning project that identifies customers likely to leave a service based on their past behavior and usage data.",
      "It uses data preprocessing and predictive models to analyze patterns that lead to churn.",
      "The results help businesses take proactive actions to retain customers and reduce revenue loss.",
    ],
  },
  {
    review: "I have in-depth knowledge of AWS, covering both core and advanced services, including compute (EC2, Lambda), storage (S3, EBS), databases (RDS, DynamoDB), and networking (VPC, Route 53, CloudFront).",
    imgPath: "/images/exp2.png",
    logoPath: "/images/logo2.png",
    title: "AI-interview-Assitant",
    date: "Dec 2025 - Dec 2025",
    responsibilities: [
      "This project is an AI interview assistant built using LangChain to manage prompts and conversation flow.",
      "It uses Groq’s LLM API for fast and accurate AI responses and Streamlit for a simple interactive web interface.",
      "The application is deployed on Streamlit Cloud, making it accessible online without backend server setup.",
    ],
  },
  {
    review: "I have in-depth knowledge of Docker, covering both fundamental and advanced concepts such as Docker architecture, images, containers, volumes, and networking. I am experienced with building optimized Dockerfiles, multi-stage builds, Docker Compose for multi-container applications, and managing environment variables and secrets securely.",
    imgPath: "/images/exp3.png",
    logoPath: "/images/logo3.png",
    title: "Cloud Based Login page",
    date: "Nov 2025 - Dec 2025 ",
    responsibilities: [
      "This project uses AWS Cognito and Azure Active Directory to provide secure, role-based authentication and single sign-on (SSO) for users.",
      "The application is containerized and orchestrated using Kubernetes, ensuring scalability, high availability, and efficient resource management",
      "It is deployed on AWS EKS, enabling reliable cloud-native deployment with automated scaling and monitoring.",
    ],
  },
];

const expLogos = [
  {
    name: "logo1",
    imgPath: "/images/logo1.png",
  },
  {
    name: "logo2",
    imgPath: "/images/logo2.png",
  },
  {
    name: "logo3",
    imgPath: "/images/logo3.png",
  },
];

const testimonials = [
  {
    name: "Tejas Rathod",
    mentions: "@tejasrathod",
    review:
      "I can’t say enough good things about Adrian. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.",
    imgPath: "/images/client1.png",
  },
  {
    name: "Pranjal tiwari",
    mentions: "@pt",
    review:
      "Working with harshal was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.",
    imgPath: "/images/client3.png",
  },
  {
    name: "Aniket Bharte",
    mentions: "@aniket",
    review:
      "Collaborating with Harshal was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Harshal's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    imgPath: "/images/client2.png",
  },
  {
    name: "Prabel P",
    mentions: "@pp",
    review:
      "Harshal was a pleasure to work with. He turned our outdated website into a fresh, intuitive platform that’s both modern and easy to navigate. Fantastic work overall.",
    imgPath: "/images/client5.png",
  },
  {
    name: "aditya rathod",
    mentions: "@adityarathod",
    review:
      "harshal’s expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He’s a true professional!",
    imgPath: "/images/client4.png",
  },
  {
    name: "Srikant Ghosh",
    mentions: "@srikantg",
    review:
      "Harshal was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend and backend dev are top-notch.",
    imgPath: "/images/client6.png",
  },
];

const socialImgs = [
  {
    name: "insta",
    imgPath: "/images/insta.png",
  },
  {
    name: "fb",
    imgPath: "/images/fb.png",
  },
  {
    name: "x",
    imgPath: "/images/x.png",
  },
  {
    name: "linkedin",
    imgPath: "/images/linkedin.png",
  },
];

export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  testimonials,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};
