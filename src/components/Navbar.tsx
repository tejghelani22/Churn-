import { Link } from 'react-router-dom';
import { BarChart2, Home, Target, LogIn, UserPlus, MessageSquare } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link to="/" className="flex items-center">
              <BarChart2 className="h-8 w-8 text-indigo-600" />
              <span className="ml-2 text-xl font-bold text-gray-800">ChurnPredict</span>
            </Link>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <Link
                to="/"
                className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900"
              >
                <Home className="h-4 w-4 mr-1" />
                Home
              </Link>
              <Link
                to="/predict"
                className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900"
              >
                <Target className="h-4 w-4 mr-1" />
                Predict
              </Link>
              <Link
                to="/chatbot"
                className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900"
              >
                <MessageSquare className="h-4 w-4 mr-1" />
                AI Chat
              </Link>
              <Link
                to="/recommendations"
                className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900"
              >
                <MessageSquare className="h-4 w-4 mr-1" />
                Recommendations
              </Link>
            </div>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center sm:space-x-4">
            <Link
              to="/login"
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-gray-500 hover:text-gray-700"
            >
              <LogIn className="h-4 w-4 mr-1" />
              Login
            </Link>
            <Link
              to="/signup"
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
            >
              <UserPlus className="h-4 w-4 mr-1" />
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;