import React, { useState, useRef, useEffect } from 'react';
import { Send, ArrowLeft, Paperclip, Smile, Gamepad } from 'lucide-react';
import { Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import data from '@emoji-mart/data';
import Picker from '@emoji-mart/react';
import QuizGame from './QuizGame';

interface Message {
  content: string;
  isUser: boolean;
}

const GEMINI_API_KEY = "AIzaSyCsrgwz3Qg8epTQV665gOx1ePG-GlV1lxk";

const PROMPT_TEMPLATE = `You are a movie and TV show recommendation expert. Format ALL responses exactly like this:

For recommendations, ALWAYS use this format:

Here are the recommendations based on your request:

• **1.Title (Year)**

  - Brief description (1 line only)

  
  - Available on: [Platform]

  - Ratings : [Rating]

• **2.Title (Year)**

  - Brief description (1 line only)

  
  - Available on: [Platform]

  - Rating: [Rating]

Rules:
1. Greet the user with a friendly message,or ask a question to engage them.
2. Provide a clear and concise answer to the user's question.
3. ALWAYS use bullet points (•)
4. ALWAYS wrap titles in **bold** using asterisks
5. ALWAYS include year in parentheses
6. ALWAYS use clean line breaks between recommendations
7. Maximum 5 recommendations
8. Keep descriptions short and focused
9. Include available platforms for each recommendation
10. The platform name should be on the next line after the description   
11. Use numbers for listing out title options
12. Be friendly and engaging in your responses
13. Be precise and first go through the users need or question and just respond the needed part`;

const ChatInterface = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      content: "Hi! I'm your AI assistant. How can I help you find movies and TV shows today?",
      isUser: false,
    },
  ]);
  const [showQuiz, setShowQuiz] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
   
  useEffect(() => {
    const profile = localStorage.getItem('userProfile');
    if (profile) {
      setUserProfile(JSON.parse(profile));
    }
  }, []);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getGeminiResponse = async (userMessage: string) => {
    const url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';
    
    const requestBody = {
      contents: [{
        parts: [{
          text: `${PROMPT_TEMPLATE}\n\nUser Query: ${userMessage}`
        }]
      }],
      generationConfig: {
        temperature: 0.7,
        topP: 0.8,
        maxOutputTokens: 800,
      }
    };

    try {
      setIsTyping(true);
      const response = await fetch(`${url}?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody)
      });

      const data = await response.json();
      return data.candidates[0].content.parts[0].text;
    } catch (error) {
      console.error('Error calling Gemini API:', error);
      throw error;
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { content: userMessage, isUser: true }]);
    setIsLoading(true);

    try {
      const response = await getGeminiResponse(userMessage);
      setMessages((prev) => [
        ...prev,
        { content: response, isUser: false },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          content: 'Sorry, I encountered an error. Please try again.',
          isUser: false,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAttachment = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const file = e.target.files[0];
      setMessages((prev) => [...prev, { content: `📎 ${file.name}`, isUser: true }]);
    }
  };

  const handleEmojiSelect = (emoji: any) => {
    setInput(input + emoji.native);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <Link to="/" className="inline-flex items-center text-gray-600 hover:text-gray-900">
              <ArrowLeft className="h-5 w-5 mr-2" /> Back
            </Link>
            <h1 className="text-xl font-semibold text-gray-900 ml-4">Movie & TV Show Recommendations</h1>
          </div>
          
          <button
            onClick={() => setShowQuiz(true)}
            className="inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            <Gamepad className="h-5 w-5 mr-2" />
            Play Quiz
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-3xl mx-auto space-y-4">
          {messages.map((message, index) => (
            <div key={index} className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-sm md:max-w-lg px-4 py-3 rounded-lg ${message.isUser ? 'bg-purple-600 text-white' : 'bg-white shadow-sm text-gray-900'}`}>
                <ReactMarkdown className="prose prose-sm max-w-none">{message.content}</ReactMarkdown>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white shadow-sm px-4 py-3 rounded-lg">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="bg-white border-t">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <form onSubmit={handleSubmit} className="flex space-x-2">
            <button 
              type="button" 
              onClick={() => setShowEmojiPicker(!showEmojiPicker)} 
              className="text-gray-500 hover:text-gray-700"
            >
              <Smile className="h-5 w-5" />
            </button>
            {showEmojiPicker && (
              <div className="absolute bottom-20">
                <Picker data={data} onEmojiSelect={handleEmojiSelect} />
              </div>
            )}
            <label className="cursor-pointer text-gray-500 hover:text-gray-700">
              <Paperclip className="h-5 w-5" />
              <input type="file" className="hidden" onChange={handleAttachment} />
            </label>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask for movie or TV show recommendations..."
              className="flex-1 rounded-lg border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500"
              disabled={isLoading}
            />
            <button 
              type="submit" 
              disabled={isLoading || !input.trim()} 
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="h-5 w-5" />
            </button>
          </form>
        </div>
      </div>

      {showQuiz && userProfile && (
        <QuizGame onClose={() => setShowQuiz(false)} userProfile={userProfile} />
      )}
    </div>
  );
};

export default ChatInterface;
