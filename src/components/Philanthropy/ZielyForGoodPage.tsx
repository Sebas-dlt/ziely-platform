import React, { useState } from 'react';
import { ArrowLeft, Heart, Users, TrendingUp, Award, Globe, CheckCircle, Star, DollarSign, Calendar, Target, Eye, MessageCircle, Gift, BarChart3, Zap } from 'lucide-react';
import Button from '../UI/Button';

const ZielyForGoodPage: React.FC = () => {
  const [selectedPackage, setSelectedPackage] = useState('growth');

  const impactStats = [
    { icon: Users, value: '2,847', label: 'Developers Sponsored', growth: '+23% this month' },
    { icon: Globe, value: '18', label: 'Countries Reached', growth: 'Across LATAM' },
    { icon: DollarSign, value: '$2.8M', label: 'Income Generated', growth: '+340% avg increase' },
    { icon: Award, value: '95%', label: 'Success Rate', growth: 'Project completion' }
  ];

  const sponsorshipPackages = [
    {
      id: 'starter',
      name: 'Starter Impact',
      price: 50,
      memberships: 10,
      duration: '1 month',
      description: 'Perfect for individuals or small teams wanting to make a difference',
      features: [
        '10 developer memberships',
        'Monthly impact reports',
        'Developer progress tracking',
        'Community recognition'
      ],
      popular: false
    },
    {
      id: 'growth',
      name: 'Growth Catalyst',
      price: 200,
      memberships: 50,
      duration: '1 month',
      description: 'Ideal for companies wanting significant community impact',
      features: [
        '50 developer memberships',
        'Detailed impact analytics',
        'Direct developer messaging',
        'Priority hiring access',
        'Tax benefit documentation',
        'Brand recognition'
      ],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise Champion',
      price: 500,
      memberships: 150,
      duration: '1 month',
      description: 'For organizations committed to transforming entire communities',
      features: [
        '150 developer memberships',
        'Custom impact dashboard',
        'Dedicated success manager',
        'Developer mentorship program',
        'Public recognition campaign',
        'CSR compliance reporting',
        'Executive impact presentations'
      ],
      popular: false
    }
  ];

  const successStories = [
    {
      sponsor: 'TechCorp Inc.',
      package: 'Enterprise Champion',
      developersSponsored: 150,
      impact: {
        projectsWon: 340,
        incomeGenerated: 425000,
        skillsLearned: 890,
        countriesReached: 8
      },
      testimonial: "Seeing our sponsored developers grow from beginners to winning $8K projects has been incredibly rewarding. The ROI on social impact is immeasurable.",
      logo: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
    },
    {
      sponsor: 'StartupLab',
      package: 'Growth Catalyst',
      developersSponsored: 50,
      impact: {
        projectsWon: 125,
        incomeGenerated: 180000,
        skillsLearned: 320,
        countriesReached: 5
      },
      testimonial: "We've hired 3 developers we initially sponsored. It's the best talent pipeline we've ever had.",
      logo: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop'
    }
  ];

  const developerProfiles = [
    {
      name: 'Maria Rodriguez',
      location: 'Buenos Aires, AR',
      avatar: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      sponsoredBy: 'TechCorp Inc.',
      progress: {
        monthsSponsored: 6,
        projectsWon: 12,
        totalEarnings: 28000,
        skillsGained: ['React Native', 'AI Integration', 'Blockchain'],
        rating: 4.9
      },
      story: "Thanks to my sponsor, I went from earning $800/month to $4,500/month. I can now support my family and pursue my dreams in tech."
    },
    {
      name: 'Carlos Mendoza',
      location: 'Mexico City, MX',
      avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      sponsoredBy: 'StartupLab',
      progress: {
        monthsSponsored: 4,
        projectsWon: 8,
        totalEarnings: 18500,
        skillsGained: ['Node.js', 'AWS', 'GraphQL'],
        rating: 4.8
      },
      story: "The mentorship and opportunities I received changed my career trajectory completely. I'm now working with Silicon Valley startups."
    }
  ];

  const trackingFeatures = [
    {
      icon: BarChart3,
      title: 'Real-time Progress Tracking',
      description: 'Monitor your sponsored developers\' project wins, earnings growth, and skill development in real-time.'
    },
    {
      icon: MessageCircle,
      title: 'Direct Communication',
      description: 'Send encouragement, offer mentorship, or provide additional opportunities directly to developers.'
    },
    {
      icon: Eye,
      title: 'Impact Visualization',
      description: 'See beautiful charts and reports showing exactly how your contribution is transforming lives.'
    },
    {
      icon: Gift,
      title: 'Additional Incentives',
      description: 'Offer bonus rewards, equipment, or courses to your sponsored developers for exceptional performance.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-500 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                icon={ArrowLeft}
                onClick={() => window.history.back()}
                className="text-white hover:bg-white/20"
              >
                Back
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Ziely for Good</h1>
                <p className="text-pink-100">Transforming LATAM through technology sponsorship</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Heart className="h-6 w-6 text-pink-200" />
              <span className="text-sm">Making Impact Tangible</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Mission Statement */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Sponsor a Developer's Journey to Success
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Create tangible, measurable impact by sponsoring LATAM developers. Watch them grow from 
            struggling freelancers to successful global professionals. Every dollar you contribute 
            generates an average of <strong>240x return</strong> in developer income.
          </p>
        </div>

        {/* Impact Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
          {impactStats.map((stat, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-sm p-6 text-center">
              <div className="w-12 h-12 bg-pink-100 text-pink-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="h-6 w-6" />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600 mb-2">{stat.label}</div>
              <div className="text-xs text-emerald-600 font-medium">{stat.growth}</div>
            </div>
          ))}
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-3xl shadow-sm p-8 mb-16">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            How Developer Sponsorship Creates Impact
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-500 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                1
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Choose Package</h4>
              <p className="text-gray-600 text-sm">Select how many developers you want to sponsor and for how long.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-500 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                2
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Match & Assign</h4>
              <p className="text-gray-600 text-sm">We match you with developers who need support or you can choose specific ones.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-500 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                3
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Track Progress</h4>
              <p className="text-gray-600 text-sm">Follow their journey: projects won, skills gained, income growth in real-time.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-500 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                4
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">See Impact</h4>
              <p className="text-gray-600 text-sm">Receive detailed reports and celebrate their success with the community.</p>
            </div>
          </div>
        </div>

        {/* Sponsorship Packages */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Choose Your Impact Level
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sponsorshipPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`bg-white rounded-2xl shadow-sm p-8 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                  pkg.popular ? 'ring-2 ring-pink-500 relative' : 'border border-gray-100'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-pink-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">{pkg.name}</h4>
                  <div className="text-4xl font-bold text-pink-500 mb-2">${pkg.price}</div>
                  <p className="text-gray-600 text-sm mb-4">{pkg.description}</p>
                  <div className="bg-pink-50 p-3 rounded-lg">
                    <div className="text-lg font-semibold text-pink-700">{pkg.memberships} developers</div>
                    <div className="text-sm text-pink-600">for {pkg.duration}</div>
                  </div>
                </div>

                <div className="space-y-3 mb-8">
                  {pkg.features.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-emerald-500 mr-3 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  variant={pkg.popular ? "primary" : "outline"}
                  className={`w-full ${pkg.popular ? 'bg-pink-500 hover:bg-pink-600' : 'border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white'}`}
                  onClick={() => setSelectedPackage(pkg.id)}
                >
                  Sponsor {pkg.memberships} Developers
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Tracking Features */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 mb-16">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Track Your Impact in Real-Time
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trackingFeatures.map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-sm">
                <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h4>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Developer Profiles */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Meet Developers You Could Sponsor
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {developerProfiles.map((developer, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-sm p-8">
                <div className="flex items-center mb-6">
                  <img
                    src={developer.avatar}
                    alt={developer.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">{developer.name}</h4>
                    <p className="text-gray-600 text-sm">{developer.location}</p>
                    <p className="text-pink-600 text-xs font-medium">Sponsored by {developer.sponsoredBy}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center p-3 bg-emerald-50 rounded-lg">
                    <div className="text-lg font-bold text-emerald-600">{developer.progress.projectsWon}</div>
                    <div className="text-xs text-emerald-700">Projects Won</div>
                  </div>
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <div className="text-lg font-bold text-blue-600">${developer.progress.totalEarnings.toLocaleString()}</div>
                    <div className="text-xs text-blue-700">Total Earnings</div>
                  </div>
                </div>

                <div className="mb-4">
                  <h5 className="font-medium text-gray-900 mb-2">Skills Gained:</h5>
                  <div className="flex flex-wrap gap-2">
                    {developer.progress.skillsGained.map((skill, idx) => (
                      <span key={idx} className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-700 italic">"{developer.story}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Success Stories */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Sponsor Success Stories
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {successStories.map((story, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-sm p-8">
                <div className="flex items-center mb-6">
                  <img
                    src={story.logo}
                    alt={story.sponsor}
                    className="w-12 h-12 rounded-lg object-cover mr-4"
                  />
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">{story.sponsor}</h4>
                    <p className="text-gray-600 text-sm">{story.package}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center p-3 bg-pink-50 rounded-lg">
                    <div className="text-lg font-bold text-pink-600">{story.developersSponsored}</div>
                    <div className="text-xs text-pink-700">Developers Sponsored</div>
                  </div>
                  <div className="text-center p-3 bg-emerald-50 rounded-lg">
                    <div className="text-lg font-bold text-emerald-600">${story.impact.incomeGenerated.toLocaleString()}</div>
                    <div className="text-xs text-emerald-700">Income Generated</div>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-700 italic">"{story.testimonial}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-gradient-to-r from-pink-500 to-purple-600 rounded-3xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-4">
            Ready to Transform Lives?
          </h3>
          <p className="text-xl text-pink-100 mb-8 max-w-2xl mx-auto">
            Join the movement of companies creating tangible impact in LATAM. 
            Start sponsoring developers today and watch your contribution transform careers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="secondary" 
              size="lg"
              className="bg-white text-pink-600 hover:bg-gray-50"
            >
              Start Sponsoring Now
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-white text-white hover:bg-white hover:text-pink-600"
            >
              Schedule Demo
            </Button>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-pink-100 text-sm">
              Questions? Contact our impact team at <strong>impact@ziely.com</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ZielyForGoodPage;