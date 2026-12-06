"use client";

import Card from "react-bootstrap/Card";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { ApplicationStats, Application } from "@/types/application";
import { StatusDistributionItem } from "@/lib/statistics";
import StatusBadge from "./StatusBadge";

interface DashboardStatsProps {
  stats: ApplicationStats;
  distribution: StatusDistributionItem[];
}

// ─── Shared sub-components ────────────────────────────────────────────────────

interface StatCardProps {
  label: string;
  value: number | string;
  icon: React.ReactNode;
  accentColor: string;
}

function StatCard({ label, value, icon, accentColor }: StatCardProps) {
  return (
    <Card className="stat-card h-100">
      <Card.Body className="p-0">
        <div className="stat-card-inner">
          <div className="stat-card-accent-bar" style={{ backgroundColor: accentColor }} />
          <div className="stat-card-content">
            <div
              className="stat-card-icon"
              style={{ color: accentColor, backgroundColor: `${accentColor}1a` }}
            >
              {icon}
            </div>
            <div className="stat-card-text">
              <div className="stat-number">{value}</div>
              <div className="stat-label">{label}</div>
            </div>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}

function CardHeader({ title, badge }: { title: string; badge?: string | number }) {
  return (
    <div className="detail-card-header">
      <span className="detail-card-title">{title}</span>
      {badge !== undefined && <span className="detail-card-count">{badge}</span>}
    </div>
  );
}

// ─── KPI config ───────────────────────────────────────────────────────────────

const STAT_CONFIGS: {
  key: keyof ApplicationStats;
  label: string;
  accentColor: string;
  isPercent?: boolean;
  icon: React.ReactNode;
}[] = [
  {
    key: "total",
    label: "Total Applications",
    accentColor: "#34d399",
    icon: (
      <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
        <path d="M2 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v13.5a.5.5 0 0 1-.777.416L8 13.101l-5.223 2.815A.5.5 0 0 1 2 15.5V2z" />
      </svg>
    ),
  },
  {
    key: "applied",
    label: "Applied",
    accentColor: "#60a5fa",
    icon: (
      <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
        <path d="M4 1.5H3a2 2 0 0 0-2 2V14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V3.5a2 2 0 0 0-2-2h-1v1h1a1 1 0 0 1 1 1V14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1h1v-1z" />
        <path d="M9.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5h3z" />
      </svg>
    ),
  },
  {
    key: "interview",
    label: "Interviews",
    accentColor: "#2dd4bf",
    icon: (
      <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
        <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
        <path d="M4.285 9.567a.5.5 0 0 1 .683.183A3.498 3.498 0 0 0 8 11.5a3.498 3.498 0 0 0 3.032-1.75.5.5 0 1 1 .866.5A4.498 4.498 0 0 1 8 12.5a4.498 4.498 0 0 1-3.898-2.25.5.5 0 0 1 .183-.683zM7 6.5C7 7.328 6.552 8 6 8s-1-.672-1-1.5S5.448 5 6 5s1 .672 1 1.5zm4 0c0 .828-.448 1.5-1 1.5s-1-.672-1-1.5S9.448 5 10 5s1 .672 1 1.5z" />
      </svg>
    ),
  },
  {
    key: "offer",
    label: "Offers",
    accentColor: "#34d399",
    icon: (
      <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
        <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
      </svg>
    ),
  },
  {
    key: "rejected",
    label: "Rejected",
    accentColor: "#f87171",
    icon: (
      <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
        <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM5.354 4.646a.5.5 0 1 0-.708.708L7.293 8l-2.647 2.646a.5.5 0 0 0 .708.708L8 8.707l2.646 2.647a.5.5 0 0 0 .708-.708L8.707 8l2.647-2.646a.5.5 0 0 0-.708-.708L8 7.293 5.354 4.646z" />
      </svg>
    ),
  },
  {
    key: "underReview",
    label: "Under Review",
    accentColor: "#fbbf24",
    icon: (
      <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
        <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm.93-9.412-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" />
      </svg>
    ),
  },
  {
    key: "thisMonth",
    label: "This Month",
    accentColor: "#a78bfa",
    icon: (
      <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
        <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z" />
      </svg>
    ),
  },
  {
    key: "successRate",
    label: "Success Rate",
    accentColor: "#34d399",
    isPercent: true,
    icon: (
      <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
        <path d="M10.97 4.97a.75.75 0 0 1 1.07 1.05l-3.99 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093 3.473-4.425a.267.267 0 0 1 .02-.022z" />
        <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8z" />
      </svg>
    ),
  },
];

// ─── Main component ───────────────────────────────────────────────────────────

export default function DashboardStats({ stats, distribution }: DashboardStatsProps) {
  return (
    <div className="dashboard-stats">

      {/* Row 1 — KPI cards */}
      <Row className="g-3 mb-3">
        {STAT_CONFIGS.map((cfg) => {
          const raw = stats[cfg.key];
          const value = cfg.isPercent ? `${raw}%` : (raw as number | string);
          return (
            <Col key={cfg.key} xs={6} sm={4} md={3} xl={3}>
              <StatCard label={cfg.label} value={value} icon={cfg.icon} accentColor={cfg.accentColor} />
            </Col>
          );
        })}
      </Row>

      {/* Row 2 — Monthly activity + Status distribution */}
      <Row className="g-3 mb-3">
        <Col xs={12} lg={8}>
          <MonthlyActivityCard data={stats.monthlyActivity} />
        </Col>
        <Col xs={12} lg={4}>
          <StatusDistributionCard distribution={distribution} />
        </Col>
      </Row>

      {/* Row 3 — Recent apps + Top companies + Locations + Pipeline */}
      <Row className="g-3 mb-3">
        <Col xs={12} md={6} lg={4}>
          <Card className="stat-card h-100">
            <Card.Body>
              <CardHeader title="Recent Applications" badge={stats.recentApplications.length} />
              <div className="mt-3">
                {stats.recentApplications.length > 0 ? (
                  <RecentApplicationCard applications={stats.recentApplications} />
                ) : (
                  <p className="text-muted small">No applications yet.</p>
                )}
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={12} md={6} lg={4}>
          <TopCompaniesCard companies={stats.topCompanies} />
        </Col>
        <Col xs={12} md={6} lg={4}>
          <TopLocationsCard locations={stats.topLocations} />
        </Col>
      </Row>

      {/* Row 4 — Response funnel + Pipeline */}
      <Row className="g-3">
        <Col xs={12} md={6} lg={5}>
          <ResponseFunnelCard stats={stats} />
        </Col>
        <Col xs={12} md={6} lg={4}>
          <PipelineCard stats={stats} />
        </Col>
        <Col xs={12} md={12} lg={3}>
          <RejectionInsightCard stats={stats} />
        </Col>
      </Row>
    </div>
  );
}

// ─── Module: Monthly Activity bar chart ──────────────────────────────────────

function MonthlyActivityCard({ data }: { data: ApplicationStats["monthlyActivity"] }) {
  const max = Math.max(...data.map((d) => d.count), 1);
  // Show every other label to avoid crowding on small screens
  return (
    <Card className="stat-card h-100">
      <Card.Body>
        <CardHeader title="Monthly Activity" badge="Last 12 months" />
        <div className="monthly-chart mt-3">
          {data.map((d, i) => (
            <div key={i} className="monthly-bar-col">
              <div className="monthly-bar-wrap">
                <div
                  className="monthly-bar-fill"
                  style={{ height: `${Math.max((d.count / max) * 100, d.count > 0 ? 6 : 0)}%` }}
                  title={`${d.label}: ${d.count}`}
                />
              </div>
              <div className="monthly-bar-value">{d.count > 0 ? d.count : ""}</div>
              <div className="monthly-bar-label">{i % 2 === 0 ? d.label : ""}</div>
            </div>
          ))}
        </div>
      </Card.Body>
    </Card>
  );
}

// ─── Module: Status Distribution ─────────────────────────────────────────────

function StatusDistributionCard({ distribution }: { distribution: StatusDistributionItem[] }) {
  return (
    <Card className="stat-card h-100">
      <Card.Body>
        <CardHeader title="Status Distribution" />
        {distribution.length === 0 ? (
          <p className="text-muted small mt-3">No data yet.</p>
        ) : (
          <div className="d-flex flex-column gap-3 mt-3">
            {distribution.map((item) => (
              <div key={item.status}>
                <div className="d-flex justify-content-between align-items-center mb-1">
                  <span className="dist-label">{item.status}</span>
                  <div className="d-flex align-items-center gap-2">
                    <span className="dist-pct">{item.percentage}%</span>
                    <span className="dist-count">{item.count}</span>
                  </div>
                </div>
                <div className="status-bar-track">
                  <div
                    className="status-bar-fill"
                    style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </Card.Body>
    </Card>
  );
}

// ─── Module: Top Companies ────────────────────────────────────────────────────

function TopCompaniesCard({ companies }: { companies: ApplicationStats["topCompanies"] }) {
  const max = Math.max(...companies.map((c) => c.count), 1);
  return (
    <Card className="stat-card h-100">
      <Card.Body>
        <CardHeader title="Top Companies Applied To" />
        {companies.length === 0 ? (
          <p className="text-muted small mt-3">No data yet.</p>
        ) : (
          <div className="d-flex flex-column gap-2 mt-3">
            {companies.map((c, i) => (
              <div key={c.name} className="top-row">
                <span className="top-row-rank">#{i + 1}</span>
                <div className="top-row-body">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span className="top-row-name">{c.name}</span>
                    <span className="top-row-count">{c.count}</span>
                  </div>
                  <div className="status-bar-track">
                    <div
                      className="status-bar-fill"
                      style={{ width: `${(c.count / max) * 100}%`, backgroundColor: "#60a5fa" }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card.Body>
    </Card>
  );
}

// ─── Module: Top Locations ────────────────────────────────────────────────────

function TopLocationsCard({ locations }: { locations: ApplicationStats["topLocations"] }) {
  const max = Math.max(...locations.map((l) => l.count), 1);
  const PIN = (
    <svg width="11" height="11" fill="currentColor" viewBox="0 0 16 16" style={{ flexShrink: 0 }}>
      <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
    </svg>
  );
  return (
    <Card className="stat-card h-100">
      <Card.Body>
        <CardHeader title="Top Locations" />
        {locations.length === 0 ? (
          <p className="text-muted small mt-3">No data yet.</p>
        ) : (
          <div className="d-flex flex-column gap-2 mt-3">
            {locations.map((l) => (
              <div key={l.location} className="top-row">
                <span className="top-row-pin" style={{ color: "#34d399" }}>{PIN}</span>
                <div className="top-row-body">
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span className="top-row-name">{l.location}</span>
                    <span className="top-row-count">{l.count}</span>
                  </div>
                  <div className="status-bar-track">
                    <div
                      className="status-bar-fill"
                      style={{ width: `${(l.count / max) * 100}%`, backgroundColor: "#34d399" }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card.Body>
    </Card>
  );
}

// ─── Module: Response Funnel ──────────────────────────────────────────────────

function ResponseFunnelCard({ stats }: { stats: ApplicationStats }) {
  const submitted = stats.total - stats.interested;
  const responded = submitted - stats.applied; // applied but no response yet excluded
  const advanced = stats.interview + stats.assessment + stats.offer;

  const stages = [
    { label: "Submitted", value: submitted, color: "#60a5fa", width: 100 },
    {
      label: "Got a Response",
      value: responded,
      color: "#2dd4bf",
      width: submitted > 0 ? Math.round((responded / submitted) * 100) : 0,
    },
    {
      label: "Advanced to Interview",
      value: advanced,
      color: "#34d399",
      width: submitted > 0 ? Math.round((advanced / submitted) * 100) : 0,
    },
    {
      label: "Received Offer",
      value: stats.offer,
      color: "#a78bfa",
      width: submitted > 0 ? Math.round((stats.offer / submitted) * 100) : 0,
    },
  ];

  return (
    <Card className="stat-card h-100">
      <Card.Body>
        <CardHeader title="Application Funnel" />
        <div className="d-flex flex-column gap-3 mt-3">
          {stages.map((s) => (
            <div key={s.label}>
              <div className="d-flex justify-content-between align-items-center mb-1">
                <span className="dist-label">{s.label}</span>
                <div className="d-flex align-items-center gap-2">
                  <span className="dist-pct">{s.width}%</span>
                  <span className="dist-count">{s.value}</span>
                </div>
              </div>
              <div className="status-bar-track funnel-track">
                <div
                  className="status-bar-fill"
                  style={{ width: `${s.width}%`, backgroundColor: s.color }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card.Body>
    </Card>
  );
}

// ─── Module: Pipeline ─────────────────────────────────────────────────────────

function PipelineCard({ stats }: { stats: ApplicationStats }) {
  const rows = [
    { label: "Interested", value: stats.interested, color: "#94a3b8" },
    { label: "Assessment", value: stats.assessment, color: "#a78bfa" },
    { label: "Withdrawn", value: stats.withdrawn, color: "#6b7280" },
  ];
  const activePipeline = stats.applied + stats.interview + stats.underReview;
  const conversionRate =
    stats.total > 0
      ? `${Math.round(((stats.interview + stats.offer) / stats.total) * 100)}%`
      : "—";

  return (
    <Card className="stat-card h-100">
      <Card.Body>
        <CardHeader title="Pipeline" />
        <div className="d-flex flex-column gap-3 mt-3">
          {rows.map((r) => (
            <div key={r.label} className="d-flex align-items-center justify-content-between">
              <div className="d-flex align-items-center gap-2">
                <span className="pipeline-dot" style={{ backgroundColor: r.color }} />
                <span className="pipeline-row-label">{r.label}</span>
              </div>
              <span className="pipeline-row-value">{r.value}</span>
            </div>
          ))}
        </div>
        <div className="pipeline-divider" />
        <div className="pipeline-summary-row">
          <span className="pipeline-summary-label">Active pipeline</span>
          <span className="pipeline-summary-value">{activePipeline}</span>
        </div>
        <div className="pipeline-summary-row">
          <span className="pipeline-summary-label">Conversion rate</span>
          <span className="pipeline-summary-value accent">{conversionRate}</span>
        </div>
        <div className="pipeline-summary-row">
          <span className="pipeline-summary-label">Response rate</span>
          <span className="pipeline-summary-value accent">{stats.responseRate}%</span>
        </div>
      </Card.Body>
    </Card>
  );
}

// ─── Module: Rejection Insight ────────────────────────────────────────────────

function RejectionInsightCard({ stats }: { stats: ApplicationStats }) {
  const submitted = stats.total - stats.interested;
  const rejectionRate = submitted > 0 ? Math.round((stats.rejected / submitted) * 100) : 0;
  const stillPending = stats.applied + stats.underReview + stats.assessment;
  const ghostRate =
    submitted > 0 ? Math.round((stats.applied / submitted) * 100) : 0;

  const metrics = [
    { label: "Rejection rate", value: `${rejectionRate}%`, color: "#f87171" },
    { label: "Still pending", value: stillPending, color: "#fbbf24" },
    { label: "No response yet", value: `${ghostRate}%`, color: "#6b7280" },
  ];

  return (
    <Card className="stat-card h-100">
      <Card.Body>
        <CardHeader title="Outcomes" />
        <div className="d-flex flex-column gap-4 mt-3">
          {metrics.map((m) => (
            <div key={m.label} className="outcome-row">
              <div className="outcome-value" style={{ color: m.color }}>
                {m.value}
              </div>
              <div className="outcome-label">{m.label}</div>
            </div>
          ))}
        </div>
      </Card.Body>
    </Card>
  );
}

// ─── Module: Recent Applications ─────────────────────────────────────────────

function RecentApplicationCard({ applications }: { applications: Application[] }) {
  function formatDate(iso: string): string {
    const [year, month, day] = iso.split("-");
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return `${months[parseInt(month, 10) - 1]} ${parseInt(day, 10)}, ${year}`;
  }

  return (
    <div className="d-flex flex-column gap-0">
      {applications.map((app, idx) => (
        <div
          key={app.id}
          className={`recent-app-row${idx < applications.length - 1 ? " recent-app-row--bordered" : ""}`}
        >
          <div className="recent-app-company">{app.companyName}</div>
          <div className="recent-app-role">{app.roleTitle}</div>
          <div className="d-flex align-items-center justify-content-between mt-1">
            <StatusBadge status={app.status} />
            <span className="recent-app-date">{formatDate(app.applicationDate)}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
