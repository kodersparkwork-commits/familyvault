import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Camera, Users, Shield, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { api } from "@/lib/api";

const Landing = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    setIsAuthenticated(api.isAuthenticated());
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      {/* Hero Section */}
      <section className="relative overflow-hidden flex-1">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />
        <div className="container relative mx-auto px-4 py-20 md:py-32">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 flex justify-center animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <div className="rounded-full bg-primary/10 p-4 animate-pulse">
                <Camera className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
              Your Family's Photo Vault
            </h1>
            <p className="mb-8 text-lg text-muted-foreground md:text-xl animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
              Store, organize, and share your precious family memories securely. One account for the entire family.
            </p>
            {!isAuthenticated && (
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
                <Button asChild size="lg" className="shadow-lg hover:shadow-xl transition-shadow">
                  <Link to="/register">Get Started</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="shadow-lg hover:shadow-xl transition-shadow">
                  <Link to="/login">Sign In</Link>
                </Button>
              </div>
            )}
            {isAuthenticated && (
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
                <Button asChild size="lg" className="shadow-lg hover:shadow-xl transition-shadow">
                  <Link to="/dashboard">Go to Dashboard</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Why Choose FamilyVault?</h2>
            <p className="text-muted-foreground">Everything you need to preserve your family memories</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-lg border bg-card p-6 shadow-sm transition-all hover:shadow-lg hover:scale-105 hover:border-primary/50">
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Family Access</h3>
              <p className="text-muted-foreground">
                All family members can access photos using the same login credentials. No separate accounts needed.
              </p>
            </div>
            <div className="rounded-lg border bg-card p-6 shadow-sm transition-all hover:shadow-lg hover:scale-105 hover:border-primary/50">
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Secure Storage</h3>
              <p className="text-muted-foreground">
                Your photos are stored securely with enterprise-grade encryption. Purchase storage starting at ₹100/GB.
              </p>
            </div>
            <div className="rounded-lg border bg-card p-6 shadow-sm transition-all hover:shadow-lg hover:scale-105 hover:border-primary/50">
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                <Sparkles className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Event Organization</h3>
              <p className="text-muted-foreground">
                Organize photos by events - weddings, birthdays, anniversaries, festivals, and more.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!isAuthenticated && (
        <section className="border-t bg-muted/50 py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="mb-4 text-3xl font-bold">Ready to Get Started?</h2>
            <p className="mb-8 text-muted-foreground">
              Create your family vault today and keep your memories safe forever
            </p>
            <Button asChild size="lg" className="shadow-lg hover:shadow-xl transition-shadow">
              <Link to="/register">Create Your Vault</Link>
            </Button>
          </div>
        </section>
      )}
      <Footer />
    </div>
  );
};

export default Landing;