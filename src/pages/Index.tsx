import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  GraduationCap, 
  Brain, 
  Target, 
  BookOpen, 
  ArrowRight,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Users
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const Index = () => {
  const features = [
    {
      icon: Brain,
      title: 'Smart Analysis',
      description: 'Our ML-powered engine analyzes your academic profile, skills, and interests to identify the best career paths.',
    },
    {
      icon: Target,
      title: 'Personalized Path',
      description: 'Get recommendations tailored specifically to your strengths, preferences, and career goals.',
    },
    {
      icon: BookOpen,
      title: 'Course Guidance',
      description: 'Discover the exact courses and certifications needed to excel in your chosen career domain.',
    },
  ];

  const stats = [
    { value: '6+', label: 'Career Domains' },
    { value: '30+', label: 'Recommended Courses' },
    { value: '100%', label: 'Free to Use' },
  ];

  const steps = [
    { step: 1, title: 'Enter Your Profile', description: 'Share your academic scores, skills, and interests' },
    { step: 2, title: 'AI Analysis', description: 'Our system processes your data using ML algorithms' },
    { step: 3, title: 'Get Recommendations', description: 'Receive personalized career paths and courses' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">ML-Powered Career Guidance</span>
            </div>
            
            <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-6 animate-slide-up">
              Discover Your Ideal
              <span className="text-gradient-primary"> Career Path</span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
              An intelligent career guidance system designed for engineering students. 
              Get personalized recommendations based on your academic profile and aspirations.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <Link to="/assessment">
                <Button size="lg" className="gradient-primary text-primary-foreground shadow-glow hover:opacity-90 transition-opacity text-lg px-8 py-6">
                  Start Assessment
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/about">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                  Learn More
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 max-w-lg mx-auto animate-fade-in" style={{ animationDelay: '0.3s' }}>
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose CareerGuide?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our platform combines academic data analysis with machine learning to provide accurate career recommendations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="p-8 border-border hover:shadow-card hover:border-primary/20 transition-all duration-300 group"
              >
                <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-glow">
                  <feature.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get your personalized career recommendations in just 3 simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {steps.map((item, index) => (
              <div key={index} className="relative">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center text-2xl font-bold text-primary-foreground mx-auto mb-6 shadow-glow">
                    {item.step}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {item.description}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-border">
                    <ArrowRight className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Domains Preview */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Explore Career Domains
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover diverse career paths across technology, engineering, and management
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { icon: '🤖', name: 'AI & ML' },
              { icon: '📊', name: 'Data Science' },
              { icon: '🦾', name: 'Robotics' },
              { icon: '💻', name: 'Software' },
              { icon: '⚙️', name: 'Core Engineering' },
              { icon: '📈', name: 'Management' },
            ].map((domain, index) => (
              <Card 
                key={index}
                className="p-6 text-center border-border hover:border-primary/30 hover:shadow-card transition-all duration-300 cursor-pointer group"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                  {domain.icon}
                </div>
                <p className="font-medium text-foreground text-sm">{domain.name}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Ready to Find Your Path?
          </h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
            Take our free assessment and discover the career that matches your unique skills and aspirations.
          </p>
          <Link to="/assessment">
            <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-lg px-8 py-6">
              Start Free Assessment
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
