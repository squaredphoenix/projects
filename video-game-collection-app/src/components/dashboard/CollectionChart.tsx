'use client';

import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import { Game } from '@/lib/types';

interface CollectionChartProps {
  stats: {
    playing: number;
    completed: number;
    completed100: number;
    notStarted: number;
  };
  games: Game[];
}

const STATUS_COLORS = {
  'Not Started': '#95a5a6',
  'Playing': '#3498db',
  'Completed': '#2ecc71',
  '100% Done': '#f1c40f',
};

const PLATFORM_COLOR = '#7c6fcd';

const CustomTooltip = ({ active, payload }: { active?: boolean; payload?: { name: string; value: number }[] }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        borderRadius: 8,
        padding: '8px 12px',
        fontSize: '0.8rem',
        color: 'var(--text-primary)',
      }}>
        <strong>{payload[0].name}</strong>: {payload[0].value}
      </div>
    );
  }
  return null;
};

export default function CollectionChart({ stats, games }: CollectionChartProps) {
  const statusData = [
    { name: 'Not Started', value: stats.notStarted },
    { name: 'Playing', value: stats.playing },
    { name: 'Completed', value: stats.completed },
    { name: '100% Done', value: stats.completed100 },
  ].filter(d => d.value > 0);

  // Top platforms
  const platformCounts: Record<string, number> = {};
  games.filter(g => g.status.owned).forEach(g => {
    g.platforms.forEach(p => {
      platformCounts[p] = (platformCounts[p] ?? 0) + 1;
    });
  });
  const platformData = Object.entries(platformCounts)
    .map(([name, value]) => ({ name: name.replace('PlayStation', 'PS').replace('Nintendo ', 'N.'), value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 8);

  return (
    <div className="d-flex gap-3 flex-wrap">
      {/* Status pie chart */}
      {statusData.length > 0 && (
        <div
          className="vgc-card"
          style={{ flex: '1 1 240px', padding: '1.25rem', minWidth: 240 }}
        >
          <div className="section-heading" style={{ marginBottom: '0.75rem' }}>Status Breakdown</div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="45%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
              >
                {statusData.map(entry => (
                  <Cell
                    key={entry.name}
                    fill={STATUS_COLORS[entry.name as keyof typeof STATUS_COLORS]}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                iconSize={8}
                formatter={value => (
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Platform bar chart */}
      {platformData.length > 0 && (
        <div
          className="vgc-card"
          style={{ flex: '2 1 320px', padding: '1.25rem', minWidth: 280 }}
        >
          <div className="section-heading" style={{ marginBottom: '0.75rem' }}>Games by Platform</div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={platformData} margin={{ top: 5, right: 10, left: -20, bottom: 40 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 10, fill: 'var(--text-secondary)' }}
                angle={-35}
                textAnchor="end"
                interval={0}
              />
              <YAxis tick={{ fontSize: 10, fill: 'var(--text-secondary)' }} allowDecimals={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" fill={PLATFORM_COLOR} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
