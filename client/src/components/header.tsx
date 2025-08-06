import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Brain, Menu } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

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
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              My Trips
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Explore
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              Support
            </a>
            <Button>Sign In</Button>
          </nav>
          
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col space-y-4 pt-6">
                <Link href="/plan" className="text-muted-foreground hover:text-primary transition-colors">
                  Plan Trip
                </Link>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  My Trips
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Explore
                </a>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Support
                </a>
                <Button className="w-full">Sign In</Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
