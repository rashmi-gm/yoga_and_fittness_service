import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Calendar, Video, Clock, Users, Filter, Search } from 'lucide-react';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface ClassScheduleProps {
  userRole: 'user' | 'trainer' | 'admin';
  onJoinCall: (classId: string) => void;
}

export function ClassSchedule({ userRole, onJoinCall }: ClassScheduleProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const classes = [
    {
      id: '1',
      name: 'Morning Vinyasa Flow',
      trainer: 'Sarah Johnson',
      category: 'Yoga',
      level: 'Intermediate',
      date: '2025-11-05',
      time: '08:00 AM',
      duration: 60,
      price: 15,
      participants: 12,
      maxParticipants: 15,
      description: 'Start your day with energizing flow sequences',
      image: 'yoga-morning',
      hasLiveCall: true,
      isBooked: true
    },
    {
      id: '2',
      name: 'HIIT Cardio Blast',
      trainer: 'Mike Thompson',
      category: 'Fitness',
      level: 'Advanced',
      date: '2025-11-05',
      time: '06:00 PM',
      duration: 45,
      price: 12,
      participants: 8,
      maxParticipants: 20,
      description: 'High-intensity interval training for maximum calorie burn',
      image: 'fitness-hiit',
      hasLiveCall: true,
      isBooked: true
    },
    {
      id: '3',
      name: 'Meditation & Mindfulness',
      trainer: 'Emma Wilson',
      category: 'Meditation',
      level: 'Beginner',
      date: '2025-11-06',
      time: '07:00 AM',
      duration: 30,
      price: 10,
      participants: 15,
      maxParticipants: 25,
      description: 'Find inner peace and mental clarity',
      image: 'meditation',
      hasLiveCall: true,
      isBooked: false
    },
    {
      id: '4',
      name: 'Power Yoga',
      trainer: 'David Lee',
      category: 'Yoga',
      level: 'Advanced',
      date: '2025-11-06',
      time: '09:00 AM',
      duration: 75,
      price: 18,
      participants: 10,
      maxParticipants: 12,
      description: 'Strength-building yoga practice',
      image: 'yoga-power',
      hasLiveCall: true,
      isBooked: false
    },
    {
      id: '5',
      name: 'Gentle Stretching',
      trainer: 'Lisa Anderson',
      category: 'Yoga',
      level: 'Beginner',
      date: '2025-11-06',
      time: '05:00 PM',
      duration: 45,
      price: 12,
      participants: 18,
      maxParticipants: 20,
      description: 'Perfect for flexibility and recovery',
      image: 'yoga-stretch',
      hasLiveCall: true,
      isBooked: false
    },
    {
      id: '6',
      name: 'Core Strength Training',
      trainer: 'Mike Thompson',
      category: 'Fitness',
      level: 'Intermediate',
      date: '2025-11-07',
      time: '07:00 AM',
      duration: 50,
      price: 14,
      participants: 6,
      maxParticipants: 15,
      description: 'Build a strong core foundation',
      image: 'fitness-core',
      hasLiveCall: true,
      isBooked: false
    },
  ];

  const filteredClasses = classes.filter((cls) => {
    const matchesCategory = selectedCategory === 'all' || cls.category === selectedCategory;
    const matchesSearch = cls.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         cls.trainer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const bookedClasses = classes.filter(c => c.isBooked);
  const upcomingClasses = filteredClasses.filter(c => !c.isBooked);

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-gray-900 mb-2">Class Schedule</h1>
          <p className="text-gray-600">Browse and book live yoga & fitness sessions</p>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  placeholder="Search classes or trainers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Yoga">Yoga</SelectItem>
                  <SelectItem value="Fitness">Fitness</SelectItem>
                  <SelectItem value="Meditation">Meditation</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all">
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">All Classes ({filteredClasses.length})</TabsTrigger>
            <TabsTrigger value="booked">My Bookings ({bookedClasses.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingClasses.map((cls) => (
                <Card key={cls.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Badge variant="secondary">{cls.category}</Badge>
                      <Badge className="bg-purple-100 text-purple-700">
                        <Video className="w-3 h-3 mr-1" />
                        Live
                      </Badge>
                    </div>
                    <CardTitle>{cls.name}</CardTitle>
                    <CardDescription>with {cls.trainer}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-gray-600">{cls.description}</p>
                    
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(cls.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{cls.time} • {cls.duration} min</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        <span>{cls.participants}/{cls.maxParticipants} participants</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t">
                      <div>
                        <span className="text-gray-900">${cls.price}</span>
                        <span className="text-sm text-gray-500"> / session</span>
                      </div>
                      <Button className="bg-purple-600 hover:bg-purple-700">
                        Book Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="booked" className="space-y-4">
            {bookedClasses.map((cls) => (
              <Card key={cls.id}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Video className="w-8 h-8 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-gray-900">{cls.name}</h3>
                          <Badge variant="secondary">{cls.category}</Badge>
                          <Badge className="bg-green-100 text-green-700">Booked</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">with {cls.trainer}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {new Date(cls.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {cls.time}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {cls.participants} participants
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        onClick={() => onJoinCall(cls.id)}
                        className="bg-purple-600 hover:bg-purple-700"
                      >
                        <Video className="w-4 h-4 mr-2" />
                        Join Call
                      </Button>
                      <Button variant="outline">Reschedule</Button>
                      <Button variant="outline">Cancel</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
