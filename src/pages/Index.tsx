import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator 
} from "@/components/ui/dropdown-menu";
import { User, Settings, LogOut, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const [data] = useState([
    { name: "Dhruv", beers: 49, mixedDrinks: 19, shots: 19, total: 87, sendMeter: "☢️ Nuclear Send" },
    { name: "Yoon", beers: 33, mixedDrinks: 17, shots: 6, total: 56, sendMeter: "🍻 Super Sendy" },
    { name: "Aryan", beers: 22, mixedDrinks: 6, shots: 0, total: 28, sendMeter: "🧊 Chill Send" },
    { name: "Leo", beers: 24, mixedDrinks: 21, shots: 1, total: 46, sendMeter: "🍻 Super Sendy" },
    { name: "Cole", beers: 6, mixedDrinks: 2, shots: 3, total: 11, sendMeter: "😴 Bum Bitch" },
    { name: "FreeLoaders", beers: 12, mixedDrinks: 15, shots: 25, total: 52, sendMeter: "🍻 Super Sendy" },
  ]);

  const navigate = useNavigate();

  const getSendMeterColor = (meter: string) => {
    if (meter.includes("Nuclear")) return "bg-red-500";
    if (meter.includes("Super Sendy")) return "bg-yellow-500";
    if (meter.includes("Chill")) return "bg-blue-500";
    if (meter.includes("Bum")) return "bg-gray-500";
    return "bg-primary";
  };

  const handleMyAccount = () => {
    navigate("/MyAccount");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="border-b bg-card">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold bg-gradient-animated bg-clip-text text-transparent animate-beer-flow bg-[length:200%_200%]">
                🍺 BBB
              </h1>
            </div>
            
            <div className="flex items-center gap-4">
              <Button 
                onClick={() => navigate("/add-intake")}
                className="flex items-center gap-2"
              >
                🤙 I got sendy
              </Button>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button onClick={handleMyAccount} variant="outline" className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Account
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem className="flex items-center gap-2">
                    <Settings className="h-4 w-4" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="flex items-center gap-2 text-red-600">
                    <LogOut className="h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-6xl font-bold bg-gradient-animated bg-clip-text text-transparent mb-2 tracking-wider animate-beer-flow animate-bbb-glow bg-[length:200%_200%]">
              🍺 BillionBeerBoys
            </h1>
            <div className="flex justify-center gap-8 text-sm text-muted-foreground">
              <span>Send Start: Sept 3</span>
              <span>Last Updated: Sept 18</span>
            </div>
          </div>

          {/* Main Dashboard */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Data Table */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-center">Leaderboard</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-2 font-semibold">Name</th>
                        <th className="text-center p-2 font-semibold">Beers</th>
                        <th className="text-center p-2 font-semibold">Mixed Drinks</th>
                        <th className="text-center p-2 font-semibold">Shots</th>
                        <th className="text-center p-2 font-semibold">Total</th>
                        <th className="text-center p-2 font-semibold">Send Meter</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.map((person, index) => (
                        <tr key={index} className="border-b hover:bg-muted/50">
                          <td className="p-2 font-medium">{person.name}</td>
                          <td className="p-2 text-center">{person.beers}</td>
                          <td className="p-2 text-center">{person.mixedDrinks}</td>
                          <td className="p-2 text-center">{person.shots}</td>
                          <td className="p-2 text-center font-semibold">{person.total}</td>
                          <td className="p-2 text-center">
                            <Badge className={`${getSendMeterColor(person.sendMeter)} text-white`}>
                              {person.sendMeter}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Charts */}
            <div className="space-y-6">
              {/* Pie Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-center">Total Drinks Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col items-center space-y-4">
                    {/* Pie Chart Visual */}
                    <div className="relative w-48 h-48">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                        {data.map((person, index) => {
                          const total = data.reduce((sum, p) => sum + p.total, 0);
                          const percentage = (person.total / total) * 100;
                          const cumulativePercentage = data.slice(0, index).reduce((sum, p) => sum + (p.total / total) * 100, 0);
                          const colors = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#06b6d4", "#8b5cf6"];
                          
                          const radius = 40;
                          const circumference = 2 * Math.PI * radius;
                          const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`;
                          const strokeDashoffset = -(cumulativePercentage / 100) * circumference;
                          
                          return (
                            <circle
                              key={index}
                              cx="50"
                              cy="50"
                              r={radius}
                              fill="none"
                              stroke={colors[index]}
                              strokeWidth="20"
                              strokeDasharray={strokeDasharray}
                              strokeDashoffset={strokeDashoffset}
                              className="transition-all duration-300 hover:opacity-80"
                            />
                          );
                        })}
                      </svg>
                    </div>
                    
                    {/* Legend */}
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      {data.map((person, index) => {
                        const percentage = ((person.total / data.reduce((sum, p) => sum + p.total, 0)) * 100).toFixed(1);
                        const colors = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#06b6d4", "#8b5cf6"];
                        return (
                          <div key={index} className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full`} style={{backgroundColor: colors[index]}}></div>
                            <span>{person.name}: {percentage}%</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Bar Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg text-center">Drinks Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {data.slice(0, 5).map((person, index) => (
                      <div key={index} className="space-y-1">
                        <div className="text-sm font-medium">{person.name}</div>
                        <div className="flex gap-1">
                          <div className="bg-primary h-4 rounded" style={{width: `${(person.beers/50)*100}%`}}></div>
                          <div className="bg-primary/70 h-4 rounded" style={{width: `${(person.mixedDrinks/25)*100}%`}}></div>
                          <div className="bg-primary/40 h-4 rounded" style={{width: `${(person.shots/25)*100}%`}}></div>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Beers: {person.beers} | Mixed: {person.mixedDrinks} | Shots: {person.shots}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;