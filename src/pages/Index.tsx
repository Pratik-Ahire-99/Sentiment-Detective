import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { StorySection } from "@/components/StorySection";
import { InteractiveAnalyzer } from "@/components/InteractiveAnalyzer";
import { PracticeSection } from "@/components/PracticeSection";
import { Footer } from "@/components/Footer";
import { Learn } from "@/components/Learn";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    // Update document title and meta for SEO
    document.title = "Sentiment Detective - Learn AI Sentiment Analysis for Kids";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Interactive educational app teaching sentiment analysis to 6th graders through storytelling, games, and hands-on AI experiments. Learn how computers understand emotions!');
    }
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <StorySection />
        <Learn />
        <InteractiveAnalyzer />
        <PracticeSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
