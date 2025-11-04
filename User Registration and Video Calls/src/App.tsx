import { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { ClassSchedule } from './components/ClassSchedule';
import { UserProfile } from './components/UserProfile';
import { VideoCall } from './components/VideoCall';
import { TrainerDashboard } from './components/TrainerDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { Blog } from './components/Blog';
import { Payments } from './components/Payments';
import { ContactForm } from './components/ContactForm';
import { AuthPage } from './components/AuthPage';
import { BrowseClasses } from './components/BrowseClasses';
import { ProgressTracking } from './components/ProgressTracking';
import { Community } from './components/Community';
import { 
  Home, 
  Calendar, 
  User, 
  Video, 
  Users, 
  BarChart3, 
  BookOpen, 
  CreditCard, 
  Mail,
  LogOut,
  TrendingUp,
  Search,
  MessageCircle
} from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<'user' | 'trainer' | 'admin'>('user');
  const [activeVideoCall, setActiveVideoCall] = useState<string | null>(null);

  const handleLogin = (role: 'user' | 'trainer' | 'admin') => {
    setIsAuthenticated(true);
    setUserRole(role);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage('landing');
    setActiveVideoCall(null);
  };

  const handleJoinVideoCall = (classId: string) => {
    setActiveVideoCall(classId);
    setCurrentPage('video');
  };

  const handleGetStarted = () => {
    setCurrentPage('auth');
  };

  if (currentPage === 'landing') {
    return <LandingPage onGetStarted={handleGetStarted} />;
  }

  if (currentPage === 'auth') {
    return <AuthPage onLogin={handleLogin} onBackToHome={() => setCurrentPage('landing')} />;
  }

  if (!isAuthenticated) {
    return <AuthPage onLogin={handleLogin} onBackToHome={() => setCurrentPage('landing')} />;
  }

  if (activeVideoCall && currentPage === 'video') {
    return (
      <VideoCall 
        classId={activeVideoCall} 
        userRole={userRole}
        onLeave={() => {
          setActiveVideoCall(null);
          setCurrentPage('schedule');
        }}
      />
    );
  }

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, roles: ['user', 'trainer', 'admin'] },
    { id: 'browse', label: 'Browse Classes', icon: Search, roles: ['user', 'trainer', 'admin'] },
    { id: 'schedule', label: 'My Schedule', icon: Calendar, roles: ['user', 'trainer', 'admin'] },
    { id: 'progress', label: 'Progress', icon: TrendingUp, roles: ['user', 'trainer'] },
    { id: 'community', label: 'Community', icon: MessageCircle, roles: ['user', 'trainer', 'admin'] },
    { id: 'profile', label: 'Profile', icon: User, roles: ['user', 'trainer', 'admin'] },
    { id: 'trainer', label: 'Trainer Portal', icon: Users, roles: ['trainer', 'admin'] },
    { id: 'admin', label: 'Admin Panel', icon: BarChart3, roles: ['admin'] },
    { id: 'blog', label: 'Blog', icon: BookOpen, roles: ['user', 'trainer', 'admin'] },
    { id: 'payments', label: 'Payments', icon: CreditCard, roles: ['user', 'trainer', 'admin'] },
    { id: 'contact', label: 'Contact Us', icon: Mail, roles: ['user', 'trainer', 'admin'] },
  ];

  const visibleNavItems = navigationItems.filter(item => 
    item.roles.includes(userRole)
  );

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return userRole === 'admin' ? 
          <AdminDashboard /> : 
          <Dashboard userRole={userRole} onJoinCall={handleJoinVideoCall} onNavigate={setCurrentPage} />;
      case 'browse':
        return <BrowseClasses userRole={userRole} onJoinCall={handleJoinVideoCall} />;
      case 'schedule':
        return <ClassSchedule userRole={userRole} onJoinCall={handleJoinVideoCall} />;
      case 'progress':
        return <ProgressTracking />;
      case 'community':
        return <Community userRole={userRole} />;
      case 'profile':
        return <UserProfile userRole={userRole} />;
      case 'trainer':
        return <TrainerDashboard onJoinCall={handleJoinVideoCall} />;
      case 'admin':
        return <AdminDashboard />;
      case 'blog':
        return <Blog userRole={userRole} />;
      case 'payments':
        return <Payments userRole={userRole} />;
      case 'contact':
        return <ContactForm />;
      default:
        return <Dashboard userRole={userRole} onJoinCall={handleJoinVideoCall} onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Video className="w-8 h-8 text-purple-600" />
            <div>
              <h1 className="text-purple-600">YogaFlow Live</h1>
              <p className="text-xs text-gray-500">Live Virtual Classes</p>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 p-4 overflow-y-auto">
          <ul className="space-y-2">
            {visibleNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => setCurrentPage(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      currentPage === item.id
                        ? 'bg-purple-50 text-purple-600'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {renderPage()}
      </main>
    </div>
  );
}
