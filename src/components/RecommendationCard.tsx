import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { BookOpen, Award, ArrowUpRight, Star } from 'lucide-react';
import { CareerRecommendation } from '@/utils/recommendationEngine';

interface RecommendationCardProps {
  recommendation: CareerRecommendation;
  rank: number;
}

const RecommendationCard = ({ recommendation, rank }: RecommendationCardProps) => {
  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-success';
    if (confidence >= 60) return 'text-primary';
    return 'text-warning';
  };

  const getPriorityStyles = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'medium':
        return 'bg-warning/10 text-warning border-warning/20';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  return (
    <Card className={`overflow-hidden shadow-card hover:shadow-xl transition-all duration-300 ${
      rank === 1 ? 'ring-2 ring-primary shadow-glow' : ''
    }`}>
      {/* Header */}
      <div className={`p-6 ${rank === 1 ? 'gradient-primary' : 'bg-secondary'}`}>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl ${
              rank === 1 ? 'bg-primary-foreground/20' : 'bg-background'
            }`}>
              {recommendation.icon}
            </div>
            <div>
              <div className="flex items-center gap-2">
                {rank === 1 && (
                  <Badge className="bg-warning text-warning-foreground">
                    <Star className="w-3 h-3 mr-1" />
                    Best Match
                  </Badge>
                )}
                {rank > 1 && (
                  <Badge variant="outline" className={rank === 1 ? 'border-primary-foreground/30 text-primary-foreground' : ''}>
                    #{rank} Match
                  </Badge>
                )}
              </div>
              <h3 className={`font-display text-2xl font-bold mt-1 ${
                rank === 1 ? 'text-primary-foreground' : 'text-foreground'
              }`}>
                {recommendation.domain}
              </h3>
              <p className={`text-sm mt-1 ${
                rank === 1 ? 'text-primary-foreground/80' : 'text-muted-foreground'
              }`}>
                {recommendation.description}
              </p>
            </div>
          </div>
          <div className={`text-right ${rank === 1 ? 'text-primary-foreground' : ''}`}>
            <div className={`text-3xl font-bold ${rank === 1 ? '' : getConfidenceColor(recommendation.confidence)}`}>
              {recommendation.confidence}%
            </div>
            <div className={`text-sm ${rank === 1 ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
              match score
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Reasoning */}
        <div className="bg-primary/5 rounded-xl p-4 border border-primary/10">
          <h4 className="font-medium text-foreground flex items-center gap-2 mb-2">
            <Award className="w-4 h-4 text-primary" />
            Why This Fits You
          </h4>
          <p className="text-sm text-muted-foreground">{recommendation.reasoning}</p>
        </div>

        {/* Courses */}
        <div>
          <h4 className="font-display font-semibold text-foreground flex items-center gap-2 mb-4">
            <BookOpen className="w-5 h-5 text-primary" />
            Top 5 Recommended Courses
          </h4>
          <div className="space-y-3">
            {recommendation.courses.map((course, index) => (
              <div 
                key={index}
                className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors group"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                      {course.name}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                    <span>{course.provider}</span>
                    <span>•</span>
                    <span>{course.level}</span>
                    <span>•</span>
                    <span>{course.duration}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <div className="w-16">
                    <Progress value={course.relevance} className="h-1.5" />
                  </div>
                  <span className="text-xs font-medium text-primary w-10 text-right">
                    {course.relevance}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills */}
        <div>
          <h4 className="font-display font-semibold text-foreground mb-4">
            Skills to Develop
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {recommendation.skills.map((skill, index) => (
              <div 
                key={index}
                className="flex items-center justify-between p-3 rounded-lg border border-border"
              >
                <div>
                  <span className="font-medium text-foreground">{skill.name}</span>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {skill.currentLevel} → {skill.targetLevel}
                  </div>
                </div>
                <Badge variant="outline" className={getPriorityStyles(skill.priority)}>
                  {skill.priority}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default RecommendationCard;
