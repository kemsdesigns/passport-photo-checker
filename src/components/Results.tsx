
import { CheckCircle2, XCircle, AlertCircle, RefreshCw } from 'lucide-react';
import type { AnalysisResult } from '../mockAi';
import { Checklist } from './Checklist';

interface ResultsProps {
  result: AnalysisResult;
  onReset: () => void;
}

export const Results: React.FC<ResultsProps> = ({ result, onReset }) => {
  const renderVerdictIcon = (verdict: string) => {
    if (verdict === 'Pass') return <CheckCircle2 className="check-icon pass" />;
    if (verdict === 'Fail') return <XCircle className="check-icon fail" />;
    return <AlertCircle className="check-icon warning" />;
  };

  const verdictClass = result.verdict.toLowerCase().replace(' ', '_');

  return (
    <div className="results-section">
      <div className={`verdict-banner ${verdictClass}`}>
        {renderVerdictIcon(result.verdict)}
        {result.verdict}
      </div>

      <Checklist items={result.checklist} />

      {(result.issues.length > 0 || result.fixes.length > 0) && (
        <div className="issues-fixes">
          {result.issues.length > 0 && (
            <div className="list-container issues">
              <h3><XCircle size={18} /> What needs fixing</h3>
              <ul>
                {result.issues.map((issue, idx) => (
                  <li key={idx}>{issue}</li>
                ))}
              </ul>
            </div>
          )}

          {result.fixes.length > 0 && (
            <div className="list-container fixes">
              <h3><CheckCircle2 size={18} /> How to fix it</h3>
              <ul>
                {result.fixes.map((fix, idx) => (
                  <li key={idx}>{fix}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      <button className="reset-btn" onClick={onReset}>
        <RefreshCw size={16} /> Check Another Photo
      </button>
    </div>
  );
};
