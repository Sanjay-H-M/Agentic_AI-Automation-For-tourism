import { Card, CardContent } from "@/components/ui/card";
import { 
  Languages, 
  Camera, 
  Shield, 
  CloudSun, 
  Leaf, 
  Brain,
  FolderSync,
  Mic,
  TriangleAlert,
  Info
} from "lucide-react";

const features = [
  {
    icon: Languages,
    title: "Multilingual Navigation",
    description: "Voice-guided directions in 40+ languages with real-time translation of signs and menus",
    image: "https://images.unsplash.com/photo-1564013434775-f71db0030976?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    demo: {
      type: "translation",
      original: "最寄りの地下鉄駅はどこですか？",
      translated: "Where is the nearest subway station?"
    }
  },
  {
    icon: Camera,
    title: "AR City Explorer",
    description: "Point your camera at any landmark to get instant information, reviews, and recommendations",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    demo: {
      type: "ar",
      landmark: "Tokyo Tower",
      rating: "4.5 ★ 2.1k reviews"
    }
  },
  {
    icon: Shield,
    title: "Smart Safety Monitor",
    description: "24/7 safety monitoring with emergency contacts and real-time location sharing",
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    demo: {
      type: "safety",
      status: "Safe Area",
      emergency: "110",
      embassy: "2 min walk"
    }
  },
  {
    icon: CloudSun,
    title: "Weather-Smart Planning",
    description: "AI adjusts your itinerary based on real-time weather and suggests alternative activities",
    image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    demo: {
      type: "weather",
      alert: "Rain expected at Mt. Fuji tomorrow",
      suggestion: "Indoor alternatives suggested"
    }
  },
  {
    icon: Leaf,
    title: "Carbon Optimizer",
    description: "Real-time carbon footprint tracking with eco-friendly alternatives and offset options",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    demo: {
      type: "carbon",
      footprint: "2.1 tons CO2",
      reduction: "-25% below average",
      status: "Carbon Neutral Trip"
    }
  },
  {
    icon: Brain,
    title: "Predictive Rebooking",
    description: "AI monitors for delays, cancellations, and better deals, automatically rebooking when beneficial",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    demo: {
      type: "rebooking",
      action: "Flight upgraded to earlier departure",
      savings: "Saved 2 hours + $50 credit"
    }
  }
];

export default function SmartFeatures() {
  return (
    <section id="features" className="py-16 bg-travel-neutral-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-bold text-3xl md:text-4xl mb-4">
            AI-Powered Travel Intelligence
          </h2>
          <p className="text-xl text-travel-neutral-300 max-w-2xl mx-auto">
            Experience the future of travel with advanced AI features that adapt to your journey in real-time
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="bg-travel-neutral-700 border-travel-neutral-600 text-white hover:bg-travel-neutral-600 transition-colors card-hover"
            >
              <CardContent className="p-0">
                {feature.image && (
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <img 
                      src={feature.image} 
                      alt={feature.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute top-4 left-4 bg-primary rounded-full w-12 h-12 flex items-center justify-center">
                      <feature.icon className="h-5 w-5 text-white" />
                    </div>
                  </div>
                )}
                <div className="p-6 text-center">
                  <h3 className="font-semibold text-xl mb-4">{feature.title}</h3>
                  <p className="text-travel-neutral-300 text-sm mb-6">{feature.description}</p>
                
                <Card className="bg-travel-neutral-600 border-travel-neutral-500">
                  <CardContent className="p-4">
                    {feature.demo.type === "translation" && (
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <Mic className="text-primary h-4 w-4" />
                          <span className="text-xs text-travel-neutral-400">Live Translation</span>
                        </div>
                        <p className="text-xs text-left mb-1">{feature.demo.original}</p>
                        <p className="text-xs text-left text-travel-neutral-300">{feature.demo.translated}</p>
                      </div>
                    )}
                    
                    {feature.demo.type === "ar" && (
                      <div className="aspect-video bg-travel-neutral-800 rounded relative">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Camera className="h-8 w-8 text-travel-neutral-500" />
                        </div>
                        <div className="absolute top-2 left-2 bg-primary bg-opacity-90 text-white text-xs px-2 py-1 rounded">
                          {feature.demo.landmark}
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                          {feature.demo.rating}
                        </div>
                      </div>
                    )}
                    
                    {feature.demo.type === "safety" && (
                      <div className="text-left">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-secondary">✓ {feature.demo.status}</span>
                          <span className="text-xs text-travel-neutral-400">Current Location</span>
                        </div>
                        <div className="space-y-1 text-xs">
                          <div className="flex justify-between">
                            <span className="text-travel-neutral-400">Emergency Line:</span>
                            <span>{feature.demo.emergency}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-travel-neutral-400">Embassy:</span>
                            <span>{feature.demo.embassy}</span>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    {feature.demo.type === "weather" && (
                      <div className="text-left">
                        <div className="flex items-center justify-between mb-2">
                          <TriangleAlert className="text-yellow-400 h-4 w-4" />
                          <span className="text-xs text-travel-neutral-400">Weather Alert</span>
                        </div>
                        <p className="text-xs text-yellow-400 mb-2">{feature.demo.alert}</p>
                        <p className="text-xs text-travel-neutral-300">✓ {feature.demo.suggestion}</p>
                      </div>
                    )}
                    
                    {feature.demo.type === "carbon" && (
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs text-travel-neutral-400">Current Trip</span>
                          <span className="text-xs text-secondary">{feature.demo.reduction}</span>
                        </div>
                        <div className="bg-travel-neutral-800 rounded-full h-2 mb-2">
                          <div className="bg-secondary h-2 rounded-full" style={{ width: "60%" }} />
                        </div>
                        <div className="text-xs text-travel-neutral-300">
                          <span>{feature.demo.footprint}</span> • <span className="text-secondary">{feature.demo.status}</span>
                        </div>
                      </div>
                    )}
                    
                    {feature.demo.type === "rebooking" && (
                      <div className="text-left">
                        <div className="flex items-center justify-between mb-2">
                          <FolderSync className="text-secondary h-4 w-4" />
                          <span className="text-xs text-travel-neutral-400">Auto-Rebooked</span>
                        </div>
                        <p className="text-xs text-secondary mb-1">✓ {feature.demo.action}</p>
                        <p className="text-xs text-travel-neutral-300">{feature.demo.savings}</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
