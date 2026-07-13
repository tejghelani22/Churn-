import { Link } from 'react-router-dom';
import { ArrowRight, Play, ChevronRight, Star, Shield, Zap, Twitter, Github, Linkedin, Sparkles, GitMerge, UploadCloud, BarChart2 } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-400 via-white to-indigo-100 opacity-50" />
      <div className="absolute w-full h-full">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
        <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000" />
      </div>

      <div className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-20 lg:py-32">
            {/* Hero Section */}
            <div className="text-center relative">
              <div className="inline-block animate-fade-in-down">
                <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-gradient-to-r from-indigo-600 to-blue-500 text-white shadow-lg">
                  <Star className="h-4 w-4 mr-2" /> New AI-Powered Analytics <span className="mx-2">•</span> Try it now
                </span>
              </div>
              <h1 className="mt-6 text-6xl lg:text-8xl font-black text-gray-900 tracking-tight animate-fade-in-up">
                <span className="block mb-2">Predict Customer</span>
                <span className="relative">
                  <span className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-blue-500 blur opacity-30"></span>
                  <span className="relative bg-gradient-to-r from-indigo-600 to-blue-500 text-transparent bg-clip-text">
                    Churn Rate
                  </span>
                </span>
              </h1>
              <p className="mt-8 max-w-2xl mx-auto text-xl text-gray-600 leading-relaxed animate-fade-in">
                Harness the future of customer retention with our AI-driven platform. 
                Predict, prevent, and perfect your customer experience.
              </p>

              {/* CTA Section */}
              <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-in-up">
                <Link
                  to="/predict"
                  className="group relative inline-flex items-center px-8 py-4 border border-transparent text-lg font-medium rounded-full text-white bg-gradient-to-r from-indigo-600 to-blue-500 hover:from-indigo-500 hover:to-blue-400 transform transition-all duration-300 hover:scale-105 hover:rotate-1 shadow-xl hover:shadow-2xl"
                >
                  <span className="absolute inset-0 bg-white/20 rounded-full blur-sm transform scale-110 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Start Predicting
                  <ArrowRight className="ml-3 h-5 w-5 animate-bounce-x" />
                </Link>
                <button className="group inline-flex items-center px-6 py-4 text-lg font-medium text-gray-700 hover:text-gray-900 transition-colors">
                  <div className="relative">
                    <div className="absolute inset-0 bg-indigo-100 rounded-full blur transform scale-110 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <Play className="h-5 w-5 mr-2 relative" />
                  </div>
                  Watch Demo
                </button>
              </div>

              {/* Animated Stats Section */}
              <div className="mt-20 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    { stat: '90%', label: 'Prediction Accuracy', icon: Zap },
                    { stat: '2.5M+', label: 'Predictions Made', icon: BarChart2 },
                    { stat: '500+', label: 'Enterprise Clients', icon: Shield }
                  ].map(({ stat, label, icon: Icon }) => (
                    <div key={label} className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-r from-indigo-100 to-blue-50 rounded-2xl blur-xl transform group-hover:scale-110 transition-transform duration-500 opacity-0 group-hover:opacity-100" />
                      <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                        <Icon className="h-8 w-8 text-indigo-600 mb-4" />
                        <div className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-blue-500 text-transparent bg-clip-text">
                          {stat}
                        </div>
                        <div className="mt-2 text-gray-600">{label}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Features Grid */}
            <div className="mt-32">
              <div className="text-center mb-20">
                <h2 className="text-4xl font-bold text-gray-900">
                  <span className="relative">
                    <span className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-blue-500 blur opacity-30"></span>
                    <span className="relative">Revolutionary Features</span>
                  </span>
                </h2>
                <p className="mt-4 text-xl text-gray-600">
                  Everything you need to transform your customer retention strategy
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative max-w-4xl mx-auto">
                {[
                  {
                    icon: UploadCloud,
                    title: 'Upload Custom Data',
                    description: 'Bring your own onboarding event data in CSV format. Instantly compute drop-off rates and generate personalized insights without any code.',
                    link: '/upload',
                    highlight: false
                  },
                  {
                    icon: GitMerge,
                    title: 'Funnel Drop-off Analyzer',
                    description: 'Identify exactly where customers abandon onboarding and why — with AI-powered, actionable recommendations to improve conversion rates.',
                    link: '/onboarding-funnel',
                    highlight: true
                  }
                ].map((feature) => (
                  <div key={feature.title} className={`group relative ${feature.highlight ? 'md:-translate-y-2' : ''}`}>
                    <div className={`absolute inset-0 rounded-3xl transform -rotate-1 transition-transform group-hover:rotate-0 duration-300 ${feature.highlight ? 'bg-gradient-to-r from-indigo-100 to-purple-100' : 'bg-gradient-to-r from-indigo-50 to-blue-50'}`} />
                    {feature.highlight && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                        <span className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg uppercase tracking-wide">✨ Hackathon Feature</span>
                      </div>
                    )}
                    <div className={`relative backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 ${feature.highlight ? 'bg-gradient-to-br from-indigo-50/90 to-purple-50/90 border-2 border-indigo-200' : 'bg-white/90'}`}>
                      <div className="absolute -top-6 left-8">
                        <div className={`inline-flex items-center justify-center p-3 rounded-xl shadow-lg group-hover:scale-110 transition-transform duration-300 ${feature.highlight ? 'bg-gradient-to-r from-indigo-600 to-purple-600' : 'bg-gradient-to-r from-indigo-600 to-blue-500'}`}>
                          <feature.icon className="h-6 w-6 text-white" />
                        </div>
                      </div>
                      <div className="pt-8">
                        <h3 className="text-xl font-bold text-gray-900">{feature.title}</h3>
                        <p className="mt-4 text-gray-600 leading-relaxed">
                          {feature.description}
                        </p>
                        <Link
                          to={feature.link}
                          className={`mt-6 inline-flex items-center font-medium ${feature.highlight ? 'text-indigo-700 hover:text-purple-700' : 'text-indigo-600 hover:text-indigo-700'}`}
                        >
                          Try it now
                          <ChevronRight className="ml-1 h-4 w-4 animate-bounce-x" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="relative mt-24 bg-gray-900">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-indigo-900 to-gray-900 opacity-90" />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center">
                  <BarChart2 className="h-8 w-8 text-indigo-400" />
                  <span className="ml-2 text-xl font-bold text-white">ChurnPredict</span>
                </div>
                <p className="mt-4 text-gray-400 max-w-md">
                  Empowering businesses with AI-driven customer retention insights. 
                  Transform your customer experience with predictive analytics.
                </p>
                <div className="mt-6 flex space-x-6">
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    <Twitter className="h-6 w-6" />
                  </a>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    <Github className="h-6 w-6" />
                  </a>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    <Linkedin className="h-6 w-6" />
                  </a>
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Product</h3>
                <ul className="mt-4 space-y-4">
                  {['Features', 'Pricing', 'Case Studies', 'Reviews'].map((item) => (
                    <li key={item}>
                      <a href="#" className="text-gray-400 hover:text-white transition-colors">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Company</h3>
                <ul className="mt-4 space-y-4">
                  {['About', 'Blog', 'Careers', 'Contact'].map((item) => (
                    <li key={item}>
                      <a href="#" className="text-gray-400 hover:text-white transition-colors">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-12 pt-8 border-t border-gray-800">
              <p className="text-base text-gray-400 text-center">
                © 2025 ChurnPredict. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default LandingPage;