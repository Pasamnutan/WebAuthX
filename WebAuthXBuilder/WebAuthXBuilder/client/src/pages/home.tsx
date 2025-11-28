import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import heroImage from "@assets/generated_images/modern_saas_website_builder_interface_in_3d.png";

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-8">
        <div className="flex items-center space-x-2">
          <div className="size-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
            <Layers className="size-5" />
          </div>
          <span className="hidden font-bold md:inline-block text-xl tracking-tight">
            WebAuthX
          </span>
        </div>
        
        <div className="flex items-center gap-4">
          <a href="/api/login">
            <Button size="sm" className="font-semibold" data-testid="button-login">
              Get Started
            </Button>
          </a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 md:pt-24 lg:pt-32 pb-16">
      <div className="container px-4 md:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          <div className="flex flex-col justify-center space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium bg-muted/50 text-muted-foreground backdrop-blur-sm">
                <span className="flex size-2 rounded-full bg-primary mr-2"></span>
                v2.0 is now live
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight lg:text-6xl text-balance leading-tight">
                Build Anything.<br />
                <span className="text-primary">Manage Everything.</span>
              </h1>
              <p className="max-w-[600px] text-lg text-muted-foreground md:text-xl leading-relaxed">
                The only platform that combines a drag-and-drop website builder with a complete auth system, CMS, and role-based dashboards.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <a href="/api/login">
                <Button size="lg" className="h-12 px-8 text-base" data-testid="button-start-building">
                  Start Building Free <ArrowRight className="ml-2 size-4" />
                </Button>
              </a>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-2 gap-4 text-sm text-muted-foreground"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-primary" />
                <span>Pre-built Auth Pages</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-primary" />
                <span>Built-in Stripe Payments</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-primary" />
                <span>Role-Based Access</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-primary" />
                <span>AI Content Gen</span>
              </div>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-[600px] lg:max-w-none"
          >
            <div className="aspect-video overflow-hidden rounded-2xl border bg-muted/20 shadow-2xl ring-1 ring-border/50">
               <img 
                src={heroImage} 
                alt="WebAuthX Dashboard Interface" 
                className="size-full object-cover"
              />
              <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10"></div>
            </div>
            <div className="absolute -top-12 -right-12 -z-10 h-[300px] w-[300px] rounded-full bg-primary/20 blur-[100px]" />
            <div className="absolute -bottom-12 -left-12 -z-10 h-[300px] w-[300px] rounded-full bg-blue-500/20 blur-[100px]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      <main>
        <Hero />
        
        <section className="py-24 border-t border-border/50">
          <div className="container px-4 md:px-8 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
              Ready to build your empire?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8 text-lg">
              Join thousands of developers and founders building on WebAuthX today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/api/login">
                <Button size="lg" data-testid="button-get-started">
                  Get Started for Free
                </Button>
              </a>
            </div>
          </div>
        </section>
      </main>
      
      <footer className="py-12 border-t border-border/50 bg-muted/20">
        <div className="container px-4 md:px-8 text-center text-sm text-muted-foreground">
          <p>© 2024 WebAuthX. The complete platform for modern web development.</p>
        </div>
      </footer>
    </div>
  );
}
