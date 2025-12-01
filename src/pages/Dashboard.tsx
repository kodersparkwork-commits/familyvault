import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, Profile } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { HardDrive, Upload, Images, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Dashboard = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuthAndLoadProfile();
  }, []);

  const checkAuthAndLoadProfile = async () => {
    if (!api.isAuthenticated()) {
      navigate("/login");
      return;
    }

    loadProfile();
  };

  const loadProfile = async () => {
    try {
      const data = await api.getProfile();
      setProfile(data);
    } catch (error: any) {
      console.error("Dashboard error:", error);
      const errorMessage = error.message || "Failed to load profile";
      
      if (errorMessage.includes("token") || errorMessage.includes("401") || errorMessage.includes("No token")) {
        toast.error("Please login again");
        api.logout();
        navigate("/login");
      } else {
        toast.error(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
            <p className="mt-4 text-muted-foreground">Loading...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const totalStorageMB = (profile?.total_storage_gb || 0) * 1024;
  const usedStorageMB = profile?.used_storage_mb || 0;
  const remainingStorageMB = totalStorageMB - usedStorageMB;
  const usagePercentage = totalStorageMB > 0 ? (usedStorageMB / totalStorageMB) * 100 : 0;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <div className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="mb-2 text-3xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Dashboard
          </h2>
          <p className="text-muted-foreground">Manage your family photos and storage</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Storage Info Card */}
          <Card className="md:col-span-3">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HardDrive className="h-5 w-5" />
                Storage Overview
              </CardTitle>
              <CardDescription>
                Track your storage usage and remaining space
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span>Used: {usedStorageMB.toFixed(2)} MB</span>
                  <span>Total: {totalStorageMB.toFixed(2)} MB</span>
                </div>
                <Progress value={usagePercentage} className="h-2" />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border bg-card p-4">
                  <p className="text-sm text-muted-foreground">Total Storage</p>
                  <p className="text-2xl font-bold">{profile?.total_storage_gb || 0} GB</p>
                </div>
                <div className="rounded-lg border bg-card p-4">
                  <p className="text-sm text-muted-foreground">Used Storage</p>
                  <p className="text-2xl font-bold">{usedStorageMB.toFixed(0)} MB</p>
                </div>
                <div className="rounded-lg border bg-card p-4">
                  <p className="text-sm text-muted-foreground">Remaining</p>
                  <p className="text-2xl font-bold">{remainingStorageMB.toFixed(0)} MB</p>
                </div>
              </div>
              {totalStorageMB === 0 && (
                <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4">
                  <p className="text-sm font-medium text-destructive">
                    No storage purchased yet. Please purchase storage to start uploading photos.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Action Cards */}
          <Card className="transition-shadow hover:shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5 text-primary" />
                Upload Photos
              </CardTitle>
              <CardDescription>Add new photos to your vault</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full" disabled={totalStorageMB === 0}>
                <Link to="/upload">Upload Photos</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="transition-shadow hover:shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Images className="h-5 w-5 text-primary" />
                View Gallery
              </CardTitle>
              <CardDescription>Browse your photo collection</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="outline" className="w-full">
                <Link to="/gallery">View Gallery</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="transition-shadow hover:shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5 text-primary" />
                Buy Storage
              </CardTitle>
              <CardDescription>Purchase additional storage space</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="secondary" className="w-full">
                <Link to="/storage-purchase">Purchase Storage</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Dashboard;