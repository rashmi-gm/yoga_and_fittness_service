import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { Calendar, TrendingUp, Award, Target, Activity, Flame, Clock, Video, Star, Trophy } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, PieChart, Pie, Cell } from 'recharts';

export function ProgressTracking() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  const weeklyData = [
    { day: 'Mon', classes: 2, calories: 450, minutes: 90 },
    { day: 'Tue', classes: 1, calories: 320, minutes: 60 },
    { day: 'Wed', classes: 3, calories: 680, minutes: 135 },
    { day: 'Thu', classes: 1, calories: 280, minutes: 45 },
    { day: 'Fri', classes: 2, calories: 520, minutes: 90 },
    { day: 'Sat', classes: 1, calories: 380, minutes: 75 },
    { day: 'Sun', classes: 2, calories: 450, minutes: 90 },
  ];

  const monthlyData = [
    { week: 'Week 1', classes: 8, hours: 7.5 },
    { week: 'Week 2', classes: 12, hours: 10 },
    { week: 'Week 3', classes: 10, hours: 8.5 },
    { week: 'Week 4', classes: 14, hours: 11 },
  ];

  const categoryData = [
    { name: 'Yoga', value: 45, color: '#7c3aed' },
    { name: 'Fitness', value: 30, color: '#2563eb' },
    { name: 'Meditation', value: 15, color: '#10b981' },
    { name: 'Pilates', value: 10, color: '#f59e0b' },
  ];

  const stats = [
    { 
      label: 'Total Classes', 
      value: '48', 
      change: '+12%', 
      changeType: 'increase',
      icon: Video, 
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    { 
      label: 'Hours Practiced', 
      value: '72', 
      change: '+18%', 
      changeType: 'increase',
      icon: Clock, 
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    { 
      label: 'Calories Burned', 
      value: '12,450', 
      change: '+22%', 
      changeType: 'increase',
      icon: Flame, 
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    { 
      label: 'Current Streak', 
      value: '12 days', 
      change: 'New Record!', 
      changeType: 'increase',
      icon: TrendingUp, 
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
  ];

  const goals = [
    { 
      name: 'Monthly Classes', 
      current: 48, 
      target: 50, 
      unit: 'classes',
      color: 'bg-purple-600'
    },
    { 
      name: 'Weekly Hours', 
      current: 11, 
      target: 12, 
      unit: 'hours',
      color: 'bg-blue-600'
    },
    { 
      name: 'Weight Goal', 
      current: 72, 
      target: 70, 
      unit: 'kg',
      color: 'bg-green-600',
      reverse: true
    },
    { 
      name: 'Flexibility Score', 
      current: 75, 
      target: 85, 
      unit: '%',
      color: 'bg-orange-600'
    },
  ];

  const achievements = [
    { 
      name: 'Early Bird', 
      description: '10 morning classes completed', 
      icon: '🌅', 
      earned: true,
      date: 'Nov 1, 2025'
    },
    { 
      name: 'Week Warrior', 
      description: '7-day streak achieved', 
      icon: '🔥', 
      earned: true,
      date: 'Oct 28, 2025'
    },
    { 
      name: 'Yoga Master', 
      description: 'Complete 50 yoga classes', 
      icon: '🧘', 
      earned: true,
      date: 'Oct 15, 2025'
    },
    { 
      name: 'Century Club', 
      description: 'Attend 100 total classes', 
      icon: '💯', 
      earned: false,
      progress: 48
    },
    { 
      name: 'Fitness Fanatic', 
      description: 'Complete 30 HIIT sessions', 
      icon: '💪', 
      earned: false,
      progress: 22
    },
    { 
      name: 'Mindful Monk', 
      description: '20 meditation sessions', 
      icon: '🧠', 
      earned: false,
      progress: 15
    },
  ];

  const recentClasses = [
    { name: 'Morning Vinyasa Flow', trainer: 'Sarah Johnson', date: 'Nov 4', duration: 60, calories: 320 },
    { name: 'HIIT Cardio Blast', trainer: 'Mike Thompson', date: 'Nov 3', duration: 45, calories: 450 },
    { name: 'Meditation Session', trainer: 'Emma Wilson', date: 'Nov 3', duration: 30, calories: 0 },
    { name: 'Power Yoga', trainer: 'David Lee', date: 'Nov 2', duration: 75, calories: 380 },
    { name: 'Pilates Core', trainer: 'Lisa Anderson', date: 'Nov 1', duration: 50, calories: 280 },
  ];

  const milestones = [
    { milestone: 'First Class Completed', date: 'Jan 15, 2025', icon: '🎯' },
    { milestone: '10 Classes Milestone', date: 'Feb 1, 2025', icon: '🎉' },
    { milestone: '7-Day Streak', date: 'Mar 10, 2025', icon: '🔥' },
    { milestone: '50 Classes Milestone', date: 'Oct 15, 2025', icon: '🏆' },
  ];

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-gray-900 mb-2">Progress Tracking</h1>
            <p className="text-gray-600">Monitor your fitness journey and achievements</p>
          </div>
          <div className="flex gap-2">
            {['week', 'month', 'year'].map((period) => (
              <Button
                key={period}
                variant={selectedPeriod === period ? 'default' : 'outline'}
                onClick={() => setSelectedPeriod(period)}
                className={selectedPeriod === period ? 'bg-purple-600 hover:bg-purple-700' : ''}
              >
                {period.charAt(0).toUpperCase() + period.slice(1)}
              </Button>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-12 h-12 ${stat.bgColor} rounded-xl flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                    <Badge variant={stat.changeType === 'increase' ? 'default' : 'secondary'} className="bg-green-100 text-green-700">
                      {stat.change}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-3xl text-gray-900">{stat.value}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Activity Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Weekly Activity</CardTitle>
              <CardDescription>Your class attendance and calories burned this week</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="classes" fill="#7c3aed" name="Classes" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Progress Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Monthly Progress</CardTitle>
              <CardDescription>Classes and hours over the last 4 weeks</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="week" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="classes" stroke="#7c3aed" strokeWidth={2} name="Classes" />
                  <Line type="monotone" dataKey="hours" stroke="#2563eb" strokeWidth={2} name="Hours" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Category Distribution & Goals */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Category Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Class Distribution</CardTitle>
              <CardDescription>Breakdown by class category</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center">
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4">
                {categoryData.map((category, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: category.color }}></div>
                    <span className="text-sm text-gray-600">{category.name}</span>
                    <span className="text-sm text-gray-900 ml-auto">{category.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Goals */}
          <Card>
            <CardHeader>
              <CardTitle>Your Goals</CardTitle>
              <CardDescription>Track progress towards your fitness targets</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {goals.map((goal, index) => {
                const percentage = goal.reverse 
                  ? ((goal.target - goal.current) / (goal.target - (goal.target * 0.8))) * 100
                  : (goal.current / goal.target) * 100;
                return (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-900">{goal.name}</span>
                      <span className="text-sm text-gray-600">
                        {goal.current}/{goal.target} {goal.unit}
                      </span>
                    </div>
                    <Progress value={Math.min(percentage, 100)} className="h-2" />
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-6 h-6 text-yellow-500" />
              Achievements
            </CardTitle>
            <CardDescription>Unlock badges as you progress</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className={`p-6 rounded-lg border-2 ${
                    achievement.earned
                      ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-300'
                      : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="text-center">
                    <div className={`text-5xl mb-3 ${!achievement.earned && 'grayscale opacity-50'}`}>
                      {achievement.icon}
                    </div>
                    <h4 className="text-gray-900 mb-1">{achievement.name}</h4>
                    <p className="text-sm text-gray-600 mb-3">{achievement.description}</p>
                    {achievement.earned ? (
                      <Badge className="bg-yellow-500">
                        <Award className="w-3 h-3 mr-1" />
                        Earned: {achievement.date}
                      </Badge>
                    ) : (
                      <div className="space-y-2">
                        <Progress value={(achievement.progress! / parseInt(achievement.description.match(/\d+/)![0])) * 100} className="h-2" />
                        <p className="text-xs text-gray-500">{achievement.progress} / {achievement.description.match(/\d+/)![0]}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity & Milestones */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Classes */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Classes</CardTitle>
              <CardDescription>Your latest completed sessions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentClasses.map((cls, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Video className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <h4 className="text-sm text-gray-900">{cls.name}</h4>
                        <p className="text-xs text-gray-600">with {cls.trainer}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">{cls.date}</p>
                      <p className="text-xs text-gray-500">{cls.duration} min • {cls.calories} cal</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Milestones */}
          <Card>
            <CardHeader>
              <CardTitle>Milestones</CardTitle>
              <CardDescription>Your fitness journey highlights</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {milestones.map((milestone, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-2xl flex-shrink-0">
                      {milestone.icon}
                    </div>
                    <div className="flex-1 pt-1">
                      <h4 className="text-gray-900 mb-1">{milestone.milestone}</h4>
                      <p className="text-sm text-gray-500">{milestone.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
