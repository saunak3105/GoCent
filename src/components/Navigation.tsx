import { Link } from "react-router-dom";
import { Button } from "./ui/button";

const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-glass">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src="/logo2.png" 
              alt="GoCent Logo" 
              className="h-10 w-auto" 
            />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
              Home
            </Link>
            <Link to="/dashboard" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
              Dashboard
            </Link>
            <Link to="/calculator" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
              Calculator
            </Link>
            <Link to="/insights" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
              Insights
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
