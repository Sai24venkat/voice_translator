import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import Footer from './components/Layout/Footer';
import Home from './pages/Home';
import TextTranslation from './pages/TextTranslation';
import AudioTranslation from './pages/AudioTranslation';
import VoiceTranslation from './pages/VoiceTranslation';
import BatchTranslation from './pages/BatchTranslation';
import ConversationModePage from './pages/ConversationMode';
import AutoDetectPage from './pages/AutoDetect';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header onMenuClick={() => setSidebarOpen(true)} />

        <div className="flex flex-1">
          <Sidebar
            isOpen={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
          />

          <main className="flex-1 p-6 lg:p-8 overflow-auto">
            <div className="max-w-7xl mx-auto">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/text" element={<TextTranslation />} />
                <Route path="/audio" element={<AudioTranslation />} />
                <Route path="/voice" element={<VoiceTranslation />} />
                <Route path="/batch" element={<BatchTranslation />} />
                <Route path="/conversation" element={<ConversationModePage />} />
                <Route path="/auto-detect" element={<AutoDetectPage />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </div>
          </main>
        </div>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
