/**
 * Analytics API
 * Frontend API calls for analytics data
 */

import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

// Get auth token from localStorage
const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

/**
 * Get comprehensive dashboard analytics
 */
export const getDashboardAnalytics = async () => {
  const response = await axios.get(`${API_URL}/analytics/dashboard`, {
    headers: getAuthHeader()
  });
  return response.data;
};

/**
 * Get success rate metrics
 * @param {string} timeRange - 1month, 3months, 6months, 1year
 */
export const getSuccessRateMetrics = async (timeRange = '6months') => {
  const response = await axios.get(`${API_URL}/analytics/success-rate`, {
    params: { timeRange },
    headers: getAuthHeader()
  });
  return response.data;
};

/**
 * Get credit adoption analysis
 * @param {string} certType - IGBC, LEED India, GRIHA (optional)
 */
export const getCreditAdoptionAnalysis = async (certType = null) => {
  const params = certType ? { certType } : {};
  const response = await axios.get(`${API_URL}/analytics/credit-adoption`, {
    params,
    headers: getAuthHeader()
  });
  return response.data;
};

/**
 * Get engagement funnel data
 */
export const getEngagementFunnel = async () => {
  const response = await axios.get(`${API_URL}/analytics/engagement-funnel`, {
    headers: getAuthHeader()
  });
  return response.data;
};

/**
 * Get geographic distribution data
 */
export const getGeographicData = async () => {
  const response = await axios.get(`${API_URL}/analytics/geographic`, {
    headers: getAuthHeader()
  });
  return response.data;
};

/**
 * Get ROI analysis
 */
export const getROIAnalysis = async () => {
  const response = await axios.get(`${API_URL}/analytics/roi`, {
    headers: getAuthHeader()
  });
  return response.data;
};

/**
 * Get predictive analytics
 */
export const getPredictiveAnalytics = async () => {
  const response = await axios.get(`${API_URL}/analytics/predictive`, {
    headers: getAuthHeader()
  });
  return response.data;
};

export default {
  getDashboardAnalytics,
  getSuccessRateMetrics,
  getCreditAdoptionAnalysis,
  getEngagementFunnel,
  getGeographicData,
  getROIAnalysis,
  getPredictiveAnalytics
};
