import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { 
  CheckCircle, 
  CreditCard, 
  User, 
  Shield, 
  Wand2, 
  FileText,
  Info,
  IdCard
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface BookingInterfaceProps {
  trip: any;
}

export default function BookingInterface({ trip }: BookingInterfaceProps) {
  const [saveCard, setSaveCard] = useState(false);
  const { toast } = useToast();
  const { itinerary } = trip;

  const bookingMutation = useMutation({
    mutationFn: async (components: string[]) => {
      const response = await apiRequest("POST", "/api/bookings", {
        tripId: trip.id,
        components
      });
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Booking Confirmed!",
        description: `Your trip has been booked. Confirmation: ${data.confirmationNumber}`,
      });
    },
    onError: (error) => {
      toast({
        title: "Booking Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleBooking = () => {
    bookingMutation.mutate(["flights", "accommodations", "activities"]);
  };

  if (!itinerary) {
    return null;
  }

  const { overview, flights, accommodations, transportation } = itinerary;
  const totalCost = overview.totalCost;
  const budgetOverage = totalCost - getBudgetMax(trip.budget);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-bold text-3xl md:text-4xl text-foreground mb-4">
            Ready to Book?
          </h2>
          <p className="text-xl text-muted-foreground">
            Our AI has found the best deals and will handle all bookings automatically
          </p>
        </div>
        
        <Card className="hero-gradient text-white mb-8">
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="font-semibold text-2xl mb-4">Autonomous Booking Ready</h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <CheckCircle className="text-secondary mr-3 h-5 w-5" />
                    <span>All flights verified and available</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="text-secondary mr-3 h-5 w-5" />
                    <span>Hotels confirmed with best rates</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="text-secondary mr-3 h-5 w-5" />
                    <span>Activities pre-reserved</span>
                  </div>
                  <div className="flex items-center">
                    <Shield className="text-secondary mr-3 h-5 w-5" />
                    <span>Travel insurance included</span>
                  </div>
                </div>
              </div>
              
              <Card className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardHeader>
                  <CardTitle className="text-white">Booking Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span>Flights ({trip.adults + trip.children} passengers)</span>
                      <span>${flights.outbound.price + flights.return.price}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Hotels ({overview.duration} nights)</span>
                      <span>${accommodations.reduce((total: number, acc: any) => 
                        total + (acc.pricePerNight * acc.nights), 0)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Activities & Transport</span>
                      <span>${transportation.totalCost}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Travel Insurance</span>
                      <span>$120</span>
                    </div>
                    <Separator className="bg-white/20" />
                    <div className="flex justify-between font-semibold text-lg">
                      <span>Total</span>
                      <span>${totalCost}</span>
                    </div>
                    {budgetOverage > 0 && (
                      <div className="text-center text-accent">
                        <Info className="mr-1 h-4 w-4 inline" />
                        <span className="text-xs">
                          ${budgetOverage} over budget - AI suggests cost optimizations
                        </span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
        
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <Card className="bg-travel-neutral-50">
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="mr-2 h-5 w-5" />
                Payment Method
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Card className="bg-white border-border">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <CreditCard className="text-primary text-lg mr-3" />
                      <div>
                        <div className="font-medium">•••• 4242</div>
                        <div className="text-xs text-muted-foreground">Expires 12/27</div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Change</Button>
                  </div>
                </CardContent>
              </Card>
              
              <div className="flex items-center space-x-2">
                <Checkbox 
                  id="save-card" 
                  checked={saveCard}
                  onCheckedChange={(checked) => setSaveCard(checked as boolean)}
                />
                <Label htmlFor="save-card" className="text-sm">
                  Save for future bookings
                </Label>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-travel-neutral-50">
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="mr-2 h-5 w-5" />
                Traveler Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Card className="bg-white border-border">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <User className="text-primary text-lg mr-3" />
                      <div>
                        <div className="font-medium">John & Jane Smith</div>
                        <div className="text-xs text-muted-foreground">Passports verified</div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">Edit</Button>
                  </div>
                </CardContent>
              </Card>
              
              <Alert className="bg-secondary/10 border-secondary/20">
                <IdCard className="h-4 w-4 text-secondary" />
                <AlertDescription>
                  <div className="font-medium text-secondary mb-1">Visa Status</div>
                  <div className="text-xs text-muted-foreground">
                    No visa required for US citizens visiting {overview.destination} for tourism (up to 90 days)
                  </div>
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </div>
        
        <div className="text-center">
          <Button 
            size="lg"
            onClick={handleBooking}
            disabled={bookingMutation.isPending}
            className="bg-secondary hover:bg-secondary/90 text-white font-semibold px-12 py-4 rounded-xl transition-all transform hover:scale-105 shadow-lg mr-4"
          >
            {bookingMutation.isPending ? (
              <>
                <div className="spinner mr-2" />
                Processing Booking...
              </>
            ) : (
              <>
                <Wand2 className="mr-2 h-5 w-5" />
                Book Everything Automatically
              </>
            )}
          </Button>
          <Button 
            variant="outline"
            size="lg"
            className="font-semibold px-8 py-4 rounded-xl"
          >
            <FileText className="mr-2 h-4 w-4" />
            Review Details First
          </Button>
          <p className="text-xs text-muted-foreground mt-3">
            Fully refundable for 24 hours • Secure booking with encryption
          </p>
        </div>
      </div>
    </section>
  );
}

function getBudgetMax(budget: string): number {
  const budgetRanges: Record<string, number> = {
    budget: 1500,
    moderate: 3500,
    luxury: 7500,
    premium: 15000,
  };
  return budgetRanges[budget] || 3500;
}
