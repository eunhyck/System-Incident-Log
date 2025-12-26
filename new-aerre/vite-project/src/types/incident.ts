export type IncidentStatus = '접수' | '처리중' | '완료';

export type IncidentSeverity = '낮음' | '보통' | '높음' | '긴급';

export interface Incident {
  id: string;
  occurredDate: string;
  systemName: string;
  symptom: string;
  severity: IncidentSeverity;
  status: IncidentStatus;
  createdAt: string;
  updatedAt: string;
}

export interface IncidentFormData {
  occurredDate: string;
  systemName: string;
  symptom: string;
  severity: IncidentSeverity;
}

export interface IncidentStats {
  totalCount: number;
  completedCount: number;
  completionRate: number;
  statusCounts: {
    접수: number;
    처리중: number;
    완료: number;
  };
}