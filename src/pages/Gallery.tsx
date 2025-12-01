import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { api, Photo } from "@/lib/api";
import { toast } from "sonner";
import { Download, Trash2, CheckSquare, Square } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Gallery = () => {
  const navigate = useNavigate();
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedPhotos, setSelectedPhotos] = useState<Set<string>>(new Set());
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const [photoUrls, setPhotoUrls] = useState<Record<string, string>>({});

  const checkAuthAndLoadPhotos = async () => {
    if (!api.isAuthenticated()) {
      navigate("/login");
      return;
    }

    loadPhotos();
  };

  const loadPhotos = async () => {
    try {
      const data = await api.getPhotos();
      setPhotos(data);
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Failed to load photos";
      toast.error(errorMessage);
      console.error(error);
      if (errorMessage.includes("token") || errorMessage.includes("401")) {
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuthAndLoadPhotos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Load photo URLs as blobs
  useEffect(() => {
    const loadPhotoUrls = async () => {
      if (photos.length === 0 || loading) return;
      
      const urls: Record<string, string> = {};
      for (const photo of photos) {
        try {
          const response = await fetch(api.getPhotoUrl(photo._id), {
            headers: {
              'Authorization': `Bearer ${localStorage.getItem('token')}`,
            },
          });
          if (response.ok) {
            const blob = await response.blob();
            urls[photo._id] = URL.createObjectURL(blob);
          }
        } catch (error) {
          console.error(`Failed to load photo ${photo._id}:`, error);
        }
      }
      setPhotoUrls(urls);
    };

    loadPhotoUrls();

    // Cleanup object URLs on unmount
    return () => {
      setPhotoUrls(prev => {
        Object.values(prev).forEach(url => URL.revokeObjectURL(url));
        return {};
      });
    };
  }, [photos, loading]);

  const downloadPhoto = async (photo: Photo) => {
    try {
      const response = await fetch(api.getPhotoUrl(photo._id), {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
      });

      if (!response.ok) throw new Error('Download failed');

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = photo.fileName;
      a.click();
      URL.revokeObjectURL(url);
    } catch (error: unknown) {
      toast.error("Failed to download photo");
      console.error(error);
    }
  };

  const togglePhotoSelection = (photoId: string) => {
    setSelectedPhotos((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(photoId)) {
        newSet.delete(photoId);
      } else {
        newSet.add(photoId);
      }
      return newSet;
    });
  };

  const toggleSelectAll = () => {
    if (selectedPhotos.size === filteredPhotos.length) {
      setSelectedPhotos(new Set());
    } else {
      setSelectedPhotos(new Set(filteredPhotos.map((p) => p._id)));
    }
  };

  const handleDeletePhotos = async () => {
    if (selectedPhotos.size === 0) return;

    setIsDeleting(true);
    try {
      const photoIds = Array.from(selectedPhotos);
      if (photoIds.length === 1) {
        await api.deletePhoto(photoIds[0]);
        toast.success("Photo deleted successfully");
      } else {
        const result = await api.deletePhotos(photoIds);
        toast.success(`${result.count} photos deleted successfully`);
      }

      // Remove deleted photos from state
      setPhotos((prev) => prev.filter((p) => !selectedPhotos.has(p._id)));
      
      // Clean up object URLs for deleted photos
      setPhotoUrls((prev) => {
        const newUrls = { ...prev };
        photoIds.forEach((id) => {
          if (newUrls[id]) {
            URL.revokeObjectURL(newUrls[id]);
            delete newUrls[id];
          }
        });
        return newUrls;
      });

      setSelectedPhotos(new Set());
      setIsDeleteDialogOpen(false);
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Failed to delete photos";
      toast.error(errorMessage);
      console.error(error);
    } finally {
      setIsDeleting(false);
    }
  };

  const filteredPhotos =
    selectedCategory === "all"
      ? photos
      : photos.filter((p) => p.eventCategory === selectedCategory);

  // Clear selection when category changes
  useEffect(() => {
    setSelectedPhotos(new Set());
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1 container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Photo Gallery
          </h1>
          {filteredPhotos.length > 0 && (
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={toggleSelectAll}
                className="gap-2"
              >
                {selectedPhotos.size === filteredPhotos.length ? (
                  <>
                    <CheckSquare className="h-4 w-4" />
                    Deselect All
                  </>
                ) : (
                  <>
                    <Square className="h-4 w-4" />
                    Select All
                  </>
                )}
              </Button>
              {selectedPhotos.size > 0 && (
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => setIsDeleteDialogOpen(true)}
                  className="gap-2"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete ({selectedPhotos.size})
                </Button>
              )}
            </div>
          )}
        </div>
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
          <TabsList className="mb-8">
            <TabsTrigger value="all">All Photos</TabsTrigger>
            <TabsTrigger value="marriage">Marriage</TabsTrigger>
            <TabsTrigger value="birthday">Birthday</TabsTrigger>
            <TabsTrigger value="anniversary">Anniversary</TabsTrigger>
            <TabsTrigger value="festival">Festival</TabsTrigger>
            <TabsTrigger value="other">Other</TabsTrigger>
          </TabsList>

          <TabsContent value={selectedCategory}>
            {loading ? (
              <p className="text-center text-muted-foreground">Loading photos...</p>
            ) : filteredPhotos.length === 0 ? (
              <Card>
                <CardContent className="flex min-h-[300px] items-center justify-center">
                  <p className="text-muted-foreground">
                    No photos in this category yet. Start uploading!
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {filteredPhotos.map((photo) => (
                  <Card 
                    key={photo._id} 
                    className={`overflow-hidden transition-all hover:shadow-lg hover:scale-105 ${
                      selectedPhotos.has(photo._id) ? 'ring-2 ring-primary' : ''
                    }`}
                  >
                    <div className="relative aspect-square overflow-hidden bg-muted">
                      <div className="absolute top-2 left-2 z-10">
                        <Checkbox
                          checked={selectedPhotos.has(photo._id)}
                          onCheckedChange={() => togglePhotoSelection(photo._id)}
                          className="bg-background/80 backdrop-blur-sm"
                        />
                      </div>
                      {photoUrls[photo._id] ? (
                        <img
                          src={photoUrls[photo._id]}
                          alt={photo.fileName}
                          className="h-full w-full object-cover transition-transform hover:scale-110"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = '/placeholder.svg';
                          }}
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-muted">
                          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-r-transparent"></div>
                        </div>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <p className="mb-2 truncate text-sm font-medium">
                        {photo.fileName}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-muted-foreground">
                          {new Date(photo.uploadedDate).toLocaleDateString()}
                        </span>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => downloadPhoto(photo)}
                          className="h-8 w-8 p-0"
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
      <Footer />

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Photos</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete {selectedPhotos.size} photo{selectedPhotos.size > 1 ? 's' : ''}? 
              This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsDeleteDialogOpen(false)}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeletePhotos}
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Gallery;