import { useState, useEffect } from "react";
import { 
  MousePointer2, 
  Type, 
  Image as ImageIcon, 
  Square, 
  LayoutGrid, 
  ArrowLeft,
  Save,
  Monitor,
  Smartphone,
  Tablet,
  Check
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { Website, Page } from "@shared/schema";

export default function Builder() {
  const [selectedTool, setSelectedTool] = useState("select");
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const { toast } = useToast();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const queryClient = useQueryClient();

  const urlParams = new URLSearchParams(window.location.search);
  const websiteId = urlParams.get("id");

  const { data: website } = useQuery<Website>({
    queryKey: ["/api/websites", websiteId],
    enabled: isAuthenticated && !!websiteId,
  });

  const { data: websites = [] } = useQuery<Website[]>({
    queryKey: ["/api/websites"],
    enabled: isAuthenticated && !websiteId,
  });

  const currentWebsite = website || (websites.length > 0 ? websites[0] : null);

  const saveMutation = useMutation({
    mutationFn: async () => {
      if (!currentWebsite) return;
      return await apiRequest("PATCH", `/api/websites/${currentWebsite.id}`, {
        theme: { lastEdited: new Date().toISOString() }
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/websites"] });
      setSaved(true);
      toast({ title: "Saved!", description: "Your changes have been saved." });
      setTimeout(() => setSaved(false), 2000);
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const publishMutation = useMutation({
    mutationFn: async () => {
      if (!currentWebsite) return;
      return await apiRequest("PATCH", `/api/websites/${currentWebsite.id}`, {
        isPublished: true
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/websites"] });
      toast({ title: "Published!", description: "Your website is now live." });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const tools = [
    { id: "select", icon: MousePointer2, label: "Select" },
    { id: "text", icon: Type, label: "Text" },
    { id: "image", icon: ImageIcon, label: "Image" },
    { id: "container", icon: Square, label: "Box" },
    { id: "grid", icon: LayoutGrid, label: "Grid" },
  ];

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      window.location.href = "/api/login";
    }
  }, [isAuthenticated, authLoading]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!currentWebsite && !authLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h2 className="text-xl font-semibold">No website selected</h2>
        <p className="text-muted-foreground">Create a website first to start building.</p>
        <a href="/websites">
          <Button>Go to Websites</Button>
        </a>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden">
      {/* Builder Header */}
      <header className="flex h-14 items-center justify-between border-b px-4 bg-background z-10">
        <div className="flex items-center gap-4">
          <a href="/">
            <Button variant="ghost" size="icon" data-testid="button-back">
              <ArrowLeft className="size-4" />
            </Button>
          </a>
          <span className="font-semibold text-sm">{currentWebsite?.name || 'My Website'} / Home</span>
        </div>

        <div className="flex items-center gap-2 bg-muted/30 p-1 rounded-lg border">
          <Button variant="ghost" size="icon" className="h-7 w-7" data-testid="button-desktop">
            <Monitor className="size-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground" data-testid="button-tablet">
            <Tablet className="size-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground" data-testid="button-mobile">
            <Smartphone className="size-4" />
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => saveMutation.mutate()}
            disabled={saveMutation.isPending}
            data-testid="button-save"
          >
            {saved ? (
              <>
                <Check className="mr-2 size-3 text-green-500" />
                Saved
              </>
            ) : (
              <>
                <Save className="mr-2 size-3" />
                {saveMutation.isPending ? 'Saving...' : 'Save'}
              </>
            )}
          </Button>
          <Button 
            size="sm" 
            onClick={() => publishMutation.mutate()}
            disabled={publishMutation.isPending}
            data-testid="button-publish"
          >
            {publishMutation.isPending ? 'Publishing...' : currentWebsite?.isPublished ? 'Update' : 'Publish'}
          </Button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Tools */}
        <aside className="w-16 flex flex-col items-center py-4 gap-4 border-r bg-muted/10">
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => setSelectedTool(tool.id)}
              className={`p-3 rounded-xl transition-all ${selectedTool === tool.id ? "bg-primary text-primary-foreground shadow-md" : "text-muted-foreground hover:bg-muted"}`}
              title={tool.label}
              data-testid={`button-tool-${tool.id}`}
            >
              <tool.icon className="size-5" />
            </button>
          ))}
        </aside>

        {/* Canvas Area */}
        <main className="flex-1 bg-muted/20 relative overflow-auto p-8 flex items-center justify-center">
          <div className="bg-white w-[900px] min-h-[1200px] shadow-xl rounded-sm relative ring-1 ring-black/5">
            {/* Mock Content - In a real implementation, this would be a dynamic canvas */}
            <div className="border-2 border-dashed border-transparent hover:border-primary/50 p-8 transition-colors cursor-pointer relative group">
              <div className="absolute -top-3 -left-[2px] bg-primary text-white text-[10px] px-2 py-0.5 rounded-t opacity-0 group-hover:opacity-100 transition-opacity">Header Section</div>
              <h1 className="text-5xl font-bold text-center mb-4">Welcome to {currentWebsite?.name || 'My Website'}</h1>
              <p className="text-xl text-center text-gray-500 max-w-2xl mx-auto">
                Drag, drop, and build your dream website in minutes.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-8 p-8 mt-12">
              {[1, 2, 3].map((i) => (
                <div key={i} className="border-2 border-dashed border-transparent hover:border-primary/50 p-6 rounded-lg bg-gray-50 group relative cursor-pointer">
                  <div className="h-32 bg-gray-200 rounded-md mb-4"></div>
                  <div className="h-6 w-3/4 bg-gray-300 rounded mb-2"></div>
                  <div className="h-4 w-full bg-gray-200 rounded"></div>
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg"></div>
                </div>
              ))}
            </div>

            <div className="p-8 mt-8">
              <div className="border-2 border-dashed border-transparent hover:border-primary/50 p-8 bg-gray-50 rounded-lg text-center cursor-pointer group relative">
                <div className="absolute -top-3 -left-[2px] bg-primary text-white text-[10px] px-2 py-0.5 rounded-t opacity-0 group-hover:opacity-100 transition-opacity">Footer Section</div>
                <p className="text-gray-500">© 2024 {currentWebsite?.name || 'Your Company'}. All rights reserved.</p>
              </div>
            </div>
          </div>
        </main>

        {/* Right Sidebar - Properties */}
        <aside className="w-64 border-l bg-background flex flex-col">
          <div className="p-4 border-b">
            <h3 className="font-semibold text-sm">Properties</h3>
          </div>
          <div className="p-4 space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">Typography</label>
              <div className="grid grid-cols-2 gap-2">
                <div className="h-8 bg-muted rounded border flex items-center justify-center text-xs text-muted-foreground">Font</div>
                <div className="h-8 bg-muted rounded border flex items-center justify-center text-xs text-muted-foreground">Size</div>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">Spacing</label>
              <div className="grid grid-cols-2 gap-2">
                <div className="h-8 bg-muted rounded border flex items-center justify-center text-xs text-muted-foreground">Padding</div>
                <div className="h-8 bg-muted rounded border flex items-center justify-center text-xs text-muted-foreground">Margin</div>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">Colors</label>
              <div className="flex gap-2">
                <div className="size-8 rounded-full bg-blue-500 border ring-2 ring-offset-2 ring-blue-500 cursor-pointer"></div>
                <div className="size-8 rounded-full bg-purple-500 border cursor-pointer hover:ring-2 hover:ring-offset-2 hover:ring-purple-500"></div>
                <div className="size-8 rounded-full bg-green-500 border cursor-pointer hover:ring-2 hover:ring-offset-2 hover:ring-green-500"></div>
              </div>
            </div>

            <div className="pt-4 border-t space-y-2">
              <label className="text-xs font-medium text-muted-foreground">Website Info</label>
              <div className="text-sm">
                <p className="font-medium">{currentWebsite?.name}</p>
                <p className="text-xs text-muted-foreground">{currentWebsite?.description || 'No description'}</p>
                <p className="text-xs mt-2">
                  Status: <span className={currentWebsite?.isPublished ? 'text-green-600' : 'text-yellow-600'}>
                    {currentWebsite?.isPublished ? 'Published' : 'Draft'}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
