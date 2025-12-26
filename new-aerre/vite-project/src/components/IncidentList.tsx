import React, { useState } from 'react';
import { ConfirmModal } from './ConfirmModal';
import type { Incident, IncidentStatus } from '../types/incident';

interface IncidentListProps {
  incidents: Incident[];
  onStatusChange: (id: string, status: IncidentStatus) => void;
  onDelete: (id: string) => void;
}

export const IncidentList: React.FC<IncidentListProps> = ({
  incidents,
  onStatusChange,
  onDelete,
}) => {
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const getNextStatus = (currentStatus: IncidentStatus): IncidentStatus | null => {
    switch (currentStatus) {
      case '접수':
        return '처리중';
      case '처리중':
        return '완료';
      case '완료':
        return null;
      default:
        return null;
    }
  };

  const getSeverityClass = (severity: string): string => {
    switch (severity) {
      case '긴급':
        return 'severity-critical';
      case '높음':
        return 'severity-high';
      case '보통':
        return 'severity-medium';
      case '낮음':
        return 'severity-low';
      default:
        return '';
    }
  };

  const getStatusClass = (status: IncidentStatus): string => {
    switch (status) {
      case '접수':
        return 'status-received';
      case '처리중':
        return 'status-processing';
      case '완료':
        return 'status-completed';
      default:
        return '';
    }
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  };

  if (incidents.length === 0) {
    return (
      <div className="incident-list">
        <h2>장애 목록</h2>
        <div className="empty-state">등록된 장애가 없습니다.</div>
      </div>
    );
  }

  const handleConfirmDelete = () => {
    if (deleteTargetId) {
      onDelete(deleteTargetId);
      setDeleteTargetId(null);
    }
  };

  return (
    <div className="incident-list">
      <h2>장애 목록 ({incidents.length}건)</h2>
      <div className="incidents">
        {incidents.map(incident => {
          const nextStatus = getNextStatus(incident.status);
          return (
            <div key={incident.id} className="incident-card">
              <div className="incident-header">
                <div className="incident-meta">
                  <span className={`badge ${getSeverityClass(incident.severity)}`}>
                    {incident.severity}
                  </span>
                  <span className={`badge ${getStatusClass(incident.status)}`}>
                    {incident.status}
                  </span>
                </div>
                <button
                  onClick={() => setDeleteTargetId(incident.id)}
                  className="btn-delete"
                  title="삭제"
                >
                  ×
                </button>
              </div>

              <div className="incident-body">
                <h3>{incident.systemName}</h3>
                <p className="incident-symptom">{incident.symptom}</p>
                <div className="incident-info">
                  <span>발생일: {formatDate(incident.occurredDate)}</span>
                  <span>등록일: {formatDate(incident.createdAt)}</span>
                </div>
              </div>

              <div className="incident-actions">
                {nextStatus && (
                  <button
                    onClick={() => onStatusChange(incident.id, nextStatus)}
                    className="btn-status-change"
                  >
                    {nextStatus}로 변경
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {deleteTargetId && (
        <ConfirmModal
          title="장애 삭제"
          message="이 장애를 삭제하시겠습니까?"
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeleteTargetId(null)}
        />
      )}
    </div>
  );
};