
import { CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import type { CheckStatus, CheckItem as CheckItemType } from '../mockAi';

interface ChecklistProps {
  items: Record<string, CheckItemType>;
}

export const Checklist: React.FC<ChecklistProps> = ({ items }) => {
  const renderIcon = (status: CheckStatus) => {
    switch (status) {
      case 'pass': return <CheckCircle2 className="check-icon pass" />;
      case 'fail': return <XCircle className="check-icon fail" />;
      case 'warning': return <AlertCircle className="check-icon warning" />;
    }
  };

  const renderStatusText = (status: CheckStatus) => {
    switch (status) {
      case 'pass': return <span className="check-note pass">Good</span>;
      case 'fail': return <span className="check-note fail">Issue</span>;
      case 'warning': return <span className="check-note warning">Uncertain</span>;
    }
  };

  return (
    <>
      <div className="section-title">Requirements Checklist</div>
      <div className="checklist-list">
        {Object.entries(items).map(([key, item]) => (
          <div key={key} className="check-item">
            <div className="check-name">{key.replace('_', ' ')}</div>
            <div className="check-status-container">
              {renderStatusText(item.status)}
              {renderIcon(item.status)}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
