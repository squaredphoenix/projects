"use client";

import "./dashboard.css";

import pokemon from "@/data/pokedex.json";
import { calculatePokemonStats, getGenerationProgress } from "@/utils/stats";
import { Pokemon } from "@/types/pokemon";

import {
  Container,
  Row,
  Col,
  Card,
  ProgressBar,
  Table,
  Badge,
} from "react-bootstrap";

export default function Home() {
  const stats = calculatePokemonStats(pokemon as Pokemon[]);

  const generationProgress = getGenerationProgress(stats);

  return (
    <Container fluid className="dex-dashboard p-3">
      {/* Header */}
      <Card className="dex-card shadow-sm mb-3">
        <Card.Body className="py-3">
          <h2 className="mb-1">🌿 Living Dex Dashboard</h2>

          <div className="dex-muted">Pokémon collection progress</div>
        </Card.Body>
      </Card>

      {/* Summary Cards */}
      <Row className="g-2 mb-3">
        <DashboardCard title="Total Pokémon" value={stats.totalEntries} />

        <DashboardCard
          title="Captured"
          value={stats.capturedCount}
          variant="success"
        />

        <DashboardCard
          title="Missing"
          value={stats.totalEntries - stats.capturedCount}
          variant="danger"
        />

        <DashboardCard
          title="Forms"
          value={Object.keys(stats.formCounts).length}
        />
      </Row>

      <Row className="g-3">
        {/* Generation Progress */}
        <Col lg={8}>
          <Card className="dex-card shadow-sm">
            <Card.Header>Generation Progress</Card.Header>
            <Card.Body>
              {generationProgress.map((gen) => (
                <div key={gen.generation} className="mb-3">
                  <div className="d-flex justify-content-between small mb-1">
                    <strong>{gen.generation}</strong>
                    <span>
                      {gen.captured}/{gen.total} ({gen.percent})
                    </span>
                  </div>
                  <ProgressBar
                    className="dex-progress"
                    now={Number(gen.percent.replace("%", ""))}
                  />
                </div>
              ))}
            </Card.Body>
          </Card>
        </Col>

        {/* Forms */}
        <Col lg={4}>
          <Card className="dex-card shadow-sm">
            <Card.Header>Forms</Card.Header>
            <Card.Body>
              <Row className="g-2">
                {Object.entries(stats.formCounts).map(([form, count]) => (
                  <Col xs={6} key={form}>
                    <Card className="dex-card border">
                      <Card.Body className="p-2">
                        <div className="small dex-muted">{form}</div>

                        <Badge className="dex-badge">{count}</Badge>
                      </Card.Body>
                    </Card>
                  </Col>
                ))}
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Generation Table */}
      <Card className="dex-card shadow-sm mt-3">
        <Card.Header>Generation Details</Card.Header>
        <Table responsive className="table-dark-green mb-0">
          <thead>
            <tr>
              <th>Generation</th>
              <th>Total</th>
              <th>Captured</th>
              <th>Completion</th>
            </tr>
          </thead>
          <tbody>
            {generationProgress.map((gen) => (
              <tr key={gen.generation}>
                <td>{gen.generation}</td>
                <td>{gen.total}</td>
                <td>{gen.captured}</td>
                <td>
                  <Badge
                    bg={gen.percent === "100.0%" ? "success" : "secondary"}
                  >
                    {gen.percent}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </Container>
  );
}

function DashboardCard({
  title,
  value,
  variant = "primary",
}: {
  title: string;
  value: number;
  variant?: string;
}) {
  return (
    <Col xs={6} lg={3}>
      <Card className="dex-card shadow-sm h-100">
        <Card.Body className="py-2">
          <div className="dex-muted small">{title}</div>
          <div className={`fs-2 fw-bold text-${variant}`}>{value}</div>
        </Card.Body>
      </Card>
    </Col>
  );
}
