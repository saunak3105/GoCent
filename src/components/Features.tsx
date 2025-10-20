import { Wallet, Calculator, TrendingUp, Shield, Zap, Globe } from "lucide-react";

const features = [
  {
    icon: Wallet,
    title: "Portfolio Tracker",
    description: "Monitor all your investments in one place. Stocks, crypto, mutual funds, and more.",
    gradient: "from-primary to-primary-glow",
  },
  {
    icon: Calculator,
    title: "ROI Calculator",
    description: "Project future returns with interactive calculators and visualize your growth potential.",
    gradient: "from-secondary to-purple-400",
  },
  {
    icon: TrendingUp,
    title: "Growth Analytics",
    description: "Real-time insights and performance metrics to track your wealth journey.",
    gradient: "from-accent to-cyan-400",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "Bank-level encryption keeps your financial data safe and confidential.",
    gradient: "from-primary to-accent",
  },
  {
    icon: Zap,
    title: "Real-Time Updates",
    description: "Live market data and instant portfolio updates at your fingertips.",
    gradient: "from-secondary to-primary",
  },
  {
    icon: Globe,
    title: "Multi-Currency",
    description: "Support for multiple currencies and international markets worldwide.",
    gradient: "from-accent to-secondary",
  },
];

const Features = () => {
  return (
    <section className="relative py-24 px-4 lg:px-8">
      <div className="container mx-auto">
        <div className="text-center space-y-4 mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold">
            Everything You Need to{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Grow Wealth
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Powerful tools designed for modern investors who demand more from their finance apps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative p-6 rounded-2xl bg-[var(--glass-bg)] backdrop-blur-glass border border-[var(--glass-border)] hover:border-primary/40 transition-all duration-300 hover:scale-105 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient Overlay on Hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative z-10 space-y-4">
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.gradient} shadow-glow`}>
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                
                <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
