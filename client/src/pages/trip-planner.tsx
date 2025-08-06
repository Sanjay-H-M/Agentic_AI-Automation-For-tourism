import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { apiRequest } from "@/lib/queryClient";
import Header from "../components/header";
import Footer from "../components/footer";
import TravelPreferencesForm from "../components/travel-preferences-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

export default function TripPlanner() {
  const [, setLocation] = useLocation();
  
  const generateTripMutation = useMutation({
    mutationFn: async (preferences: any) => {
      const response = await apiRequest("POST", "/api/trips/generate", preferences);
      return response.json();
    },
    onSuccess: (data) => {
      setLocation(`/trip/${data.tripId}`);
    },
  });

  const handleFormSubmit = (preferences: any) => {
    generateTripMutation.mutate(preferences);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="py-16 bg-travel-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="font-bold text-4xl md:text-5xl text-foreground mb-4">
              Plan Your Perfect Trip
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our AI analyzes your preferences to create personalized travel experiences tailored just for you.
            </p>
          </div>
          
          {generateTripMutation.isPending ? (
            <Card className="max-w-2xl mx-auto">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center justify-center py-12">
                  <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Generating Your Perfect Trip</h3>
                  <p className="text-muted-foreground text-center">
                    Our AI is analyzing your preferences and creating a personalized itinerary...
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <TravelPreferencesForm 
              onSubmit={handleFormSubmit}
              isLoading={generateTripMutation.isPending}
              error={generateTripMutation.error?.message}
            />
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
