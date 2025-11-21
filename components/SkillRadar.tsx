import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
  Tooltip
} from 'recharts';
import { INITIAL_SKILL_DATA } from '../constants';

const SkillRadar: React.FC = () => {
  return (
    <div className="w-full h-[350px] bg-slate-900/50 rounded-xl border border-slate-800 p-4">
      <h3 className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-2 text-center">
        Skill Gap Analysis
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={INITIAL_SKILL_DATA}>
          <PolarGrid stroke="#334155" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          
          <Radar
            name="Current (Java Web)"
            dataKey="javaDev"
            stroke="#06b6d4" // cyan-500
            strokeWidth={2}
            fill="#06b6d4"
            fillOpacity={0.3}
          />
          <Radar
            name="Target (Quant Dev)"
            dataKey="quantDev"
            stroke="#10b981" // emerald-500
            strokeWidth={2}
            fill="#10b981"
            fillOpacity={0.3}
          />
          <Legend wrapperStyle={{ paddingTop: '20px' }}/>
          <Tooltip 
            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#e2e8f0' }}
            itemStyle={{ color: '#e2e8f0' }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SkillRadar;