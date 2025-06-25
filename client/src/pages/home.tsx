import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import ContactForm from "@/components/contact-form";
import { 
  Mail, 
  ArrowDown, 
  Sparkles,
  Zap,
  Heart,
  Star,
  Rocket,
  ExternalLink,
  Twitter,
  Linkedin,
  Instagram,
  Menu,
  Coffee,
  Lightbulb,
  Target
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
      <section className="relative bg-gradient-to-br from-cream via-cream to-orange-50 py-20 sm:py-28 lg:py-36 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            <div className="lg:col-span-7 animate-on-scroll">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex -space-x-2">
                  <div className="w-4 h-4 bg-rust rounded-full animate-bounce-in" style={{animationDelay: '0s'}}></div>
                  <div className="w-4 h-4 bg-yellow-400 rounded-full animate-bounce-in" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-4 h-4 bg-emerald-400 rounded-full animate-bounce-in" style={{animationDelay: '0.4s'}}></div>
                </div>
                <span className="text-rust font-semibold text-sm uppercase tracking-wide">Not Your Average Brand Studio</span>
              </div>
              
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy leading-tight text-balance mb-6">
                We Build Brands for the{' '}
                <span className="relative inline-block">
                  <span className="text-rust">Curious</span>
                  <Sparkles className="absolute -top-2 -right-6 w-6 h-6 text-yellow-400 animate-pulse" />
                </span>, the{' '}
                <span className="relative inline-block">
                  <span className="text-rust">Casual</span>
                  <Coffee className="absolute -top-2 -right-6 w-5 h-5 text-amber-600 animate-float" />
                </span>, and the{' '}
                <span className="relative inline-block">
                  <span className="text-rust">Courageously Not Pro</span>
                  <Heart className="absolute -top-2 -right-6 w-5 h-5 text-pink-500 animate-pulse" />
                </span>.
              </h2>
              
              <p className="text-xl sm:text-2xl text-warm-gray leading-relaxed mb-8 text-balance">
                WNP Ventures is a tech-enabled brand studio creating digital tools, content, and lifestyle experiences for modern hobbyists who embrace the journey over perfection.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-rust to-orange-600 hover:from-rust/90 hover:to-orange-600/90 text-cream shadow-xl hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105 transition-all duration-300 animate-pulse-glow"
                  onClick={() => window.open('mailto:info@wnpventures.com')}
                >
                  <Rocket className="w-5 h-5 mr-2" />
                  Let's Create Something Amazing
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-navy text-navy hover:bg-navy hover:text-cream transform hover:-translate-y-0.5 transition-all duration-200"
                  onClick={() => scrollToSection(aboutRef)}
                >
                  Discover Our Story
                  <Sparkles className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </div>
            
            <div className="lg:col-span-5 animate-on-scroll">
              <div className="relative">
                {/* Floating elements */}
                <div className="absolute inset-0">
                  <div className="absolute top-4 right-12 w-16 h-16 bg-yellow-300/30 rounded-full blur-xl animate-float" style={{animationDelay: '0s'}}></div>
                  <div className="absolute top-20 left-8 w-12 h-12 bg-pink-300/30 rounded-full blur-lg animate-float" style={{animationDelay: '2s'}}></div>
                  <div className="absolute bottom-16 right-4 w-20 h-20 bg-emerald-300/30 rounded-full blur-2xl animate-float" style={{animationDelay: '4s'}}></div>
                  <div className="absolute bottom-4 left-16 w-8 h-8 bg-purple-300/40 rounded-full blur-md animate-float" style={{animationDelay: '1s'}}></div>
                </div>
                
                <Card className="relative bg-gradient-to-br from-white/60 to-white/30 backdrop-blur-lg p-8 shadow-2xl border border-white/40 transform hover:scale-105 transition-all duration-300">
                  <div className="text-center mb-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-rust to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                      <Zap className="w-10 h-10 text-cream" />
                    </div>
                    <h3 className="text-2xl font-bold text-navy mb-2">Hobby-First Philosophy</h3>
                    <p className="text-warm-gray">Where passion meets possibility</p>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl p-3 flex items-center justify-center group hover:scale-110 transition-transform duration-200">
                      <Lightbulb className="w-6 h-6 text-blue-600 group-hover:animate-pulse" />
                    </div>
                    <div className="bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-xl p-3 flex items-center justify-center group hover:scale-110 transition-transform duration-200">
                      <Target className="w-6 h-6 text-emerald-600 group-hover:animate-pulse" />
                    </div>
                    <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl p-3 flex items-center justify-center group hover:scale-110 transition-transform duration-200">
                      <Star className="w-6 h-6 text-purple-600 group-hover:animate-pulse" />
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
        
        {/* Enhanced background effects */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 -right-32 w-96 h-96 bg-gradient-to-br from-rust/10 to-orange-400/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-32 w-96 h-96 bg-gradient-to-tr from-navy/10 to-blue-400/10 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-yellow-200/5 to-pink-200/5 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} className="py-20 sm:py-28 bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-on-scroll mb-16">
            <div className="inline-flex items-center gap-2 bg-rust/10 text-rust px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Sparkles className="w-4 h-4" />
              Our Philosophy
            </div>
            <h3 className="text-4xl sm:text-5xl font-bold text-navy mb-6 text-balance">
              Embracing the{' '}
              <span className="relative">
                <span className="text-rust">Beautiful Mess</span>
                <div className="absolute -bottom-2 left-0 right-0 h-3 bg-rust/20 rounded-full -rotate-1"></div>
              </span>{' '}
              of Learning
            </h3>
            
            <p className="text-xl text-warm-gray leading-relaxed max-w-3xl mx-auto mb-12">
              WNP Ventures LLC creates digital tools, content, and lifestyle experiences for modern hobbyists who embrace the journey over perfection. We believe the best adventures happen when you're courageously not pro.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 animate-on-scroll">
            <Card className="bg-gradient-to-br from-white to-yellow-50/50 p-8 border border-yellow-200/50 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-2xl font-bold text-navy mb-4">Curiosity First</h4>
              <p className="text-warm-gray leading-relaxed">
                We build for people who ask "what if?" and aren't afraid to try something new, even if they might not be good at it yet.
              </p>
            </Card>

            <Card className="bg-gradient-to-br from-white to-emerald-50/50 p-8 border border-emerald-200/50 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-2xl font-bold text-navy mb-4">Progress over Perfection</h4>
              <p className="text-warm-gray leading-relaxed">
                Every expert was once a beginner. We celebrate the messy middle, the learning curves, and the joy of getting a little better each day.
              </p>
            </Card>

            <Card className="bg-gradient-to-br from-white to-purple-50/50 p-8 border border-purple-200/50 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Rocket className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-2xl font-bold text-navy mb-4">Tech-Enabled Joy</h4>
              <p className="text-warm-gray leading-relaxed">
                We use technology to remove barriers, not create them. Our tools make hobbies more accessible, fun, and connected.
              </p>
            </Card>
          </div>

          <div className="text-center mt-16 animate-on-scroll">
            <div className="bg-gradient-to-r from-rust/10 via-orange-100/50 to-yellow-100/50 rounded-3xl p-8 max-w-2xl mx-auto">
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 bg-rust rounded-2xl flex items-center justify-center">
                  <Star className="w-6 h-6 text-cream" />
                </div>
              </div>
              <p className="text-lg font-semibold text-navy mb-2">Our First Adventure</p>
              <p className="text-warm-gray">
                We're launching our first brand soon - stay tuned for something special in the world of golf that celebrates every slice, every missed putt, and every "I can't believe I actually hit that" moment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} className="py-20 sm:py-28 bg-gradient-to-br from-cream via-orange-50/30 to-yellow-50/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-on-scroll mb-16">
            <div className="inline-flex items-center gap-2 bg-navy/10 text-navy px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Rocket className="w-4 h-4" />
              Let's Connect
            </div>
            <h3 className="text-4xl sm:text-5xl font-bold text-navy mb-6 text-balance">
              Ready to Start Your Next{' '}
              <span className="relative">
                <span className="text-rust">Adventure</span>
                <div className="absolute -top-1 -right-8 w-6 h-6 bg-yellow-400 rounded-full animate-bounce"></div>
              </span>?
            </h3>
            
            <p className="text-xl text-warm-gray mb-12 text-balance max-w-2xl mx-auto">
              Whether you have a hobby-focused brand idea, want to collaborate, or just want to chat about embracing the "not pro" mindset, we'd love to hear from you.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <Card className="bg-gradient-to-br from-white to-blue-50/30 p-8 shadow-2xl border border-blue-200/30 hover:shadow-3xl transition-all duration-300 animate-on-scroll">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-rust to-orange-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <Mail className="w-10 h-10 text-cream" />
                </div>
                <h4 className="text-2xl font-bold text-navy mb-3">Drop Us a Line</h4>
                <p className="text-warm-gray mb-6">
                  We love hearing about new ideas, collaborations, and stories from fellow hobby enthusiasts.
                </p>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-rust to-orange-600 hover:from-rust/90 hover:to-orange-600/90 text-cream shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
                  onClick={() => window.open('mailto:info@wnpventures.com')}
                >
                  <Mail className="w-5 h-5 mr-2" />
                  info@wnpventures.com
                </Button>
              </div>
              
              <div className="border-t border-navy/10 pt-6">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-4 rounded-xl bg-yellow-50/50 border border-yellow-200/30">
                    <Lightbulb className="w-6 h-6 text-yellow-600 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-navy">Got an idea?</p>
                    <p className="text-xs text-warm-gray">We love big dreams</p>
                  </div>
                  <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200/30">
                    <Heart className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-navy">Join the movement</p>
                    <p className="text-xs text-warm-gray">Be courageously not pro</p>
                  </div>
                </div>
              </div>
            </Card>
            
            <Card className="bg-gradient-to-br from-white to-purple-50/30 p-8 shadow-2xl border border-purple-200/30 animate-on-scroll">
              <ContactForm />
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-navy via-navy to-blue-900 text-cream py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 items-center mb-12">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-rust to-orange-600 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-cream" />
                </div>
                <h4 className="text-3xl font-bold">WNP Ventures</h4>
              </div>
              <p className="text-cream/80 text-lg">
                Where curiosity meets possibility
              </p>
              <p className="text-cream/60 text-sm mt-2">
                Tech-enabled brand studio
              </p>
            </div>
            
            <div className="text-center">
              <p className="text-cream/80 mb-6 text-lg font-semibold">
                Follow Our Journey
              </p>
              <div className="flex justify-center space-x-4">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-cream/70 hover:text-cream hover:bg-cream/10 hover:scale-110 transition-all duration-200 w-12 h-12 rounded-xl"
                >
                  <Twitter className="w-6 h-6" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-cream/70 hover:text-cream hover:bg-cream/10 hover:scale-110 transition-all duration-200 w-12 h-12 rounded-xl"
                >
                  <Linkedin className="w-6 h-6" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-cream/70 hover:text-cream hover:bg-cream/10 hover:scale-110 transition-all duration-200 w-12 h-12 rounded-xl"
                >
                  <Instagram className="w-6 h-6" />
                </Button>
              </div>
            </div>
            
            <div className="text-center md:text-right">
              <div className="bg-cream/10 rounded-2xl p-6 backdrop-blur-sm">
                <p className="text-cream font-semibold mb-2">Based in</p>
                <p className="text-cream/90 text-lg">
                  Douglasville, Georgia
                </p>
                <div className="flex items-center justify-center md:justify-end gap-2 mt-3">
                  <div className="w-2 h-2 bg-rust rounded-full animate-pulse"></div>
                  <p className="text-cream/70 text-sm">Building the future of hobbies</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-cream/20 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-cream/60 text-sm">
                © 2025 WNP Ventures LLC. All rights reserved.
              </p>
              <div className="flex items-center gap-4 text-cream/50 text-sm">
                <span>Made with</span>
                <Heart className="w-4 h-4 text-rust animate-pulse" />
                <span>for the courageously not pro</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Footer background elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-rust/5 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-orange-400/5 rounded-full blur-3xl"></div>
        </div>
      </footer>
    </div>
  );
}
