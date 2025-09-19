import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Plus } from "lucide-react";

const AddIntake = () => {
  const navigate = useNavigate();
  
  const [data] = useState([
    { name: "Dhruv", beers: 49, mixedDrinks: 19, shots: 19, total: 87, sendMeter: "☢️ Nuclear Send" },
    { name: "Yoon", beers: 33, mixedDrinks: 17, shots: 6, total: 56, sendMeter: "🍻 Super Sendy" },
    { name: "Aryan", beers: 22, mixedDrinks: 6, shots: 0, total: 28, sendMeter: "🧊 Chill Send" },
    { name: "Leo", beers: 24, mixedDrinks: 21, shots: 1, total: 46, sendMeter: "🍻 Super Sendy" },
    { name: "Cole", beers: 6, mixedDrinks: 2, shots: 3, total: 11, sendMeter: "😴 Bum Bitch" },
    { name: "FreeLoaders", beers: 12, mixedDrinks: 15, shots: 25, total: 52, sendMeter: "🍻 Super Sendy" },
  ]);

  const [selectedPerson, setSelectedPerson] = useState("");
  const [beers, setBeers] = useState("");
  const [mixedDrinks, setMixedDrinks] = useState("");
  const [shots, setShots] = useState("");

  const handleAddDrinks = () => {
    if (!selectedPerson || (!beers && !mixedDrinks && !shots)) return;

    const newBeers = parseInt(beers) || 0;
    const newMixedDrinks = parseInt(mixedDrinks) || 0;
    const newShots = parseInt(shots) || 0;

    // Here you would typically save to a database or update global state
    console.log(`Added to ${selectedPerson}: ${newBeers} beers, ${newMixedDrinks} mixed drinks, ${newShots} shots`);
    
    // Reset form
    setSelectedPerson("");
    setBeers("");
    setMixedDrinks("");
    setShots("");
    
    // Show success message (you could use a toast here)
    alert(`Successfully added drinks for ${selectedPerson}!`);
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-2xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button 
            variant="outline" 
            onClick={() => navigate("/")}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Button>
          <h1 className="text-4xl font-bold bg-gradient-animated bg-clip-text text-transparent animate-beer-flow bg-[length:200%_200%]">
            🍺 Add Alcohol Intake
          </h1>
        </div>

        {/* Input Form */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center">Log Your Drinks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="person">Select Person</Label>
                <Select value={selectedPerson} onValueChange={setSelectedPerson}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose who's drinking..." />
                  </SelectTrigger>
                  <SelectContent>
                    {data.map((person) => (
                      <SelectItem key={person.name} value={person.name}>
                        {person.name} - {person.sendMeter}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="beers">🍺 Beers</Label>
                  <Input
                    id="beers"
                    type="number"
                    placeholder="0"
                    value={beers}
                    onChange={(e) => setBeers(e.target.value)}
                    min="0"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="mixedDrinks">🍹 Mixed Drinks</Label>
                  <Input
                    id="mixedDrinks"
                    type="number"
                    placeholder="0"
                    value={mixedDrinks}
                    onChange={(e) => setMixedDrinks(e.target.value)}
                    min="0"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="shots">🥃 Shots</Label>
                  <Input
                    id="shots"
                    type="number"
                    placeholder="0"
                    value={shots}
                    onChange={(e) => setShots(e.target.value)}
                    min="0"
                  />
                </div>
              </div>
              
              <div className="flex justify-center">
                <Button 
                  onClick={handleAddDrinks} 
                  className="flex items-center gap-2 px-8 py-3 text-lg"
                  size="lg"
                >
                  <Plus className="h-5 w-5" />
                  Add Drinks
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Current Stats Preview */}
        {selectedPerson && (
          <Card>
            <CardHeader>
              <CardTitle className="text-xl text-center">
                {selectedPerson}'s Current Stats
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="space-y-1">
                  <div className="text-2xl font-bold text-primary">🍺</div>
                  <div className="text-sm text-muted-foreground">Beers</div>
                  <div className="text-lg font-semibold">
                    {data.find(p => p.name === selectedPerson)?.beers || 0}
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-bold text-primary">🍹</div>
                  <div className="text-sm text-muted-foreground">Mixed</div>
                  <div className="text-lg font-semibold">
                    {data.find(p => p.name === selectedPerson)?.mixedDrinks || 0}
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-bold text-primary">🥃</div>
                  <div className="text-sm text-muted-foreground">Shots</div>
                  <div className="text-lg font-semibold">
                    {data.find(p => p.name === selectedPerson)?.shots || 0}
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-bold text-primary">📊</div>
                  <div className="text-sm text-muted-foreground">Total</div>
                  <div className="text-lg font-semibold">
                    {data.find(p => p.name === selectedPerson)?.total || 0}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default AddIntake;
