import { Button } from "@/components/ui/button";

export const Header = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-primary rounded-full animate-pulse-glow"></div>
          <h1 className="text-xl font-bold bg-gradient-hero bg-clip-text text-transparent">
            Sentiment Detective
          </h1>
        </div>
        
        <nav className="hidden md:flex items-center gap-4">
          <Button 
            variant="ghost" 
            onClick={() => scrollToSection('story')}
            className="text-sm font-medium hover:text-primary"
          >
            Story
          </Button>
          <Button 
            variant="ghost" 
            onClick={() => scrollToSection('learn')}
            className="text-sm font-medium hover:text-primary"
          >
            Learn
          </Button>
          <Button 
            variant="ghost" 
            onClick={() => scrollToSection('try-it')}
            className="text-sm font-medium hover:text-primary"
          >
            Try It!
          </Button>
          <Button 
            variant="ghost" 
            onClick={() => scrollToSection('practice')}
            className="text-sm font-medium hover:text-primary"
          >
            Practice
          </Button>
        </nav>

        <Button variant="fun" size="sm" onClick={() => scrollToSection('hero')}>
          Start Learning!
        </Button>
      </div>
    </header>
  );
};