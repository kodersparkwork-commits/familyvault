import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Camera, Shield, Users, Heart, Sparkles, Lock, Cloud, Archive } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { api } from "@/lib/api";

const About = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    setIsAuthenticated(api.isAuthenticated());
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 flex justify-center">
              <div className="rounded-full bg-primary/10 p-4">
                <Heart className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
              About FamilyVault
            </h1>
            <p className="text-lg text-muted-foreground md:text-xl">
              We believe that family memories are priceless treasures that should be preserved
              and shared for generations to come.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-3xl">Our Mission</CardTitle>
                <CardDescription className="text-base">
                  Preserving your family's legacy, one photo at a time
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p className="text-lg">
                  FamilyVault was born from a simple idea: every family deserves a safe, secure,
                  and organized way to preserve their precious memories. We understand that photos
                  capture moments that can never be recreated, and losing them would be devastating.
                </p>
                <p>
                  Our platform provides a comprehensive solution for families to store, organize,
                  and access their photos from anywhere, at any time. With enterprise-grade security
                  and an intuitive interface, we make it easy for everyone in your family to
                  contribute to and enjoy your shared memory vault.
                </p>
                <p>
                  Whether it's a wedding, birthday, anniversary, festival, or any special occasion,
                  FamilyVault helps you keep these moments organized and accessible for years to come.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold">Why Choose FamilyVault?</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="transition-all hover:shadow-lg hover:scale-105">
              <CardHeader>
                <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Secure Storage</CardTitle>
                <CardDescription>
                  Your photos are protected with enterprise-grade encryption and secure backups.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="transition-all hover:shadow-lg hover:scale-105">
              <CardHeader>
                <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Family Access</CardTitle>
                <CardDescription>
                  One account for the entire family. Everyone can access and contribute to your memory vault.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="transition-all hover:shadow-lg hover:scale-105">
              <CardHeader>
                <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Event Organization</CardTitle>
                <CardDescription>
                  Organize photos by events - weddings, birthdays, anniversaries, festivals, and more.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="transition-all hover:shadow-lg hover:scale-105">
              <CardHeader>
                <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                  <Cloud className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Cloud Backup</CardTitle>
                <CardDescription>
                  Never lose your memories. All photos are securely backed up in the cloud.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="transition-all hover:shadow-lg hover:scale-105">
              <CardHeader>
                <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                  <Lock className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Privacy First</CardTitle>
                <CardDescription>
                  Your family photos are private and secure. We never share your data with third parties.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="transition-all hover:shadow-lg hover:scale-105">
              <CardHeader>
                <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                  <Archive className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Easy Access</CardTitle>
                <CardDescription>
                  Access your photos from any device, anywhere in the world. Download and share with ease.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <Card>
              <CardHeader>
                <CardTitle className="text-3xl">Our Story</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p>
                  FamilyVault started when our founder lost years of family photos due to a hard drive
                  failure. Realizing how devastating it was to lose irreplaceable memories, we set out
                  to create a solution that would prevent this from happening to other families.
                </p>
                <p>
                  Today, FamilyVault serves thousands of families, helping them preserve and organize
                  their most precious moments. We're committed to continuously improving our platform
                  and adding features that make it easier for families to create and maintain their
                  digital memory vaults.
                </p>
                <p>
                  Join us in preserving your family's legacy. Start your vault today and ensure your
                  memories are safe for generations to come.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {!isAuthenticated && (
        <section className="border-t bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="mb-4 text-3xl font-bold">Ready to Start Your Family Vault?</h2>
            <p className="mb-8 text-muted-foreground">
              Join thousands of families preserving their memories with FamilyVault
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button asChild size="lg">
                <Link to="/register">Get Started Free</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/login">Sign In</Link>
              </Button>
            </div>
          </div>
        </section>
      )}
      <Footer />
    </div>
  );
};

export default About;

