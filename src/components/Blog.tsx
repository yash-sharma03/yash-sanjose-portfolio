import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, ExternalLink } from "lucide-react";

const Blog = () => {
  const articles = [
    {
      id: 1,
      title: "Investing in My Community",
      description: "I reflect on my beginnings at the City of San Jose, where I support smaller businesses through grants and data analysis, showcasing my role in growing the local economy.",
      date: "Nov 12, 2024",
      category: "Community Impact",
      excerpt: "Coming from a background with a family business in the San Jose area, I understand the challenges many smaller businesses face. As a Digital and Information Systems intern for the City of San Jose Office of Economic Development, I've had the opportunity to distribute Storefront Improvement Grants ranging from $10,000 to $15,000...",
      url: "https://www.scu.edu/business/undergraduates/beyond-the-classroom/community-fellows/blogs/yash-sharma--investing-in-my-community-.html",
      tags: ["Data Analysis", "Economic Development", "Grant Management"]
    },
    {
      id: 2,
      title: "Empowering Small Businesses",
      description: "My Experience on how communication, problem-solving, and outreach can make government grants more accessible and impactful for small businesses.",
      date: "Feb 13, 2025",
      category: "Public Service",
      excerpt: "Through my experience as an intern at the City of San Jose Office of Economic Development, I've gained a fresh perspective on how business skills directly impact government, non-profits, and community-driven organizations. Working in the public sector has shown me how skills like project management, communication, and stakeholder coordination are essential...",
      url: "https://www.scu.edu/business/undergraduates/beyond-the-classroom/community-fellows/blogs/yash-sharma-empowering-small-businesses-.html",
      tags: ["Communication", "Project Management", "Small Business Support"]
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Latest Articles
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Insights from my experience in economic development, data analysis, and community impact at Santa Clara University
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {articles.map((article) => (
            <Card key={article.id} className="group hover:shadow-elegant transition-all duration-300 border-2 hover:border-electric-blue/20">
              <CardHeader>
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="secondary" className="bg-electric-blue/10 text-electric-blue border-electric-blue/20">
                    {article.category}
                  </Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    {article.date}
                  </div>
                </div>
                <CardTitle className="text-2xl group-hover:text-electric-blue transition-colors">
                  {article.title}
                </CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  {article.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {article.excerpt}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {article.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                
                <Button 
                  variant="outline" 
                  className="w-full border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-white transition-all duration-300"
                  onClick={() => window.open(article.url, '_blank')}
                >
                  Read Full Article
                  <ExternalLink className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;