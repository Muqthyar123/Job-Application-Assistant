import React, { useState } from 'react';
import { Briefcase, Layout, MessageSquare, ArrowLeft } from 'lucide-react';
import { SetupForm } from './components/SetupForm';
import { AnalysisDashboard } from './components/AnalysisDashboard';
import { ChatInterface } from './components/ChatInterface';
import { analyzeApplication } from './services/geminiService';
import { AppState, AnalysisResult, UserContext } from './types';
import { Button } from './components/ui/Button';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.SETUP);
  const [userContext, setUserContext] = useState<UserContext>({ resumeText: '', jobDescriptionText: '' });
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async (resume: string, jd: string) => {
    setIsAnalyzing(true);
    setUserContext({ resumeText: resume, jobDescriptionText: jd });
    
    try {
      const result = await analyzeApplication(resume, jd);
      setAnalysisResult(result);
      setAppState(AppState.DASHBOARD);
    } catch (error) {
      console.error("Analysis failed", error);
      alert("Analysis failed. Please check the backend server and your API key.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setAppState(AppState.SETUP);
    setAnalysisResult(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg text-white"><Briefcase className="w-5 h-5" /></div>
            <span className="font-bold text-xl tracking-tight">CareerFlow AI</span>
          </div>
          {appState === AppState.DASHBOARD && (
            <Button variant="ghost" onClick={handleReset} size="sm" className="hidden sm:flex text-gray-500 hover:text-gray-900">
              <ArrowLeft className="w-4 h-4 mr-2" />New Analysis
            </Button>
          )}
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {appState === AppState.SETUP && (
          <SetupForm onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />
        )}

        {appState === AppState.DASHBOARD && analysisResult && (
          <div className="space-y-8 animate-fade-in">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1 space-y-6">
                 <h2 className="text-2xl font-bold flex items-center gap-2"><Layout className="w-6 h-6 text-gray-400" />Analysis Results</h2>
                <AnalysisDashboard result={analysisResult} />
              </div>
              <div className="w-full md:w-[400px] lg:w-[450px] flex-shrink-0 space-y-6">
                <h2 className="text-2xl font-bold flex items-center gap-2"><MessageSquare className="w-6 h-6 text-gray-400" />AI Career Coach</h2>
                <div className="sticky top-24">
                  <ChatInterface resumeText={userContext.resumeText} jdText={userContext.jobDescriptionText} analysis={analysisResult} />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} CareerFlow AI. Powered by Google Gemini.
        </div>
      </footer>
    </div>
  );
};

export default App;
