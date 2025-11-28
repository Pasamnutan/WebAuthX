import { useEffect } from "react";
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  Settings, 
  LogOut, 
  BarChart3, 
  ShoppingBag, 
  Bell, 
  CreditCard,
  Globe,
  Plus
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { User } from "@shared/schema";

interface DashboardStats {
  totalWebsites: number;
  totalPosts: number;
  totalPages: number;
  revenue: string;
  activeUsers: number;
  sales: number;
}

function SidebarItem({ icon: Icon, label, active = false, href = "#" }: { icon: any, label: string, active?: boolean, href?: string }) {
  return (
    <a href={href} className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}>
      <Icon className="size-4" />
      {label}
    </a>
  );
}

export default function Dashboard() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();

  const { data: stats } = useQuery<DashboardStats>({
    queryKey: ["/api/dashboard/stats"],
    enabled: isAuthenticated,
  });

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  if (!user || !stats) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  const typedUser = user as User;
  const userInitials = `${typedUser.firstName?.[0] || ''}${typedUser.lastName?.[0] || ''}`.toUpperCase() || 'U';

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
            <SidebarItem icon={LayoutDashboard} label="Dashboard" active href="/" />
            <SidebarItem icon={BarChart3} label="Analytics" />
            <SidebarItem icon={Users} label="Users & Roles" />
            <SidebarItem icon={ShoppingBag} label="Billing" />
          </div>
          
          <div className="space-y-1">
            <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Content</p>
            <SidebarItem icon={FileText} label="CMS" href="/cms" />
            <SidebarItem icon={Globe} label="Websites" href="/websites" />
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
        {/* Header */}
        <header className="flex h-16 items-center justify-between border-b bg-background px-6">
          <h1 className="text-xl font-semibold" data-testid="text-dashboard-title">Dashboard</h1>
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" className="rounded-full" data-testid="button-notifications">
              <Bell className="size-4" />
            </Button>
            <Avatar data-testid="avatar-user">
              <AvatarImage src={typedUser.profileImageUrl || undefined} />
              <AvatarFallback>{userInitials}</AvatarFallback>
            </Avatar>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6 space-y-6">
          {/* Welcome message */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Welcome back, {typedUser.firstName || 'User'}!</h2>
              <p className="text-muted-foreground">Here's what's happening with your websites today.</p>
            </div>
            <a href="/websites">
              <Button data-testid="button-new-website">
                <Plus className="mr-2 size-4" />
                New Website
              </Button>
            </a>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card data-testid="card-revenue">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                <span className="text-muted-foreground font-bold">$</span>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold" data-testid="text-revenue">${stats.revenue || '0.00'}</div>
                <p className="text-xs text-muted-foreground">+20.1% from last month</p>
              </CardContent>
            </Card>
            <Card data-testid="card-active-users">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Users</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold" data-testid="text-active-users">+{stats.activeUsers || '0'}</div>
                <p className="text-xs text-muted-foreground">+180.1% from last month</p>
              </CardContent>
            </Card>
            <Card data-testid="card-sales">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Sales</CardTitle>
                <CreditCard className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold" data-testid="text-sales">+{stats.sales || '0'}</div>
                <p className="text-xs text-muted-foreground">+19% from last month</p>
              </CardContent>
            </Card>
            <Card data-testid="card-websites">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Your Websites</CardTitle>
                <Globe className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold" data-testid="text-total-websites">{stats.totalWebsites || 0}</div>
                <p className="text-xs text-muted-foreground">{stats.totalPages || 0} total pages</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="col-span-4">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Get started with your platform</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                <a href="/websites" className="block">
                  <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
                    <CardContent className="pt-6 text-center">
                      <Globe className="size-8 mx-auto mb-2 text-primary" />
                      <p className="font-medium">Create Website</p>
                      <p className="text-xs text-muted-foreground">Start building your site</p>
                    </CardContent>
                  </Card>
                </a>
                <a href="/cms" className="block">
                  <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
                    <CardContent className="pt-6 text-center">
                      <FileText className="size-8 mx-auto mb-2 text-primary" />
                      <p className="font-medium">Write Post</p>
                      <p className="text-xs text-muted-foreground">Create blog content</p>
                    </CardContent>
                  </Card>
                </a>
                <a href="/builder" className="block">
                  <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
                    <CardContent className="pt-6 text-center">
                      <LayoutDashboard className="size-8 mx-auto mb-2 text-primary" />
                      <p className="font-medium">Page Builder</p>
                      <p className="text-xs text-muted-foreground">Drag & drop editor</p>
                    </CardContent>
                  </Card>
                </a>
                <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
                  <CardContent className="pt-6 text-center">
                    <Users className="size-8 mx-auto mb-2 text-primary" />
                    <p className="font-medium">Manage Users</p>
                    <p className="text-xs text-muted-foreground">Role-based access</p>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
            <Card className="col-span-3">
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Your latest updates.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {stats.totalWebsites > 0 && (
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <Globe className="size-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{stats.totalWebsites} website(s) created</p>
                        <p className="text-xs text-muted-foreground">Manage them in Websites section</p>
                      </div>
                    </div>
                  )}
                  {stats.totalPosts > 0 && (
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <FileText className="size-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{stats.totalPosts} blog post(s) created</p>
                        <p className="text-xs text-muted-foreground">Manage them in CMS section</p>
                      </div>
                    </div>
                  )}
                  {stats.totalWebsites === 0 && stats.totalPosts === 0 && (
                    <div className="text-sm text-muted-foreground text-center py-4">
                      No activity yet. Start by creating a website!
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
