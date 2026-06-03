/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Project, SkillCategory, ExperienceItem, EducationItem, CertificationItem } from './types';

// Structured Profile Content for Lokesh Pandey
export const PROJECTS: Project[] = [
  {
    id: "amazon-sales",
    title: "Amazon Sales Analytics Dashboard",
    category: "Business Intelligence",
    description: "An advanced sales intelligence model designed to ingest mass transaction streams and reveal seasonal growth channels. Integrates sales performance KPIs, profitability trackers, and item catalog velocities to empower commercial owners with near-instant decisions.",
    tech: ["Power BI", "SQL", "DAX", "Excel", "Data Modeling"],
    metrics: [
      { label: "Revenue Analyzed", value: "$4.2M+" },
      { label: "Reporting Latency Reduction", value: "35%" },
      { label: "Margin Leakage Resolved", value: "8.4%" }
    ],
    keyFindings: [
      "Discovered that Q4 consumer electronics margins were being heavily diluted by unoptimized bundled promotions, saving $14k in marketing expense.",
      "Engineered automated DAX measures for Year-over-Year (YoY) cumulative sales velocity across different warehouse classes.",
      "Derived optimum basket frequency indices indicating high affinity between kitchen appliances and home decor segments."
    ],
    githubUrl: "https://github.com/lokeshpandey",
    demoUrl: "#demo"
  },
  {
    id: "wonderland-sales",
    title: "Wonderland Sales Analytics Model",
    category: "Data Wrangling & Exploration",
    description: "End-to-end exploratory data analysis focusing on retail operations, stock turns, and price elasticities. Merges legacy Point of Sale (POS) sheets to calculate optimal replenishment schedules and minimize storage overhead.",
    tech: ["Python", "Pandas", "Matplotlib", "Seaborn", "Jupyter"],
    metrics: [
      { label: "SKUs Tracked", value: "1,200+" },
      { label: "Holding Costs Optimized", value: "18%" },
      { label: "Stockout Frequency", value: "-24%" }
    ],
    keyFindings: [
      "Revealed that 42% of slow-moving inventory held in sub-optimal aisles was responsible for holding cost leakage.",
      "Built dynamic safety-stock calculations based on supplier lead times, eliminating extreme stockout cycles during high-demand weekends.",
      "Generated clustering metrics segmenting inventory classes into high-priority (Class A) and bulk/automated dispatch (Class C)."
    ],
    githubUrl: "https://github.com/lokeshpandey",
    demoUrl: "#demo"
  },
  {
    id: "swiggy-analytics",
    title: "Swiggy Order Demand Insights",
    category: "Geospatial & Trend Analysis",
    description: "Multi-layered demand modeling tracking food order distributions, customer order frequencies, and peak service hours across urban clusters. Focuses on delivery operational pipelines and user cohort retention.",
    tech: ["Python", "SQL", "Tableau", "Time Series Analysis"],
    metrics: [
      { label: "Orders Ingested", value: "480k+" },
      { label: "Peak Load Accuracy", value: "91%" },
      { label: "Delivery Lead Optimization", value: "4.8m" }
    ],
    keyFindings: [
      "Map overlays illustrated a hyper-concentration of high-order values around commercial business districts strictly between 11:30 AM and 1:30 PM.",
      "Identified that average user re-order intervals fell by 20% when restaurant preparation times were optimized down to a 15-minute threshold.",
      "Designed a light forecast layer charting seasonal order surges corresponding to monsoon weekend schedules."
    ],
    githubUrl: "https://github.com/lokeshpandey",
    demoUrl: "#demo"
  },
  {
    id: "netflix-content",
    title: "Netflix Content & Catalog Strategy",
    category: "Strategic Market Analysis",
    description: "A metadata audit exploring genre densities, production geographies, and launch frequencies on the Netflix platform. Aims to guide budget allocations based on local-language content expansion trends.",
    tech: ["SQL", "Python", "Plotly", "Web Scraping"],
    metrics: [
      { label: "Catalog Metadata Points", value: "12,500+" },
      { label: "International Content Trend", value: "+38%" },
      { label: "Inferred Content Life-cycle", value: "18 mos" }
    ],
    keyFindings: [
      "Identified non-English thriller and sci-fi series as having the highest return-on-investment profiles across growing European and Asian markets.",
      "Structured heavy relational tables into clean metadata clusters using schema normalization best practices.",
      "Created highly scannable interactive reports for regional programming directors detailing seasonal drop-off zones."
    ],
    githubUrl: "https://github.com/lokeshpandey",
    demoUrl: "#demo"
  },
  {
    id: "telecom-churn",
    title: "Telecom Customer Churn Pipeline",
    category: "Predictive Analytics",
    description: "Developing robust statistical classifiers to identify early churn triggers inside subscriber logs. Compares predictive performance across several key algorithmic classifiers.",
    tech: ["Python", "Scikit-Learn", "Logistic Regression", "Random Forest", "Feature Engineering"],
    metrics: [
      { label: "Prediction Precision", value: "87.5%" },
      { label: "Customer Retention Impact", value: "+14%" },
      { label: "Data Pipeline Schedulers", value: "Daily" }
    ],
    keyFindings: [
      "Determined that customers with contracts less than 6 months who made more than 3 support calls were at a 78% churn probability.",
      "Applied SMOTE preprocessing models to handle high class-imbalance distributions, improving sensitivity metrics by 22%.",
      "Drafted programmatic dashboard cards highlighting customer risk scores directly inside the primary Customer Relationship CRM dashboard."
    ]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Database & Querying",
    color: "from-emerald-500 to-teal-500",
    skills: [
      { name: "SQL (PostgreSQL / MySQL / BigQuery)", level: 92, info: "Expert in complex JOINs, subqueries, CTEs, Window Functions, and Index query optimization." },
      { name: "Relational Modeling", level: 85, info: "Proficient in designing normalized star schemas, tracking slow-changing dimensions, and schema migration." },
      { name: "ETL & Pipeline Integration", level: 80, info: "Structuring data transformations from raw pipelines into analysis-ready analytical lakes." }
    ]
  },
  {
    title: "Statistical & Programming",
    color: "from-blue-500 to-cyan-500",
    skills: [
      { name: "Python (Pandas / NumPy / Scipy)", level: 88, info: "Leveraging Pandas and NumPy for high-throughput cleaning, anomaly detection, and array structures." },
      { name: "Exploratory Data Analysis (EDA)", level: 90, info: "Generating data blueprints using Seaborn, Plotly, and Matplotlib to uncover hidden correlations." },
      { name: "Scikit-Learn & Prediction Models", level: 75, info: "Formulating supervised models (regression, classification, clustering) to project key metrics." }
    ]
  },
  {
    title: "Business Intelligence & Reporting",
    color: "from-amber-500 to-orange-500",
    skills: [
      { name: "Power BI (Power Query / DAX Engine)", level: 90, info: "Crafting highly responsive enterprise dash boards. Adept at complex DAX time-intelligence." },
      { name: "Advanced Microsoft Excel", level: 95, info: "Advanced modeling with PowerPivot, multi-variable solvers, array functions, and macros/VBA." },
      { name: "Data Storytelling & Insight Delivery", level: 90, info: "Translating technical anomalies into actionable operational proposals for standard business stakeholders." }
    ]
  },
  {
    title: "Operations & Domain",
    color: "from-indigo-500 to-purple-500",
    skills: [
      { name: "Retail Operations Management", level: 95, info: "4+ years tracking shrink, inventory cycles, regional merchandising setups, and supply schedules." },
      { name: "Inventory Analytics (GMROI / Stock turns)", level: 90, info: "Calculating margins, stock-to-sales ratios, and managing high-volume supply queues." },
      { name: "Stakeholder Collaboration", level: 88, info: "Managing large cross-functional teams, explaining dashboards, and framing problems." }
    ]
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-dept-manager",
    role: "Department Manager (Retail Operations)",
    company: "Leading Retail Enterprise Group",
    period: "2021 - Present",
    location: "Bangalore, India",
    highlights: [
      "Supervised physical retail operations, floor staff optimization, and inventory cycle counts of over 12,000 SKUs.",
      "Identified that manual inventory checks suffered from an 11% discrepancies index; designed a local Excel-based auditing tool that reconciled barcode scans with POS reports, cutting stock audit times in half.",
      "Analyzed seasonal customer basket files to reorganize product adjacencies, leading to an immediate 8.5% rise in cross-category purchases.",
      "Presented bi-weekly performance dash reviews directly to regional directors, articulating sales velocity bottlenecks and inventory turnover rate trends."
    ],
    skillsApplied: ["Excel Dashboards", "Operational Analytics", "GMROI Modeling", "Stock Optimization", "Stakeholder Communication"],
    domainGained: "Retail Logistics, Customer Affinity, Inventory Tracking & Lifecycle, Personnel Scheduling & Performance Management"
  },
  {
    id: "exp-analytics-intern",
    role: "Research & Analytics Intern",
    company: "Public Policy & Operational Analytics Research Institute",
    period: "2020 - 2021",
    location: "Remote / Noida",
    highlights: [
      "Analyzed public healthcare data streams, cleaning multi-source clinical records utilizing Python script routines.",
      "Evaluated program efficacy indices to create dynamic analytical chart sets, allowing stakeholders to pinpoint underserved municipal demographics.",
      "Drafted comprehensive reports summarizing predictive demographic models, lowering report submission turnaround from 14 days to 4 days.",
      "Collaborated in a cross-functional squad of 5 analysts to engineer ETL processes scraping and verifying state database portals."
    ],
    skillsApplied: ["Python (Pandas/Matplotlib)", "Web Scraping", "Data Cleansing", "Statistical Analysis", "Executive Writing"],
    domainGained: "Regional Demographics, Health Policy Tracking, Structured Survey Verification, Public Dashboard Design"
  }
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Bachelor of Business Management (BBM)",
    institution: "Symbiosis International University",
    period: "2017 - 2020",
    details: "Specialized in Operations and Marketing Intelligence. Core course focus on Statistics, Retail Merchandising, corporate financials, and business modeling."
  },
  {
    degree: "Diploma in Pharmacy (D.Pharm)",
    institution: "State Board of Technical Education",
    period: "2015 - 2017",
    details: "Gained structural understanding of laboratory tracking, chemical safety inventories, quality compliance logs, and structured audit logs."
  }
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: "Certified Data Science Professional (CDSP)",
    issuer: "Data Science Council of America / Approved Provider",
    date: "2021",
    credentialId: "CDSP-8492041"
  },
  {
    name: "Advanced SQL for Data Analysts",
    issuer: "Coursera / Specialization Credential",
    date: "2022",
    credentialId: "SQL-ANALYST-771B"
  },
  {
    name: "Power BI Enterprise Dashboard Architect",
    issuer: "Microsoft Certified (PL-300 / Learning Path Equivalent)",
    date: "2023",
    credentialId: "MS-PL300-9902"
  }
];

