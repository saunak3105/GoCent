import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Simplified currency rates (as of 2024)
const CURRENCIES = {
  USD: { symbol: '$', name: 'US Dollar', rate: 1 },
  EUR: { symbol: '€', name: 'Euro', rate: 0.92 },
  GBP: { symbol: '£', name: 'British Pound', rate: 0.79 },
  JPY: { symbol: '¥', name: 'Japanese Yen', rate: 151.23 },
  INR: { symbol: '₹', name: 'Indian Rupee', rate: 83.5 },
  AUD: { symbol: 'A$', name: 'Australian Dollar', rate: 1.53 },
  CAD: { symbol: 'C$', name: 'Canadian Dollar', rate: 1.37 },
};

type CurrencyCode = keyof typeof CURRENCIES;

// Investment types with realistic returns
type InvestmentType = 'sip' | 'lumpsum' | 'fd';

const INVESTMENT_TYPES = {
  sip: {
    name: 'SIP (Systematic Investment Plan)',
    description: 'Regular monthly investments in mutual funds',
    defaultReturn: 12,
    minReturn: 5,
    maxReturn: 20,
  },
  lumpsum: {
    name: 'Lump Sum Investment',
    description: 'One-time investment in mutual funds or stocks',
    defaultReturn: 10,
    minReturn: 4,
    maxReturn: 18,
  },
  fd: {
    name: 'Fixed Deposit',
    description: 'Bank fixed deposit with guaranteed returns',
    defaultReturn: 6,
    minReturn: 3,
    maxReturn: 8,
  },
};

