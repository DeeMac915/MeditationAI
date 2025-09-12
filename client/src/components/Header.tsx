console.log('Header.tsx: File loading started');

import React from 'react';
import { LogOut } from "lucide-react";
import { Button } from "./ui/button";
import { useAuth } from "@/contexts/AuthContext";

console.log('Header.tsx: All imports completed successfully');

export default function Header() {
  console.log('Header.tsx: Header component function called');
  const { user, logout, isAuthenticated } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Header: Logout failed:', error);
    }
  };

  console.log('Header.tsx: Rendering Header component');
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-amber-200">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center">
          <h1 className="font-semibold text-stone-800 text-xl">MeditateAI</h1>
        </div>

        <div className="flex items-center space-x-4">
          {isAuthenticated ? (
            <div className="flex items-center space-x-4">
              <span className="text-stone-500 text-sm">{user?.email}</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="text-amber-700 hover:text-amber-900 hover:bg-amber-50"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign out
              </Button>
            </div>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.location.href = '/login'}
              className="text-amber-700 hover:text-amber-900 hover:bg-amber-50"
            >
              Sign in
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}

console.log('Header.tsx: Header component exported');
console.log('Header.tsx: File loading completed');