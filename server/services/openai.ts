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

Create a comprehensive itinerary with realistic pricing, flights, accommodations, and daily activities. Include carbon footprint estimates and eco-friendly options when possible.

Respond with a valid JSON object matching this structure:
{
  "overview": {
    "destination": "string",
    "duration": number,
    "totalCost": number,
    "carbonFootprint": number
  },
  "flights": {
    "outbound": {
      "from": "string",
      "to": "string", 
      "price": number,
      "airline": "string",
      "duration": "string"
    },
    "return": {
      "from": "string",
      "to": "string",
      "price": number,
      "airline": "string", 
      "duration": "string"
    }
  },
  "accommodations": [
    {
      "name": "string",
      "location": "string",
      "nights": number,
      "pricePerNight": number,
      "rating": number,
      "amenities": ["string"]
    }
  ],
  "dailyItinerary": [
    {
      "day": number,
      "date": "string",
      "location": "string",
      "weather": {
        "condition": "string",
        "temperature": number
      },
      "activities": [
        {
          "time": "string",
          "title": "string",
          "description": "string",
          "type": "string",
          "estimatedCost": number
        }
      ]
    }
  ],
  "transportation": {
    "type": "string",
    "totalCost": number,
    "ecoFriendly": boolean
  },
  "recommendations": {
    "restaurants": ["string"],
    "attractions": ["string"],
    "tips": ["string"]
  }
}`;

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
    throw new Error("Failed to generate itinerary. Please try again.");
  }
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