// Format currency with proper symbols and decimals
const formatCurrency = (amount: number, currency: CurrencyCode, showSymbol = true): string => {
  const { symbol, rate } = CURRENCIES[currency];
  const value = (amount / rate).toFixed(2);
  const formattedValue = new Intl.NumberFormat(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(Number(value));
  
  return showSymbol ? `${symbol}${formattedValue}` : formattedValue;
};

// Calculate future value of investment
const calculateInvestment = (type: InvestmentType, principal: number, monthly: number, rate: number, years: number) => {
  const monthlyRate = rate / 100 / 12;
  const months = years * 12;
  let futureValue = 0;

  if (type === 'sip') {
    // Future value of an annuity due (payments at the beginning of the period)
    futureValue = monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
  } else if (type === 'lumpsum') {
    // Compound interest formula
    futureValue = principal * Math.pow(1 + (rate / 100), years);
  } else if (type === 'fd') {
    // Fixed deposit with quarterly compounding
    const quarterlyRate = rate / 100 / 4;
    const quarters = years * 4;
    futureValue = principal * Math.pow(1 + quarterlyRate, quarters);
  }

  return Math.round(futureValue * 100) / 100; // Round to 2 decimal places
};

// Calculate year-by-year returns
const calculateProjection = (type: InvestmentType, principal: number, monthly: number, rate: number, years: number) => {
  const result = [];
  let currentValue = type === 'sip' ? 0 : principal;
  
  for (let year = 0; year <= years; year++) {
    if (year > 0) {
      if (type === 'sip') {
        currentValue = calculateInvestment(type, 0, monthly, rate, year);
      } else {
        currentValue = calculateInvestment(type, principal, 0, rate, year);
      }
    }
    
    const totalInvested = type === 'sip' 
      ? monthly * 12 * year 
      : principal;
      
    result.push({
      year,
      value: currentValue,
      principal: totalInvested,
      returns: Math.max(0, currentValue - totalInvested),
    });
  }
  
  return result;
};

export default function NewCalculator() {
  const [investmentType, setInvestmentType] = useState<InvestmentType>('sip');
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  // Store values in USD internally
  const [principal, setPrincipal] = useState(10000);
  const [monthly, setMonthly] = useState(1000);
  const [years, setYears] = useState(10);
  const [returnRate, setReturnRate] = useState(12);
  
  const config = INVESTMENT_TYPES[investmentType];
  
  // Convert input values to USD for calculations
  const principalInUSD = principal;
  const monthlyInUSD = monthly;
  
  // Calculate projection in USD
  const projection = calculateProjection(
    investmentType, 
    principalInUSD, 
    monthlyInUSD, 
    returnRate, 
    years
  );
  
  // Convert values to selected currency for display
  const toDisplayCurrency = (usdValue: number) => {
    return usdValue * CURRENCIES[currency].rate;
  };
  const finalValue = projection[projection.length - 1]?.value || 0;
  const totalInvested = investmentType === 'sip' 
    ? monthlyInUSD * 12 * years 
    : principalInUSD;
  const totalReturn = finalValue - totalInvested;
  const roi = totalInvested > 0 ? (totalReturn / totalInvested) * 100 : 0;
  
  // Convert values to display currency
  const displayPrincipal = toDisplayCurrency(principalInUSD);
  const displayMonthly = toDisplayCurrency(monthlyInUSD);
  const displayFinalValue = toDisplayCurrency(finalValue);
  const displayTotalInvested = toDisplayCurrency(totalInvested);
  const displayTotalReturn = toDisplayCurrency(totalReturn);
  
  // Set default return rate when investment type changes
  useEffect(() => {
    setReturnRate(config.defaultReturn);
  }, [investmentType]);

  return (
    <div className="container mx-auto p-4 max-w-6xl">
      <h1 className="text-3xl font-bold mb-6">Investment Calculator</h1>
      
      <div className="grid md:grid-cols-3 gap-6">
        {/* Input Panel */}
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Investment Details</h2>
          
          <div className="space-y-6">
            <div>
              <Label htmlFor="investmentType" className="block mb-2">Investment Type</Label>
              <Select 
                value={investmentType}
                onValueChange={(value: InvestmentType) => setInvestmentType(value)}
              >
                <SelectTrigger id="investmentType">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(INVESTMENT_TYPES).map(([key, { name }]) => (
                    <SelectItem key={key} value={key}>{name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-sm text-muted-foreground mt-1">
                {config.description}
              </p>
            </div>
            
            {investmentType === 'sip' ? (
              <div>
                <Label htmlFor="monthly">Monthly Investment</Label>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">{CURRENCIES[currency].symbol}</span>
                  <Input
                    id="monthly"
                    type="number"
                    value={Math.round(monthlyInUSD * CURRENCIES[currency].rate)}
                    onChange={(e) => {
                      const value = Number(e.target.value);
                      setMonthly(value / CURRENCIES[currency].rate);
                    }}
                    min={100 / CURRENCIES[currency].rate}
                    step={100 / CURRENCIES[currency].rate}
                  />
                </div>
                <Slider
                  value={[Math.round(monthlyInUSD * CURRENCIES[currency].rate)]}
                  onValueChange={([value]) => setMonthly(value / CURRENCIES[currency].rate)}
                  min={100 / CURRENCIES[currency].rate}
                  max={100000 / CURRENCIES[currency].rate}
                  step={100 / CURRENCIES[currency].rate}
                  className="mt-4"
                />
              </div>
            ) : (
              <div>
                <Label htmlFor="principal">Initial Investment</Label>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">{CURRENCIES[currency].symbol}</span>
                  <Input
                    id="principal"
                    type="number"
                    value={Math.round(principalInUSD * CURRENCIES[currency].rate)}
                    onChange={(e) => {
                      const value = Number(e.target.value);
                      setPrincipal(value / CURRENCIES[currency].rate);
                    }}
                    min={1000}
                    step={1000}
                  />
                </div>
                <Slider
                  value={[Math.round(principalInUSD * CURRENCIES[currency].rate)]}
                  onValueChange={([value]) => setPrincipal(value / CURRENCIES[currency].rate)}
                  min={1000}
                  max={1000000}
                  step={1000}
                  className="mt-4"
                />
              </div>
            )}
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <Label htmlFor="return">Expected Annual Return</Label>
                <span className="text-sm font-medium">{returnRate}%</span>
              </div>
              <Slider
                id="return"
                value={[returnRate]}
                onValueChange={([value]) => setReturnRate(value)}
                min={config.minReturn}
                max={config.maxReturn}
                step={0.1}
                className="mt-2"
              />
              <div className="flex justify-between text-sm text-muted-foreground mt-1">
                <span>{config.minReturn}%</span>
                <span>{config.maxReturn}%</span>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <Label htmlFor="years">Time Period</Label>
                <span className="text-sm font-medium">{years} years</span>
              </div>
              <Slider
                id="years"
                value={[years]}
                onValueChange={([value]) => setYears(value)}
                min={1}
                max={30}
                step={1}
                className="mt-2"
              />
              <div className="flex justify-between text-sm text-muted-foreground mt-1">
                <span>1 year</span>
                <span>30 years</span>
              </div>
            </div>
            
            <div>
              <Label htmlFor="currency">Currency</Label>
              <Select
                value={currency}
                onValueChange={(value: CurrencyCode) => setCurrency(value)}
              >
                <SelectTrigger id="currency">
                  <SelectValue placeholder="Select currency" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(CURRENCIES).map(([code, { name }]) => (
                    <SelectItem key={code} value={code}>
                      {code} - {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>
        
        {/* Results Panel */}
        <div className="md:col-span-2 space-y-6">
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Projection</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={projection}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="year" 
                    tickFormatter={(value) => `Year ${value}`}
                    stroke="#64748b"
                  />
                  <YAxis 
                    tickFormatter={(value) => {
                      const displayValue = toDisplayCurrency(value);
                      return `${CURRENCIES[currency].symbol}${(displayValue / 1000).toFixed(0)}K`;
                    }}
                    width={80}
                    stroke="#64748b"
                  />
                  <Tooltip 
                    formatter={(value: number, name: string) => [
                      formatCurrency(value, currency, false),
                      name === 'value' ? 'Future Value' : name
                    ]}
                    labelFormatter={(label) => `Year ${label}`}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    name="Future Value"
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 6 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="principal" 
                    name="Total Invested"
                    stroke="#94a3b8" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
          
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="p-4">
              <p className="text-sm text-muted-foreground">Invested Amount</p>
              <p className="text-2xl font-bold">
                {formatCurrency(displayTotalInvested, currency)}
              </p>
            </Card>
            
            <Card className="p-4">
              <p className="text-sm text-muted-foreground">Est. Returns</p>
              <p className="text-2xl font-bold text-green-600">
                {formatCurrency(displayTotalReturn, currency)}
              </p>
            </Card>
            
            <Card className="p-4">
              <p className="text-sm text-muted-foreground">Total Value</p>
              <p className="text-2xl font-bold text-blue-600">
                {formatCurrency(displayFinalValue, currency)}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {roi.toFixed(1)}% ROI
              </p>
            </Card>
          </div>
          
          <Card className="p-6">
            <h3 className="font-medium mb-4">Yearly Projection</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2">Year</th>
                    <th className="text-right py-2">Invested</th>
                    <th className="text-right py-2">Returns</th>
                    <th className="text-right py-2">Total Value</th>
                  </tr>
                </thead>
                <tbody>
                  {projection.filter((_, i) => i % 5 === 0 || i === projection.length - 1).map((data) => (
                    <tr key={data.year} className="border-b hover:bg-muted/50">
                      <td className="py-2">Year {data.year}</td>
                      <td className="text-right py-2">
                        {formatCurrency(toDisplayCurrency(data.principal), currency, false)}
                      </td>
                      <td className="text-right py-2">
                        <span className={data.returns >= 0 ? 'text-green-600' : 'text-red-600'}>
                          {formatCurrency(toDisplayCurrency(data.returns), currency, false)}
                        </span>
                      </td>
                      <td className="text-right py-2 font-medium">
                        {formatCurrency(toDisplayCurrency(data.value), currency, false)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
