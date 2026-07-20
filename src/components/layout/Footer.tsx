import { Github, Twitter, Linkedin } from 'lucide-react';
import { companyContent } from '../../data/companyContent';

export const Footer = () => {
  const { footer } = companyContent;
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-silver/10 py-16">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-start justify-between gap-8">
          <div className="space-y-4">
            <div className="text-2xl font-bold">
              <span className="gradient-text">AIKYAM</span>
            </div>
            <p className="text-silver/70">{footer.tagline}</p>
            <div className="space-y-2">
              <p className="text-silver/70">Phone: {footer.phone}</p>
              <p className="text-silver/70">Email: {footer.email}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-8">
            <div className="space-y-2">
              <h4 className="text-white font-semibold">Links</h4>
              <div className="flex flex-col gap-2">
                {['About', 'Services', 'Technologies', 'Contact'].map((link) => (
                  <button
                    key={link}
                    onClick={() => scrollToSection(link === 'About' ? 'identity' : link.toLowerCase())}
                    className="text-silver/70 hover:text-cyan-400 transition-colors text-left"
                  >
                    {link}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <h4 className="text-white font-semibold">Legal</h4>
              <div className="flex flex-col gap-2">
                <a href="#" className="text-silver/70 hover:text-cyan-400 transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="text-silver/70 hover:text-cyan-400 transition-colors">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 text-center text-silver/60 text-sm">
          <p>© 2024 AIKYAM. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
