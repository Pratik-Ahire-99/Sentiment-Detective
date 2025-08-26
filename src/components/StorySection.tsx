import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import aiBuddy from "@/assets/ai-buddy.png";
import { MessageCircle, Smile, Frown, Meh } from "lucide-react";

export const StorySection = () => {
  return (
    <section id="story" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Once Upon a Time... 📖
          </h2>
          <p className="text-xl text-muted-foreground">
            Let me tell you a story about how I learned to understand human feelings!
          </p>
        </div>

        {/* Story Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {/* Chapter 1 */}
          <Card className="p-6 shadow-card hover:shadow-glow transition-all duration-300 animate-bounce-in">
            <div className="text-center mb-4">
              <img src={aiBuddy} alt="Confused Robo" className="w-20 h-20 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-primary mb-2">Chapter 1: The Mystery</h3>
            </div>
            <p className="text-foreground mb-4">
              "I was just a young robot who could read words, but I couldn't understand if humans were 
              <span className="text-positive font-semibold"> happy 😊</span>, 
              <span className="text-negative font-semibold"> sad 😢</span>, or 
              <span className="text-neutral font-semibold"> neutral 😐</span> when they wrote messages!"
            </p>
            <div className="flex justify-center">
              <MessageCircle className="w-12 h-12 text-muted animate-float" />
            </div>
          </Card>

          {/* Chapter 2 */}
          <Card className="p-6 shadow-card hover:shadow-glow transition-all duration-300 animate-bounce-in" style={{animationDelay: '0.2s'}}>
            <div className="text-center mb-4">
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-primary rounded-full flex items-center justify-center">
                <Smile className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-2">Chapter 2: Learning Feelings</h3>
            </div>
            <p className="text-foreground mb-4">
              "My teacher showed me thousands of messages from humans. 
              'I love pizza!' meant happy. 'I'm so sad today' meant sad. 
              'The weather is okay' meant neutral. Slowly, I started to see patterns!"
            </p>
            <div className="flex justify-center gap-2">
              <Smile className="w-8 h-8 text-positive animate-pulse" />
              <Frown className="w-8 h-8 text-negative animate-pulse" style={{animationDelay: '0.5s'}} />
              <Meh className="w-8 h-8 text-neutral animate-pulse" style={{animationDelay: '1s'}} />
            </div>
          </Card>

          {/* Chapter 3 */}
          <Card className="p-6 shadow-card hover:shadow-glow transition-all duration-300 animate-bounce-in md:col-span-2 lg:col-span-1" style={{animationDelay: '0.4s'}}>
            <div className="text-center mb-4">
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-accent rounded-full flex items-center justify-center animate-pulse-glow">
                ✨
              </div>
              <h3 className="text-2xl font-bold text-primary mb-2">Chapter 3: Becoming a Detective!</h3>
            </div>
            <p className="text-foreground mb-4">
              "Now I can help other robots and even humans understand feelings in text! 
              This is called <strong className="text-accent">Sentiment Analysis</strong> - 
              being a detective for emotions! Want to learn my secret? Let's do it together!"
            </p>
            <div className="flex justify-center">
              <Button variant="fun" className="animate-pulse">
                Learn My Secret! 🕵️‍♂️
              </Button>
            </div>
          </Card>
        </div>

        {/* Key Learning */}
        <div className="max-w-3xl mx-auto">
          <Card className="p-8 bg-gradient-to-r from-primary/5 to-accent/5 border-2 border-primary/20">
            <div className="text-center">
              <h3 className="text-3xl font-bold text-primary mb-4">What is Sentiment Analysis? 🤔</h3>
              <p className="text-lg text-foreground mb-6">
                It's like being a feelings detective! We look at the words people write and figure out if they're feeling:
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-positive-light rounded-lg">
                  <Smile className="w-12 h-12 text-positive mx-auto mb-2" />
                  <h4 className="font-bold text-positive">Positive 😊</h4>
                  <p className="text-sm">Happy, excited, loving</p>
                </div>
                <div className="p-4 bg-negative-light rounded-lg">
                  <Frown className="w-12 h-12 text-negative mx-auto mb-2" />
                  <h4 className="font-bold text-negative">Negative 😢</h4>
                  <p className="text-sm">Sad, angry, worried</p>
                </div>
                <div className="p-4 bg-neutral-light rounded-lg">
                  <Meh className="w-12 h-12 text-neutral mx-auto mb-2" />
                  <h4 className="font-bold text-neutral">Neutral 😐</h4>
                  <p className="text-sm">Just facts, no strong feelings</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};