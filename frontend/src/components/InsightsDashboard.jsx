import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { AlertCircle, Lightbulb, Activity } from 'lucide-react';

ChartJS.register(ArcElement, Tooltip, Legend);

const InsightsDashboard = ({ result }) => {
  if (!result) return null;

  const { risk_probability, risk_level, decision, reasons, suggestions } = result;
  
  // Calculate confidence (complement of risk probability)
  const riskPercent = Math.round(risk_probability * 100);
  
  const getRiskColor = (level) => {
    switch (level.toLowerCase()) {
      case 'high': return 'var(--risk-high)';
      case 'medium': return 'var(--risk-medium)';
      case 'low': return 'var(--risk-low)';
      default: return 'var(--text-muted)';
    }
  };

  const chartData = {
    labels: ['Risk', 'Safe'],
    datasets: [
      {
        data: [riskPercent, 100 - riskPercent],
        backgroundColor: [
          getRiskColor(risk_level),
          '#e2e8f0' // light gray for the remainder
        ],
        borderWidth: 0,
        cutout: '80%'
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false }
    }
  };

  return (
    <div className="card fade-in">
      <h2 className="card-title">Analysis Results</h2>
      
      <div className="risk-header">
        <div className="chart-container">
          <Doughnut data={chartData} options={chartOptions} />
          <div className="confidence-overlay">
            <div className="percent">{riskPercent}%</div>
            <div className="label">Risk</div>
          </div>
        </div>
        
        <h3 className="risk-level" style={{ color: getRiskColor(risk_level) }}>
          {risk_level} Risk
        </h3>
        <p style={{ fontWeight: 600, fontSize: '1.1rem', marginTop: '0.25rem' }}>
          Decision: {decision}
        </p>
      </div>

      <div className="info-section">
        <h3><AlertCircle size={18} color="var(--risk-medium)" /> Explanation</h3>
        <ul>
          {reasons.map((reason, idx) => (
            <li key={idx}>{reason}</li>
          ))}
        </ul>
      </div>

      <div className="info-section">
        <h3><Lightbulb size={18} color="var(--risk-low)" /> Suggestions</h3>
        <ul>
          {suggestions.map((suggestion, idx) => (
            <li key={idx}>{suggestion}</li>
          ))}
        </ul>
      </div>

      <div className="info-section">
        <h3><Activity size={18} color="var(--primary)" /> Why this matters</h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          High-risk applicants have a statistically higher likelihood of default. 
          Identifying these profiles early allows for risk mitigation, such as adjusting loan terms or requesting collateral.
        </p>
      </div>

      <div className="disclaimer">
        Predictions are probabilistic and should support decision-making, not replace it.
      </div>
    </div>
  );
};

export default InsightsDashboard;
