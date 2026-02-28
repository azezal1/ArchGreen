
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles, Brain, TrendingUp, Zap, Target, CheckCircle2,
  AlertCircle, Loader2, RefreshCw, ChevronRight, Lightbulb,
  DollarSign, Clock, Award, Leaf
} from 'lucide-react';
import lmStudioClient from '../../utils/lmStudioClient';

const AIInsights = ({ project }) => {
  const [loading, setLoading] = useState(false);
  const [insights, setInsights] = useState(null);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  const generateInsights = async () => {
    if (!project) return;
    
    setLoading(true);
    setError(null);

    try {
      const result = await lmStudioClient.getSustainabilityInsights(project);
      
      if (result.success) {
        setInsights(result.insights);
      } else {
        setError(result.error || 'Failed to generate insights');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Brain },
    { id: 'recommendations', label: 'Recommendations', icon: Lightbulb },
    { id: 'quickWins', label: 'Quick Wins', icon: Zap },
    { id: 'impact', label: 'High Impact', icon: Target },
    { id: 'cost', label: 'Cost-Effective', icon: DollarSign },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500/10 to-ocean-500/10">
            <Brain className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-50">
              AI Sustainability Insights
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Powered by LM Studio Local AI
            </p>
          </div>
        </div>

        <button
          onClick={generateInsights}
          disabled={loading}
          className="btn-primary flex items-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Analyzing... (may take 30-60s)
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              {insights ? 'Regenerate' : 'Generate Insights'}
            </>
          )}
        </button>
      </div>

      {/* Error State */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-4 border-solar-500/50"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-solar-600 dark:text-solar-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-semibold text-neutral-900 dark:text-neutral-50 mb-1">
                Unable to Generate Insights
              </h4>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                {error}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Insights Content */}
      {insights && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-elevation-2'
                    : 'glass text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'overview' && (
                <InsightOverview insights={insights} project={project} />
              )}
              {activeTab === 'recommendations' && insights.recommendations && (
                <InsightSection
                  title="AI Recommendations"
                  content={insights.recommendations}
                  icon={Lightbulb}
                  color="emerald"
                />
              )}
              {activeTab === 'quickWins' && insights.quickWins && (
                <InsightSection
                  title="Quick Wins"
                  content={insights.quickWins}
                  icon={Zap}
                  color="solar"
                />
              )}
              {activeTab === 'impact' && insights.highImpact && (
                <InsightSection
                  title="High Impact Improvements"
                  content={insights.highImpact}
                  icon={Target}
                  color="ocean"
                />
              )}
              {activeTab === 'cost' && insights.costEffective && (
                <InsightSection
                  title="Cost-Effective Strategies"
                  content={insights.costEffective}
                  icon={DollarSign}
                  color="forest"
                />
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      )}

      {/* Empty State */}
      {!loading && !insights && !error && (
        <div className="card-premium p-12 text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-ocean-500/10 flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-50 mb-2">
            Ready to Generate Insights
          </h3>
          <p className="text-neutral-600 dark:text-neutral-400 mb-6">
            Click "Generate Insights" to get AI-powered sustainability recommendations for {project?.name}
          </p>
        </div>
      )}
    </div>
  );
};

const InsightOverview = ({ insights, project }) => {
  const stats = [
    { label: 'Project', value: project?.name, icon: Award },
    { label: 'Location', value: project?.location, icon: Leaf },
    { label: 'Status', value: project?.status || 'Planning', icon: TrendingUp },
    { label: 'Progress', value: `${project?.progress || 0}%`, icon: Target },
  ];

  return (
    <div className="space-y-6">
      {/* Project Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="card-premium p-4"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-900/30">
                <stat.icon className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-neutral-600 dark:text-neutral-400">{stat.label}</p>
                <p className="font-semibold text-neutral-900 dark:text-neutral-50 truncate">{stat.value}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* AI Summary */}
      <div className="card-premium p-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50 mb-4 flex items-center gap-2">
          <Brain className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          AI Analysis Summary
        </h3>
        <div className="prose dark:prose-invert max-w-none">
          <p className="text-neutral-700 dark:text-neutral-300 whitespace-pre-wrap">
            {insights.summary || insights.recommendations}
          </p>
        </div>
      </div>
    </div>
  );
};

const InsightSection = ({ title, content, icon: Icon, color }) => {
  const colorClasses = {
    emerald: 'from-emerald-500/10 to-emerald-600/10 text-emerald-600 dark:text-emerald-400',
    solar: 'from-solar-500/10 to-solar-600/10 text-solar-600 dark:text-solar-400',
    ocean: 'from-ocean-500/10 to-ocean-600/10 text-ocean-600 dark:text-ocean-400',
    forest: 'from-forest-500/10 to-forest-600/10 text-forest-600 dark:text-forest-400',
  };

  const parseContent = (content) => {
    if (typeof content !== 'string') return [content];
    const lines = content.split('\n').filter(line => line.trim());
    return lines.map(line => line.replace(/^[-•*]\s*/, '').trim()).filter(Boolean);
  };

  const items = parseContent(content);

  return (
    <div className="card-premium p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className={`p-3 rounded-xl bg-gradient-to-br ${colorClasses[color]}`}>
          <Icon className="w-5 h-5" />
        </div>
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50">
          {title}
        </h3>
      </div>

      <div className="space-y-3">
        {items.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-start gap-3 p-4 rounded-xl glass hover:shadow-elevation-2 transition-all group cursor-pointer"
          >
            <CheckCircle2 className={`w-5 h-5 flex-shrink-0 mt-0.5 ${colorClasses[color]}`} />
            <p className="flex-1 text-neutral-700 dark:text-neutral-300">
              {item}
            </p>
            <ChevronRight className="w-4 h-4 text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AIInsights;
