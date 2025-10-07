import React from 'react';
import { Heart, Users, TrendingUp, Award, ArrowRight, Globe } from 'lucide-react';
import Button from '../UI/Button';

const PhilanthropySection: React.FC = () => {
  const impactStats = [
    { icon: Users, value: '2,500+', label: 'Developers Supported' },
    { icon: Globe, value: '18', label: 'Countries Reached' },
    { icon: TrendingUp, value: '$2.8M', label: 'Income Generated' },
    { icon: Award, value: '95%', label: 'Success Rate' }
  ];

  const sponsorshipPackages = [
    {
      name: 'Starter Impact',
      price: '$50',
      memberships: '10',
      duration: '1 month',
      description: 'Support 10 developers for one month'
    },
    {
      name: 'Growth Catalyst',
      price: '$200',
      memberships: '50',
      duration: '1 month',
      description: 'Empower 50 developers to compete globally'
    },
    {
      name: 'Enterprise Champion',
      price: '$500',
      memberships: '150',
      duration: '1 month',
      description: 'Transform entire communities of developers'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-pink-100 text-pink-700 text-sm font-medium mb-6">
            <Heart className="h-4 w-4 mr-2" />
            Ziely for Good
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Create
            <span className="text-pink-500"> Tangible Impact</span>
            <br />
            Sponsor a Developer's Journey
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Sponsor LATAM developers by gifting memberships and watch their growth in real-time. 
            See exactly how your contribution transforms careers and creates opportunities.
          </p>
        </div>

        {/* Impact Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {impactStats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-pink-100 text-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="h-8 w-8" />
              </div>
              <div className="text-3xl font-bold text-pink-500 mb-1">
                {stat.value}
              </div>
              <div className="text-gray-600 text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-3xl p-8 mb-16 shadow-sm">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            How Developer Sponsorship Works
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-pink-500 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                1
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                Choose Your Impact
              </h4>
              <p className="text-gray-600 text-sm">
                Select a sponsorship package and gift memberships to LATAM developers who need support.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-pink-500 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                2
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                Follow Their Journey
              </h4>
              <p className="text-gray-600 text-sm">
                Track your sponsored developers' progress: projects won, skills gained, income growth.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-pink-500 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                3
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                See Real Impact
              </h4>
              <p className="text-gray-600 text-sm">
                Receive monthly reports showing how your contribution is transforming lives and careers.
              </p>
            </div>
          </div>
        </div>

        {/* Sponsorship Packages */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Sponsorship Packages
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sponsorshipPackages.map((pkg, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100"
              >
                <div className="text-center mb-6">
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">{pkg.name}</h4>
                  <div className="text-3xl font-bold text-pink-500 mb-1">{pkg.price}</div>
                  <p className="text-gray-600 text-sm">{pkg.description}</p>
                </div>
                
                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Memberships:</span>
                    <span className="font-semibold text-gray-900">{pkg.memberships}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-semibold text-gray-900">{pkg.duration}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Cost per dev:</span>
                    <span className="font-semibold text-gray-900">${(parseInt(pkg.price.replace('$', '')) / parseInt(pkg.memberships)).toFixed(2)}</span>
                  </div>
                </div>

                <Button
                  variant="primary"
                  className="w-full bg-pink-500 hover:bg-pink-600"
                >
                  Sponsor Now
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits */}
        <div className="bg-gradient-to-r from-pink-500 to-purple-600 rounded-3xl p-8 text-white mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">
                Why Sponsor Through Ziely?
              </h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Heart className="h-5 w-5 mr-3 flex-shrink-0" />
                  <span>Direct, measurable impact on developer careers</span>
                </div>
                <div className="flex items-center">
                  <TrendingUp className="h-5 w-5 mr-3 flex-shrink-0" />
                  <span>Tax benefits for corporate sponsors</span>
                </div>
                <div className="flex items-center">
                  <Users className="h-5 w-5 mr-3 flex-shrink-0" />
                  <span>Access to sponsored talent for hiring</span>
                </div>
                <div className="flex items-center">
                  <Award className="h-5 w-5 mr-3 flex-shrink-0" />
                  <span>Brand recognition in LATAM tech community</span>
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
                <h4 className="text-xl font-semibold mb-4">Average Impact per $50</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Developers supported:</span>
                    <span className="font-bold">10</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Projects enabled:</span>
                    <span className="font-bold">25+</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Income generated:</span>
                    <span className="font-bold">$12,000+</span>
                  </div>
                  <div className="flex justify-between">
                    <span>ROI on impact:</span>
                    <span className="font-bold">240x</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Transform Lives?
          </h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join companies like Google, Microsoft, and Stripe in supporting LATAM talent. 
            See exactly how your contribution creates opportunities and changes lives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="primary" 
              size="lg"
              className="bg-pink-500 hover:bg-pink-600"
              onClick={() => window.open('/ziely-for-good', '_blank')}
            >
              Learn More About Impact
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              icon={ArrowRight}
              iconPosition="right"
              className="border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white"
            >
              Start Sponsoring
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PhilanthropySection;