/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Database, Terminal, Play, AlertCircle, FileSpreadsheet, Eye, Code, HelpCircle, Sparkles } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import { MOCK_TRANSACTIONS, SQL_TEMPLATES, TransactionRow, SQLTemplate } from '../data';

export default function Sandbox() {
  const [selectedTemplate, setSelectedTemplate] = useState<SQLTemplate>(SQL_TEMPLATES[0]);
  const [currentQuery, setCurrentQuery] = useState<string>(SQL_TEMPLATES[0].sql);
  const [queryResults, setQueryResults] = useState<Record<string, string | number>[]>([]);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'table' | 'chart' | 'python'>('table');
  const [schemaExpanded, setSchemaExpanded] = useState(false);

  // Witty career terminal statements state
  const [terminalResponse, setTerminalResponse] = useState<string>(
    "Tap the terminal below at any point to invoke Lokesh's analyst mission statements."
  );
  const [terminalIsRunning, setTerminalIsRunning] = useState(false);
  const [statementIdx, setStatementIdx] = useState(0);

  const wittyStatements = [
    'MISSION: Converting chaotic store shelves and transactional row streams into highly-curated KPI pipelines that secure enterprise margin in real-time.',
    '"Without data, you are just another person with an opinion." — W. Edwards Deming. Let\'s replace simple retail intuition with concrete statistical turnover insights.',
    '"If you torture the data long enough, it will confess." — Ronald Coase. In our pipelines, we prefer clean SQL CTE indexes to maintain complete analysis integrity.',
    'ANALYST TRUTH: Spending 4+ years on actual sales floors means I know exactly why an inventory mismatch exists, before even opening Python.',
    'PRO TIP: A basic pivot table might aggregate the high-level metrics, but it won\'t plug Swiggy on-demand channel margin leakage. Look deeper!'
  ];

  const handleHelpTrigger = () => {
    if (terminalIsRunning) return;
    setTerminalIsRunning(true);
    setTerminalResponse("Executing helper check: `lokesh --help` ... Booting database registries...");
    
    setTimeout(() => {
      setTerminalResponse(wittyStatements[statementIdx]);
      setStatementIdx((prev) => (prev + 1) % wittyStatements.length);
      setTerminalIsRunning(false);
    }, 600);
  };

  // Execute query whenever the template changes initially, or when they hit Run
  useEffect(() => {
    executeSQL();
  }, [selectedTemplate]);

  const handleTemplateChange = (template: SQLTemplate) => {
    setSelectedTemplate(template);
    setCurrentQuery(template.sql);
  };

  // Ultra-smart client-side lightweight SQL evaluator!
  // Parses simple SQL selectors to let users feel a real SQL sandbox!
  const executeSQL = () => {
    setErrorText(null);
    const sqlLower = currentQuery.toLowerCase().replace(/\s+/g, ' ');

    try {
      // Basic validation checks
      if (!sqlLower.includes('from retail_sales')) {
        throw new Error("Syntax Error: Table not found. Please select from 'retail_sales' table.");
      }
      if (!sqlLower.startsWith('select')) {
        throw new Error("Syntax Error: Query must start with 'SELECT' statement.");
      }

      // Check if user has drastically changed the template, otherwise run the hardcoded execution.
      // If it resembles a template closely, let's run the template's robust calculation engine.
      let templateMatched = SQL_TEMPLATES.find(t => {
        const tClean = t.sql.replace(/\s+/g, ' ').toLowerCase();
        // Check if there is high text overlap (at least matching table and group items)
        return sqlLower.includes(t.chartConfig?.xAxis.toLowerCase() || 'impossible_fallback');
      });

      // Default to selected template if no better matches
      if (!templateMatched) {
        templateMatched = selectedTemplate;
      }

      // Dynamic filter parsing mock (e.g. they edit "WHERE discount > 10" or "department = 'Electronics'")
      let filteredData = [...MOCK_TRANSACTIONS];
      
      // Look for WHERE clause
      const whereMatch = currentQuery.match(/where\s+([a-zA-Z_0-9><='"\s\.]+)/i);
      if (whereMatch) {
        const whereClause = whereMatch[1].trim().toLowerCase();
        
        if (whereClause.includes('discount')) {
          const discountNumMatch = whereClause.match(/\d+/);
          if (discountNumMatch) {
            const cutVal = parseInt(discountNumMatch[0]);
            if (whereClause.includes('>=')) {
              filteredData = filteredData.filter(r => r.discount >= cutVal);
            } else if (whereClause.includes('>')) {
              filteredData = filteredData.filter(r => r.discount > cutVal);
            } else if (whereClause.includes('<=')) {
              filteredData = filteredData.filter(r => r.discount <= cutVal);
            } else if (whereClause.includes('<')) {
              filteredData = filteredData.filter(r => r.discount < cutVal);
            } else if (whereClause.includes('=')) {
              filteredData = filteredData.filter(r => r.discount === cutVal);
            }
          }
        } else if (whereClause.includes('department')) {
          const deptMatch = whereClause.match(/['"]([a-zA-Z\s]+)['"]/);
          if (deptMatch) {
            const cutDept = deptMatch[1].toLowerCase();
            filteredData = filteredData.filter(r => r.department.toLowerCase() === cutDept);
          }
        } else if (whereClause.includes('customer_segment')) {
          const segMatch = whereClause.match(/['"]([a-zA-Z\s]+)['"]/);
          if (segMatch) {
            const cutSeg = segMatch[1].toLowerCase();
            filteredData = filteredData.filter(r => r.customer_segment.toLowerCase() === cutSeg);
          }
        }
      }

      // Execute matched calculator on either filtered or baseline data
      const results = templateMatched.execute(filteredData);
      
      if (results.length === 0) {
        throw new Error("No records match your query filters.");
      }

      setQueryResults(results);
    } catch (err: any) {
      setErrorText(err.message || "Execution exception occured inside standard query parser.");
    }
  };

  // Convert the SQL query logic back into equivalent elegant Python pandas script to show depth!
  const getPythonSnippet = () => {
    switch (selectedTemplate.name) {
      case "Department revenue & volume report":
        return `import pandas as pd

# Injest database file
df = pd.read_sql("SELECT * FROM retail_sales", conn)

# Compute net sales factoring product level discount percentage
df['net_rev'] = df['quantity'] * df['sale_price'] * (1 - df['discount'] / 100.0)

# Aggregate metrics across store departments
report = df.groupby('department').agg(
    total_units=('quantity', 'sum'),
    net_revenue=('net_rev', 'sum')
).sort_values(by='net_revenue', ascending=False)

print(report.round(2))`;
      case "Discount leakage audit":
        return `import pandas as pd

# Injest, filter promo records
df = pd.read_sql("SELECT * FROM retail_sales WHERE discount > 0", conn)

# Compute margin leakage
df['margin_lost'] = df['quantity'] * df['sale_price'] * (df['discount'] / 100.0)

# Aggregate leakage metrics categorized by department
audit = df.groupby('department').agg(
    promo_txn_count=('transaction_id', 'count'),
    avg_discount_pct=('discount', 'mean'),
    margin_given_away=('margin_lost', 'sum')
).sort_values(by='margin_given_away', ascending=False)

print(audit.round(2))`;
      case "Customer segment purchasing habits":
        return `import pandas as pd

df = pd.read_sql("SELECT * FROM retail_sales", conn)
df['raw_sales'] = df['quantity'] * df['sale_price']

# Analyze loyalty cohorts and average basket lengths
behavior = df.groupby('customer_segment').agg(
    total_orders=('transaction_id', 'count'),
    avg_basket_size=('quantity', 'mean'),
    raw_sales=('raw_sales', 'sum')
).sort_values(by='raw_sales', ascending=False)

print(behavior.round(2))`;
      case "Daily transactions chronology":
        return `import pandas as pd

df = pd.read_sql("SELECT * FROM retail_sales", conn)
df['raw_sales'] = df['quantity'] * df['sale_price']

# Analyze calendar turnover velocity
daily_trends = df.groupby('order_date').agg(
    transaction_count=('transaction_id', 'count'),
    daily_turnover=('raw_sales', 'sum')
).sort_values(by='order_date', ascending=True)

print(daily_trends)`;
      default:
        return `import pandas as pd
df = pd.read_sql("SELECT * FROM retail_sales", conn)
print(df.describe())`;
    }
  };

  // Pie chart colors
  const COLORS = ['#CBFB5E', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b'];

  const renderActiveViz = () => {
    if (activeTab === 'table') {
      const headers = selectedTemplate.resultHeaders;
      return (
        <div id="sql-table-output" className="overflow-x-auto min-h-[300px]">
          <table className="w-full text-left font-sans text-xs">
            <thead>
              <tr className="border-b border-white/10 text-zinc-500 uppercase tracking-widest font-mono font-medium text-[10px]">
                {headers.map((h, i) => (
                  <th key={i} className="py-3 px-4">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {queryResults.map((row, i) => (
                <tr key={i} className="hover:bg-zinc-900/40 transition-colors text-zinc-300">
                  {headers.map((h, i) => {
                    const cellValue = row[h];
                    const isNumeric = typeof cellValue === 'number';
                    const formattedValue = isNumeric && h.includes('$')
                      ? cellValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
                      : cellValue;
                    return (
                      <td key={i} className={`py-3.5 px-4 font-mono ${isNumeric ? 'text-zinc-200 font-semibold' : ''}`}>
                        {h.includes('$') && isNumeric ? '$' : ''}
                        {formattedValue}
                        {!h.includes('$') && h.includes('%') && isNumeric ? '%' : ''}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    if (activeTab === 'chart') {
      const config = selectedTemplate.chartConfig;
      if (!config) return <div className="text-zinc-400 font-sans text-sm p-8 text-center">No chart config for this query.</div>;

      const data = queryResults;
      const xAxisKey = config.xAxis;
      const yAxisKey = config.yAxis;

      // Map config color dynamically to match neon or supportive tone
      const strokeColor = config.color === '#10b981' ? '#CBFB5E' : config.color;

      return (
        <div id="sql-chart-output" className="w-full h-[320px] pt-4">
          <ResponsiveContainer width="100%" height="100%">
            {config.type === 'bar' ? (
              <BarChart data={data} margin={{ top: 10, right: 10, left: -5, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                <XAxis dataKey={xAxisKey} tick={{ fill: '#71717a', fontSize: 10 }} axisLine={{ stroke: '#334155' }} tickLine={false} />
                <YAxis tick={{ fill: '#71717a', fontSize: 10 }} axisLine={{ stroke: '#334155' }} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#09090b', borderColor: '#334155', borderRadius: '8px' }}
                  labelStyle={{ color: '#a1a1aa', fontWeight: 'bold' }}
                  itemStyle={{ color: '#f4f4f5' }}
                />
                <Bar dataKey={yAxisKey} fill={strokeColor} radius={[4, 4, 0, 0]} maxBarSize={45} />
              </BarChart>
            ) : config.type === 'line' ? (
              <LineChart data={data} margin={{ top: 10, right: 10, left: -5, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                <XAxis dataKey={xAxisKey} tick={{ fill: '#71717a', fontSize: 10 }} axisLine={{ stroke: '#334155' }} tickLine={false} />
                <YAxis tick={{ fill: '#71717a', fontSize: 10 }} axisLine={{ stroke: '#334155' }} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#09090b', borderColor: '#334155', borderRadius: '8px' }}
                  labelStyle={{ color: '#a1a1aa', fontWeight: 'bold' }}
                />
                <Line type="monotone" dataKey={yAxisKey} stroke={strokeColor} strokeWidth={2.5} dot={{ fill: strokeColor, r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            ) : (
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="45%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey={yAxisKey}
                  nameKey={xAxisKey}
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                  labelLine={{ stroke: '#334155', strokeWidth: 1 }}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#09090b', borderColor: '#334155', borderRadius: '8px' }}
                />
              </PieChart>
            )}
          </ResponsiveContainer>
        </div>
      );
    }

    if (activeTab === 'python') {
      return (
        <div id="sql-python-output" className="relative min-h-[300px]">
          <div className="absolute top-3 right-3 text-zinc-650 font-mono text-[9px] uppercase tracking-wider">
            pandas_script.py
          </div>
          <pre className="font-mono text-[11px] sm:text-xs text-neon bg-[#0A0A0A] p-5 rounded-xl overflow-x-auto min-h-[280px] leading-relaxed border border-white/5">
            <code>{getPythonSnippet()}</code>
          </pre>
        </div>
      );
    }

    return null;
  };

  return (
    <section id="sandbox" className="py-24 bg-[#0A0A0A] border-y border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-neon/10 border border-neon/20 text-neon text-xs font-mono uppercase tracking-wider">
            <Terminal className="w-3.5 h-3.5" />
            <span>Interactive Database Studio</span>
          </div>
          <h2 className="font-sans font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight uppercase">
            Perform Live Queries On Store Data
          </h2>
          <p className="font-sans text-base text-zinc-400 leading-relaxed">
            I built this client-side transaction database compiler to demonstrate how SQL and Python logic can track margin leakage, model volume channels, and identify customer trends.
          </p>
        </div>

        {/* Workspace Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch relative z-10">
          
          {/* Left Column: Template Selection & SQL Editor */}
          <div className="lg:col-span-5 flex flex-col space-y-4">
            
            {/* Schema Explorer */}
            <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-4 shadow-xl">
              <button
                onClick={() => setSchemaExpanded(!schemaExpanded)}
                className="flex items-center justify-between w-full text-left font-sans font-bold text-xs text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <div className="flex items-center space-x-2">
                  <Database className="w-4 h-4 text-neon" />
                  <span>SCHEMA: retail_sales (20 records loaded)</span>
                </div>
                <span className="text-[10px] font-mono text-zinc-500 underline uppercase tracking-wider">
                  {schemaExpanded ? 'Hide Columns' : 'Show Columns'}
                </span>
              </button>

              {schemaExpanded && (
                <div className="mt-4 pt-3 border-t border-white/10 grid grid-cols-2 gap-x-4 gap-y-1.5 font-mono text-[10px] text-zinc-450">
                  <div>• <b className="text-white">transaction_id</b> (VARCHAR)</div>
                  <div>• <b className="text-white">order_date</b> (DATE)</div>
                  <div>• <b className="text-white">department</b> (VARCHAR)</div>
                  <div>• <b className="text-white">product_name</b> (VARCHAR)</div>
                  <div>• <b className="text-white">quantity</b> (INTEGER)</div>
                  <div>• <b className="text-white">sale_price</b> (NUMERIC)</div>
                  <div>• <b className="text-white">discount</b> (NUMERIC, % off)</div>
                  <div>• <b className="text-white">customer_segment</b> (VARCHAR)</div>
                </div>
              )}
            </div>

            {/* Template Selector list */}
            <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-5 shadow-xl space-y-3 flex-1 flex flex-col">
              <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">
                Select Analysis Template
              </span>
              
              <div className="space-y-2.5 flex-1 overflow-y-auto max-h-[300px] lg:max-h-[350px] pr-1 scrollbar-thin">
                {SQL_TEMPLATES.map((tmpl, idx) => {
                  const isSelected = selectedTemplate.name === tmpl.name;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleTemplateChange(tmpl)}
                      className={`w-full text-left p-3.5 rounded-xl border text-xs transition-colors flex flex-col space-y-1 cursor-pointer ${
                        isSelected
                          ? 'bg-neon/15 border-neon/40 text-neon'
                          : 'bg-[#121212]/30 border-white/5 text-zinc-450 hover:bg-[#121212] hover:text-white'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="font-bold uppercase tracking-wide">{tmpl.name}</span>
                        <Sparkles className={`w-3.5 h-3.5 ${isSelected ? 'text-neon' : 'text-zinc-650 opacity-40'}`} />
                      </div>
                      <p className="text-[10px] leading-relaxed text-zinc-500 mt-1">
                        {tmpl.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive career terminal command helper */}
            <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-5 shadow-xl space-y-3 text-left">
              <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">
                Analytical Brain Console
              </span>

              <div 
                onClick={handleHelpTrigger}
                className="bg-black/80 rounded-xl p-3.5 border border-white/5 hover:border-neon/20 transition-all cursor-pointer font-mono text-[11px] leading-relaxed relative overflow-hidden group select-none"
              >
                {/* Visual indicator lines */}
                <div className="flex items-center justify-between text-zinc-500 text-[10px] border-b border-white/5 pb-2 mb-2">
                  <div className="flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-rose-500/60" />
                    <span className="w-2 h-2 rounded-full bg-amber-500/60" />
                    <span className="w-2 h-2 rounded-full bg-neon/80" />
                    <span className="ml-1 text-zinc-500 font-bold uppercase tracking-wider text-[9px]">pqndey@portfolio</span>
                  </div>
                  <span className="font-mono text-[8.5px] text-neon bg-neon/10 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">sh</span>
                </div>

                <div className="space-y-1.5 font-mono">
                  <div className="flex items-center space-x-1.5 text-zinc-350">
                    <span className="text-neon font-bold">~$</span>
                    <span className="text-white font-bold underline decoration-neon underline-offset-4 decoration-2">lokesh --help</span>
                  </div>
                  
                  <div className={`p-2 rounded bg-black/40 border border-white/5 text-zinc-400 min-h-[60px] flex items-center transition-opacity duration-300 ${terminalIsRunning ? 'opacity-60' : 'opacity-100'}`}>
                    <p className="text-[10.5px] leading-relaxed text-zinc-400 font-sans">
                      {terminalIsRunning ? (
                        <span className="inline-block w-1.5 h-3.5 bg-neon mr-1.5 animate-pulse" />
                      ) : null}
                      {terminalResponse}
                    </p>
                  </div>

                  <div className="text-[9px] text-zinc-500 flex items-center justify-between pt-1">
                    <span className="uppercase text-[8.5px] font-bold tracking-wider text-neon hover:underline">
                      [ CLICK TO RUN HELP ]
                    </span>
                    <span className="text-zinc-650 font-bold">LOCAL</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Code Editor & Live Dashboard Result */}
          <div className="lg:col-span-7 flex flex-col space-y-4">
            
            {/* Editor Console */}
            <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl shadow-xl overflow-hidden flex flex-col">
              
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-white/10 bg-black/40">
                <div className="flex items-center space-x-2 text-xs font-mono text-zinc-400">
                  <Terminal className="w-4 h-4 text-neon" />
                  <span>query_console.sql</span>
                </div>
                
                <button
                  onClick={executeSQL}
                  className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-neon hover:bg-white text-zinc-950 text-xs font-bold font-sans uppercase tracking-wider transition-all duration-200 cursor-pointer hover:shadow-lg hover:shadow-neon/15 active:scale-95"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Execute SQL</span>
                </button>
              </div>

              {/* Text Area Code block */}
              <div className="relative">
                <textarea
                  id="query-text-input"
                  value={currentQuery}
                  onChange={(e) => setCurrentQuery(e.target.value)}
                  className="w-full h-[140px] p-5 font-mono text-xs sm:text-sm bg-black text-neon focus:outline-none leading-relaxed resize-none border-b border-white/10"
                  placeholder="SELECT * FROM retail_sales WHERE discount > 10;"
                  spellCheck="false"
                />
                <div className="absolute bottom-2 right-3 text-[9px] font-mono text-zinc-605">
                  Editable Console
                </div>
              </div>

              {/* Console logs / Error */}
              {errorText && (
                <div className="bg-rose-950/20 border-b border-rose-900/30 p-3.5 px-5 flex items-start space-x-2.5 text-xs text-rose-300 font-sans">
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{errorText}</span>
                </div>
              )}

              {/* Output Tabs & Viewer */}
              <div className="flex-1 flex flex-col">
                
                {/* Tabs */}
                <div className="flex items-center justify-between px-5 border-b border-white/10 bg-black/20">
                  <div className="flex space-x-1">
                    <button
                      onClick={() => setActiveTab('table')}
                      className={`flex items-center space-x-1.5 px-4 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
                        activeTab === 'table'
                          ? 'border-neon text-neon bg-[#121212]/30'
                          : 'border-transparent text-zinc-450 hover:text-white'
                      }`}
                    >
                      <FileSpreadsheet className="w-3.5 h-3.5" />
                      <span>Data Sheet</span>
                    </button>
                    
                    {selectedTemplate.chartConfig && (
                      <button
                        onClick={() => setActiveTab('chart')}
                        className={`flex items-center space-x-1.5 px-4 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
                          activeTab === 'chart'
                            ? 'border-neon text-neon bg-[#121212]/30'
                            : 'border-transparent text-zinc-450 hover:text-white'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Interactive Chart</span>
                    </button>
                    )}

                    <button
                      onClick={() => setActiveTab('python')}
                      className={`flex items-center space-x-1.5 px-4 py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
                        activeTab === 'python'
                          ? 'border-neon text-neon bg-[#121212]/30'
                          : 'border-transparent text-zinc-450 hover:text-white'
                      }`}
                    >
                      <Code className="w-3.5 h-3.5" />
                      <span>Python Equivalent</span>
                    </button>
                  </div>

                  <span className="text-[10px] text-zinc-500 font-mono tracking-wider uppercase">
                    {queryResults.length} records computed
                  </span>
                </div>

                {/* Tab Output Body */}
                <div className="p-5 flex-1 min-h-[300px] bg-[#121212]/10 relative">
                  {renderActiveViz()}
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
