import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import ContactForm from "@/components/contact-form";
import { 
  Mail, 
  ArrowDown, 
  Code, 
  Palette, 
  Smartphone, 
  TrendingUp,
  Plus,
  ExternalLink,
  Twitter,
  Linkedin,
  Instagram,
  Menu
} from "lucide-react";

export default function Home() {
  const aboutRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-8');
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach(el => {
      el.classList.add('opacity-0', 'translate-y-8', 'transition-all', 'duration-700', 'ease-out');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (ref: React.RefObject<HTMLElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="bg-cream/90 backdrop-blur-sm border-b border-navy/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-navy tracking-tight">
                WNP Ventures
              </h1>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <button
                onClick={() => scrollToSection(aboutRef)}
                className="text-warm-gray hover:text-navy transition-colors duration-200 font-medium"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection(contactRef)}
                className="text-warm-gray hover:text-navy transition-colors duration-200 font-medium"
              >
                Contact
              </button>
            </nav>

            <button className="md:hidden p-2 text-navy">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-cream py-20 sm:py-28 lg:py-36 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            <div className="lg:col-span-7 animate-on-scroll">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy leading-tight text-balance mb-6">
                We Build Brands for the{' '}
                <span className="text-rust">Curious</span>, the{' '}
                <span className="text-rust">Casual</span>, and the{' '}
                <span className="text-rust">Courageously Not Pro</span>.
              </h2>
              
              <p className="text-xl sm:text-2xl text-warm-gray leading-relaxed mb-8 text-balance">
                WNP Ventures is a tech-enabled brand studio creating digital tools, content, and lifestyle experiences for modern hobbyists.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-rust hover:bg-rust/90 text-cream shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                  onClick={() => window.open('mailto:info@wnpventures.com')}
                >
                  <Mail className="w-5 h-5 mr-2" />
                  Get in Touch
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-navy text-navy hover:bg-navy hover:text-cream"
                  onClick={() => scrollToSection(aboutRef)}
                >
                  Learn More
                  <ArrowDown className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </div>
            
            <div className="lg:col-span-5 animate-on-scroll">
              <div className="relative">
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-rust rounded-full blur-3xl"></div>
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-navy rounded-full blur-2xl"></div>
                </div>
                
                <Card className="relative bg-white/30 backdrop-blur-sm p-8 shadow-xl border border-white/20">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-navy/10 rounded-lg p-4 flex items-center justify-center">
                      <Code className="w-8 h-8 text-navy" />
                    </div>
                    <div className="bg-rust/10 rounded-lg p-4 flex items-center justify-center">
                      <Palette className="w-8 h-8 text-rust" />
                    </div>
                    <div className="bg-rust/10 rounded-lg p-4 flex items-center justify-center">
                      <Smartphone className="w-8 h-8 text-rust" />
                    </div>
                    <div className="bg-navy/10 rounded-lg p-4 flex items-center justify-center">
                      <TrendingUp className="w-8 h-8 text-navy" />
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-warm-gray font-semibold">Tech-Enabled Brand Studio</p>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
        
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 -right-32 w-80 h-80 bg-rust/5 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-navy/5 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="animate-on-scroll">
              <h3 className="text-3xl sm:text-4xl font-bold text-navy mb-6">
                Building the Future of{' '}
                <span className="text-rust">Hobby-First</span> Brands
              </h3>
              
              <div className="prose prose-lg prose-gray max-w-none">
                <p className="text-warm-gray leading-relaxed mb-6">
                  WNP Ventures LLC is the parent company behind Not Pros Golf, the Stupid Golf Questions chatbot, and future hobby-first lifestyle brands. We blend custom software, digital media, and merch to help people explore new interests without needing to be perfect.
                </p>
                
                <p className="text-warm-gray leading-relaxed">
                  Our mission is simple: make hobbies accessible, enjoyable, and judgment-free. Whether you're picking up a golf club for the first time or exploring a new creative pursuit, we're here to support your journey with the right tools and community.
                </p>
              </div>
            </div>
            
            <div className="animate-on-scroll">
              <div className="grid grid-cols-1 gap-6">
                <Card className="bg-cream p-6 border border-navy/10 hover:shadow-lg transition-shadow duration-200">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-rust/20 rounded-lg flex items-center justify-center mr-4">
                      <div className="w-6 h-6 bg-rust rounded-full"></div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-navy">Not Pros Golf</h4>
                      <p className="text-warm-gray text-sm">Golf for everyone</p>
                    </div>
                  </div>
                </Card>
                
                <Card className="bg-cream p-6 border border-navy/10 hover:shadow-lg transition-shadow duration-200">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-navy/20 rounded-lg flex items-center justify-center mr-4">
                      <div className="w-6 h-6 bg-navy rounded-full"></div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-navy">Stupid Golf Questions</h4>
                      <p className="text-warm-gray text-sm">AI-powered golf assistant</p>
                    </div>
                  </div>
                </Card>
                
                <Card className="bg-cream p-6 border border-navy/10 hover:shadow-lg transition-shadow duration-200 opacity-60">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-warm-gray/20 rounded-lg flex items-center justify-center mr-4">
                      <Plus className="w-6 h-6 text-warm-gray" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-warm-gray">More Coming Soon</h4>
                      <p className="text-warm-gray text-sm">Future hobby brands</p>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} className="py-20 sm:py-28 bg-cream">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-on-scroll">
            <h3 className="text-3xl sm:text-4xl font-bold text-navy mb-6">
              Ready to Start Something New?
            </h3>
            
            <p className="text-xl text-warm-gray mb-12 text-balance">
              Whether you have a hobby-focused brand idea or want to collaborate, we'd love to hear from you.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
              <Card className="bg-white p-8 shadow-lg border border-navy/10 hover:shadow-xl transition-shadow duration-200">
                <div className="w-16 h-16 bg-rust/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-rust" />
                </div>
                <h4 className="text-xl font-semibold text-navy mb-3">Email Us</h4>
                <p className="text-warm-gray mb-4">Drop us a line and we'll get back to you soon.</p>
                <Button
                  variant="link"
                  className="text-rust hover:text-rust/80 p-0 h-auto font-semibold"
                  onClick={() => window.open('mailto:info@wnpventures.com')}
                >
                  info@wnpventures.com
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </Card>
              
              <Card className="bg-white p-8 shadow-lg border border-navy/10">
                <ContactForm />
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy text-cream py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div>
              <h4 className="text-2xl font-bold mb-2">WNP Ventures</h4>
              <p className="text-cream/70">Tech-enabled brand studio</p>
            </div>
            
            <div className="text-center">
              <div className="flex justify-center space-x-6">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-cream/70 hover:text-cream hover:bg-cream/10"
                >
                  <Twitter className="w-5 h-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-cream/70 hover:text-cream hover:bg-cream/10"
                >
                  <Linkedin className="w-5 h-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-cream/70 hover:text-cream hover:bg-cream/10"
                >
                  <Instagram className="w-5 h-5" />
                </Button>
              </div>
            </div>
            
            <div className="text-right">
              <p className="text-cream/70 text-sm">
                © 2025 WNP Ventures LLC<br />
                Douglasville, Georgia
              </p>
            </div>
          </div>
          
          <div className="border-t border-cream/20 mt-8 pt-8 text-center">
            <p className="text-cream/50 text-sm">
              Building brands for the curious, the casual, and the courageously not pro.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
