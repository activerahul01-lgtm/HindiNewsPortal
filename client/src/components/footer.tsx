import { Link } from "wouter";
import { Phone, Mail, Facebook, Twitter, Youtube, Instagram } from "lucide-react";

export default function Footer() {
  const categories = [
    "मुख्य समाचार",
    "राजनीति", 
    "खेल",
    "मनोरंजन",
    "व्यापार",
    "तकनीक"
  ];

  return (
    <footer className="bg-primary text-primary-foreground mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="font-bold text-lg mb-4" data-testid="text-footer-title">
              घर तक एक्सप्रेस न्यूज
            </h3>
            <p className="text-primary-foreground/80 text-sm mb-4 font-english" data-testid="text-footer-company">
              AN NEXT MEDIA NETWORK PRIVATE LIMITED
            </p>
            <p className="text-primary-foreground/80 text-sm" data-testid="text-footer-tagline">
              भारत का विश्वसनीय समाचार स्रोत
            </p>
          </div>
          
          {/* Categories */}
          <div>
            <h4 className="font-medium mb-4">श्रेणियां</h4>
            <div className="space-y-2 text-sm">
              {categories.slice(0, 4).map((category) => (
                <button 
                  key={category} 
                  className="block text-primary-foreground/80 hover:text-accent transition-colors text-left"
                  data-testid={`link-footer-category-${category}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          
          {/* Services */}
          <div>
            <h4 className="font-medium mb-4">सेवाएं</h4>
            <div className="space-y-2 text-sm">
              <Link href="/e-paper">
                <button className="block text-primary-foreground/80 hover:text-accent transition-colors text-left" data-testid="link-footer-epaper">
                  ई-पेपर
                </button>
              </Link>
              <Link href="/subscribe">
                <button className="block text-primary-foreground/80 hover:text-accent transition-colors text-left" data-testid="link-footer-subscription">
                  सब्सक्रिप्शन
                </button>
              </Link>
              <Link href="/about">
                <button className="block text-primary-foreground/80 hover:text-accent transition-colors text-left" data-testid="link-footer-about">
                  हमारे बारे में
                </button>
              </Link>
              <Link href="/contact">
                <button className="block text-primary-foreground/80 hover:text-accent transition-colors text-left" data-testid="link-footer-contact">
                  संपर्क करें
                </button>
              </Link>
            </div>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="font-medium mb-4">संपर्क</h4>
            <div className="space-y-2 text-sm text-primary-foreground/80">
              <p className="flex items-center" data-testid="text-footer-phone">
                <Phone className="w-4 h-4 mr-2" />
                +91 11 2345 6789
              </p>
              <p className="flex items-center" data-testid="text-footer-email">
                <Mail className="w-4 h-4 mr-2" />
                info@ghartak.news
              </p>
              <div className="flex space-x-4 mt-4">
                <button className="text-primary-foreground/80 hover:text-accent transition-colors" data-testid="button-social-facebook">
                  <Facebook className="w-5 h-5" />
                </button>
                <button className="text-primary-foreground/80 hover:text-accent transition-colors" data-testid="button-social-twitter">
                  <Twitter className="w-5 h-5" />
                </button>
                <button className="text-primary-foreground/80 hover:text-accent transition-colors" data-testid="button-social-youtube">
                  <Youtube className="w-5 h-5" />
                </button>
                <button className="text-primary-foreground/80 hover:text-accent transition-colors" data-testid="button-social-instagram">
                  <Instagram className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-primary-foreground/20 mt-8 pt-8">
          <div className="text-center text-sm text-primary-foreground/80 mb-4">
            <div className="flex flex-wrap justify-center gap-6 mb-4">
              <Link href="/privacy-policy">
                <button className="hover:text-accent transition-colors" data-testid="link-footer-privacy">
                  गोपनीयता नीति
                </button>
              </Link>
              <Link href="/terms-of-service">
                <button className="hover:text-accent transition-colors" data-testid="link-footer-terms">
                  सेवा की शर्तें
                </button>
              </Link>
              <Link href="/contact">
                <button className="hover:text-accent transition-colors" data-testid="link-footer-contact-bottom">
                  संपर्क करें
                </button>
              </Link>
              <Link href="/about">
                <button className="hover:text-accent transition-colors" data-testid="link-footer-about-bottom">
                  हमारे बारे में
                </button>
              </Link>
            </div>
            <p data-testid="text-footer-copyright">
              &copy; {new Date().getFullYear()} AN NEXT MEDIA NETWORK PRIVATE LIMITED. सभी अधिकार सुरक्षित।
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
