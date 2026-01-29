import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, RefreshCw, Download, Share2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import RecommendationCard from '@/components/RecommendationCard';
import { StudentInput, CareerRecommendation, generateRecommendations } from '@/utils/recommendationEngine';

const Results = () => {
  const navigate = useNavigate();
  const [studentData, setStudentData] = useState<StudentInput | null>(null);
  const [recommendations, setRecommendations] = useState<CareerRecommendation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedData = sessionStorage.getItem('studentData');
    
    if (!storedData) {
      navigate('/assessment');
      return;
    }

    const data = JSON.parse(storedData) as StudentInput;
    setStudentData(data);

    // Simulate ML processing time
    setTimeout(() => {
      const results = generateRecommendations(data);
      setRecommendations(results);
      setIsLoading(false);
    }, 1500);
  }, [navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 flex items-center justify-center gradient-hero">
          <div className="text-center">
            <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center mx-auto mb-6 animate-pulse-soft shadow-glow">
              <RefreshCw className="w-10 h-10 text-primary-foreground animate-spin" />
            </div>
            <h2 className="font-display text-2xl font-bold text-foreground mb-2">
              Analyzing Your Profile
            </h2>
            <p className="text-muted-foreground">
              Our ML engine is processing your data...
            </p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-24 pb-16 bg-background">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <Link to="/assessment" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-2 transition-colors">
                <ArrowLeft className="w-4 h-4" />
                Back to Assessment
              </Link>
              <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                {studentData?.name ? `${studentData.name}'s ` : 'Your '}Career Recommendations
              </h1>
              <p className="text-muted-foreground mt-2">
                Based on your profile, we've identified the top career domains for you
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <Share2 className="w-4 h-4" />
                Share
              </Button>
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export
              </Button>
            </div>
          </div>

          {/* Summary Card */}
          <Card className="p-6 mb-8 gradient-primary text-primary-foreground shadow-glow">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <div className="text-primary-foreground/70 text-sm mb-1">CGPA</div>
                <div className="text-2xl font-bold">{studentData?.cgpa.toFixed(1)}</div>
              </div>
              <div>
                <div className="text-primary-foreground/70 text-sm mb-1">Skill Level</div>
                <div className="text-2xl font-bold capitalize">{studentData?.skillLevel}</div>
              </div>
              <div>
                <div className="text-primary-foreground/70 text-sm mb-1">Projects</div>
                <div className="text-2xl font-bold">{studentData?.projectCount}</div>
              </div>
              <div>
                <div className="text-primary-foreground/70 text-sm mb-1">Top Match</div>
                <div className="text-2xl font-bold">{recommendations[0]?.confidence}%</div>
              </div>
            </div>
          </Card>

          {/* Recommendations */}
          <div className="space-y-8">
            {recommendations.map((recommendation, index) => (
              <div key={recommendation.domain} className="animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <RecommendationCard 
                  recommendation={recommendation} 
                  rank={index + 1}
                />
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="mt-12 text-center">
            <p className="text-muted-foreground mb-4">
              Want to explore different options? Take the assessment again.
            </p>
            <Link to="/assessment">
              <Button variant="outline" size="lg" className="flex items-center gap-2 mx-auto">
                <RefreshCw className="w-4 h-4" />
                Retake Assessment
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Results;
