import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { 
  Refrigerator, 
  Share2, 
  ShoppingCart, 
  GraduationCap,
  Calendar,
  Recycle
} from "lucide-react";

const solutions = [
  {
    icon: Refrigerator,
    title: "Smart Storage Tips",
    description: "Learn how to properly store different types of food to maximize freshness and shelf life.",
    features: ["Temperature guides", "Shelf placement", "Container recommendations"],
    badge: "Essential",
    badgeVariant: "default" as const,
  },
  {
    icon: Calendar,
    title: "Expiry Tracker",
    description: "Never let food go bad again. Track expiration dates and get timely reminders before it's too late.",
    features: ["Auto notifications", "Inventory management", "Recipe suggestions"],
    badge: "Popular",
    badgeVariant: "secondary" as const,
  },
  {
    icon: Share2,
    title: "Food Sharing Network",
    description: "Connect with your community to share surplus food before it goes to waste.",
    features: ["Local connections", "Real-time matching", "Impact tracking"],
    badge: "Community",
    badgeVariant: "outline" as const,
  },
  {
    icon: ShoppingCart,
    title: "Reduced Price Marketplace",
    description: "Buy perfectly good food at reduced prices when it's nearing expiration dates.",
    features: ["Daily deals", "Local stores", "Save up to 70%"],
    badge: "Savings",
    badgeVariant: "secondary" as const,
  },
  {
    icon: GraduationCap,
    title: "Educational Resources",
    description: "Access guides, videos, and courses on reducing food waste in your daily life.",
    features: ["Expert tips", "Video tutorials", "Meal planning"],
    badge: "Learn",
    badgeVariant: "outline" as const,
  },
  {
    icon: Recycle,
    title: "Composting Guide",
    description: "Turn unavoidable food scraps into nutrient-rich compost for your garden or community.",
    features: ["Step-by-step guide", "What to compost", "DIY solutions"],
    badge: "Eco-Friendly",
    badgeVariant: "default" as const,
  },
];

export function SolutionsGrid() {
  return (
    <div className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="mb-4">Solutions That Make a Difference</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Multiple approaches to tackle food waste from production to consumption, empowering everyone to be part of the solution.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((solution, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-all hover:-translate-y-1">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <solution.icon className="w-6 h-6 text-emerald-600" />
                </div>
                <Badge variant={solution.badgeVariant}>{solution.badge}</Badge>
              </div>
              
              <h3 className="mb-3">{solution.title}</h3>
              <p className="text-muted-foreground mb-4">{solution.description}</p>
              
              <ul className="space-y-2 mb-6">
                {solution.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-600 mr-2"></div>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <Button variant="outline" className="w-full">
                Explore
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
