import React from 'react';

console.log('Layout.tsx: Starting Layout component load');

console.log('Layout.tsx: React imported successfully');

try {
  console.log('Layout.tsx: Importing Router components');
  const { BrowserRouter: Router, Routes, Route, Outlet } = await import("react-router-dom");
  console.log('Layout.tsx: Router components imported successfully');
} catch (error) {
  console.error('Layout.tsx: Failed to import Router components:', error);
}

import { BrowserRouter as Router, Routes, Route, Outlet } from "react-router-dom";
import { ThemeProvider } from "./ui/theme-provider";
import { Toaster } from "./ui/toaster";
import { AuthProvider } from "../contexts/AuthContext";
import { Login } from "../pages/Login";
import { Register } from "../pages/Register";
import { Home } from "../pages/Home";
import { Library } from "../pages/Library";
import { Create } from "../pages/Create";
import { Breathe } from "../pages/Breathe";
import { Affirmations } from "../pages/Affirmations";
import { Profile } from "../pages/Profile";
import { Session } from "../pages/Session";
import { ProtectedRoute } from "./ProtectedRoute";
import NotFound from "../pages/NotFound";
import { BottomNavigation } from "./BottomNavigation";

console.log('Layout.tsx: All imports completed successfully');

export default function Layout() {
  console.log('Layout.tsx: Layout component rendering');

  return (
    <AuthProvider>
      <ThemeProvider defaultTheme="light" storageKey="ui-theme">
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path="library" element={<Library />} />
              <Route path="breathe" element={<Breathe />} />
              <Route path="affirmations" element={<Affirmations />} />
              <Route path="session/:id" element={<Session />} />
              <Route path="create" element={
                <ProtectedRoute>
                  <Create />
                </ProtectedRoute>
              } />
              <Route path="profile" element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
        <Toaster />
      </ThemeProvider>
    </AuthProvider>
  );
}

function MainLayout() {
  console.log('Layout.tsx: MainLayout rendering with logo and updated branding');

  // Add logging for image loading
  const handleImageLoad = () => {
    console.log('Layout.tsx: Image loaded successfully from /image.png');
  };

  const handleImageError = (e) => {
    console.error('Layout.tsx: Image failed to load from /image.png');
    console.error('Layout.tsx: Image error details:', e);
    console.error('Layout.tsx: Current window location:', window.location.href);
    console.error('Layout.tsx: Attempting to load from:', e.target.src);
  };

  return (
    <div className="min-h-screen flex flex-col warm-gradient">
      <header className="p-4 border-b border-stone-200">
        <div className="flex items-center gap-2">
          <img
            src="/image.png"
            alt="Meditatr logo"
            className="h-8 w-auto"
            onLoad={handleImageLoad}
            onError={handleImageError}
          />
          <span className="text-lg font-semibold text-stone-800">Meditatr</span>
        </div>
      </header>
      <main className="p-4 flex-1">
        <Outlet />
      </main>
      <footer className="p-4 border-t border-stone-200 text-xs text-stone-500 text-center">
        © 2025 Meditatr. All rights reserved.
      </footer>
      <BottomNavigation />
    </div>
  );
}

console.log('Layout.tsx: Layout component exported');
console.log('Layout.tsx: File loading completed');