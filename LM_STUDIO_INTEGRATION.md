# LM Studio AI Integration Guide

## 🤖 Overview

ArchGreen now integrates with **LM Studio** for local AI-powered sustainability insights. This provides intelligent recommendations, quick wins identification, and conversational AI assistance - all running locally on your machine.

---

## 🚀 Quick Start

### 1. Install LM Studio

1. Download LM Studio from: https://lmstudio.ai/
2. Install and launch the application
3. Download a model (recommended: Llama 2, Mistral, or similar)

### 2. Start LM Studio Server

1. Open LM Studio
2. Go to the "Local Server" tab
3. Select your downloaded model
4. Click "Start Server"
5. Ensure it's running on: **http://127.0.0.1:1234**

### 3. Use AI Insights in ArchGreen

1. Navigate to **AI Insights** in the sidebar
2. Select a project
3. Click "Generate Insights"
4. Get AI-powered recommendations!

---

## 🎯 Features

### 1. Project Insights
- **Smart Recommendations**: AI analyzes your project and suggests optimal credits
- **Quick Wins**: Identifies easy-to-implement improvements
- **High Impact**: Focuses on changes with maximum environmental benefit
- **Cost-Effective**: Strategies that balance impact with budget

### 2. AI Chat
- **Conversational Interface**: Ask questions about sustainability
- **Context-Aware**: Understands your project details
- **Expert Knowledge**: Trained on green building best practices
- **Real-time Responses**: Instant answers to your queries

### 3. Credit Recommendations
- **Priority Scoring**: Ranks credits by importance
- **Effort Estimation**: Low/Medium/High effort levels
- **ROI Analysis**: Expected return on investment
- **Dependencies**: Identifies related credits

---

## 🔧 Technical Details

### API Endpoints

LM Studio provides OpenAI-compatible API:

\\\
Base URL: http://127.0.0.1:1234/v1
\\\

**Endpoints Used:**
- \GET /v1/models\ - List available models
- \POST /v1/chat/completions\ - Generate completions

### Client Implementation

Location: \src/utils/lmStudioClient.js\

**Key Methods:**
\\\javascript
// Check if LM Studio is running
await lmStudioClient.checkHealth()

// Get sustainability insights
await lmStudioClient.getSustainabilityInsights(projectData)

// Get credit recommendations
await lmStudioClient.getCreditRecommendations(projectData, credits)

// Chat with AI
await lmStudioClient.chat(message, context)
\\\

### Components

**AIInsights Component** (\src/components/premium/AIInsights.jsx\)
- Project-specific insights
- Tabbed interface (Recommendations, Quick Wins, High Impact, Cost-Effective)
- Real-time status indicator
- Error handling with retry

**AIInsightsPage Component** (\src/components/premium/AIInsightsPage.jsx\)
- Full-page AI experience
- Project selection
- Dual mode: Insights & Chat
- Animated UI with premium design

---

## 📊 Usage Examples

### Example 1: Get Project Insights

\\\javascript
import lmStudioClient from './utils/lmStudioClient';

const project = {
  name: 'AMBIENCE Pune',
  location: 'Pune, Maharashtra',
  buildingType: 'Commercial',
  size: 50000,
  certification: 'IGBC Gold',
  progress: 75
};

const result = await lmStudioClient.getSustainabilityInsights(project);

if (result.success) {
  console.log('Recommendations:', result.insights.recommendations);
  console.log('Quick Wins:', result.insights.quickWins);
}
\\\

### Example 2: Chat with AI

\\\javascript
const response = await lmStudioClient.chat(
  'What are the best energy efficiency strategies for a commercial building in Pune?',
  { project: myProject }
);

console.log(response.content);
\\\

### Example 3: Get Credit Recommendations

\\\javascript
const recommendations = await lmStudioClient.getCreditRecommendations(
  project,
  availableCredits
);

recommendations.forEach(rec => {
  console.log(\\ - Priority: \\);
});
\\\

---

## 🎨 UI Features

### Status Indicator
- 🟢 **Green Pulse**: LM Studio connected
- 🟡 **Yellow**: LM Studio disconnected
- Retry button for reconnection

### Insights Tabs
- **Recommendations**: Top sustainability suggestions
- **Quick Wins**: Easy implementations
- **High Impact**: Maximum environmental benefit
- **Cost-Effective**: Budget-friendly strategies

### Chat Interface
- Clean, modern design
- User messages (right, emerald gradient)
- AI responses (left, glass effect)
- Loading indicators
- Error handling

