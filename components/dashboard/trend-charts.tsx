"use client";

import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { financeTrend, taskTrend } from "@/data/mock-data";

const tooltipStyle = { background: "rgba(14, 25, 43, 0.96)", border: "1px solid rgba(133, 159, 201, 0.24)", borderRadius: 12, color: "#f3f7ff" };

export default function TrendCharts() {
  return (
    <section className="trend-grid" aria-label="趋势概览">
      <div className="trend-panel"><div className="trend-heading"><div><h2>最近七天任务完成趋势</h2><p>保持稳定比追求满格更重要</p></div><strong>68%</strong></div>
        <div className="chart-wrap" aria-label="最近七天任务完成柱状图">
          <ResponsiveContainer width="100%" height="100%"><BarChart data={taskTrend} margin={{ top: 12, right: 4, left: 4, bottom: 0 }}><CartesianGrid vertical={false} stroke="rgba(135,157,190,.09)" /><XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: "#8290a7", fontSize: 11 }} /><Tooltip cursor={{ fill: "rgba(104,125,255,.06)" }} contentStyle={tooltipStyle} /><Bar dataKey="primary" fill="#687cff" radius={[7, 7, 2, 2]} maxBarSize={26} /></BarChart></ResponsiveContainer>
        </div>
      </div>
      <div className="trend-panel finance-trend"><div className="trend-heading"><div><h2>本月收支趋势</h2><p>单位：千元 · 演示数据</p></div><span><i />收入 <i />支出</span></div>
        <div className="chart-wrap" aria-label="本月收支趋势面积图">
          <ResponsiveContainer width="100%" height="100%"><AreaChart data={financeTrend} margin={{ top: 12, right: 4, left: 4, bottom: 0 }}><defs><linearGradient id="incomeFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#69e4bd" stopOpacity={0.22} /><stop offset="1" stopColor="#69e4bd" stopOpacity={0} /></linearGradient></defs><CartesianGrid vertical={false} stroke="rgba(135,157,190,.09)" /><XAxis dataKey="label" axisLine={false} tickLine={false} tick={{ fill: "#8290a7", fontSize: 11 }} /><Tooltip contentStyle={tooltipStyle} /><Area type="monotone" dataKey="primary" stroke="#69e4bd" fill="url(#incomeFill)" strokeWidth={2} /><Area type="monotone" dataKey="secondary" stroke="#ff718d" fill="transparent" strokeWidth={2} /></AreaChart></ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
