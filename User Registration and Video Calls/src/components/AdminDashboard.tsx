import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { 
  Users, 
  Video, 
  DollarSign, 
  TrendingUp, 
  Calendar,
  UserCheck,
  Activity,
  CheckCircle,
  XCircle
} from 'lucide-react';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from './ui/chart';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

export function AdminDashboard() {
  const stats = [
    { label: 'Total Users', value: '2,456', change: '+12%', icon: Users, color: 'text-blue-600' },
    { label: 'Active Classes', value: '89', change: '+8%', icon: Video, color: 'text-purple-600' },
    { label: 'Monthly Revenue', value: '$45,280', change: '+18%', icon: DollarSign, color: 'text-green-600' },
    { label: 'Total Bookings', value: '1,234', change: '+15%', icon: Calendar, color: 'text-orange-600' },
  ];

  const revenueData = [
    { month: 'Jan', revenue: 28000 },
    { month: 'Feb', revenue: 32000 },
    { month: 'Mar', revenue: 35000 },
    { month: 'Apr', revenue: 38000 },
    { month: 'May', revenue: 42000 },
    { month: 'Jun', revenue: 45280 },
  ];

  const bookingData = [
    { day: 'Mon', bookings: 45 },
    { day: 'Tue', bookings: 52 },
    { day: 'Wed', bookings: 48 },
    { day: 'Thu', bookings: 61 },
    { day: 'Fri', bookings: 55 },
    { day: 'Sat', bookings: 67 },
    { day: 'Sun', bookings: 58 },
  ];

  const recentUsers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'User', status: 'Active', joined: '2025-11-01' },
    { id: 2, name: 'Sarah Johnson', email: 'sarah@example.com', role: 'Trainer', status: 'Active', joined: '2025-10-28' },
    { id: 3, name: 'Mike Wilson', email: 'mike@example.com', role: 'User', status: 'Active', joined: '2025-10-25' },
    { id: 4, name: 'Emma Davis', email: 'emma@example.com', role: 'Trainer', status: 'Pending', joined: '2025-11-02' },
  ];

  const recentBookings = [
    { id: 1, user: 'John Doe', class: 'Morning Vinyasa Flow', trainer: 'Sarah Johnson', date: '2025-11-05', amount: 15, status: 'Confirmed' },
    { id: 2, user: 'Emma Wilson', class: 'HIIT Cardio Blast', trainer: 'Mike Thompson', date: '2025-11-05', amount: 12, status: 'Confirmed' },
    { id: 3, user: 'Lisa Anderson', class: 'Meditation Session', trainer: 'Emma Davis', date: '2025-11-06', amount: 10, status: 'Pending' },
  ];

  const trainers = [
    { id: 1, name: 'Sarah Johnson', specialty: 'Yoga', classes: 24, students: 156, revenue: 2340, rating: 4.9, status: 'Active' },
    { id: 2, name: 'Mike Thompson', specialty: 'Fitness', classes: 18, students: 124, revenue: 1860, rating: 4.8, status: 'Active' },
    { id: 3, name: 'Emma Davis', specialty: 'Meditation', classes: 12, students: 98, revenue: 1200, rating: 4.9, status: 'Pending' },
  ];

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Overview of platform performance and management</p>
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
                      <p className="text-sm text-green-600 mt-1">{stat.change} from last month</p>
                    </div>
                    <Icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Monthly Revenue</CardTitle>
              <CardDescription>Revenue trend over the last 6 months</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip />
                  <Line type="monotone" dataKey="revenue" stroke="#7c3aed" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Weekly Bookings</CardTitle>
              <CardDescription>Bookings for the current week</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={bookingData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <ChartTooltip />
                  <Bar dataKey="bookings" fill="#7c3aed" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Management Tabs */}
        <Tabs defaultValue="users" className="space-y-6">
          <TabsList>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="trainers">Trainers</TabsTrigger>
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
          </TabsList>

          {/* Users Tab */}
          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>User Management</CardTitle>
                <CardDescription>Manage registered users</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Joined</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          <Badge variant={user.role === 'Trainer' ? 'default' : 'secondary'}>
                            {user.role}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={user.status === 'Active' ? 'default' : 'secondary'}>
                            {user.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{new Date(user.joined).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">View</Button>
                            <Button variant="outline" size="sm">Edit</Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Trainers Tab */}
          <TabsContent value="trainers">
            <Card>
              <CardHeader>
                <CardTitle>Trainer Management</CardTitle>
                <CardDescription>Manage and approve trainers</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Specialty</TableHead>
                      <TableHead>Classes</TableHead>
                      <TableHead>Students</TableHead>
                      <TableHead>Revenue</TableHead>
                      <TableHead>Rating</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {trainers.map((trainer) => (
                      <TableRow key={trainer.id}>
                        <TableCell>{trainer.name}</TableCell>
                        <TableCell>{trainer.specialty}</TableCell>
                        <TableCell>{trainer.classes}</TableCell>
                        <TableCell>{trainer.students}</TableCell>
                        <TableCell>${trainer.revenue}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <span className="text-yellow-400">★</span>
                            <span>{trainer.rating}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={trainer.status === 'Active' ? 'default' : 'secondary'}>
                            {trainer.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            {trainer.status === 'Pending' && (
                              <>
                                <Button variant="outline" size="sm" className="text-green-600">
                                  <CheckCircle className="w-4 h-4" />
                                </Button>
                                <Button variant="outline" size="sm" className="text-red-600">
                                  <XCircle className="w-4 h-4" />
                                </Button>
                              </>
                            )}
                            <Button variant="outline" size="sm">View</Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Bookings Tab */}
          <TabsContent value="bookings">
            <Card>
              <CardHeader>
                <CardTitle>Recent Bookings</CardTitle>
                <CardDescription>Monitor class bookings and reservations</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Class</TableHead>
                      <TableHead>Trainer</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentBookings.map((booking) => (
                      <TableRow key={booking.id}>
                        <TableCell>{booking.user}</TableCell>
                        <TableCell>{booking.class}</TableCell>
                        <TableCell>{booking.trainer}</TableCell>
                        <TableCell>{new Date(booking.date).toLocaleDateString()}</TableCell>
                        <TableCell>${booking.amount}</TableCell>
                        <TableCell>
                          <Badge variant={booking.status === 'Confirmed' ? 'default' : 'secondary'}>
                            {booking.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm">View</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Payments Tab */}
          <TabsContent value="payments">
            <Card>
              <CardHeader>
                <CardTitle>Payment Transactions</CardTitle>
                <CardDescription>View and manage payment history</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <p className="text-2xl text-green-600">$45,280</p>
                      <p className="text-sm text-gray-600">Total Revenue (This Month)</p>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <p className="text-2xl text-blue-600">$3,240</p>
                      <p className="text-sm text-gray-600">Pending Payouts</p>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <p className="text-2xl text-purple-600">1,234</p>
                      <p className="text-sm text-gray-600">Transactions</p>
                    </div>
                  </div>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Transaction ID</TableHead>
                        <TableHead>User</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Date</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>TXN-001234</TableCell>
                        <TableCell>John Doe</TableCell>
                        <TableCell>$15.00</TableCell>
                        <TableCell>Class Booking</TableCell>
                        <TableCell><Badge>Completed</Badge></TableCell>
                        <TableCell>Nov 4, 2025</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>TXN-001235</TableCell>
                        <TableCell>Emma Wilson</TableCell>
                        <TableCell>$99.00</TableCell>
                        <TableCell>Monthly Subscription</TableCell>
                        <TableCell><Badge>Completed</Badge></TableCell>
                        <TableCell>Nov 4, 2025</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>TXN-001236</TableCell>
                        <TableCell>Mike Wilson</TableCell>
                        <TableCell>$12.00</TableCell>
                        <TableCell>Class Booking</TableCell>
                        <TableCell><Badge variant="secondary">Pending</Badge></TableCell>
                        <TableCell>Nov 4, 2025</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
