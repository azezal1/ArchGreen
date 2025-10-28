/**
 * CreateProject Component - Integrated with Advanced Form System
 * Uses MultiStepForm with JSON schema, validation, and auto-save
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { projectApi } from '../utils/api';
import { toast } from 'react-toastify';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { MultiStepForm } from './MultiStepForm';
import { projectCreationSchema } from '../schemas/projectFormSchema';

function CreateProject() {
  const navigate = useNavigate();
  const [showSuccess, setShowSuccess] = useState(false);

  const handleFormSubmit = async (formData) => {
    try {
      // Transform form data for API
      const projectData = {
        ...formData,
        area: Number(formData.area)
      };

      const response = await projectApi.create(projectData);
      
      // Show success animation
      setShowSuccess(true);
      
      // Redirect after animation
      setTimeout(() => {
        navigate(`/projects/${response.data._id}`);
      }, 2000);
    } catch (err) {
      console.error('Error creating project:', err);
      toast.error(err.response?.data?.message || 'Failed to create project');
      throw err; // Re-throw to keep form in submitting state
    }
  };

  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-6">
        <div className="glass-strong rounded-3xl p-12 text-center max-w-md animate-scale-in">
          <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-slow">
            <CheckCircle2 size={48} className="text-white" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-3">
            Project Created!
          </h2>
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
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-3">
            Create New Project
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Let's set up your green building certification journey
          </p>
        </div>

        {/* Multi-Step Form */}
        <MultiStepForm
          schema={projectCreationSchema}
          onSubmit={handleFormSubmit}
          autoSave={true}
          storageKey="create-project-draft"
          className="animate-fade-in-up"
        />
      </div>
    </div>
  );
}

export default CreateProject;
