import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Wand2, Play, Send, Bot } from "lucide-react";

export default function HeroSection() {
  const [, setLocation] = useLocation();
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState([
    {
      type: "ai",
      content: "Hi! I'm your AI travel companion. I can help you plan and book the perfect trip. Where would you like to go?"
    },
    {
      type: "user", 
      content: "I'd love to visit Japan for 10 days in spring with a budget of $3000"
    },
    {
      type: "ai",
      content: "Perfect! Spring in Japan is magical with cherry blossoms. I'm analyzing the best travel options for your budget and creating a personalized itinerary..."
    }
  ]);

  const handleStartPlanning = () => {
    setLocation("/plan");
  };

  const handleSendMessage = () => {
    if (chatInput.trim()) {
      setMessages(prev => [...prev, { type: "user", content: chatInput }]);
      setChatInput("");
      
      // Simulate AI response
      setTimeout(() => {
        setMessages(prev => [...prev, {
          type: "ai",
          content: "That sounds exciting! Let me help you plan that trip. Click 'Start Planning' to begin creating your personalized itinerary."
        }]);
      }, 1000);
    }
  };

  return (
    <section className="relative hero-gradient text-white min-h-screen flex items-center">
      <div 
        className="absolute inset-0 bg-black bg-opacity-30"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left animate-fade-in">
            <h1 className="font-bold text-4xl md:text-6xl leading-tight mb-6">
              Your AI Travel
              <span className="text-accent"> Companion</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed">
              Experience the future of travel planning. Our AI autonomously books flights, accommodations, and creates personalized itineraries tailored just for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                size="lg"
                className="bg-accent hover:bg-accent/90 text-white font-semibold px-8 py-4 rounded-xl transition-all transform hover:scale-105"
                onClick={handleStartPlanning}
              >
                <Wand2 className="mr-2 h-5 w-5" />
                Start Planning
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="bg-white/10 hover:bg-white/20 text-white border-white/20 font-semibold px-8 py-4 rounded-xl transition-all backdrop-blur-sm"
                onClick={() => {
                  alert('Demo video coming soon! For now, you can explore all features by clicking "Start Planning" to create your first trip.');
                }}
              >
                <Play className="mr-2 h-4 w-4" />
                Watch Demo
              </Button>
            </div>
          </div>
          
          {/* AI Chat Interface */}
          <Card className="bg-white/95 backdrop-blur-sm shadow-2xl max-w-lg mx-auto animate-slide-up">
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                <div className="bg-primary text-white rounded-full p-2 mr-3">
                  <Bot className="h-4 w-4" />
                </div>
                <span className="font-semibold text-foreground">AI Travel Assistant</span>
                <div className="ml-auto flex space-x-1">
                  <div className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
                  <div className="w-2 h-2 bg-secondary rounded-full animate-pulse-gentle" />
                  <div className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
                </div>
              </div>
              
              <div className="space-y-4 mb-4 max-h-64 overflow-y-auto custom-scrollbar">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`rounded-lg p-3 text-sm ${
                      message.type === "ai"
                        ? "bg-muted text-foreground"
                        : "bg-primary text-primary-foreground ml-8"
                    }`}
                  >
                    {message.content}
                    {message.type === "ai" && index === messages.length - 1 && (
                      <div className="mt-2 bg-muted-foreground/20 rounded-full h-2 overflow-hidden">
                        <div className="bg-primary h-full rounded-full animate-pulse" style={{ width: "75%" }} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              <div className="relative">
                <Input
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Tell me about your dream destination..."
                  className="pr-12 text-foreground"
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                />
                <Button
                  size="sm"
                  variant="ghost"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-primary hover:text-primary/80"
                  onClick={handleSendMessage}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
