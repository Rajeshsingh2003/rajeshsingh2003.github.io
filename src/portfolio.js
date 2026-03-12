/* Change this file to get your personal Portfolio */

import splashAnimation from "./assets/lottie/splashAnimation";

// Splash Screen

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Download my resume",
  display: false
};

// Tech Stack
const techStack = {
  viewSkillBars: false,
  experience: []
};

// Big Projects
const bigProjects = {
  title: "Projects",
  subtitle: "Some major projects",
  projects: [],
  display: false
};

// Podcast Section
const podcastSection = {
  title: "Podcast",
  subtitle: "Podcast appearances",
  display: false
};

// Talks Section
const talkSection = {
  title: "Talks",
  subtitle: "Conference talks and presentations",
  talks: [],
  display: false
};
const splashScreen = {
  enabled: true,
  animation: splashAnimation,
  duration: 2000
};

// Twitter Section
const twitterDetails = {
  userName: "twitter",
  display: false
};

// Hireable
const isHireable = true;

// Open Source
const openSource = {
  showGithubProfile: true,
  display: false
};

// Blog Section
const blogSection = {
  title: "Blogs",
  subtitle: "Articles and tutorials",
  display: false
};

// Achievements
const achievementSection = {
  title: "Achievements",
  subtitle: "Achievements and Certifications",
  achievementsCards: [],
  display: false
};

// Work Experience Section
const workExperiences = {
  display: false,
  experience: []
};

// Illustration
const illustration = {
  animated: true
};

// Greeting
const greeting = {
  title: "Rajesh Singh",
  subTitle:
    "DevOps / Cloud Engineer passionate about building CI/CD pipelines, containerized deployments, and scalable cloud infrastructure.",
  resumeLink: "",
  githubProfile: "https://github.com/rajeshsingh2003",
  displayGreeting: true
};

// Social Media
const socialMediaLinks = {
  github: "https://github.com/rajeshsingh2003",
  linkedin: "https://linkedin.com/in/rajeshgill41",
  gmail: "mailto:rajeshgill634@gmail.com",
  display: true
};

// Skills
const skillsSection = {
  title: "Skills",
  subTitle: "DevOps, Cloud Infrastructure and Automation",
  skills: [
    "Build and automate CI/CD pipelines using Jenkins and Git",
    "Containerize applications using Docker",
    "Deploy and manage applications on Kubernetes clusters",
    "Design and deploy scalable infrastructure on AWS",
    "Infrastructure automation using Terraform",
    "Work with Linux servers and Bash scripting"
  ],
  softwareSkills: [
    { skillName: "AWS" },
    { skillName: "Docker" },
    { skillName: "Kubernetes" },
    { skillName: "Jenkins" },
    { skillName: "Terraform" },
    { skillName: "Git" },
    { skillName: "Linux" },
    { skillName: "Python" },
    { skillName: "Bash" }
  ],
  display: true
};

// Education
const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "Himachal Pradesh Technical University",
      subHeader: "BTech Computer Science and Engineering",
      duration: "Aug 2022 – May 2026 (Expected)"
    }
  ]
};

// Experience
const experience = {
  display: true,
  experience: [
    {
      role: "DevOps Intern",
      company: "Ziion Technology",
      date: "Jan 2026 – Present",
      desc: "Working with DevOps tools and cloud infrastructure.",
      descBullets: [
        "Containerized applications using Docker",
        "Built CI/CD pipelines using Jenkins and Git",
        "Deployed applications on AWS EC2 and configured VPC networking",
        "Practiced Kubernetes deployments using YAML configuration files"
      ]
    }
  ]
};

// Projects
const projectsHeader = {
  title: "Projects",
  description:
    "DevOps and Cloud projects demonstrating CI/CD automation, container orchestration, and cloud infrastructure."
};

const projects = {
  data: [
    {
      name: "AWS VPC Architecture",
      description:
        "Designed secure AWS infrastructure using VPC, public/private subnets, NAT Gateway and Application Load Balancer.",
      githubLink: "https://github.com/rajeshsingh2003"
    },
    {
      name: "Automated CI/CD Pipeline",
      description:
        "Built automated CI/CD pipeline using Jenkins, Docker, SonarQube, Nexus and AWS ECS.",
      githubLink: "https://github.com/rajeshsingh2003"
    },
    {
      name: "Kubernetes Application Deployment",
      description:
        "Deployed containerized applications on Kubernetes using YAML files and load balancer services.",
      githubLink: "https://github.com/rajeshsingh2003"
    }
  ],
  display: true
};

// Certifications
const certifications = {
  certifications: [
    {
      title: "AWS Certified Cloud Practitioner",
      subtitle: "Amazon Web Services"
    },
    {
      title: "Oracle Cloud Infrastructure Foundations Associate",
      subtitle: "Oracle Cloud"
    }
  ],
  display: true
};

// Contact
const contactInfo = {
  title: "Contact Me",
  subtitle: "Interested in DevOps / Cloud Engineer opportunities",
  email_address: "rajeshgill634@gmail.com"
};

// Export
export {
  splashScreen,
  illustration,
  greeting,
  socialMediaLinks,
  skillsSection,
  educationInfo,
  experience,
  projectsHeader,
  projects,
  certifications,
  contactInfo,
  isHireable,
  openSource,
  blogSection,
  achievementSection,
  workExperiences,
  twitterDetails,
  resumeSection,
  techStack,
  bigProjects,
  podcastSection,
  talkSection
};