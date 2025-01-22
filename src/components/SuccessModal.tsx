import React from 'react';
import { CheckCircle, X } from 'lucide-react';

interface SuccessModalProps {
  message: string;
  onClose: () => void;
}

const SuccessModal: React.FC<SuccessModalProps> = ({ message, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center animate-fade-in">
      <div className="bg-white/90 backdrop-blur rounded-2xl p-8 shadow-2xl max-w-md w-full mx-4 transform transition-all animate-scale-up">
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute -right-2 -top-2 p-1 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
          <div className="flex flex-col items-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-green-100 animate-pulse"></div>
              <CheckCircle className="h-16 w-16 text-green-500 relative animate-success" />
            </div>
            <h3 className="mt-6 text-xl font-semibold text-gray-900">Success!</h3>
            <p className="mt-2 text-center text-gray-600">{message}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SuccessModal;