import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Mail, Phone, Linkedin, Github, MapPin, Download, FileText, MessageCircle } from "lucide-react";
import { ContractForm } from "./ContractForm";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "yash.sanjose@gmail.com",
    href: "mailto:yash.sanjose@gmail.com",
    primary: true
  },
  {
    icon: Phone,
    label: "Phone",
    value: "408-708-8562",
    href: "tel:408-708-8562"
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/yashsharma123",
    href: "https://linkedin.com/in/yashsharma123"
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/yash-sharma03",
    href: "https://github.com/yash-sharma03"
  }
];

const Contact = () => {
  return (
    <section className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
            Let's Connect
          </h2>
          <div className="flex items-center justify-center gap-2 mb-6">
            <MapPin className="w-5 h-5 text-electric-blue" />
            <span className="text-xl text-muted-foreground">San Jose, California</span>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Always open to discussing new opportunities, collaborations, and innovative projects 
            at the intersection of data science and AI.
          </p>
        </div>
        
        <Tabs defaultValue="contact" className="max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="contact" className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4" />
              Contact Info
            </TabsTrigger>
            <TabsTrigger value="contract" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Project Contract
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="contact" className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              {contactInfo.map((contact, index) => (
                <Card 
                  key={contact.label}
                  className={`group hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 border-0 shadow-card animate-fade-in ${
                    contact.primary ? 'ring-2 ring-electric-blue/20' : ''
                  }`}
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <CardContent className="p-6">
                    <a 
                      href={contact.href}
                      target={contact.href.startsWith('http') ? '_blank' : undefined}
                      rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="flex items-center group-hover:text-electric-blue transition-colors"
                    >
                      <div className="p-3 bg-gradient-primary rounded-lg mr-4">
                        <contact.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-primary mb-1">{contact.label}</h3>
                        <p className="text-muted-foreground group-hover:text-electric-blue transition-colors">
                          {contact.value}
                        </p>
                      </div>
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="text-center">
              <Card className="inline-block border-0 shadow-card bg-gradient-primary">
                <CardContent className="p-8 text-center text-white">
                  <h3 className="text-2xl font-semibold mb-4">Ready to Work Together?</h3>
                  <p className="text-white/90 mb-6 max-w-md">
                    Whether you need data analysis, automation solutions, or AI consulting, 
                    I'm here to help turn your ideas into impactful results.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button 
                      size="lg"
                      className="bg-white text-navy hover:bg-gray-100 transition-colors shadow-lg"
                      onClick={() => window.open('mailto:yash.sanjose@gmail.com')}
                    >
                      <Mail className="mr-2 w-4 h-4" />
                      Send Message
                    </Button>
                    <Button 
                      variant="outline" 
                      size="lg"
                      className="border-2 border-white text-white hover:bg-white/10 transition-colors"
                      onClick={() => window.open('https://linkedin.com/in/yashsharma123', '_blank')}
                    >
                      <Download className="mr-2 w-4 h-4" />
                      View Resume
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="contract">
            <ContractForm />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default Contact;