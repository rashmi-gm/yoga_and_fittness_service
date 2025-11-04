import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback } from './ui/avatar';
import { 
  MessageCircle, 
  Heart, 
  Share2, 
  Users, 
  TrendingUp, 
  Send,
  Image as ImageIcon,
  Video,
  Calendar,
  MapPin,
  Award,
  UserPlus,
  MessageSquare,
  ThumbsUp,
  Star
} from 'lucide-react';

interface CommunityProps {
  userRole: 'user' | 'trainer' | 'admin';
}

export function Community({ userRole }: CommunityProps) {
  const [newPost, setNewPost] = useState('');

  const communityStats = [
    { label: 'Community Members', value: '50,234', icon: Users, color: 'text-blue-600' },
    { label: 'Active Today', value: '2,847', icon: TrendingUp, color: 'text-green-600' },
    { label: 'Posts This Week', value: '1,234', icon: MessageSquare, color: 'text-purple-600' },
    { label: 'Events Upcoming', value: '12', icon: Calendar, color: 'text-orange-600' },
  ];

  const posts = [
    {
      id: 1,
      author: 'Sarah Johnson',
      role: 'Trainer',
      avatar: 'SJ',
      time: '2 hours ago',
      content: 'Just finished an amazing morning vinyasa session! Remember, consistency is key. Even 15 minutes a day can make a huge difference in your practice. 🧘‍♀️',
      image: null,
      likes: 142,
      comments: 28,
      isLiked: false,
      tags: ['Yoga', 'Motivation']
    },
    {
      id: 2,
      author: 'Mike Thompson',
      role: 'User',
      avatar: 'MT',
      time: '5 hours ago',
      content: 'Finally hit my 30-day streak! 🎉 This community has been so motivating. Thank you all for the support!',
      image: null,
      likes: 234,
      comments: 45,
      isLiked: true,
      tags: ['Achievement', 'Milestone']
    },
    {
      id: 3,
      author: 'Emma Wilson',
      role: 'Trainer',
      avatar: 'EW',
      time: '8 hours ago',
      content: 'Meditation tip: Start with just 5 minutes. Find a quiet space, focus on your breath, and let thoughts pass without judgment. Your mind is like the sky, and thoughts are like clouds. ☁️',
      image: null,
      likes: 189,
      comments: 32,
      isLiked: false,
      tags: ['Meditation', 'Tips']
    },
    {
      id: 4,
      author: 'Lisa Anderson',
      role: 'User',
      avatar: 'LA',
      time: '1 day ago',
      content: 'Does anyone have recommendations for morning stretches? I want to start my day more energized!',
      image: null,
      likes: 67,
      comments: 52,
      isLiked: false,
      tags: ['Question', 'Stretching']
    },
  ];

  const discussions = [
    {
      id: 1,
      title: 'Best time for morning yoga?',
      author: 'Emma W.',
      replies: 24,
      views: 342,
      lastActivity: '1 hour ago',
      category: 'Yoga'
    },
    {
      id: 2,
      title: 'Tips for improving balance in tree pose',
      author: 'John D.',
      replies: 18,
      views: 256,
      lastActivity: '3 hours ago',
      category: 'Yoga'
    },
    {
      id: 3,
      title: 'Meal prep ideas for fitness enthusiasts',
      author: 'Sarah M.',
      replies: 35,
      views: 489,
      lastActivity: '5 hours ago',
      category: 'Nutrition'
    },
    {
      id: 4,
      title: 'How to stay motivated during winter?',
      author: 'Mike T.',
      replies: 42,
      views: 567,
      lastActivity: '1 day ago',
      category: 'Motivation'
    },
  ];

  const upcomingEvents = [
    {
      id: 1,
      name: '30-Day Yoga Challenge',
      date: 'Nov 15, 2025',
      time: '8:00 AM',
      participants: 234,
      type: 'Challenge',
      host: 'Sarah Johnson'
    },
    {
      id: 2,
      name: 'Community Meditation Session',
      date: 'Nov 8, 2025',
      time: '7:00 PM',
      participants: 156,
      type: 'Event',
      host: 'Emma Wilson'
    },
    {
      id: 3,
      name: 'HIIT Workshop',
      date: 'Nov 12, 2025',
      time: '6:00 PM',
      participants: 89,
      type: 'Workshop',
      host: 'Mike Thompson'
    },
  ];

  const topMembers = [
    { name: 'Sarah Johnson', role: 'Trainer', posts: 234, followers: 1234, avatar: 'SJ' },
    { name: 'Mike Thompson', role: 'Power User', posts: 189, followers: 892, avatar: 'MT' },
    { name: 'Emma Wilson', role: 'Trainer', posts: 156, followers: 1045, avatar: 'EW' },
    { name: 'David Lee', role: 'Enthusiast', posts: 142, followers: 678, avatar: 'DL' },
  ];

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-gray-900 mb-2">Community</h1>
          <p className="text-gray-600">Connect, share, and grow with fellow wellness enthusiasts</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {communityStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">{stat.label}</p>
                      <p className="text-2xl text-gray-900 mt-1">{stat.value}</p>
                    </div>
                    <Icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Feed */}
          <div className="lg:col-span-2 space-y-6">
            {/* Create Post */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex gap-3">
                  <Avatar>
                    <AvatarFallback className="bg-purple-600 text-white">
                      YO
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 space-y-3">
                    <Textarea
                      placeholder="Share your fitness journey, ask questions, or inspire others..."
                      value={newPost}
                      onChange={(e) => setNewPost(e.target.value)}
                      rows={3}
                    />
                    <div className="flex items-center justify-between">
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <ImageIcon className="w-4 h-4 mr-2" />
                          Photo
                        </Button>
                        <Button variant="outline" size="sm">
                          <Video className="w-4 h-4 mr-2" />
                          Video
                        </Button>
                      </div>
                      <Button className="bg-purple-600 hover:bg-purple-700">
                        <Send className="w-4 h-4 mr-2" />
                        Post
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Posts Feed */}
            <Tabs defaultValue="feed" className="space-y-6">
              <TabsList>
                <TabsTrigger value="feed">Feed</TabsTrigger>
                <TabsTrigger value="discussions">Discussions</TabsTrigger>
              </TabsList>

              <TabsContent value="feed" className="space-y-4">
                {posts.map((post) => (
                  <Card key={post.id}>
                    <CardContent className="pt-6">
                      {/* Post Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback className="bg-purple-600 text-white">
                              {post.avatar}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="text-gray-900">{post.author}</h4>
                              <Badge variant="secondary" className="text-xs">
                                {post.role}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-500">{post.time}</p>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          Follow
                        </Button>
                      </div>

                      {/* Post Content */}
                      <p className="text-gray-700 mb-3">{post.content}</p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {post.tags.map((tag, i) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            #{tag}
                          </Badge>
                        ))}
                      </div>

                      {/* Post Actions */}
                      <div className="flex items-center gap-6 pt-4 border-t">
                        <button className={`flex items-center gap-2 ${post.isLiked ? 'text-red-600' : 'text-gray-600'} hover:text-red-600`}>
                          <Heart className={`w-5 h-5 ${post.isLiked ? 'fill-current' : ''}`} />
                          <span>{post.likes}</span>
                        </button>
                        <button className="flex items-center gap-2 text-gray-600 hover:text-purple-600">
                          <MessageCircle className="w-5 h-5" />
                          <span>{post.comments}</span>
                        </button>
                        <button className="flex items-center gap-2 text-gray-600 hover:text-blue-600">
                          <Share2 className="w-5 h-5" />
                          <span>Share</span>
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="discussions" className="space-y-4">
                {discussions.map((discussion) => (
                  <Card key={discussion.id} className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="text-gray-900">{discussion.title}</h4>
                            <Badge variant="secondary">{discussion.category}</Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span>Started by {discussion.author}</span>
                            <span className="flex items-center gap-1">
                              <MessageSquare className="w-4 h-4" />
                              {discussion.replies} replies
                            </span>
                            <span>{discussion.views} views</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-500">{discussion.lastActivity}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Events */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-purple-600" />
                  Upcoming Events
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="p-3 bg-purple-50 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <Badge className="bg-purple-600">{event.type}</Badge>
                      <span className="text-xs text-gray-500">{event.date}</span>
                    </div>
                    <h4 className="text-sm text-gray-900 mb-1">{event.name}</h4>
                    <p className="text-xs text-gray-600 mb-2">by {event.host}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-600 flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {event.participants} joined
                      </span>
                      <Button size="sm" variant="outline">Join</Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Top Members */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-yellow-600" />
                  Top Contributors
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {topMembers.map((member, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <Avatar>
                          <AvatarFallback className="bg-purple-600 text-white">
                            {member.avatar}
                          </AvatarFallback>
                        </Avatar>
                        {index === 0 && (
                          <div className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center text-xs">
                            👑
                          </div>
                        )}
                      </div>
                      <div>
                        <h4 className="text-sm text-gray-900">{member.name}</h4>
                        <p className="text-xs text-gray-500">{member.role}</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <UserPlus className="w-3 h-3" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Users className="w-4 h-4 mr-2" />
                  Find Friends
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Create Discussion
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="w-4 h-4 mr-2" />
                  Create Event
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Award className="w-4 h-4 mr-2" />
                  Challenges
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
