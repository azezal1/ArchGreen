import React, { useState, useEffect } from 'react';
import { loadFromLocalStorage, saveToLocalStorage } from '../utils/localStorage';
import { Save, Moon, Sun } from 'lucide-react';
import { useDarkMode } from '../contexts/DarkModeContext';

function ThemeToggle() {
  const { darkMode, toggleDarkMode } = useDarkMode();
  
  return (
    <button
      onClick={toggleDarkMode}
      className="w-full flex items-center justify-between p-2 border dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
    >
      <span className="text-gray-900 dark:text-gray-100">
        {darkMode ? 'Dark Mode' : 'Light Mode'}
      </span>
      {darkMode ? (
        <Moon size={20} className="text-gray-900 dark:text-gray-100" />
      ) : (
        <Sun size={20} className="text-gray-900 dark:text-gray-100" />
      )}
    </button>
  );
}

function Settings() {
  const [settings, setSettings] = useState({
    userName: '',
    firmName: '',
    email: '',
    preferredCertType: 'IGBC',
    units: 'metric'
  });

  const [saveStatus, setSaveStatus] = useState('');

  useEffect(() => {
    const savedSettings = loadFromLocalStorage('archgreen_preferences');
    if (savedSettings) {
      setSettings(savedSettings);
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSettings(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    saveToLocalStorage('archgreen_preferences', settings);
    setSaveStatus('Settings saved successfully!');
    setTimeout(() => {
      setSaveStatus('');
    }, 3000);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">Settings</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Profile Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-800 dark:text-white">Profile</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    name="userName"
                    value={settings.userName}
                    onChange={handleInputChange}
                    className="w-full p-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Firm Name
                  </label>
                  <input
                    type="text"
                    name="firmName"
                    value={settings.firmName}
                    onChange={handleInputChange}
                    className="w-full p-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={settings.email}
                    onChange={handleInputChange}
                    className="w-full p-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Preferences Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-800 dark:text-white">Preferences</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Dark Mode Toggle */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Theme
                  </label>
                  <ThemeToggle />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Preferred Certification Type
                  </label>
                  <select
                    name="preferredCertType"
                    value={settings.preferredCertType}
                    onChange={handleInputChange}
                    className="w-full p-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="IGBC">IGBC</option>
                    <option value="LEED">LEED India</option>
                    <option value="GRIHA">GRIHA</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Units
                  </label>
                  <select
                    name="units"
                    value={settings.units}
                    onChange={handleInputChange}
                    className="w-full p-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="metric">Metric (m², km)</option>
                    <option value="imperial">Imperial (sq.ft, miles)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* About Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-800 dark:text-white">About ArchGreen</h3>
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Version 1.0.0
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
                  ArchGreen is a green building certification helper that assists architects
                  in navigating IGBC, LEED India, and GRIHA certification processes.
                </p>
              </div>
            </div>

            {/* Save Button */}
            <div className="flex items-center justify-between">
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
              >
                <Save size={20} />
                Save Settings
              </button>
              {saveStatus && (
                <span className="text-green-600 text-sm">{saveStatus}</span>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Settings;