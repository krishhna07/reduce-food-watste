import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Heart, Users, Package, TreePine } from "lucide-react";

const impactMetrics = [
  {
    icon: Package,
    label: "Meals Rescued",
    value: "2.4M",
    description: "Food items saved from waste this year",
    progress: 68,
    color: "text-emerald-600",
  },
  {
    icon: Users,
    label: "Active Members",
    description: "People making a difference daily",
    value: "156K",
    progress: 82,
    color: "text-blue-600",
  },
  {
    icon: TreePine,
    label: "CO₂ Saved",
    value: "8,400 tons",
    description: "Carbon emissions prevented",
    progress: 56,
    color: "text-green-600",
  },
  {
    icon: Heart,
    label: "Families Helped",
    value: "43K",
    description: "Households receiving donated food",
    progress: 74,
    color: "text-rose-600",
  },
];

export function CommunityImpact() {
  return (
    <div className="py-16 bg-gradient-to-b from-emerald-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="mb-4">Our Community Impact</h2>
            <p className="text-muted-foreground mb-8">
              Together, we're building a movement that reduces waste, fights hunger, and protects our planet. Every action counts, and our community is proof that change is possible.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {impactMetrics.map((metric, index) => (
                <Card key={index} className="p-5">
                  <div className={`w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center mb-3`}>
                    <metric.icon className={`w-5 h-5 ${metric.color}`} />
                  </div>
                  <div className={`text-2xl mb-1 ${metric.color}`}>{metric.value}</div>
                  <div className="mb-2">{metric.label}</div>
                  <p className="text-sm text-muted-foreground mb-3">{metric.description}</p>
                  <Progress value={metric.progress} className="h-2" />
                </Card>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700">
                Join the Community
              </Button>
              <Button size="lg" variant="outline">
                View Success Stories
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-xl overflow-hidden shadow-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758522488162-e346cb6eb411?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBmb29kJTIwc2hhcmluZ3xlbnwxfHx8fDE3NjEyOTIxOTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Community food sharing"
                  className="w-full h-64 object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden shadow-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1633504785850-018cae02cb47?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwc3RvcmFnZSUyMGNvbnRhaW5lcnN8ZW58MXx8fHwxNzYxMjkxODQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Food storage"
                  className="w-full h-48 object-cover"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="rounded-xl overflow-hidden shadow-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1536703219213-0223580c76b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwd2FzdGUlMjBjb21wb3N0fGVufDF8fHx8MTc2MTI4OTgyNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Composting"
                  className="w-full h-48 object-cover"
                />
              </div>
              <Card className="p-6 bg-emerald-600 text-white">
                <div className="text-3xl mb-2">Join 156K+</div>
                <p>members reducing food waste together</p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
