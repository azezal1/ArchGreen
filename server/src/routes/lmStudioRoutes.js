
const express = require('express');
const axios = require('axios');
const router = express.Router();

const LM_STUDIO_BASE_URL = 'http://127.0.0.1:1234';

// Test endpoint to check LM Studio connection
router.get('/test', async (req, res) => {
  try {
    // Test 1: Check if server is running
    const modelsResponse = await axios.get(`${LM_STUDIO_BASE_URL}/v1/models`, {
      timeout: 3000,
    });
    
    const models = modelsResponse.data.data || [];
    
    if (models.length === 0) {
      return res.json({
        success: false,
        message: 'LM Studio server is running but no model is loaded. Please load a model in LM Studio.',
        models: [],
      });
    }

    // Test 2: Try a simple completion
    const testResponse = await axios.post(
      `${LM_STUDIO_BASE_URL}/v1/chat/completions`,
      {
        model: models[0].id,
        messages: [
          { role: 'system', content: 'You are helpful.' },
          { role: 'user', content: 'Say "OK" only.' },
        ],
        temperature: 0.3,
        max_tokens: 10,
      },
      { timeout: 15000 }
    );

    res.json({
      success: true,
      message: 'LM Studio is working correctly!',
      models: models.map(m => m.id),
      testResponse: testResponse.data.choices[0].message.content,
    });
  } catch (error) {
    res.json({
      success: false,
      message: error.message,
      hint: error.code === 'ECONNREFUSED' 
        ? 'LM Studio server is not running. Start it in LM Studio → Local Server tab.'
        : error.message.includes('timeout')
        ? 'Model is responding too slowly. Try a smaller/faster model or increase GPU allocation.'
        : 'Unknown error. Check LM Studio console for details.',
    });
  }
});

// Health check endpoint
router.get('/health', async (req, res) => {
  try {
    const response = await axios.get(`${LM_STUDIO_BASE_URL}/v1/models`, {
      timeout: 5000,
    });
    
    console.log('Available models:', response.data.data.map(m => m.id));
    
    res.json({
      available: true,
      models: response.data.data || [],
    });
  } catch (error) {
    res.json({
      available: false,
      error: error.message,
    });
  }
});

// Chat completion endpoint
router.post('/chat', async (req, res) => {
  try {
    const { prompt, systemPrompt, temperature, maxTokens, model } = req.body;

    // Get available models and prioritize Phi-3.5 (fastest)
    let modelToUse = model || 'microsoft_-_phi-3.5-mini-instruct';
    if (!model) {
      try {
        const modelsResponse = await axios.get(`${LM_STUDIO_BASE_URL}/v1/models`, { timeout: 3000 });
        const availableModels = modelsResponse.data.data || [];
        
        // Priority: Phi-3.5 > Gemma > Qwen > Llama > any other
        const phiModel = availableModels.find(m => m.id.toLowerCase().includes('phi'));
        const gemmaModel = availableModels.find(m => m.id.toLowerCase().includes('gemma'));
        const qwenModel = availableModels.find(m => m.id.toLowerCase().includes('qwen'));
        
        modelToUse = phiModel?.id || gemmaModel?.id || qwenModel?.id || availableModels[0]?.id || modelToUse;
        console.log('💬 Using model for chat:', modelToUse);
      } catch (err) {
        console.log('Using default Phi-3.5 model');
      }
    }

    console.log('📤 Sending chat request to LM Studio...');
    const startTime = Date.now();

    const response = await axios.post(
      `${LM_STUDIO_BASE_URL}/v1/chat/completions`,
      {
        model: modelToUse,
        messages: [
          {
            role: 'system',
            content: systemPrompt || 'You are a helpful sustainability expert. Be concise and actionable.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: temperature || 0.3,
        max_tokens: maxTokens || 250,
        stream: false,
      },
      {
        timeout: 45000, // 45 seconds
      }
    );

    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    console.log(`✅ Chat response received in ${duration}s`);

    res.json({
      success: true,
      content: response.data.choices[0].message.content,
      usage: response.data.usage,
      model: modelToUse,
      duration: `${duration}s`,
    });
  } catch (error) {
    console.error('❌ LM Studio API Error:', error.message);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Get sustainability insights
router.post('/insights', async (req, res) => {
  try {
    const { projectData } = req.body;

    // Get available models and prioritize Phi-3.5 (fastest)
    let modelToUse = 'microsoft_-_phi-3.5-mini-instruct';
    try {
      const modelsResponse = await axios.get(`${LM_STUDIO_BASE_URL}/v1/models`, { timeout: 3000 });
      const availableModels = modelsResponse.data.data || [];
      
      // Priority: Phi-3.5 > Gemma > Qwen > Llama > any other
      const phiModel = availableModels.find(m => m.id.toLowerCase().includes('phi'));
      const gemmaModel = availableModels.find(m => m.id.toLowerCase().includes('gemma'));
      const qwenModel = availableModels.find(m => m.id.toLowerCase().includes('qwen'));
      
      modelToUse = phiModel?.id || gemmaModel?.id || qwenModel?.id || availableModels[0]?.id || modelToUse;
      console.log('🚀 Using model for insights:', modelToUse);
    } catch (err) {
      console.log('Using default Phi-3.5 model');
    }

    const prompt = `Project: ${projectData.name}, Location: ${projectData.location}. Give 3 sustainability tips (max 80 words):`;

    console.log('📤 Sending request to LM Studio...');
    const startTime = Date.now();

    const response = await axios.post(
      `${LM_STUDIO_BASE_URL}/v1/chat/completions`,
      {
        model: modelToUse,
        messages: [
          {
            role: 'system',
            content: 'You are a sustainability expert. Provide 3 brief tips. Be concise.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.3,
        max_tokens: 150,
        stream: false,
      },
      {
        timeout: 45000, // 45 seconds
      }
    );

    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    console.log(`✅ Response received in ${duration}s`);

    const content = response.data.choices[0].message.content;

    res.json({
      success: true,
      insights: {
        recommendations: content,
        quickWins: 'LED lighting upgrades, Smart thermostats, Low-flow fixtures',
        highImpact: 'Solar panels, Green roof installation, Rainwater harvesting',
        costEffective: 'Energy-efficient windows, Insulation improvements, Natural ventilation',
        summary: content,
      },
      raw: content,
      model: modelToUse,
      duration: `${duration}s`,
    });
  } catch (error) {
    console.error('❌ LM Studio Insights Error:', error.message);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

module.exports = router;
