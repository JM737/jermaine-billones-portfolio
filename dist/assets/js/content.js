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
    id: 'retail-satisfaction-risk', title: 'Customer Satisfaction Risk Analytics', category: 'Business Analytics', featured: true, teamProject: true,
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
    id: 'education-rag', title: 'Document-Grounded Education RAG Assistant', category: 'Deep Learning', featured: true, teamProject: false,
    summary: 'A two-stage retrieval-augmented question-answering system that indexes educational PDFs and answers from retrieved evidence.',
    skills: ['Python', 'FAISS', 'all-MiniLM-L6-v2', 'Groq API', 'Prompt Engineering'],
    results: ['26-page source processed', '61 searchable chunks', '384-dimensional embeddings', 'Top-3 retrieval with page metadata'],
    paper: {
      label: 'A Document-Grounded Question-Answering System Using Retrieval-Augmented Generation',
      preview: 'assets/projects/education-rag/paper-preview.png',
      pdf: 'assets/projects/education-rag/BillonesJermaine_IEEE_Report_Education_RAG.pdf',
    },
    evidence: [],
  },
  {
    id: 'model-fine-tuning', title: 'Multiclass Model Fine-Tuning', category: 'Machine Learning', featured: true, teamProject: false,
    summary: 'A comparison of multinomial logistic regression and support vector machines for chemical-profile classification.',
    skills: ['Scikit-learn', 'SVM', 'Logistic Regression', 'GridSearchCV', 'StandardScaler'],
    results: ['80/20 stratified split', '99.29% peak test accuracy', '0.985 Cohen’s kappa'],
    paper: {
      label: 'Finetuning Multinomial Logistic Regression and Support Vector Machine for Comparison Analysis',
      preview: 'assets/projects/model-fine-tuning/paper-preview.png',
      pdf: 'assets/projects/model-fine-tuning/ExerPTF2ModelFineTuning_BillonesJermaine.pdf',
    },
    evidence: [],
  },
  {
    id: 'knn-iris', title: 'KNN Classification with the Iris Dataset', category: 'Machine Learning', teamProject: false,
    summary: 'An exploration of how different neighbor values affect KNN classification, performance metrics, and confusion matrices.',
    skills: ['Python', 'KNN', 'Scikit-learn', 'Matplotlib'],
    results: ['Three-class Iris classification', 'Performance and confusion-matrix analysis'],
    paper: {
      label: 'Integrating KNN Algorithm in Public Domain',
      preview: 'assets/projects/knn-iris/paper-preview.png',
      pdf: 'assets/projects/knn-iris/PT-P2-BILLONES_JERMAINE.pdf',
    },
    evidence: [],
  },
  {
    id: 'data-cleaning', title: 'Impact of Data Cleaning on Model Performance', category: 'Machine Learning', teamProject: false,
    summary: 'A controlled comparison of raw and processed datasets using a cleaning pipeline for outliers, missing values, and inconsistent text.',
    skills: ['Pandas', 'Data Cleaning', 'KNN', 'Preprocessing'],
    results: ['Baseline and optimized runs compared', 'Cleaned data reduced prediction confusion'],
    paper: {
      label: 'Impact of Data Cleaning to Predictive Model Performance',
      preview: 'assets/projects/data-cleaning/paper-preview.png',
      pdf: 'assets/projects/data-cleaning/_BIILLONES_WW2-datacleaning.pdf',
    },
    evidence: [],
  },
  {
    id: 'fitness-regression', title: 'Fitness Prediction with Linear Regression', category: 'Machine Learning', teamProject: false,
    summary: 'A healthcare analytics study comparing simple and multiple linear regression after a full preprocessing pipeline.',
    paper: {
      label: 'Applying Linear Regression and Multiple Linear Regression Algorithm in Real-World Data',
      preview: 'assets/projects/fitness-regression/paper-preview.png',
      pdf: 'assets/projects/fitness-regression/Report.pdf',
    },
    skills: ['Linear Regression', 'Feature Selection', 'Correlation Analysis', 'One-Hot Encoding'], results: ['2,000 synthetic records', 'MLR R² of 0.33'], evidence: [],
  },
  {
    id: 'mental-health-risk', title: 'Mental Health Risk Classification', category: 'Machine Learning', teamProject: false,
    summary: 'A logistic-regression study that merges public mental-health datasets and examines threshold selection and cross-validation.',
    skills: ['Logistic Regression', 'K-Fold Cross-Validation', 'Threshold Tuning', 'Data Integration'], results: ['Seven source datasets examined', '73.17% accuracy at the 0.5 threshold'], evidence: [],
  },
  {
    id: 'nlp-concepts', title: 'Natural Language Processing Concepts', category: 'Deep Learning', teamProject: false,
    summary: 'A practical study of preprocessing, tokenization, TF-IDF, generation controls, document analysis, and model guardrails.',
    skills: ['NLP', 'TF-IDF', 'Tokenization', 'Prompt Parameters'], results: ['Text summarization tested', 'Guardrails and generation controls evaluated'], evidence: [],
  },
  {
    id: 'customer-support-ocr', title: 'Deep Learning for Customer Support', category: 'Deep Learning', teamProject: false,
    summary: 'A customer-support text classifier trained to identify positive, negative, and urgent messages, including ambiguous stress tests.',
    skills: ['Neural Networks', 'Text Classification', 'Model Retraining', 'Error Analysis'], results: ['75% baseline accuracy', '80% accuracy on complex inputs after retraining'], evidence: [],
  },
  {
    id: 'neural-network-optimization', title: 'Neural Network Optimization and Transparency', category: 'Deep Learning', teamProject: false,
    summary: 'A systematic investigation of dataset diversity and hyperparameters across learning rates, optimizers, batch sizes, layers, activations, and dropout.',
    skills: ['Neural Networks', 'Hyperparameter Tuning', 'Regularization', 'Loss-Curve Analysis'],
    results: ['64.69% validation accuracy', '58.98% F1-score in the optimized run'],
    paper: {
      label: 'Impact of Data Diversity on Neural Network Performance',
      preview: 'assets/projects/neural-network-optimization/paper-preview.png',
      pdf: 'assets/projects/neural-network-optimization/JERMAINE_IEEE_Report.pdf',
    },
    evidence: [],
  },
  {
    id: 'literacy-rag', title: 'Retrieval-Grounded Literacy Assistant', category: 'Deep Learning', teamProject: false,
    summary: 'A RAG pipeline grounded in literacy learning documents, evaluated for hallucination and fallback behavior.',
    skills: ['ChromaDB', 'Sentence Embeddings', 'Chunking', 'Hallucination Analysis'],
    results: ['80% grounded response rate', '20% observed hallucination rate', 'Top-k retrieval of 3–5'],
    paper: {
      label: 'Hallucination Analysis of a Retrieval-Grounded Educational Literacy Assistant',
      preview: 'assets/projects/literacy-rag/paper-preview.png',
      pdf: 'assets/projects/literacy-rag/PT-M1-RAG_BILLONES.pdf',
    },
    evidence: [],
  },
  {
    id: 'jru-policy-rag', title: 'JRU Policy Information RAG Chatbot', category: 'Deep Learning', teamProject: true,
    summary: 'A locally executed RAG chatbot that answers JRU student-policy questions from official university documents and compares chunking configurations.',
    skills: ['Python', 'RAG', 'ChromaDB', 'all-MiniLM-L6-v2', 'Llama 3.1'],
    results: ['4 official source documents', '19 evaluation questions', '7 chunking configurations', '399 measured responses'],
    paper: {
      label: 'Development and Chunking Optimization of a RAG-Based Chatbot for JRU Student Policy Information',
      preview: 'assets/projects/jru-policy-rag/paper-preview.png',
      pdf: 'assets/projects/jru-policy-rag/UnDev_Final_IEEE_Report.pdf',
    },
    evidence: [{ label: 'Research proposal PDF', href: 'assets/projects/jru-policy-rag/WW-M2-Proposal_UnDev.pdf' }],
  },
  {
    id: 'lifeline-app', title: 'LifeLine Emergency Response App', category: 'Software Development', teamProject: true,
    summary: 'A civic-tech mobile application for Mandaluyong City with one-tap police alerts and an AI emergency-assessment chatbot.',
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

