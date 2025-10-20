import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { BookOpen, TrendingUp, Target, Lightbulb, Clock, Award } from "lucide-react";

const insights = [
  {
    icon: TrendingUp,
    category: "Investment Strategy",
    title: "The Power of Compound Interest",
    excerpt: "Understanding how compound interest can dramatically accelerate your wealth building journey over time.",
    readTime: "5 min read",
    gradient: "from-primary to-primary-glow",
  },
  {
    icon: Target,
    category: "Portfolio Management",
    title: "Diversification: Your Shield Against Risk",
    excerpt: "Learn why spreading investments across different asset classes is crucial for long-term success.",
    readTime: "7 min read",
    gradient: "from-secondary to-purple-400",
  },
  {
    icon: Lightbulb,
    category: "Smart Money Moves",
    title: "Dollar-Cost Averaging Explained",
    excerpt: "A simple strategy that takes emotion out of investing and helps build wealth systematically.",
    readTime: "4 min read",
    gradient: "from-accent to-cyan-400",
  },
  {
    icon: Clock,
    category: "Long-Term Planning",
    title: "Time in the Market vs Timing the Market",
    excerpt: "Why staying invested for the long haul typically beats trying to predict market movements.",
    readTime: "6 min read",
    gradient: "from-primary to-accent",
  },
  {
    icon: Award,
    category: "Best Practices",
    title: "Setting Realistic Investment Goals",
    excerpt: "How to create achievable financial targets and track your progress toward financial freedom.",
    readTime: "5 min read",
    gradient: "from-secondary to-primary",
  },
  {
    icon: BookOpen,
    category: "Market Basics",
    title: "Understanding Market Volatility",
    excerpt: "Learn to navigate market ups and downs with confidence and maintain your investment strategy.",
    readTime: "8 min read",
    gradient: "from-accent to-secondary",
  },
];

const Insights = () => {
  return (
    <div className="relative min-h-screen">
      <Navigation />
      <main className="pt-24 pb-16 px-4 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-12 text-center animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Investment{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Insights
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Learn smart money strategies and investment principles to accelerate your wealth journey
            </p>
          </div>

          {/* Featured Insight */}
          <Card className="p-8 md:p-12 mb-12 bg-[var(--glass-bg)] backdrop-blur-glass border-[var(--glass-border)] relative overflow-hidden animate-fade-in-up">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary/10 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4">
                <Award className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-primary">Featured</span>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                The Complete Guide to Building Wealth in Your 20s and 30s
              </h2>
              
              <p className="text-lg text-muted-foreground mb-6 max-w-3xl">
                Discover the essential strategies, habits, and mindset shifts that set successful investors apart. 
                Learn how to make your money work for you and build lasting financial security.
              </p>
              
              <div className="flex flex-wrap items-center gap-4">
                <span className="text-sm text-muted-foreground">12 min read</span>
                <span className="text-sm text-muted-foreground">•</span>
                <span className="text-sm text-muted-foreground">Comprehensive Guide</span>
              </div>
            </div>
          </Card>

          {/* Insights Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {insights.map((insight, index) => (
              <Card
                key={insight.title}
                className="group p-6 bg-[var(--glass-bg)] backdrop-blur-glass border-[var(--glass-border)] hover:border-primary/40 transition-all duration-300 hover:scale-105 cursor-pointer animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Gradient Overlay on Hover */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative z-10 space-y-4">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${insight.gradient} shadow-glow`}>
                    <insight.icon className="h-5 w-5 text-white" />
                  </div>
                  
                  <div>
                    <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                      {insight.category}
                    </span>
                    <h3 className="text-xl font-bold mt-2 mb-3 group-hover:text-primary transition-colors">
                      {insight.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {insight.excerpt}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-2 pt-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{insight.readTime}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <Card className="mt-12 p-8 md:p-12 bg-gradient-primary text-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary-foreground">
              Ready to Start Your Investment Journey?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-6 max-w-2xl mx-auto">
              Join thousands of smart investors who are already using GoCent to track and grow their wealth.
            </p>
            <button className="px-8 py-3 bg-white text-primary font-semibold rounded-lg hover:scale-105 transition-transform shadow-glow-lg">
              Get Started Free
            </button>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Insights;
