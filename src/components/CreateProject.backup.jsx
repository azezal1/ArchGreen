import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { projectApi } from '../utils/api';
import { toast } from 'react-toastify';
import { CheckCircle2, ArrowRight, ArrowLeft, Building2, MapPin, Award, Calendar, Sparkles } from 'lucide-react';

const BUILDING_TYPES = ['Office', 'Residential', 'Mixed-Use', 'Institutional', 'Hospitality', 'Retail'];
const CERT_TYPES = [
  { name: 'IGBC', ratings: ['Certified', 'Silver', 'Gold', 'Platinum'] },
  { name: 'LEED India', ratings: ['Certified', 'Silver', 'Gold', 'Platinum'] },
  { name: 'GRIHA', ratings: ['1-Star', '2-Star', '3-Star', '4-Star', '5-Star'] }
];
const INDIAN_CITIES = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 'Kolkata', 'Pune', 'Ahmedabad',
  'Surat', 'Lucknow', 'Jaipur', 'Kanpur', 'Nagpur', 'Indore', 'Thane', 'Bhopal',
  'Visakhapatnam', 'Pimpri-Chinchwad', 'Patna', 'Vadodara'
].sort();

function CreateProject() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    type: '',
    certType: '',
    targetRating: '',
    area: '',
    startDate: new Date().toISOString().split('T')[0]
  });
  const [selectedCertType, setSelectedCertType] = useState(CERT_TYPES[0]);
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const steps = [
    { number: 1, title: 'Basic Info', icon: Building2 },
    { number: 2, title: 'Location', icon: MapPin },
    { number: 3, title: 'Certification', icon: Award },
    { number: 4, title: 'Timeline', icon: Calendar }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCertTypeChange = (certType) => {
    setFormData(prev => ({ ...prev, certType, targetRating: '' }));
    setSelectedCertType(CERT_TYPES.find(type => type.name === certType));
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.name && formData.type && formData.area;
      case 2:
        return formData.location;
      case 3:
        return formData.certType && formData.targetRating;
      case 4:
        return formData.startDate;
      default:
        return false;
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const projectData = { ...formData, area: Number(formData.area) };
      const response = await projectApi.create(projectData);
      setShowSuccess(true);
      setTimeout(() => {
        navigate(`/projects/${response.data._id}`);
      }, 2000);
    } catch (err) {
      console.error('Error creating project:', err);
      toast.error(err.response?.data?.message || 'Failed to create project');
    } finally {
      setLoading(false);
    }
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-6">
        <div className="glass-strong rounded-3xl p-12 text-center max-w-md animate-scale-in">
          <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-slow">
            <CheckCircle2 size={48} className="text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-3">Project Created!</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Your project has been successfully created. Redirecting...
          </p>
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50/20 to-blue-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-blue-500 rounded-2xl mb-4">
            <Sparkles size={32} className="text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-3">Create New Project</h1>
          <p className="text-gray-600 dark:text-gray-400">Let's set up your green building certification journey</p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-12 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center justify-between relative">
            {/* Progress Line */}
            <div className="absolute top-8 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-700 -z-10">
              <div
                className="h-full bg-gradient-to-r from-primary-500 to-blue-500 transition-all duration-500"
                style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
              ></div>
            </div>

            {steps.map((step) => {
              const StepIcon = step.icon;
              const isActive = currentStep === step.number;
              const isCompleted = currentStep > step.number;

              return (
                <div key={step.number} className="flex flex-col items-center relative">
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                      isCompleted
                        ? 'bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg scale-110'
                        : isActive
                        ? 'bg-gradient-to-br from-primary-500 to-blue-500 shadow-lg scale-110'
                        : 'bg-gray-200 dark:bg-gray-700'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 size={28} className="text-white" />
                    ) : (
                      <StepIcon size={28} className={isActive ? 'text-white' : 'text-gray-400'} />
                    )}
                  </div>
                  <p className={`mt-3 text-sm font-semibold ${
                    isActive ? 'text-primary-600 dark:text-primary-400' : 'text-gray-600 dark:text-gray-400'
                  }`}>
                    {step.title}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Content */}
        <div className="glass-strong rounded-3xl p-8 mb-8 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          {/* Step 1: Basic Info */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-slide-up">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                  Project Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g., Green Tower Mumbai"
                  className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                  Building Type *
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {BUILDING_TYPES.map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, type }))}
                      className={`p-4 rounded-xl border-2 font-semibold transition-all ${
                        formData.type === type
                          ? 'bg-gradient-to-br from-primary-500 to-blue-500 border-primary-500 text-white shadow-lg scale-105'
                          : 'bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-primary-300 hover:scale-105'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                  Building Area (sq.ft) *
                </label>
                <input
                  type="number"
                  name="area"
                  value={formData.area}
                  onChange={handleInputChange}
                  placeholder="Enter built-up area"
                  min="1000"
                  className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                />
              </div>
            </div>
          )}

          {/* Step 2: Location */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-slide-up">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                  Project Location *
                </label>
                <select
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                >
                  <option value="">Select a city</option>
                  {INDIAN_CITIES.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              {formData.location && (
                <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl border-2 border-blue-200 dark:border-blue-800 animate-scale-in">
                  <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Selected Location</h4>
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">📍 {formData.location}</p>
                </div>
              )}
            </div>
          )}

          {/* Step 3: Certification */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-slide-up">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                  Certification Type *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {CERT_TYPES.map(cert => (
                    <button
                      key={cert.name}
                      type="button"
                      onClick={() => handleCertTypeChange(cert.name)}
                      className={`p-6 rounded-2xl border-2 font-semibold transition-all ${
                        formData.certType === cert.name
                          ? 'bg-gradient-to-br from-primary-500 to-blue-500 border-primary-500 text-white shadow-lg scale-105'
                          : 'bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-primary-300 hover:scale-105'
                      }`}
                    >
                      {cert.name}
                    </button>
                  ))}
                </div>
              </div>

              {formData.certType && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                    Target Rating *
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {selectedCertType.ratings.map(rating => (
                      <button
                        key={rating}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, targetRating: rating }))}
                        className={`p-4 rounded-xl border-2 font-semibold transition-all ${
                          formData.targetRating === rating
                            ? 'bg-gradient-to-br from-green-500 to-emerald-500 border-green-500 text-white shadow-lg scale-105'
                            : 'bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-green-300 hover:scale-105'
                        }`}
                      >
                        {rating}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 4: Timeline */}
          {currentStep === 4 && (
            <div className="space-y-6 animate-slide-up">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                  Project Start Date *
                </label>
                <input
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                />
              </div>

              {/* Summary */}
              <div className="p-6 bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-2xl border-2 border-primary-200 dark:border-primary-800">
                <h4 className="font-bold text-lg text-gray-800 dark:text-white mb-4">Project Summary</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Name:</span>
                    <span className="font-semibold text-gray-800 dark:text-white">{formData.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Location:</span>
                    <span className="font-semibold text-gray-800 dark:text-white">{formData.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Type:</span>
                    <span className="font-semibold text-gray-800 dark:text-white">{formData.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Area:</span>
                    <span className="font-semibold text-gray-800 dark:text-white">{formData.area} sq.ft</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Certification:</span>
                    <span className="font-semibold text-gray-800 dark:text-white">{formData.certType} {formData.targetRating}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center animate-fade-in-up" style={{ animationDelay: '300ms' }}>
          <button
            onClick={() => currentStep === 1 ? navigate('/projects') : setCurrentStep(currentStep - 1)}
            className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-semibold rounded-xl border-2 border-gray-300 dark:border-gray-600 hover:border-primary-500 hover:scale-105 active:scale-95 transition-all duration-200"
          >
            <ArrowLeft size={20} />
            {currentStep === 1 ? 'Cancel' : 'Back'}
          </button>

          {currentStep < 4 ? (
            <button
              onClick={() => setCurrentStep(currentStep + 1)}
              disabled={!canProceed()}
              className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              Next
              <ArrowRight size={20} />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!canProceed() || loading}
              className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                  Creating...
                </>
              ) : (
                <>
                  <CheckCircle2 size={20} />
                  Create Project
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default CreateProject;
