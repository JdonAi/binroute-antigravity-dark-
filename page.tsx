"use client";

import { motion, Variants } from "framer-motion";
import { MOCK_STATS } from "@/lib/data";
import { TrendingUp, TrendingDown, MoreHorizontal } from "lucide-react";
import { AreaChart } from "@tremor/react";

const chartdata = [
  { date: "Apr 7", "Total Collected": 120 },
  { date: "Apr 13", "Total Collected": 180 },
  { date: "Apr 19", "Total Collected": 140 },
  { date: "Apr 25", "Total Collected": 210 },
  { date: "May 2", "Total Collected": 250 },
  { date: "May 8", "Total Collected": 190 },
  { date: "May 14", "Total Collected": 310 },
  { date: "May 21", "Total Collected": 280 },
  { date: "May 28", "Total Collected": 400 },
  { date: "Jun 3", "Total Collected": 360 },
  { date: "Jun 9", "Total Collected": 450 },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

export default function Dashboard() {
  const stats = [
    { 
      name: "Total Volume", 
      value: "14,250", 
      unit: "kg",
      change: "+12.5%", 
      trend: "up",
      subtext: "Trending up this month",
      subtextDesc: "Volume for the last 6 months"
    },
    { 
      name: "Critical Alerts", 
      value: MOCK_STATS.fullBins.toString(),
      unit: "",
      change: "-20%", 
      trend: "down",
      subtext: "Down 20% this period",
      subtextDesc: "Overflow needs attention"
    },
    { 
      name: "Active Routes", 
      value: "45,678", 
      unit: "",
      change: "+12.5%", 
      trend: "up",
      subtext: "Strong operational retention",
      subtextDesc: "Efficiency exceeds targets"
    },
    { 
      name: "Growth Rate", 
      value: "4.5%", 
      unit: "",
      change: "+4.5%", 
      trend: "up",
      subtext: "Steady performance increase",
      subtextDesc: "Meets growth projections"
    },
  ];

  return (
    <motion.div 
      className="space-y-6 max-w-[1600px] mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            className="p-5 rounded-2xl bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] flex flex-col justify-between h-[160px] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.02)] hover:-translate-y-1 hover:bg-white/[0.04] transition-all duration-300"
          >
            <div>
              <div className="flex justify-between items-center mb-2">
                <p className="text-sm font-medium text-[#A1A1AA]">{stat.name}</p>
                <div className="flex items-center gap-1 text-xs font-medium text-[#FAFAFA]">
                  {stat.trend === "up" ? (
                    <TrendingUp className="w-3 h-3 text-[#A1A1AA]" />
                  ) : (
                    <TrendingDown className="w-3 h-3 text-[#A1A1AA]" />
                  )}
                  {stat.change}
                </div>
              </div>
              <div className="flex items-baseline gap-1">
                <p className="text-3xl font-bold text-[#FAFAFA]">{stat.value}</p>
                {stat.unit && <span className="text-[#A1A1AA] text-sm">{stat.unit}</span>}
              </div>
            </div>
            
            <div>
              <div className="flex items-center gap-1">
                <p className="text-xs font-medium text-[#FAFAFA]">{stat.subtext}</p>
                {stat.trend === "up" ? (
                  <TrendingUp className="w-3 h-3 text-[#A1A1AA]" />
                ) : (
                  <TrendingDown className="w-3 h-3 text-[#A1A1AA]" />
                )}
              </div>
              <p className="text-[11px] text-[#A1A1AA] mt-0.5">{stat.subtextDesc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div variants={itemVariants} className="p-6 rounded-2xl bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.02)] hover:-translate-y-1 hover:bg-white/[0.04] transition-all duration-300">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-base font-semibold text-[#FAFAFA]">Total Collected</h3>
            <p className="text-sm text-[#A1A1AA]">Volume for the last 3 months</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 text-xs font-medium bg-white/[0.05] text-[#FAFAFA] border border-white/[0.05] rounded-lg hover:bg-white/[0.1] transition-colors">Last 3 months</button>
            <button className="px-3 py-1.5 text-xs font-medium text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors">Last 30 days</button>
            <button className="px-3 py-1.5 text-xs font-medium text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors">Last 7 days</button>
          </div>
        </div>

        <div className="h-72 w-full relative">
          <svg style={{ width: 0, height: 0, position: 'absolute' }} aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="colorFuchsia" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#d946ef" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#d946ef" stopOpacity={0}/>
              </linearGradient>
            </defs>
          </svg>
          <AreaChart
            className="h-full w-full"
            data={chartdata}
            index="date"
            categories={["Total Collected"]}
            colors={["fuchsia"]}
            yAxisWidth={0}
            showYAxis={false}
            showGridLines={false}
            showLegend={false}
            showAnimation={true}
            curveType="monotone"
          />
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="rounded-2xl border border-white/[0.05] bg-white/[0.02] backdrop-blur-xl overflow-hidden shadow-[inset_0_1px_0_0_rgba(255,255,255,0.02)] hover:-translate-y-1 hover:bg-white/[0.04] transition-all duration-300">
        <div className="flex items-center justify-between p-4 border-b border-white/[0.05]">
          <div className="flex gap-4">
            <button className="text-xs font-medium text-[#FAFAFA] bg-white/[0.05] px-3 py-1.5 rounded-full border border-white/[0.05]">Outline</button>
            <button className="text-xs font-medium text-[#A1A1AA] hover:text-[#FAFAFA] px-3 py-1.5 flex items-center gap-1">
              Past Performance <span className="bg-white/[0.1] text-[10px] px-1.5 rounded-full">3</span>
            </button>
            <button className="text-xs font-medium text-[#A1A1AA] hover:text-[#FAFAFA] px-3 py-1.5 flex items-center gap-1">
              Key Personnel <span className="bg-white/[0.1] text-[10px] px-1.5 rounded-full">2</span>
            </button>
            <button className="text-xs font-medium text-[#A1A1AA] hover:text-[#FAFAFA] px-3 py-1.5">Focus Documents</button>
          </div>
          <div className="flex gap-2">
            <button className="text-xs font-medium text-[#FAFAFA] border border-white/[0.05] px-3 py-1.5 rounded-lg hover:bg-white/[0.05]">Customize Columns</button>
            <button className="text-xs font-medium text-[#FAFAFA] border border-white/[0.05] px-3 py-1.5 rounded-lg hover:bg-white/[0.05] flex items-center gap-1">
              <span>+</span> Add Section
            </button>
          </div>
        </div>
        
        <table className="w-full text-left text-sm">
          <thead className="bg-white/[0.02] text-[#A1A1AA] text-xs uppercase border-b border-white/[0.05]">
            <tr>
              <th className="px-4 py-3 font-medium w-10">
                <input type="checkbox" className="rounded border-white/[0.1] bg-white/[0.05]" />
              </th>
              <th className="px-4 py-3 font-medium">Header</th>
              <th className="px-4 py-3 font-medium">Section Type</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Target</th>
              <th className="px-4 py-3 font-medium">Limit</th>
              <th className="px-4 py-3 font-medium">Reviewer</th>
              <th className="px-4 py-3 font-medium w-10"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.05]">
            <tr className="hover:bg-white/[0.02] transition-colors">
              <td className="px-4 py-3">
                <input type="checkbox" className="rounded border-white/[0.1] bg-white/[0.05]" />
              </td>
              <td className="px-4 py-3 text-[#FAFAFA] font-medium">Zone A Collection</td>
              <td className="px-4 py-3 text-[#A1A1AA]"><span className="px-2 py-1 bg-white/[0.05] rounded border border-white/[0.05] text-[11px]">Primary</span></td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-1.5 text-[#A1A1AA] text-[11px] border border-white/[0.05] px-2 py-1 rounded w-fit">
                  <div className="w-1.5 h-1.5 rounded-full border border-[#A1A1AA]"></div>
                  In Process
                </div>
              </td>
              <td className="px-4 py-3 text-[#FAFAFA]">18</td>
              <td className="px-4 py-3 text-[#FAFAFA]">5</td>
              <td className="px-4 py-3 text-[#FAFAFA]">Eddie Lake</td>
              <td className="px-4 py-3 text-[#A1A1AA]"><MoreHorizontal className="w-4 h-4" /></td>
            </tr>
            <tr className="hover:bg-white/[0.02] transition-colors">
              <td className="px-4 py-3">
                <input type="checkbox" className="rounded border-white/[0.1] bg-white/[0.05]" />
              </td>
              <td className="px-4 py-3 text-[#FAFAFA] font-medium">Zone B Overflow</td>
              <td className="px-4 py-3 text-[#A1A1AA]"><span className="px-2 py-1 bg-white/[0.05] rounded border border-white/[0.05] text-[11px]">Secondary</span></td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-1.5 text-[#A1A1AA] text-[11px] border border-white/[0.05] px-2 py-1 rounded w-fit">
                  <div className="w-1.5 h-1.5 rounded-full border border-fuchsia-400 bg-fuchsia-400"></div>
                  Completed
                </div>
              </td>
              <td className="px-4 py-3 text-[#FAFAFA]">42</td>
              <td className="px-4 py-3 text-[#FAFAFA]">10</td>
              <td className="px-4 py-3 text-[#FAFAFA]">Sarah Jenkins</td>
              <td className="px-4 py-3 text-[#A1A1AA]"><MoreHorizontal className="w-4 h-4" /></td>
            </tr>
            <tr className="hover:bg-white/[0.02] transition-colors">
              <td className="px-4 py-3">
                <input type="checkbox" className="rounded border-white/[0.1] bg-white/[0.05]" />
              </td>
              <td className="px-4 py-3 text-[#FAFAFA] font-medium">Maintenance</td>
              <td className="px-4 py-3 text-[#A1A1AA]"><span className="px-2 py-1 bg-white/[0.05] rounded border border-white/[0.05] text-[11px]">Fleet</span></td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-1.5 text-[#A1A1AA] text-[11px] border border-white/[0.05] px-2 py-1 rounded w-fit">
                  <div className="w-1.5 h-1.5 rounded-full border border-purple-400 bg-purple-400"></div>
                  Pending
                </div>
              </td>
              <td className="px-4 py-3 text-[#FAFAFA]">12</td>
              <td className="px-4 py-3 text-[#FAFAFA]">2</td>
              <td className="px-4 py-3 text-[#FAFAFA]">Marcus Chen</td>
              <td className="px-4 py-3 text-[#A1A1AA]"><MoreHorizontal className="w-4 h-4" /></td>
            </tr>
          </tbody>
        </table>
      </motion.div>
    </motion.div>
  );
}
