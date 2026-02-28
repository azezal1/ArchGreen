import React, { Suspense, useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ErrorBoundary } from 'react-error-boundary';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { DarkModeProvider } from './contexts/DarkModeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SkipLink } from './components/accessibility/SkipLink';
import Login from './components/Login';
import Register from './components/Register';
import PremiumSidebar from './components/premium/PremiumSidebar';
import PremiumHeader from './components/premium/PremiumHeader';
import CommandPalette from './components/premium/CommandPalette';
import PremiumDashboard from './components/premium/PremiumDashboard';
import AIInsightsPage from './components/premium/AIInsightsPage';
import ProjectList from './components/ProjectList';
import ProjectDetails from './components/ProjectDetails';
import CreateProject from './components/CreateProject';
import Settings from './components/Settings';
import RecommendationDashboard from './components/RecommendationDashboard';
import Analytics from './components/Analytics';

const LoadingSpinner = () => (
  <div className="flex flex-col items-center justify-center min-h-screen bg-neutral-50 dark:bg-neutral-950">
    <div className="relative">
      <div className="w-16 h-16 border-4 border-neutral-200 dark:border-neutral-800 rounded-full"></div>
      <div className="absolute top-0 left-0 w-16 h-16 border-4 border-transparent border-t-emerald-500 border-r-emerald-500 rounded-full animate-spin-fast"></div>
    </div>
    <p className="mt-6 text-neutral-600 dark:text-neutral-400 font-medium animate-pulse">Loading ArchGreen...</p>
  </div>
);

const ErrorFallback = ({ error, resetErrorBoundary }) => (
  <div className="flex flex-col items-center justify-center min-h-screen bg-neutral-50 dark:bg-neutral-950 p-4">
    <div className="max-w-md w-full card-premium p-8 animate-scale-in">
      <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
        <span className="text-4xl">⚠️</span>
      </div>
      <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 mb-3 text-center">Something went wrong</h2>
      <p className="text-neutral-600 dark:text-neutral-400 mb-6 text-center">{error.message}</p>
      <button
        onClick={resetErrorBoundary}
        className="btn-primary w-full"
      >
        Try again
      </button>
    </div>
  </div>
);

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return <LoadingSpinner />;
  }
  
  return user ? children : <Navigate to="/login" />;
};

function App() {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <AuthProvider>
        <DarkModeProvider>
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/*" element={
                <PrivateRoute>
                  <>
                    <SkipLink targetId="main-content" />
                    <div className="flex h-screen bg-neutral-50 dark:bg-neutral-950 transition-colors duration-300">
                      <PremiumSidebar />
                      <div className="flex-1 flex flex-col overflow-hidden">
                        <PremiumHeader onCommandPaletteOpen={() => setCommandPaletteOpen(true)} />
                        <main 
                          id="main-content" 
                          role="main" 
                          className="flex-1 overflow-x-hidden overflow-y-auto bg-neutral-50 dark:bg-neutral-950"
                        >
                          <Routes>
                            <Route path="/" element={<PremiumDashboard />} />
                            <Route path="/projects" element={<ProjectList />} />
                            <Route path="/projects/new" element={<CreateProject />} />
                            <Route path="/projects/:id" element={<ProjectDetails />} />
                            <Route path="/projects/:id/recommendations" element={<RecommendationDashboard />} />
                            <Route path="/ai-insights" element={<AIInsightsPage />} />
                            <Route path="/analytics" element={<Analytics />} />
                            <Route path="/settings" element={<Settings />} />
                          </Routes>
                        </main>
                      </div>
                      <CommandPalette isOpen={commandPaletteOpen} onClose={() => setCommandPaletteOpen(false)} />
                    </div>
                  </>
                </PrivateRoute>
              } />
            </Routes>
            <ToastContainer
              position="top-right"
              autoClose={3000}
              hideProgressBar={false}
              newestOnTop
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="dark"
              toastClassName="glass-strong"
            />
          </Suspense>
        </DarkModeProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;