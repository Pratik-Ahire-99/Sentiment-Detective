import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Smile, Frown, Meh, Sparkles, RotateCcw } from "lucide-react";
import aiBuddy from "@/assets/ai-buddy.png";

const exampleTexts = [
  "I love ice cream! It makes me so happy! 🍦",
  "I'm really sad that my pet fish died today... 😢",
  "The weather report says it will be 75 degrees tomorrow.",
  "This is the worst day ever! Nothing is going right! 😡",
  "I'm so excited for my birthday party this weekend! 🎉",
  "The book has 200 pages and was published in 2020.",
  "I can't wait to see my friends at school tomorrow! 😊",
  "I'm feeling really worried about the math test...",
  "The store opens at 9 AM and closes at 8 PM."
];

interface SentimentResult {
  sentiment: 'positive' | 'negative' | 'neutral';
  confidence: number;
  explanation: string;
}

export const InteractiveAnalyzer = () => {
  const [inputText, setInputText] = useState("");
  const [result, setResult] = useState<SentimentResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyzeSentiment = (text: string): SentimentResult => {
    const positiveWords = ['love', 'happy', 'excited', 'awesome', 'great', 'wonderful', 'amazing', 'fantastic', 'good', 'like', 'enjoy', 'fun', 'best', 'perfect', 'smile', 'laugh'];
    const negativeWords = ['hate', 'sad', 'angry', 'terrible', 'awful', 'bad', 'worst', 'horrible', 'disgusting', 'hate', 'cry', 'upset', 'mad', 'worried', 'scared', 'died'];
    
    const lowerText = text.toLowerCase();
    let positiveCount = 0;
    let negativeCount = 0;
    
    // Count positive and negative words
    positiveWords.forEach(word => {
      if (lowerText.includes(word)) positiveCount++;
    });
    
    negativeWords.forEach(word => {
      if (lowerText.includes(word)) negativeCount++;
    });
    
    // Check for punctuation indicators
    const exclamationMarks = (text.match(/!/g) || []).length;
    const questionMarks = (text.match(/\?/g) || []).length;
    
    // Emoji detection
    const positiveEmojis = ['😊', '😀', '😃', '😄', '🎉', '❤️', '😍', '🥳', '🍦', '🎂'];
    const negativeEmojis = ['😢', '😭', '😡', '😠', '💔', '😰', '😨', '☹️'];
    
    positiveEmojis.forEach(emoji => {
      if (text.includes(emoji)) positiveCount += 2; // Emojis have more weight
    });
    
    negativeEmojis.forEach(emoji => {
      if (text.includes(emoji)) negativeCount += 2; // Emojis have more weight
    });
    
    // Add excitement indicators
    if (exclamationMarks > 0 && positiveCount > 0) positiveCount += 1;
    if (exclamationMarks > 1 && negativeCount > 0) negativeCount += 1;
    
    // Determine sentiment
    let sentiment: 'positive' | 'negative' | 'neutral';
    let confidence: number;
    let explanation: string;
    
    if (positiveCount > negativeCount && positiveCount > 0) {
      sentiment = 'positive';
      confidence = Math.min(90, 60 + (positiveCount * 10));
      explanation = `I found ${positiveCount} positive signals like happy words or emojis! 😊`;
    } else if (negativeCount > positiveCount && negativeCount > 0) {
      sentiment = 'negative';
      confidence = Math.min(90, 60 + (negativeCount * 10));
      explanation = `I detected ${negativeCount} negative signals like sad words or emojis. 😢`;
    } else {
      sentiment = 'neutral';
      confidence = Math.max(70, 90 - Math.abs(positiveCount - negativeCount) * 10);
      explanation = "This looks like neutral text - just sharing information without strong emotions. 😐";
    }
    
    return { sentiment, confidence, explanation };
  };

  const handleAnalyze = () => {
    if (!inputText.trim()) return;
    
    setIsAnalyzing(true);
    
    // Add a small delay to show the animation
    setTimeout(() => {
      const analysis = analyzeSentiment(inputText);
      setResult(analysis);
      setIsAnalyzing(false);
    }, 1000);
  };

  const tryExample = (example: string) => {
    setInputText(example);
    setResult(null);
  };

  const reset = () => {
    setInputText("");
    setResult(null);
  };

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return <Smile className="w-12 h-12 text-positive" />;
      case 'negative':
        return <Frown className="w-12 h-12 text-negative" />;
      default:
        return <Meh className="w-12 h-12 text-neutral" />;
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return 'border-positive bg-positive-light';
      case 'negative':
        return 'border-negative bg-negative-light';
      default:
        return 'border-neutral bg-neutral-light';
    }
  };

  return (
    <section id="try-it" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Try It Yourself! 🚀
            </h2>
            <p className="text-xl text-muted-foreground mb-4">
              Want to see how I analyze feelings? Type some text below or try one of my examples!
            </p>
            <img src={aiBuddy} alt="Robo analyzing" className="w-32 h-32 mx-auto animate-float" />
          </div>

          {/* Main Analyzer */}
          <Card className="p-8 shadow-card mb-8">
            <div className="space-y-6">
              <div>
                <label htmlFor="text-input" className="block text-lg font-semibold text-foreground mb-2">
                  Type your message here:
                </label>
                <Textarea
                  id="text-input"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Write something here... like 'I love playing video games!' or 'I'm sad today...'"
                  className="min-h-[100px] text-lg"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={handleAnalyze}
                  disabled={!inputText.trim() || isAnalyzing}
                  variant="hero"
                  size="lg"
                  className="flex-1"
                >
                  {isAnalyzing ? (
                    <>
                      <Sparkles className="w-5 h-5 animate-spin mr-2" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" />
                      Analyze Feelings!
                    </>
                  )}
                </Button>
                <Button
                  onClick={reset}
                  variant="outline"
                  size="lg"
                >
                  <RotateCcw className="w-5 h-5 mr-2" />
                  Clear
                </Button>
              </div>
            </div>
          </Card>

          {/* Result Display */}
          {result && (
            <Card className={`p-8 shadow-glow border-2 ${getSentimentColor(result.sentiment)} animate-bounce-in`}>
              <div className="text-center">
                <div className="mb-4">
                  {getSentimentIcon(result.sentiment)}
                </div>
                <h3 className="text-3xl font-bold text-foreground mb-2">
                  {result.sentiment.charAt(0).toUpperCase() + result.sentiment.slice(1)} Sentiment!
                </h3>
                <p className="text-lg text-muted-foreground mb-4">
                  Confidence: {result.confidence}%
                </p>
                <p className="text-lg text-foreground">
                  {result.explanation}
                </p>
              </div>
            </Card>
          )}

          {/* Example Texts */}
          <div className="mt-12">
            <h3 className="text-2xl font-bold text-foreground text-center mb-6">
              Try These Examples! 👆
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {exampleTexts.map((example, index) => (
                <Card
                  key={index}
                  className="p-4 cursor-pointer hover:shadow-soft transition-all duration-300 hover:scale-105"
                  onClick={() => tryExample(example)}
                >
                  <p className="text-sm text-foreground">{example}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};