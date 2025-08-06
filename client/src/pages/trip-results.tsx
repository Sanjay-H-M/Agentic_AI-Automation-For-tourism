import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import Header from "../components/header";
import Footer from "../components/footer";
import AIGeneratedItinerary from "../components/ai-generated-itinerary";
import BookingInterface from "../components/booking-interface";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2, AlertCircle } from "lucide-react";

export default function TripResults() {
  const [match, params] = useRoute("/trip/:id");
  const tripId = params?.id;

  const { data: trip, isLoading, error } = useQuery({
    queryKey: ["/api/trips", tripId],
    enabled: !!tripId,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="max-w-2xl mx-auto">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center justify-center py-12">
                  <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Loading Your Trip</h3>
                  <p className="text-muted-foreground text-center">
                    Retrieving your personalized itinerary...
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !trip) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="max-w-2xl mx-auto">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center justify-center py-12">
                  <AlertCircle className="h-12 w-12 text-destructive mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Trip Not Found</h3>
                  <p className="text-muted-foreground text-center">
                    The trip you're looking for doesn't exist or has been removed.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <AIGeneratedItinerary trip={trip} />
        <BookingInterface trip={trip} />
      </main>
      
      <Footer />
    </div>
  );
}
