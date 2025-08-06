import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Plane, 
  Bed, 
  Leaf, 
  MapPin, 
  Clock, 
  DollarSign, 
  Star,
  CloudSun,
  ChevronDown,
  CheckCircle,
  Train,
  Car,
  Mountain,
  UtensilsCrossed
} from "lucide-react";

interface AIGeneratedItineraryProps {
  trip: any;
}

export default function AIGeneratedItinerary({ trip }: AIGeneratedItineraryProps) {
  const [showFullItinerary, setShowFullItinerary] = useState(false);
  const { itinerary } = trip;

  // Get weather data for the destination
  const { data: weatherData } = useQuery({
    queryKey: ["/api/weather", itinerary?.overview?.destination],
    enabled: !!itinerary?.overview?.destination,
  });

  if (!itinerary) {
    return null;
  }

  const { overview, flights, accommodations, dailyItinerary, transportation, recommendations } = itinerary;

  return (
    <section className="py-16 bg-travel-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-secondary text-secondary-foreground">
            <CheckCircle className="mr-2 h-4 w-4" />
            Itinerary Generated
          </Badge>
          <h2 className="font-bold text-3xl md:text-4xl text-foreground mb-4">
            Your AI-Crafted {overview.destination} Adventure
          </h2>
          <p className="text-xl text-muted-foreground">
            {overview.duration} days • {trip.adults} adult{trip.adults > 1 ? 's' : ''} 
            {trip.children > 0 && ` • ${trip.children} child${trip.children > 1 ? 'ren' : ''}`} • 
            Total Budget: ${overview.totalCost?.toLocaleString()}
          </p>
        </div>
        
        {/* Trip Overview Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="card-hover">
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                <div className="bg-primary text-white rounded-lg p-2 mr-3">
                  <Plane className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-lg">Flights</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {flights.outbound.from} → {flights.outbound.to}
                  </span>
                  <span className="font-medium">${flights.outbound.price}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {flights.return.from} → {flights.return.to}
                  </span>
                  <span className="font-medium">${flights.return.price}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span className="text-primary">
                    ${flights.outbound.price + flights.return.price}
                  </span>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4" size="sm">
                View Details
              </Button>
            </CardContent>
          </Card>
          
          <Card className="card-hover">
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                <div className="bg-secondary text-white rounded-lg p-2 mr-3">
                  <Bed className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-lg">Accommodation</h3>
              </div>
              <div className="space-y-2 text-sm">
                {accommodations.map((acc: any, index: number) => (
                  <div key={index} className="flex justify-between">
                    <span className="text-muted-foreground">
                      {acc.location} ({acc.nights} nights)
                    </span>
                    <span className="font-medium">${acc.pricePerNight * acc.nights}</span>
                  </div>
                ))}
                <Separator />
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span className="text-secondary">
                    ${accommodations.reduce((total: number, acc: any) => 
                      total + (acc.pricePerNight * acc.nights), 0)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="card-hover">
            <CardContent className="p-6">
              <div className="flex items-center mb-4">
                <div className="bg-accent text-white rounded-lg p-2 mr-3">
                  <Leaf className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-lg">Sustainability</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Carbon Footprint</span>
                  <span className="text-sm font-medium">
                    {overview.carbonFootprint} tons CO2
                  </span>
                </div>
                <div className="bg-muted rounded-full h-2">
                  <div className="bg-secondary h-2 rounded-full" style={{ width: "75%" }} />
                </div>
                <p className="text-xs text-muted-foreground">
                  25% lower than average {overview.destination} trips
                </p>
                {transportation.ecoFriendly && (
                  <div className="flex items-center text-secondary text-xs">
                    <Train className="mr-1 h-3 w-3" />
                    <span>Eco-friendly transport selected</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Current Weather */}
        {weatherData && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <CloudSun className="mr-2 h-5 w-5" />
                Current Weather in {(weatherData as any).location}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">{(weatherData as any).current.temperature}°C</div>
                  <div className="text-sm text-muted-foreground">{(weatherData as any).current.condition}</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold">{(weatherData as any).current.humidity}%</div>
                  <div className="text-sm text-muted-foreground">Humidity</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold">{(weatherData as any).current.windSpeed} km/h</div>
                  <div className="text-sm text-muted-foreground">Wind Speed</div>
                </div>
                <div className="text-center">
                  <div className="text-sm">
                    {(weatherData as any).forecast.slice(0, 3).map((day: any, index: number) => (
                      <div key={index} className="flex justify-between mb-1">
                        <span>{new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}</span>
                        <span>{day.high}°/{day.low}°</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
        
        {/* Detailed Itinerary Timeline */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl">Daily Itinerary</CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="space-y-8">
              {(showFullItinerary ? dailyItinerary : dailyItinerary.slice(0, 2)).map((day: any, index: number) => (
                <div key={index} className="flex animate-fade-in">
                  <div className="flex-shrink-0 w-16">
                    <div className="bg-primary text-white rounded-lg p-3 text-center">
                      <div className="text-xs font-medium">DAY</div>
                      <div className="text-xl font-bold">{day.day}</div>
                    </div>
                  </div>
                  <div className="ml-6 flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-xl">{day.location}</h4>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <CloudSun className="mr-1 h-4 w-4" />
                        <span>{day.weather.condition}, {day.weather.temperature}°C</span>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      {day.activities.map((activity: any, actIndex: number) => (
                        <Card key={actIndex} className="border border-border">
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center">
                                {getActivityIcon(activity.type)}
                                <span className="font-medium ml-2">{activity.time} - {activity.title}</span>
                              </div>
                              {activity.estimatedCost > 0 && (
                                <span className="text-sm text-muted-foreground">
                                  ${activity.estimatedCost}
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">{activity.description}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
              
              {!showFullItinerary && dailyItinerary.length > 2 && (
                <div className="text-center">
                  <Button
                    variant="outline"
                    onClick={() => setShowFullItinerary(true)}
                    className="text-primary hover:text-primary/80"
                  >
                    <ChevronDown className="mr-2 h-4 w-4" />
                    View Full {overview.duration}-Day Itinerary
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recommendations */}
        {recommendations && (
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recommended Restaurants</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {recommendations.restaurants.slice(0, 5).map((restaurant: string, index: number) => (
                    <li key={index} className="text-sm flex items-center">
                      <UtensilsCrossed className="mr-2 h-3 w-3 text-muted-foreground" />
                      {restaurant}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Must-Visit Attractions</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {recommendations.attractions.slice(0, 5).map((attraction: string, index: number) => (
                    <li key={index} className="text-sm flex items-center">
                      <MapPin className="mr-2 h-3 w-3 text-muted-foreground" />
                      {attraction}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Travel Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {recommendations.tips.slice(0, 5).map((tip: string, index: number) => (
                    <li key={index} className="text-sm flex items-start">
                      <Star className="mr-2 h-3 w-3 text-muted-foreground mt-0.5 flex-shrink-0" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </section>
  );
}

function getActivityIcon(type: string) {
  switch (type.toLowerCase()) {
    case 'transport':
    case 'flight':
      return <Plane className="h-4 w-4 text-primary" />;
    case 'train':
      return <Train className="h-4 w-4 text-primary" />;
    case 'accommodation':
      return <Bed className="h-4 w-4 text-secondary" />;
    case 'dining':
    case 'food':
      return <UtensilsCrossed className="h-4 w-4 text-accent" />;
    case 'sightseeing':
    case 'cultural':
      return <MapPin className="h-4 w-4 text-accent" />;
    case 'nature':
      return <Mountain className="h-4 w-4 text-secondary" />;
    default:
      return <Clock className="h-4 w-4 text-muted-foreground" />;
  }
}
