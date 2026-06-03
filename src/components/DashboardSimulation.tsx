/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import { useState, useEffect } from 'react';
import { Filter, Calendar, LayoutGrid, Download, RefreshCw, BarChart2, TrendingUp, AlertTriangle, HelpCircle } from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

interface BIKpi {
  title: string;
  value: string;
  diff: string;
  isPositive: boolean;
  color: string;
}

export default function DashboardSimulation() {
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [selectedChannel, setSelectedChannel] = useState<string>('All');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [triggerRefresh, setTriggerRefresh] = useState<number>(0);

  // Core structured data representing his mock Amazon / Swiggy / Wonderland model
  const departments = ['All', 'Electronics', 'Kitchenware', 'Apparel', 'Groceries'];
  const channels = ['All', 'Amazon Global Store', 'Wonderland Retail Floors', 'Swiggy Delivery Network'];

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setTriggerRefresh(p => p + 1);
    }, 600);
  };

  // Compute metrics based on selections
  const getSimulatedMetrics = () => {
    let revenueMultiplier = 1.0;
    let itemsMultiplier = 1.0;
    let leakageBase = 2.4;

    if (selectedDept !== 'All') {
      revenueMultiplier *= 0.35;
      itemsMultiplier *= 0.25;
      leakageBase = selectedDept === 'Electronics' ? 4.1 : selectedDept === 'Apparel' ? 1.2 : 2.0;
    }
    if (selectedChannel !== 'All') {
      revenueMultiplier *= 0.55;
      itemsMultiplier *= 0.5;
      leakageBase = selectedChannel.includes('Amazon') ? 3.8 : selectedChannel.includes('Wonderland') ? 1.8 : 2.5;
    }

    const baselineRev = 4280450 * revenueMultiplier;
    const baselineItems = 28400 * itemsMultiplier;

    return {
      revenue: `$${Math.round(baselineRev).toLocaleString()}`,
      units: Math.round(baselineItems).toLocaleString(),
      avgBasket: `$${Math.round((baselineRev / baselineItems) * 10) / 10}`,
      leakage: `${(leakageBase * (1.0 - (triggerRefresh % 3 === 2 ? 0.25 : 0))).toFixed(1)}%`
    };
  };

  const metrics = getSimulatedMetrics();

  // Simulated charts dataset
  const getSalesVelocityData = () => {
    const baseTrend = [
      { month: 'Jan', Amazon: 120, Retail: 85, Delivery: 45 },
      { month: 'Feb', Amazon: 140, Retail: 75, Delivery: 50 },
      { month: 'Mar', Amazon: 165, Retail: 95, Delivery: 65 },
      { month: 'Apr', Amazon: 155, Retail: 110, Delivery: 60 },
      { month: 'May', Amazon: 198, Retail: 125, Delivery: 80 },
      { month: 'Jun', Amazon: 240, Retail: 140, Delivery: 115 }
    ];

    let multiplier = 1.0;
    if (selectedDept === 'Electronics') multiplier = 1.3;
    if (selectedDept === 'Apparel') multiplier = 0.8;
    if (selectedDept === 'Kitchenware') multiplier = 1.1;

    return baseTrend.map(row => ({
      month: row.month,
      'Amazon Channel ($k)': Math.round(row.Amazon * multiplier),
      'Store Retail ($k)': Math.round(row.Retail * multiplier),
      'On-Demand App ($k)': Math.round(row.Delivery * multiplier)
    }));
  };

  const getMarginData = () => {
    const categories = [
      { name: 'Active wear', sales: 48, cost: 22 },
      { name: 'Tablets & Aux', sales: 95, cost: 68 },
      { name: 'Organic Roasts', sales: 32, cost: 11 },
      { name: 'Smart Watches', sales: 115, cost: 72 },
      { name: 'Shelves & Trays', sales: 62, cost: 35 }
    ];

    let focusMult = 1.0;
    if (selectedChannel === 'Amazon Global Store') focusMult = 1.25;
    if (selectedChannel === 'Swiggy Delivery Network') focusMult = 0.65;

    return categories.map(cat => {
      const actualSales = Math.round(cat.sales * focusMult);
      const actualCost = Math.round(cat.cost * focusMult);
      return {
        name: cat.name,
        'Gross Billings ($k)': actualSales,
        'Cost of Goods ($k)': actualCost,
        'Inferred Profit ($k)': actualSales - actualCost
      };
    });
  };

  const kpis: BIKpi[] = [
    {
      title: "Cumulative Sales Billings",
      value: metrics.revenue,
      diff: "+14.8% YoY",
      isPositive: true,
      color: "border-emerald-500/25 text-emerald-400"
    },
    {
      title: "Transaction Volume",
      value: metrics.units,
      diff: "+8.2% YoY",
      isPositive: true,
      color: "border-blue-500/25 text-blue-400"
    },
    {
      title: "Average Check Value",
      value: metrics.avgBasket,
      diff: "+4.1% YoY",
      isPositive: true,
      color: "border-purple-500/25 text-purple-400"
    },
    {
      title: "Promo Margin Leakage",
      value: metrics.leakage,
      diff: "-6.3% MoM",
      isPositive: true,
      color: "border-amber-500/25 text-amber-500"
    }
  ];

  return (
    <section id="bi-dashboard" className="py-24 bg-[#0A0A0A] border-b border-white/10 flex flex-col justify-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="text-left space-y-3">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-neon/10 border border-neon/20 text-neon text-xs font-mono uppercase tracking-wider">
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Interactive KPI Model View</span>
            </div>
            <h2 className="font-sans font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight uppercase">
              Enterprise BI Dashboard Simulator
            </h2>
            <p className="font-sans text-base text-zinc-400 max-w-2xl">
              Power BI models are expensive to host. I built this interactive dashboard layout in React and Recharts to let recruiters explore my project margins, filter datasets, and simulate live reporting workloads.
            </p>
          </div>
          
          <button
            onClick={handleRefresh}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 hover:border-white/20 text-zinc-350 hover:text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md active:scale-95 cursor-pointer shrink-0 self-start md:self-auto"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Generate Forecast Run</span>
          </button>
        </div>

        {/* The BI Wrapper Frame - Styled to mimic deep business analytics environments */}
        <div className="bg-[#0A0A0A] border border-white/10 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
          
          {/* Top Panel: Filter Rails */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between border-b border-white/10 pb-6 mb-6 gap-4">
            
            <div className="flex flex-row items-center space-x-3 text-zinc-400">
              <Filter className="w-4 h-4 text-neon" />
              <span className="font-mono text-xs uppercase tracking-widest font-bold text-zinc-350">
                Filter Workspace Context:
              </span>
            </div>

            {/* Selection Groups */}
            <div className="flex flex-wrap items-center gap-4">
              
              {/* Dept filter */}
              <div className="flex items-center space-x-2">
                <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider font-bold">Dept:</span>
                <div className="inline-flex bg-[#121212] p-1 rounded-lg border border-white/5">
                  {departments.map(dept => (
                    <button
                      key={dept}
                      onClick={() => setSelectedDept(dept)}
                      className={`px-2.5 py-1 rounded text-[11px] font-sans font-bold uppercase tracking-wide transition-colors cursor-pointer ${
                        selectedDept === dept
                          ? 'bg-neon text-zinc-950 font-extrabold'
                          : 'text-zinc-450 hover:text-white'
                      }`}
                    >
                      {dept}
                    </button>
                  ))}
                </div>
              </div>

              {/* Channel filter */}
              <div className="flex items-center space-x-2">
                <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider font-bold">Channel:</span>
                <select
                  id="bi-channel-filter"
                  value={selectedChannel}
                  onChange={(e) => setSelectedChannel(e.target.value)}
                  className="bg-[#0A0A0A] border border-white/10 text-zinc-300 text-[11px] font-sans px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-neon focus:ring-1 focus:ring-neon uppercase tracking-wide font-bold"
                >
                  {channels.map(chn => (
                    <option key={chn} value={chn}>{chn}</option>
                  ))}
                </select>
              </div>

            </div>

          </div>

          {/* Loading Mask overlay */}
          {isLoading && (
            <div className="absolute inset-0 bg-black/90 backdrop-blur-xs flex flex-col items-center justify-center z-30">
              <div className="flex flex-col items-center space-y-3">
                <RefreshCw className="w-8 h-8 text-neon animate-spin" />
                <span className="font-mono text-xs text-neon tracking-widest uppercase font-bold">Compiling dimensional measures...</span>
              </div>
            </div>
          )}

          {/* KPI Dashboard Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {kpis.map((kpi, idx) => (
              <div
                key={idx}
                className="bg-[#121212]/30 border border-white/5 rounded-2xl p-4.5 text-left relative overflow-hidden shadow-inner flex flex-col justify-between min-h-[110px]"
              >
                <span className="font-sans text-[11px] text-zinc-500 block max-w-[140px] truncate font-bold uppercase tracking-wider">
                  {kpi.title}
                </span>
                
                <div className="space-y-0.5 mt-2">
                  <div className="font-sans font-black text-xl sm:text-2xl text-white tracking-tight leading-none uppercase">
                    {kpi.value}
                  </div>
                  
                  <div className="flex items-center space-x-1.5 pt-1">
                    <TrendingUp className="w-3 h-3 text-neon shrink-0" />
                    <span className="font-mono text-[9px] text-neon font-bold uppercase tracking-wider">{kpi.diff}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* BI Grid Charts Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Chart Block 1: Sales Velocity Trends */}
            <div className="bg-[#121212]/30 border border-white/5 rounded-2xl p-5 text-left flex flex-col">
              <div className="flex items-center justify-between mb-4.5">
                <div>
                  <h4 className="font-sans font-bold uppercase text-xs tracking-wide text-zinc-300">Monthly Revenue Flow Trends</h4>
                  <p className="font-sans text-[10px] text-zinc-500 mt-0.5">Continuous aggregation of sales streams across all operational zones ($k)</p>
                </div>
                <BarChart2 className="w-4 h-4 text-neon" />
              </div>

              <div id="bi-trend-chart" className="w-full h-[230px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={getSalesVelocityData()} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                    <XAxis dataKey="month" tick={{ fill: '#71717a', fontSize: 10 }} axisLine={{ stroke: '#334155' }} tickLine={false} />
                    <YAxis tick={{ fill: '#71717a', fontSize: 10 }} axisLine={{ stroke: '#334155' }} tickLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: '#09090b', borderColor: '#334155', borderRadius: '8px' }} />
                    <Legend wrapperStyle={{ fontSize: 9 }} />
                    {selectedChannel === 'All' || selectedChannel.includes('Amazon') ? (
                      <Line type="monotone" dataKey="Amazon Channel ($k)" stroke="#CBFB5E" strokeWidth={2} dot={{ r: 3 }} />
                    ) : null}
                    {selectedChannel === 'All' || selectedChannel.includes('Wonderland') ? (
                      <Line type="monotone" dataKey="Store Retail ($k)" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} />
                    ) : null}
                    {selectedChannel === 'All' || selectedChannel.includes('Swiggy') ? (
                      <Line type="monotone" dataKey="On-Demand App ($k)" stroke="#8b5cf6" strokeWidth={2} dot={{ r: 3 }} />
                    ) : null}
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Chart Block 2: Revenue vs Margin Breakdown */}
            <div className="bg-[#121212]/30 border border-white/5 rounded-2xl p-5 text-left flex flex-col">
              <div className="flex items-center justify-between mb-4.5">
                <div>
                  <h4 className="font-sans font-bold uppercase text-xs tracking-wide text-zinc-300">Category Billables vs Profit Analysis</h4>
                  <p className="font-sans text-[10px] text-zinc-500 mt-0.5">Evaluating actual Cost of Goods (COGS) vs realized margin contribution ($k)</p>
                </div>
                <AlertTriangle className="w-4 h-4 text-neon" />
              </div>

              <div id="bi-margin-chart" className="w-full h-[230px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={getMarginData()} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                    <XAxis dataKey="name" tick={{ fill: '#71717a', fontSize: 9 }} axisLine={{ stroke: '#334155' }} tickLine={false} />
                    <YAxis tick={{ fill: '#71717a', fontSize: 10 }} axisLine={{ stroke: '#334155' }} tickLine={false} />
                    <Tooltip contentStyle={{ backgroundColor: '#09090b', borderColor: '#334155', borderRadius: '8px' }} />
                    <Legend wrapperStyle={{ fontSize: 9 }} />
                    <Bar dataKey="Gross Billings ($k)" fill="#CBFB5E" radius={[2, 2, 0, 0]} maxBarSize={15} />
                    <Bar dataKey="Inferred Profit ($k)" fill="#3b82f6" radius={[2, 2, 0, 0]} maxBarSize={15} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

          {/* Footer Note */}
          <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-zinc-500 text-[10px] font-mono gap-3">
            <div className="flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-neon animate-pulse" />
              <span className="font-bold tracking-wider uppercase">DATA QUALITY INDEX: 99.8%</span>
              <span className="text-zinc-700">|</span>
              <span className="font-bold tracking-wider uppercase">ESTIMATED DAILY CACHE REFRESH: OK</span>
            </div>
            
            <div className="flex items-center space-x-1 uppercase tracking-wider font-bold">
              <Calendar className="w-3 w-3 text-neon" />
              <span>Dynamic simulated calendar ranges up to 2026-06-03</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
