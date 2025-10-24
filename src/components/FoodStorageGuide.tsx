import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Thermometer, Clock, Package } from "lucide-react";

const storageData = {
  fruits: [
    { name: "Apples", temp: "32-40°F", duration: "1-2 months", location: "Refrigerator crisper", tip: "Keep away from other produce" },
    { name: "Bananas", temp: "Room temp", duration: "5-7 days", location: "Counter", tip: "Separate from bunch to slow ripening" },
    { name: "Berries", temp: "32-34°F", duration: "3-7 days", location: "Refrigerator", tip: "Don't wash until ready to eat" },
    { name: "Citrus", temp: "38-48°F", duration: "2-4 weeks", location: "Refrigerator", tip: "Can be stored at room temp for 1 week" },
  ],
  vegetables: [
    { name: "Leafy Greens", temp: "32-36°F", duration: "3-7 days", location: "Refrigerator crisper", tip: "Store in perforated bag" },
    { name: "Tomatoes", temp: "Room temp", duration: "3-5 days", location: "Counter", tip: "Refrigerate only when fully ripe" },
    { name: "Carrots", temp: "32-36°F", duration: "3-4 weeks", location: "Refrigerator", tip: "Remove tops before storing" },
    { name: "Potatoes", temp: "45-50°F", duration: "2-3 months", location: "Cool, dark place", tip: "Never refrigerate raw potatoes" },
  ],
  dairy: [
    { name: "Milk", temp: "32-40°F", duration: "5-7 days", location: "Back of fridge", tip: "Don't store in door" },
    { name: "Cheese (Hard)", temp: "35-40°F", duration: "3-4 weeks", location: "Refrigerator", tip: "Wrap in wax paper" },
    { name: "Yogurt", temp: "32-40°F", duration: "7-14 days", location: "Refrigerator", tip: "Keep sealed until use" },
    { name: "Butter", temp: "32-35°F", duration: "1-3 months", location: "Refrigerator", tip: "Can freeze for longer storage" },
  ],
  proteins: [
    { name: "Fresh Meat", temp: "28-32°F", duration: "1-2 days", location: "Bottom shelf", tip: "Use quickly or freeze" },
    { name: "Poultry", temp: "28-32°F", duration: "1-2 days", location: "Bottom shelf", tip: "Keep separate from other foods" },
    { name: "Fish", temp: "28-32°F", duration: "1-2 days", location: "Coldest part", tip: "Place on ice in container" },
    { name: "Eggs", temp: "33-40°F", duration: "3-5 weeks", location: "Main shelf", tip: "Keep in original carton" },
  ],
};

export function FoodStorageGuide() {
  const [activeTab, setActiveTab] = useState("fruits");

  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="mb-4">Interactive Food Storage Guide</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Proper storage can extend the life of your food by days or even weeks. Learn the optimal conditions for common foods.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-4 mb-8">
            <TabsTrigger value="fruits">Fruits</TabsTrigger>
            <TabsTrigger value="vegetables">Vegetables</TabsTrigger>
            <TabsTrigger value="dairy">Dairy</TabsTrigger>
            <TabsTrigger value="proteins">Proteins</TabsTrigger>
          </TabsList>

          {Object.entries(storageData).map(([category, items]) => (
            <TabsContent key={category} value={category} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                {items.map((item, index) => (
                  <Card key={index} className="p-5 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <h3>{item.name}</h3>
                      <Badge variant="outline" className="ml-2">
                        {item.duration}
                      </Badge>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                          <Thermometer className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <div className="text-muted-foreground text-xs">Temperature</div>
                          <div>{item.temp}</div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm">
                        <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center flex-shrink-0">
                          <Package className="w-4 h-4 text-purple-600" />
                        </div>
                        <div>
                          <div className="text-muted-foreground text-xs">Location</div>
                          <div>{item.location}</div>
                        </div>
                      </div>
                      
                      <div className="pt-2 border-t">
                        <div className="text-xs text-muted-foreground mb-1">💡 Pro Tip</div>
                        <div className="text-sm">{item.tip}</div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}
