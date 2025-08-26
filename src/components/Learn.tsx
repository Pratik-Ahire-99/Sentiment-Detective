import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "@/components/ui/button";

interface Example {
  text: string;
  sentiment: "positive" | "negative" | "neutral";
  explanation: string;
}

const examples: Example[] = [
  {
    text: "I love my new bike! It's so much fun to ride.",
    sentiment: "positive",
    explanation: "Words like 'love' and 'fun' show happy feelings.",
  },
  {
    text: "I hate rainy days. They make me feel sad.",
    sentiment: "negative",
    explanation: "Words like 'hate' and 'sad' show unhappy feelings.",
  },
  {
    text: "The weather today is cloudy.",
    sentiment: "neutral",
    explanation: "This is just a fact with no strong feelings shown.",
  },
  {
    text: "My teacher is amazing! She always helps us learn.",
    sentiment: "positive",
    explanation: "Words like 'amazing' and 'helps' show appreciation and positive feelings.",
  },
  {
    text: "I'm frustrated because I can't solve this problem.",
    sentiment: "negative",
    explanation: "The word 'frustrated' shows negative emotions about the situation.",
  },
];

export const Learn = () => {
  const [currentExample, setCurrentExample] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);

  const example = examples[currentExample];

  return (
    <section id="learn">
      <Card className="p-8 bg-gradient-to-r from-primary/5 to-accent/5 border-2 border-primary/20">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary mb-4 text-center">
            Let's Look at Examples!
          </CardTitle>
          <CardDescription className="text-lg text-foreground mb-6 text-center">
            Click through these examples to see how sentiment works
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Example Card */}
          <div className="bg-muted p-6 rounded-lg">
            <div className="flex items-start gap-4">
              {getSentimentIcon(example.sentiment)}
              <div className="flex-1">
                <p className="text-lg font-medium mb-2">"{example.text}"</p>
                <span
                  className="ml-2 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 font-semibold"
                >
                  {getSentimentIcon(example.sentiment)}
                  {capitalize(example.sentiment)}
                </span>
              </div>
            </div>

            {showExplanation && (
              <div className="mt-4 p-4 bg-background border rounded-lg">
                <p className="text-muted-foreground">
                  <strong>Why is this {example.sentiment}?</strong>
                  <br />
                  {example.explanation}
                </p>
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="flex gap-2 justify-center">
            <Button
              variant="fun"
              onClick={() =>
                setCurrentExample((prev) => (prev - 1 + examples.length) % examples.length)
              }
            >
              Previous
            </Button>
            <Button variant="fun" onClick={() => setShowExplanation(!showExplanation)}>
              {showExplanation ? "Hide" : "Show"} Explanation
            </Button>
            <Button
              variant="fun"
              onClick={() => setCurrentExample((prev) => (prev + 1) % examples.length)}
            >
              Next
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};

// --- Helpers ---
function getSentimentIcon(sentiment: string): React.ReactNode {
  switch (sentiment) {
    case "positive":
      return <span role="img" aria-label="happy">😊</span>;
    case "negative":
      return <span role="img" aria-label="sad">😞</span>;
    case "neutral":
      return <span role="img" aria-label="neutral">😐</span>;
    default:
      return null;
  }
}

function capitalize(word: string) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}