// Rich, interactive dataset representing the mock analytical environment
// This lets the user inspect SQL outputs and simulate data insights right in the UI!
export interface TransactionRow {
  transaction_id: string;
  order_date: string;
  department: 'Electronics' | 'Apparel' | 'Groceries' | 'Home' | 'Pharmacy';
  product_name: string;
  quantity: number;
  sale_price: number;
  discount: number;
  customer_segment: 'Regular' | 'Loyal' | 'New' | 'VIP';
}

export const MOCK_TRANSACTIONS: TransactionRow[] = [
  { transaction_id: "TXN1001", order_date: "2026-05-10", department: "Electronics", product_name: "Smart Watch Elite", quantity: 1, sale_price: 199, discount: 10, customer_segment: "VIP" },
  { transaction_id: "TXN1002", order_date: "2026-05-10", department: "Apparel", product_name: "Activewear Joggers", quantity: 2, sale_price: 45, discount: 0, customer_segment: "Regular" },
  { transaction_id: "TXN1003", order_date: "2026-05-11", department: "Groceries", product_name: "Organic Coffee Blend", quantity: 3, sale_price: 15, discount: 5, customer_segment: "Loyal" },
  { transaction_id: "TXN1004", order_date: "2026-05-11", department: "Home", product_name: "Ergonomic Desk Lamp", quantity: 1, sale_price: 59, discount: 0, customer_segment: "New" },
  { transaction_id: "TXN1005", order_date: "2026-05-12", department: "Electronics", product_name: "Noise-Cancelling Buds", quantity: 1, sale_price: 129, discount: 15, customer_segment: "Loyal" },
  { transaction_id: "TXN1006", order_date: "2026-05-12", department: "Pharmacy", product_name: "Vitamin Combo C+D", quantity: 4, sale_price: 25, discount: 0, customer_segment: "Regular" },
  { transaction_id: "TXN1007", order_date: "2026-05-13", department: "Apparel", product_name: "Thermoregulating Tee", quantity: 3, sale_price: 35, discount: 10, customer_segment: "VIP" },
  { transaction_id: "TXN1008", order_date: "2026-05-14", department: "Groceries", product_name: "Aged Cheddar Wheels", quantity: 2, sale_price: 18, discount: 0, customer_segment: "New" },
  { transaction_id: "TXN1009", order_date: "2026-05-14", department: "Home", product_name: "Bamboo Storage Shelves", quantity: 1, sale_price: 85, discount: 15, customer_segment: "Loyal" },
  { transaction_id: "TXN1010", order_date: "2026-05-15", department: "Pharmacy", product_name: "Therapeutic Compress Pack", quantity: 2, sale_price: 30, discount: 5, customer_segment: "Regular" },
  { transaction_id: "TXN1011", order_date: "2026-05-15", department: "Electronics", product_name: "Smart Watch Elite", quantity: 2, sale_price: 199, discount: 0, customer_segment: "New" },
  { transaction_id: "TXN1012", order_date: "2026-05-16", department: "Apparel", product_name: "Activewear Joggers", quantity: 1, sale_price: 45, discount: 0, customer_segment: "Regular" },
  { transaction_id: "TXN1013", order_date: "2026-05-16", department: "Groceries", product_name: "Organic Coffee Blend", quantity: 5, sale_price: 15, discount: 12, customer_segment: "VIP" },
  { transaction_id: "TXN1014", order_date: "2026-05-17", department: "Home", product_name: "Memory Foam Pillow Set", quantity: 2, sale_price: 49, discount: 10, customer_segment: "Loyal" },
  { transaction_id: "TXN1015", order_date: "2026-05-17", department: "Electronics", product_name: "Noise-Cancelling Buds", quantity: 1, sale_price: 129, discount: 0, customer_segment: "Regular" },
  { transaction_id: "TXN1016", order_date: "2026-05-18", department: "Pharmacy", product_name: "Vitamin Combo C+D", quantity: 2, sale_price: 25, discount: 0, customer_segment: "VIP" },
  { transaction_id: "TXN1017", order_date: "2026-05-18", department: "Apparel", product_name: "Thermoregulating Tee", quantity: 2, sale_price: 35, discount: 0, customer_segment: "Loyal" },
  { transaction_id: "TXN1018", order_date: "2026-05-19", department: "Groceries", product_name: "Aged Cheddar Wheels", quantity: 4, sale_price: 18, discount: 5, customer_segment: "New" },
  { transaction_id: "TXN1019", order_date: "2026-05-19", department: "Home", product_name: "Bamboo Storage Shelves", quantity: 2, sale_price: 85, discount: 0, customer_segment: "VIP" },
  { transaction_id: "TXN1020", order_date: "2026-05-20", department: "Electronics", product_name: "Ultra-thin Power Bank", quantity: 3, sale_price: 40, discount: 10, customer_segment: "Regular" }
];

