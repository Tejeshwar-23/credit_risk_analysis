import React, { useState } from 'react';
import axios from 'axios';
import Header from './components/Header';
import InputForm from './components/InputForm';
import InsightsDashboard from './components/InsightsDashboard';
import { LayoutDashboard } from 'lucide-react';
import './index.css';

const App = () => {
  const [prediction, setPrediction] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handlePredict = async (formData) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await axios.post('http://localhost:5001/predict', formData);
      setPrediction(response.data);
    } catch (err) {
      console.error('Prediction error:', err);
      setError(err.response?.data?.error || 'Failed to connect to analysis server');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container">
      <Header />
      
      <main className="main-content">
        <InputForm onSubmit={handlePredict} isLoading={isLoading} />
        
        <div className="results-panel">
          {error && (
            <div className="card" style={{ borderLeft: '4px solid var(--risk-high)' }}>
              <p style={{ color: 'var(--risk-high)', fontWeight: 600 }}>Error</p>
              <p style={{ fontSize: '0.9rem' }}>{error}</p>
            </div>
          )}
          
          {prediction ? (
            <InsightsDashboard result={prediction} />
          ) : (
            !error && (
              <div className="fallback-state card">
                <LayoutDashboard size={64} color="var(--border-color)" />
                <h3>Ready to Analyze</h3>
                <p>Enter applicant details on the left to analyze credit risk and get automated insights.</p>
              </div>
            )
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
