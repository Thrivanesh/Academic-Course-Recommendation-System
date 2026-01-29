import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  ArrowRight, 
  Target, 
  Lightbulb, 
  Code, 
  Database,
  Brain,
  CheckCircle2,
  GraduationCap,
  BookOpen,
  Users
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const About = () => {
  const objectives = [
    'Provide personalized career guidance to engineering students',
    'Leverage machine learning for accurate career predictions',
    'Recommend relevant courses and skill certifications',
    'Bridge the gap between academic knowledge and industry requirements',
  ];

  const technologies = [
    { icon: Code, name: 'React + TypeScript', description: 'Modern frontend framework' },
    { icon: Brain, name: 'ML Classification', description: 'Career prediction algorithm' },
    { icon: Database, name: 'Feature Engineering', description: 'Academic data processing' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-24 pb-16">
        {/* Hero */}
        <section className="gradient-hero py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
                About This Project
              </h1>
              <p className="text-xl text-muted-foreground">
                An intelligent career guidance system designed to help engineering students 
                discover their ideal career path through data-driven recommendations.
              </p>
            </div>
          </div>
        </section>

        {/* Problem Statement */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/10 text-destructive mb-6">
                  <Target className="w-4 h-4" />
                  <span className="text-sm font-medium">Problem Statement</span>
                </div>
                <h2 className="font-display text-3xl font-bold text-foreground mb-6">
                  The Career Confusion Challenge
                </h2>
                <p className="text-muted-foreground mb-4">
                  Many engineering students struggle to identify the right career path that aligns 
                  with their academic strengths, skills, and personal interests. The traditional 
                  approach of generic career counseling often fails to provide personalized guidance.
                </p>
                <p className="text-muted-foreground">
                  This leads to students either choosing careers that don't suit them or feeling 
                  overwhelmed by the vast array of options available in today's job market.
                </p>
              </div>
              <Card className="p-8 border-border bg-secondary/30">
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-destructive font-bold">1</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Lack of Personalization</h4>
                      <p className="text-sm text-muted-foreground">Generic advice doesn't consider individual strengths</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-destructive font-bold">2</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Information Overload</h4>
                      <p className="text-sm text-muted-foreground">Too many options without proper guidance</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center flex-shrink-0">
                      <span className="text-destructive font-bold">3</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Academic-Industry Gap</h4>
                      <p className="text-sm text-muted-foreground">Disconnect between coursework and career requirements</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Solution & Objectives */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/10 text-success mb-6">
                <Lightbulb className="w-4 h-4" />
                <span className="text-sm font-medium">Our Solution</span>
              </div>
              <h2 className="font-display text-3xl font-bold text-foreground mb-4">
                Project Objectives
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                We've developed an intelligent system that addresses these challenges through 
                personalized, data-driven career recommendations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {objectives.map((objective, index) => (
                <Card key={index} className="p-6 border-border hover:border-success/30 transition-colors">
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-success flex-shrink-0" />
                    <p className="text-foreground font-medium">{objective}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl font-bold text-foreground mb-4">
                Technology Used
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Built with modern web technologies and machine learning algorithms
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {technologies.map((tech, index) => (
                <Card key={index} className="p-8 text-center border-border hover:shadow-card transition-all">
                  <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-6 shadow-glow">
                    <tech.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    {tech.name}
                  </h3>
                  <p className="text-muted-foreground text-sm">{tech.description}</p>
                </Card>
              ))}
            </div>

            <Card className="mt-12 p-8 max-w-4xl mx-auto border-border">
              <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                How the ML Algorithm Works
              </h3>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  <strong className="text-foreground">1. Feature Engineering:</strong> The system 
                  processes student input data including CGPA, subject-wise performance, skill levels, 
                  interests, and experience to create a comprehensive profile.
                </p>
                <p>
                  <strong className="text-foreground">2. Classification Model:</strong> A weighted 
                  scoring algorithm evaluates the student's profile against each career domain's 
                  requirements, considering factors like required strengths and interest alignment.
                </p>
                <p>
                  <strong className="text-foreground">3. Recommendation Engine:</strong> Based on 
                  the classification scores, the system generates personalized course recommendations 
                  and skill development paths for the top matching career domains.
                </p>
              </div>
            </Card>
          </div>
        </section>

        {/* Features Overview */}
        <section className="py-16 bg-secondary/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl font-bold text-foreground mb-4">
                Key Features
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { icon: GraduationCap, title: 'Student Profiling', desc: 'Comprehensive academic and skill assessment' },
                { icon: Brain, title: 'ML-Based Prediction', desc: 'Intelligent career domain classification' },
                { icon: BookOpen, title: 'Course Recommendations', desc: 'Curated learning paths for each career' },
                { icon: Users, title: 'Skill Gap Analysis', desc: 'Identify areas for improvement' },
              ].map((feature, index) => (
                <Card key={index} className="p-6 border-border">
                  <feature.icon className="w-10 h-10 text-primary mb-4" />
                  <h3 className="font-display font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-display text-3xl font-bold text-foreground mb-4">
              Ready to Discover Your Career Path?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Take our free assessment and get personalized career recommendations today.
            </p>
            <Link to="/assessment">
              <Button size="lg" className="gradient-primary text-primary-foreground shadow-glow text-lg px-8 py-6">
                Start Assessment
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
