import React from "react";
import "../components/metricCard.css";

export default function MetricCard({ title, value, danger = false }) {
  return (
    <div className={`metric-card ${danger ? "danger" : ""}`}>
      <h4>{title}</h4>
      <p>{value}</p>
    </div>
  );
}
