import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { api, FamilyMember } from "@/lib/api";
import { toast } from "sonner";
import { Loader2, Plus, X, Edit2, Save, Trash2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface FamilyMemberForm extends FamilyMember {
  id: string;
  age: string | number;
  isEditing?: boolean;
}

const Profile = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    headOfFamily: "",
  });
  const [familyMembers, setFamilyMembers] = useState<FamilyMemberForm[]>([]);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    if (!api.isAuthenticated()) {
      navigate("/login");
      return;
    }

    try {
      const { user } = await api.getCurrentUser();
      setFormData({
        fullName: user.fullName || "",
        email: user.email || "",
        phone: user.phone || "",
        address: user.address || "",
        headOfFamily: user.headOfFamily || "",
      });
      
      if (user.familyMembers && user.familyMembers.length > 0) {
        setFamilyMembers(
          user.familyMembers.map((member, index) => ({
            ...member,
            id: member._id || `member-${index}`,
            age: member.age.toString(),
            isEditing: false,
          }))
        );
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to load profile");
      if (error.message?.includes("token") || error.message?.includes("401")) {
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  const addFamilyMember = () => {
    setFamilyMembers([
      ...familyMembers,
      { 
        id: Date.now().toString(), 
        name: "", 
        age: "", 
        relation: "",
        isEditing: true,
      },
    ]);
  };

  const removeFamilyMember = (id: string) => {
    setFamilyMembers(familyMembers.filter((member) => member.id !== id));
  };

  const updateFamilyMember = (id: string, field: string, value: string) => {
    setFamilyMembers(
      familyMembers.map((member) =>
        member.id === id ? { ...member, [field]: value } : member
      )
    );
  };

  const toggleEditMember = (id: string) => {
    setFamilyMembers(
      familyMembers.map((member) =>
        member.id === id 
          ? { ...member, isEditing: !member.isEditing } 
          : { ...member, isEditing: false }
      )
    );
  };

  const saveMemberEdit = (id: string) => {
    setFamilyMembers(
      familyMembers.map((member) =>
        member.id === id ? { ...member, isEditing: false } : member
      )
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const validMembers = familyMembers
        .filter((m) => m.name && m.age && m.relation)
        .map((m) => ({
          name: m.name,
          age: typeof m.age === 'string' ? parseInt(m.age) : m.age,
          relation: m.relation,
        }));

      await api.updateProfile({
        fullName: formData.fullName,
        phone: formData.phone,
        address: formData.address,
        headOfFamily: formData.headOfFamily,
        familyMembers: validMembers,
      });

      toast.success("Profile updated successfully!");
      // Reload profile to get updated data
      await loadProfile();
    } catch (error: any) {
      toast.error(error.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <div className="flex-1 container mx-auto px-4 py-8">
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-6 text-3xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Profile
          </h1>

          <form onSubmit={handleSubmit}>
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Update your personal details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    disabled
                    className="bg-muted"
                  />
                  <p className="text-xs text-muted-foreground">
                    Email cannot be changed
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({ ...formData, address: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="headOfFamily">Head of Family</Label>
                  <Input
                    id="headOfFamily"
                    value={formData.headOfFamily}
                    onChange={(e) =>
                      setFormData({ ...formData, headOfFamily: e.target.value })
                    }
                    required
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="mb-6">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Family Members</CardTitle>
                    <CardDescription>
                      Manage your family members list
                    </CardDescription>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addFamilyMember}
                    className="gap-2"
                  >
                    <Plus className="h-4 w-4" />
                    Add Member
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {familyMembers.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <p>No family members added yet.</p>
                    <p className="text-sm mt-2">
                      Click "Add Member" to add family members.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {familyMembers.map((member) => (
                      <Card key={member.id} className="p-4">
                        {member.isEditing ? (
                          <div className="space-y-4">
                            <div className="grid gap-4 sm:grid-cols-3">
                              <div className="space-y-2">
                                <Label>Name</Label>
                                <Input
                                  value={member.name}
                                  onChange={(e) =>
                                    updateFamilyMember(
                                      member.id,
                                      "name",
                                      e.target.value
                                    )
                                  }
                                  placeholder="Name"
                                  required
                                />
                              </div>
                              <div className="space-y-2">
                                <Label>Age</Label>
                                <Input
                                  type="number"
                                  value={member.age}
                                  onChange={(e) =>
                                    updateFamilyMember(
                                      member.id,
                                      "age",
                                      e.target.value
                                    )
                                  }
                                  placeholder="Age"
                                  min="0"
                                  required
                                />
                              </div>
                              <div className="space-y-2">
                                <Label>Relation</Label>
                                <Input
                                  value={member.relation}
                                  onChange={(e) =>
                                    updateFamilyMember(
                                      member.id,
                                      "relation",
                                      e.target.value
                                    )
                                  }
                                  placeholder="Relation"
                                  required
                                />
                              </div>
                            </div>
                            <div className="flex justify-end gap-2">
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => saveMemberEdit(member.id)}
                              >
                                Save
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">{member.name}</p>
                              <p className="text-sm text-muted-foreground">
                                Age: {member.age} | Relation: {member.relation}
                              </p>
                            </div>
                            <div className="flex gap-2">
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => toggleEditMember(member.id)}
                                className="gap-2"
                              >
                                <Edit2 className="h-4 w-4" />
                                Edit
                              </Button>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => removeFamilyMember(member.id)}
                                className="gap-2 text-destructive hover:text-destructive"
                              >
                                <Trash2 className="h-4 w-4" />
                                Remove
                              </Button>
                            </div>
                          </div>
                        )}
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="flex justify-end gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/dashboard")}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Save Changes
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Profile;

