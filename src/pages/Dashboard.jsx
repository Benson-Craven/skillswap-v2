// src/pages/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  User, 
  BookOpen, 
  MessageSquare, 
  TrendingUp, 
  Calendar, 
  MapPin,
  Plus,
  Search,
  Star,
  Clock,
  Users,
  Award,
  Activity,
  Bell,
  Settings,
  Heart,
  ArrowRight,
  Zap,
  Target
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const Dashboard = () => {
  const { session } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [recentActivity, setRecentActivity] = useState([]);
  const [upcomingSwaps, setUpcomingSwaps] = useState([]);
  const [skillsOffered, setSkillsOffered] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock data - replace with real API calls
  useEffect(() => {
    // Simulate loading data
    setTimeout(() => {
      setRecentActivity([
        { id: 1, type: 'swap_request', message: 'Sarah wants to learn Guitar from you', time: '2 hours ago', avatar: '👩‍🦱' },
        { id: 2, type: 'swap_completed', message: 'Completed Python lesson with Mike', time: '1 day ago', avatar: '👨‍💻' },
        { id: 3, type: 'review', message: 'Alex left you a 5-star review', time: '2 days ago', avatar: '👨‍🎓' },
        { id: 4, type: 'new_match', message: '3 new skill matches found nearby', time: '3 days ago', avatar: '🎯' }
      ]);

      setUpcomingSwaps([
        { id: 1, skill: 'JavaScript Basics', partner: 'Emma', time: 'Today 3:00 PM', type: 'teaching', avatar: '👩‍💼' },
        { id: 2, skill: 'Italian Conversation', partner: 'Marco', time: 'Tomorrow 10:00 AM', type: 'learning', avatar: '👨‍🍳' },
        { id: 3, skill: 'Yoga Fundamentals', partner: 'Lisa', time: 'Sat 9:00 AM', type: 'learning', avatar: '🧘‍♀️' }
      ]);

      setSkillsOffered([
        { id: 1, name: 'Web Development', requests: 12, rating: 4.8, category: 'Technology' },
        { id: 2, name: 'Guitar Lessons', requests: 8, rating: 4.9, category: 'Music' },
        { id: 3, name: 'Spanish Tutoring', requests: 15, rating: 4.7, category: 'Languages' }
      ]);

      setLoading(false);
    }, 1000);
  }, []);

  const stats = [
    { label: 'Skills Shared', value: '24', icon: BookOpen, color: 'bg-blue-500', change: '+3 this month' },
    { label: 'Skills Learned', value: '18', icon: TrendingUp, color: 'bg-green-500', change: '+2 this month' },
    { label: 'Community Rating', value: '4.9', icon: Star, color: 'bg-yellow-500', change: 'Top 5%' },
    { label: 'Active Swaps', value: '6', icon: Users, color: 'bg-purple-500', change: '3 this week' }
  ];

  const quickActions = [
    { label: 'Find Skills', icon: Search, color: 'bg-indigo-500', path: '/skills' },
    { label: 'Add Skill', icon: Plus, color: 'bg-green-500', path: '/skills/add' },
    { label: 'Messages', icon: MessageSquare, color: 'bg-blue-500', path: '/messages' },
    { label: 'Profile', icon: User, color: 'bg-purple-500', path: '/profile' }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Welcome back, {session?.user?.user_metadata?.full_name || session?.user?.email?.split('@')[0] || 'Skillswapper'}! 👋
              </h1>
              <p className="text-gray-600 flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Melbourne, Victoria • {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
              </p>
            </div>
            <div className="mt-4 sm:mt-0 flex space-x-3">
              <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                <Bell className="w-4 h-4" />
                <span className="hidden sm:inline">3</span>
              </button>
              <Link 
                to="/settings" 
                className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <Settings className="w-4 h-4" />
                <span className="hidden sm:inline">Settings</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm text-green-600 font-medium">{stat.change}</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</h3>
              <p className="text-gray-600 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                to={action.path}
                className="flex flex-col items-center space-y-3 p-6 bg-white/80 backdrop-blur-sm rounded-2xl border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300 group hover:scale-105"
              >
                <div className={`w-12 h-12 ${action.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <action.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">{action.label}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Recent Activity */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center space-x-2">
                  <Activity className="w-5 h-5 text-indigo-600" />
                  <span>Recent Activity</span>
                </h2>
                <Link to="/activity" className="text-indigo-600 hover:text-indigo-700 text-sm font-medium flex items-center space-x-1">
                  <span>View All</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-4 p-4 bg-gray-50/50 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {activity.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-900 font-medium">{activity.message}</p>
                      <p className="text-gray-500 text-sm flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{activity.time}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills Performance */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                <Target className="w-5 h-5 text-green-600" />
                <span>Your Skills Performance</span>
              </h2>
              <div className="space-y-4">
                {skillsOffered.map((skill) => (
                  <div key={skill.id} className="flex items-center justify-between p-4 bg-gray-50/50 rounded-xl">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{skill.name}</h3>
                      <p className="text-sm text-gray-600">{skill.category}</p>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center space-x-1 text-blue-600">
                        <Users className="w-4 h-4" />
                        <span>{skill.requests} requests</span>
                      </div>
                      <div className="flex items-center space-x-1 text-yellow-600">
                        <Star className="w-4 h-4 fill-current" />
                        <span>{skill.rating}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Upcoming Swaps */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/20 shadow-lg">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                <Calendar className="w-5 h-5 text-purple-600" />
                <span>Upcoming Swaps</span>
              </h2>
              <div className="space-y-4">
                {upcomingSwaps.map((swap) => (
                  <div key={swap.id} className="p-4 bg-gray-50/50 rounded-xl">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                        {swap.avatar}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-sm">{swap.skill}</h3>
                        <p className="text-gray-600 text-xs">with {swap.partner}</p>
                      </div>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                        swap.type === 'teaching' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {swap.type}
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 flex items-center space-x-1">
                      <Clock className="w-3 h-3" />
                      <span>{swap.time}</span>
                    </p>
                  </div>
                ))}
              </div>
              <Link 
                to="/swaps" 
                className="mt-4 block w-full text-center py-2 text-indigo-600 hover:text-indigo-700 font-medium text-sm border-2 border-dashed border-indigo-200 hover:border-indigo-300 rounded-xl transition-colors"
              >
                View All Swaps
              </Link>
            </div>

            {/* Community Impact */}
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white">
              <h2 className="text-xl font-bold mb-4 flex items-center space-x-2">
                <Heart className="w-5 h-5" />
                <span>Community Impact</span>
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-indigo-100">Hours Contributed</span>
                  <span className="text-2xl font-bold">42</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-indigo-100">People Helped</span>
                  <span className="text-2xl font-bold">18</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-indigo-100">Skills Impact</span>
                  <span className="text-2xl font-bold">94%</span>
                </div>
              </div>
              <div className="mt-4 p-3 bg-white/20 rounded-xl">
                <p className="text-sm text-indigo-100">
                  🎉 You're in the top 10% of contributors this month!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;