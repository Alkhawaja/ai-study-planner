import { useEffect, useState } from 'react';
import { studyPlansApi } from '../api';

interface StudyPlan {
  id: string;
  title: string;
  subject: string;
  durationDays: number;
  completionPercentage: number;
  schedule: Record<string, any>;
  learningGoals: string[];
  sessions: any[];
}

export function PlansList() {
  const [plans, setPlans] = useState<StudyPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<StudyPlan | null>(null);

  useEffect(() => {
    loadPlans();
  }, []);

  const loadPlans = async () => {
    try {
      const res = await studyPlansApi.getAll();
      setPlans(res.data);
    } catch (err) {
      console.error('Failed to load plans', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this study plan?')) return;
    try {
      await studyPlansApi.delete(id);
      setPlans(plans.filter(p => p.id !== id));
      setSelectedPlan(null);
    } catch (err) {
      console.error('Delete failed', err);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading study plans...</div>;
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Your Study Plans</h2>

      {plans.length === 0 ? (
        <p className="text-gray-600">No study plans yet. Create one to get started!</p>
      ) : (
        <div className="grid gap-4">
          {plans.map(plan => (
            <div
              key={plan.id}
              className="border rounded p-4 cursor-pointer hover:bg-gray-50"
              onClick={() => setSelectedPlan(plan)}
            >
              <h3 className="font-bold text-lg">{plan.title}</h3>
              <p className="text-sm text-gray-600">{plan.subject}</p>
              <div className="mt-2">
                <div className="w-full bg-gray-200 rounded h-2">
                  <div
                    className="bg-blue-600 h-2 rounded"
                    style={{ width: `${plan.completionPercentage}%` }}
                  />
                </div>
                <p className="text-xs text-gray-600 mt-1">{plan.completionPercentage}% complete</p>
              </div>
              <button
                onClick={e => {
                  e.stopPropagation();
                  handleDelete(plan.id);
                }}
                className="mt-2 text-red-600 text-sm hover:underline"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}

      {selectedPlan && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-96 overflow-y-auto">
            <h3 className="text-2xl font-bold mb-4">{selectedPlan.title}</h3>

            <div className="mb-4">
              <h4 className="font-bold mb-2">Learning Goals:</h4>
              <ul className="list-disc list-inside space-y-1">
                {selectedPlan.learningGoals.map((goal, i) => (
                  <li key={i} className="text-sm">{goal}</li>
                ))}
              </ul>
            </div>

            <div className="mb-4">
              <h4 className="font-bold mb-2">Schedule:</h4>
              <div className="space-y-2">
                {Object.entries(selectedPlan.schedule).map(([day, details]: any) => (
                  <div key={day} className="text-sm border-l-4 border-blue-600 pl-3">
                    <p className="font-medium">{day}- {details.topic || 'Topics'}</p>
                    <p className="text-gray-600">{details.duration_minutes || 60} mins</p>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedPlan(null)}
              className="w-full bg-gray-300 py-2 rounded hover:bg-gray-400"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
