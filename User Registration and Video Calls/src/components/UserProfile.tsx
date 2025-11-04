import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { User, Mail, Phone, Calendar, Award, TrendingUp, Video } from 'lucide-react';
import { Progress } from './ui/progress';

interface UserProfileProps {
  userRole: 'user' | 'trainer' | 'admin';
}

export function UserProfile({ userRole }: UserProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: userRole === 'trainer' ? 'Sarah Johnson' : 'John Doe',
    email: userRole === 'trainer' ? 'sarah.johnson@example.com' : 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    bio: userRole === 'trainer' 
      ? 'Certified yoga instructor with 10+ years of experience. Specializing in Vinyasa and Power Yoga.'
      : 'Fitness enthusiast looking to improve flexibility and strength through yoga.',
    fitnessLevel: 'intermediate',
    goals: 'Improve flexibility and reduce stress',
    memberSince: 'January 2024',
  });

  const stats = [
    { label: 'Total Classes', value: '48', icon: Video, color: 'text-purple-600' },
    { label: 'Hours Practiced', value: '72', icon: TrendingUp, color: 'text-blue-600' },
    { label: 'Current Streak', value: '12 days', icon: Award, color: 'text-orange-600' },
    { label: 'Member Since', value: profile.memberSince, icon: Calendar, color: 'text-green-600' },
  ];

  const achievements = [
    { name: '7-Day Streak', description: 'Completed 7 consecutive days', earned: true },
    { name: 'Early Bird', description: 'Attended 10 morning classes', earned: true },
    { name: '50 Classes', description: 'Completed 50 total classes', earned: false, progress: 48 },
    { name: 'Yoga Master', description: 'Completed all yoga levels', earned: false, progress: 60 },
  ];

  const handleSave = () => {
    setIsEditing(false);
    // Here you would save to backend
  };

  return (
    <div className="p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-gray-900 mb-2">Profile</h1>
          <p className="text-gray-600">Manage your account information and preferences</p>
        </div>

        {/* Profile Info Card */}
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <Avatar className="w-20 h-20">
                  <AvatarFallback className="bg-purple-600 text-white text-2xl">
                    {profile.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle>{profile.name}</CardTitle>
                  <CardDescription className="flex items-center gap-2 mt-1">
                    {userRole === 'trainer' && (
                      <Badge className="bg-purple-600">Trainer</Badge>
                    )}
                    {userRole === 'admin' && (
                      <Badge className="bg-gray-800">Admin</Badge>
                    )}
                    <span>{profile.email}</span>
                  </CardDescription>
                </div>
              </div>
              <Button
                onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                className={isEditing ? 'bg-purple-600 hover:bg-purple-700' : ''}
                variant={isEditing ? 'default' : 'outline'}
              >
                {isEditing ? 'Save Changes' : 'Edit Profile'}
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-gray-400" />
                  <Input
                    id="name"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <Input
                    id="phone"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    disabled={!isEditing}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="fitness-level">Fitness Level</Label>
                <Select 
                  value={profile.fitnessLevel} 
                  onValueChange={(value) => setProfile({ ...profile, fitnessLevel: value })}
                  disabled={!isEditing}
                >
                  <SelectTrigger id="fitness-level">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                value={profile.bio}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                disabled={!isEditing}
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="goals">Fitness Goals</Label>
              <Textarea
                id="goals"
                value={profile.goals}
                onChange={(e) => setProfile({ ...profile, goals: e.target.value })}
                disabled={!isEditing}
                rows={2}
              />
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        {userRole !== 'admin' && (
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
        )}

        {/* Achievements */}
        {userRole === 'user' && (
          <Card>
            <CardHeader>
              <CardTitle>Achievements</CardTitle>
              <CardDescription>Track your fitness milestones</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className={`p-4 border rounded-lg ${
                      achievement.earned ? 'bg-purple-50 border-purple-200' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-gray-900">{achievement.name}</h3>
                        <p className="text-sm text-gray-600">{achievement.description}</p>
                      </div>
                      {achievement.earned ? (
                        <Award className="w-6 h-6 text-purple-600" />
                      ) : (
                        <Award className="w-6 h-6 text-gray-300" />
                      )}
                    </div>
                    {!achievement.earned && achievement.progress && (
                      <div className="space-y-1">
                        <Progress value={achievement.progress} className="h-2" />
                        <p className="text-xs text-gray-500">{achievement.progress}% complete</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Trainer Info */}
        {userRole === 'trainer' && (
          <Card>
            <CardHeader>
              <CardTitle>Trainer Statistics</CardTitle>
              <CardDescription>Your teaching performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <p className="text-3xl text-purple-600 mb-1">156</p>
                  <p className="text-sm text-gray-600">Total Classes Taught</p>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <p className="text-3xl text-blue-600 mb-1">4.9</p>
                  <p className="text-sm text-gray-600">Average Rating</p>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <p className="text-3xl text-green-600 mb-1">234</p>
                  <p className="text-sm text-gray-600">Total Students</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
