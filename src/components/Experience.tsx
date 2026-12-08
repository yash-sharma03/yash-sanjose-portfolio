import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    company: "ArcVision",
    role: "Head of Growth",
    period: "2026 – Present",
    location: "San Jose, CA",
    description: "Leading growth for an AI basketball training app on the App Store",
    achievements: [
      "Drove 600 downloads and 350 followers within two weeks of App Store launch through organic TikTok and Instagram content",
      "Wrote 334 coaching scripts across six AI coach personas powering real time, play by play coaching in Premium",
      "Designed the Free and Premium pricing model ($10/month or $60/year) and built the Premium scouting report",
      "Positioned ArcVision as the first 1v1 basketball training app tracked from a single phone camera"
    ],
    type: "Startup"
  },
  {
    company: "PwC",
    role: "Digital Assurance & Transparency Associate",
    period: "Jun 2025 – Present",
    location: "San Jose, CA",
    description: "Driving digital assurance initiatives for enterprise clients",
    achievements: [
      "Built Power BI Dashboard summarizing 1,000+ hours of project progress across six data sources",
      "Tested 100+ key controls via statistical sampling and code review (SQL, Python, Bash, ABAP, Perl)",
      "Led client meetings at Fortune 500 companies to evaluate IT infrastructure risks"
    ],
    type: "Consulting"
  },
  {
    company: "City of San Jose",
    role: "Data Systems & Operations Analyst Intern",
    period: "Aug 2024 – Jun 2025",
    location: "San Jose, CA",
    description: "Leading digital transformation initiatives for municipal operations",
    achievements: [
      "Automated grants processing using SimpliGov platform",
      "Reduced review time and improved transparency across departments", 
      "Presented system improvements to City CIO and leadership team",
      "Streamlined workflow processes for multiple city departments"
    ],
    type: "Public Sector"
  },
  {
    company: "PwC",
    role: "Digital Assurance & Transparency Intern",
    period: "Jun 2024 – Aug 2024",
    location: "San Francisco, CA",
    description: "Providing audit assurance for enterprise technology systems",
    achievements: [
      "Tested IT General and Automated Controls for Fortune 500 clients",
      "Analyzed SQL queries and ERP systems for public companies",
      "Provided internal audit recommendations for process improvements",
      "Supported digital transformation audit engagements"
    ],
    type: "Consulting"
  },
  {
    company: "FedEx Ground",
    role: "Business Operations Associate",
    period: "Aug 2021 – Dec 2023",
    location: "San Jose, CA",
    description: "Optimizing logistics operations through data-driven solutions",
    achievements: [
      "Optimized delivery routes and reduced operational costs by $6,000+",
      "Supported delivery operations and seasonal logistics planning",
      "Built team-based solutions with 30+ drivers and operations staff",
      "Implemented process improvements for peak season efficiency"
    ],
    type: "Operations"
  }
];

const Experience = () => {
  return (
    <section className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
            Professional Experience
          </h2>
        </div>
        
        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <Card 
              key={`${exp.company}-${exp.period}`}
              className="group hover:shadow-elegant transition-all duration-300 border-0 shadow-card animate-fade-in"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <CardHeader className="pb-4">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-gradient-primary rounded-lg">
                        <Building2 className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-xl font-semibold text-primary group-hover:text-electric-blue transition-colors">
                          {exp.role}
                        </CardTitle>
                        <CardDescription className="text-lg font-medium text-navy">
                          {exp.company}
                        </CardDescription>
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-4">{exp.description}</p>
                  </div>
                  
                  <div className="flex flex-col gap-2 md:items-end">
                    <Badge variant="secondary" className="bg-electric-blue/10 text-electric-blue border-electric-blue/20 w-fit">
                      {exp.type}
                    </Badge>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {exp.period}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      {exp.location}
                    </div>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div>
                  <h4 className="font-medium text-primary mb-3">Key Achievements</h4>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-electric-blue rounded-full mr-3 mt-2 flex-shrink-0"></div>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-6">
            Want to learn more about my professional journey?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://linkedin.com/in/yashsharma123" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-gradient-primary text-white rounded-lg hover:opacity-90 transition-opacity shadow-elegant hover:shadow-lg"
            >
              <Building2 className="mr-2 w-4 h-4" />
              View LinkedIn Profile
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
