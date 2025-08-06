import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Brain, Menu } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { SignInButton, SignUpButton, SignedIn, SignedOut, UserButton } from '@clerk/clerk-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [location, navigate] = useLocation();
  
  const scrollToSection = (sectionId: string) => {
    if (location !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-3">
            <div className="bg-primary text-white rounded-lg p-2">
              <Brain className="h-5 w-5" />
            </div>
            <span className="font-bold text-2xl text-foreground">TravelMind AI</span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/plan" className="text-muted-foreground hover:text-primary transition-colors">
              Plan Trip
            </Link>
            <button onClick={() => scrollToSection('footer')} className="text-muted-foreground hover:text-primary transition-colors">
              My Trips
            </button>
            <button onClick={() => scrollToSection('features')} className="text-muted-foreground hover:text-primary transition-colors">
              Explore
            </button>
            <button onClick={() => scrollToSection('footer')} className="text-muted-foreground hover:text-primary transition-colors">
              Support
            </button>
            <SignedOut>
              <div className="flex items-center space-x-2">
                <SignUpButton mode="modal">
                  <Button variant="outline">Sign Up</Button>
                </SignUpButton>
                <SignInButton mode="modal">
                  <Button>Sign In</Button>
                </SignInButton>
              </div>
            </SignedOut>
            <SignedIn>
              <UserButton afterSignOutUrl="/" />
            </SignedIn>
          </nav>
          
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col space-y-4 pt-6">
                <Link href="/plan" className="text-muted-foreground hover:text-primary transition-colors" onClick={() => setIsOpen(false)}>
                  Plan Trip
                </Link>
                <button onClick={() => {
                  setIsOpen(false);
                  scrollToSection('footer');
                }} className="text-muted-foreground hover:text-primary transition-colors text-left">
                  My Trips
                </button>
                <button onClick={() => {
                  setIsOpen(false);
                  scrollToSection('features');
                }} className="text-muted-foreground hover:text-primary transition-colors text-left">
                  Explore
                </button>
                <button onClick={() => {
                  setIsOpen(false);
                  scrollToSection('footer');
                }} className="text-muted-foreground hover:text-primary transition-colors text-left">
                  Support
                </button>
                <SignedOut>
                  <div className="space-y-2">
                    <SignUpButton mode="modal">
                      <Button variant="outline" className="w-full" onClick={() => setIsOpen(false)}>Sign Up</Button>
                    </SignUpButton>
                    <SignInButton mode="modal">
                      <Button className="w-full" onClick={() => setIsOpen(false)}>Sign In</Button>
                    </SignInButton>
                  </div>
                </SignedOut>
                <SignedIn>
                  <div className="w-full flex justify-center" onClick={() => setIsOpen(false)}>
                    <UserButton afterSignOutUrl="/" />
                  </div>
                </SignedIn>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
