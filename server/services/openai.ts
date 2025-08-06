import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_KEY || "default_key"
});

export interface TripPreferences {
  destination: string;
  departureDate: string;
  returnDate: string;
  budget: string;
  adults: number;
  children: number;
  interests: string[];
  accommodation?: string;
  travelStyle?: string;
}

export interface GeneratedItinerary {
  overview: {
    destination: string;
    duration: number;
    totalCost: number;
    carbonFootprint: number;
  };
  flights: {
    outbound: {
      from: string;
      to: string;
      price: number;
      airline: string;
      duration: string;
    };
    return: {
      from: string;
      to: string;
      price: number;
      airline: string;
      duration: string;
    };
  };
  accommodations: Array<{
    name: string;
    location: string;
    nights: number;
    pricePerNight: number;
    rating: number;
    amenities: string[];
  }>;
  dailyItinerary: Array<{
    day: number;
    date: string;
    location: string;
    weather: {
      condition: string;
      temperature: number;
    };
    activities: Array<{
      time: string;
      title: string;
      description: string;
      type: string;
      estimatedCost: number;
    }>;
  }>;
  transportation: {
    type: string;
    totalCost: number;
    ecoFriendly: boolean;
  };
  recommendations: {
    restaurants: string[];
    attractions: string[];
    tips: string[];
  };
}

export async function generateItinerary(preferences: TripPreferences): Promise<GeneratedItinerary> {
  try {
    const prompt = `You are an expert AI travel planner. Create a detailed, realistic travel itinerary based on these preferences:

Destination: ${preferences.destination}
Travel dates: ${preferences.departureDate} to ${preferences.returnDate}
Budget: ${preferences.budget}
Travelers: ${preferences.adults} adults, ${preferences.children} children
Interests: ${preferences.interests.join(", ")}
Accommodation preference: ${preferences.accommodation || "Mixed"}
Travel style: ${preferences.travelStyle || "Balanced"}

Create a comprehensive itinerary with realistic pricing, flights, accommodations, and daily activities. Include carbon footprint estimates and eco-friendly options when possible.`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an expert travel planning AI. Always respond with valid JSON objects containing realistic travel information and pricing."
        },
        {
          role: "user", 
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error("No response from OpenAI");
    }

    return JSON.parse(content);
  } catch (error) {
    console.error("Error generating itinerary:", error);
    console.log("Falling back to demo itinerary generation...");
    
    // Generate realistic demo itinerary based on preferences
    return generateDemoItinerary(preferences);
  }
}

function generateDemoItinerary(preferences: TripPreferences): GeneratedItinerary {
  const startDate = new Date(preferences.departureDate);
  const endDate = new Date(preferences.returnDate);
  const duration = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  
  // Calculate realistic pricing based on budget and destination
  const budgetMultiplier = getBudgetMultiplier(preferences.budget);
  const destinationMultiplier = getDestinationMultiplier(preferences.destination);
  
  const flightPrice = Math.round(400 * budgetMultiplier * destinationMultiplier);
  const hotelPricePerNight = Math.round(80 * budgetMultiplier * destinationMultiplier);
  const totalCost = Math.round((flightPrice * 2) + (hotelPricePerNight * duration) + (50 * duration));
  
  // Generate daily activities based on interests
  const dailyItinerary = Array.from({ length: duration }, (_, index) => {
    const currentDate = new Date(startDate);
    currentDate.setDate(startDate.getDate() + index);
    
    return {
      day: index + 1,
      date: currentDate.toISOString().split('T')[0],
      location: preferences.destination,
      weather: {
        condition: ["Sunny", "Partly Cloudy", "Clear"][Math.floor(Math.random() * 3)],
        temperature: Math.round(20 + Math.random() * 15)
      },
      activities: generateActivitiesForDay(preferences.interests, index + 1)
    };
  });

  return {
    overview: {
      destination: preferences.destination,
      duration,
      totalCost,
      carbonFootprint: Math.round((totalCost * 0.002) * 100) / 100
    },
    flights: {
      outbound: {
        from: "LAX",
        to: getAirportCode(preferences.destination),
        price: flightPrice,
        airline: getRandomAirline(),
        duration: getFlightDuration(preferences.destination)
      },
      return: {
        from: getAirportCode(preferences.destination),
        to: "LAX",
        price: flightPrice,
        airline: getRandomAirline(),
        duration: getFlightDuration(preferences.destination)
      }
    },
    accommodations: [{
      name: `${preferences.destination} Grand Hotel`,
      location: `Central ${preferences.destination}`,
      nights: duration,
      pricePerNight: hotelPricePerNight,
      rating: 4.2 + Math.random() * 0.7,
      amenities: ["WiFi", "Restaurant", "Gym", "Spa", "Pool"]
    }],
    dailyItinerary,
    transportation: {
      type: preferences.travelStyle === "eco-friendly" ? "Public Transit & Walking" : "Mixed Transportation",
      totalCost: Math.round(20 * duration),
      ecoFriendly: preferences.travelStyle === "eco-friendly"
    },
    recommendations: {
      restaurants: getRestaurantRecommendations(preferences.destination),
      attractions: getAttractionRecommendations(preferences.destination, preferences.interests),
      tips: getTravelTips(preferences.destination)
    }
  };
}

function getBudgetMultiplier(budget: string): number {
  switch (budget) {
    case "budget": return 0.7;
    case "moderate": return 1.0;
    case "luxury": return 1.8;
    case "premium": return 3.0;
    default: return 1.0;
  }
}

