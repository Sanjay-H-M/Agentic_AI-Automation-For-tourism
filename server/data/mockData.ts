export const mockFlights = [
  {
    id: "FL001",
    airline: "Japan Airlines",
    from: "LAX",
    to: "NRT",
    price: 680,
    duration: "11h 45m",
    stops: 0,
    ecoFriendly: true
  },
  {
    id: "FL002", 
    airline: "All Nippon Airways",
    from: "LAX",
    to: "NRT",
    price: 720,
    duration: "11h 30m", 
    stops: 0,
    ecoFriendly: true
  }
];

export const mockHotels = [
  {
    id: "HT001",
    name: "Hotel Gracery Shibuya",
    location: "Shibuya, Tokyo",
    rating: 4.5,
    pricePerNight: 150,
    amenities: ["WiFi", "Restaurant", "Gym", "Mountain View"],
    ecoFriendly: false
  },
  {
    id: "HT002",
    name: "Kyoto Traditional Ryokan",
    location: "Gion, Kyoto", 
    rating: 4.8,
    pricePerNight: 180,
    amenities: ["Traditional Onsen", "Japanese Breakfast", "Garden View"],
    ecoFriendly: true
  }
];

export const mockAttractions = [
  {
    id: "AT001",
    name: "Senso-ji Temple",
    location: "Asakusa, Tokyo",
    type: "Cultural",
    rating: 4.6,
    estimatedVisitTime: "2-3 hours",
    entryFee: 0,
    description: "Tokyo's oldest Buddhist temple with traditional architecture"
  },
  {
    id: "AT002",
    name: "Mount Fuji",
    location: "Fuji-Hakone-Izu National Park",
    type: "Nature",
    rating: 4.9,
    estimatedVisitTime: "Full day",
    entryFee: 25,
    description: "Iconic mountain and UNESCO World Heritage site"
  }
];

export const budgetRanges = {
  budget: { min: 500, max: 1500 },
  moderate: { min: 1500, max: 3500 },
  luxury: { min: 3500, max: 7500 },
  premium: { min: 7500, max: 15000 }
};

export const carbonFootprintData = {
  flights: {
    domestic: 0.2, // kg CO2 per km
    international: 0.15
  },
  accommodation: {
    hotel: 30, // kg CO2 per night
    ryokan: 20,
    airbnb: 15
  },
  transport: {
    train: 0.04, // kg CO2 per km
    bus: 0.08,
    car: 0.12,
    plane: 0.15
  }
};
