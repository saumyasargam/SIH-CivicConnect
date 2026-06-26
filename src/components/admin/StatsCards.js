'use client';

import { Users, MapPin, Clock, CheckCircle, TrendingUp, Shield } from 'lucide-react';

export default function StatsCards() {
  const stats = [
    {
      title: 'Total Reports',
      value: '1,247',
      change: '+12%',
      changeType: 'positive',
      icon: MapPin,
      color: 'blue'
    },
    {
      title: 'Active Reports',
      value: '245',
      change: '+8%',
      changeType: 'positive',
      icon: Clock,
      color: 'yellow'
    },
    {
      title: 'Completed Today',
      value: '23',
      change: '+15%',
      changeType: 'positive',
      icon: CheckCircle,
      color: 'green'
    },
    {
      title: 'Avg. Resolution Time',
      value: '2.4 days',
      change: '-0.3 days',
      changeType: 'positive',
      icon: TrendingUp,
      color: 'purple'
    }
  ];

  const getIconColor = (color) => {
    switch (color) {
      case 'blue': return 'text-blue-600';
      case 'yellow': return 'text-yellow-600';
      case 'green': return 'text-green-600';
      case 'purple': return 'text-purple-600';
      default: return 'text-gray-600';
    }
  };

  const getBgColor = (color) => {
    switch (color) {
      case 'blue': return 'bg-blue-100';
      case 'yellow': return 'bg-yellow-100';
      case 'green': return 'bg-green-100';
      case 'purple': return 'bg-purple-100';
      default: return 'bg-gray-100';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className={`text-sm font-medium ${
                stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.change}
              </p>
            </div>
            <div className={`w-12 h-12 ${getBgColor(stat.color)} rounded-xl flex items-center justify-center`}>
              <stat.icon className={`h-6 w-6 ${getIconColor(stat.color)}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
