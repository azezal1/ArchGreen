/**
 * Project Form Schema Examples
 * JSON schemas for various forms in the application
 */

import { Building2, MapPin, Award, Calendar } from 'lucide-react';

export const projectCreationSchema = {
  steps: [
    {
      title: 'Basic Info',
      description: 'Tell us about your project',
      icon: Building2,
      fields: ['name', 'type', 'area']
    },
    {
      title: 'Location',
      description: 'Where is your project located?',
      icon: MapPin,
      fields: ['location', 'address']
    },
    {
      title: 'Certification',
      description: 'Choose your certification goals',
      icon: Award,
      fields: ['certType', 'targetRating']
    },
    {
      title: 'Timeline',
      description: 'Set your project timeline',
      icon: Calendar,
      fields: ['startDate', 'targetCompletionDate']
    }
  ],
  fields: [
    {
      name: 'name',
      label: 'Project Name',
      type: 'text',
      required: true,
      placeholder: 'e.g., Green Tower Mumbai',
      min: 3,
      max: 100,
      errorMessage: 'Project name is required (3-100 characters)'
    },
    {
      name: 'type',
      label: 'Building Type',
      type: 'button-group',
      required: true,
      options: [
        { value: 'Office', label: 'Office' },
        { value: 'Residential', label: 'Residential' },
        { value: 'Mixed-Use', label: 'Mixed-Use' },
        { value: 'Institutional', label: 'Institutional' },
        { value: 'Hospitality', label: 'Hospitality' },
        { value: 'Retail', label: 'Retail' }
      ],
      errorMessage: 'Please select a building type'
    },
    {
      name: 'area',
      label: 'Building Area (sq.ft)',
      type: 'number',
      required: true,
      placeholder: 'Enter built-up area',
      min: 1000,
      errorMessage: 'Area must be at least 1000 sq.ft'
    },
    {
      name: 'location',
      label: 'City',
      type: 'select',
      required: true,
      options: [
        { value: 'Mumbai', label: 'Mumbai' },
        { value: 'Delhi', label: 'Delhi' },
        { value: 'Bangalore', label: 'Bangalore' },
        { value: 'Hyderabad', label: 'Hyderabad' },
        { value: 'Chennai', label: 'Chennai' },
        { value: 'Kolkata', label: 'Kolkata' },
        { value: 'Pune', label: 'Pune' },
        { value: 'Ahmedabad', label: 'Ahmedabad' }
      ].sort((a, b) => a.label.localeCompare(b.label)),
      errorMessage: 'Please select a city'
    },
    {
      name: 'address',
      label: 'Full Address',
      type: 'textarea',
      required: false,
      placeholder: 'Enter complete project address',
      rows: 3,
      condition: {
        field: 'location',
        operator: 'isNotEmpty'
      }
    },
    {
      name: 'certType',
      label: 'Certification Type',
      type: 'button-group',
      required: true,
      options: [
        { value: 'IGBC', label: 'IGBC' },
        { value: 'LEED India', label: 'LEED India' },
        { value: 'GRIHA', label: 'GRIHA' }
      ],
      errorMessage: 'Please select a certification type'
    },
    {
      name: 'targetRating',
      label: 'Target Rating',
      type: 'button-group',
      required: true,
      options: [],
      condition: {
        field: 'certType',
        operator: 'isNotEmpty'
      },
      errorMessage: 'Please select a target rating',
      // Dynamic options based on certType
      getDynamicOptions: (formData) => {
        const ratings = {
          'IGBC': [
            { value: 'Certified', label: 'Certified' },
            { value: 'Silver', label: 'Silver' },
            { value: 'Gold', label: 'Gold' },
            { value: 'Platinum', label: 'Platinum' }
          ],
          'LEED India': [
            { value: 'Certified', label: 'Certified' },
            { value: 'Silver', label: 'Silver' },
            { value: 'Gold', label: 'Gold' },
            { value: 'Platinum', label: 'Platinum' }
          ],
          'GRIHA': [
            { value: '1-Star', label: '1-Star' },
            { value: '2-Star', label: '2-Star' },
            { value: '3-Star', label: '3-Star' },
            { value: '4-Star', label: '4-Star' },
            { value: '5-Star', label: '5-Star' }
          ]
        };
        return ratings[formData.certType] || [];
      }
    },
    {
      name: 'startDate',
      label: 'Project Start Date',
      type: 'date',
      required: true,
      defaultValue: new Date().toISOString().split('T')[0],
      errorMessage: 'Please select a start date'
    },
    {
      name: 'targetCompletionDate',
      label: 'Target Completion Date (Optional)',
      type: 'date',
      required: false,
      helpText: 'Select a date after the start date',
      validate: (value, formData) => {
        if (!value) return true; // Optional field
        if (!formData.startDate) return true; // No start date yet
        return new Date(value) > new Date(formData.startDate);
      },
      validateMessage: 'Completion date must be after start date'
    }
  ]
};

export const creditFormSchema = {
  fields: [
    {
      name: 'status',
      label: 'Credit Status',
      type: 'select',
      required: true,
      options: [
        { value: 'Not Started', label: 'Not Started' },
        { value: 'In Progress', label: 'In Progress' },
        { value: 'Completed', label: 'Completed' },
        { value: 'N/A', label: 'Not Applicable' }
      ]
    },
    {
      name: 'notes',
      label: 'Notes',
      type: 'textarea',
      required: false,
      placeholder: 'Add notes about this credit...',
      rows: 4
    },
    {
      name: 'completionDate',
      label: 'Completion Date',
      type: 'date',
      required: false,
      condition: {
        field: 'status',
        operator: 'equals',
        value: 'Completed'
      }
    },
    {
      name: 'documents',
      label: 'Supporting Documents',
      type: 'textarea',
      required: false,
      placeholder: 'List uploaded documents or references...',
      rows: 3,
      condition: {
        field: 'status',
        operator: 'equals',
        value: 'Completed'
      }
    },
    {
      name: 'assignedTo',
      label: 'Assigned To',
      type: 'text',
      required: false,
      placeholder: 'Team member name',
      condition: {
        field: 'status',
        operator: 'equals',
        value: 'In Progress'
      }
    }
  ]
};

export const reportGenerationSchema = {
  fields: [
    {
      name: 'reportType',
      label: 'Report Type',
      type: 'select',
      required: true,
      options: [
        { value: 'summary', label: 'Project Summary' },
        { value: 'detailed', label: 'Detailed Credit Report' },
        { value: 'compliance', label: 'Compliance Report' },
        { value: 'progress', label: 'Progress Report' }
      ]
    },
    {
      name: 'includeCharts',
      label: 'Include Charts and Graphs',
      type: 'checkbox',
      defaultValue: true
    },
    {
      name: 'includeDocumentation',
      label: 'Include Documentation References',
      type: 'checkbox',
      defaultValue: false,
      condition: {
        field: 'reportType',
        operator: 'equals',
        value: 'detailed'
      }
    },
    {
      name: 'format',
      label: 'Export Format',
      type: 'select',
      required: true,
      options: [
        { value: 'pdf', label: 'PDF' },
        { value: 'excel', label: 'Excel' },
        { value: 'word', label: 'Word Document' }
      ]
    },
    {
      name: 'dateRange',
      label: 'Date Range',
      type: 'select',
      required: false,
      options: [
        { value: 'all', label: 'All Time' },
        { value: 'last30', label: 'Last 30 Days' },
        { value: 'last90', label: 'Last 90 Days' },
        { value: 'custom', label: 'Custom Range' }
      ],
      defaultValue: 'all'
    }
  ]
};
