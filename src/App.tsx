import { useStore } from '@/store';
import { TabType } from '@/types';
import { Play, BookOpen, Code, Shield, AlertTriangle, CheckCircle } from 'lucide-react';
import SimulationPage from '@/components/SimulationPage';
import EducationPage from '@/components/EducationPage';
import CodeFixPage from '@/components/CodeFixPage';

function App() {
  const { tab, setTab } = useStore();

  const tabs = [
    { id: 'sim' as TabType, label: 'Simulation', icon: Play, color: 'text-blue-600' },
    { id: 'edu' as TabType, label: 'Education', icon: BookOpen, color: 'text-green-600' },
    { id: 'code' as TabType, label: 'Code & Fix', icon: Code, color: 'text-purple-600' }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <Shield className="h-8 w-8 text-blue-600" />
                <h1 className="text-2xl font-bold text-slate-900">
                  Prototype Pollution Lab
                </h1>
              </div>
            </div>
            <div className="text-sm text-slate-600">Interactive learning sandbox</div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {tabs.map(({ id, label, icon: Icon, color }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`
                  flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors
                  ${tab === id
                    ? `${color} border-current`
                    : 'text-slate-500 hover:text-slate-700 border-transparent hover:border-slate-300'
                  }
                `}
              >
                <Icon className="h-5 w-5" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {tab === 'sim' && <SimulationPage />}
        {tab === 'edu' && <EducationPage />}
        {tab === 'code' && <CodeFixPage />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="text-sm text-slate-600">
              This sandbox keeps changes isolated
            </div>
            <div className="text-sm text-slate-600">
              Practice secure coding
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
