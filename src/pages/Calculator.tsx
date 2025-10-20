import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const Calculator = () => {
  const [investment, setInvestment] = useState(10000);
  const [returnRate, setReturnRate] = useState(12);
  const [years, setYears] = useState(10);

  const calculateProjection = () => {
    const data = [];
    let currentValue = investment;
    
    for (let year = 0; year <= years; year++) {
      data.push({
        year: year,
        value: Math.round(currentValue),
      });
      currentValue = currentValue * (1 + returnRate / 100);
    }
    
    return data;
  };

  const projectionData = calculateProjection();
  const finalValue = projectionData[projectionData.length - 1].value;
  const totalReturn = finalValue - investment;
  const roiPercentage = ((totalReturn / investment) * 100).toFixed(2);

  return (
    <div className="relative min-h-screen">
      <Navigation />
      <main className="pt-24 pb-16 px-4 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-8 text-center animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-2">
              ROI{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Calculator
              </span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Project your investment growth and visualize future returns
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Input Section */}
            <Card className="p-8 bg-[var(--glass-bg)] backdrop-blur-glass border-[var(--glass-border)] animate-fade-in-up">
              <h2 className="text-2xl font-bold mb-6">Investment Parameters</h2>
              
              <div className="space-y-8">
                {/* Investment Amount */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="investment" className="text-base font-semibold">
                      Investment Amount
                    </Label>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">$</span>
                      <Input
                        id="investment"
                        type="number"
                        value={investment}
                        onChange={(e) => setInvestment(Number(e.target.value))}
                        className="w-32 text-right bg-muted/50 border-border/50"
                      />
                    </div>
                  </div>
                  <Slider
                    value={[investment]}
                    onValueChange={(value) => setInvestment(value[0])}
                    min={1000}
                    max={1000000}
                    step={1000}
                    className="[&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary"
                  />
                </div>

                {/* Expected Return Rate */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="return" className="text-base font-semibold">
                      Expected Annual Return
                    </Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="return"
                        type="number"
                        value={returnRate}
                        onChange={(e) => setReturnRate(Number(e.target.value))}
                        className="w-20 text-right bg-muted/50 border-border/50"
                      />
                      <span className="text-sm text-muted-foreground">%</span>
                    </div>
                  </div>
                  <Slider
                    value={[returnRate]}
                    onValueChange={(value) => setReturnRate(value[0])}
                    min={1}
                    max={50}
                    step={0.5}
                    className="[&_[role=slider]]:bg-secondary [&_[role=slider]]:border-secondary"
                  />
                </div>

                {/* Time Period */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="years" className="text-base font-semibold">
                      Time Period
                    </Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="years"
                        type="number"
                        value={years}
                        onChange={(e) => setYears(Number(e.target.value))}
                        className="w-20 text-right bg-muted/50 border-border/50"
                      />
                      <span className="text-sm text-muted-foreground">years</span>
                    </div>
                  </div>
                  <Slider
                    value={[years]}
                    onValueChange={(value) => setYears(value[0])}
                    min={1}
                    max={30}
                    step={1}
                    className="[&_[role=slider]]:bg-accent [&_[role=slider]]:border-accent"
                  />
                </div>
              </div>

              {/* Results Summary */}
              <div className="mt-8 pt-8 border-t border-border/50 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Initial Investment</span>
                  <span className="text-xl font-bold">${investment.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Final Value</span>
                  <span className="text-xl font-bold text-primary">${finalValue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Total Return</span>
                  <span className="text-xl font-bold text-secondary">${totalReturn.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">ROI Percentage</span>
                  <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                    {roiPercentage}%
                  </span>
                </div>
              </div>
            </Card>

            {/* Chart Section */}
            <Card className="p-8 bg-[var(--glass-bg)] backdrop-blur-glass border-[var(--glass-border)] animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <h2 className="text-2xl font-bold mb-6">Growth Projection</h2>
              
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={projectionData}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="hsl(var(--secondary))" stopOpacity={0.2}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                    <XAxis 
                      dataKey="year" 
                      stroke="hsl(var(--muted-foreground))"
                      label={{ value: 'Years', position: 'insideBottom', offset: -5 }}
                    />
                    <YAxis 
                      stroke="hsl(var(--muted-foreground))"
                      tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                      }}
                      formatter={(value: number) => [`$${value.toLocaleString()}`, 'Value']}
                      labelFormatter={(label) => `Year ${label}`}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="value" 
                      stroke="url(#colorValue)"
                      strokeWidth={3}
                      dot={{ fill: 'hsl(var(--primary))', r: 4 }}
                      activeDot={{ r: 6, fill: 'hsl(var(--secondary))' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/20">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <span className="font-semibold text-primary">Note:</span> This projection assumes a constant annual return rate. 
                  Actual investment returns may vary based on market conditions and should not be considered as guaranteed returns.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Calculator;
