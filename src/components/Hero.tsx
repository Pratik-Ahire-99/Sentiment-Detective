import { Button } from "@/components/ui/button";
import aiBuddy from "@/assets/ai-buddy.png";
import { Brain, Heart, Sparkles } from "lucide-react";

export const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-hero">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-32 h-32 bg-primary rounded-full animate-float"></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-accent rounded-full animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-32 left-32 w-20 h-20 bg-secondary rounded-full animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="max-w-4xl mx-auto">

          {/* Hero Title */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-bounce-in" style={{animationDelay: '0.2s'}}>
            Meet Your
            <span className="block bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
              Sentiment Detective!
            </span>
          </h1>

          {/* AI Buddy Character */}
          <div className="mb-8 animate-bounce-in">
            <img 
              src={aiBuddy} 
              alt="AI Buddy - Your friendly guide to sentiment analysis" 
              className="w-48 h-48 mx-auto animate-float"
            />
          </div>

          {/* Hero Description */}
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl mx-auto animate-bounce-in" style={{animationDelay: '0.4s'}}>
            Hi there! I'm <strong>Robo</strong>, your AI buddy! 🤖 Are you ready to learn how computers can understand feelings in text? 
            Let's go on an amazing adventure together!
          </p>

          {/* Feature Icons 
          <div className="flex justify-center gap-6 mb-8 animate-bounce-in" style={{animationDelay: '0.6s'}}>
            <div className="flex flex-col items-center text-white/80">
              <Brain className="w-12 h-12 mb-2 animate-pulse" />
              <span className="text-sm font-medium">Learn AI</span>
            </div>
            <div className="flex flex-col items-center text-white/80">
              <Heart className="w-12 h-12 mb-2 animate-pulse" style={{animationDelay: '0.5s'}} />
              <span className="text-sm font-medium">Understand Feelings</span>
            </div>
            <div className="flex flex-col items-center text-white/80">
              <Sparkles className="w-12 h-12 mb-2 animate-pulse" style={{animationDelay: '1s'}} />
              <span className="text-sm font-medium">Have Fun!</span>
            </div>
          </div>*/}

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-bounce-in" style={{animationDelay: '0.8s'}}>
            <Button 
              variant="hero" 
              size="lg"
              onClick={() => scrollToSection('story')}
              className="text-lg px-8 py-4"
            >
              Start the Adventure! 🚀
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => scrollToSection('try-it')}
              className="text-lg px-8 py-4 bg-white/10 text-white border-white/30 hover:bg-white/20"
            >
              Try It Now! ⚡
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};