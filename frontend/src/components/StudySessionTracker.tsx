import { useState, useEffect } from 'react';
import { studyPlansApi } from '../api';

interface StudySessionTrackerProps {
  planId: string;
  onSessionLogged: () => void;
}

export function StudySessionTracker({ planId, onSessionLogged }: StudySessionTrackerProps) {
  const [showForm, setShowForm] = useState(false);
  const [plan, setPlan] = useState<any>(null);
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [quiz, setQuiz] = useState<any>(null);
  const [formData, setFormData] = useState({
    topic: '',
    durationMinutes: 30,
    completionScore: 80,
    quizResult: 'pass',
  });

  useEffect(() => {
    loadPlan();
  }, [planId]);

  const loadPlan = async () => {
    try {
      const res = await studyPlansApi.getById(planId);
      setPlan(res.data);

      const recRes = await studyPlansApi.getSpacedRepetition(planId);
      setRecommendations(recRes.data);
    } catch (err) {
      console.error('Failed to load plan', err);
    }
  };

  const handleLogSession = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await studyPlansApi.logSession(planId, formData);
      setFormData({ topic: '', durationMinutes: 30, completionScore: 80, quizResult: 'pass' });
      setShowForm(false);
      onSessionLogged();
      loadPlan();
    } catch (err) {
      console.error('Failed to log session', err);
    }
  };

  const handleGetQuiz = async (topic: string) => {
    try {
      const res = await studyPlansApi.getQuiz(planId, topic);
      setQuiz(res.data);
    } catch (err) {
      console.error('Failed to load quiz', err);
    }
  };

  if (!plan) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-4 bg-white p-6 rounded-lg shadow">
      <h2 className="text-2xl font-bold">Study Session Tracker</h2>

      {recommendations.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 p-4 rounded">
          <h3 className="font-bold mb-2">📚 Topics to Review (Spaced Repetition)</h3>
          <div className="space-y-2">
            {recommendations.map(topic => (
              <div key={topic} className="flex justify-between items-center">
                <span>{topic}</span>
                <button
                  onClick={() => handleGetQuiz(topic)}
                  className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                >
                  Take Quiz
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {quiz && (
        <div className="border-l-4 border-purple-600 pl-4 py-4">
          <h3 className="font-bold mb-3">Quiz</h3>
          {quiz.map((q: any, i: number) => (
            <div key={i} className="mb-4">
              <p className="font-medium mb-2">Q{i + 1}: {q.question}</p>
              <div className="space-y-1 ml-4">
                {q.options.map((opt: string, j: number) => (
                  <label key={j} className="block">
                    <input type="radio" name={`q${i}`} /> {opt}
                  </label>
                ))}
              </div>
            </div>
          ))}
          <button
            onClick={() => setQuiz(null)}
            className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400 text-sm"
          >
            Close Quiz
          </button>
        </div>
      )}

      {!showForm ? (
        <button
          onClick={() => setShowForm(true)}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          Log Study Session
        </button>
      ) : (
        <form onSubmit={handleLogSession} className="space-y-3 border-t pt-4">
          <div>
            <label className="block text-sm font-medium mb-1">Topic</label>
            <input
              type="text"
              placeholder="Topic studied"
              value={formData.topic}
              onChange={e => setFormData({ ...formData, topic: e.target.value })}
              className="w-full px-3 py-2 border rounded"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Duration (minutes)</label>
            <input
              type="number"
              min="5"
              value={formData.durationMinutes}
              onChange={e => setFormData({ ...formData, durationMinutes: parseInt(e.target.value) })}
              className="w-full px-3 py-2 border rounded"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Quiz Score (%)</label>
            <input
              type="number"
              min="0"
              max="100"
              value={formData.completionScore}
              onChange={e => setFormData({ ...formData, completionScore: parseInt(e.target.value) })}
              className="w-full px-3 py-2 border rounded"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Quiz Result</label>
            <select
              value={formData.quizResult}
              onChange={e => setFormData({ ...formData, quizResult: e.target.value })}
              className="w-full px-3 py-2 border rounded"
            >
              <option>pass</option>
              <option>fail</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            Submit Session
          </button>
        </form>
      )}
    </div>
  );
}
