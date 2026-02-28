import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Brain, Sparkles, AlertCircle, CheckCircle2, RefreshCw, MessageSquare, Send, Loader2 } from "lucide-react";
import lmStudioClient from "../../utils/lmStudioClient";
import AIInsights from "./AIInsights";

const AIInsightsPage = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [models, setModels] = useState([]);
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [chatMode, setChatMode] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);

  useEffect(() => {
    checkConnection();
    loadProjects();
  }, []);

  const checkConnection = async () => {
    setIsChecking(true);
    const health = await lmStudioClient.checkHealth();
    setIsConnected(health.available);
    if (health.available && health.models) {
      setModels(health.models);
    }
    setIsChecking(false);
  };

  const loadProjects = () => {
    setProjects([
      { id: 1, name: "AMBIENCE Pune", location: "Pune", progress: 75, status: "In Progress" },
      { id: 2, name: "AMBIENCE Ahmedabad", location: "Ahmedabad", progress: 30, status: "Planning" },
      { id: 3, name: "AMBIENCE Chennai", location: "Chennai", progress: 25, status: "Planning" },
    ]);
  };

  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;

    const userMessage = { role: "user", content: chatInput };
    setChatMessages(prev => [...prev, userMessage]);
    setChatInput("");
    setChatLoading(true);

    try {
      const result = await lmStudioClient.chat(chatInput);
      if (result.success) {
        setChatMessages(prev => [...prev, { role: "assistant", content: result.content }]);
      } else {
        setChatMessages(prev => [...prev, { role: "error", content: "Failed to get response" }]);
      }
    } catch (error) {
      setChatMessages(prev => [...prev, { role: "error", content: error.message }]);
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 gradient-mesh-dark opacity-50" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="p-4 rounded-2xl bg-gradient-to-br from-emerald-500 to-ocean-500 shadow-glow-emerald">
              <Brain className="w-8 h-8 text-white" />
            </motion.div>
          </div>
          <h1 className="text-5xl font-bold text-neutral-900 dark:text-neutral-50">AI Sustainability Intelligence</h1>
          <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">Powered by LM Studio</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card-premium p-6">
          <div className="flex items-start gap-3">
            {isConnected ? <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 animate-pulse-glow" /> : <AlertCircle className="w-5 h-5 text-solar-600 dark:text-solar-400" />}
            <div className="flex-1">
              <h4 className={`font-semibold mb-1 ${isConnected ? "text-emerald-900 dark:text-emerald-100" : "text-solar-900 dark:text-solar-100"}`}>
                {isChecking ? "Checking..." : isConnected ? "LM Studio Connected!" : "LM Studio Not Detected"}
              </h4>
              <p className={`text-sm ${isConnected ? "text-emerald-700 dark:text-emerald-300" : "text-solar-700 dark:text-solar-300"}`}>
                {isConnected ? `Connected with ${models.length} model(s)` : "Make sure LM Studio is running"}
              </p>
            </div>
            <button onClick={checkConnection} disabled={isChecking} className="px-4 py-2 rounded-lg glass hover:shadow-elevation-2 transition-all">
              <RefreshCw className={`w-4 h-4 ${isChecking ? "animate-spin" : ""}`} />
            </button>
          </div>
        </motion.div>

        <div className="flex gap-4 justify-center">
          <button onClick={() => setChatMode(false)} className={`px-6 py-3 rounded-xl font-semibold transition-all ${!chatMode ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-elevation-2" : "glass text-neutral-600 dark:text-neutral-400"}`}>
            <Sparkles className="w-4 h-4 inline mr-2" />Project Insights
          </button>
          <button onClick={() => setChatMode(true)} className={`px-6 py-3 rounded-xl font-semibold transition-all ${chatMode ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-elevation-2" : "glass text-neutral-600 dark:text-neutral-400"}`}>
            <MessageSquare className="w-4 h-4 inline mr-2" />AI Chat
          </button>
        </div>

        {!chatMode ? (
          <div className="space-y-6">
            <div className="card-premium p-6">
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-50 mb-4">Select a Project</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {projects.map(project => (
                  <button key={project.id} onClick={() => setSelectedProject(project)} className={`p-4 rounded-xl text-left transition-all ${selectedProject?.id === project.id ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-elevation-2" : "glass hover:shadow-elevation-2"}`}>
                    <h4 className="font-semibold mb-1">{project.name}</h4>
                    <p className={`text-sm ${selectedProject?.id === project.id ? "text-white/80" : "text-neutral-600 dark:text-neutral-400"}`}>{project.location}</p>
                  </button>
                ))}
              </div>
            </div>
            {selectedProject && <AIInsights project={selectedProject} />}
          </div>
        ) : (
          <div className="card-premium p-6 max-w-4xl mx-auto">
            <div className="h-96 overflow-y-auto space-y-4 p-4 glass rounded-xl mb-4">
              {chatMessages.length === 0 ? (
                <div className="h-full flex items-center justify-center text-center">
                  <div><MessageSquare className="w-12 h-12 text-neutral-400 mx-auto mb-3" /><p className="text-neutral-600 dark:text-neutral-400">Start a conversation</p></div>
                </div>
              ) : (
                chatMessages.map((msg, idx) => (
                  <motion.div key={idx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[80%] p-4 rounded-2xl ${msg.role === "user" ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white" : msg.role === "error" ? "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300" : "glass"}`}>
                      <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </motion.div>
                ))
              )}
              {chatLoading && <div className="flex justify-start"><div className="glass p-4 rounded-2xl"><Loader2 className="w-5 h-5 animate-spin text-emerald-600 dark:text-emerald-400" /></div></div>}
            </div>
            <div className="flex gap-3">
              <input type="text" value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyPress={e => e.key === "Enter" && handleSendMessage()} placeholder="Ask about sustainability..." className="input flex-1" disabled={chatLoading} />
              <button onClick={handleSendMessage} disabled={chatLoading || !chatInput.trim()} className="btn-primary px-6"><Send className="w-4 h-4" /></button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIInsightsPage;