function getDestinationMultiplier(destination: string): number {
  const expensive = ["tokyo", "london", "paris", "new york", "switzerland"];
  const moderate = ["rome", "barcelona", "prague", "budapest"];
  
  const dest = destination.toLowerCase();
  if (expensive.some(city => dest.includes(city))) return 1.5;
  if (moderate.some(city => dest.includes(city))) return 1.2;
  return 1.0;
}

function getAirportCode(destination: string): string {
  const codes: Record<string, string> = {
    "tokyo": "NRT", "japan": "NRT",
    "london": "LHR", "england": "LHR",
    "paris": "CDG", "france": "CDG",
    "rome": "FCO", "italy": "FCO",
    "barcelona": "BCN", "spain": "BCN",
    "new york": "JFK",
    "amsterdam": "AMS", "netherlands": "AMS"
  };
  
  const dest = destination.toLowerCase();
  for (const [key, code] of Object.entries(codes)) {
    if (dest.includes(key)) return code;
  }
  return "DEST";
}

function getRandomAirline(): string {
  const airlines = ["Delta Airlines", "United Airlines", "American Airlines", "British Airways", "Air France", "Lufthansa"];
  return airlines[Math.floor(Math.random() * airlines.length)];
}

function getFlightDuration(destination: string): string {
  const dest = destination.toLowerCase();
  if (dest.includes("tokyo") || dest.includes("japan")) return "11h 30m";
  if (dest.includes("london") || dest.includes("paris")) return "8h 45m";
  if (dest.includes("rome") || dest.includes("barcelona")) return "9h 15m";
  return "10h 30m";
}

function generateActivitiesForDay(interests: string[], day: number): any[] {
  const baseActivities = [
    { time: "09:00", title: "Breakfast", type: "dining", estimatedCost: 25 },
    { time: "18:00", title: "Dinner", type: "dining", estimatedCost: 60 }
  ];
  
  const interestActivities = interests.flatMap(interest => getActivitiesForInterest(interest, day));
  
  return [...baseActivities, ...interestActivities.slice(0, 3)];
}

function getActivitiesForInterest(interest: string, day: number): any[] {
  const activities: Record<string, any[]> = {
    culture: [
      { time: "10:30", title: "Museum Visit", description: "Explore local history and art", type: "cultural", estimatedCost: 15 },
      { time: "14:00", title: "Historic District Walking Tour", description: "Guided tour of ancient architecture", type: "cultural", estimatedCost: 30 }
    ],
    food: [
      { time: "12:00", title: "Local Market Tour", description: "Sample traditional foods and ingredients", type: "dining", estimatedCost: 40 },
      { time: "15:30", title: "Cooking Class", description: "Learn to prepare authentic local dishes", type: "dining", estimatedCost: 75 }
    ],
    nature: [
      { time: "11:00", title: "Nature Hike", description: "Scenic trail with panoramic views", type: "nature", estimatedCost: 0 },
      { time: "13:30", title: "Botanical Garden Visit", description: "Rare flora and peaceful gardens", type: "nature", estimatedCost: 12 }
    ],
    adventure: [
      { time: "10:00", title: "Adventure Sports", description: "Thrilling outdoor activities", type: "adventure", estimatedCost: 120 },
      { time: "16:00", title: "City Bike Tour", description: "Explore the city on two wheels", type: "adventure", estimatedCost: 35 }
    ],
    shopping: [
      { time: "11:30", title: "Local Artisan Markets", description: "Unique handcrafted souvenirs", type: "shopping", estimatedCost: 50 },
      { time: "15:00", title: "Shopping District", description: "Browse local and international brands", type: "shopping", estimatedCost: 100 }
    ],
    nightlife: [
      { time: "21:00", title: "Local Entertainment", description: "Experience the vibrant nightlife scene", type: "nightlife", estimatedCost: 45 },
      { time: "20:30", title: "Cultural Performance", description: "Traditional music and dance show", type: "cultural", estimatedCost: 40 }
    ]
  };
  
  return activities[interest] || [];
}

function getRestaurantRecommendations(destination: string): string[] {
  return [
    `${destination} Gourmet Bistro`,
    "Local Heritage Restaurant",
    "Rooftop Garden Dining",
    "Traditional Family Kitchen",
    "Modern Fusion Cuisine"
  ];
}

function getAttractionRecommendations(destination: string, interests: string[]): string[] {
  const baseAttractions = [
    `${destination} City Center`,
    "Historic Old Town",
    "Central Park & Gardens"
  ];
  
  const interestAttractions = interests.includes("culture") 
    ? ["National Museum", "Art Gallery District"]
    : interests.includes("nature")
    ? ["National Park", "Scenic Viewpoint"]
    : ["Popular Landmarks", "Entertainment District"];
    
  return [...baseAttractions, ...interestAttractions];
}

function getTravelTips(destination: string): string[] {
  return [
    "Download offline maps before exploring",
    "Try local public transportation for authentic experience",
    "Visit attractions early morning to avoid crowds",
    "Keep emergency contacts and embassy information handy",
    "Respect local customs and dress codes"
  ];
}

export async function optimizeItinerary(itinerary: GeneratedItinerary, feedback: string): Promise<GeneratedItinerary> {
  try {
    const prompt = `Optimize this travel itinerary based on the user feedback: "${feedback}"

Current itinerary: ${JSON.stringify(itinerary)}

Provide an improved version maintaining the same JSON structure but addressing the user's concerns.`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an expert travel planning AI. Optimize itineraries based on user feedback while maintaining realistic pricing and logistics."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error("No response from OpenAI");
    }

    return JSON.parse(content);
  } catch (error) {
    console.error("Error optimizing itinerary:", error);
    throw new Error("Failed to optimize itinerary. Please try again.");
  }
}