---

## ⚙️ Configuration

### Default Settings

\\\javascript
{
  baseURL: 'http://127.0.0.1:1234/v1',
  timeout: 30000, // 30 seconds
  temperature: 0.7,
  maxTokens: 1000
}
\\\

### Custom Configuration

You can customize the LM Studio client:

\\\javascript
const result = await lmStudioClient.generateCompletion(prompt, {
  model: 'your-model-name',
  temperature: 0.8,
  maxTokens: 2000,
  systemPrompt: 'Custom system prompt...'
});
\\\

---

## 🐛 Troubleshooting

### LM Studio Not Connected

**Problem**: "LM Studio is not running" error

**Solutions**:
1. Ensure LM Studio is installed and running
2. Check that the server is started in LM Studio
3. Verify the URL is http://127.0.0.1:1234
4. Check firewall settings
5. Click "Retry" button in the UI

### Slow Responses

**Problem**: AI takes too long to respond

**Solutions**:
1. Use a smaller/faster model
2. Reduce \maxTokens\ in configuration
3. Ensure your computer has sufficient resources
4. Close other resource-intensive applications

### JSON Parsing Errors

**Problem**: "Failed to parse JSON" warnings

**Solutions**:
- The system automatically falls back to text parsing
- Adjust the system prompt for better JSON formatting
- Use a model with better instruction following

### No Insights Generated

**Problem**: Empty or error responses

**Solutions**:
1. Check LM Studio console for errors
2. Verify the model is loaded correctly
3. Try a different model
4. Check project data is complete

---

## 🔒 Privacy & Security

### Local Processing
- ✅ All AI processing happens **locally** on your machine
- ✅ No data sent to external servers
- ✅ Complete privacy and data control
- ✅ Works offline (after model download)

### Data Handling
- Project data is only sent to your local LM Studio instance
- No telemetry or tracking
- No API keys required
- No usage limits

---

## 🚀 Performance Tips

### Model Selection
- **Fast**: Smaller models (7B parameters) - Quick responses
- **Balanced**: Medium models (13B parameters) - Good quality
- **Quality**: Larger models (30B+ parameters) - Best insights

### Optimization
1. **Use GPU acceleration** if available
2. **Quantized models** for faster inference
3. **Adjust context length** based on needs
4. **Batch similar requests** when possible

---

## 📚 Recommended Models

### For Sustainability Insights
1. **Llama 2 13B** - Good balance of speed and quality
2. **Mistral 7B** - Fast and efficient
3. **Mixtral 8x7B** - High quality responses
4. **CodeLlama** - Technical recommendations

### For Chat
1. **Llama 2 Chat** - Conversational
2. **Mistral Instruct** - Instruction following
3. **Vicuna** - Helpful and detailed

---

## 🔄 Updates & Roadmap

### Current Version: 1.0

**Implemented:**
- ✅ LM Studio integration
- ✅ Project insights generation
- ✅ AI chat interface
- ✅ Credit recommendations
- ✅ Premium UI components

**Coming Soon:**
- 🔜 Multi-project comparison
- 🔜 Historical insights tracking
- 🔜 Custom prompt templates
- 🔜 Insight export/sharing
- 🔜 Model performance metrics

---

## 💡 Best Practices

### Prompt Engineering
1. **Be Specific**: Provide detailed project information
2. **Context Matters**: Include relevant constraints (budget, timeline)
3. **Iterate**: Refine questions based on responses
4. **Use Examples**: Reference similar projects

### Project Data
1. **Complete Information**: Fill all project fields
2. **Accurate Metrics**: Provide real measurements
3. **Update Regularly**: Keep project data current
4. **Document Changes**: Track modifications

---

## 🤝 Support

### Getting Help
- Check this documentation first
- Review LM Studio documentation: https://lmstudio.ai/docs
- Check browser console for errors
- Verify LM Studio server logs

### Common Issues
- Connection errors → Check LM Studio is running
- Slow responses → Try a smaller model
- Poor quality → Use a larger/better model
- Parsing errors → System handles automatically

---

## 📖 Additional Resources

- **LM Studio**: https://lmstudio.ai/
- **Model Hub**: https://huggingface.co/models
- **IGBC Guidelines**: https://igbc.in/
- **LEED India**: https://www.usgbc.org/leed

---

**Version**: 1.0.0  
**Last Updated**: February 2026  
**Maintained by**: ArchGreen Team
