import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { BookOpen, Heart, MessageSquare, Share2, Calendar, User, Plus, Search } from 'lucide-react';

interface BlogProps {
  userRole: 'user' | 'trainer' | 'admin';
}

export function Blog({ userRole }: BlogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const articles = [
    {
      id: 1,
      title: '10 Essential Yoga Poses for Beginners',
      excerpt: 'Start your yoga journey with these fundamental poses that build strength and flexibility.',
      category: 'Yoga',
      author: 'Sarah Johnson',
      date: '2025-11-01',
      readTime: '5 min read',
      likes: 124,
      comments: 18,
      image: 'yoga-poses',
    },
    {
      id: 2,
      title: 'The Benefits of Morning Meditation',
      excerpt: 'Discover how a simple morning meditation practice can transform your entire day.',
      category: 'Wellness',
      author: 'Emma Wilson',
      date: '2025-10-28',
      readTime: '4 min read',
      likes: 98,
      comments: 12,
      image: 'meditation-morning',
    },
    {
      id: 3,
      title: 'Nutrition Guide for Fitness Enthusiasts',
      excerpt: 'Learn what to eat before and after your workout for maximum performance and recovery.',
      category: 'Nutrition',
      author: 'Mike Thompson',
      date: '2025-10-25',
      readTime: '7 min read',
      likes: 156,
      comments: 24,
      image: 'nutrition-fitness',
    },
    {
      id: 4,
      title: 'Building Core Strength: A Complete Guide',
      excerpt: 'Strengthen your core with these effective exercises and techniques.',
      category: 'Fitness',
      author: 'Mike Thompson',
      date: '2025-10-20',
      readTime: '6 min read',
      likes: 142,
      comments: 20,
      image: 'core-strength',
    },
    {
      id: 5,
      title: 'Mindfulness in Daily Life',
      excerpt: 'Practical tips for bringing mindfulness into your everyday routine.',
      category: 'Wellness',
      author: 'Emma Wilson',
      date: '2025-10-15',
      readTime: '5 min read',
      likes: 89,
      comments: 15,
      image: 'mindfulness',
    },
    {
      id: 6,
      title: 'Advanced Vinyasa Flow Sequences',
      excerpt: 'Take your practice to the next level with these challenging flow sequences.',
      category: 'Yoga',
      author: 'Sarah Johnson',
      date: '2025-10-10',
      readTime: '8 min read',
      likes: 167,
      comments: 28,
      image: 'vinyasa-advanced',
    },
  ];

  const categories = ['all', 'Yoga', 'Fitness', 'Wellness', 'Nutrition'];

  const filteredArticles = articles.filter((article) => {
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900 mb-2">Blog & Community</h1>
            <p className="text-gray-600">Explore articles on yoga, fitness, wellness, and nutrition</p>
          </div>
          {(userRole === 'admin' || userRole === 'trainer') && (
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-purple-600 hover:bg-purple-700">
                  <Plus className="w-4 h-4 mr-2" />
                  New Article
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Create New Article</DialogTitle>
                  <DialogDescription>Share your knowledge with the community</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <label className="text-sm">Title</label>
                    <Input placeholder="Enter article title..." />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm">Category</label>
                    <select className="w-full p-2 border border-gray-300 rounded-md">
                      <option>Yoga</option>
                      <option>Fitness</option>
                      <option>Wellness</option>
                      <option>Nutrition</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm">Excerpt</label>
                    <Textarea placeholder="Brief description..." rows={2} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm">Content</label>
                    <Textarea placeholder="Write your article..." rows={8} />
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button className="bg-purple-600 hover:bg-purple-700">
                      Publish Article
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          )}
        </div>

        {/* Search and Filter */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? 'default' : 'outline'}
                    onClick={() => setSelectedCategory(category)}
                    className={selectedCategory === category ? 'bg-purple-600 hover:bg-purple-700' : ''}
                  >
                    {category === 'all' ? 'All' : category}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Featured Article */}
        {filteredArticles.length > 0 && (
          <Card className="overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/2 bg-gradient-to-br from-purple-100 to-blue-100 p-8 flex items-center justify-center">
                <BookOpen className="w-32 h-32 text-purple-600" />
              </div>
              <div className="md:w-1/2 p-8">
                <Badge className="mb-4">{filteredArticles[0].category}</Badge>
                <h2 className="text-gray-900 mb-4">{filteredArticles[0].title}</h2>
                <p className="text-gray-600 mb-6">{filteredArticles[0].excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                  <span className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {filteredArticles[0].author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {new Date(filteredArticles[0].date).toLocaleDateString()}
                  </span>
                  <span>{filteredArticles[0].readTime}</span>
                </div>
                <div className="flex items-center gap-6">
                  <Button className="bg-purple-600 hover:bg-purple-700">Read Article</Button>
                  <div className="flex items-center gap-4 text-gray-600">
                    <button className="flex items-center gap-1 hover:text-purple-600">
                      <Heart className="w-5 h-5" />
                      <span>{filteredArticles[0].likes}</span>
                    </button>
                    <button className="flex items-center gap-1 hover:text-purple-600">
                      <MessageSquare className="w-5 h-5" />
                      <span>{filteredArticles[0].comments}</span>
                    </button>
                    <button className="flex items-center gap-1 hover:text-purple-600">
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.slice(1).map((article) => (
            <Card key={article.id} className="hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-purple-100 to-blue-100 flex items-center justify-center">
                <BookOpen className="w-16 h-16 text-purple-600" />
              </div>
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary">{article.category}</Badge>
                  <span className="text-xs text-gray-500">{article.readTime}</span>
                </div>
                <CardTitle className="text-lg">{article.title}</CardTitle>
                <CardDescription>{article.excerpt}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {article.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <Button variant="outline" className="flex-1 mr-2">Read More</Button>
                  <div className="flex items-center gap-3 text-gray-600">
                    <button className="flex items-center gap-1 hover:text-purple-600">
                      <Heart className="w-4 h-4" />
                      <span className="text-sm">{article.likes}</span>
                    </button>
                    <button className="flex items-center gap-1 hover:text-purple-600">
                      <MessageSquare className="w-4 h-4" />
                      <span className="text-sm">{article.comments}</span>
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Community Section */}
        <Card>
          <CardHeader>
            <CardTitle>Community Discussions</CardTitle>
            <CardDescription>Join the conversation with fellow members</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { user: 'Emma W.', topic: 'Best time for morning yoga?', replies: 12, likes: 24, time: '2 hours ago' },
                { user: 'John D.', topic: 'Tips for improving balance in tree pose', replies: 8, likes: 15, time: '5 hours ago' },
                { user: 'Lisa A.', topic: 'Recommended meditation apps', replies: 15, likes: 32, time: '1 day ago' },
              ].map((discussion, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg hover:border-purple-300 transition-colors cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="text-gray-900 mb-1">{discussion.topic}</h4>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          {discussion.user}
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageSquare className="w-4 h-4" />
                          {discussion.replies} replies
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="w-4 h-4" />
                          {discussion.likes} likes
                        </span>
                        <span>{discussion.time}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              View All Discussions
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
