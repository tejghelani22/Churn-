import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, Zap, Shield, Brain, ArrowRight, Sparkles } from 'lucide-react';

const ChatbotLanding = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-purple-50 to-white">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
        <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Hero Section */}
        <div className="text-center">
          <div className="inline-block mb-8">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-gradient-to-r from-purple-600 to-indigo-500 text-white shadow-lg">
              <Sparkles className="h-4 w-4 mr-2" /> Advanced AI Assistant • Available 24/7
            </span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600 mb-6">
            AI-Powered Chat Assistant
          </h1>

          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
            Experience seamless conversations with our intelligent AI assistant. Get instant responses and solutions to your questions, available whenever you need help.
          </p>

          <button
            onClick={() => navigate('/profile')}
            className="mt-8 inline-flex items-center px-6 py-3 border border-transparent text-lg font-medium rounded-full text-white bg-gradient-to-r from-purple-600 to-indigo-500 hover:from-purple-500 hover:to-indigo-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transform transition-all duration-200 hover:scale-105"
          >
            <MessageSquare className="mr-2 h-5 w-5" />
            Start Chatting
            <ArrowRight className="ml-2 h-5 w-5" />
          </button>

          {/* Features */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Brain,
                title: 'Smart Understanding',
                description: 'Advanced AI that understands context and provides relevant responses'
              },
              {
                icon: Zap,
                title: 'Instant Responses',
                description: 'Get immediate answers to your questions, available 24/7'
              },
              {
                icon: Shield,
                title: 'Secure & Private',
                description: 'Your conversations are protected with enterprise-grade security'
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="relative p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="absolute -top-6 left-6">
                  <div className="inline-flex items-center justify-center p-3 bg-gradient-to-r from-purple-600 to-indigo-500 rounded-xl shadow-lg">
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="pt-8">
                  <h3 className="text-xl font-bold text-gray-900">{feature.title}</h3>
                  <p className="mt-2 text-gray-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatbotLanding;