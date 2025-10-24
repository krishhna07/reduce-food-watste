import { Card } from "./ui/card";
import { TrendingDown, Droplet, Factory, Users } from "lucide-react";

const stats = [
  {
    icon: TrendingDown,
    value: "$940B",
    label: "Economic Loss Annually",
    description: "The global economic impact of food waste each year",
    color: "text-red-600",
    bgColor: "bg-red-50",
  },
  {
    icon: Droplet,
    value: "250km³",
    label: "Water Wasted",
    description: "Enough water to fill 100 million Olympic pools annually",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    icon: Factory,
    value: "3.3Gt",
    label: "CO₂ Emissions",
    description: "If food waste were a country, it would be the 3rd largest emitter",
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
  {
    icon: Users,
    value: "30-40%",
    label: "Food Supply Wasted",
    description: "Nearly half of all food produced never reaches a human stomach",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
];

export function StatsSection() {
  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="mb-4">The Impact of Food Waste</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Understanding the scale of the problem is the first step toward creating meaningful change in our food systems.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className={`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center mb-4`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className={`text-3xl mb-2 ${stat.color}`}>{stat.value}</div>
              <h3 className="mb-2">{stat.label}</h3>
              <p className="text-sm text-muted-foreground">{stat.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
