import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { 
  Layers, 
  Shield, 
  Layout, 
  CreditCard, 
  Users, 
  FileText 
} from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-8">
        <Link href="/" className="flex items-center space-x-2">
          <div className="size-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground">
            <Layers className="size-5" />
          </div>
          <span className="hidden font-bold md:inline-block text-xl tracking-tight">
            WebAuthX
          </span>
        </Link>
        
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <Link href="/features" className="hover:text-foreground transition-colors">Features</Link>
          <Link href="/pricing" className="hover:text-foreground transition-colors">Pricing</Link>
          <Link href="/docs" className="hover:text-foreground transition-colors">Docs</Link>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/login">
            <Button variant="ghost" size="sm" className="hidden md:flex">
              Log in
            </Button>
          </Link>
          <Link href="/signup">
            <Button size="sm" className="font-semibold">
              Get Started
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
