// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import ChatbotLanding from './components/ChatbotLanding';
// import ChatInterface from './components/ChatInterface';
// import Navbar from './components/Navbar';
// import LandingPage from './pages/LandingPage';
// import PredictionForm from './pages/PredictionForm';
// import Dashboard from './pages/Dashboard';
// import LoginPage from './pages/Login';
// import SignUpPage from './pages/SignUp';

// function App() {
//   return (
//     <Router>
//       <div className="min-h-screen bg-gray-50">
//         <Navbar />
//       <Routes>
//         <Route path="/chatbot" element={<ChatbotLanding />} />
//         <Route path="/chat" element={<ChatInterface />} />
//           <Route path="/" element={<LandingPage />} />
//           <Route path="/predict" element={<PredictionForm />} />
//           <Route path="/dashboard" element={<Dashboard />} />
//           <Route path="/login" element={<LoginPage />} />
//           <Route path="/signup" element={<SignUpPage />} />
//         </Routes>
//       </div>
//     </Router>
//   );
// }

// export default App;

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import PredictionForm from './pages/PredictionForm';
import Dashboard from './pages/Dashboard';
import AnalysisDashboard from './pages/AnalysisDashboard';
import LoginPage from './pages/Login';
import SignUpPage from './pages/SignUp';
import ChatbotLanding from './components/ChatbotLanding';
import UserProfileForm from './components/UserProfileForm';
import ChatInterface from './components/ChatInterface';
import RecommendationSystem from './pages/RecommendationSystem';


function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/predict" element={<PredictionForm />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/analysis-dashboard" element={<AnalysisDashboard />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/chatbot" element={<ChatbotLanding />} />
          <Route path="/profile" element={<UserProfileForm />} />
          <Route path="/chat" element={<ChatInterface />} />
          <Route path="/recommendations" element={<RecommendationSystem />} />

        </Routes>
      </div>
    </Router>
  );
}

export default App;
