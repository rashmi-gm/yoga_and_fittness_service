import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar, Video, TrendingUp, Clock, Users, Award, Search, MessageCircle, ArrowRight } from 'lucide-react';

interface DashboardProps {
  userRole: 'user' | 'trainer' | 'admin';
  onJoinCall: (classId: string) => void;
  onNavigate: (page: string) => void;
}

export function Dashboard({ userRole, onJoinCall, onNavigate }: DashboardProps) {
  const upcomingClasses = [
    {
      id: '1',
      name: 'Morning Vinyasa Flow',
      trainer: 'Sarah Johnson',
      time: 'Today, 8:00 AM',
      duration: '60 min',
      type: 'Yoga',
      participants: 12,
      maxParticipants: 15,
      status: 'upcoming',
      hasLiveCall: true
    },
    {
      id: '2',
      name: 'HIIT Cardio Blast',
      trainer: 'Mike Thompson',
      time: 'Today, 6:00 PM',
      duration: '45 min',
      type: 'Fitness',
      participants: 8,
      maxParticipants: 20,
      status: 'upcoming',
      hasLiveCall: true
    },
    {
      id: '3',
      name: 'Meditation & Mindfulness',
      trainer: 'Emma Wilson',
      time: 'Tomorrow, 7:00 AM',
      duration: '30 min',
      type: 'Meditation',
      participants: 15,
      maxParticipants: 25,
      status: 'booked',
      hasLiveCall: true
    },
  ];

  const stats = [
    { label: 'Classes This Month', value: '12', icon: Calendar, color: 'text-blue-600' },
    { label: 'Live Sessions', value: '8', icon: Video, color: 'text-purple-600' },
    { label: 'Total Hours', value: '18', icon: Clock, color: 'text-green-600' },
    { label: 'Streak Days', value: '7', icon: TrendingUp, color: 'text-orange-600' },
  ];

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-gray-900 mb-2">Welcome Back!</h1>
          <p className="text-gray-600">Ready for your next live session?</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">{stat.label}</p>
                      <p className="text-gray-900 mt-1">{stat.value}</p>
                    </div>
                    <Icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Live Now Section */}
        <Card className="border-purple-200 bg-gradient-to-r from-purple-50 to-blue-50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <span className="flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                  </span>
                  Class Starting Soon
                </CardTitle>
                <CardDescription>Join your booked live session</CardDescription>
              </div>
              <Badge variant="destructive">LIVE</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <h3 className="text-gray-900">Morning Vinyasa Flow</h3>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    12 participants
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    Starts in 5 min
                  </span>
                </div>
              </div>
              <Button 
                onClick={() => onJoinCall('1')}
                className="bg-purple-600 hover:bg-purple-700"
              >
                <Video className="w-4 h-4 mr-2" />
                Join Video Call
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Classes */}
        <Card>
          <CardHeader>
            <CardTitle>Your Upcoming Classes</CardTitle>
            <CardDescription>Manage your booked live sessions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingClasses.map((cls) => (
                <div
                  key={cls.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-purple-300 transition-colors"
                >
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Video className="w-6 h-6 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-gray-900">{cls.name}</h3>
                        <Badge variant="secondary">{cls.type}</Badge>
                        {cls.hasLiveCall && (
                          <Badge className="bg-purple-100 text-purple-700">
                            <Video className="w-3 h-3 mr-1" />
                            Live Video
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-2">with {cls.trainer}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {cls.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {cls.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {cls.participants}/{cls.maxParticipants}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {cls.status === 'upcoming' && (
                      <Button 
                        onClick={() => onJoinCall(cls.id)}
                        className="bg-purple-600 hover:bg-purple-700"
                      >
                        <Video className="w-4 h-4 mr-2" />
                        Join
                      </Button>
                    )}
                    <Button variant="outline">Reschedule</Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card 
            className="hover:shadow-lg transition-all cursor-pointer group border-blue-200 bg-gradient-to-br from-blue-50 to-white"
            onClick={() => onNavigate('browse')}
          >
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Search className="w-6 h-6 text-blue-600" />
                </div>
                <ArrowRight className="w-5 h-5 text-blue-600 group-hover:translate-x-1 transition-transform" />
              </div>
              <h3 className="text-gray-900 mb-2">Browse Classes</h3>
              <p className="text-sm text-gray-600 mb-4">Find and book your next live session</p>
              <div className="flex items-center gap-2 text-sm text-blue-600">
                <span>200+ classes available</span>
              </div>
            </CardContent>
          </Card>
          
          <Card 
            className="hover:shadow-lg transition-all cursor-pointer group border-green-200 bg-gradient-to-br from-green-50 to-white"
            onClick={() => onNavigate('progress')}
          >
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <ArrowRight className="w-5 h-5 text-green-600 group-hover:translate-x-1 transition-transform" />
              </div>
              <h3 className="text-gray-900 mb-2">View Progress</h3>
              <p className="text-sm text-gray-600 mb-4">Track your fitness journey</p>
              <div className="flex items-center gap-2 text-sm text-green-600">
                <span>48 classes completed</span>
              </div>
            </CardContent>
          </Card>
          
          <Card 
            className="hover:shadow-lg transition-all cursor-pointer group border-purple-200 bg-gradient-to-br from-purple-50 to-white"
            onClick={() => onNavigate('community')}
          >
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-6 h-6 text-purple-600" />
                </div>
                <ArrowRight className="w-5 h-5 text-purple-600 group-hover:translate-x-1 transition-transform" />
              </div>
              <h3 className="text-gray-900 mb-2">Community</h3>
              <p className="text-sm text-gray-600 mb-4">Connect with other members</p>
              <div className="flex items-center gap-2 text-sm text-purple-600">
                <span>50k+ active members</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
