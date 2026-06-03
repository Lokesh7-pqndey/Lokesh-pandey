import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import PDFDocument from 'pdfkit';

// Resolve __dirname in ES Modules context
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function generatePDF() {
  const publicDir = path.resolve(__dirname, 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const destPath = path.join(publicDir, 'Lokesh_Pandey_Resume.pdf');
  const doc = new PDFDocument({
    size: 'A4',
    margins: { top: 40, bottom: 40, left: 45, right: 45 }
  });

  const writeStream = fs.createWriteStream(destPath);
  doc.pipe(writeStream);

  // Styling Helpers
  const primaryColor = '#1e293b'; // Slate 800 (very dark)
  const accentColor = '#475569';  // Slate 600
  const lightAccent = '#64748b';   // Slate 500
  const dividerColor = '#cbd5e1';  // Slate 300

  // Title / Name block
  doc
    .fillColor(primaryColor)
    .font('Helvetica-Bold')
    .fontSize(22)
    .text('LOKESH PANDEY', { align: 'center' })
    .moveDown(0.2);

  // Subtitle / Subtext block
  doc
    .fillColor(accentColor)
    .font('Helvetica')
    .fontSize(9.5)
    .text('Data Analyst | Operations & Retail Analytics | SQL • Power BI • Python • FastAPI • MongoDB', { align: 'center' })
    .moveDown(0.3);

  doc
    .fillColor(lightAccent)
    .fontSize(8.5)
    .font('Helvetica')
    .text('pandeylokesh87@gmail.com   |   +91-9456382363   |   Udham Singh Nagar, Uttarakhand', { align: 'center' })
    .text('linkedin.com/in/lokesh-pandey-2265b5218   |   lokeshpandey-portfolio.netlify.app   |   github.com/Lokesh7-pqndey', { align: 'center' })
    .moveDown(1.2);

  // Helper for Section Headers
  function addSectionHeader(title: string) {
    doc
      .fillColor(primaryColor)
      .font('Helvetica-Bold')
      .fontSize(11)
      .text(title.toUpperCase())
      .moveDown(0.2);

    // Write a thin divider line under section header
    doc
      .strokeColor(dividerColor)
      .lineWidth(0.8)
      .moveTo(45, doc.y)
      .lineTo(550, doc.y)
      .stroke()
      .moveDown(0.6);
  }

  // Helper for bullet list
  function addBullet(text: string) {
    const bullet = '• ';
    doc
      .fillColor(accentColor)
      .font('Helvetica')
      .fontSize(9)
      .text(bullet, { continued: true })
      .text(text, { align: 'justify', paragraphGap: 3.5 });
  }

  // --- 1. PROFESSIONAL SUMMARY ---
  addSectionHeader('Professional Summary');
  doc
    .fillColor(accentColor)
    .font('Helvetica')
    .fontSize(9)
    .text(
      'Operations professional with 4+ years at Reliance Retail managing data-intensive retail operations across 1,000+ SKUs, actively transitioning into a Data Analyst role. Hands-on expertise in SQL, Python, Power BI, MongoDB, and FastAPI built through a certified Data Science program (OdinSchool) and a Data Science with AI internship (Labmentix). Skilled at applying analytical thinking to real business problems — from inventory variance reduction to building ML pipelines at 84.68% accuracy. Completed industry simulations with BCG, Deloitte, and Tata iQ. Bridges the gap between operational experience and data-driven decision-making.',
      { align: 'justify', paragraphGap: 12 }
    )
    .moveDown(0.8);

  // --- 2. TECHNICAL SKILLS ---
  addSectionHeader('Technical Skills');
  const skills = [
    { label: 'Languages & DB', val: 'Python (Pandas, NumPy, scikit-learn), SQL (Joins, CTEs, Window Functions, Stored Procedures), MongoDB (Aggregation, Sharding, Replication)' },
    { label: 'Visualisation', val: 'Power BI (DAX, KPI Dashboards, Drill-through), Excel (Pivot Tables, Advanced Charts), Matplotlib, Seaborn' },
    { label: 'Stats & Analytics', val: 'Hypothesis Testing, A/B Testing, t/z/chi-square, ANOVA, Bayesian Inference, Regression, EDA, Outlier Detection, Cohort & Funnel Analysis' },
    { label: 'ML & Modelling', val: 'Feature Engineering, Ensemble Methods, Cross-validation, Predictive Modelling, EDA Pipelines' },
    { label: 'APIs & Tools', val: 'FastAPI (Auth, Middleware, Validation, Testing), Git, Jupyter, VS Code' },
    { label: 'Business Skills', val: 'Campaign Analytics, Inventory Analytics, Root Cause Analysis, Attribution Modelling, Executive Reporting' }
  ];

  skills.forEach(s => {
    doc
      .fillColor(primaryColor)
      .font('Helvetica-Bold')
      .fontSize(8.5)
      .text(s.label.padEnd(20, ' '), { continued: true })
      .fillColor(accentColor)
      .font('Helvetica')
      .fontSize(8.5)
      .text(`  ${s.val}`, { paragraphGap: 4.5 });
  });
  doc.moveDown(1.2);

  // --- 3. PROFESSIONAL EXPERIENCE ---
  addSectionHeader('Professional Experience');

  // Job 1
  doc
    .fillColor(primaryColor)
    .font('Helvetica-Bold')
    .fontSize(10)
    .text('Departmental Operations Executive', { continued: true })
    .fillColor(accentColor)
    .font('Helvetica')
    .fontSize(10)
    .text('  · Reliance Retail', { continued: true })
    .fillColor(lightAccent)
    .fontSize(9)
    .text('  |  Oct 2021 – Present', { align: 'right' });

  doc
    .fillColor(lightAccent)
    .font('Helvetica-Oblique')
    .fontSize(8)
    .text('Rudrapur, Uttarakhand')
    .moveDown(0.4);

  addBullet('Managed and analysed data across 1,000+ SKUs — tracking stock movement, sales velocity, and inventory health; applied root cause analysis to identify inefficiencies, resulting in a 15% reduction in stock variance and improved shelf availability.');
  addBullet('Built and maintained Power BI dashboards and Excel reports for department heads — tracking weekly/monthly KPIs, sales trends, stock movement, and operational performance, replacing manual reporting and cutting turnaround time significantly.');
  addBullet('Performed data cleansing and validation across multi-source datasets, ensuring accuracy and consistency in business reporting used for procurement and staffing decisions.');
  addBullet('Collaborated with cross-functional teams (supply chain, sales, operations) to define reporting requirements and streamline data workflows — translating complex data into clear, actionable insights for senior leadership.');

  doc.moveDown(0.8);

  // Job 2
  doc
    .fillColor(primaryColor)
    .font('Helvetica-Bold')
    .fontSize(10)
    .text('Data Science with AI Intern', { continued: true })
    .fillColor(accentColor)
    .font('Helvetica')
    .fontSize(10)
    .text('  · Labmentix Private Limited', { continued: true })
    .fillColor(lightAccent)
    .fontSize(9)
    .text('  |  Sep 2025 – Mar 2026', { align: 'right' });

  doc
    .fillColor(lightAccent)
    .font('Helvetica-Oblique')
    .fontSize(8)
    .text('Remote')
    .moveDown(0.4);

  addBullet('Developed and iterated ML models on large datasets — applied feature engineering and ensemble methods to improve predictive accuracy by 20% over baseline models.');
  addBullet('Performed end-to-end EDA across multiple business problem sets, delivering structured insights and visual reports to cross-functional stakeholders within agreed timelines.');
  addBullet('Researched and synthesised emerging AI/ML technologies into business-ready recommendations for leadership, supporting strategic planning for data product development.');

  // Add Page Break for Projects & Education
  doc.addPage();

  doc
    .fillColor(primaryColor)
    .font('Helvetica-Bold')
    .fontSize(16)
    .text('LOKESH PANDEY', { align: 'center' })
    .moveDown(0.8);

  // --- 4. ANALYTICS PROJECTS ---
  addSectionHeader('Analytics Projects');

  // Project 1
  doc
    .fillColor(primaryColor)
    .font('Helvetica-Bold')
    .fontSize(10)
    .text('Telecom Customer Churn Prediction', { continued: true })
    .fillColor(lightAccent)
    .font('Helvetica-Oblique')
    .fontSize(8.5)
    .text('  |  Python • scikit-learn • Pandas • Ensemble Methods', { align: 'right' })
    .moveDown(0.3);

  addBullet('Why: Telecom companies lose significant revenue to customer churn. The goal was to predict which customers are at risk of leaving before they actually do, enabling proactive retention action.');
  addBullet('How: Built an end-to-end ML pipeline on 7,000+ customer records. Performed EDA to identify churn drivers (contract type, tenure, monthly charges). Engineered features, handled class imbalance, and trained 7 classifiers with 5-fold cross-validation, then combined them into a soft-voting ensemble.');
  addBullet('Insight & Outcome: Achieved 84.68% accuracy. Found that month-to-month contract customers with high monthly charges had the highest churn risk — insight that can directly inform targeted retention offers and contract incentive strategies.');

  doc.moveDown(0.8);

  // Project 2
  doc
    .fillColor(primaryColor)
    .font('Helvetica-Bold')
    .fontSize(10)
    .text('Wonderland Sales Analytics', { continued: true })
    .fillColor(lightAccent)
    .font('Helvetica-Oblique')
    .fontSize(8.5)
    .text('  |  SQL • Power BI • DAX', { align: 'right' })
    .moveDown(0.3);

  addBullet('Why: Business leadership lacked a unified view of multi-year sales performance — decisions on product strategy and customer targeting were being made without data visibility.');
  addBullet('How: Consolidated and cleaned multi-year sales datasets using complex SQL (joins, CTEs, window functions). Built interactive Power BI dashboards with DAX measures covering revenue trends, customer segmentation, product profitability, and return rate analysis.');
  addBullet('Insight & Outcome: Surfaced top-performing product categories and identified high-return segments causing revenue leakage — providing leadership with a single dashboard to drive stock, pricing, and marketing decisions.');

  doc.moveDown(0.8);

  // Project 3
  doc
    .fillColor(primaryColor)
    .font('Helvetica-Bold')
    .fontSize(10)
    .text('Swiggy Sales Analytics', { continued: true })
    .fillColor(lightAccent)
    .font('Helvetica-Oblique')
    .fontSize(8.5)
    .text('  |  Excel • Pivot Tables • KPI Dashboards', { align: 'right' })
    .moveDown(0.3);

  addBullet('Why: Food delivery demand is highly seasonal and category-driven. Management needed a clear view of what sells, when, and why — without relying on raw data exports.');
  addBullet('How: Designed pivot-table-driven dashboards tracking monthly revenue by category, demand trends by time period, and restaurant level performance. Built a KPI hierarchy structure for easy executive reading.');
  addBullet('Insight & Outcome: Revealed that weekend demand spikes for certain cuisine categories were being under-served due to inventory constraints — an actionable insight for supply planning and targeted promotional campaigns.');

  doc.moveDown(1.2);

  // --- 5. CERTIFICATIONS ---
  addSectionHeader('Certifications');
  const certs = [
    'Certified Data Science Professional — OdinSchool · Oct 2025 · Credential ID: ODIN1005371',
    'Tata — Data Visualisation: Empowering Business with Effective Insights — Job Simulation · Forage',
    'BCG — Introduction to Data for Decision Makers — Job Simulation · Forage',
    'Data Analytics Job Simulation — Deloitte · Forage',
    'Markets Quantitative Analysis (MQA) Job Simulation — Forage'
  ];
  certs.forEach(c => addBullet(c));
  doc.moveDown(1.2);

  // --- 6. EDUCATION ---
  addSectionHeader('Education');

  const edu = [
    { deg: 'Certified Data Science Professional', inst: 'OdinSchool', date: 'Apr 2025 – Oct 2025' },
    { deg: 'Bachelor of Business Management (BBM)', inst: 'Swami Vivekanand Institute of Management Science & Technology', date: '2017 – 2020  |  GPA: 7.0/10' },
    { deg: 'Diploma in Pharmacy', inst: 'Govt. Polytechnic College, Dehradun', date: '2014 – 2016  |  GPA: 8.0/10' }
  ];

  edu.forEach(e => {
    doc
      .fillColor(primaryColor)
      .font('Helvetica-Bold')
      .fontSize(9.5)
      .text(e.deg, { continued: true })
      .fillColor(accentColor)
      .font('Helvetica')
      .text(`  |  ${e.inst}`, { continued: true })
      .fillColor(lightAccent)
      .fontSize(8.5)
      .text(` (${e.date})`, { align: 'right' });
  });

  doc.end();
  console.log('PDF Resume successfully generated inside /public');
}

generatePDF();
