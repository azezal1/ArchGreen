import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { recommendationApi } from '../utils/api';
import { 
  Sparkles, TrendingUp, Clock, DollarSign, Target, 
  CheckCircle2, AlertCircle, Zap, Award, ChevronRight,
  BarChart3, PieChart, Activity
} from 'lucide-react';
import { toast } from 'react-toastify';

const RecommendationDashboard = () => {
  const { id } = useParams();
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [acceptingCredit, setAcceptingCredit] = useState(null);

  useEffect(() => {
    fetchRecommendations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchRecommendations = async () => {
    try {
      setLoading(true);
      const response = await recommendationApi.getRecommendations(id);
      setRecommendations(response.data.recommendations);
      setError(null);
    } catch (err) {
      console.error('Error fetching recommendations:', err);
      setError('Failed to load recommendations');
      toast.error('Failed to load recommendations');
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptCredit = async (credit) => {
    try {
      setAcceptingCredit(credit.id);
      await recommendationApi.acceptRecommendation(id, credit.id, credit.category);
      toast.success(`✨ ${credit.name} added to your project!`);
      // Refresh recommendations
      await fetchRecommendations();
    } catch (err) {
      console.error('Error accepting credit:', err);
      toast.error(err.response?.data?.message || 'Failed to add credit');
    } finally {
      setAcceptingCredit(null);
    }
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy Win':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Medium Effort':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'High Impact':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-blue-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-gray-600';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-green-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300 text-lg">Analyzing your project with AI...</p>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">Calculating optimal credit recommendations</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <AlertCircle className="mx-auto mb-4 text-red-500" size={48} />
          <h3 className="text-xl font-semibold text-red-800 mb-2">Error Loading Recommendations</h3>
          <p className="text-red-600">{error}</p>
          <button
            onClick={fetchRecommendations}
            className="mt-4 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const { topRecommendations, quickWins, byCategory, byDifficulty, totalCreditsAnalyzed, averageScore } = recommendations;

  return (
    <div className="p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-8 text-white shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
            <Sparkles size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-bold">AI-Powered Credit Recommendations</h1>
            <p className="text-green-100 mt-1">Intelligent analysis of {totalCreditsAnalyzed} credits for your project</p>
          </div>
        </div>
        
        {/* Stats Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="flex items-center gap-2 mb-2">
              <Target size={20} />
              <span className="text-sm font-medium">Analyzed</span>
            </div>
            <p className="text-2xl font-bold">{totalCreditsAnalyzed}</p>
            <p className="text-xs text-green-100 mt-1">Total credits</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={20} />
              <span className="text-sm font-medium">Avg Score</span>
            </div>
            <p className="text-2xl font-bold">{averageScore}/100</p>
            <p className="text-xs text-green-100 mt-1">Match quality</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="flex items-center gap-2 mb-2">
              <Zap size={20} />
              <span className="text-sm font-medium">Quick Wins</span>
            </div>
            <p className="text-2xl font-bold">{quickWins.length}</p>
            <p className="text-xs text-green-100 mt-1">Fast achievable</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="flex items-center gap-2 mb-2">
              <Award size={20} />
              <span className="text-sm font-medium">Top Match</span>
            </div>
            <p className="text-2xl font-bold">{Math.round(topRecommendations[0]?.score || 0)}</p>
            <p className="text-xs text-green-100 mt-1">Best score</p>
          </div>
        </div>
      </div>

      {/* Quick Wins Section */}
      {quickWins.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
              <Zap className="text-green-600 dark:text-green-400" size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">⚡ Quick Wins</h2>
              <p className="text-gray-600 dark:text-gray-400">Achievable in under 1 month</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {quickWins.map((credit, index) => (
              <div
                key={credit.id}
                className="group relative bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl p-5 border-2 border-green-200 dark:border-green-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="absolute top-3 right-3">
                  <span className="px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-full">
                    #{index + 1}
                  </span>
                </div>
                
                <div className="mb-3">
                  <span className="text-xs font-semibold text-green-700 dark:text-green-400">{credit.id}</span>
                  <h3 className="text-lg font-bold text-gray-800 dark:text-white mt-1 pr-12">{credit.name}</h3>
                </div>
                
                <div className="flex items-center gap-2 mb-3">
                  <Award className="text-yellow-500" size={16} />
                  <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{credit.points} Points</span>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Match Score</span>
                    <span className={`font-bold ${getScoreColor(credit.score)}`}>{Math.round(credit.score)}/100</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${credit.score}%` }}
                    ></div>
                  </div>
                </div>
                
                <button
                  onClick={() => handleAcceptCredit(credit)}
                  disabled={acceptingCredit === credit.id}
                  className="w-full py-2 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {acceptingCredit === credit.id ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                      Adding...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={18} />
                      Add to Project
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Top Recommendations */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <TrendingUp className="text-blue-600 dark:text-blue-400" size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">🎯 Top Recommendations</h2>
              <p className="text-gray-600 dark:text-gray-400">Best matches for your project</p>
            </div>
          </div>
        </div>
        
        <div className="space-y-4">
          {topRecommendations.map((credit, index) => (
            <div
              key={credit.id}
              className="group bg-gradient-to-r from-gray-50 to-white dark:from-gray-700 dark:to-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-600 hover:shadow-xl transition-all duration-300 hover:border-blue-400"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 text-white font-bold rounded-full text-lg">
                      {index + 1}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">{credit.id}</span>
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full border ${getDifficultyColor(credit.difficulty)}`}>
                          {credit.difficulty}
                        </span>
                        {credit.quickWin && (
                          <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-semibold rounded-full border border-yellow-200">
                            ⚡ Quick Win
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 dark:text-white">{credit.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{credit.description}</p>
                    </div>
                  </div>
                  
                  {/* Why Recommended */}
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mb-4">
                    <h4 className="text-sm font-semibold text-blue-800 dark:text-blue-300 mb-2">💡 Why Recommended:</h4>
                    <ul className="space-y-1">
                      {credit.explanations.map((reason, idx) => (
                        <li key={idx} className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-2">
                          <ChevronRight size={16} className="text-blue-500 mt-0.5 flex-shrink-0" />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  {/* Metrics Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-4">
                    <div className="bg-white dark:bg-gray-700 rounded-lg p-3 border border-gray-200 dark:border-gray-600">
                      <div className="flex items-center gap-2 mb-1">
                        <Target size={14} className="text-purple-500" />
                        <span className="text-xs text-gray-600 dark:text-gray-400">Score</span>
                      </div>
                      <p className={`text-lg font-bold ${getScoreColor(credit.score)}`}>{Math.round(credit.score)}</p>
                    </div>
                    
                    <div className="bg-white dark:bg-gray-700 rounded-lg p-3 border border-gray-200 dark:border-gray-600">
                      <div className="flex items-center gap-2 mb-1">
                        <Award size={14} className="text-yellow-500" />
                        <span className="text-xs text-gray-600 dark:text-gray-400">Points</span>
                      </div>
                      <p className="text-lg font-bold text-gray-800 dark:text-white">{credit.points}</p>
                    </div>
                    
                    <div className="bg-white dark:bg-gray-700 rounded-lg p-3 border border-gray-200 dark:border-gray-600">
                      <div className="flex items-center gap-2 mb-1">
                        <DollarSign size={14} className="text-green-500" />
                        <span className="text-xs text-gray-600 dark:text-gray-400">Cost</span>
                      </div>
                      <p className="text-lg font-bold text-gray-800 dark:text-white">₹{(credit.estimatedCost / 1000).toFixed(0)}K</p>
                    </div>
                    
                    <div className="bg-white dark:bg-gray-700 rounded-lg p-3 border border-gray-200 dark:border-gray-600">
                      <div className="flex items-center gap-2 mb-1">
                        <Clock size={14} className="text-blue-500" />
                        <span className="text-xs text-gray-600 dark:text-gray-400">Time</span>
                      </div>
                      <p className="text-lg font-bold text-gray-800 dark:text-white">{credit.estimatedTime}d</p>
                    </div>
                    
                    <div className="bg-white dark:bg-gray-700 rounded-lg p-3 border border-gray-200 dark:border-gray-600">
                      <div className="flex items-center gap-2 mb-1">
                        <Activity size={14} className="text-red-500" />
                        <span className="text-xs text-gray-600 dark:text-gray-400">Success</span>
                      </div>
                      <p className="text-lg font-bold text-gray-800 dark:text-white">{credit.successProbability}%</p>
                    </div>
                  </div>
                  
                  {/* Progress Bars */}
                  <div className="space-y-2">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-gray-600 dark:text-gray-400">ROI Score</span>
                        <span className="font-semibold text-gray-800 dark:text-white">{credit.roi}/10</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full"
                          style={{ width: `${credit.roi * 10}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Action Button */}
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => handleAcceptCredit(credit)}
                    disabled={acceptingCredit === credit.id}
                    className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl transition-all duration-300 flex items-center gap-2 disabled:opacity-50 shadow-lg hover:shadow-xl"
                  >
                    {acceptingCredit === credit.id ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                        Adding...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 size={20} />
                        Accept
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Category Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
              <PieChart className="text-purple-600 dark:text-purple-400" size={24} />
            </div>
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">Credits by Category</h2>
          </div>
          
          <div className="space-y-3">
            {Object.entries(byCategory).map(([category, credits]) => (
              <div key={category} className="group">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">{category}</span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">{credits.length} credits</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500 group-hover:from-purple-600 group-hover:to-pink-600"
                    style={{ width: `${(credits.length / totalCreditsAnalyzed) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
              <BarChart3 className="text-orange-600 dark:text-orange-400" size={24} />
            </div>
            <h2 className="text-xl font-bold text-gray-800 dark:text-white">Credits by Difficulty</h2>
          </div>
          
          <div className="space-y-4">
            {Object.entries(byDifficulty).map(([difficulty, credits]) => (
              <div key={difficulty} className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                <div className="flex justify-between items-center mb-3">
                  <span className={`px-3 py-1 text-sm font-semibold rounded-full border ${getDifficultyColor(difficulty)}`}>
                    {difficulty}
                  </span>
                  <span className="text-2xl font-bold text-gray-800 dark:text-white">{credits.length}</span>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  {difficulty === 'Easy Win' && 'Low complexity, quick implementation'}
                  {difficulty === 'Medium Effort' && 'Moderate resources required'}
                  {difficulty === 'High Impact' && 'Significant investment, maximum points'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecommendationDashboard;
