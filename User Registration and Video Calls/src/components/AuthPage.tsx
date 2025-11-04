import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Video, CheckCircle, ArrowLeft } from 'lucide-react';

interface AuthPageProps {
  onLogin: (role: 'user' | 'trainer' | 'admin') => void;
  onBackToHome?: () => void;
}

export function AuthPage({ onLogin, onBackToHome }: AuthPageProps) {
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo login - assign roles based on email
    if (loginEmail.includes('admin')) {
      onLogin('admin');
    } else if (loginEmail.includes('trainer')) {
      onLogin('trainer');
    } else {
      onLogin('user');
    }
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    // Demo signup - default to user role
    onLogin('user');
  };

  const handleQuickLogin = (role: 'user' | 'trainer' | 'admin') => {
    onLogin(role);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* Back Button */}
          {onBackToHome && (
            <Button
              variant="ghost"
              onClick={onBackToHome}
              className="mb-6"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          )}
          
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Video className="w-12 h-12 text-purple-600" />
              <h1 className="text-purple-600">YogaFlow Live</h1>
            </div>
            <p className="text-xl text-gray-600">Join Live Yoga & Fitness Classes from Anywhere</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Features Column */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Why Choose YogaFlow Live?</CardTitle>
                  <CardDescription>Experience fitness like never before</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="text-gray-900">Live Interactive Video Classes</h3>
                      <p className="text-sm text-gray-600">Join real-time sessions with expert trainers via integrated video calls</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="text-gray-900">Flexible Scheduling</h3>
                      <p className="text-sm text-gray-600">Book, reschedule, or cancel classes with ease</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="text-gray-900">Expert Trainers</h3>
                      <p className="text-sm text-gray-600">Learn from certified yoga and fitness instructors</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="text-gray-900">Community & Content</h3>
                      <p className="text-sm text-gray-600">Access blogs, tips, and connect with fellow members</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="text-gray-900">Flexible Payment Plans</h3>
                      <p className="text-sm text-gray-600">Choose from monthly subscriptions or pay-per-class options</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Demo Login */}
              <Card className="bg-purple-50 border-purple-200">
                <CardHeader>
                  <CardTitle>Quick Demo Access</CardTitle>
                  <CardDescription>Try the platform with different roles</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button 
                    onClick={() => handleQuickLogin('user')} 
                    className="w-full bg-blue-600 hover:bg-blue-700"
                    variant="default"
                  >
                    Demo as User
                  </Button>
                  <Button 
                    onClick={() => handleQuickLogin('trainer')} 
                    className="w-full bg-purple-600 hover:bg-purple-700"
                    variant="default"
                  >
                    Demo as Trainer
                  </Button>
                  <Button 
                    onClick={() => handleQuickLogin('admin')} 
                    className="w-full bg-gray-800 hover:bg-gray-900"
                    variant="default"
                  >
                    Demo as Admin
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Auth Forms Column */}
            <Card>
              <CardHeader>
                <CardTitle>Get Started</CardTitle>
                <CardDescription>Login or create your account</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="login" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="login">Login</TabsTrigger>
                    <TabsTrigger value="signup">Sign Up</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="login">
                    <form onSubmit={handleLogin} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="login-email">Email</Label>
                        <Input
                          id="login-email"
                          type="email"
                          placeholder="your.email@example.com"
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="login-password">Password</Label>
                        <Input
                          id="login-password"
                          type="password"
                          placeholder="••••••••"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          required
                        />
                      </div>
                      <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700">
                        Login
                      </Button>
                      <p className="text-xs text-gray-500 text-center">
                        Tip: Use email with 'admin' or 'trainer' to test different roles
                      </p>
                    </form>
                  </TabsContent>
                  
                  <TabsContent value="signup">
                    <form onSubmit={handleSignup} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="signup-name">Full Name</Label>
                        <Input
                          id="signup-name"
                          type="text"
                          placeholder="John Doe"
                          value={signupName}
                          onChange={(e) => setSignupName(e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="signup-email">Email</Label>
                        <Input
                          id="signup-email"
                          type="email"
                          placeholder="your.email@example.com"
                          value={signupEmail}
                          onChange={(e) => setSignupEmail(e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="signup-password">Password</Label>
                        <Input
                          id="signup-password"
                          type="password"
                          placeholder="••••••••"
                          value={signupPassword}
                          onChange={(e) => setSignupPassword(e.target.value)}
                          required
                        />
                      </div>
                      <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700">
                        Create Account
                      </Button>
                    </form>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
