import { Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Languages, Command, CheckCircle2, Zap, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function AuthLayout() {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ar' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Panel - Branding & Testimonials */}
      <div className="hidden lg:flex flex-col justify-between bg-zinc-900 text-white p-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] opacity-10 bg-cover bg-center mix-blend-overlay" />
        
        {/* Logo */}
        <div className="relative z-10 flex items-center gap-2 font-bold text-xl">
          <div className="h-8 w-8 rounded-lg bg-white/10 flex items-center justify-center text-white backdrop-blur-sm">
            <Command className="h-5 w-5" />
          </div>
          <span>TaskFlow</span>
        </div>

        {/* Feature List */}
        <div className="relative z-10 space-y-6 max-w-md">
          <h2 className="text-3xl font-bold tracking-tight">
            Manage your projects with speed and precision.
          </h2>
          <div className="space-y-4 text-zinc-300">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-white/5 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <p>Track tasks and milestones effortlessly</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-white/5 flex items-center justify-center text-blue-400">
                <Zap className="h-4 w-4" />
              </div>
              <p>Automate repetitive workflows instantly</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-white/5 flex items-center justify-center text-purple-400">
                <Shield className="h-4 w-4" />
              </div>
              <p>Enterprise-grade security for your data</p>
            </div>
          </div>
        </div>

        {/* Testimonial */}
        <div className="relative z-10 bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
          <blockquote className="space-y-2">
            <p className="text-lg">
              &ldquo;This platform has completely transformed how our team collaborates. The automation features alone have saved us countless hours.&rdquo;
            </p>
            <footer className="text-sm text-zinc-400">
              Sofia Davis, Product Manager at Acme Inc.
            </footer>
          </blockquote>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex flex-col items-center justify-center p-6 lg:p-10 bg-background relative">
        <div className="absolute top-6 right-6 lg:top-10 lg:right-10">
           <Button
            variant="ghost"
            size="sm"
            onClick={toggleLanguage}
            className="gap-2 text-muted-foreground hover:text-foreground"
          >
            <Languages className="h-4 w-4" />
            {i18n.language === 'en' ? 'العربية' : 'English'}
          </Button>
        </div>

        <div className="w-full max-w-sm space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Outlet />
        </div>

         <div className="mt-auto pt-8 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} TaskFlow. All rights reserved.
        </div>
      </div>
    </div>
  );
}
