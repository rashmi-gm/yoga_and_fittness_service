import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar, Video, Clock, Users, Search, Filter, Star, Heart, Play, TrendingUp } from 'lucide-react';

interface BrowseClassesProps {
  userRole: 'user' | 'trainer' | 'admin';
  onJoinCall: (classId: string) => void;
}

export function BrowseClasses({ userRole, onJoinCall }: BrowseClassesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [sortBy, setSortBy] = useState('popular');

  const allClasses = [
    {
      id: '1',
      name: 'Morning Vinyasa Flow',
      trainer: 'Sarah Johnson',
      trainerImage: 'SJ',
      category: 'Yoga',
      level: 'Intermediate',
      date: '2025-11-05',
      time: '08:00 AM',
      duration: 60,
      price: 15,
      participants: 12,
      maxParticipants: 15,
      description: 'Start your day with energizing flow sequences that build strength and flexibility',
      rating: 4.9,
      reviews: 234,
      isLive: false,
      isFeatured: true,
      tags: ['Core Strength', 'Flexibility', 'Mindfulness'],
    },
    {
      id: '2',
      name: 'HIIT Cardio Blast',
      trainer: 'Mike Thompson',
      trainerImage: 'MT',
      category: 'Fitness',
      level: 'Advanced',
      date: '2025-11-05',
      time: '06:00 PM',
      duration: 45,
      price: 12,
      participants: 18,
      maxParticipants: 20,
      description: 'High-intensity interval training for maximum calorie burn and cardiovascular fitness',
      rating: 4.8,
      reviews: 189,
      isLive: true,
      isFeatured: false,
      tags: ['Fat Burn', 'Endurance', 'Energy'],
    },
    {
      id: '3',
      name: 'Peaceful Meditation',
      trainer: 'Emma Wilson',
      trainerImage: 'EW',
      category: 'Meditation',
      level: 'Beginner',
      date: '2025-11-06',
      time: '07:00 AM',
      duration: 30,
      price: 10,
      participants: 20,
      maxParticipants: 25,
      description: 'Find inner peace and mental clarity through guided meditation practices',
      rating: 5.0,
      reviews: 312,
      isLive: false,
      isFeatured: true,
      tags: ['Relaxation', 'Stress Relief', 'Focus'],
    },
    {
      id: '4',
      name: 'Power Yoga Advanced',
      trainer: 'David Lee',
      trainerImage: 'DL',
      category: 'Yoga',
      level: 'Advanced',
      date: '2025-11-06',
      time: '09:00 AM',
      duration: 75,
      price: 18,
      participants: 10,
      maxParticipants: 12,
      description: 'Challenging power yoga practice to build strength and stamina',
      rating: 4.9,
      reviews: 156,
      isLive: false,
      isFeatured: false,
      tags: ['Strength', 'Balance', 'Advanced'],
    },
    {
      id: '5',
      name: 'Pilates Core Fusion',
      trainer: 'Lisa Anderson',
      trainerImage: 'LA',
      category: 'Fitness',
      level: 'Intermediate',
      date: '2025-11-06',
      time: '11:00 AM',
      duration: 50,
      price: 14,
      participants: 15,
      maxParticipants: 18,
      description: 'Strengthen your core with this dynamic Pilates-inspired workout',
      rating: 4.7,
      reviews: 203,
      isLive: false,
      isFeatured: false,
      tags: ['Core', 'Toning', 'Posture'],
    },
    {
      id: '6',
      name: 'Gentle Stretch & Recover',
      trainer: 'Sarah Johnson',
      trainerImage: 'SJ',
      category: 'Yoga',
      level: 'Beginner',
      date: '2025-11-06',
      time: '05:00 PM',
      duration: 45,
      price: 12,
      participants: 22,
      maxParticipants: 25,
      description: 'Perfect for recovery days, focusing on deep stretches and relaxation',
      rating: 4.8,
      reviews: 267,
      isLive: false,
      isFeatured: true,
      tags: ['Recovery', 'Flexibility', 'Gentle'],
    },
  ];

  const popularTrainers = [
    { name: 'Sarah Johnson', specialty: 'Yoga', rating: 4.9, classes: 156, image: 'SJ' },
    { name: 'Mike Thompson', specialty: 'HIIT', rating: 4.8, classes: 124, image: 'MT' },
    { name: 'Emma Wilson', specialty: 'Meditation', rating: 5.0, classes: 98, image: 'EW' },
    { name: 'David Lee', specialty: 'Power Yoga', rating: 4.9, classes: 87, image: 'DL' },
  ];

  const categories = ['all', 'Yoga', 'Fitness', 'Meditation', 'Pilates'];

  const filteredClasses = allClasses.filter((cls) => {
    const matchesCategory = selectedCategory === 'all' || cls.category === selectedCategory;
    const matchesLevel = selectedLevel === 'all' || cls.level === selectedLevel;
    const matchesSearch = cls.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         cls.trainer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         cls.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesLevel && matchesSearch;
  });

  const sortedClasses = [...filteredClasses].sort((a, b) => {
    switch (sortBy) {
      case 'popular':
        return b.rating - a.rating;
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'newest':
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      default:
        return 0;
    }
  });

  const featuredClasses = allClasses.filter(c => c.isFeatured).slice(0, 3);
  const liveClasses = allClasses.filter(c => c.isLive);

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-gray-900 mb-2">Browse Classes</h1>
          <p className="text-gray-600">Discover and book live classes from expert trainers</p>
        </div>

        {/* Live Classes Banner */}
        {liveClasses.length > 0 && (
          <Card className="bg-gradient-to-r from-red-50 to-orange-50 border-red-200">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                    </span>
                    <span className="text-red-700">LIVE NOW</span>
                  </div>
                  <div>
                    <h3 className="text-gray-900">{liveClasses[0].name}</h3>
                    <p className="text-sm text-gray-600">with {liveClasses[0].trainer}</p>
                  </div>
                </div>
                <Button onClick={() => onJoinCall(liveClasses[0].id)} className="bg-red-600 hover:bg-red-700">
                  <Play className="w-4 h-4 mr-2" />
                  Join Now
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Search and Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    placeholder="Search classes, trainers, or keywords..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popular">Most Popular</SelectItem>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex flex-wrap gap-2">
                <span className="text-sm text-gray-600 flex items-center">
                  <Filter className="w-4 h-4 mr-2" />
                  Filters:
                </span>
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className={selectedCategory === category ? 'bg-purple-600 hover:bg-purple-700' : ''}
                  >
                    {category === 'all' ? 'All Categories' : category}
                  </Button>
                ))}
                <Select value={selectedLevel} onValueChange={setSelectedLevel}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="All Levels" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="Beginner">Beginner</SelectItem>
                    <SelectItem value="Intermediate">Intermediate</SelectItem>
                    <SelectItem value="Advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Featured Classes */}
        {searchQuery === '' && selectedCategory === 'all' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-gray-900">Featured Classes</h2>
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {featuredClasses.map((cls) => (
                <Card key={cls.id} className="border-purple-200 bg-gradient-to-br from-purple-50 to-white hover:shadow-xl transition-shadow">
                  <div className="relative h-48 bg-gradient-to-br from-purple-400 to-blue-400 flex items-center justify-center">
                    <Video className="w-16 h-16 text-white/80" />
                    <Badge className="absolute top-4 right-4 bg-yellow-500">Featured</Badge>
                  </div>
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <CardTitle className="text-lg">{cls.name}</CardTitle>
                        <CardDescription>with {cls.trainer}</CardDescription>
                      </div>
                      <button className="text-gray-400 hover:text-red-500">
                        <Heart className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm">{cls.rating}</span>
                      </div>
                      <span className="text-sm text-gray-500">({cls.reviews} reviews)</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {cls.tags.slice(0, 2).map((tag, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">{tag}</Badge>
                      ))}
                    </div>
                    <Button onClick={() => onJoinCall(cls.id)} className="w-full bg-purple-600 hover:bg-purple-700">
                      Book Class - ${cls.price}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* All Classes */}
        <div>
          <h2 className="text-gray-900 mb-6">
            All Classes 
            <span className="text-gray-500 ml-2">({sortedClasses.length} classes found)</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedClasses.map((cls) => (
              <Card key={cls.id} className="hover:shadow-lg transition-shadow">
                <div className="relative h-48 bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center">
                  <Video className="w-16 h-16 text-purple-600" />
                  {cls.isLive && (
                    <Badge className="absolute top-4 left-4 bg-red-600">
                      <span className="flex h-2 w-2 mr-1">
                        <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-white opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                      </span>
                      LIVE
                    </Badge>
                  )}
                  <Badge className="absolute top-4 right-4" variant="secondary">{cls.category}</Badge>
                  <button className="absolute bottom-4 right-4 text-white hover:text-red-500">
                    <Heart className="w-5 h-5" />
                  </button>
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline">{cls.level}</Badge>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{cls.rating}</span>
                    </div>
                  </div>
                  <CardTitle className="text-lg">{cls.name}</CardTitle>
                  <CardDescription>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center text-white text-xs">
                        {cls.trainerImage}
                      </div>
                      <span>{cls.trainer}</span>
                    </div>
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600 line-clamp-2">{cls.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {cls.tags.map((tag, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">{tag}</Badge>
                    ))}
                  </div>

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
                      <span className="text-2xl text-gray-900">${cls.price}</span>
                    </div>
                    <Button className="bg-purple-600 hover:bg-purple-700">
                      Book Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Popular Trainers */}
        <Card>
          <CardHeader>
            <CardTitle>Popular Trainers</CardTitle>
            <CardDescription>Learn from the best in the industry</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-6">
              {popularTrainers.map((trainer, index) => (
                <div key={index} className="text-center">
                  <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-3">
                    {trainer.image}
                  </div>
                  <h4 className="text-gray-900 mb-1">{trainer.name}</h4>
                  <p className="text-sm text-gray-600 mb-2">{trainer.specialty}</p>
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm">{trainer.rating}</span>
                  </div>
                  <p className="text-xs text-gray-500">{trainer.classes} classes</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
