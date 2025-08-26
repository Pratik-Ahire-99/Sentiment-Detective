import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Smile, Frown, Meh, Trophy, Star, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Question {
  text: string;
  correct: 'positive' | 'negative' | 'neutral';
  explanation: string;
}

const practiceQuestions: Question[] = [
  {
    text: "I got an A+ on my math test! I'm so proud! 🎉",
    correct: 'positive',
    explanation: "Great job! Words like 'A+', 'proud' and the party emoji show happiness!"
  },
  {
    text: "My dog ran away and I can't find him anywhere... 😭",
    correct: 'negative',
    explanation: "Correct! This shows sadness with words like 'ran away' and the crying emoji."
  },
  {
    text: "The library opens at 9 AM and has 5,000 books.",
    correct: 'neutral',
    explanation: "Perfect! This is just sharing facts with no emotional words."
  },
  {
    text: "I hate broccoli! It tastes absolutely terrible! 🤮",
    correct: 'negative',
    explanation: "Right! 'Hate', 'terrible' and the sick emoji clearly show negative feelings."
  },
  {
    text: "The weather forecast predicts 70 degrees and partly cloudy.",
    correct: 'neutral',
    explanation: "Exactly! Weather forecasts are usually neutral - just information."
  },
  {
    text: "This is the most amazing birthday party ever! I love my friends! ❤️",
    correct: 'positive',
    explanation: "Awesome! 'Amazing', 'love' and the heart emoji show very positive feelings!"
  },
  {
    text: "I'm really nervous about the school play tomorrow...",
    correct: 'negative',
    explanation: "Good catch! 'Nervous' shows worry, which is a negative emotion."
  },
  {
    text: "The store has three aisles and accepts cash or credit cards.",
    correct: 'neutral',
    explanation: "Correct! This is just factual information about a store."
  }
];

export const PracticeSection = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<'positive' | 'negative' | 'neutral' | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [gameComplete, setGameComplete] = useState(false);
  const { toast } = useToast();

  const question = practiceQuestions[currentQuestion];

  const handleAnswer = (answer: 'positive' | 'negative' | 'neutral') => {
    setSelectedAnswer(answer);
    setShowResult(true);
    
    if (answer === question.correct) {
      setScore(score + 1);
      toast({
        title: "Correct! 🎉",
        description: "You're becoming a great sentiment detective!",
      });
    } else {
      toast({
        title: "Not quite right 😊",
        description: "Don't worry, let's learn together!",
        variant: "destructive",
      });
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < practiceQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setGameComplete(true);
    }
  };

  const resetGame = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setGameComplete(false);
  };

  const getScoreMessage = () => {
    const percentage = (score / practiceQuestions.length) * 100;
    if (percentage >= 80) return "🏆 Amazing! You're a Sentiment Detective Master!";
    if (percentage >= 60) return "⭐ Great job! You're getting really good at this!";
    if (percentage >= 40) return "👍 Good try! Keep practicing and you'll be amazing!";
    return "💪 Nice effort! Want to try again? Practice makes perfect!";
  };

  if (gameComplete) {
    return (
      <section id="practice" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <Card className="p-12 shadow-glow bg-gradient-to-br from-primary/5 to-accent/5">
              <Trophy className="w-24 h-24 text-accent mx-auto mb-6 animate-bounce" />
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Congratulations! 🎉
              </h2>
              <p className="text-xl text-muted-foreground mb-6">
                You completed all the practice questions!
              </p>
              <div className="mb-6">
                <div className="text-6xl font-bold text-primary mb-2">
                  {score}/{practiceQuestions.length}
                </div>
                <p className="text-lg text-foreground">
                  {getScoreMessage()}
                </p>
              </div>
              <div className="flex gap-4 justify-center">
                <Button onClick={resetGame} variant="hero" size="lg">
                  <RefreshCw className="w-5 h-5 mr-2" />
                  Play Again!
                </Button>
                <Button 
                  onClick={() => document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' })}
                  variant="outline" 
                  size="lg"
                >
                  Review Story
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="practice" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Practice Time! 🎯
            </h2>
            <p className="text-xl text-muted-foreground mb-4">
              Let's test your sentiment detective skills! Can you guess the feeling?
            </p>
            <div className="flex items-center justify-center gap-4 text-lg">
              <Star className="w-6 h-6 text-accent" />
              <span className="font-semibold">
                Question {currentQuestion + 1} of {practiceQuestions.length}
              </span>
              <Star className="w-6 h-6 text-accent" />
            </div>
            <div className="mt-2 text-primary font-bold text-lg">
              Score: {score}/{practiceQuestions.length}
            </div>
          </div>

          {/* Question Card */}
          <Card className="p-8 shadow-card mb-8 text-center">
            <h3 className="text-2xl font-bold text-foreground mb-6">
              What's the sentiment of this message?
            </h3>
            <div className="p-6 bg-muted/50 rounded-lg mb-8">
              <p className="text-xl text-foreground font-medium">
                "{question.text}"
              </p>
            </div>

            {!showResult ? (
              <div className="grid md:grid-cols-3 gap-4">
                <Button
                  onClick={() => handleAnswer('positive')}
                  variant="positive"
                  size="lg"
                  className="h-20 flex flex-col gap-2"
                >
                  <Smile className="w-8 h-8" />
                  Positive
                </Button>
                <Button
                  onClick={() => handleAnswer('negative')}
                  variant="negative"
                  size="lg"
                  className="h-20 flex flex-col gap-2"
                >
                  <Frown className="w-8 h-8" />
                  Negative
                </Button>
                <Button
                  onClick={() => handleAnswer('neutral')}
                  variant="neutral"
                  size="lg"
                  className="h-20 flex flex-col gap-2"
                >
                  <Meh className="w-8 h-8" />
                  Neutral
                </Button>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Result Display */}
                <div className={`p-6 rounded-lg border-2 ${
                  selectedAnswer === question.correct 
                    ? 'bg-positive-light border-positive' 
                    : 'bg-negative-light border-negative'
                }`}>
                  <div className="text-2xl font-bold mb-2">
                    {selectedAnswer === question.correct ? '✅ Correct!' : '❌ Not quite right!'}
                  </div>
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <span className="text-lg">The correct answer is:</span>
                    {question.correct === 'positive' && <Smile className="w-6 h-6 text-positive" />}
                    {question.correct === 'negative' && <Frown className="w-6 h-6 text-negative" />}
                    {question.correct === 'neutral' && <Meh className="w-6 h-6 text-neutral" />}
                    <span className="text-lg font-bold capitalize">{question.correct}</span>
                  </div>
                  <p className="text-foreground">{question.explanation}</p>
                </div>

                <Button onClick={nextQuestion} variant="hero" size="lg">
                  {currentQuestion < practiceQuestions.length - 1 ? 'Next Question! 🚀' : 'See Results! 🏆'}
                </Button>
              </div>
            )}
          </Card>

          {/* Progress Bar */}
          <div className="w-full bg-muted rounded-full h-3">
            <div 
              className="bg-gradient-primary h-3 rounded-full transition-all duration-500"
              style={{ width: `${((currentQuestion + (showResult ? 1 : 0)) / practiceQuestions.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};