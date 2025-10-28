/**
 * Analytics Dashboard
 * Comprehensive analytics for green building platform
 */

import { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Award, 
  Users, 
  MapPin, 
  DollarSign, 
  Target,
  BarChart3,
  Activity,
  CheckCircle2,
  Clock,
  Building2
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import * as analyticsApi from '../utils/analyticsApi';

const COLORS = ['#059669', '#3B82F6', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981'];

function StatCard({ icon: Icon, title, value, subtitle, trend, color }) {
  return (
    <div className="glass-strong rounded-2xl p-6 hover-lift">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <div className={`p-3 bg-gradient-to-br ${color} rounded-xl`}>
              <Icon size={24} className="text-white" />
            </div>
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
              {title}
            </h3>
          </div>
          <p className="text-3xl font-bold text-gray-800 dark:text-white mt-2">
            {value}
          </p>
          {subtitle && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {subtitle}
            </p>
          )}
        </div>
        {trend && (
          <div className={`flex items-center gap-1 px-2 py-1 rounded-lg ${
            trend > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            <TrendingUp size={16} className={trend < 0 ? 'rotate-180' : ''} />
            <span className="text-sm font-semibold">{Math.abs(trend)}%</span>
          </div>
        )}
      </div>
    </div>
  );
}

function Analytics() {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('6months');
  
  // State for different analytics data
  const [dashboardData, setDashboardData] = useState(null);
  const [successRateData, setSuccessRateData] = useState(null);
  const [creditAdoptionData, setCreditAdoptionData] = useState(null);
  const [engagementData, setEngagementData] = useState(null);
  const [geographicData, setGeographicData] = useState(null);
  const [roiData, setROIData] = useState(null);
  const [predictiveData, setPredictiveData] = useState(null);

  useEffect(() => {
    loadAnalyticsData();
  }, [timeRange]);

  const loadAnalyticsData = async () => {
    try {
      setLoading(true);
      
      // Load all analytics data
      const [dashboard, successRate, creditAdoption, engagement, geographic, roi, predictive] = 
        await Promise.all([
          analyticsApi.getDashboardAnalytics(),
          analyticsApi.getSuccessRateMetrics(timeRange),
          analyticsApi.getCreditAdoptionAnalysis(),
          analyticsApi.getEngagementFunnel(),
          analyticsApi.getGeographicData(),
          analyticsApi.getROIAnalysis(),
          analyticsApi.getPredictiveAnalytics()
        ]);

      setDashboardData(dashboard.data);
      setSuccessRateData(successRate.data);
      setCreditAdoptionData(creditAdoption.data);
      setEngagementData(engagement.data);
      setGeographicData(geographic.data);
      setROIData(roi.data);
      setPredictiveData(predictive.data);
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50/20 to-blue-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center h-96">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary-500 border-t-transparent"></div>
          </div>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'success', label: 'Success Rate', icon: TrendingUp },
    { id: 'credits', label: 'Credit Adoption', icon: Award },
    { id: 'engagement', label: 'Engagement', icon: Users },
    { id: 'geographic', label: 'Geographic', icon: MapPin },
    { id: 'roi', label: 'ROI Analysis', icon: DollarSign },
    { id: 'predictive', label: 'Predictions', icon: Target }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50/20 to-blue-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">
              Analytics Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Comprehensive insights into your green building projects
            </p>
          </div>
          
          {/* Time Range Selector */}
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl font-semibold text-gray-800 dark:text-white focus:ring-2 focus:ring-primary-500"
          >
            <option value="1month">Last Month</option>
            <option value="3months">Last 3 Months</option>
            <option value="6months">Last 6 Months</option>
            <option value="1year">Last Year</option>
          </select>
        </div>

        {/* Tabs */}
        <div className="glass-strong rounded-2xl p-2">
          <div className="flex gap-2 overflow-x-auto">
            {tabs.map((tab) => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl font-semibold whitespace-nowrap transition-all ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-primary-600 to-blue-600 text-white shadow-lg'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <TabIcon size={20} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && dashboardData && (
          <div className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                icon={Activity}
                title="Total Projects"
                value={dashboardData.overview.totalProjects}
                subtitle="All time"
                color="from-blue-500 to-blue-600"
              />
              <StatCard
                icon={CheckCircle2}
                title="Completed"
                value={dashboardData.overview.completedProjects}
                subtitle={`${dashboardData.overview.successRate}% success rate`}
                color="from-green-500 to-emerald-600"
              />
              <StatCard
                icon={Clock}
                title="In Progress"
                value={dashboardData.overview.inProgressProjects}
                subtitle="Active projects"
                color="from-orange-500 to-yellow-600"
              />
              <StatCard
                icon={TrendingUp}
                title="Avg Progress"
                value={`${dashboardData.overview.avgProgress}%`}
                subtitle="Across all projects"
                color="from-purple-500 to-pink-600"
              />
            </div>

            {/* Success Rate Chart */}
            {successRateData && (
              <div className="glass-strong rounded-2xl p-6">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
                  Success Rate Trend
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={successRateData.monthlyData}>
                    <defs>
                      <linearGradient id="colorSuccess" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#059669" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#059669" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="_id.month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Area 
                      type="monotone" 
                      dataKey="count" 
                      stroke="#059669" 
                      fillOpacity={1} 
                      fill="url(#colorSuccess)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        )}

        {/* Success Rate Tab */}
        {activeTab === 'success' && successRateData && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard
                icon={TrendingUp}
                title="Success Rate"
                value={`${successRateData.successRate}%`}
                subtitle="Project completion rate"
                color="from-green-500 to-emerald-600"
              />
              <StatCard
                icon={Clock}
                title="Avg Completion Time"
                value={`${successRateData.avgCompletionTime} days`}
                subtitle="From start to certification"
                color="from-blue-500 to-blue-600"
              />
              <StatCard
                icon={Activity}
                title="Active Projects"
                value={successRateData.inProgressProjects}
                subtitle="Currently in progress"
                color="from-orange-500 to-yellow-600"
              />
            </div>

            <div className="glass-strong rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
                Monthly Project Status
              </h3>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={successRateData.monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="_id.month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="count" fill="#059669" />
                  <Bar dataKey="avgProgress" fill="#3B82F6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Credit Adoption Tab */}
        {activeTab === 'credits' && creditAdoptionData && (
          <div className="space-y-6">
            <div className="glass-strong rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
                Credit Adoption by Category
              </h3>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={creditAdoptionData.creditAdoption}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="completedCredits" fill="#10B981" name="Completed" />
                  <Bar dataKey="inProgressCredits" fill="#F59E0B" name="In Progress" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="glass-strong rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
                Top Performing Credits
              </h3>
              <div className="space-y-3">
                {creditAdoptionData.topCredits.slice(0, 10).map((credit, index) => (
                  <div key={credit._id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-blue-500 rounded-lg flex items-center justify-center text-white font-bold">
                        {index + 1}
                      </div>
                      <span className="font-semibold text-gray-800 dark:text-white">
                        Credit {credit._id}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {credit.count} implementations
                      </span>
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-lg font-semibold">
                        {credit.avgPoints.toFixed(1)} pts
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Engagement Funnel Tab */}
        {activeTab === 'engagement' && engagementData && (
          <div className="space-y-6">
            <div className="glass-strong rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
                User Engagement Funnel
              </h3>
              <div className="space-y-4">
                {engagementData.funnelData.map((stage, index) => (
                  <div key={stage.stage} className="relative">
                    <div 
                      className="p-6 rounded-xl transition-all hover:scale-105"
                      style={{ 
                        backgroundColor: stage.color + '20',
                        borderLeft: `4px solid ${stage.color}`
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-bold text-gray-800 dark:text-white text-lg">
                            {stage.stage}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            {stage.count} users
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-3xl font-bold" style={{ color: stage.color }}>
                            {stage.percentage}%
                          </p>
                          {index > 0 && (
                            <p className="text-sm text-gray-500 mt-1">
                              {((stage.count / engagementData.funnelData[index-1].count) * 100).toFixed(1)}% conversion
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Geographic Tab */}
        {activeTab === 'geographic' && geographicData && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard
                icon={MapPin}
                title="Total Locations"
                value={geographicData.summary.totalLocations}
                subtitle="Cities covered"
                color="from-blue-500 to-blue-600"
              />
              <StatCard
                icon={Building2}
                title="Total Projects"
                value={geographicData.summary.totalProjects}
                subtitle="Across all locations"
                color="from-green-500 to-emerald-600"
              />
              <StatCard
                icon={TrendingUp}
                title="Avg per Location"
                value={geographicData.summary.avgProjectsPerLocation}
                subtitle="Projects per city"
                color="from-purple-500 to-pink-600"
              />
            </div>

            <div className="glass-strong rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
                Top 10 Locations
              </h3>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={geographicData.topLocations} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="location" type="category" width={100} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="projectCount" fill="#059669" name="Projects" />
                  <Bar dataKey="completedCount" fill="#10B981" name="Completed" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* ROI Analysis Tab */}
        {activeTab === 'roi' && roiData && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <StatCard
                icon={DollarSign}
                title="Total Investment"
                value={`$${(roiData.overallMetrics.totalInvestment / 1000000).toFixed(2)}M`}
                subtitle="Across all credits"
                color="from-blue-500 to-blue-600"
              />
              <StatCard
                icon={TrendingUp}
                title="Total Savings"
                value={`$${(roiData.overallMetrics.totalSavings / 1000000).toFixed(2)}M`}
                subtitle="Estimated annual"
                color="from-green-500 to-emerald-600"
              />
              <StatCard
                icon={Activity}
                title="Avg ROI"
                value={`${roiData.overallMetrics.avgROI}%`}
                subtitle="Return on investment"
                color="from-purple-500 to-pink-600"
              />
              <StatCard
                icon={Clock}
                title="Payback Period"
                value={`${roiData.overallMetrics.avgPaybackPeriod} mo`}
                subtitle="Average time to ROI"
                color="from-orange-500 to-yellow-600"
              />
            </div>

            <div className="glass-strong rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
                ROI by Credit
              </h3>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={roiData.roiData.slice(0, 10)}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="creditId" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="roi" fill="#10B981" name="ROI %" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Predictive Analytics Tab */}
        {activeTab === 'predictive' && predictiveData && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <StatCard
                icon={Target}
                title="High Probability"
                value={predictiveData.probabilityDistribution.high}
                subtitle=">70% completion chance"
                color="from-green-500 to-emerald-600"
              />
              <StatCard
                icon={Activity}
                title="Medium Probability"
                value={predictiveData.probabilityDistribution.medium}
                subtitle="40-70% completion chance"
                color="from-orange-500 to-yellow-600"
              />
              <StatCard
                icon={TrendingUp}
                title="Low Probability"
                value={predictiveData.probabilityDistribution.low}
                subtitle="<40% completion chance"
                color="from-red-500 to-red-600"
              />
            </div>

            <div className="glass-strong rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
                Project Completion Predictions
              </h3>
              <div className="space-y-3">
                {predictiveData.predictions.slice(0, 10).map((prediction) => (
                  <div key={prediction.projectId} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-gray-800 dark:text-white">
                        Project {prediction.projectId.slice(-6)}
                      </span>
                      <span className={`px-3 py-1 rounded-lg font-semibold ${
                        prediction.riskLevel === 'Low' ? 'bg-green-100 text-green-700' :
                        prediction.riskLevel === 'Medium' ? 'bg-orange-100 text-orange-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {prediction.riskLevel} Risk
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <span>Progress: {prediction.currentProgress}%</span>
                      <span>•</span>
                      <span>Est. {prediction.estimatedDaysRemaining} days remaining</span>
                      <span>•</span>
                      <span>{prediction.completionProbability}% completion probability</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Analytics;
