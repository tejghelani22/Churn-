import React, { useState, useEffect } from 'react';
import { Timer, Award } from 'lucide-react';

interface Question {
  question: string;
  options: string[];
  correctAnswer: string;
}

interface QuizGameProps {
  onClose: () => void;
  userProfile: any;
}

const QuizGame: React.FC<QuizGameProps> = ({ onClose, userProfile }) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameOver, setGameOver] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  useEffect(() => {
    // Generate questions based on user profile
    const generateQuestions = () => {
      const generatedQuestions: Question[] = [];
      
      // Question about favorite genre
      generatedQuestions.push({
        question: `Which of these movies belongs to your favorite genre (${userProfile.genre})?`,
        options: ['Movie 1', 'Movie 2', 'Movie 3', 'Movie 4'],
        correctAnswer: 'Movie 1'
      });

      // Question about favorite movie
      generatedQuestions.push({
        question: `Who directed "${userProfile.favoriteMovies[0]}"?`,
        options: ['Director 1', 'Director 2', 'Director 3', 'Director 4'],
        correctAnswer: 'Director 1'
      });

      // Add more generated questions...
      
      setQuestions(generatedQuestions);
    };

    generateQuestions();
  }, [userProfile]);

  useEffect(() => {
    if (timeLeft > 0 && !gameOver) {
      const timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0) {
      setGameOver(true);
    }
  }, [timeLeft, gameOver]);

  const handleAnswer = (answer: string) => {
    setSelectedAnswer(answer);
    if (answer === questions[currentQuestion].correctAnswer) {
      setScore(prev => prev + 10);
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(prev => prev + 1);
        setSelectedAnswer(null);
      } else {
        setGameOver(true);
      }
    }, 1000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-6">
        {!gameOver ? (
          <>
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center">
                <Timer className="w-5 h-5 text-purple-600 mr-2" />
                <span className="text-lg font-semibold">{timeLeft}s</span>
              </div>
              <div className="flex items-center">
                <Award className="w-5 h-5 text-purple-600 mr-2" />
                <span className="text-lg font-semibold">{score} points</span>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-bold mb-4">
                Question {currentQuestion + 1} of {questions.length}
              </h3>
              <p className="text-lg">{questions[currentQuestion]?.question}</p>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {questions[currentQuestion]?.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  disabled={selectedAnswer !== null}
                  className={`p-4 rounded-lg text-left transition-colors ${
                    selectedAnswer === null
                      ? 'hover:bg-purple-50 bg-gray-50'
                      : selectedAnswer === option
                      ? option === questions[currentQuestion].correctAnswer
                        ? 'bg-green-100 border-green-500'
                        : 'bg-red-100 border-red-500'
                      : option === questions[currentQuestion].correctAnswer
                      ? 'bg-green-100 border-green-500'
                      : 'bg-gray-50'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center">
            <Award className="w-16 h-16 text-purple-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">Quiz Complete!</h2>
            <p className="text-lg mb-6">Your final score: {score} points</p>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizGame;