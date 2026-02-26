import { useState } from 'react';
import { studyPlansApi } from '../api';

interface CreatePlanFormProps {
  onPlanCreated: () => void;
}

export function CreatePlanForm({ onPlanCreated }: CreatePlanFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    subject: '',
    durationDays: 7,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await studyPlansApi.create(formData);
      setFormData({ title: '', description: '', subject: '', durationDays: 7 });
      onPlanCreated();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create plan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-lg shadow">
      <h2 className="text-2xl font-bold">Create Study Plan</h2>

      <div>
        <label className="block text-sm font-medium mb-1">Plan Title</label>
        <input
          type="text"
          placeholder="e.g., Master React Hooks"
          value={formData.title}
          onChange={e => setFormData({ ...formData, title: e.target.value })}
          className="w-full px-4 py-2 border rounded"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Subject</label>
        <input
          type="text"
          placeholder="e.g., React, Python, History"
          value={formData.subject}
          onChange={e => setFormData({ ...formData, subject: e.target.value })}
          className="w-full px-4 py-2 border rounded"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Description</label>
        <textarea
          placeholder="What do you want to learn? Include any prerequisites or goals..."
          value={formData.description}
          onChange={e => setFormData({ ...formData, description: e.target.value })}
          className="w-full px-4 py-2 border rounded h-24"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Duration (days)</label>
        <input
          type="number"
          min="1"
          max="90"
          value={formData.durationDays}
          onChange={e => setFormData({ ...formData, durationDays: parseInt(e.target.value) })}
          className="w-full px-4 py-2 border rounded"
        />
      </div>

      {error && <p className="text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? 'Creating Plan...' : 'Generate Study Plan'}
      </button>
    </form>
  );
}
