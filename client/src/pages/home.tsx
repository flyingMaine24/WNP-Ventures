import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import ContactForm from "@/components/contact-form";
import wnpLogo from "@assets/WNP Ventures Transparent Logo_1750883179510.png";
import curiosityIcon from "@assets/image_1750901292722.png";
import progressIcon from "@assets/image_1750901401944.png";
import techIcon from "@assets/image_1750901430511.png";
import { 
  Mail, 
  ExternalLink,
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
              className="h-24 sm:h-32 md:h-40 lg:h-48 xl:h-56 w-auto max-w-[90%]"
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
              onClick={() => scrollToSection(contactRef)}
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
              What Drives Us
            </h3>
            
            <p className="text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto mb-8">
              WNP Ventures LLC was founded to explore the intersection of curiosity, creativity, and technology. We build from the belief that hobbies aren't just side interests — they're where ideas grow, identities evolve, and communities thrive.
            </p>
            <p className="text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto">
              We believe hobbies are where bold ideas take shape — not when you're perfect, but when you're just passionate enough to start.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white p-8 border border-gray-200 hover:shadow-xl hover:scale-105 hover:-translate-y-2 transition-all duration-300 cursor-pointer group">
              <div className="w-12 h-12 bg-rust rounded-lg flex items-center justify-center mb-6 group-hover:bg-rust/90 transition-colors duration-300">
                <img src={curiosityIcon} alt="Curiosity" className="w-6 h-6 brightness-0 invert" />
              </div>
              <h4 className="text-xl font-semibold text-navy mb-4 group-hover:text-rust transition-colors duration-300">Curiosity First</h4>
              <p className="text-gray-600 leading-relaxed">
                We build for people who ask "what if?" and follow ideas even when they're still messy, unproven, or just plain fun.
              </p>
            </Card>

            <Card className="bg-white p-8 border border-gray-200 hover:shadow-xl hover:scale-105 hover:-translate-y-2 transition-all duration-300 cursor-pointer group">
              <div className="w-12 h-12 bg-rust rounded-lg flex items-center justify-center mb-6 group-hover:bg-rust/90 transition-colors duration-300">
                <img src={progressIcon} alt="Progress" className="w-6 h-6 brightness-0 invert" />
              </div>
              <h4 className="text-xl font-semibold text-navy mb-4 group-hover:text-rust transition-colors duration-300">Progress Over Perfection</h4>
              <p className="text-gray-600 leading-relaxed">
                Every expert was once a beginner. We embrace the learning curves, the prototypes, and the joy of simply getting better.
              </p>
            </Card>

            <Card className="bg-white p-8 border border-gray-200 hover:shadow-xl hover:scale-105 hover:-translate-y-2 transition-all duration-300 cursor-pointer group">
              <div className="w-12 h-12 bg-rust rounded-lg flex items-center justify-center mb-6 group-hover:bg-rust/90 transition-colors duration-300">
                <img src={techIcon} alt="Technology" className="w-6 h-6 brightness-0 invert" />
              </div>
              <h4 className="text-xl font-semibold text-navy mb-4 group-hover:text-rust transition-colors duration-300">Tech-Enabled Joy</h4>
              <p className="text-gray-600 leading-relaxed">
                We use technology to unlock—not complicate—the things people love. Our tools make hobbies more accessible, social, and creative.
              </p>
            </Card>
          </div>
          
          {/* Brand Spotlight */}
          <div className="mt-20 text-center">
            <div className="max-w-3xl mx-auto">
              <div className="bg-navy/5 border border-navy/10 rounded-2xl p-8 md:p-12">
                <h4 className="text-2xl md:text-3xl font-bold text-navy mb-4">
                  First Up
                </h4>
                <div className="flex items-center justify-center mb-6">
                  <div className="w-12 h-1 bg-rust rounded-full"></div>
                </div>
                <h5 className="text-xl md:text-2xl font-semibold text-rust mb-4">
                  Not Pros Golf
                </h5>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  Our first brand venture celebrating the joy of golf for everyone who's not trying to go pro. 
                  Because the best rounds happen when you're just having fun.
                </p>
                <div className="inline-flex items-center px-4 py-2 bg-navy/10 text-navy rounded-full text-sm font-medium">
                  Launching Soon
                </div>
              </div>
            </div>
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
          <div className="text-center">
            <img 
              src={wnpLogo} 
              alt="WNP Ventures" 
              className="h-32 sm:h-40 md:h-48 w-auto mx-auto mb-2 brightness-0 invert"
            />
            
            <p className="text-cream/80 text-sm mb-2">
              WNP Ventures LLC · Tech-enabled brand studio · Based in Metro Atlanta
            </p>
            
            <p className="text-cream/60 text-xs mb-6">
              © 2025 WNP Ventures LLC — All rights reserved
            </p>
            
            <div className="border-t border-cream/20 pt-6">
              <p className="text-cream/50 text-sm">
                Building brands for the curious, the casual, and the courageously not pro.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}