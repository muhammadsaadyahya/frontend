import { useState } from "react";
import { useSelector } from "react-redux";
import {
  Bot,
  Send,
  Sparkles,
  FileText,
  Scale,
  MessageSquare,
} from "lucide-react";
import axios from "axios";

const ClientAIAssistant = () => {
  const { token } = useSelector((state) => state.auth);
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "assistant",
      content:
        "Hello! I'm your AI Legal Assistant. I can help you with legal questions, document analysis, case insights, and more. How can I assist you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const quickActions = [
    {
      icon: FileText,
      title: "Document Analysis",
      description: "Analyze and summarize legal documents",
      prompt: "Can you help me analyze my legal documents?",
    },
    {
      icon: Scale,
      title: "Case Insights",
      description: "Get insights about your cases",
      prompt: "Can you provide insights about my active cases?",
    },
    {
      icon: MessageSquare,
      title: "Legal Advice",
      description: "Ask general legal questions",
      prompt: "I have a question about my legal rights",
    },
    {
      icon: Sparkles,
      title: "Case Strategy",
      description: "Get strategic recommendations",
      prompt: "What strategy would you recommend for my case?",
    },
  ];

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      role: "user",
      content: input,
    };

    setMessages([...messages, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/ai/chat",
        {
          message: input,
          conversationHistory: messages,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const aiMessage = {
        id: messages.length + 2,
        role: "assistant",
        content:
          response.data.response ||
          "I apologize, but I couldn't process that request. Please try again.",
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("AI request failed:", error);
      const errorMessage = {
        id: messages.length + 2,
        role: "assistant",
        content: "I'm sorry, I encountered an error. Please try again later.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickAction = (prompt) => {
    setInput(prompt);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl shadow-lg p-8 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className="bg-white p-3 rounded-lg">
            <Bot className="w-8 h-8 text-purple-600" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">AI Legal Assistant</h1>
            <p className="text-purple-100 mt-1">
              Get instant help with legal questions, document analysis, and case
              insights
            </p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          return (
            <button
              key={index}
              onClick={() => handleQuickAction(action.prompt)}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition text-left group"
            >
              <Icon className="w-10 h-10 text-indigo-600 mb-3 group-hover:scale-110 transition-transform" />
              <h3 className="font-semibold text-gray-900 mb-1">
                {action.title}
              </h3>
              <p className="text-sm text-gray-600">{action.description}</p>
            </button>
          );
        })}
      </div>

      {/* Chat Interface */}
      <div
        className="bg-white rounded-xl shadow-lg overflow-hidden"
        style={{ height: "600px" }}
      >
        {/* Messages */}
        <div className="h-[calc(100%-80px)] overflow-y-auto p-6 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-3xl ${
                  msg.role === "user"
                    ? "bg-indigo-600 text-white"
                    : "bg-gradient-to-br from-purple-50 to-indigo-50 text-gray-900 border-2 border-purple-200"
                } rounded-xl p-4`}
              >
                {msg.role === "assistant" && (
                  <div className="flex items-center gap-2 mb-2">
                    <Bot className="w-5 h-5 text-purple-600" />
                    <span className="font-semibold text-purple-600">
                      AI Assistant
                    </span>
                  </div>
                )}
                <p className="leading-relaxed whitespace-pre-wrap">
                  {msg.content}
                </p>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 border-2 border-purple-200 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <Bot className="w-5 h-5 text-purple-600 animate-pulse" />
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-purple-600 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-purple-600 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="h-20 border-t border-gray-200 p-4">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything about your legal matters..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
              disabled={isLoading}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
              Send
            </button>
          </div>
        </div>
      </div>

      {/* Features Info */}
      <div className="bg-blue-50 rounded-xl shadow-md p-6 border-2 border-blue-200">
        <h3 className="text-lg font-bold text-gray-900 mb-3">
          What I Can Help You With:
        </h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-gray-700">
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
            Answer legal questions
          </li>
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
            Analyze case documents
          </li>
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
            Provide case insights
          </li>
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
            Suggest legal strategies
          </li>
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
            Summarize legal texts
          </li>
          <li className="flex items-center gap-2">
            <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
            Explain legal terms
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ClientAIAssistant;
