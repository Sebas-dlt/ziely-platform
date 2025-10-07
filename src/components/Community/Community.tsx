import React from 'react';
import { Users, MessageCircle, BookOpen, Calendar, Award, Globe } from 'lucide-react';
import Button from '../UI/Button';

const Community: React.FC = () => {
  const communityStats = [
    { icon: Users, value: '2,500+', label: 'Active Members' },
    { icon: Globe, value: '15+', label: 'Countries' },
    { icon: MessageCircle, value: '10k+', label: 'Monthly Messages' },
    { icon: BookOpen, value: '500+', label: 'Resources Shared' }
  ];

  const events = [
    {
      title: 'LATAM Dev Summit 2024',
      date: 'March 15-16, 2024',
      type: 'Virtual Conference',
      attendees: '1,200+',
      description: 'Join the largest gathering of LATAM developers for networking, learning, and career growth.',
      image: 'https://images.pexels.com/photos/1181676/pexels-photo-1181676.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop'
    },
    {
      title: 'AI & Machine Learning Workshop',
      date: 'Every Friday',
      type: 'Weekly Workshop',
      attendees: '150+',
      description: 'Hands-on workshops covering the latest in AI/ML technologies and practical applications.',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop'
    },
    {
      title: 'Freelancer Success Bootcamp',
      date: 'April 20-22, 2024',
      type: '3-Day Intensive',
      attendees: '300+',
      description: 'Learn the business side of freelancing: client acquisition, pricing, and project management.',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop'
    }
  ];

  const resources = [
    {
      icon: BookOpen,
      title: 'Learning Hub',
      description: 'Access courses, tutorials, and certifications to advance your skills.',
      items: ['React Masterclass', 'AWS Certification Prep', 'System Design Fundamentals']
    },
    {
      icon: Users,
      title: 'Mentorship Program',
      description: 'Connect with experienced developers for guidance and career advice.',
      items: ['1-on-1 Mentoring', 'Career Planning', 'Technical Reviews']
    },
    {
      icon: MessageCircle,
      title: 'Discussion Forums',
      description: 'Engage with the community on technical topics and industry trends.',
      items: ['Technical Q&A', 'Project Showcase', 'Job Opportunities']
    },
    {
      icon: Award,
      title: 'Recognition Program',
      description: 'Get recognized for your contributions and achievements in the community.',
      items: ['Developer of the Month', 'Top Contributor Badge', 'Community Leader']
    }
  ];

  const testimonials = [
    {
      name: 'Maria Rodriguez',
      role: 'Senior Frontend Developer',
      location: 'Buenos Aires, AR',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      content: 'The Ziely community has been instrumental in my career growth. The networking opportunities and knowledge sharing are incredible.'
    },
    {
      name: 'Diego Santos',
      role: 'Full Stack Developer',
      location: 'Mexico City, MX',
      image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
      content: 'I\'ve learned more in 6 months in this community than in years of solo development. The mentorship program is outstanding.'
    }
  ];

  return (
    <section id="community" className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-6">
            <Users className="h-4 w-4 mr-2" />
            Join Our Community
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
            Connect, Learn, and
            <span className="text-emerald-500"> Grow Together</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join the most vibrant community of LATAM developers. Share knowledge, 
            find opportunities, and accelerate your career with like-minded professionals.
          </p>
        </div>

        {/* Community Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {communityStats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="h-8 w-8" />
              </div>
              <div className="text-3xl font-bold text-emerald-500 mb-1">
                {stat.value}
              </div>
              <div className="text-gray-600 text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Events Section */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Upcoming Events & Workshops
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium">
                      {event.type}
                    </span>
                    <span className="text-sm text-gray-500">
                      {event.attendees} attending
                    </span>
                  </div>
                  
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    {event.title}
                  </h4>
                  
                  <div className="flex items-center text-sm text-gray-600 mb-3">
                    <Calendar className="h-4 w-4 mr-2" />
                    {event.date}
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4">
                    {event.description}
                  </p>
                  
                  <Button variant="outline" size="sm" className="w-full">
                    Register Now
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Resources Section */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Community Resources
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {resources.map((resource, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-4">
                  <resource.icon className="h-6 w-6" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {resource.title}
                </h4>
                <p className="text-gray-600 text-sm mb-4">
                  {resource.description}
                </p>
                <ul className="space-y-1">
                  {resource.items.map((item, idx) => (
                    <li key={idx} className="text-sm text-gray-500 flex items-center">
                      <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-2"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            What Our Community Says
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-sm"
              >
                <p className="text-gray-700 mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                    <p className="text-gray-500 text-xs">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-3xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-4">
            Ready to Join Our Community?
          </h3>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Connect with thousands of LATAM developers, access exclusive resources, 
            and accelerate your career growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="secondary" 
              size="lg"
              className="bg-white text-emerald-600 hover:bg-gray-50"
            >
              Join Community
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-white text-white hover:bg-white hover:text-emerald-600"
            >
              Explore Resources
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Community;