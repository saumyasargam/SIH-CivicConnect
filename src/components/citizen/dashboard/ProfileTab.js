'use client';

import ProfileCard from '../ProfileCard';
import SettingsList from '../SettingsList';

export default function ProfileTab({ user, onLogout }) {
  return (
    <div className="space-y-6">
      <ProfileCard user={user} onLogout={onLogout} />
      <SettingsList />
    </div>
  );
}
