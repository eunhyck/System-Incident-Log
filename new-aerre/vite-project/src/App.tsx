import { useState } from 'react';
import { useIncidents } from './hooks/useIncidents';
import { IncidentForm } from './components/IncidentForm';
import { IncidentList } from './components/IncidentList';
import { IncidentStats } from './components/IncidentStats';
import { Toast } from './components/Toast';
import type { IncidentFormData } from './types/incident';
import './App.css';

function App() {
  const { incidents, addIncident, updateIncidentStatus, deleteIncident, getStats } = useIncidents();
  const [activeTab, setActiveTab] = useState<'form' | 'list' | 'stats'>('form');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleSubmit = (data: IncidentFormData) => {
    addIncident(data);
    setToastMessage('장애가 성공적으로 등록되었습니다.');
    setShowToast(true);
    setActiveTab('list');
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>시스템 장애 관리</h1>
      </header>

      <nav className="app-nav">
        <button
          className={activeTab === 'form' ? 'active' : ''}
          onClick={() => setActiveTab('form')}
        >
          장애 등록
        </button>
        <button
          className={activeTab === 'list' ? 'active' : ''}
          onClick={() => setActiveTab('list')}
        >
          장애 목록
        </button>
        <button
          className={activeTab === 'stats' ? 'active' : ''}
          onClick={() => setActiveTab('stats')}
        >
          통계
        </button>
      </nav>

      <main className="app-main">
        {activeTab === 'form' && <IncidentForm onSubmit={handleSubmit} />}
        {activeTab === 'list' && (
          <IncidentList
            incidents={incidents}
            onStatusChange={updateIncidentStatus}
            onDelete={deleteIncident}
          />
        )}
        {activeTab === 'stats' && <IncidentStats stats={getStats()} />}
      </main>

      {showToast && (
        <Toast
          message={toastMessage}
          type="success"
          onClose={() => setShowToast(false)}
        />
      )}
    </div>
  );
}

export default App;
