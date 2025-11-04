import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Video, 
  Calendar, 
  Users, 
  TrendingUp, 
  Star, 
  Play,
  CheckCircle,
  ArrowRight,
  Zap,
  Heart,
  Award,
  Clock,
  Globe
} from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const features = [
    {
      icon: Video,
      title: 'Live Video Classes',
      description: 'Join interactive sessions with certified instructors in real-time',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      icon: Calendar,
      title: 'Flexible Scheduling',
      description: 'Book classes that fit your schedule, anytime, anywhere',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: TrendingUp,
      title: 'Progress Tracking',
      description: 'Monitor your fitness journey with detailed analytics',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      icon: Users,
      title: 'Vibrant Community',
      description: 'Connect with thousands of wellness enthusiasts',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
  ];

  const stats = [
    { value: '50k+', label: 'Active Users' },
    { value: '200+', label: 'Expert Trainers' },
    { value: '10k+', label: 'Classes Monthly' },
    { value: '4.9', label: 'Average Rating' },
  ];

  const classCategories = [
    { name: 'Yoga', color: 'from-purple-400 to-purple-600', count: '120+ classes' },
    { name: 'HIIT', color: 'from-red-400 to-red-600', count: '85+ classes' },
    { name: 'Meditation', color: 'from-blue-400 to-blue-600', count: '60+ classes' },
    { name: 'Pilates', color: 'from-green-400 to-green-600', count: '45+ classes' },
    { name: 'Strength', color: 'from-orange-400 to-orange-600', count: '70+ classes' },
    { name: 'Dance', color: 'from-pink-400 to-pink-600', count: '50+ classes' },
  ];

  const testimonials = [
    {
      name: 'Sarah M.',
      role: 'Premium Member',
      image: 'SM',
      text: 'The live classes are amazing! I feel like I have a personal trainer guiding me.',
      rating: 5
    },
    {
      name: 'John D.',
      role: 'Fitness Enthusiast',
      image: 'JD',
      text: 'Best decision I made for my health. The community support is incredible!',
      rating: 5
    },
    {
      name: 'Emma W.',
      role: 'Yoga Lover',
      image: 'EW',
      text: 'I love the flexibility and variety. There\'s always a class that fits my mood.',
      rating: 5
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Video className="w-8 h-8 text-purple-600" />
              <span className="text-2xl text-purple-600">YogaFlow Live</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-600 hover:text-purple-600 transition-colors">Features</a>
              <a href="#classes" className="text-gray-600 hover:text-purple-600 transition-colors">Classes</a>
              <a href="#testimonials" className="text-gray-600 hover:text-purple-600 transition-colors">Reviews</a>
              <a href="#pricing" className="text-gray-600 hover:text-purple-600 transition-colors">Pricing</a>
            </div>
            <Button onClick={onGetStarted} className="bg-purple-600 hover:bg-purple-700">
              Get Started
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">
                <Zap className="w-3 h-3 mr-1" />
                #1 Live Fitness Platform
              </Badge>
              <h1 className="text-6xl text-gray-900 leading-tight">
                Transform Your Body,
                <span className="block text-purple-600">Elevate Your Mind</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Join live yoga, fitness, and meditation classes from anywhere. 
                Connect with expert trainers and a supportive community.
              </p>
              <div className="flex items-center gap-4">
                <Button onClick={onGetStarted} size="lg" className="bg-purple-600 hover:bg-purple-700 px-8">
                  Start Free Trial
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button variant="outline" size="lg" className="group">
                  <Play className="w-5 h-5 mr-2 group-hover:text-purple-600" />
                  Watch Demo
                </Button>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {['bg-purple-500', 'bg-blue-500', 'bg-green-500', 'bg-orange-500'].map((color, i) => (
                      <div key={i} className={`w-10 h-10 rounded-full ${color} border-2 border-white flex items-center justify-center text-white text-sm`}>
                        {String.fromCharCode(65 + i)}
                      </div>
                    ))}
                  </div>
                  <div className="ml-2">
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map((i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                    <p className="text-sm text-gray-600">50k+ active users</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative bg-gradient-to-br from-purple-100 to-blue-100 rounded-3xl p-8 shadow-2xl">
                {/* Video Preview */}
                <div className="aspect-video bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/10"></div>
                  <div className="relative z-10 text-center text-white">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center mb-4 mx-auto">
                      <Play className="w-10 h-10" />
                    </div>
                    <p className="text-xl">Watch Live Class Preview</p>
                  </div>
                </div>
                
                {/* Floating Stats */}
                <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <Video className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Live Now</p>
                      <p className="text-gray-900">45 Classes</p>
                    </div>
                  </div>
                </div>
                
                <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <Users className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Community</p>
                      <p className="text-gray-900">50k+ Members</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl text-white mb-2">{stat.value}</p>
                <p className="text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4">Features</Badge>
            <h2 className="text-4xl text-gray-900 mb-4">Everything You Need to Succeed</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive tools and features designed to help you achieve your fitness goals
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="pt-8 text-center">
                    <div className={`w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                      <Icon className={`w-8 h-8 ${feature.color}`} />
                    </div>
                    <h3 className="text-gray-900 mb-3">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Class Categories */}
      <section id="classes" className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4">Class Categories</Badge>
            <h2 className="text-4xl text-gray-900 mb-4">Find Your Perfect Workout</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From beginner to advanced, we have classes for every fitness level
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {classCategories.map((category, index) => (
              <div
                key={index}
                className={`relative h-48 rounded-2xl overflow-hidden group cursor-pointer`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-90 group-hover:opacity-100 transition-opacity`}></div>
                <div className="relative h-full flex flex-col items-center justify-center text-white p-6">
                  <h3 className="text-3xl mb-2">{category.name}</h3>
                  <p className="text-white/80">{category.count}</p>
                  <Button variant="secondary" size="sm" className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    Explore
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge className="mb-4">Why Choose Us</Badge>
              <h2 className="text-4xl text-gray-900">
                More Than Just Fitness Classes
              </h2>
              <div className="space-y-6">
                {[
                  { icon: Heart, title: 'Personalized Experience', desc: 'AI-powered recommendations based on your goals and preferences' },
                  { icon: Award, title: 'Certified Trainers', desc: 'Learn from industry-leading instructors with years of experience' },
                  { icon: Clock, title: '24/7 Access', desc: 'Join live classes or watch recordings anytime that suits you' },
                  { icon: Globe, title: 'Global Community', desc: 'Connect with wellness enthusiasts from around the world' },
                ].map((benefit, i) => {
                  const Icon = benefit.icon;
                  return (
                    <div key={i} className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                          <Icon className="w-6 h-6 text-purple-600" />
                        </div>
                      </div>
                      <div>
                        <h4 className="text-gray-900 mb-2">{benefit.title}</h4>
                        <p className="text-gray-600">{benefit.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: '200+', label: 'Live Classes Weekly', color: 'bg-purple-50' },
                { value: '50+', label: 'Countries Worldwide', color: 'bg-blue-50' },
                { value: '98%', label: 'Satisfaction Rate', color: 'bg-green-50' },
                { value: '24/7', label: 'Support Available', color: 'bg-orange-50' },
              ].map((item, i) => (
                <Card key={i} className={`${item.color} border-0 shadow-lg`}>
                  <CardContent className="pt-8 text-center">
                    <p className="text-4xl text-gray-900 mb-2">{item.value}</p>
                    <p className="text-gray-600">{item.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4">Testimonials</Badge>
            <h2 className="text-4xl text-gray-900 mb-4">Loved by Thousands</h2>
            <p className="text-xl text-gray-600">See what our community has to say</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="pt-8">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white">
                      {testimonial.image}
                    </div>
                    <div>
                      <p className="text-gray-900">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <Card className="bg-gradient-to-r from-purple-600 to-blue-600 border-0 text-white overflow-hidden">
            <CardContent className="py-16 text-center relative">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative z-10 max-w-3xl mx-auto">
                <h2 className="text-4xl mb-4">Ready to Start Your Journey?</h2>
                <p className="text-xl mb-8 text-white/90">
                  Join thousands of users transforming their lives through fitness
                </p>
                <div className="flex items-center justify-center gap-4">
                  <Button onClick={onGetStarted} size="lg" className="bg-white text-purple-600 hover:bg-gray-100">
                    Start Free Trial
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                  <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                    Learn More
                  </Button>
                </div>
                <p className="text-sm mt-6 text-white/80">No credit card required • Cancel anytime</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Video className="w-6 h-6 text-purple-400" />
                <span className="text-xl">YogaFlow Live</span>
              </div>
              <p className="text-gray-400">Transform your body and mind with live fitness classes.</p>
            </div>
            <div>
              <h4 className="mb-4">Platform</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Browse Classes</a></li>
                <li><a href="#" className="hover:text-white">Find Trainers</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>© 2025 YogaFlow Live. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
