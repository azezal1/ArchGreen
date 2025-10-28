import React, { useEffect, useRef, useState } from 'react';
import { Chart } from 'chart.js/auto';
import { 
  CategoryScale, 
  LinearScale, 
  TimeScale, 
  BarController, 
  BarElement,
  Tooltip
} from 'chart.js';
import 'chartjs-adapter-date-fns';
import PropTypes from 'prop-types';
import { ErrorBoundary } from 'react-error-boundary';
import api from '../utils/api';

Chart.register(
  CategoryScale,
  LinearScale,
  TimeScale,
  BarController,
  BarElement,
  Tooltip
);

const ErrorFallback = ({ error, resetErrorBoundary }) => (
  <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
    <h3 className="text-red-800 dark:text-red-200 font-medium mb-2">Error loading chart:</h3>
    <p className="text-red-600 dark:text-red-300 mb-4">{error.message}</p>
    <button
      onClick={resetErrorBoundary}
      className="bg-red-100 dark:bg-red-800 text-red-700 dark:text-red-200 px-4 py-2 rounded"
    >
      Retry
    </button>
  </div>
);

ErrorFallback.propTypes = {
  error: PropTypes.object.isRequired,
  resetErrorBoundary: PropTypes.func.isRequired
};

function GanttChart({ phases }) {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  // Validate dates and handle invalid ones
  const validPhases = phases.filter(phase => {
    const start = new Date(phase.startDate);
    const end = new Date(phase.endDate);
    return !isNaN(start) && !isNaN(end) && start <= end;
  });

  useEffect(() => {
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    const ctx = chartRef.current.getContext('2d');

    const minDate = Math.min(...phases.map(phase => new Date(phase.startDate)));
    const maxDate = Math.max(...phases.map(phase => new Date(phase.endDate)));

    const data = {
      labels: phases.map(phase => phase.name),
      datasets: [{
        data: phases.map(phase => ({
          x: [new Date(phase.startDate), new Date(phase.endDate)],
          y: phase.name,
          progress: phase.completion || 0
        })),
        backgroundColor: phases.map(phase => 
          `rgba(5, 150, 105, ${phase.completion / 100})`
        ),
        borderColor: '#059669',
        borderWidth: 1,
        barPercentage: 0.5
      }]
    };

    chartInstance.current = new Chart(ctx, {
      type: 'bar',
      data,
      options: {
        indexAxis: 'y',
        scales: {
          x: {
            type: 'time',
            time: {
              unit: 'day',
              displayFormats: {
                day: 'MMM D'
              }
            },
            min: minDate,
            max: maxDate
          },
          y: {
            beginAtZero: true
          }
        },
        plugins: {
          tooltip: {
            callbacks: {
              label: (context) => {
                const phase = phases[context.dataIndex];
                const start = new Date(phase.startDate).toLocaleDateString();
                const end = new Date(phase.endDate).toLocaleDateString();
                return [
                  `Duration: ${start} - ${end}`,
                  `Progress: ${phase.completion}%`,
                  `Dependencies: ${phase.dependencies.join(', ') || 'None'}`
                ];
              }
            }
          }
        }
      }
    });

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [phases]);

  return (
    <canvas ref={chartRef} className="w-full h-96" />
  );
}

GanttChart.propTypes = {
  phases: PropTypes.arrayOf(
    PropTypes.shape({
      name: PropTypes.string.isRequired,
      startDate: PropTypes.string.isRequired,
      endDate: PropTypes.string.isRequired,
      completion: PropTypes.number.isRequired,
      dependencies: PropTypes.arrayOf(PropTypes.string).isRequired
    })
  ).isRequired
};

function Timeline({ projectId }) {
  const [timelineData, setTimelineData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTimelineData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await api.get(`/api/projects/${projectId}/timeline`);
        setTimelineData(response.data);
      } catch (err) {
        setError(err.message || 'Failed to load timeline data');
      } finally {
        setIsLoading(false);
      }
    };

    fetchTimelineData();
  }, [projectId]);

  const addPhase = async (phase) => {
    try {
      const response = await api.post(`/api/projects/${projectId}/phases`, phase);
      setTimelineData(prev => ({
        ...prev,
        phases: [...prev.phases, response.data]
      }));
    } catch (err) {
      throw new Error('Failed to add phase: ' + err.message);
    }
  };

  const updatePhase = async (phaseId, updates) => {
    try {
      const response = await api.patch(`/api/projects/${projectId}/phases/${phaseId}`, updates);
      setTimelineData(prev => ({
        ...prev,
        phases: prev.phases.map(phase => 
          phase.id === phaseId ? { ...phase, ...response.data } : phase
        )
      }));
    } catch (err) {
      throw new Error('Failed to update phase: ' + err.message);
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-6"></div>
          <div className="h-96 bg-gray-100 dark:bg-gray-900 rounded mb-6"></div>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-24 bg-gray-100 dark:bg-gray-900 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
          <h3 className="text-red-800 dark:text-red-200 font-medium mb-2">Error</h3>
          <p className="text-red-600 dark:text-red-300">{error}</p>
        </div>
      </div>
    );
  }

  if (!timelineData?.phases?.length) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
          Project Timeline
        </h2>
        <p className="text-gray-600 dark:text-gray-400">No timeline data available.</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
        Project Timeline
      </h2>

      <ErrorBoundary
        FallbackComponent={ErrorFallback}
        onReset={() => {
          // Reset the chart
          if (chartInstance.current) {
            chartInstance.current.destroy();
          }
        }}
      >
        <div className="mb-6">
          <GanttChart phases={timelineData.phases} />
        </div>
      </ErrorBoundary>

      <div className="space-y-4">
        {timelineData.phases.map((phase) => (
          <div
            key={phase.id}
            className="p-4 border dark:border-gray-700 rounded-lg hover:shadow-sm transition-shadow duration-200"
          >
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-medium text-gray-900 dark:text-white">
                {phase.name}
              </h3>
              <span className={`text-sm px-2 py-1 rounded ${
                phase.completion === 100 
                  ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200'
                  : phase.completion > 0
                  ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-200'
                  : 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-200'
              }`}>
                {phase.completion}% Complete
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Start: {new Date(phase.startDate).toLocaleDateString()}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  End: {new Date(phase.endDate).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Dependencies: {phase.dependencies.length ? 
                    phase.dependencies.join(', ') : 
                    'None'}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
      {
        name: 'Documentation',
        startDate: '2025-10-15',
        endDate: '2025-11-15',
        completion: 60,
        dependencies: ['Planning']
      },
      {
        name: 'Implementation',
        startDate: '2025-11-01',
        endDate: '2025-12-15',
        completion: 30,
        dependencies: ['Documentation']
      },
      {
        name: 'Review',
        startDate: '2025-12-15',
        endDate: '2026-01-15',
        completion: 0,
        dependencies: ['Implementation']
      }
    ]
  });

  const addPhase = (phase) => {
    setTimelineData(prev => ({
      ...prev,
      phases: [...prev.phases, phase]
    }));
  };

  const updatePhase = (index, updates) => {
    setTimelineData(prev => ({
      ...prev,
      phases: prev.phases.map((phase, i) => 
        i === index ? { ...phase, ...updates } : phase
      )
    }));
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
        Project Timeline
      </h2>

      <div className="mb-6">
        <GanttChart phases={timelineData.phases} />
      </div>

      <div className="space-y-4">
        {timelineData.phases.map((phase, index) => (
          <div
            key={index}
            className="p-4 border dark:border-gray-700 rounded-lg"
          >
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-medium">{phase.name}</h3>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {phase.completion}% Complete
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Start: {new Date(phase.startDate).toLocaleDateString()}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  End: {new Date(phase.endDate).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Dependencies: {phase.dependencies.join(', ') || 'None'}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

Timeline.propTypes = {
  projectId: PropTypes.string.isRequired
};

export default Timeline;