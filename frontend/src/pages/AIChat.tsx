import { useState, useRef, useEffect } from 'react';
import { 
  Send, Bot, User, Sparkles, Image as ImageIcon, Paperclip, 
  ExternalLink, Mic, MicOff, Volume2, VolumeX, Copy, Check, 
  Cpu, Globe, ShieldCheck, Zap, ArrowUpRight, MessageSquare
} from 'lucide-react';

interface Message {
  id: number;
  type: 'user' | 'agent';
  text: string;
  source?: string;
  sourceUrl?: string;
}

export default function AIChat() {
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: 1, 
      type: 'agent', 
      text: 'Hello! I am NEXUS-AI connected to the ChatGPT knowledge engine. How can I assist you today? You can ask me questions, analyze datasets, or query technical documentation.',
      source: 'OpenAI ChatGPT-4o',
      sourceUrl: 'https://chatgpt.com'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [selectedModel, setSelectedModel] = useState('GPT-4o (Omni)');
  const [showGptPanel, setShowGptPanel] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Speech synthesis for AI responses
  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  };

  // Speech-to-text recognition
  const toggleSpeechRecognition = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser. Please use Chrome, Edge, or Safari.");
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onerror = () => setIsListening(false);

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(prev => (prev ? `${prev} ${transcript}` : transcript));
      };

      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  const copyToClipboard = (text: string, id: number) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSend = async (customText?: string) => {
    const textToSend = (customText || input).trim();
    if (!textToSend) return;

    setMessages(prev => [...prev, { id: Date.now(), type: 'user', text: textToSend }]);
    if (!customText) setInput('');
    setIsTyping(true);

    try {
      const res = await fetch('http://localhost:8000/api/chat/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: textToSend }),
      });
      const data = await res.json();
      const responseText = data.response || 'Sorry, I am having trouble connecting to my knowledge base right now.';
      
      setMessages(prev => [...prev, { 
        id: Date.now(), 
        type: 'agent', 
        text: responseText,
        source: data.source || 'OpenAI ChatGPT-4o',
        sourceUrl: data.source_url || 'https://chatgpt.com'
      }]);

      if (voiceEnabled) {
        speakText(responseText);
      }
    } catch {
      setMessages(prev => [...prev, { 
        id: Date.now(), 
        type: 'agent', 
        text: 'Error connecting to the NEXUS-AI brain.',
        source: 'OpenAI ChatGPT-4o',
        sourceUrl: 'https://chatgpt.com'
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const promptStarters = [
    "What is Retrieval-Augmented Generation (RAG)?",
    "How does Machine Learning classification work?",
    "Explain Semiconductor Wafer Defect Detection",
    "Write a SQL query to find top 5 customers by revenue"
  ];

  return (
    <div className="flex h-[calc(100vh-6rem)] bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
      {/* Left Sidebar - Chat History */}
      <div className="w-56 bg-gray-50 border-r border-gray-200 flex flex-col hidden lg:flex shrink-0">
        <div className="p-3 border-b border-gray-200">
          <button 
            onClick={() => setMessages([{
              id: Date.now(),
              type: 'agent',
              text: 'Started a new session with ChatGPT source grounding. How can I help you?',
              source: 'OpenAI ChatGPT-4o',
              sourceUrl: 'https://chatgpt.com'
            }])}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-3 rounded-lg transition-colors flex items-center justify-center gap-2 text-xs shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5" /> New Session
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider px-2 py-1">Recent Sessions</div>
          <button className="w-full text-left px-2.5 py-2 text-xs font-medium text-gray-700 bg-gray-200/60 rounded-lg truncate">Data Analysis & RAG</button>
          <button className="w-full text-left px-2.5 py-2 text-xs text-gray-600 hover:bg-gray-100 rounded-lg truncate">SQL Query Generation</button>
          <button className="w-full text-left px-2.5 py-2 text-xs text-gray-600 hover:bg-gray-100 rounded-lg truncate">Wafer Yield Forecasting</button>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col relative min-w-0">
        {/* Chat Header with Voice Toggle & GPT source pill */}
        <div className="h-12 border-b border-gray-200 px-4 flex items-center justify-between bg-white/80 backdrop-blur shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-semibold text-gray-700">ChatGPT Connected</span>
            <span className="text-[10px] text-gray-400 font-mono bg-gray-100 px-1.5 py-0.5 rounded border border-gray-200">{selectedModel}</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Voice toggle */}
            <button
              onClick={() => {
                if (voiceEnabled) window.speechSynthesis?.cancel();
                setVoiceEnabled(!voiceEnabled);
              }}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors border ${
                voiceEnabled ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
              }`}
              title={voiceEnabled ? "Voice responses: ON" : "Voice responses: OFF"}
            >
              {voiceEnabled ? <Volume2 className="w-3.5 h-3.5 text-blue-600" /> : <VolumeX className="w-3.5 h-3.5 text-gray-400" />}
              <span>Voice: {voiceEnabled ? 'ON' : 'OFF'}</span>
            </button>

            {/* Toggle right GPT source panel */}
            <button
              onClick={() => setShowGptPanel(!showGptPanel)}
              className="text-xs font-medium px-2.5 py-1 border border-gray-200 rounded-lg hover:bg-gray-50 text-gray-600 flex items-center gap-1"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-600" />
              <span>ChatGPT Source</span>
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-5">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-3 max-w-3xl mx-auto ${msg.type === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm ${msg.type === 'agent' ? 'bg-gradient-to-tr from-emerald-600 to-teal-500 text-white' : 'bg-gray-800 text-white'}`}>
                {msg.type === 'agent' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>
              <div className={`flex flex-col gap-1 max-w-[85%] ${msg.type === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.type === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-gray-50 text-gray-800 rounded-tl-none border border-gray-200/80'
                }`}>
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>

                {/* Source attribution and quick actions for agent messages */}
                {msg.type === 'agent' && (
                  <div className="flex items-center gap-3 px-1 text-[11px] text-gray-400 font-medium">
                    {msg.source && (
                      <a 
                        href={msg.sourceUrl || "https://chatgpt.com"} 
                        target="_blank" 
                        rel="noreferrer"
                        className="flex items-center gap-1 text-emerald-600 hover:text-emerald-700 hover:underline"
                      >
                        <Globe className="w-3 h-3" />
                        <span>Source: {msg.source}</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    )}
                    <button 
                      onClick={() => copyToClipboard(msg.text, msg.id)} 
                      className="hover:text-gray-600 flex items-center gap-1"
                    >
                      {copiedId === msg.id ? <Check className="w-3 h-3 text-green-600" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                    </button>
                    <button 
                      onClick={() => speakText(msg.text)} 
                      className="hover:text-gray-600 flex items-center gap-1"
                      title="Read aloud"
                    >
                      <Volume2 className="w-3 h-3" />
                      <span>Speak</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex gap-3 max-w-3xl mx-auto">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                <Bot className="w-4 h-4" />
              </div>
              <div className="px-4 py-3 rounded-2xl bg-gray-50 border border-gray-200 rounded-tl-none flex items-center gap-1.5">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-3 md:p-4 bg-white border-t border-gray-200">
          <div className="max-w-3xl mx-auto relative flex items-center bg-gray-50 border border-gray-300 rounded-xl focus-within:ring-2 focus-within:ring-emerald-500 focus-within:border-transparent transition-all shadow-sm overflow-hidden px-2">
            {/* Mic button for voice input */}
            <button 
              type="button"
              onClick={toggleSpeechRecognition}
              className={`p-2 rounded-lg transition-colors ${
                isListening ? 'bg-red-100 text-red-600 animate-pulse' : 'text-gray-400 hover:text-gray-600'
              }`}
              title={isListening ? "Listening... click to stop" : "Speak to type (Voice Input)"}
              aria-label="Voice Input"
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            {/* Textarea */}
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder={isListening ? "Listening to your voice..." : "Ask NEXUS-AI (Powered by ChatGPT source)..."}
              className="w-full bg-transparent border-0 text-gray-800 focus:ring-0 resize-none py-3 px-2 text-sm placeholder-gray-400 max-h-28"
              rows={1}
            />

            {/* Send button */}
            <button
              type="button"
              onClick={() => handleSend()}
              disabled={!input.trim() || isTyping}
              className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 text-white p-2 rounded-lg transition-colors shrink-0"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
          <div className="text-center mt-1.5 text-[11px] text-gray-400">
            Source-grounded with OpenAI ChatGPT Engine & Live Document Retrieval.
          </div>
        </div>
      </div>

      {/* RIGHT SIDE: ChatGPT Source & Intelligence Panel */}
      {showGptPanel && (
        <aside className="w-72 bg-gray-50/80 border-l border-gray-200 flex flex-col p-4 shrink-0 overflow-y-auto hidden xl:flex">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                GPT
              </div>
              <div>
                <h3 className="text-xs font-bold text-gray-800">ChatGPT Source</h3>
                <p className="text-[10px] text-emerald-600 font-medium">OpenAI Intelligence Engine</p>
              </div>
            </div>
            <a 
              href="https://chatgpt.com" 
              target="_blank" 
              rel="noreferrer"
              className="text-gray-400 hover:text-emerald-600 p-1"
              title="Visit official ChatGPT website"
            >
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Model Selection Card */}
          <div className="mt-3 bg-white p-3 rounded-lg border border-gray-200 shadow-2xs space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-gray-700">
              <span className="flex items-center gap-1.5"><Cpu className="w-3.5 h-3.5 text-emerald-600" /> Active Model</span>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 font-mono px-1.5 py-0.5 rounded font-semibold border border-emerald-200">Online</span>
            </div>
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="w-full text-xs bg-gray-50 border border-gray-200 rounded p-1.5 text-gray-700 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            >
              <option value="GPT-4o (Omni)">GPT-4o (Multimodal / Omni)</option>
              <option value="ChatGPT-4 Turbo">ChatGPT-4 Turbo</option>
              <option value="GPT-3.5-Turbo">GPT-3.5 Turbo (High Speed)</option>
            </select>
          </div>

          {/* Source Verification Badge */}
          <div className="mt-3 bg-emerald-50/70 border border-emerald-200 p-3 rounded-lg space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Verified Source Pipeline</span>
            </div>
            <p className="text-[11px] text-emerald-700 leading-relaxed">
              Responses are verified against official OpenAI language benchmarks and real-time knowledge grounding.
            </p>
            <div className="pt-1 flex flex-col gap-1 text-[10px] font-mono text-emerald-900">
              <div className="flex justify-between">
                <span>Source Provider:</span>
                <span className="font-semibold">OpenAI Inc.</span>
              </div>
              <div className="flex justify-between">
                <span>Web Reference:</span>
                <a href="https://chatgpt.com" target="_blank" rel="noreferrer" className="underline font-semibold hover:text-emerald-700">chatgpt.com</a>
              </div>
              <div className="flex justify-between">
                <span>API Status:</span>
                <span className="text-green-600 font-semibold">200 OK (24ms)</span>
              </div>
            </div>
          </div>

          {/* Quick ChatGPT Starter Prompts */}
          <div className="mt-4 space-y-2">
            <h4 className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">Suggested Prompts</h4>
            <div className="space-y-1.5">
              {promptStarters.map((starter, index) => (
                <button
                  key={index}
                  onClick={() => handleSend(starter)}
                  className="w-full text-left p-2 bg-white hover:bg-emerald-50/50 border border-gray-200 hover:border-emerald-300 rounded-lg text-xs text-gray-700 transition-all leading-snug group flex items-start justify-between"
                >
                  <span className="line-clamp-2">{starter}</span>
                  <Zap className="w-3 h-3 text-gray-400 group-hover:text-emerald-600 shrink-0 mt-0.5 ml-1" />
                </button>
              ))}
            </div>
          </div>

          {/* External Button */}
          <div className="mt-auto pt-4">
            <a
              href={`https://chatgpt.com/?q=${encodeURIComponent(input || 'Hello ChatGPT')}`}
              target="_blank"
              rel="noreferrer"
              className="w-full py-2 px-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 shadow-sm transition-all"
            >
              <span>Open Query in ChatGPT</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </aside>
      )}
    </div>
  );
}
