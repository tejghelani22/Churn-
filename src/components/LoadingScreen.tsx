import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingScreenProps {
  message: string;
  children?: React.ReactNode; 

}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ message }) => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-white/90 backdrop-blur rounded-2xl p-8 shadow-2xl max-w-md w-full mx-4 transform transition-all">
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-indigo-100 animate-ping"></div>
            <Loader2 className="h-12 w-12 text-indigo-600 animate-spin relative" />
          </div>
          <p className="mt-4 text-lg font-medium text-gray-900">{message}</p>
          <div className="w-full bg-gray-200 h-1.5 rounded-full mt-6 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full animate-progress"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoadingScreen;