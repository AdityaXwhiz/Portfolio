export const SITE_CONFIG = {
  name: "Aditya Singh",
  shortName: "AS",
  role: "Full-Stack Developer",
  headlineTitle: "Full-Stack Developer | AWS Certified Solutions Architect – Associate",
  positioning:
    "Full-stack developer building distributed booking and payment systems with measured reliability: concurrency control, idempotent payments, Saga workflows, and queue-based processing load-tested with k6. AWS Certified Solutions Architect – Associate; integrates LLMs (Gemini) into user-facing products.",
  location: "Greater Noida, India",
  availability: {
    active: true,
    label: "Available for work",
    detail: "Open to backend & full-stack software engineering internships",
  },
  email: "adi9919977332@gmail.com",
  resumeUrl: "/resume.pdf",
  resumeFileName: "Aditya-Singh-Resume.pdf",
  resumePreviewImage: "/images/resume-preview.png",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://adityasingh.dev",
  portraitPath: "/images/aditya-portrait.jpg",
  social: {
    github: "https://github.com/AdityaXwhiz",
    githubHandle: "AdityaXwhiz",
    linkedin: "https://www.linkedin.com/in/aditya-singh-628082322/",
    leetcode: "https://leetcode.com/u/AdityaXwhiz",
    leetcodeHandle: "AdityaXwhiz",
  },
  education: {
    degree: "B.Tech, Computer Science",
    institution: "Bennett University, Greater Noida",
    cgpa: "9.04 / 10",
    period: "Aug 2024 — May 2028",
    priorSchool: "Patanjali Rishikul, Prayagraj (2023)",
  },
  certifications: [
    {
      title: "AWS Certified Solutions Architect – Associate",
      shortTitle: "Solutions Architect – Associate",
      issuer: "Amazon Web Services",
      credentialUrl:
        "https://www.credly.com/badges/c778bb01-dc4e-4659-89ae-c331aeedf542/public_url",
    },
    {
      title: "AWS Certified Cloud Practitioner",
      shortTitle: "Cloud Practitioner",
      issuer: "Amazon Web Services",
      credentialUrl:
        "https://www.credly.com/badges/3efb3e4c-cfaf-4ed0-9899-573a90a359b9/public_url",
    },
  ],
  leetcode: {
    totalSolved: "170+",
    easy: 117,
    medium: 60,
    language: "Java",
    contestRating: "1,450",
  },
} as const;
