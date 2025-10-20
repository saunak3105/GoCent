import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, DollarSign, PieChart } from "lucide-react";

const Dashboard = () => {
  const stats = [
    {
      label: "Total Portfolio Value",
      value: "$125,430.50",
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
    },
    {
      label: "Total Investment",
      value: "$98,250.00",
      change: "+8.2%",
      trend: "up",
      icon: TrendingUp,
    },
    {
      label: "Total Returns",
      value: "$27,180.50",
      change: "+27.7%",
      trend: "up",
      icon: PieChart,
    },
    {
      label: "Today's Change",
      value: "$1,245.30",
      change: "-2.1%",
      trend: "down",
      icon: TrendingDown,
    },
  ];

  const investments = [
    { name: "Apple Inc.", type: "Stock", invested: "$15,000", current: "$18,450", roi: "+23%" },
    { name: "Bitcoin", type: "Crypto", invested: "$10,000", current: "$13,200", roi: "+32%" },
    { name: "S&P 500 Index", type: "Mutual Fund", invested: "$25,000", current: "$28,750", roi: "+15%" },
    { name: "Tesla Inc.", type: "Stock", invested: "$8,500", current: "$9,350", roi: "+10%" },
  ];

  return (
    <div className="relative min-h-screen">
      <Navigation />
      <main className="pt-24 pb-16 px-4 lg:px-8">
        <div className="container mx-auto">
          <div className="mb-8 animate-fade-in">
            <h1 className="text-4xl font-bold mb-2">
              Investment{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Dashboard
              </span>
            </h1>
            <p className="text-muted-foreground">Track and manage your investment portfolio</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <Card
                key={stat.label}
                className="p-6 bg-[var(--glass-bg)] backdrop-blur-glass border-[var(--glass-border)] hover:border-primary/40 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.trend === 'up' ? 'from-primary to-primary-glow' : 'from-destructive to-orange-500'} shadow-glow`}>
                    <stat.icon className="h-5 w-5 text-white" />
                  </div>
                  <span className={`text-sm font-medium ${stat.trend === 'up' ? 'text-primary' : 'text-destructive'}`}>
                    {stat.change}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </Card>
            ))}
          </div>

          {/* Investments Table */}
          <Card className="p-6 bg-[var(--glass-bg)] backdrop-blur-glass border-[var(--glass-border)] animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <h2 className="text-2xl font-bold mb-6">Your Investments</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/50">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Asset Name</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Type</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">Invested</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">Current Value</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">ROI</th>
                  </tr>
                </thead>
                <tbody>
                  {investments.map((investment, index) => (
                    <tr
                      key={investment.name}
                      className="border-b border-border/30 hover:bg-muted/20 transition-colors"
                    >
                      <td className="py-4 px-4 font-medium">{investment.name}</td>
                      <td className="py-4 px-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                          {investment.type}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right text-muted-foreground">{investment.invested}</td>
                      <td className="py-4 px-4 text-right font-semibold">{investment.current}</td>
                      <td className="py-4 px-4 text-right">
                        <span className="inline-flex items-center text-sm font-semibold text-primary">
                          {investment.roi}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;
