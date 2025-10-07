import React from 'react';
import { Mail, Phone, MapPin, Github, Twitter, Linkedin } from 'lucide-react';
import Logo from '../Logo/Logo';

const Footer: React.FC = () => {
  const footerLinks = {
    Plataforma: [
      { name: 'Cómo Funciona', href: '#how-it-works' },
      { name: 'Para Desarrolladores', href: '#developers' },
      { name: 'Para Clientes', href: '#clients' },
      { name: 'Precios', href: '#pricing' }
    ],
    Empresa: [
      { name: 'Sobre Nosotros', href: '/about' },
      { name: 'Ziely for Good', href: '/ziely-for-good' },
      { name: 'Carreras', href: '#careers' },
      { name: 'Blog', href: '#blog' }
    ],
    Soporte: [
      { name: 'Centro de Ayuda', href: '/help' },
      { name: 'Contáctanos', href: '/contact' },
      { name: 'Estado del Sistema', href: '#status' },
      { name: 'Docs API', href: '/developer/docs' }
    ],
    Legal: [
      { name: 'Política de Privacidad', href: '/privacy' },
      { name: 'Términos de Servicio', href: '/terms' },
      { name: 'Política de Cookies', href: '/privacy#cookies' },
      { name: 'GDPR', href: '/gdpr' }
    ]
  };

  const socialLinks = [
    { icon: Twitter, href: '#twitter', label: 'Twitter' },
    { icon: Linkedin, href: '#linkedin', label: 'LinkedIn' },
    { icon: Github, href: '#github', label: 'GitHub' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <Logo size="md" showTagline={true} className="filter brightness-0 invert" />
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                Connecting businesses with top LATAM developers through AI-powered matching. 
                Transform your challenges into solutions with our crowdsolving platform.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center text-gray-400">
                  <Mail className="h-4 w-4 mr-3" />
                  <span>hello@ziely.com</span>
                </div>
                <div className="flex items-center text-gray-400">
                  <Phone className="h-4 w-4 mr-3" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center text-gray-400">
                  <MapPin className="h-4 w-4 mr-3" />
                  <span>San Francisco, CA</span>
                </div>
              </div>
            </div>

            {/* Links */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h3 className="font-semibold text-white mb-4">{category}</h3>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        className="text-gray-400 hover:text-emerald-400 transition-colors duration-200"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="py-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 mb-4 md:mb-0">
              © 2024 Ziely. All rights reserved.
            </div>
            
            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="text-gray-400 hover:text-emerald-400 transition-colors duration-200"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;