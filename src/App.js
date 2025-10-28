import React, { Suspense } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ErrorBoundary } from 'react-error-boundary';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { DarkModeProvider } from './contexts/DarkModeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SkipLink } from './components/accessibility/SkipLink';
import Login from './components/Login';
import Register from './components/Register';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import ProjectList from './components/ProjectList';
import ProjectDetails from './components/ProjectDetails';
import CreateProject from './components/CreateProject';
import Settings from './components/Settings';
import RecommendationDashboard from './components/RecommendationDashboard';
import Analytics from './components/Analytics';

const LoadingSpinner = () => (
  <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 via-green-50/20 to-blue-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
    <div className="relative">
      <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-200 dark:border-gray-700"></div>
      <div className="animate-spin rounded-full h-16 w-16 border-4 border-transparent border-t-primary-500 border-r-blue-500 absolute top-0 left-0"></div>
    </div>
    <p className="mt-6 text-gray-600 dark:text-gray-400 font-medium animate-pulse">Loading ArchGreen...</p>
  </div>
);

const ErrorFallback = ({ error, resetErrorBoundary }) => (
  <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-red-50 to-orange-50 dark:from-gray-900 dark:to-gray-800 p-4">
    <div className="max-w-md w-full glass-strong rounded-3xl p-8 shadow-lift-lg animate-scale-in">
      <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
        <span className="text-4xl">⚠️</span>
      </div>
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-3 text-center">Something went wrong</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-6 text-center">{error.message}</p>
      <button
        onClick={resetErrorBoundary}
        className="w-full px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200"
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
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <AuthProvider>
        <DarkModeProvider>
          <Suspense fallback={<LoadingSpinner />}>
            <SkipLink targetId="main-content" />
            <div className="flex h-screen bg-background-light dark:bg-background-dark dark:text-white transition-colors duration-200">
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/*" element={
                  <PrivateRoute>
                    <>
                      <aside aria-label="Main navigation">
                        <Sidebar />
                      </aside>
                      <div className="flex-1 flex flex-col overflow-hidden">
                        <header role="banner">
                          <Header />
                        </header>
                        <main 
                          id="main-content" 
                          role="main" 
                          className="flex-1 overflow-x-hidden overflow-y-auto bg-background-light dark:bg-background-dark"
                        >
                          <Routes>
                            <Route path="/" element={<Dashboard />} />
                            <Route path="/projects" element={<ProjectList />} />
                            <Route path="/projects/new" element={<CreateProject />} />
                            <Route path="/projects/:id" element={<ProjectDetails />} />
                            <Route path="/projects/:id/recommendations" element={<RecommendationDashboard />} />
                            <Route path="/analytics" element={<Analytics />} />
                            <Route path="/settings" element={<Settings />} />
                          </Routes>
                        </main>
                      </div>
                    </>
                  </PrivateRoute>
                } />
              </Routes>
            </div>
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
              theme="colored"
            />
          </Suspense>
        </DarkModeProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;