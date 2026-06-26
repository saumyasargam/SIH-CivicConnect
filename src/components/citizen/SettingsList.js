'use client';

import { Bell, Settings, ArrowRight } from 'lucide-react';

export default function SettingsList() {
  const settingsItems = [
    {
      icon: Bell,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
      title: 'Notifications',
      description: 'Manage your notification preferences'
    },
    {
      icon: Settings,
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
      title: 'Preferences',
      description: 'Customize your experience'
    }
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-gray-900">Account Settings</h3>
      
      {settingsItems.map((item, index) => (
        <div key={index} className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 ${item.iconBg} rounded-full flex items-center justify-center`}>
                <item.icon className={`h-5 w-5 ${item.iconColor}`} />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-gray-400" />
          </div>
        </div>
      ))}
    </div>
  );
}
