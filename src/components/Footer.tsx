import { Heart, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy text-white py-12 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-semibold mb-2">Yash Sharma</h3>
            <p className="text-white/80">Data Analyst & Aspiring AI Product Manager</p>
            <p className="text-white/60 text-sm mt-1">San Jose, California</p>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center text-white/80 text-sm">
              Made with <Heart className="w-4 h-4 mx-1 text-electric-blue" /> using React & Tailwind
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={scrollToTop}
              className="text-white hover:text-electric-blue hover:bg-white/10 transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        <div className="border-t border-white/20 mt-8 pt-6 text-center">
          <p className="text-white/60 text-sm">
            © {new Date().getFullYear()} Yash Sharma. Open to new opportunities and collaborations.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;