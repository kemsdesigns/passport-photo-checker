import { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { analyzeImageMock, type AnalysisResult } from './mockAi';
import { Upload } from './components/Upload';
import { Results } from './components/Results';
import './index.css';

function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleCheckPhoto = async (file: File) => {
    setLoading(true);
    setResult(null);
    try {
      const analysis = await analyzeImageMock(file);
      setResult(analysis);
    } catch (error) {
      console.error(error);
      alert('An error occurred during analysis.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
  };

  return (
    <div className="app-container">
      <Analytics />
      <div className="card-panel">
        
        {/* Header */}
        <div className="header">
          <h1>Passport Photo Checker</h1>
          <p>Let's make sure your photo is ready to go!</p>
        </div>

        {/* Main Content Area */}
        <div className="content">
          
          {/* Upload Section */}
          {!result && !loading && (
            <Upload onCheckPhoto={handleCheckPhoto} loading={loading} />
          )}

          {/* Loading State */}
          {loading && (
            <div className="loading-state">
              <div className="spinner"></div>
              <div className="loading-text">Taking a close look...</div>
            </div>
          )}

          {/* Results Section */}
          {result && !loading && (
            <Results result={result} onReset={handleReset} />
          )}

        </div>

        {/* Footer */}
        <div className="footer">
          This is a quick check to guide you. Final approval depends on official verification.
        </div>

      </div>
    </div>
  );
}

export default App;

