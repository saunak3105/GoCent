import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import { Button } from "./ui/button";
import { ArrowRight, TrendingUp, PieChart, LineChart, Sparkles, Zap, BarChart3, Rocket } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-bg.jpg";

// Animated background grid component
const AnimatedGrid = () => {
  return (
    <div className="absolute inset-0 overflow-hidden opacity-20">
      <div className="absolute inset-0 bg-grid-pattern"></div>
      <motion.div 
        className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      />
    </div>
  );
};

// Floating particle component
const FloatingParticle = ({ delay = 0, size = 1, x = '0%', y = '0%', color = 'primary' }) => {
  const colors = {
    primary: 'bg-primary/30',
    secondary: 'bg-secondary/30',
    accent: 'bg-accent/30'
  };

  return (
    <motion.div
      className={`absolute rounded-full ${colors[color] || colors.primary}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        x,
        y,
        filter: 'blur(2px)'
      }}
      initial={{ opacity: 0, y: 50 }}
      animate={{
        opacity: [0, 1, 0],
        y: [50, -50, -100],
        x: [0, Math.random() * 100 - 50],
      }}
      transition={{
        duration: 5 + Math.random() * 5,
        delay,
        repeat: Infinity,
        repeatType: 'loop',
        ease: 'easeInOut'
      }}
    />
  );
};

// Animated stat component
const AnimatedStat = ({ value, label, icon: Icon, color = 'primary' }) => {
  const colors = {
    primary: 'text-primary',
    secondary: 'text-secondary',
    accent: 'text-accent'
  };

  return (
    <motion.div 
      className="space-y-2"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center justify-center gap-2">
        <Icon className={`h-6 w-6 ${colors[color]}`} />
        <motion.div 
          className={`text-3xl font-bold ${colors[color]}`}
          initial={{ scale: 0.8 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ 
            type: 'spring',
            stiffness: 100,
            damping: 10,
            delay: 0.2
          }}
        >
          {value}
        </motion.div>
      </div>
      <p className="text-sm text-muted-foreground">{label}</p>
    </motion.div>
  );
};

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);

  // Generate random particles
  const particles = Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    size: Math.random() * 6 + 2,
    delay: Math.random() * 2,
    x: `${Math.random() * 100}%`,
    y: `${Math.random() * 100}%`,
    color: ['primary', 'secondary', 'accent'][Math.floor(Math.random() * 3)]
  }));

  return (
    <section 
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <AnimatedGrid />
        
        {/* Animated gradient overlay */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background/95 to-secondary/5"
          style={{
            opacity: 0.2,
            backgroundImage: 'radial-gradient(at 30% 40%, rgba(99, 102, 241, 0.1) 0px, transparent 50%), radial-gradient(at 70% 60%, rgba(236, 72, 153, 0.1) 0px, transparent 50%)',
          }}
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'linear',
          }}
        />

        {/* Floating particles */}
        {particles.map((particle) => (
          <FloatingParticle key={particle.id} {...particle} />
        ))}

        {/* Animated orbs */}
        <motion.div 
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/10 blur-3xl"
          style={{
            y: y1,
            x: '-20%',
            opacity: 0.3,
            scale: 1.5
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
          }}
        />
        <motion.div 
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-secondary/10 blur-3xl"
          style={{
            y: y2,
            x: '20%',
            opacity: 0.3,
            scale: 1.5
          }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
            delay: 1
          }}
        />
      </div>

      <div className="container relative z-20 px-4 lg:px-8">
        <motion.div 
          className="max-w-4xl mx-auto text-center space-y-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Animated Badge */}
          <motion.div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background/80 backdrop-blur-md border border-border/50 text-sm mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <motion.div 
              className="w-2 h-2 rounded-full bg-primary"
              animate={{ 
                boxShadow: ['0 0 0 0 rgba(99, 102, 241, 0.7)', '0 0 0 10px rgba(99, 102, 241, 0)'],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: 'loop',
              }}
            />
            <span className="text-foreground/80">The Future of Investment Tracking</span>
          </motion.div>

          {/* Main Heading with Animated Gradient */}
          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground via-foreground/90 to-foreground/80"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.span 
              className="block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              Turn Every Cent
            </motion.span>
            <motion.span 
              className="relative inline-block mt-2"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5, type: 'spring', stiffness: 100 }}
            >
              <span className="relative z-10 bg-gradient-primary bg-clip-text text-transparent font-extrabold">
                Into Sense
              </span>
              <motion.span 
                className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-10 blur-md transition-opacity duration-300"
                initial={{ scale: 0.98 }}
                animate={{ scale: 1.02 }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut' 
                }}
              />
            </motion.span>
          </motion.h1>

          {/* Animated Subheading */}
          <motion.p 
            className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <span className="inline-block">
              <motion.span 
                className="inline-block"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.7 }}
              >
                Track, analyze, and visualize
              </motion.span>{' '}
              <motion.span 
                className="inline-flex items-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.8 }}
              >
                your investments <Zap className="h-5 w-5 text-yellow-400 ml-1" />
              </motion.span>
            </span>
            <br />
            <motion.span 
              className="inline-block mt-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.9 }}
            >
              in one powerful platform.
            </motion.span>
          </motion.p>

          {/* CTA Button */}
          <motion.div 
            className="flex justify-center pt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            <Link to="/calculator" className="group">
              <Button 
                variant="glass" 
                size="lg" 
                className="relative overflow-hidden group-hover:bg-background/50 transition-all duration-300 px-8"
              >
                <span className="relative z-10 flex items-center">
                  <BarChart3 className="mr-2 h-5 w-5" />
                  Explore Features
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </Button>
            </Link>
          </motion.div>

          {/* Animated Stats */}
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-16 md:pt-24 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, staggerChildren: 0.1 }}
          >
            <AnimatedStat 
              value="$10M+" 
              label="Assets Tracked" 
              icon={TrendingUp} 
              color="primary" 
            />
            <AnimatedStat 
              value="50K+" 
              label="Active Users" 
              icon={PieChart} 
              color="secondary" 
            />
            <AnimatedStat 
              value="98%" 
              label="Satisfaction" 
              icon={LineChart} 
              color="accent" 
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
