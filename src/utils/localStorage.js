// Sample project data
const sampleProjects = [
  {
    id: '1',
    name: 'Green Office Tower',
    location: 'Mumbai',
    type: 'Office',
    certType: 'IGBC',
    targetRating: 'Gold',
    area: 50000,
    startDate: '2025-09-01',
    progress: 45,
    status: 'In Progress',
    credits: {} // Will be populated with credit data
  },
  {
    id: '2',
    name: 'Eco Residential Complex',
    location: 'Bangalore',
    type: 'Residential',
    certType: 'LEED',
    targetRating: 'Platinum',
    area: 75000,
    startDate: '2025-08-15',
    progress: 70,
    status: 'Review',
    credits: {}
  },
  {
    id: '3',
    name: 'Smart Campus',
    location: 'Pune',
    type: 'Institutional',
    certType: 'GRIHA',
    targetRating: '4-Star',
    area: 100000,
    startDate: '2025-10-01',
    progress: 20,
    status: 'Planning',
    credits: {}
  }
];

export const saveToLocalStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

export const loadFromLocalStorage = (key) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    console.error('Error loading from localStorage:', error);
    return null;
  }
};

export const initializeLocalStorage = () => {
  const projects = loadFromLocalStorage('archgreen_projects');
  if (!projects) {
    saveToLocalStorage('archgreen_projects', sampleProjects);
  }

  const preferences = loadFromLocalStorage('archgreen_preferences');
  if (!preferences) {
    saveToLocalStorage('archgreen_preferences', {
      userName: 'Architect',
      firmName: 'ArchGreen Studio',
      email: 'architect@archgreen.com',
      preferredCertType: 'IGBC',
      units: 'metric'
    });
  }
};

// Helper function to generate unique IDs
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};