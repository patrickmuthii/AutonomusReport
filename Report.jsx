import { useEffect, useState } from "react";

/**
 * AUTONOMOUS REPORT SYSTEM (React JSX)
 * - Auto-generates reports
 * - Simulates live data feed
 * - Runs analysis engine
 * - Stores report history
 * - Allows download
 */

export default function App() {
  const [reports, setReports] = useState([]);
  const [running, setRunning] = useState(true);
  const [intervalMs, setIntervalMs] = useState(5000);

  /**
   * -----------------------------
   * SIMULATED DATA ENGINE
   * Replace with API / MT5 / DB
   * -----------------------------
   */
  const fetchData = () => {
    return {
      symbol: "XAUUSD",
      timeframe: "5m",
      price: +(2300 + Math.random() * 200).toFixed(2),
      volatility: +(Math.random() * 3).toFixed(2),
      volume: Math.floor(1000 + Math.random() * 5000),
      trendStrength: +(Math.random()).toFixed(2),
      time: new Date().toISOString(),
    };
  };

  /**
   * -----------------------------
   * ANALYSIS ENGINE
   * -----------------------------
   */
  const analyze = (data) => {
    let bias = "NEUTRAL";

    if (data.trendStrength > 0.7 && data.volatility > 1.5) {
      bias = "BULLISH";
    } else if (data.trendStrength < 0.3 && data.volatility > 1.5) {
      bias = "BEARISH";
    }

    const confidence =
      bias === "NEUTRAL"
        ? 40
        : Math.min(95, Math.round(data.trendStrength * 100));

    const recommendation =
      bias === "BULLISH"
        ? "Look for LONG entries on pullbacks"
        : bias === "BEARISH"
        ? "Look for SHORT entries on retracements"
        : "Wait for clearer structure";

    return { bias, confidence, recommendation };
  };

  /**
   * -----------------------------
   * REPORT BUILDER
   * -----------------------------
   */
  const buildReport = (data, analysis) => {
    return {
      id: Date.now(),
      timestamp: data.time,
      symbol: data.symbol,
      timeframe: data.timeframe,
      price: data.price,
      volatility: data.volatility,
      volume: data.volume,
      trendStrength: data.trendStrength,
      bias: analysis.bias,
      confidence: analysis.confidence,
      recommendation: analysis.recommendation,
    };
  };

  /**
   * -----------------------------
   * AUTONOMOUS LOOP
   * -----------------------------
   */
  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      const data = fetchData();
      const analysis = analyze(data);
      const report = buildReport(data, analysis);

      setReports((prev) => [report, ...prev.slice(0, 20)]);
    }, intervalMs);

    return () => clearInterval(interval);
  }, [running, intervalMs]);

  /**
   * -----------------------------
   * DOWNLOAD REPORT
   * -----------------------------
   */
  const downloadReport = (report) => {
    const text = `
AUTONOMOUS REPORT
========================
Time: ${report.timestamp}
Symbol: ${report.symbol}
Timeframe: ${report.timeframe}

PRICE DATA
- Price: ${report.price}
- Volatility: ${report.volatility}
- Volume: ${report.volume}
- Trend Strength: ${report.trendStrength}

ANALYSIS
- Bias: ${report.bias}
- Confidence: ${report.confidence}%
- Recommendation: ${report.recommendation}
========================
`;

    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `report_${report.id}.txt`;
    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>Autonomous Report System</h1>

      {/* Controls */}
      <div style={{ marginBottom: 20 }}>
        <button onClick={() => setRunning(!running)}>
          {running ? "Stop" : "Start"}
        </button>

        <select
          value={intervalMs}
          onChange={(e) => setIntervalMs(Number(e.target.value))}
          style={{ marginLeft: 10 }}
        >
          <option value={2000}>2s</option>
          <option value={5000}>5s</option>
          <option value={10000}>10s</option>
        </select>
      </div>

      {/* Reports */}
      <div>
        {reports.map((r) => (
          <div
            key={r.id}
            style={{
              border: "1px solid #ccc",
              marginBottom: 10,
              padding: 10,
            }}
          >
            <h3>{r.symbol} ({r.timeframe})</h3>
            <p>Time: {r.timestamp}</p>
            <p>Price: {r.price}</p>
            <p>Bias: <b>{r.bias}</b></p>
            <p>Confidence: {r.confidence}%</p>
            <p>Recommendation: {r.recommendation}</p>

            <button onClick={() => downloadReport(r)}>
              Download Report
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}