export interface SQLTemplate {
  name: string;
  sql: string;
  description: string;
  resultHeaders: string[];
  execute: (data: TransactionRow[]) => Record<string, string | number>[];
  chartConfig?: {
    type: 'bar' | 'pie' | 'line';
    xAxis: string;
    yAxis: string;
    color: string;
  };
}

export const SQL_TEMPLATES: SQLTemplate[] = [
  {
    name: "Department revenue & volume report",
    sql: "SELECT department,\n       SUM(quantity) AS total_units,\n       SUM(quantity * sale_price * (1 - discount/100.0)) AS net_revenue\nFROM retail_sales\nGROUP BY department\nORDER BY net_revenue DESC;",
    description: "Analyzes top performance across operational categories, factoring in percentage product level discounts.",
    resultHeaders: ["Department", "Total Units", "Net Revenue ($)"],
    execute: (data) => {
      const grouped: Record<string, { units: number; rev: number }> = {};
      data.forEach(r => {
        const netRev = r.quantity * r.sale_price * (1 - r.discount / 100);
        if (!grouped[r.department]) {
          grouped[r.department] = { units: 0, rev: 0 };
        }
        grouped[r.department].units += r.quantity;
        grouped[r.department].rev += netRev;
      });
      return Object.entries(grouped)
        .map(([name, vals]) => ({
          "Department": name,
          "Total Units": vals.units,
          "Net Revenue ($)": Math.round(vals.rev * 100) / 100
        }))
        .sort((a, b) => b["Net Revenue ($)"] - a["Net Revenue ($)"]);
    },
    chartConfig: {
      type: 'bar',
      xAxis: 'Department',
      yAxis: 'Net Revenue ($)',
      color: '#10b981' // Emerald
    }
  },
  {
    name: "Discount leakage audit",
    sql: "SELECT department,\n       COUNT(*) AS promo_txn_count,\n       AVG(discount) AS avg_discount_pct,\n       SUM(quantity * sale_price * (discount/100.0)) AS margin_given_away\nFROM retail_sales\nWHERE discount > 0\nGROUP BY department\nORDER BY margin_given_away DESC;",
    description: "Tracks operational margin loss from discounts to identify category pricing errors and promotions dilution.",
    resultHeaders: ["Department", "Promo Txn Count", "Avg Discount %", "Margin Given Away ($)"],
    execute: (data) => {
      const filtered = data.filter(r => r.discount > 0);
      const grouped: Record<string, { count: number; discounts: number[]; marginLoss: number }> = {};
      filtered.forEach(r => {
        const loss = r.quantity * r.sale_price * r.discount / 100;
        if (!grouped[r.department]) {
          grouped[r.department] = { count: 0, discounts: [], marginLoss: 0 };
        }
        grouped[r.department].count++;
        grouped[r.department].discounts.push(r.discount);
        grouped[r.department].marginLoss += loss;
      });
      return Object.entries(grouped)
        .map(([name, val]) => ({
          "Department": name,
          "Promo Txn Count": val.count,
          "Avg Discount %": Math.round((val.discounts.reduce((a, b) => a + b, 0) / val.discounts.length) * 10) / 10,
          "Margin Given Away ($)": Math.round(val.marginLoss * 100) / 100
        }))
        .sort((a, b) => b["Margin Given Away ($)"] - a["Margin Given Away ($)"]);
    },
    chartConfig: {
      type: 'bar',
      xAxis: 'Department',
      yAxis: 'Margin Given Away ($)',
      color: '#f59e0b' // Amber
    }
  },
  {
    name: "Customer segment purchasing habits",
    sql: "SELECT customer_segment,\n       COUNT(*) AS total_orders,\n       AVG(quantity) AS avg_basket_size,\n       SUM(quantity * sale_price) AS raw_sales\nFROM retail_sales\nGROUP BY customer_segment\nORDER BY raw_sales DESC;",
    description: "Deciphers volume drivers and check value characteristics segmented by customer loyalty buckets.",
    resultHeaders: ["Customer Segment", "Total Orders", "Avg Basket Size", "Raw Sales ($)"],
    execute: (data) => {
      const grouped: Record<string, { count: number; qtys: number[]; rawSales: number }> = {};
      data.forEach(r => {
        const sales = r.quantity * r.sale_price;
        if (!grouped[r.customer_segment]) {
          grouped[r.customer_segment] = { count: 0, qtys: [], rawSales: 0 };
        }
        grouped[r.customer_segment].count++;
        grouped[r.customer_segment].qtys.push(r.quantity);
        grouped[r.customer_segment].rawSales += sales;
      });
      return Object.entries(grouped)
        .map(([name, val]) => ({
          "Customer Segment": name,
          "Total Orders": val.count,
          "Avg Basket Size": Math.round((val.qtys.reduce((a, b) => a + b, 0) / val.qtys.length) * 100) / 100,
          "Raw Sales ($)": val.rawSales
        }))
        .sort((a, b) => b["Raw Sales ($)"] - a["Raw Sales ($)"]);
    },
    chartConfig: {
      type: 'pie',
      xAxis: 'Customer Segment',
      yAxis: 'Raw Sales ($)',
      color: '#3b82f6' // Blue
    }
  },
  {
    name: "Daily transactions chronology",
    sql: "SELECT order_date,\n       COUNT(transaction_id) AS transaction_count,\n       SUM(quantity * sale_price) AS daily_turnover\nFROM retail_sales\nGROUP BY order_date\nORDER BY order_date ASC;",
    description: "Examines seasonal volatility across consecutive business dates to coordinate floor staffing profiles.",
    resultHeaders: ["Order Date", "Transaction Count", "Daily Turnover ($)"],
    execute: (data) => {
      const grouped: Record<string, { txnCount: number; sales: number }> = {};
      data.forEach(r => {
        if (!grouped[r.order_date]) {
          grouped[r.order_date] = { txnCount: 0, sales: 0 };
        }
        grouped[r.order_date].txnCount++;
        grouped[r.order_date].sales += r.quantity * r.sale_price;
      });
      return Object.entries(grouped)
        .map(([date, val]) => ({
          "Order Date": date,
          "Transaction Count": val.txnCount,
          "Daily Turnover ($)": val.sales
        }))
        .sort((a, b) => a["Order Date"].localeCompare(b["Order Date"]));
    },
    chartConfig: {
      type: 'line',
      xAxis: 'Order Date',
      yAxis: 'Daily Turnover ($)',
      color: '#6366f1' // Indigo
    }
  }
];
