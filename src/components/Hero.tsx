import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ArrowDown, Mail, MapPin } from "lucide-react";

const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-subtle relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-72 h-72 bg-electric-blue rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-navy rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-in">
            <div className="mb-8 flex justify-center">
              <Avatar className="w-32 h-32 ring-4 ring-electric-blue/20 shadow-elegant">
                <AvatarImage 
                  src="/lovable-uploads/profile-headshot.jpg?v=2" 
                  alt="Yash Sharma" 
                  className="object-cover object-[center_15%]"
                />
                <AvatarFallback className="text-2xl font-bold bg-gradient-primary text-white">YS</AvatarFallback>
              </Avatar>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
              Yash Sharma
            </h1>
            <div className="flex items-center justify-center gap-2 mb-8">
              <MapPin className="w-5 h-5 text-slate" />
              <span className="text-slate font-medium">San Jose, California</span>
            </div>
          </div>
          
          <div className="animate-slide-in">
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
              I bring experience across both the public and private sectors, working at the intersection of data, technology, and operations to drive meaningful impact. I'm especially interested in AI, nonprofit innovation, and emerging technologies, and I'm always looking for opportunities to collaborate and build solutions that create real-world value.
            </p>
          </div>
          
          <div className="animate-scale-in flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-gradient-primary hover:opacity-90 transition-all duration-300 shadow-elegant hover:shadow-lg transform hover:-translate-y-1"
              onClick={scrollToProjects}
            >
              View My Work
              <ArrowDown className="ml-2 w-4 h-4" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-2 border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-white transition-all duration-300"
              onClick={() => window.open('/lovable-uploads/7aa6299f-651f-4d7c-be2f-11b5913b5d4a.png', '_blank')}
            >
              View Resume
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-2 border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-white transition-all duration-300"
              onClick={() => window.open('mailto:yash.sanjose@gmail.com')}
            >
              <Mail className="mr-2 w-4 h-4" />
              Get In Touch
            </Button>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-6 h-6 text-slate" />
      </div>
    </section>
  );
};

export default Hero;