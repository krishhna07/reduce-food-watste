import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card } from "./ui/card";
import { ArrowRight, Mail, Smartphone, Globe } from "lucide-react";

export function CallToAction() {
  return (
    <div className="py-20 bg-gradient-to-br from-emerald-600 via-emerald-700 to-green-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-4xl lg:text-5xl mb-4 text-white">
            Start Making a Difference Today
          </h2>
          <p className="text-xl text-emerald-100">
            Join thousands of people who are reducing food waste and building a more sustainable future. Get started in minutes.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="p-8 bg-white/10 backdrop-blur-sm border-white/20">
            <div className="space-y-6">
              <div className="flex gap-3">
                <Input 
                  type="email" 
                  placeholder="Enter your email address"
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/60 focus:bg-white/30"
                />
                <Button size="lg" className="bg-white text-emerald-700 hover:bg-emerald-50 px-8">
                  Sign Up
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
              
              <div className="text-center text-sm text-emerald-100">
                Free to join • No credit card required • Cancel anytime
              </div>

              <div className="pt-6 border-t border-white/20">
                <div className="text-center text-sm text-emerald-100 mb-4">
                  Or download our app
                </div>
                <div className="flex flex-wrap gap-3 justify-center">
                  <Button variant="outline" className="bg-transparent border-white/30 text-white hover:bg-white/10">
                    <Smartphone className="mr-2 w-4 h-4" />
                    App Store
                  </Button>
                  <Button variant="outline" className="bg-transparent border-white/30 text-white hover:bg-white/10">
                    <Smartphone className="mr-2 w-4 h-4" />
                    Google Play
                  </Button>
                  <Button variant="outline" className="bg-transparent border-white/30 text-white hover:bg-white/10">
                    <Globe className="mr-2 w-4 h-4" />
                    Web App
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <div className="text-center">
              <div className="text-3xl mb-2">2 min</div>
              <div className="text-emerald-100">Setup time</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">100%</div>
              <div className="text-emerald-100">Free forever</div>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">24/7</div>
              <div className="text-emerald-100">Support available</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
