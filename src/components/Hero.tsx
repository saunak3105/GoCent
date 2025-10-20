import { Button } from "./ui/button";
import { ArrowRight, TrendingUp, PieChart, LineChart } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/90 to-background z-10" />
        <img 
          src={heroImage} 
          alt="Futuristic investment visualization" 
          className="w-full h-full object-cover opacity-40"
        />
      </div>

      {/* Floating elements */}
      <div className="absolute top-1/4 left-10 w-20 h-20 rounded-full bg-primary/10 blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-10 w-32 h-32 rounded-full bg-secondary/10 blur-3xl animate-float" style={{ animationDelay: '1s' }} />

      <div className="container relative z-20 px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--glass-bg)] backdrop-blur-glass border border-[var(--glass-border)] text-sm">
            <div className="w-2 h-2 rounded-full bg-primary animate-glow-pulse" />
            <span className="text-foreground/80">AI-Powered Investment Tracking</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Turn Every Cent into{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent font-extrabold">
                Sense
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-secondary opacity-30 blur-xl"></span>
            </span>
            <br />
            with GoCent
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            Track, analyze, and visualize your investments in one futuristic dashboard.
            Smart insights for smarter wealth building.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link to="/signup">
              <Button variant="hero" size="lg" className="group">
                Start Tracking Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/calculator">
              <Button variant="glass" size="lg">
                Try Calculator
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-12 max-w-2xl mx-auto">
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <div className="text-3xl font-bold text-primary">$10M+</div>
              </div>
              <p className="text-sm text-muted-foreground">Assets Tracked</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2">
                <PieChart className="h-5 w-5 text-secondary" />
                <div className="text-3xl font-bold text-secondary">50K+</div>
              </div>
              <p className="text-sm text-muted-foreground">Active Users</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center gap-2">
                <LineChart className="h-5 w-5 text-accent" />
                <div className="text-3xl font-bold text-accent">98%</div>
              </div>
              <p className="text-sm text-muted-foreground">Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
