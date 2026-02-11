import React from 'react';
import { Home, Search, Trophy, User, PlusCircle } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  role: 'player' | 'organizer';
  disabled?: boolean;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab, role, disabled }) => {
  const tabs = role === 'player' 
    ? [
        { id: 'discover', label: 'Discover', icon: Search },
        { id: 'my-tournaments', label: 'My Matches', icon: Trophy },
        { id: 'profile', label: 'Profile', icon: User },
      ]
    : [
        { id: 'dashboard', label: 'Dashboard', icon: Home },
        { id: 'create', label: 'Create', icon: PlusCircle },
        { id: 'org-profile', label: 'Org Profile', icon: User },
      ];

  return (
    <nav className={`fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-safe shadow-lg z-40 transition-transform duration-300 ${disabled ? 'translate-y-full' : 'translate-y-0'}`}>
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => !disabled && setActiveTab(tab.id)}
              disabled={disabled}
              className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
                isActive ? 'text-blue-600' : 'text-gray-500'
              } ${disabled ? 'opacity-50' : ''}`}
            >
              <Icon size={24} className={isActive ? 'stroke-[2.5px]' : 'stroke-[1.5px]'} />
              <span className="text-[10px] mt-1 font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
