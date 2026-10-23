import React from 'react';
import { CheckCircle2, Clock, Circle, AlertCircle } from 'lucide-react';
import './Timeline.css';

export default function Timeline({ timeline = [] }) {
  if (!timeline || timeline.length === 0) {
    return <div className="timeline-empty">No timeline activity recorded yet.</div>;
  }

  return (
    <div className="civic-timeline">
      {timeline.map((item, idx) => {
        const isDone = item.done;
        const isLast = idx === timeline.length - 1;
        const isRejected = item.step.toLowerCase().includes('reject');

        return (
          <div key={idx} className={`timeline-item ${isDone ? 'done' : 'pending'} ${isRejected ? 'rejected' : ''}`}>
            <div className="timeline-marker">
              <div className="marker-icon-wrapper">
                {isRejected ? (
                  <AlertCircle size={14} className="marker-icon text-red" />
                ) : isDone ? (
                  <CheckCircle2 size={14} className="marker-icon text-green" />
                ) : (
                  <Circle size={10} className="marker-icon text-muted" />
                )}
              </div>
              {!isLast && <div className={`timeline-connector ${isDone ? 'connector-done' : ''}`} />}
            </div>
            <div className="timeline-content">
              <div className="timeline-header">
                <h4 className="timeline-step-title">{item.step}</h4>
                <span className="timeline-date">{item.date}</span>
              </div>
              {item.note && <p className="timeline-note">{item.note}</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
