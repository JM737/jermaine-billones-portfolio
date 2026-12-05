export const profile = {
  name: 'Jermaine D. Billones',
  role: 'Aspiring Software Engineer',
  location: 'Mandaluyong City, Philippines',
  email: 'jm.billones028@gmail.com',
  github: 'https://github.com/JM737',
  linkedin: 'https://www.linkedin.com/in/jermaine-billones-17a97a383',
  summary: 'Fourth-year Information Technology student building practical software, machine learning systems, and data-driven decision tools.',
};

export const projects = [
  {
    id: 'jru-policy-rag', title: 'JRU Student Handbook RAG Chatbot', category: 'AI & Deep Learning', featured: true, teamProject: true,
    overview: 'Answers student-policy questions using official JRU guides.',
    summary: 'A document-grounded chatbot that answers student-policy questions from official JRU handbooks and school guides, with a public Streamlit demo.',
    note: 'The public demo uses Groq-hosted GPT-OSS 20B. The paper reports results from the earlier Llama 3.1 8B experiment.',
    workflow: ['JRU handbooks and guides', 'Retrieve relevant passages', 'Generate a grounded answer'],
    skills: ['Python', 'RAG', 'ChromaDB', 'all-MiniLM-L6-v2', 'Groq API'],
    results: ['4 official JRU source documents', '19 evaluation questions', '399 responses across 7 chunking configurations'],
    repository: 'https://github.com/JM737/JRU-Student-Handbook-RAG',
    demo: 'https://undev-jru-rag-chatbot.streamlit.app/',
    paper: {
      label: 'Development and Chunking Optimization of a RAG-Based Chatbot for JRU Student Policy Information',
      preview: 'assets/projects/jru-policy-rag/paper-preview.png',
      pdf: 'assets/projects/jru-policy-rag/UnDev_Final_IEEE_Report.pdf',
    },
    evidence: [],
  },
  {
    id: 'egg-stakeholder-dss', title: 'Decision Support System for Poultry & Egg Stakeholders', category: 'Capstone Project', featured: true, teamProject: true,
    status: 'Capstone in progress',
    overview: 'QR farm reporting and dashboards for the Department of Agriculture.',
    summary: 'Developing a web-based decision support platform for poultry and egg stakeholders across CALABARZON. Farmers submit weekly production data through QR-enabled forms. Department of Agriculture executives use dashboards to monitor supply, prices, and risk.',
    skills: ['Decision Support', 'Data Analytics', 'Price Forecasting', 'QR Data Collection', 'Early-Warning Insights'],
    resultsLabel: 'Current scope',
    results: ['QR-enabled weekly farm production reporting', 'DA dashboard for supply and price monitoring', 'Risk forecasting and early-warning support'],
    evidence: [],
  },
  {
    id: 'retail-satisfaction-risk', title: 'Customer Satisfaction Risk Analytics', category: 'Business Analytics', featured: true, teamProject: true,
    overview: '299,725 transactions analyzed to prioritize customer outreach.',
    summary: 'A decision-support case study that turns nearly 300,000 retail transactions into customer-risk insights and a prioritized outreach plan.',
    skills: ['Python', 'Gradient Boosting', 'Data Cleaning', 'Dashboard Design', 'IEEE Writing'],
    results: ['299,725 modelling transactions', '0.693 test AUC', '73.9% recall', '43% capture in the highest-risk 30%'],
    paper: {
      label: 'Predicting and Prioritizing Dissatisfied Customers in Retail Transactions',
      preview: 'assets/projects/retail-satisfaction-risk/paper-preview.png',
      pdf: 'assets/projects/retail-satisfaction-risk/Group 7.1_IEEE_Billones_Cordova.pdf',
    },
    evidence: [],
  },
  {
    id: 'lifeline-app', title: 'LifeLine Emergency Response App', category: 'Software Development', featured: true, teamProject: true,
    overview: 'One-tap emergency alerts for Mandaluyong City. AppCon 2024 Top 60 finalist.',
    summary: 'A civic-tech mobile application for Mandaluyong City with one-tap emergency alerts and an AI-assisted emergency assessment.',
    skills: ['Mobile Development', 'Frontend Development', 'UI/UX', 'AI Integration'],
    results: ['AppCon 2024 Top 60 finalist'],
    paper: {
      label: 'LifeLine Research',
      preview: 'assets/projects/lifeline-app/paper-preview.png',
      pdf: 'assets/projects/lifeline-app/Lifeline Research.pdf',
    },
    evidence: [{ label: 'AppCon participation certificate', href: 'assets/certificates/appcon-2024-code-brew.jpg' }],
  },
];

