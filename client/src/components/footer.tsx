import { Brain } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer id="footer" className="bg-travel-neutral-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-primary text-white rounded-lg p-2">
                <Brain className="h-5 w-5" />
              </div>
              <span className="font-bold text-2xl">TravelMind AI</span>
            </div>
            <p className="text-travel-neutral-300 mb-6 max-w-md">
              The world's first fully autonomous AI travel assistant. Plan, book, and experience personalized journeys with cutting-edge artificial intelligence.
            </p>
            <div className="flex space-x-4">
              {["twitter", "facebook", "instagram", "linkedin"].map((social) => (
                <Button 
                  key={social}
                  variant="outline" 
                  size="sm"
                  className="bg-travel-neutral-800 hover:bg-travel-neutral-700 border-travel-neutral-700 text-white"
                >
                  <i className={`fab fa-${social}`}></i>
                </Button>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-4">Product</h4>
            <ul className="space-y-2 text-travel-neutral-300">
              <li><a href="#" className="hover:text-white transition-colors">AI Trip Planner</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Auto Booking</a></li>
              <li><a href="#" className="hover:text-white transition-colors">AR Explorer</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Safety Monitor</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Carbon Tracking</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-4">Support</h4>
            <ul className="space-y-2 text-travel-neutral-300">
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">24/7 Chat Support</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Emergency Assistance</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Travel Insurance</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-travel-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-travel-neutral-400 text-sm">
            © 2024 TravelMind AI. All rights reserved.
          </div>
          <div className="flex space-x-6 text-travel-neutral-400 text-sm mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
