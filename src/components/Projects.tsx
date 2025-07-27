import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, GitBranch, TrendingUp, Database, Users } from "lucide-react";

const projects = [
  {
    title: "LinkedIn Job Postings Clustering",
    year: "2025",
    description: "Clustered 6K+ job postings into role-based and geographic insights, revealing skill trends and market patterns using advanced machine learning techniques.",
    tools: ["K-Means", "Agglomerative Clustering", "TF-IDF", "t-SNE", "Plotly"],
    icon: TrendingUp,
    highlights: ["6,000+ job postings analyzed", "Role-based clustering", "Geographic insights", "Skill trend visualization"],
    githubUrl: "https://github.com/yash-sharma03/Exploring-Data-Careers-Through-Clustering-Algorithms"
  },
  {
    title: "Car Accident Severity Prediction",
    year: "2025", 
    description: "Trained predictive models on 7.7M traffic records to identify accident severity patterns, revealing critical urban rush hour risk factors.",
    tools: ["SMOTE", "XGBoost", "SVM", "Neural Networks"],
    icon: GitBranch,
    highlights: ["7.7M records processed", "Multiple ML algorithms", "Urban risk analysis", "Rush hour insights"],
    githubUrl: "https://github.com/yash-sharma03/CarAccidentSeverityPrediction"
  },
  {
    title: "Homelessness Trends Analysis",
    year: "2021–2023",
    description: "Comprehensive study analyzing the impacts of COVID relief programs and income disparity on California homelessness trends using regression models.",
    tools: ["Regression Models", "Public Datasets", "Statistical Analysis"],
    icon: Users,
    highlights: ["3-year trend analysis", "COVID impact study", "Income disparity research", "California focus"],
    githubUrl: "https://github.com/yash-sharma03/COVID19-impact-on-homelessness"
  },
  {
    title: "SCU Alumni Database Redesign",
    year: "2023",
    description: "Redesigned university alumni database system with improved ER modeling to enhance student-alumni networking capabilities and connection tools.",
    tools: ["MySQL", "ER Modeling", "Database Design"],
    icon: Database,
    highlights: ["Database optimization", "Networking tools", "Student-alumni connections", "System redesign"]
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Exploring data science, machine learning, and AI solutions across diverse domains
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <Card 
              key={project.title}
              className="group hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 border-0 shadow-card"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-gradient-primary rounded-lg">
                    <project.icon className="w-6 h-6 text-white" />
                  </div>
                  <Badge variant="secondary" className="bg-electric-blue/10 text-electric-blue border-electric-blue/20">
                    {project.year}
                  </Badge>
                </div>
                <CardTitle className="text-xl font-semibold text-primary group-hover:text-electric-blue transition-colors">
                  {project.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {project.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div className="space-y-6">
                  <div>
                    <h4 className="font-medium text-primary mb-3">Key Highlights</h4>
                    <ul className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                      {project.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-center">
                          <div className="w-1.5 h-1.5 bg-electric-blue rounded-full mr-2 flex-shrink-0"></div>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-primary mb-3">Tools & Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tools.map((tool) => (
                        <Badge 
                          key={tool} 
                          variant="outline"
                          className="bg-muted/50 hover:bg-electric-blue/10 hover:border-electric-blue/30 transition-colors"
                        >
                          {tool}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  {project.githubUrl && (
                    <div className="pt-4 border-t border-border">
                      <Button 
                        variant="outline" 
                        size="sm"
                        className="w-full bg-muted/50 hover:bg-electric-blue/10 hover:border-electric-blue/30 transition-colors"
                        onClick={() => window.open(project.githubUrl, '_blank')}
                      >
                        <ExternalLink className="mr-2 w-4 h-4" />
                        View on GitHub
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg"
            className="border-2 border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-white transition-all duration-300"
            onClick={() => window.open('https://github.com/yash-sharma03', '_blank')}
          >
            <ExternalLink className="mr-2 w-4 h-4" />
            View More on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;