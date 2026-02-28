
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';
const LM_STUDIO_API_URL = `${API_BASE_URL}/lm-studio`;

class LMStudioClient {
  constructor() {
    this.baseURL = LM_STUDIO_API_URL;
    this.timeout = 60000;
  }

  async checkHealth() {
    try {
      const response = await axios.get(`${this.baseURL}/health`, {
        timeout: 5000,
      });
      return response.data;
    } catch (error) {
      console.warn('LM Studio not available:', error.message);
      return {
        available: false,
        error: error.message,
      };
    }
  }

  async generateCompletion(prompt, options = {}) {
    try {
      const response = await axios.post(
        `${this.baseURL}/chat`,
        {
          prompt,
          systemPrompt: options.systemPrompt || 'You are a sustainability expert. Be concise.',
          temperature: options.temperature || 0.3,
          maxTokens: options.maxTokens || 250,
          model: options.model,
        },
        {
          timeout: this.timeout,
        }
      );

      return response.data;
    } catch (error) {
      console.error('LM Studio API Error:', error);
      return {
        success: false,
        error: error.message,
        fallback: true,
      };
    }
  }

  async getSustainabilityInsights(projectData) {
    try {
      const response = await axios.post(
        `${this.baseURL}/insights`,
        { projectData },
        { timeout: this.timeout }
      );
      return response.data;
    } catch (error) {
      console.error('LM Studio Insights Error:', error);
      return {
        success: false,
        error: error.message,
      };
    }
  }

  async chat(message, context = {}) {
    return await this.generateCompletion(message, {
      systemPrompt: 'You are a helpful AI assistant for sustainable architecture. Be concise and actionable.',
      temperature: 0.3,
      maxTokens: 250,
    });
  }
}

const lmStudioClient = new LMStudioClient();
export default lmStudioClient;
