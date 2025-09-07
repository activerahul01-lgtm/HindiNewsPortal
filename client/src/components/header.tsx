import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Calendar, ThermometerSun, Menu, User, Settings, LogOut, Shield } from "lucide-react";

export default function Header() {
  const { user, isAuthenticated } = useAuth();
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const categories = [
    "मुख्य समाचार",
    "राजनीति", 
    "खेल",
    "मनोरंजन",
    "व्यापार",
    "तकनीक"
  ];

  const isActiveRoute = (path: string) => {
    return location === path;
  };

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <header className="bg-primary text-primary-foreground shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="flex justify-between items-center py-2 border-b border-primary-foreground/20 text-sm">
          <div className="flex items-center space-x-4">
            <span className="flex items-center" data-testid="text-date">
              <Calendar className="w-4 h-4 mr-1" />
              आज: {new Date().toLocaleDateString('hi-IN', { 
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              })}
            </span>
            <span className="flex items-center" data-testid="text-weather">
              <ThermometerSun className="w-4 h-4 mr-1" />
              नई दिल्ली: 18°C
            </span>
          </div>
          
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-primary-foreground hover:text-accent"
                    data-testid="button-user-menu"
                  >
                    <Avatar className="w-6 h-6 mr-2">
                      {user?.profileImageUrl && (
                        <AvatarImage src={user.profileImageUrl} alt="Profile" />
                      )}
                      <AvatarFallback className="text-xs bg-primary-foreground/20">
                        {user?.firstName ? user.firstName[0] : user?.email ? user.email[0].toUpperCase() : 'U'}
                      </AvatarFallback>
                    </Avatar>
                    {user?.firstName || user?.email || 'उपयोगकर्ता'}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="px-3 py-2">
                    <p className="text-sm font-medium" data-testid="text-user-name">
                      {user?.firstName && user?.lastName 
                        ? `${user.firstName} ${user.lastName}`
                        : user?.email || 'उपयोगकर्ता'
                      }
                    </p>
                    <p className="text-xs text-muted-foreground" data-testid="text-user-status">
                      {user?.subscriptionStatus === 'active' 
                        ? `${user.subscriptionPlan || 'सक्रिय'} सदस्य`
                        : 'मुफ्त सदस्य'
                      }
                    </p>
                  </div>
                  <DropdownMenuSeparator />
                  
                  {user?.role === 'admin' && (
                    <>
                      <DropdownMenuItem asChild>
                        <Link href="/admin">
                          <Shield className="w-4 h-4 mr-2" />
                          एडमिन डैशबोर्ड
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                    </>
                  )}
                  
                  <DropdownMenuItem asChild>
                    <Link href="/subscribe">
                      <Settings className="w-4 h-4 mr-2" />
                      सब्सक्रिप्शन
                    </Link>
                  </DropdownMenuItem>
                  
                  <DropdownMenuSeparator />
                  
                  <DropdownMenuItem onClick={handleLogout} data-testid="button-logout">
                    <LogOut className="w-4 h-4 mr-2" />
                    लॉगआउट
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={handleLogin}
                  className="text-primary-foreground hover:text-accent"
                  data-testid="button-login"
                >
                  लॉगिन
                </Button>
                <Button 
                  size="sm" 
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                  onClick={handleLogin}
                  data-testid="button-subscribe"
                >
                  सब्सक्राइब करें
                </Button>
              </>
            )}
          </div>
        </div>
        
        {/* Main Header */}
        <div className="flex items-center justify-between py-4">
          <Link href="/" className="flex items-center space-x-4">
            <img 
              src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=80" 
              alt="News Logo" 
              className="w-12 h-12 rounded-full object-cover" 
            />
            <div>
              <h1 className="text-2xl md:text-3xl font-bold" data-testid="text-site-title">
                घर तक एक्सप्रेस न्यूज
              </h1>
              <p className="text-sm text-primary-foreground/80 font-english" data-testid="text-company-name">
                AN NEXT MEDIA NETWORK PRIVATE LIMITED
              </p>
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link 
              href="/" 
              className={`hover:text-accent transition-colors ${
                isActiveRoute('/') ? 'text-accent' : ''
              }`}
              data-testid="link-home"
            >
              मुख्य समाचार
            </Link>
            
            {isAuthenticated && (
              <Link 
                href="/e-paper" 
                className={`hover:text-accent transition-colors ${
                  isActiveRoute('/e-paper') ? 'text-accent' : ''
                }`}
                data-testid="link-epaper"
              >
                ई-पेपर
              </Link>
            )}
            
            <Link 
              href="/subscribe" 
              className={`hover:text-accent transition-colors ${
                isActiveRoute('/subscribe') ? 'text-accent' : ''
              }`}
              data-testid="link-subscribe-nav"
            >
              सब्सक्रिप्शन
            </Link>
          </nav>
          
          {/* Mobile Menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="sm" className="md:hidden" data-testid="button-mobile-menu">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <SheetHeader>
                <SheetTitle className="text-left">मेन्यू</SheetTitle>
              </SheetHeader>
              
              <nav className="flex flex-col space-y-4 mt-6">
                <Link 
                  href="/" 
                  className={`text-left px-3 py-2 rounded transition-colors ${
                    isActiveRoute('/') ? 'bg-accent text-accent-foreground' : 'hover:bg-muted'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid="link-mobile-home"
                >
                  मुख्य समाचार
                </Link>
                
                {categories.map((category) => (
                  <button
                    key={category}
                    className="text-left px-3 py-2 rounded hover:bg-muted transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                    data-testid={`link-mobile-category-${category}`}
                  >
                    {category}
                  </button>
                ))}
                
                {isAuthenticated && (
                  <Link 
                    href="/e-paper" 
                    className={`text-left px-3 py-2 rounded transition-colors ${
                      isActiveRoute('/e-paper') ? 'bg-accent text-accent-foreground' : 'hover:bg-muted'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                    data-testid="link-mobile-epaper"
                  >
                    ई-पेपर
                  </Link>
                )}
                
                <Link 
                  href="/subscribe" 
                  className={`text-left px-3 py-2 rounded transition-colors ${
                    isActiveRoute('/subscribe') ? 'bg-accent text-accent-foreground' : 'hover:bg-muted'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid="link-mobile-subscribe"
                >
                  सब्सक्रिप्शन
                </Link>
                
                {user?.role === 'admin' && (
                  <Link 
                    href="/admin" 
                    className={`text-left px-3 py-2 rounded transition-colors ${
                      isActiveRoute('/admin') ? 'bg-accent text-accent-foreground' : 'hover:bg-muted'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                    data-testid="link-mobile-admin"
                  >
                    एडमिन डैशबोर्ड
                  </Link>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
