import React from 'react';
import type { IncidentStats as IIncidentStats } from '../types/incident';

interface IncidentStatsProps {
  stats: IIncidentStats;
}

export const IncidentStats: React.FC<IncidentStatsProps> = ({ stats }) => {
  return (
    <div className="incident-stats">
      <h2>장애 통계</h2>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">총 장애 수</div>
          <div className="stat-value">{stats.totalCount}건</div>
        </div>

        <div className="stat-card">
          <div className="stat-label">처리 완료</div>
          <div className="stat-value">{stats.completedCount}건</div>
        </div>

        <div className="stat-card highlight">
          <div className="stat-label">완료 비율</div>
          <div className="stat-value">{stats.completionRate}%</div>
        </div>
      </div>

      <div className="status-breakdown">
        <h3>상태별 현황</h3>
        <div className="breakdown-items">
          <div className="breakdown-item">
            <span className="breakdown-label">
              <span className="badge status-received">접수</span>
            </span>
            <span className="breakdown-value">{stats.statusCounts.접수}건</span>
          </div>
          <div className="breakdown-item">
            <span className="breakdown-label">
              <span className="badge status-processing">처리중</span>
            </span>
            <span className="breakdown-value">{stats.statusCounts.처리중}건</span>
          </div>
          <div className="breakdown-item">
            <span className="breakdown-label">
              <span className="badge status-completed">완료</span>
            </span>
            <span className="breakdown-value">{stats.statusCounts.완료}건</span>
          </div>
        </div>
      </div>
    </div>
  );
};