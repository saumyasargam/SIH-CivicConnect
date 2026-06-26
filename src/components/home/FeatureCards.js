'use client';

import { Camera, Eye, Settings, Zap, Mic, Brain, TrendingUp, Globe, Clock } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function FeatureCards() {
  const router = useRouter();

  const handleNavigation = (path) => {
    router.push(path);
  };

  const features = [
    {
      icon: Camera,
      title: 'Easy Photo Reporting',
      description: 'Take photos of issues and let our AI automatically categorize and describe them for you',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Eye,
      title: 'Real-time Tracking',
      description: 'Follow the progress of your reports from submission to resolution with live updates',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Settings,
      title: 'Smart Management',
      description: 'Municipal staff get powerful tools to prioritize and manage issues efficiently',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Zap,
      title: 'Instant Notifications',
      description: 'Get notified immediately when issues are resolved or require additional information',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Mic,
      title: 'Voice Reporting',
      description: 'Report issues using voice commands, making it accessible for everyone',
      color: 'from-pink-500 to-rose-500'
    },
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Our AI automatically analyzes photos and suggests the right department for faster resolution',
      color: 'from-indigo-500 to-indigo-600'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Simple, powerful tools that make civic engagement effortless for everyone
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="h-8 w-8 text-white" />
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
