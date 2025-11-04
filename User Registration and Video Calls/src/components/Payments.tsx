import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { CheckCircle, CreditCard, Package, Calendar, Download, DollarSign } from 'lucide-react';

interface PaymentsProps {
  userRole: 'user' | 'trainer' | 'admin';
}

export function Payments({ userRole }: PaymentsProps) {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const subscriptionPlans = [
    {
      id: 'basic',
      name: 'Basic',
      price: 29,
      period: 'month',
      features: [
        '4 live classes per month',
        'Access to basic content',
        'Community access',
        'Email support',
      ],
      popular: false,
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 79,
      period: 'month',
      features: [
        'Unlimited live classes',
        'Access to all content',
        'Priority booking',
        'Community access',
        'Personal progress tracking',
        '24/7 chat support',
      ],
      popular: true,
    },
    {
      id: 'unlimited',
      name: 'Unlimited',
      price: 149,
      period: 'month',
      features: [
        'Everything in Premium',
        'One-on-one sessions',
        'Personalized meal plans',
        'Custom workout programs',
        'Priority support',
        'Exclusive workshops',
      ],
      popular: false,
    },
  ];

  const paymentHistory = [
    {
      id: 'PAY-001',
      date: '2025-11-01',
      description: 'Morning Vinyasa Flow',
      amount: 15,
      status: 'Completed',
      method: 'Credit Card',
    },
    {
      id: 'PAY-002',
      date: '2025-11-01',
      description: 'Premium Membership - November',
      amount: 79,
      status: 'Completed',
      method: 'Credit Card',
    },
    {
      id: 'PAY-003',
      date: '2025-10-15',
      description: 'HIIT Cardio Blast',
      amount: 12,
      status: 'Completed',
      method: 'PayPal',
    },
    {
      id: 'PAY-004',
      date: '2025-10-01',
      description: 'Premium Membership - October',
      amount: 79,
      status: 'Completed',
      method: 'Credit Card',
    },
  ];

  const classPackages = [
    {
      id: 'pack-5',
      name: '5 Class Pack',
      price: 65,
      savings: 10,
      classes: 5,
    },
    {
      id: 'pack-10',
      name: '10 Class Pack',
      price: 120,
      savings: 20,
      classes: 10,
    },
    {
      id: 'pack-20',
      name: '20 Class Pack',
      price: 220,
      savings: 30,
      classes: 20,
    },
  ];

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-gray-900 mb-2">Payments & Subscriptions</h1>
          <p className="text-gray-600">Manage your membership and payment methods</p>
        </div>

        {/* Current Subscription */}
        {userRole === 'user' && (
          <Card className="border-purple-200 bg-gradient-to-r from-purple-50 to-blue-50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Current Plan: Premium</CardTitle>
                  <CardDescription>Active until December 1, 2025</CardDescription>
                </div>
                <Badge className="bg-purple-600">Active</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-3xl text-purple-600 mb-1">$79<span className="text-lg text-gray-600">/month</span></p>
                  <p className="text-sm text-gray-600">Next billing date: December 1, 2025</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline">Change Plan</Button>
                  <Button variant="outline" className="text-red-600 hover:text-red-700">
                    Cancel Subscription
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Subscription Plans */}
        <div>
          <h2 className="text-gray-900 mb-6">Subscription Plans</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {subscriptionPlans.map((plan) => (
              <Card
                key={plan.id}
                className={`relative ${
                  plan.popular
                    ? 'border-purple-300 shadow-lg scale-105'
                    : 'border-gray-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-purple-600">Most Popular</Badge>
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl text-gray-900">${plan.price}</span>
                    <span className="text-gray-600">/{plan.period}</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <ul className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full ${
                      plan.popular
                        ? 'bg-purple-600 hover:bg-purple-700'
                        : 'bg-gray-800 hover:bg-gray-900'
                    }`}
                    onClick={() => setSelectedPlan(plan.id)}
                  >
                    Choose {plan.name}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Class Packages */}
        <div>
          <h2 className="text-gray-900 mb-6">Class Packages</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {classPackages.map((pack) => (
              <Card key={pack.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Package className="w-8 h-8 text-blue-600" />
                    <Badge variant="secondary">Save ${pack.savings}</Badge>
                  </div>
                  <CardTitle>{pack.name}</CardTitle>
                  <CardDescription>{pack.classes} classes</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-3xl text-gray-900">${pack.price}</p>
                    <p className="text-sm text-gray-500">
                      ${(pack.price / pack.classes).toFixed(2)} per class
                    </p>
                  </div>
                  <Button className="w-full" variant="outline">
                    Purchase Package
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Payment History */}
        <Card>
          <CardHeader>
            <CardTitle>Payment History</CardTitle>
            <CardDescription>View your past transactions and invoices</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Transaction ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Payment Method</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Invoice</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paymentHistory.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell className="font-mono text-sm">{payment.id}</TableCell>
                    <TableCell>
                      {new Date(payment.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </TableCell>
                    <TableCell>{payment.description}</TableCell>
                    <TableCell>${payment.amount.toFixed(2)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-gray-400" />
                        <span>{payment.method}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="default">{payment.status}</Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Payment Methods */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Payment Methods</CardTitle>
                <CardDescription>Manage your saved payment methods</CardDescription>
              </div>
              <Button variant="outline">
                <CreditCard className="w-4 h-4 mr-2" />
                Add Payment Method
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-800 rounded flex items-center justify-center">
                    <CreditCard className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-900">Visa ending in 4242</p>
                    <p className="text-sm text-gray-500">Expires 12/2026</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge>Default</Badge>
                  <Button variant="ghost" size="sm">Edit</Button>
                  <Button variant="ghost" size="sm" className="text-red-600">Remove</Button>
                </div>
              </div>
              
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-8 bg-gradient-to-r from-gray-700 to-gray-900 rounded flex items-center justify-center">
                    <CreditCard className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-gray-900">Mastercard ending in 8888</p>
                    <p className="text-sm text-gray-500">Expires 08/2025</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm">Edit</Button>
                  <Button variant="ghost" size="sm" className="text-red-600">Remove</Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Trainer Revenue (if trainer) */}
        {userRole === 'trainer' && (
          <Card>
            <CardHeader>
              <CardTitle>Revenue Overview</CardTitle>
              <CardDescription>Track your earnings and payouts</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div className="text-center p-6 bg-green-50 rounded-lg">
                  <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <p className="text-3xl text-green-600">$2,340</p>
                  <p className="text-sm text-gray-600">This Month</p>
                </div>
                <div className="text-center p-6 bg-blue-50 rounded-lg">
                  <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <p className="text-3xl text-blue-600">$850</p>
                  <p className="text-sm text-gray-600">Pending Payout</p>
                </div>
                <div className="text-center p-6 bg-purple-50 rounded-lg">
                  <Package className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <p className="text-3xl text-purple-600">24</p>
                  <p className="text-sm text-gray-600">Classes This Month</p>
                </div>
              </div>
              <Button className="w-full">Request Payout</Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
