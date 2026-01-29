import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Card } from '@/components/ui/card';
import { ArrowRight, ArrowLeft, User, BookOpen, Brain, Target, Briefcase } from 'lucide-react';
import { StudentInput } from '@/utils/recommendationEngine';

const interests = [
  'AI',
  'Machine Learning',
  'Data Science',
  'Robotics',
  'IoT',
  'Web Development',
  'Mobile Development',
  'Cloud Computing',
  'Cybersecurity',
  'Core Engineering',
  'Manufacturing',
  'Management',
  'Consulting',
  'Research',
];

const StudentForm = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<StudentInput>({
    name: '',
    cgpa: 7.0,
    mathScore: 70,
    programmingScore: 70,
    coreSubjectScore: 70,
    skillLevel: 'intermediate',
    interests: [],
    hasInternship: false,
    projectCount: 0,
    careerPreference: '',
  });

  const totalSteps = 5;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = () => {
    // Store in sessionStorage for results page
    sessionStorage.setItem('studentData', JSON.stringify(formData));
    navigate('/results');
  };

  const toggleInterest = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                <User className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">Basic Information</h2>
                <p className="text-muted-foreground">Let's start with some basics</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-foreground font-medium">Your Name (Optional)</Label>
                <Input
                  id="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-2 h-12 bg-background border-border"
                />
              </div>

              <div>
                <Label className="text-foreground font-medium">CGPA / GPA (out of 10)</Label>
                <div className="mt-4 px-2">
                  <Slider
                    value={[formData.cgpa]}
                    onValueChange={([value]) => setFormData({ ...formData, cgpa: value })}
                    min={0}
                    max={10}
                    step={0.1}
                    className="w-full"
                  />
                  <div className="flex justify-between mt-2">
                    <span className="text-sm text-muted-foreground">0</span>
                    <span className="text-lg font-bold text-primary">{formData.cgpa.toFixed(1)}</span>
                    <span className="text-sm text-muted-foreground">10</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl gradient-accent flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-accent-foreground" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">Academic Performance</h2>
                <p className="text-muted-foreground">Rate your subject-wise performance</p>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <Label className="text-foreground font-medium">Mathematics Performance</Label>
                <div className="mt-4 px-2">
                  <Slider
                    value={[formData.mathScore]}
                    onValueChange={([value]) => setFormData({ ...formData, mathScore: value })}
                    min={0}
                    max={100}
                    step={5}
                  />
                  <div className="flex justify-between mt-2">
                    <span className="text-sm text-muted-foreground">Needs Work</span>
                    <span className="text-lg font-bold text-primary">{formData.mathScore}%</span>
                    <span className="text-sm text-muted-foreground">Excellent</span>
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-foreground font-medium">Programming Performance</Label>
                <div className="mt-4 px-2">
                  <Slider
                    value={[formData.programmingScore]}
                    onValueChange={([value]) => setFormData({ ...formData, programmingScore: value })}
                    min={0}
                    max={100}
                    step={5}
                  />
                  <div className="flex justify-between mt-2">
                    <span className="text-sm text-muted-foreground">Needs Work</span>
                    <span className="text-lg font-bold text-primary">{formData.programmingScore}%</span>
                    <span className="text-sm text-muted-foreground">Excellent</span>
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-foreground font-medium">Core Subjects Performance</Label>
                <div className="mt-4 px-2">
                  <Slider
                    value={[formData.coreSubjectScore]}
                    onValueChange={([value]) => setFormData({ ...formData, coreSubjectScore: value })}
                    min={0}
                    max={100}
                    step={5}
                  />
                  <div className="flex justify-between mt-2">
                    <span className="text-sm text-muted-foreground">Needs Work</span>
                    <span className="text-lg font-bold text-primary">{formData.coreSubjectScore}%</span>
                    <span className="text-sm text-muted-foreground">Excellent</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl gradient-success flex items-center justify-center">
                <Brain className="w-6 h-6 text-success-foreground" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">Skills & Interests</h2>
                <p className="text-muted-foreground">Tell us about your skills and what excites you</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <Label className="text-foreground font-medium mb-4 block">Overall Skill Level</Label>
                <RadioGroup
                  value={formData.skillLevel}
                  onValueChange={(value: 'beginner' | 'intermediate' | 'advanced') => 
                    setFormData({ ...formData, skillLevel: value })
                  }
                  className="grid grid-cols-1 md:grid-cols-3 gap-4"
                >
                  {[
                    { value: 'beginner', label: 'Beginner', desc: 'Just getting started' },
                    { value: 'intermediate', label: 'Intermediate', desc: 'Good foundation' },
                    { value: 'advanced', label: 'Advanced', desc: 'Strong expertise' },
                  ].map((option) => (
                    <Label
                      key={option.value}
                      htmlFor={option.value}
                      className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        formData.skillLevel === option.value
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <RadioGroupItem value={option.value} id={option.value} />
                      <div>
                        <p className="font-medium text-foreground">{option.label}</p>
                        <p className="text-sm text-muted-foreground">{option.desc}</p>
                      </div>
                    </Label>
                  ))}
                </RadioGroup>
              </div>

              <div>
                <Label className="text-foreground font-medium mb-4 block">Areas of Interest (Select all that apply)</Label>
                <div className="flex flex-wrap gap-2">
                  {interests.map((interest) => (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => toggleInterest(interest)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        formData.interests.includes(interest)
                          ? 'gradient-primary text-primary-foreground shadow-glow'
                          : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                      }`}
                    >
                      {interest}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl gradient-warm flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-warning-foreground" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">Experience</h2>
                <p className="text-muted-foreground">Your practical experience matters</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <Label className="text-foreground font-medium mb-4 block">Have you completed any internships?</Label>
                <div className="flex gap-4">
                  {[
                    { value: true, label: 'Yes' },
                    { value: false, label: 'No' },
                  ].map((option) => (
                    <button
                      key={String(option.value)}
                      type="button"
                      onClick={() => setFormData({ ...formData, hasInternship: option.value })}
                      className={`flex-1 py-4 rounded-xl border-2 font-medium transition-all ${
                        formData.hasInternship === option.value
                          ? 'border-primary bg-primary/5 text-primary'
                          : 'border-border text-muted-foreground hover:border-primary/50'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-foreground font-medium">Number of Projects Completed</Label>
                <div className="mt-4 px-2">
                  <Slider
                    value={[formData.projectCount]}
                    onValueChange={([value]) => setFormData({ ...formData, projectCount: value })}
                    min={0}
                    max={10}
                    step={1}
                  />
                  <div className="flex justify-between mt-2">
                    <span className="text-sm text-muted-foreground">0</span>
                    <span className="text-lg font-bold text-primary">{formData.projectCount} projects</span>
                    <span className="text-sm text-muted-foreground">10+</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                <Target className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-foreground">Career Preference</h2>
                <p className="text-muted-foreground">Any specific career in mind? (Optional)</p>
              </div>
            </div>

            <div>
              <Label htmlFor="careerPreference" className="text-foreground font-medium">
                Career Preference
              </Label>
              <Input
                id="careerPreference"
                placeholder="e.g., Machine Learning Engineer, Data Scientist, Product Manager..."
                value={formData.careerPreference}
                onChange={(e) => setFormData({ ...formData, careerPreference: e.target.value })}
                className="mt-2 h-12 bg-background border-border"
              />
              <p className="text-sm text-muted-foreground mt-2">
                This helps us tailor recommendations to your goals
              </p>
            </div>

            <Card className="p-6 bg-primary/5 border-primary/20">
              <h3 className="font-display font-semibold text-foreground mb-4">Summary</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">CGPA:</span>
                  <span className="ml-2 font-medium text-foreground">{formData.cgpa.toFixed(1)}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Skill Level:</span>
                  <span className="ml-2 font-medium text-foreground capitalize">{formData.skillLevel}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Internship:</span>
                  <span className="ml-2 font-medium text-foreground">{formData.hasInternship ? 'Yes' : 'No'}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Projects:</span>
                  <span className="ml-2 font-medium text-foreground">{formData.projectCount}</span>
                </div>
              </div>
              {formData.interests.length > 0 && (
                <div className="mt-4">
                  <span className="text-muted-foreground text-sm">Interests:</span>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {formData.interests.slice(0, 5).map((interest) => (
                      <span key={interest} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                        {interest}
                      </span>
                    ))}
                    {formData.interests.length > 5 && (
                      <span className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-full">
                        +{formData.interests.length - 5} more
                      </span>
                    )}
                  </div>
                </div>
              )}
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-muted-foreground">Step {step} of {totalSteps}</span>
          <span className="text-sm font-medium text-primary">{Math.round((step / totalSteps) * 100)}%</span>
        </div>
        <div className="h-2 bg-secondary rounded-full overflow-hidden">
          <div 
            className="h-full gradient-primary transition-all duration-500 ease-out"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {/* Form Content */}
      <Card className="p-8 shadow-card border-border">
        {renderStepContent()}

        {/* Navigation */}
        <div className="flex justify-between mt-8 pt-6 border-t border-border">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={step === 1}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>

          {step < totalSteps ? (
            <Button
              onClick={handleNext}
              className="gradient-primary text-primary-foreground flex items-center gap-2"
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              className="gradient-primary text-primary-foreground flex items-center gap-2 shadow-glow"
            >
              Get Recommendations
              <ArrowRight className="w-4 h-4" />
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
};

export default StudentForm;
