import { 
  Layout, 
  Shield, 
  Users, 
  Database, 
  CreditCard, 
  Sparkles 
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Layout,
    title: "Visual Builder",
    description: "Drag & drop interface to build stunning pages in minutes. No coding required."
  },
  {
    icon: Shield,
    title: "Auth & Security",
    description: "Pre-built login, signup, and OTP flows. Enterprise-grade security out of the box."
  },
  {
    icon: Users,
    title: "Role-Based Access",
    description: "Granular permissions for Admins, Editors, and Users. Separate dashboards for each."
  },
  {
    icon: Database,
    title: "Headless CMS",
    description: "Manage your content with a Notion-like editor. API-first approach."
  },
  {
    icon: CreditCard,
    title: "Payments Ready",
    description: "Integrated Stripe & Razorpay for subscriptions, one-time payments, and invoices."
  },
  {
    icon: Sparkles,
    title: "AI Assistant",
    description: "Generate copy, images, and layouts instantly with our integrated AI tools."
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            Everything you need to launch
          </h2>
          <p className="text-lg text-muted-foreground">
            Stop stitching together 10 different tools. WebAuthX gives you the complete stack in one platform.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card key={index} className="bg-background border-border/50 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 text-primary">
                  <feature.icon className="size-6" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
