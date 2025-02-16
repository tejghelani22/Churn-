import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, Zap, Shield, Brain, ArrowRight, Sparkles, Film, Star, Gamepad } from 'lucide-react';

const ChatbotLanding = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Brain,
      title: 'Smart Movie Recommendations',
      description: 'Get personalized movie and TV show suggestions based on your preferences and viewing history'
    },
    {
      icon: Film,
      title: 'Entertainment Knowledge',
      description: 'Access detailed information about movies, actors, directors, and streaming platforms'
    },
    {
      icon: Star,
      title: 'Personalized Experience',
      description: 'Tailored conversations based on your favorite genres, movies, and watching habits'
    },
    {
      icon: Gamepad,
      title: 'Interactive Quizzes',
      description: 'Test your movie knowledge with fun, personalized quizzes and earn points'
    },
    {
      icon: Zap,
      title: 'Real-time Updates',
      description: 'Stay informed about new releases and trending content on your preferred platforms'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your entertainment preferences and conversations are protected with enterprise-grade security'
    }
  ];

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
              <Sparkles className="h-4 w-4 mr-2" /> Your Personal Entertainment Guide
            </span>
          </div>

          <h1 className="text-5xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600 mb-6">
            Movie & TV Show Assistant
          </h1>

          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
            Discover your next favorite movie or TV show with our intelligent AI assistant. Get personalized recommendations, play interactive quizzes, and explore entertainment like never before.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => navigate('/profile')}
              className="inline-flex items-center px-6 py-3 border border-transparent text-lg font-medium rounded-full text-white bg-gradient-to-r from-purple-600 to-indigo-500 hover:from-purple-500 hover:to-indigo-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transform transition-all duration-200 hover:scale-105"
            >
              <MessageSquare className="mr-2 h-5 w-5" />
              Get Started
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
            
            <button
              onClick={() => navigate('/about')}
              className="inline-flex items-center px-6 py-3 border-2 border-purple-600 text-lg font-medium rounded-full text-purple-600 hover:bg-purple-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transform transition-all duration-200 hover:scale-105"
            >
              Learn More
            </button>
          </div>

          {/* How It Works Section */}
          <div className="mt-20">
            <h2 className="text-3xl font-bold text-gray-900 mb-12">How It Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                {
                  step: '01',
                  title: 'Create Your Profile',
                  description: 'Tell us about your entertainment preferences and favorite content'
                },
                {
                  step: '02',
                  title: 'Get Recommendations',
                  description: 'Receive personalized suggestions based on your unique taste'
                },
                {
                  step: '03',
                  title: 'Explore & Play',
                  description: 'Discover new content and test your knowledge with fun quizzes'
                }
              ].map((item, index) => (
                <div key={index} className="relative p-6 bg-white/80 backdrop-blur-sm rounded-xl shadow-lg">
                  <div className="absolute -top-4 left-6 bg-gradient-to-r from-purple-600 to-indigo-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                    {item.step}
                  </div>
                  <div className="pt-4">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Features Grid */}
          <div className="mt-20">
            <h2 className="text-3xl font-bold text-gray-900 mb-12">Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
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
    </div>
  );
};

export default ChatbotLanding;