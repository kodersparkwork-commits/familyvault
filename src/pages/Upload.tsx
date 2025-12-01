import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { api, Profile } from "@/lib/api";
import { toast } from "sonner";
import { Loader2, Upload as UploadIcon } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Upload = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null);
  const [eventCategory, setEventCategory] = useState<string>("");
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    checkAuthAndLoadProfile();
  }, []);

  const checkAuthAndLoadProfile = async () => {
    if (!api.isAuthenticated()) {
      navigate("/login");
      return;
    }

    try {
      const data = await api.getProfile();
      setProfile(data);
    } catch (error: any) {
      toast.error("Failed to load profile");
      if (error.message.includes("token") || error.message.includes("401")) {
        navigate("/login");
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedFiles(e.target.files);
  };

  const handleUpload = async () => {
    if (!selectedFiles || selectedFiles.length === 0) {
      toast.error("Please select files to upload");
      return;
    }

    if (!eventCategory) {
      toast.error("Please select an event category");
      return;
    }

    setLoading(true);

    try {
      if (!api.isAuthenticated()) {
        navigate("/login");
        return;
      }

      const totalStorageMB = (profile?.total_storage_gb || 0) * 1024;
      const usedStorageMB = profile?.used_storage_mb || 0;
      const remainingStorageMB = totalStorageMB - usedStorageMB;

      // Calculate total file size
      const filesArray = Array.from(selectedFiles);
      let totalFileSizeMB = 0;
      filesArray.forEach(file => {
        totalFileSizeMB += file.size / (1024 * 1024);
      });

      if (totalFileSizeMB > remainingStorageMB) {
        toast.error("Not enough storage space. Please purchase more storage.");
        return;
      }

      await api.uploadPhotos(filesArray, eventCategory);
      toast.success(`Successfully uploaded ${selectedFiles.length} photo(s)!`);
      navigate("/dashboard");
    } catch (error: any) {
      toast.error(error.message || "Upload failed");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const totalStorageMB = (profile?.total_storage_gb || 0) * 1024;
  const usedStorageMB = profile?.used_storage_mb || 0;
  const remainingStorageMB = totalStorageMB - usedStorageMB;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1 container mx-auto flex items-center justify-center px-4 py-8">
        <Card className="w-full max-w-md shadow-lg border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UploadIcon className="h-5 w-5" />
              Upload Photos
            </CardTitle>
            <CardDescription>
              Upload your family photos organized by events
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="rounded-lg border bg-muted/50 p-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Available Storage:</span>
                <span className="font-medium">{remainingStorageMB.toFixed(2)} MB</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="event">Event Category</Label>
              <Select value={eventCategory} onValueChange={setEventCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select event type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="marriage">Marriage</SelectItem>
                  <SelectItem value="birthday">Birthday</SelectItem>
                  <SelectItem value="anniversary">Anniversary</SelectItem>
                  <SelectItem value="festival">Festival</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="files">Select Photos</Label>
              <Input
                id="files"
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileSelect}
                className="cursor-pointer"
              />
              {selectedFiles && (
                <p className="text-sm text-muted-foreground">
                  {selectedFiles.length} file(s) selected
                </p>
              )}
            </div>

            <Button
              onClick={handleUpload}
              className="w-full"
              disabled={loading || remainingStorageMB <= 0}
            >
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Upload Photos
            </Button>

            {remainingStorageMB <= 0 && (
              <p className="text-center text-sm text-destructive">
                No storage available. Please purchase more storage.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
};

export default Upload;