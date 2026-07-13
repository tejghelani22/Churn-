import { Link } from 'react-router-dom';
import { BarChart2, Home, LogIn, UserPlus, GitMerge, UploadCloud } from 'lucide-react';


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
                to="/upload"
                className="inline-flex items-center px-3 py-1.5 mt-2.5 mb-2.5 text-sm font-semibold rounded-lg text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                <UploadCloud className="h-4 w-4 mr-1.5" />
                Upload Data
              </Link>
              <Link
                to="/onboarding-funnel"
                className="inline-flex items-center px-1 pt-1 text-sm font-medium text-indigo-600 hover:text-indigo-800 border-b-2 border-transparent hover:border-indigo-600 transition-colors"
              >
                <GitMerge className="h-4 w-4 mr-1" />
                Funnel Analyzer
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