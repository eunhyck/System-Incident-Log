import React, { useState } from 'react';
import type { IncidentFormData } from '../types/incident';

interface IncidentFormProps {
  onSubmit: (data: IncidentFormData) => void;
}

export const IncidentForm: React.FC<IncidentFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<IncidentFormData>({
    occurredDate: new Date().toISOString().split('T')[0],
    systemName: '',
    symptom: '',
    severity: '보통',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.systemName.trim() || !formData.symptom.trim()) {
      alert('시스템명과 증상을 모두 입력해주세요.');
      return;
    }
    onSubmit(formData);
    setFormData({
      occurredDate: new Date().toISOString().split('T')[0],
      systemName: '',
      symptom: '',
      severity: '보통',
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="incident-form">
      <h2>장애 등록</h2>

      <div className="form-group">
        <label htmlFor="occurredDate">발생일</label>
        <input
          type="date"
          id="occurredDate"
          name="occurredDate"
          value={formData.occurredDate}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="systemName">시스템명</label>
        <input
          type="text"
          id="systemName"
          name="systemName"
          value={formData.systemName}
          onChange={handleChange}
          placeholder="예: 결제 시스템"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="symptom">증상</label>
        <textarea
          id="symptom"
          name="symptom"
          value={formData.symptom}
          onChange={handleChange}
          placeholder="장애 증상을 입력하세요"
          rows={4}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="severity">심각도</label>
        <select
          id="severity"
          name="severity"
          value={formData.severity}
          onChange={handleChange}
          required
        >
          <option value="낮음">낮음</option>
          <option value="보통">보통</option>
          <option value="높음">높음</option>
          <option value="긴급">긴급</option>
        </select>
      </div>

      <button type="submit" className="btn-submit">등록</button>
    </form>
  );
};