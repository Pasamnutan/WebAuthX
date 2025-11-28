import { useState, useEffect } from "react";
import { 
  Globe, 
  Plus, 
  Pencil, 
  Trash2, 
  LayoutDashboard, 
  Users, 
  Settings, 
  LogOut, 
  BarChart3, 
  ShoppingBag,
  FileText,
  ExternalLink
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { apiRequest } from "@/lib/queryClient";
import type { Website } from "@shared/schema";

function SidebarItem({ icon: Icon, label, active = false, href = "#" }: { icon: any, label: string, active?: boolean, href?: string }) {
  return (
    <a href={href} className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
      <Icon className="size-4" />
      {label}
    </a>
  );
}

export default function Websites() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingWebsite, setEditingWebsite] = useState<Website | null>(null);
  
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    domain: "",
  });

  const { data: websites = [], isLoading } = useQuery<Website[]>({
    queryKey: ["/api/websites"],
    enabled: isAuthenticated,
  });

  const createMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return await apiRequest("POST", "/api/websites", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/websites"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
      toast({ title: "Success", description: "Website created successfully!" });
      setIsDialogOpen(false);
      resetForm();
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<typeof formData> }) => {
      return await apiRequest("PATCH", `/api/websites/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/websites"] });
      toast({ title: "Success", description: "Website updated successfully!" });
      setIsDialogOpen(false);
      setEditingWebsite(null);
      resetForm();
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      return await apiRequest("DELETE", `/api/websites/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/websites"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
      toast({ title: "Success", description: "Website deleted successfully!" });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const resetForm = () => {
    setFormData({ name: "", description: "", domain: "" });
  };

  const handleEdit = (website: Website) => {
    setEditingWebsite(website);
    setFormData({
      name: website.name,
      description: website.description || "",
      domain: website.domain || "",
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingWebsite) {
      updateMutation.mutate({ id: editingWebsite.id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      window.location.href = "/api/login";
    }
  }, [isAuthenticated, authLoading]);

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-muted/10">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-col border-r bg-background md:flex">
        <div className="flex h-16 items-center border-b px-6">
          <div className="flex items-center gap-2 font-bold text-lg">
            <div className="size-6 rounded bg-primary text-primary-foreground flex items-center justify-center text-xs">W</div>
            WebAuthX
          </div>
        </div>
        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-6">
          <div className="space-y-1">
            <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Overview</p>
            <SidebarItem icon={LayoutDashboard} label="Dashboard" href="/" />
            <SidebarItem icon={BarChart3} label="Analytics" />
            <SidebarItem icon={Users} label="Users & Roles" />
            <SidebarItem icon={ShoppingBag} label="Billing" />
          </div>
          
          <div className="space-y-1">
            <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Content</p>
            <SidebarItem icon={FileText} label="CMS" href="/cms" />
            <SidebarItem icon={Globe} label="Websites" active href="/websites" />
            <SidebarItem icon={LayoutDashboard} label="Website Builder" href="/builder" />
          </div>
          
          <div className="space-y-1">
            <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">System</p>
            <SidebarItem icon={Settings} label="Settings" />
          </div>
        </div>
        <div className="p-4 border-t">
          <SidebarItem icon={LogOut} label="Sign Out" href="/api/logout" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        <header className="flex h-16 items-center justify-between border-b bg-background px-6">
          <h1 className="text-xl font-semibold">My Websites</h1>
          <Dialog open={isDialogOpen} onOpenChange={(open) => {
            setIsDialogOpen(open);
            if (!open) {
              setEditingWebsite(null);
              resetForm();
            }
          }}>
            <DialogTrigger asChild>
              <Button data-testid="button-new-website">
                <Plus className="mr-2 size-4" />
                New Website
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editingWebsite ? "Edit Website" : "Create New Website"}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Website Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="My Awesome Website"
                    data-testid="input-website-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="A brief description of your website..."
                    data-testid="input-website-description"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="domain">Custom Domain (Optional)</Label>
                  <Input
                    id="domain"
                    value={formData.domain}
                    onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                    placeholder="example.com"
                    data-testid="input-website-domain"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={createMutation.isPending || updateMutation.isPending} data-testid="button-save-website">
                    {createMutation.isPending || updateMutation.isPending ? "Saving..." : "Save Website"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </header>

        <div className="p-6">
          {websites.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Globe className="size-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No websites yet</h3>
                <p className="text-muted-foreground mb-4">Create your first website to get started.</p>
                <Button onClick={() => setIsDialogOpen(true)} data-testid="button-create-first-website">
                  <Plus className="mr-2 size-4" />
                  Create First Website
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {websites.map((website) => (
                <Card key={website.id} data-testid={`card-website-${website.id}`}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{website.name}</CardTitle>
                        {website.domain && (
                          <CardDescription className="flex items-center gap-1">
                            <Globe className="size-3" />
                            {website.domain}
                          </CardDescription>
                        )}
                      </div>
                      <div className="flex gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(website)}
                          data-testid={`button-edit-website-${website.id}`}
                        >
                          <Pencil className="size-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => deleteMutation.mutate(website.id)}
                          data-testid={`button-delete-website-${website.id}`}
                        >
                          <Trash2 className="size-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {website.description || "No description"}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${website.isPublished ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>
                        {website.isPublished ? "Published" : "Draft"}
                      </span>
                      <a href={`/builder?id=${website.id}`}>
                        <Button variant="outline" size="sm" data-testid={`button-edit-builder-${website.id}`}>
                          <ExternalLink className="mr-2 size-3" />
                          Edit in Builder
                        </Button>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
