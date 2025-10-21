import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Legend, Area, AreaChart, BarChart, Bar } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Info, TrendingUp, BarChart2, PieChart, Download, RefreshCw, DollarSign, Percent, Calendar, AlertTriangle, ArrowUpDown, BarChart3 } from "lucide-react";
import { Tooltip as TooltipComponent, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";

// Currency exchange rates (updated with more accurate rates as of 2024)
const CURRENCY_RATES = {
  // Major currencies
  USD: { symbol: '$', rate: 1, name: 'US Dollar' },
  EUR: { symbol: '€', rate: 0.92, name: 'Euro' },
  GBP: { symbol: '£', rate: 0.79, name: 'British Pound' },
  JPY: { symbol: '¥', rate: 151.23, name: 'Japanese Yen' },
  
  // Asian currencies
  CNY: { symbol: '¥', rate: 7.24, name: 'Chinese Yuan' },
  INR: { symbol: '₹', rate: 83.42, name: 'Indian Rupee' },
  KRW: { symbol: '₩', rate: 1367.5, name: 'South Korean Won' },
  IDR: { symbol: 'Rp', rate: 16025, name: 'Indonesian Rupiah' },
  THB: { symbol: '฿', rate: 36.78, name: 'Thai Baht' },
  VND: { symbol: '₫', rate: 25450, name: 'Vietnamese Dong' },
  
  // Middle East
  AED: { symbol: 'د.إ', rate: 3.67, name: 'UAE Dirham' },
  SAR: { symbol: '﷼', rate: 3.75, name: 'Saudi Riyal' },
  
  // Americas
  CAD: { symbol: 'C$', rate: 1.37, name: 'Canadian Dollar' },
  MXN: { symbol: 'Mex$', rate: 16.95, name: 'Mexican Peso' },
  BRL: { symbol: 'R$', rate: 5.10, name: 'Brazilian Real' },
  
  // Oceania
  AUD: { symbol: 'A$', rate: 1.53, name: 'Australian Dollar' },
  NZD: { symbol: 'NZ$', rate: 1.66, name: 'New Zealand Dollar' },
  
  // Other major
  CHF: { symbol: 'CHF', rate: 0.91, name: 'Swiss Franc' },
  SGD: { symbol: 'S$', rate: 1.35, name: 'Singapore Dollar' },
  HKD: { symbol: 'HK$', rate: 7.83, name: 'Hong Kong Dollar' },
};

type CurrencyCode = keyof typeof CURRENCY_RATES;

// Investment type definitions with realistic return ranges and risk levels
const INVESTMENT_TYPES = {
  sip: {
    name: 'Systematic Investment Plan',
    description: 'Regular investments in mutual funds',
    defaultReturn: 12,
    minReturn: 6,
    maxReturn: 20,
    risk: 'Medium to High',
    liquidity: 'High',
    taxRate: 0.1, // 10% long-term capital gains tax
    inflationRate: 0.03, // 3% average inflation
  },
  mutual: {
    name: 'Lump Sum Mutual Funds',
    description: 'One-time investment in mutual funds',
    defaultReturn: 10,
    minReturn: 5,
    maxReturn: 18,
    risk: 'Medium',
    liquidity: 'High',
    taxRate: 0.15, // 15% long-term capital gains tax
    inflationRate: 0.03,
  },
  fd: {
    name: 'Fixed Deposit',
    description: 'Bank fixed deposit with guaranteed returns',
    defaultReturn: 6,
    minReturn: 3,
    maxReturn: 8,
    risk: 'Low',
    liquidity: 'Medium',
    taxRate: 0.3, // Interest is taxed as income
    inflationRate: 0.03,
  },
  stocks: {
    name: 'Stock Market',
    description: 'Direct investment in stocks',
    defaultReturn: 15,
    minReturn: -20,
    maxReturn: 30,
    risk: 'High',
    liquidity: 'High',
    taxRate: 0.15, // Long-term capital gains
    inflationRate: 0.03,
  },
  bonds: {
    name: 'Government Bonds',
    description: 'Low-risk government securities',
    defaultReturn: 5,
    minReturn: 2,
    maxReturn: 8,
    risk: 'Low',
    liquidity: 'Medium',
    taxRate: 0.2, // Varies by country
    inflationRate: 0.03,
  },
  realEstate: {
    name: 'Real Estate',
    description: 'Property investment with rental income',
    defaultReturn: 8,
    minReturn: 4,
    maxReturn: 12,
    risk: 'Medium',
    liquidity: 'Low',
    taxRate: 0.25, // Capital gains tax
    inflationRate: 0.03,
  },
};

type InvestmentType = keyof typeof INVESTMENT_TYPES;

// Interface for projection data points
interface ProjectionPoint {
  year: number;
  value: number;
  principal: number;
  returns: number;
  inflationAdjusted: number;
  cagr: number;
  annualReturn: number;
}

const Calculator = () => {
  const [investmentType, setInvestmentType] = useState<InvestmentType>('sip');
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [investment, setInvestment] = useState(10000);
  const [monthlyInvestment, setMonthlyInvestment] = useState(1000);
  const [returnRate, setReturnRate] = useState(12);
  const [years, setYears] = useState(10);
  const [inflationRate, setInflationRate] = useState(3);
  const [includeTax, setIncludeTax] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('projection');
  
  // Set default return rate when investment type changes
  useEffect(() => {
    const typeConfig = INVESTMENT_TYPES[investmentType];
    setReturnRate(typeConfig.defaultReturn);
    setInflationRate(typeConfig.inflationRate * 100);
  }, [investmentType]);
  
  // Get current investment type configuration
  const getInvestmentConfig = () => INVESTMENT_TYPES[investmentType];
  
  // Format currency with proper localization and symbol placement
  const formatCurrency = (amount: number, showSymbol = true, decimals = 0): string => {
    const { symbol, rate } = CURRENCY_RATES[currency];
    const convertedAmount = amount * rate;
    
    // Determine the locale based on currency
    const locale = {
      'USD': 'en-US',
      'EUR': 'de-DE',
      'JPY': 'ja-JP',
      'GBP': 'en-GB',
      'CNY': 'zh-CN',
      'INR': 'en-IN',
      // Add more locales as needed
    }[currency] || 'en-US';

    const formatOptions: Intl.NumberFormatOptions = {
      style: showSymbol ? 'currency' : 'decimal',
      currency: currency,
      currencyDisplay: 'symbol',
      minimumFractionDigits: 0,
      maximumFractionDigits: decimals || 0,
    };

    // Special handling for currencies that typically use 2 decimal places
    if (['USD', 'EUR', 'GBP', 'AUD', 'CAD', 'SGD', 'NZD', 'CHF'].includes(currency)) {
      formatOptions.minimumFractionDigits = Math.max(2, decimals || 0);
      formatOptions.maximumFractionDigits = Math.max(2, decimals || 2);
    }
    
    // Special handling for Japanese Yen which doesn't use decimals
    if (currency === 'JPY') {
      formatOptions.minimumFractionDigits = 0;
      formatOptions.maximumFractionDigits = 0;
    }
    
    // Special handling for high-value currencies (like IDR, VND)
    if (['IDR', 'VND', 'KRW'].includes(currency)) {
      formatOptions.minimumFractionDigits = 0;
      formatOptions.maximumFractionDigits = 0;
    }
    
    const formatter = new Intl.NumberFormat(locale, formatOptions);
    
    // For non-currency formatting, we'll handle the symbol ourselves
    if (!showSymbol) {
      return formatter.format(convertedAmount);
    }
    
    // For currency formatting, let the formatter handle everything
    if (formatOptions.style === 'currency') {
      return formatter.format(convertedAmount);
    }
    
    // Fallback for custom symbol placement if needed
    const formattedAmount = formatter.format(convertedAmount);
    const symbolPosition = ['EUR', 'GBP'].includes(currency) ? 'after' : 'before';
    
    return symbolPosition === 'before' 
      ? `${symbol}${formattedAmount}` 
      : `${formattedAmount} ${symbol}`;
  };
  
  // Get currency symbol
  const getCurrencySymbol = (): string => CURRENCY_RATES[currency].symbol;

  // Convert amount to USD for calculations (internal use only)
  const toUSD = (amount: number) => amount / CURRENCY_RATES[currency].rate;
  
  // Convert from USD to current currency (internal use only)
  const fromUSD = (amount: number) => amount * CURRENCY_RATES[currency].rate;

  // Calculate future value for SIP (Systematic Investment Plan)
  const calculateSIP = (monthlyPmt: number, rate: number, years: number) => {
    // Convert monthly payment to USD for calculation
    const monthlyPmtUSD = toUSD(monthlyPmt);
    const monthlyRate = rate / 12 / 100;
    const months = years * 12;
    
    // Future Value of Annuity Due formula in USD: FV = PMT × [((1 + r)^n - 1) / r] × (1 + r)
    let fvUSD = 0;
    if (monthlyRate > 0) {
      fvUSD = monthlyPmtUSD * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate);
    } else {
      fvUSD = monthlyPmtUSD * months; // Simple interest if rate is 0
    }
    
    // Convert back to the selected currency and round to nearest whole number
    return Math.round(fromUSD(fvUSD));
  };

  // Calculate future value for Lump Sum (Mutual Funds)
  const calculateLumpSum = (principal: number, rate: number, years: number) => {
    // Convert principal to USD for calculation
    const principalUSD = toUSD(principal);
    
    // Compound Interest formula in USD: A = P(1 + r)^t (compounded annually)
    const fvUSD = principalUSD * Math.pow(1 + (rate / 100), years);
    
    // Convert back to the selected currency and round
    return Math.round(fromUSD(fvUSD));
  };

  // Calculate future value for Fixed Deposit
  const calculateFD = (principal: number, rate: number, years: number) => {
    // Convert principal to USD for calculation
    const principalUSD = toUSD(principal);
    
    // For FDs, interest is typically compounded quarterly (n=4)
    const n = 4; // Quarterly compounding
    const effectiveRate = rate / 100 / n;
    const periods = years * n;
    
    // Compound Interest formula in USD: A = P(1 + r/n)^(n*t)
    const fvUSD = principalUSD * Math.pow(1 + effectiveRate, periods);
    
    // Convert back to the selected currency and round
    return Math.round(fromUSD(fvUSD));
  };

  const calculateProjection = () => {
    const data = [];
    
    for (let year = 0; year <= years; year++) {
      let currentValue;
      let totalInvested;
      
      switch(investmentType) {
        case 'sip':
          currentValue = calculateSIP(monthlyInvestment, returnRate, year);
          totalInvested = monthlyInvestment * 12 * year;
          break;
          
        case 'mutual':
          currentValue = calculateLumpSum(investment, returnRate, year);
          totalInvested = investment;
          break;
          
        case 'fd':
          // For FD, use a conservative rate (typically lower than mutual funds)
          const fdRate = Math.min(returnRate, 8); // Cap FD rate at 8%
          currentValue = calculateFD(investment, fdRate, year);
          totalInvested = investment;
          break;
          
        default:
          currentValue = 0;
          totalInvested = 0;
      }
      
      // Ensure we don't show negative values due to rounding
      const safeValue = Math.max(0, currentValue);
      const safeInvested = Math.min(safeValue, totalInvested);
      
      data.push({
        year: year,
        value: safeValue,
        principal: safeInvested,
        returns: Math.max(0, safeValue - safeInvested)
      });
    }
    
    // Calculate returns for each year
    data.forEach((point, index) => {
      if (index > 0) {
        point.returns = point.value - point.principal;
      }
    });
    
    return data;
  };

  const projectionData = calculateProjection();
  const finalValue = projectionData[projectionData.length - 1].value;
  const totalInvested = investmentType === 'sip' 
    ? monthlyInvestment * 12 * years 
    : investment;
  const totalReturn = finalValue - totalInvested;
  const roiPercentage = ((totalReturn / totalInvested) * 100).toFixed(2);
  
  // Get appropriate step and max values based on currency and investment type
  const getInvestmentParams = () => {
    const rate = CURRENCY_RATES[currency].rate;
    const currencyFactor = CURRENCY_RATES.USD.rate / rate; // Invert the factor
    
    // Define base values in USD
    const baseValues = {
      sip: {
        min: 500,      // $500
        max: 100000,   // $100,000
        step: 1000     // $1,000
      },
      lumpSum: {
        min: 1000,     // $1,000
        max: 10000000, // $10,000,000
        step: 1000     // $1,000
      },
      fd: {
        min: 1000,     // $1,000
        max: 1000000,  // $1,000,000
        step: 1000     // $1,000
      }
    };

    // Get the appropriate base values based on investment type
    const base = investmentType === 'sip' ? baseValues.sip : 
                (investmentType === 'fd' ? baseValues.fd : baseValues.lumpSum);

    // Adjust values based on currency
    const adjustForCurrency = (value: number, roundTo: number) => {
      const adjusted = value * currencyFactor;
      // For currencies with high value (like JPY), we might want smaller steps
      const minStep = currency === 'JPY' ? 100 : 1000;
      const stepSize = Math.max(minStep, Math.round(adjusted / 1000) * 100);
      
      return Math.round(adjusted / roundTo) * roundTo;
    };

    // Special handling for high-value currencies (like JPY, KRW, etc.)
    const isHighValueCurrency = ['JPY', 'KRW', 'VND', 'IDR'].includes(currency);
    const roundTo = isHighValueCurrency ? 1000 : 100;
    
    return {
      min: Math.max(100, adjustForCurrency(base.min, roundTo)),
      max: Math.max(10000, adjustForCurrency(base.max, roundTo * 10)),
      step: Math.max(100, adjustForCurrency(base.step, roundTo / 10))
    };
  };
  
  const investmentParams = getInvestmentParams();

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
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Investment Parameters</h2>
                <div className="flex gap-2">
                  <Select value={investmentType} onValueChange={setInvestmentType}>
                    <SelectTrigger className="w-[160px]">
                      <SelectValue placeholder="Investment Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sip">SIP</SelectItem>
                      <SelectItem value="mutual">Mutual Funds</SelectItem>
                      <SelectItem value="fd">Fixed Deposit</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={currency} onValueChange={(value: CurrencyCode) => setCurrency(value)}>
                    <SelectTrigger className="w-[100px]">
                      <SelectValue placeholder="Currency" />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(CURRENCY_RATES).map(([code, { name, symbol }]) => (
                        <SelectItem key={code} value={code}>
                          {code} ({symbol})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-8">
                {investmentType === 'sip' ? (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="monthlyInvestment" className="text-base font-semibold">
                        Monthly Investment
                      </Label>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">{getCurrencySymbol()}</span>
                        <Input
                          id="monthlyInvestment"
                          type="number"
                          value={monthlyInvestment}
                          onChange={(e) => setMonthlyInvestment(Number(e.target.value))}
                          className="w-32 text-right bg-muted/50 border-border/50"
                        />
                      </div>
                    </div>
                    <Slider
                      value={[monthlyInvestment]}
                      onValueChange={(value) => setMonthlyInvestment(value[0])}
                      min={investmentParams.min}
                      max={investmentParams.max}
                      step={investmentParams.step}
                      className="[&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary"
                    />
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="investment" className="text-base font-semibold">
                        {investmentType === 'fd' ? 'Principal Amount' : 'Investment Amount'}
                      </Label>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">{getCurrencySymbol()}</span>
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
                      min={investmentParams.min}
                      max={investmentParams.max}
                      step={investmentParams.step}
                      className="[&_[role=slider]]:bg-primary [&_[role=slider]]:border-primary"
                    />
                  </div>
                )}

                {/* Expected Return Rate */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="return" className="text-base font-semibold">
                      {investmentType === 'fd' ? 'Interest Rate' : 'Expected Annual Return'}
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
                    max={investmentType === 'fd' ? 15 : 50}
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
                  <span className="text-muted-foreground">
                    {investmentType === 'sip' ? 'Monthly Investment' : 'Initial Investment'}
                  </span>
                  <span className="text-xl font-bold">
                    {formatCurrency(investmentType === 'sip' ? monthlyInvestment : investment)}
                  </span>
                </div>
                {investmentType === 'sip' && (
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Total Invested</span>
                    <span className="text-xl font-bold">{formatCurrency(monthlyInvestment * 12 * years)}</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Final Value</span>
                  <span className="text-xl font-bold text-primary">{formatCurrency(finalValue)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Total Return</span>
                  <span className="text-xl font-bold text-secondary">{formatCurrency(totalReturn)}</span>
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
              
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={projectionData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="hsl(var(--secondary))" stopOpacity={0.2}/>
                      </linearGradient>
                      <linearGradient id="colorPrincipal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.2} />
                    <XAxis 
                      dataKey="year" 
                      stroke="hsl(var(--muted-foreground))"
                      tick={{ fill: 'hsl(var(--muted-foreground))' }}
                      label={{ 
                        value: 'Years', 
                        position: 'insideBottom', 
                        offset: -5, 
                        fill: 'hsl(var(--muted-foreground))' 
                      }}
                    />
                    <YAxis 
                      stroke="hsl(var(--muted-foreground))"
                      tick={{ fill: 'hsl(var(--muted-foreground))' }}
                      tickFormatter={(value) => `${getCurrencySymbol()}${(value / 1000).toFixed(0)}k`}
                      width={80}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                      }}
                      formatter={(value: number, name: string) => {
                        const formattedValue = formatCurrency(value, false);
                        switch(name) {
                          case 'value': return [formattedValue, 'Total Value'];
                          case 'principal': return [formattedValue, 'Total Invested'];
                          case 'returns': return [formattedValue, 'Returns'];
                          default: return [formattedValue, name];
                        }
                      }}
                      labelFormatter={(label) => `Year ${label}`}
                    />
                    <Legend 
                      formatter={(value) => {
                        switch(value) {
                          case 'value': return 'Total Value';
                          case 'principal': return 'Invested Amount';
                          case 'returns': return 'Returns';
                          default: return value;
                        }
                      }}
                    />
                    {projectionData.length > 0 && (
                      <ReferenceLine 
                        y={projectionData[0].value} 
                        stroke="hsl(var(--accent))" 
                        strokeDasharray="3 3"
                        label={{ 
                          value: 'Initial Investment', 
                          position: 'insideBottomLeft',
                          fill: 'hsl(var(--muted-foreground))',
                          fontSize: 12
                        }}
                      />
                    )}
                    <Line 
                      type="monotone" 
                      dataKey="value" 
                      name="Total Value"
                      stroke="url(#colorValue)"
                      strokeWidth={3}
                      dot={{ r: 3, fill: 'hsl(var(--primary))' }}
                      activeDot={{ r: 6, stroke: 'hsl(var(--primary))', strokeWidth: 2, fill: 'hsl(var(--card))' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="principal" 
                      name="Invested Amount"
                      stroke="hsl(var(--accent))"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={false}
                      activeDot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/20">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    <span className="font-semibold text-primary">Note:</span> 
                    {investmentType === 'sip' 
                      ? 'SIP returns are calculated using the future value of an annuity due formula.'
                      : investmentType === 'fd' 
                        ? 'FD returns are calculated with quarterly compounding at the specified interest rate.'
                        : 'Mutual fund returns are calculated using compound annual growth rate (CAGR).'}
                    {' '}Actual returns may vary based on market conditions and are not guaranteed.
                  </p>
                  <div className="flex justify-between items-center text-xs text-muted-foreground/70">
                    <span>Currency rates are for reference only. Last updated: {new Date().toLocaleDateString()}</span>
                    <button 
                      onClick={() => {
                        setInvestmentType('sip');
                        setCurrency('USD');
                        setMonthlyInvestment(1000);
                        setInvestment(10000);
                        setReturnRate(12);
                        setYears(10);
                      }}
                      className="text-primary hover:underline"
                    >
                      Reset Calculator
                    </button>
                  </div>
                </div>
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
