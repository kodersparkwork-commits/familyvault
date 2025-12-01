import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { api } from "@/lib/api";
import { toast } from "sonner";
import { Loader2, ShoppingCart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const StoragePurchase = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [storageGB, setStorageGB] = useState(1);

  useEffect(() => {
    if (!api.isAuthenticated()) {
      navigate("/login");
    }
  }, [navigate]);

  const pricePerGB = 100;
  const totalAmount = storageGB * pricePerGB;

  const handlePurchase = async () => {
    if (storageGB < 1) {
      toast.error("Minimum purchase is 1 GB");
      return;
    }

    setLoading(true);

    try {
      await api.purchaseStorage(storageGB);
      toast.success(`Successfully purchased ${storageGB} GB of storage!`);
      navigate("/dashboard");
    } catch (error: any) {
      toast.error(error.message || "Purchase failed");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1 container mx-auto flex items-center justify-center px-4 py-8">
        <Card className="w-full max-w-md shadow-lg border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Purchase Storage
            </CardTitle>
            <CardDescription>
              Buy storage space to start uploading your family photos
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="storage">Storage Amount (GB)</Label>
              <Input
                id="storage"
                type="number"
                min="1"
                value={storageGB}
                onChange={(e) => setStorageGB(parseInt(e.target.value) || 1)}
              />
              <p className="text-sm text-muted-foreground">
                Minimum purchase: 1 GB
              </p>
            </div>

            <div className="rounded-lg border bg-muted/50 p-4">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Price per GB:</span>
                <span className="font-medium">₹{pricePerGB}</span>
              </div>
              <div className="mt-2 flex justify-between">
                <span className="text-sm text-muted-foreground">Storage:</span>
                <span className="font-medium">{storageGB} GB</span>
              </div>
              <div className="mt-4 border-t pt-4">
                <div className="flex justify-between">
                  <span className="text-lg font-semibold">Total Amount:</span>
                  <span className="text-lg font-bold text-primary">₹{totalAmount}</span>
                </div>
              </div>
            </div>

            <Button
              onClick={handlePurchase}
              className="w-full"
              disabled={loading}
            >
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Complete Purchase
            </Button>

            <p className="text-center text-xs text-muted-foreground">
              Note: This is a demo. In production, Razorpay payment gateway will be integrated.
            </p>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
};

export default StoragePurchase;