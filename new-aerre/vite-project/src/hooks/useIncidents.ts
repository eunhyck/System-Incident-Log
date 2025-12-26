import { useState, useEffect, useRef } from 'react';
import type { Incident, IncidentFormData, IncidentStatus, IncidentStats } from '../types/incident';

const STORAGE_KEY = 'incidents';

const getInitialIncidents = (): Incident[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Failed to parse incidents from localStorage:', error);
  }
  return [];
};

export const useIncidents = () => {
  const [incidents, setIncidents] = useState<Incident[]>(getInitialIncidents);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(incidents));
  }, [incidents]);

  const addIncident = (data: IncidentFormData): Incident => {
    const newIncident: Incident = {
      id: `incident-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`,
      ...data,
      status: '접수',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setIncidents(prev => [newIncident, ...prev]);
    return newIncident;
  };

  const updateIncidentStatus = (id: string, status: IncidentStatus): void => {
    setIncidents(prev =>
      prev.map(incident =>
        incident.id === id
          ? { ...incident, status, updatedAt: new Date().toISOString() }
          : incident
      )
    );
  };

  const deleteIncident = (id: string): void => {
    setIncidents(prev => prev.filter(incident => incident.id !== id));
  };

  const getStats = (): IncidentStats => {
    const totalCount = incidents.length;
    const completedCount = incidents.filter(i => i.status === '완료').length;
    const completionRate = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

    const statusCounts = {
      접수: incidents.filter(i => i.status === '접수').length,
      처리중: incidents.filter(i => i.status === '처리중').length,
      완료: incidents.filter(i => i.status === '완료').length,
    };

    return {
      totalCount,
      completedCount,
      completionRate: Math.round(completionRate * 10) / 10,
      statusCounts,
    };
  };

  return {
    incidents,
    addIncident,
    updateIncidentStatus,
    deleteIncident,
    getStats,
  };
};