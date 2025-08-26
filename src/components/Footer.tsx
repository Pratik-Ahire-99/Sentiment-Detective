import { Heart, Brain } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-4">Great Job Learning! 🎓</h3>
            <p className="text-lg opacity-90 mb-6">
              You've learned about sentiment analysis and how AI can understand human emotions in text!
              Keep exploring and stay curious about technology! 🚀
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="flex flex-col items-center">
              <Heart className="w-12 h-12 mb-3 text-red-400" />
              <h4 className="font-bold mb-2">What You Learned</h4>
              <p className="text-sm opacity-80">
                How computers understand feelings in text through sentiment analysis
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Brain className="w-12 h-12 mb-3 text-blue-400" />
              <h4 className="font-bold mb-2">AI Skills</h4>
              <p className="text-sm opacity-80">
                Pattern recognition, text analysis, and machine learning basics
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 mb-3 bg-yellow-400 rounded-full flex items-center justify-center text-2xl">
                🔬
              </div>
              <h4 className="font-bold mb-2">Keep Exploring</h4>
              <p className="text-sm opacity-80">
                Try analyzing messages from friends, books, or movies!
              </p>
            </div>
          </div>

          <div className="border-t border-background/20 pt-8">
            <p className="text-sm opacity-70">
              Built for young learners with ❤️ | Educational Project | 
              <span className="ml-2">Made to make AI learning fun and accessible! 🤖</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};