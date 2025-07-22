import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Workflow, TrendingUp, BarChart3, Search, Settings } from "lucide-react";

const services = [
  {
    title: "Workflow & Process Automation",
    description: "Streamline operations with custom automation solutions, from municipal systems to enterprise workflows.",
    icon: Workflow,
    features: ["SimpliGov Implementation", "Process Optimization", "Digital Transformation", "Efficiency Improvements"]
  },
  {
    title: "Predictive Analytics & ML Modeling",
    description: "Build robust machine learning models to predict outcomes and identify patterns in complex datasets.",
    icon: TrendingUp,
    features: ["XGBoost & Neural Networks", "Classification Models", "Clustering Analysis", "Risk Assessment"]
  },
  {
    title: "Data Visualization & Dashboards",
    description: "Transform raw data into compelling visual stories and interactive dashboards for stakeholders.",
    icon: BarChart3,
    features: ["Plotly Visualizations", "Interactive Dashboards", "Executive Reporting", "Trend Analysis"]
  },
  {
    title: "Product Research Support",
    description: "Leverage data science methodologies to inform product decisions and validate market opportunities.",
    icon: Search,
    features: ["Market Analysis", "User Behavior Insights", "A/B Testing", "Product Metrics"]
  },
  {
    title: "Public Sector Tech Implementation",
    description: "Specialized expertise in implementing technology solutions for government and civic organizations.",
    icon: Settings,
    features: ["Grant System Automation", "Civic Technology", "Compliance Management", "Transparency Tools"]
  }
];

const Services = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
            Services & Expertise
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Helping organizations leverage data and AI for meaningful impact
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <Card 
              key={service.title}
              className="group hover:shadow-elegant transition-all duration-300 hover:-translate-y-2 border-0 shadow-card animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader className="text-center pb-4">
                <div className="mx-auto p-4 bg-gradient-primary rounded-xl mb-4 w-fit">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl font-semibold text-primary group-hover:text-electric-blue transition-colors">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {service.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="pt-0">
                <div>
                  <h4 className="font-medium text-primary mb-3 text-center">Key Capabilities</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-electric-blue rounded-full mr-3 flex-shrink-0"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <div className="max-w-2xl mx-auto p-8 bg-gradient-primary rounded-2xl text-white">
            <h3 className="text-2xl font-semibold mb-4">Ready to Collaborate?</h3>
            <p className="text-white/90 mb-6">
              Let's discuss how data analytics and AI can drive your next project forward.
            </p>
            <a 
              href="mailto:yash.sanjose@gmail.com"
              className="inline-flex items-center px-6 py-3 bg-white text-navy rounded-lg hover:bg-gray-100 transition-colors font-medium shadow-lg"
            >
              Start a Conversation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;