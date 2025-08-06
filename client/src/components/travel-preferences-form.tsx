import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { travelPreferencesSchema, type TravelPreferences } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Wand2, MapPin, Minus, Plus } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface TravelPreferencesFormProps {
  onSubmit: (data: TravelPreferences) => void;
  isLoading?: boolean;
  error?: string;
}

const interests = [
  { id: "culture", label: "Culture & History" },
  { id: "adventure", label: "Adventure" },
  { id: "food", label: "Food & Dining" },
  { id: "nature", label: "Nature & Wildlife" },
  { id: "shopping", label: "Shopping" },
  { id: "nightlife", label: "Nightlife" },
];

export default function TravelPreferencesForm({ onSubmit, isLoading, error }: TravelPreferencesFormProps) {
  const [adultsCount, setAdultsCount] = useState(1);
  const [childrenCount, setChildrenCount] = useState(0);

  const form = useForm<TravelPreferences>({
    resolver: zodResolver(travelPreferencesSchema),
    defaultValues: {
      destination: "",
      departureDate: "",
      returnDate: "",
      budget: "",
      adults: 1,
      children: 0,
      interests: [],
      accommodation: "",
      travelStyle: "",
    },
  });

  const handleSubmit = (data: TravelPreferences) => {
    onSubmit({ ...data, adults: adultsCount, children: childrenCount });
  };

  const adjustCount = (type: "adults" | "children", delta: number) => {
    if (type === "adults") {
      const newCount = Math.max(1, adultsCount + delta);
      setAdultsCount(newCount);
      form.setValue("adults", newCount);
    } else {
      const newCount = Math.max(0, childrenCount + delta);
      setChildrenCount(newCount);
      form.setValue("children", newCount);
    }
  };

  return (
    <Card className="max-w-4xl mx-auto">
      <CardContent className="p-8">
        {error && (
          <Alert className="mb-6" variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <FormField
                control={form.control}
                name="destination"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-semibold">Where do you want to go?</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          {...field}
                          placeholder="Enter destination or 'Surprise me!'"
                          className="pl-10"
                        />
                        <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="departureDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold">Departure Date</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="returnDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-semibold">Return Date</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <FormField
                control={form.control}
                name="budget"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-semibold">Budget Range</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your budget" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="budget">$500 - $1,500 (Budget)</SelectItem>
                        <SelectItem value="moderate">$1,500 - $3,500 (Moderate)</SelectItem>
                        <SelectItem value="luxury">$3,500 - $7,500 (Luxury)</SelectItem>
                        <SelectItem value="premium">$7,500+ (Premium)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <div>
                <Label className="text-sm font-semibold">Travelers</Label>
                <div className="grid grid-cols-2 gap-4 mt-2">
                  <div className="flex items-center justify-between p-3 border rounded-xl">
                    <span className="text-sm">Adults</span>
                    <div className="flex items-center space-x-2">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        className="h-8 w-8 p-0"
                        onClick={() => adjustCount("adults", -1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center">{adultsCount}</span>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        className="h-8 w-8 p-0"
                        onClick={() => adjustCount("adults", 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-xl">
                    <span className="text-sm">Children</span>
                    <div className="flex items-center space-x-2">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        className="h-8 w-8 p-0"
                        onClick={() => adjustCount("children", -1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center">{childrenCount}</span>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        className="h-8 w-8 p-0"
                        onClick={() => adjustCount("children", 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <FormField
                control={form.control}
                name="interests"
                render={() => (
                  <FormItem>
                    <FormLabel className="text-sm font-semibold mb-4">Travel Interests</FormLabel>
                    <div className="grid grid-cols-2 gap-3">
                      {interests.map((interest) => (
                        <FormField
                          key={interest.id}
                          control={form.control}
                          name="interests"
                          render={({ field }) => (
                            <FormItem>
                              <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted cursor-pointer transition-colors">
                                <FormControl>
                                  <Checkbox
                                    checked={field.value?.includes(interest.id)}
                                    onCheckedChange={(checked) => {
                                      const currentValue = field.value || [];
                                      const newValue = checked
                                        ? [...currentValue, interest.id]
                                        : currentValue.filter((value) => value !== interest.id);
                                      field.onChange(newValue);
                                    }}
                                  />
                                </FormControl>
                                <Label className="text-sm cursor-pointer">{interest.label}</Label>
                              </div>
                            </FormItem>
                          )}
                        />
                      ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="accommodation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-semibold mb-4">Accommodation Preference</FormLabel>
                    <FormControl>
                      <RadioGroup onValueChange={field.onChange} value={field.value} className="space-y-2">
                        <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted cursor-pointer transition-colors">
                          <RadioGroupItem value="hotel" id="hotel" />
                          <div className="flex-1">
                            <Label htmlFor="hotel" className="font-medium text-sm cursor-pointer">Hotels</Label>
                            <div className="text-xs text-muted-foreground">Full service with amenities</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted cursor-pointer transition-colors">
                          <RadioGroupItem value="airbnb" id="airbnb" />
                          <div className="flex-1">
                            <Label htmlFor="airbnb" className="font-medium text-sm cursor-pointer">Vacation Rentals</Label>
                            <div className="text-xs text-muted-foreground">More space and local experience</div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted cursor-pointer transition-colors">
                          <RadioGroupItem value="mixed" id="mixed" />
                          <div className="flex-1">
                            <Label htmlFor="mixed" className="font-medium text-sm cursor-pointer">Mixed</Label>
                            <div className="text-xs text-muted-foreground">AI will choose the best options</div>
                          </div>
                        </div>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="travelStyle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-semibold">Travel Style Priority</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select priority" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="eco-friendly">Eco-Friendly Travel</SelectItem>
                        <SelectItem value="fastest">Fastest Routes</SelectItem>
                        <SelectItem value="budget">Most Cost-Effective</SelectItem>
                        <SelectItem value="comfort">Maximum Comfort</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <div className="md:col-span-2 text-center pt-4">
              <Button
                type="submit"
                size="lg"
                disabled={isLoading}
                className="bg-primary hover:bg-primary/90 font-semibold px-12 py-4 rounded-xl transition-all transform hover:scale-105 shadow-lg"
              >
                {isLoading ? (
                  <>
                    <div className="spinner mr-2" />
                    Generating Your Trip...
                  </>
                ) : (
                  <>
                    <Wand2 className="mr-2 h-5 w-5" />
                    Generate My Perfect Trip
                  </>
                )}
              </Button>
              <p className="text-xs text-muted-foreground mt-2">
                Our AI will create a personalized itinerary in seconds
              </p>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
