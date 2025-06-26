import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import ContactForm from "@/components/contact-form";
import wnpLogo from "@assets/WNP Ventures Transparent Logo_1750883179510.png";
import { 
  Mail, 
  ExternalLink,
  Twitter,
  Linkedin,
  Instagram,
  Menu,
  ChevronRight
} from "lucide-react";

export default function Home() {
  const aboutRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  const scrollToSection = (ref: React.RefObject<HTMLElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center py-6">
            <img 
              src={wnpLogo} 
              alt="WNP Ventures" 
              className="h-20 sm:h-24 md:h-32 lg:h-40 w-auto max-w-[90%]"
            />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy leading-tight mb-6">
              We Build Brands for the{' '}
              <span className="text-rust">Curious</span>, the{' '}
              <span className="text-rust">Casual</span>, and the{' '}
              <span className="text-rust">Courageously Not Pro</span>.
            </h2>
            
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-10 max-w-4xl mx-auto">
              WNP Ventures is a tech-enabled brand studio exploring new ways to build lifestyle products, tools, and experiences for modern hobbyists — starting with what we know and love.
            </p>
            
            <Button
              size="lg"
              className="bg-rust hover:bg-rust/90 text-cream px-8 py-4 text-lg font-semibold"
              onClick={() => window.open('mailto:info@wnpventures.com')}
            >
              Let's Build Something New
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl sm:text-5xl font-bold text-navy mb-6">
              Our Philosophy
            </h3>
            
            <p className="text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto mb-8">
              WNP Ventures LLC was founded to explore the intersection of curiosity, creativity, and technology. We build from the belief that hobbies aren't just side interests — they're where ideas grow, identities evolve, and communities thrive.
            </p>
            <p className="text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto">
              We believe hobbies are where bold ideas take shape — not when you're perfect, but when you're just passionate enough to start.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white p-8 border border-gray-200 hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 bg-rust rounded-lg flex items-center justify-center mb-6">
                <div className="w-6 h-6 bg-white rounded-full"></div>
              </div>
              <h4 className="text-xl font-semibold text-navy mb-4">Curiosity First</h4>
              <p className="text-gray-600 leading-relaxed">
                We build for people who ask "what if?" and follow ideas even when they're still messy, unproven, or just plain fun.
              </p>
            </Card>

            <Card className="bg-white p-8 border border-gray-200 hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 bg-rust rounded-lg flex items-center justify-center mb-6">
                <div className="w-6 h-6 bg-white rounded-full"></div>
              </div>
              <h4 className="text-xl font-semibold text-navy mb-4">Progress Over Perfection</h4>
              <p className="text-gray-600 leading-relaxed">
                Every expert was once a beginner. We embrace the learning curves, the prototypes, and the joy of simply getting better.
              </p>
            </Card>

            <Card className="bg-white p-8 border border-gray-200 hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 bg-rust rounded-lg flex items-center justify-center mb-6">
                <div className="w-6 h-6 bg-white rounded-full"></div>
              </div>
              <h4 className="text-xl font-semibold text-navy mb-4">Tech-Enabled Joy</h4>
              <p className="text-gray-600 leading-relaxed">
                We use technology to unlock—not complicate—the things people love. Our tools make hobbies more accessible, social, and creative.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl sm:text-5xl font-bold text-navy mb-6">
              Ready to Build Something Worth Sharing?
            </h3>
            
            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Whether you've got a hobby-fueled brand idea, an interest in collaborating, or just want to connect — we'd love to hear from you.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
            <Card className="bg-gray-50 p-8 border border-gray-200">
              <div className="text-center">
                <div className="w-16 h-16 bg-rust rounded-lg flex items-center justify-center mx-auto mb-6">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-2xl font-semibold text-navy mb-3">Email Us</h4>
                <p className="text-gray-600 mb-6">
                  Drop us a line and we'll get back to you soon.
                </p>
                <Button
                  variant="link"
                  className="text-rust hover:text-rust/80 p-0 h-auto font-semibold text-lg"
                  onClick={() => window.open('mailto:info@wnpventures.com')}
                >
                  info@wnpventures.com
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </Card>
            
            <Card className="bg-white p-8 border border-gray-200 shadow-sm">
              <ContactForm />
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy text-cream py-12">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div>
              <img 
                src={wnpLogo} 
                alt="WNP Ventures" 
                className="h-12 w-auto mb-2 brightness-0 invert"
              />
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
            
            <div className="text-center md:text-right">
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