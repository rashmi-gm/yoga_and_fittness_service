import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Calendar, Video, Users, Clock, Plus, Edit, Trash2, DollarSign } from 'lucide-react';

interface TrainerDashboardProps {
  onJoinCall: (classId: string) => void;
}

export function TrainerDashboard({ onJoinCall }: TrainerDashboardProps) {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newClass, setNewClass] = useState({
    name: '',
    category: 'Yoga',
    level: 'Beginner',
    date: '',
    time: '',
    duration: '60',
    price: '',
    maxParticipants: '',
    description: '',
  });

  const myClasses = [
    {
      id: '1',
      name: 'Morning Vinyasa Flow',
      category: 'Yoga',
      date: '2025-11-05',
      time: '08:00 AM',
      duration: 60,
      participants: 12,
      maxParticipants: 15,
      revenue: 180,
      status: 'upcoming',
    },
    {
      id: '2',
      name: 'Power Yoga Advanced',
      category: 'Yoga',
      date: '2025-11-06',
      time: '09:00 AM',
      duration: 75,
      participants: 8,
      maxParticipants: 10,
      revenue: 144,
      status: 'upcoming',
    },
    {
      id: '3',
      name: 'Evening Relaxation',
      category: 'Meditation',
      date: '2025-11-06',
      time: '07:00 PM',
      duration: 45,
      participants: 20,
      maxParticipants: 25,
      revenue: 200,
      status: 'upcoming',
    },
  ];

  const stats = [
    { label: 'Total Classes', value: '24', subtext: 'This month', color: 'text-purple-600' },
    { label: 'Total Students', value: '156', subtext: 'Active participants', color: 'text-blue-600' },
    { label: 'Revenue', value: '$2,340', subtext: 'This month', color: 'text-green-600' },
    { label: 'Avg Rating', value: '4.9', subtext: 'From 98 reviews', color: 'text-orange-600' },
  ];

  const handleCreateClass = () => {
    // Here you would create the class via API
    console.log('Creating class:', newClass);
    setIsCreateDialogOpen(false);
    setNewClass({
      name: '',
      category: 'Yoga',
      level: 'Beginner',
      date: '',
      time: '',
      duration: '60',
      price: '',
      maxParticipants: '',
      description: '',
    });
  };

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900 mb-2">Trainer Portal</h1>
            <p className="text-gray-600">Manage your classes and track your performance</p>
          </div>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-purple-600 hover:bg-purple-700">
                <Plus className="w-4 h-4 mr-2" />
                Create New Class
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New Class</DialogTitle>
                <DialogDescription>
                  Set up a new live video class for your students
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div className="space-y-2">
                  <Label htmlFor="class-name">Class Name</Label>
                  <Input
                    id="class-name"
                    placeholder="e.g., Morning Vinyasa Flow"
                    value={newClass.name}
                    onChange={(e) => setNewClass({ ...newClass, name: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select value={newClass.category} onValueChange={(value) => setNewClass({ ...newClass, category: value })}>
                      <SelectTrigger id="category">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Yoga">Yoga</SelectItem>
                        <SelectItem value="Fitness">Fitness</SelectItem>
                        <SelectItem value="Meditation">Meditation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="level">Level</Label>
                    <Select value={newClass.level} onValueChange={(value) => setNewClass({ ...newClass, level: value })}>
                      <SelectTrigger id="level">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Beginner">Beginner</SelectItem>
                        <SelectItem value="Intermediate">Intermediate</SelectItem>
                        <SelectItem value="Advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={newClass.date}
                      onChange={(e) => setNewClass({ ...newClass, date: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="time">Time</Label>
                    <Input
                      id="time"
                      type="time"
                      value={newClass.time}
                      onChange={(e) => setNewClass({ ...newClass, time: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration (min)</Label>
                    <Input
                      id="duration"
                      type="number"
                      placeholder="60"
                      value={newClass.duration}
                      onChange={(e) => setNewClass({ ...newClass, duration: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="price">Price ($)</Label>
                    <Input
                      id="price"
                      type="number"
                      placeholder="15"
                      value={newClass.price}
                      onChange={(e) => setNewClass({ ...newClass, price: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="max-participants">Max Participants</Label>
                    <Input
                      id="max-participants"
                      type="number"
                      placeholder="20"
                      value={newClass.maxParticipants}
                      onChange={(e) => setNewClass({ ...newClass, maxParticipants: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your class..."
                    rows={3}
                    value={newClass.description}
                    onChange={(e) => setNewClass({ ...newClass, description: e.target.value })}
                  />
                </div>

                <div className="flex items-center gap-2 p-3 bg-purple-50 rounded-lg border border-purple-200">
                  <Video className="w-5 h-5 text-purple-600" />
                  <p className="text-sm text-purple-900">
                    A unique video call link will be generated automatically for this class
                  </p>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleCreateClass} className="bg-purple-600 hover:bg-purple-700">
                    Create Class
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="pt-6">
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className={`text-3xl ${stat.color} mt-1`}>{stat.value}</p>
                  <p className="text-xs text-gray-500 mt-1">{stat.subtext}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* My Classes */}
        <Card>
          <CardHeader>
            <CardTitle>My Upcoming Classes</CardTitle>
            <CardDescription>Manage and host your live video sessions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {myClasses.map((cls) => (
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
                        <Badge variant="secondary">{cls.category}</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(cls.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {cls.time} • {cls.duration} min
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          {cls.participants}/{cls.maxParticipants}
                        </span>
                        <span className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4" />
                          ${cls.revenue}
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
                      Start Class
                    </Button>
                    <Button variant="outline" size="icon">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="outline" size="icon">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Student Feedback */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Feedback</CardTitle>
            <CardDescription>What your students are saying</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: 'Emma Wilson', rating: 5, comment: 'Amazing class! Sarah is an excellent instructor.', class: 'Morning Vinyasa Flow' },
                { name: 'Mike Thompson', rating: 5, comment: 'Great energy and clear instructions.', class: 'Power Yoga Advanced' },
                { name: 'Lisa Anderson', rating: 4, comment: 'Really enjoyed the session. Very relaxing.', class: 'Evening Relaxation' },
              ].map((feedback, index) => (
                <div key={index} className="p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="text-gray-900">{feedback.name}</h4>
                      <p className="text-sm text-gray-500">{feedback.class}</p>
                    </div>
                    <div className="flex gap-1">
                      {Array.from({ length: feedback.rating }).map((_, i) => (
                        <span key={i} className="text-yellow-400">★</span>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">{feedback.comment}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
