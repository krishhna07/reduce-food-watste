import { Button } from "./ui/button";
import { ArrowRight, Leaf } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function HeroSection() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 rounded-full text-emerald-700">
              <Leaf className="w-4 h-4" />
              <span>Join the Movement</span>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl">
                Reduce Food Waste,
                <span className="block text-emerald-600">Feed the Future</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-xl">
                One-third of all food produced globally is wasted. Together, we can change this through better storage, smart sharing, and responsible consumption.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700">
                Get Started
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t">
              <div>
                <div className="text-3xl text-emerald-600">1.3B</div>
                <div className="text-sm text-muted-foreground">Tons wasted yearly</div>
              </div>
              <div>
                <div className="text-3xl text-emerald-600">828M</div>
                <div className="text-sm text-muted-foreground">People hungry</div>
              </div>
              <div>
                <div className="text-3xl text-emerald-600">8-10%</div>
                <div className="text-sm text-muted-foreground">Global emissions</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1609869882537-6a860e45a0d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBmb29kfGVufDF8fHx8MTc2MTIyNjQwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Fresh vegetables and produce"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-emerald-600 rounded-2xl -z-10"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-green-300 rounded-full -z-10"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
