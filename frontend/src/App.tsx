import './App.css';
import { useState } from 'react';
import { CreatePlanForm } from './components/CreatePlanForm';
import { PlansList } from './components/PlansList';

function App() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 p-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-12 text-center">🎓 AI Study Planner</h1>

        <div className="grid md:grid-cols-2 gap-6">
          <CreatePlanForm
            onPlanCreated={() => setRefreshKey(refreshKey + 1)}
          />
          <div key={refreshKey}>
            <PlansList />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
