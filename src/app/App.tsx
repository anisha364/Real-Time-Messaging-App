import { useState, useEffect } from 'react';
import { MessageSquare, History, Settings, Moon, Sun } from 'lucide-react';
import { Toaster } from 'sonner';
import { MessageForm } from './components/MessageForm';
import { MessageHistory } from './components/MessageHistory';
import { APISetup } from './components/APISetup';

interface Message {
  id: string;
  recipientName: string;
  phoneNumber: string;
  email: string;
  subject: string;
  message: string;
  platform: string;
  status: string;
  timestamp: string;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'send' | 'history' | 'setup'>('send');
  const [messages, setMessages] = useState<Message[]>([]);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Load messages from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('messages');
    if (saved) {
      setMessages(JSON.parse(saved));
    }
  }, []);

  // Save messages to localStorage
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('messages', JSON.stringify(messages));
    }
  }, [messages]);

  const handleMessageSent = (message: Message) => {
    setMessages(prev => [message, ...prev]);

    // Simulate status updates
    setTimeout(() => {
      setMessages(prev => prev.map(m =>
        m.id === message.id ? { ...m, status: 'sent' } : m
      ));
    }, 2000);

    setTimeout(() => {
      setMessages(prev => prev.map(m =>
        m.id === message.id ? { ...m, status: 'delivered' } : m
      ));
    }, 4000);
  };

  const tabs = [
    { id: 'send' as const, label: 'Send Message', icon: MessageSquare },
    { id: 'history' as const, label: 'History', icon: History },
    { id: 'setup' as const, label: 'API Setup', icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <Toaster
        position="top-right"
        theme={darkMode ? 'dark' : 'light'}
        richColors
      />

      {/* Header */}
      <div className="border-b border-border bg-card/30 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/50 rounded-xl flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl">Message Hub</h1>
                <p className="text-xs text-muted-foreground">Multi-Platform Messaging System</p>
              </div>
            </div>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 hover:bg-muted rounded-xl transition-all"
              aria-label="Toggle theme"
            >
              {darkMode ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 -mb-px">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 flex items-center gap-2 border-b-2 transition-all ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                  {tab.id === 'history' && messages.length > 0 && (
                    <span className="px-2 py-0.5 bg-primary/20 text-primary rounded-full text-xs">
                      {messages.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'send' && (
          <div className="max-w-3xl mx-auto">
            <MessageForm onMessageSent={handleMessageSent} />

            {/* Info Banner */}
            <div className="mt-6 bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4">
              <p className="text-sm text-yellow-400">
                <strong>🔑 API Setup Required:</strong> To send real messages, configure your API keys in the "API Setup" tab.
                Currently running in demo mode with simulated delivery.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <MessageHistory messages={messages} />
        )}

        {activeTab === 'setup' && (
          <div className="max-w-5xl mx-auto">
            <APISetup />
          </div>
        )}
      </div>

      {/* Stats Footer */}
      <div className="fixed bottom-4 right-4 bg-card/80 backdrop-blur-xl rounded-xl border border-border p-4 shadow-xl">
        <div className="flex items-center gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Total Messages</p>
            <p className="text-xl">{messages.length}</p>
          </div>
          <div className="w-px h-8 bg-border" />
          <div>
            <p className="text-muted-foreground">Delivered</p>
            <p className="text-xl text-green-500">
              {messages.filter(m => m.status === 'delivered').length}
            </p>
          </div>
          <div className="w-px h-8 bg-border" />
          <div>
            <p className="text-muted-foreground">Pending</p>
            <p className="text-xl text-yellow-500">
              {messages.filter(m => m.status === 'pending' || m.status === 'sent').length}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
