import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AIAssistant } from "@/components/AIAssistant";
import { Search, MapPin, Calendar, Tractor, Star, Phone } from "lucide-react";
import { toast } from "@/hooks/use-toast";

const equipment = [
  { id: 1, name: "John Deere Tractor", type: "Tractor", pricePerDay: 2500, location: "Vijayawada", rating: 4.8, owner: "Ram Farms", available: true, image: "🚜" },
  { id: 2, name: "Harvester Combine", type: "Harvester", pricePerDay: 4500, location: "Guntur", rating: 4.7, owner: "Agri Rentals", available: true, image: "🌾" },
  { id: 3, name: "Seed Drill Machine", type: "Seeder", pricePerDay: 1200, location: "Vijayawada", rating: 4.5, owner: "Kisan Equipment", available: false, image: "🛠️" },
  { id: 4, name: "Rotavator", type: "Tillage", pricePerDay: 1800, location: "Krishna", rating: 4.9, owner: "Modern Farms", available: true, image: "⚙️" },
  { id: 5, name: "Sprayer Machine", type: "Sprayer", pricePerDay: 800, location: "Guntur", rating: 4.6, owner: "SprayTech", available: true, image: "💨" },
  { id: 6, name: "Power Tiller", type: "Tiller", pricePerDay: 1500, location: "Prakasam", rating: 4.7, owner: "TillMaster", available: true, image: "🔧" },
];

const Rentals = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("all");

  const locations = ["all", ...new Set(equipment.map(e => e.location))];

  const filteredEquipment = equipment.filter(e => {
    const matchesSearch = e.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLocation = selectedLocation === "all" || e.location === selectedLocation;
    return matchesSearch && matchesLocation;
  });

  const handleBook = (item: typeof equipment[0]) => {
    toast({ 
      title: "Booking Request Sent!", 
      description: `Request sent for ${item.name}. Owner will contact you soon.` 
    });
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />
      
      <main className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-display font-bold text-foreground mb-2">
            Equipment Rentals
          </h1>
          <p className="text-muted-foreground">
            Rent machinery from nearby providers
          </p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search equipment..."
              className="pl-10"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {locations.map((loc) => (
              <Button
                key={loc}
                variant={selectedLocation === loc ? "default" : "outline"}
                onClick={() => setSelectedLocation(loc)}
                className="whitespace-nowrap capitalize"
              >
                <MapPin className="w-4 h-4 mr-2" />
                {loc === "all" ? "All Locations" : loc}
              </Button>
            ))}
          </div>
        </div>

        {/* Equipment Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEquipment.map((item) => (
            <div key={item.id} className="glass-card rounded-2xl p-6">
              <div className="text-6xl text-center mb-4">{item.image}</div>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-semibold text-foreground text-lg">{item.name}</h3>
                  <p className="text-sm text-primary">{item.type}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  item.available ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                }`}>
                  {item.available ? "Available" : "Booked"}
                </span>
              </div>
              
              <div className="space-y-2 mb-4 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="w-4 h-4" /> {item.location}
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Star className="w-4 h-4 text-amber-500" /> {item.rating} • {item.owner}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <span className="text-2xl font-bold text-primary">₹{item.pricePerDay}</span>
                  <span className="text-sm text-muted-foreground">/day</span>
                </div>
                <Button 
                  onClick={() => handleBook(item)}
                  disabled={!item.available}
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Book Now
                </Button>
              </div>
            </div>
          ))}
        </div>

        {filteredEquipment.length === 0 && (
          <div className="text-center py-12">
            <Tractor className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No equipment found</p>
          </div>
        )}
      </main>

      <AIAssistant />
    </div>
  );
};

export default Rentals;
