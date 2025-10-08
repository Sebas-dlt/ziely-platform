import React from 'react';
import { useState } from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';
import Button from '../UI/Button';
import ProjectFlow from '../ProjectFlow/ProjectFlow';

const CTA: React.FC = () => {
  const [isProjectFlowOpen, setIsProjectFlowOpen] = useState(false);

  const benefits = [
    'Free project consultation',
    'AI-powered developer matching',
    'Quality guarantee',
    'Flexible payment terms'
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-emerald-500 to-emerald-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          {/* Content */}
          <div className="text-white">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Ready to Transform Your Next Challenge?
            </h2>
            <p className="text-xl text-emerald-100 mb-8 leading-relaxed">
              Join thousands of companies who trust Ziely to connect them with top LATAM talent and solve their most complex problems.
            </p>

            {/* Benefits */}
            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center">
                  <CheckCircle className="h-5 w-5 text-emerald-200 mr-3 flex-shrink-0" />
                  <span className="text-emerald-100">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="secondary" 
                size="lg" 
                icon={ArrowRight}
                iconPosition="right"
                className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white hover:from-emerald-600 hover:to-emerald-700"
                onClick={() => setIsProjectFlowOpen(true)}
              >
                Start Your Project
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-white text-white hover:bg-white hover:text-emerald-600"
              >
                Schedule Demo
              </Button>
            </div>
          </div>

          {/* Visual */}
          <div className="mt-12 lg:mt-0">
            <div className="relative">
              {/* Main Card */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <div className="text-center">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2">
                    Start PoC Competition
                  </h3>
                  <p className="text-emerald-100 mb-6">
                    Buy tokens, post project, see multiple solutions.
                  </p>
                  
                  {/* Mock Form */}
                  <div className="space-y-4">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-emerald-200 focus:outline-none focus:ring-2 focus:ring-white/50"
                    />
                    <Button 
                      variant="secondary"
                      className="w-full bg-white text-emerald-600 hover:bg-gray-50"
                      onClick={() => setIsProjectFlowOpen(true)}
                    >
                      Buy Tokens & Start
                    </Button>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-white/20 rounded-full animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-white/30 rounded-full animate-pulse delay-1000"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Project Flow Modal */}
      <ProjectFlow 
        isOpen={isProjectFlowOpen} 
        onClose={() => setIsProjectFlowOpen(false)} 
      />
    </section>
  );
};

export default CTA;