'use client';

import React from 'react';
import { Row, Col } from 'react-bootstrap';
import { Library, Heart, Gamepad2, CheckCircle, Star, Moon } from 'lucide-react';

interface StatsData {
  owned: number;
  wishlist: number;
  playing: number;
  completed: number;
  completed100: number;
  notStarted: number;
  completionPercentage: number;
}

interface StatCardProps {
  icon: React.ReactNode;
  value: number | string;
  label: string;
  color: string;
  bgColor: string;
}

function StatCard({ icon, value, label, color, bgColor }: StatCardProps) {
  return (
    <div className="stat-card">
      <div className="stat-icon" style={{ background: bgColor, color }}>
        {icon}
      </div>
      <div className="stat-info">
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  );
}

export default function StatCards({ stats }: { stats: StatsData }) {
  return (
    <Row className="g-3 mb-4">
      <Col xs={6} md={4} xl={2}>
        <StatCard
          icon={<Library size={22} />}
          value={stats.owned}
          label="Games Owned"
          color="#7c6fcd"
          bgColor="rgba(124,111,205,0.15)"
        />
      </Col>
      <Col xs={6} md={4} xl={2}>
        <StatCard
          icon={<Gamepad2 size={22} />}
          value={stats.playing}
          label="Playing Now"
          color="#3498db"
          bgColor="rgba(52,152,219,0.15)"
        />
      </Col>
      <Col xs={6} md={4} xl={2}>
        <StatCard
          icon={<CheckCircle size={22} />}
          value={stats.completed}
          label="Completed"
          color="#2ecc71"
          bgColor="rgba(46,204,113,0.15)"
        />
      </Col>
      <Col xs={6} md={4} xl={2}>
        <StatCard
          icon={<Star size={22} />}
          value={stats.completed100}
          label="100% Complete"
          color="#f1c40f"
          bgColor="rgba(241,196,15,0.15)"
        />
      </Col>
      <Col xs={6} md={4} xl={2}>
        <StatCard
          icon={<Moon size={22} />}
          value={stats.notStarted}
          label="Not Started"
          color="#95a5a6"
          bgColor="rgba(149,165,166,0.15)"
        />
      </Col>
      <Col xs={6} md={4} xl={2}>
        <StatCard
          icon={<Heart size={22} />}
          value={stats.wishlist}
          label="Wishlisted"
          color="#9b59b6"
          bgColor="rgba(155,89,182,0.15)"
        />
      </Col>
    </Row>
  );
}