export const credentials = [
  { id: 'java', title: 'Information Technology Specialist: Java', issuer: 'Certiport / CertNexus', date: 'November 27, 2024', type: 'Certification', category: 'Professional Certifications', skills: ['Java'], asset: 'assets/certificates/Java Certification.jpg' },
  { id: 'databases', title: 'Information Technology Specialist: Databases', issuer: 'Certiport / CertNexus', date: 'May 9, 2025', type: 'Certification', category: 'Professional Certifications', skills: ['Databases', 'SQL'], asset: 'assets/certificates/Database Certification.jpg' },
  { id: 'aws-cloud-practitioner', title: 'AWS Cloud Practitioner Essentials', issuer: 'AWS Training and Certification', date: 'February 18, 2026', type: 'Training', category: 'Cloud and AI Training', skills: ['Cloud Fundamentals'], asset: 'assets/certificates/AWS Cloud Practitioner Essentials.jpg' },
  { id: 'aws-technical', title: 'AWS Technical Essentials', issuer: 'AWS Training and Certification', date: 'February 19, 2026', type: 'Training', category: 'Cloud and AI Training', skills: ['AWS Services', 'Cloud Architecture'], asset: 'assets/certificates/Amazon Technical Essentials.jpg' },
  { id: 'aws-job-roles', title: 'Job Roles in the Cloud', issuer: 'AWS Training and Certification', date: 'February 19, 2026', type: 'Training', category: 'Cloud and AI Training', skills: ['Cloud Careers'], asset: 'assets/certificates/Job Roles in the Cloud.jpg' },
  { id: 'aws-ai-challenge', title: 'AWS AI Practitioner Challenge', issuer: 'Udacity with AWS', date: 'May 19, 2026', type: 'Training', category: 'Cloud and AI Training', skills: ['AI Fundamentals', 'AWS AI'], asset: 'assets/certificates/Learn the Latest Tech Skills; Advance Your Career _ Udacity_page-0001.jpg' },
  { id: 'asean-data-science', title: 'ASEAN Data Science Explorers Enablement Session', issuer: 'ASEAN Foundation / SAP', date: '2026', type: 'Workshop', category: 'Workshops and Leadership', skills: ['SAP Analytics Cloud', 'Data Analytics'], asset: 'assets/certificates/e-Certificate ASEAN Data Science Explorers 2026 Enablement Session Jermaine D. Billones._page-0001.jpg' },
  { id: 'prompt-engineering', title: 'AI for Impact: Prompt Engineering Workshop', issuer: 'Cognizant Outreach', date: 'September 19, 2025', type: 'Workshop', category: 'Workshops and Leadership', skills: ['Prompt Engineering', 'Responsible AI'], asset: 'assets/certificates/Cognizant Workshop.jpg' },
  { id: 'interface-mentor', title: 'Interface Design Workshop Mentor Recognition', issuer: 'Jose Rizal University', date: 'February 7, 2025', type: 'Recognition', category: 'Workshops and Leadership', skills: ['Mentoring', 'Interface Design', 'Prototyping'], asset: 'assets/certificates/BillonesJermaineCertificate.jpg' },
  { id: 'wadhwani-job-ready', title: 'Job Ready: Employability Skills - Basic', issuer: 'Wadhwani Foundation', date: 'October 31, 2025', type: 'Training', category: 'Career Development', skills: ['Employability Skills'], asset: 'assets/certificates/Wadhwani Foundation Certificate - Final.jpg' },
  { id: 'appcon-code-brew', title: 'AppCon 2024: Code Brew Team Participation', issuer: 'OTIS Japan Inc.', date: 'June 28, 2025', type: 'Participation', category: 'Workshops and Leadership', skills: ['Application Development', 'AI', 'IoT'], asset: 'assets/certificates/appcon-2024-code-brew.jpg' },
];

