import React from 'react';
import { ArrowLeft, Shield, Eye, Lock, Users, Globe, Mail } from 'lucide-react';
import Button from '../UI/Button';

const PrivacyPolicy: React.FC = () => {
  const sections = [
    {
      id: 'information-collection',
      title: 'Information We Collect',
      icon: Eye,
      content: [
        {
          subtitle: 'Personal Information',
          items: [
            'Name, email address, and contact information when you register',
            'GitHub profile information and repositories (public only)',
            'Payment information processed securely through Stripe',
            'Profile photos and professional information you provide',
            'Communication preferences and notification settings'
          ]
        },
        {
          subtitle: 'Project and Work Information',
          items: [
            'Project descriptions, requirements, and specifications you submit',
            'Code submissions, proposals, and proof-of-concepts',
            'Work history, ratings, and feedback on the platform',
            'Skills, experience level, and professional qualifications',
            'Earnings, project completion rates, and performance metrics'
          ]
        },
        {
          subtitle: 'Technical Information',
          items: [
            'IP address, browser type, and device information',
            'Usage patterns, feature interactions, and session data',
            'Cookies and similar tracking technologies',
            'Error logs and performance metrics',
            'Geographic location (country/region level only)'
          ]
        }
      ]
    },
    {
      id: 'information-use',
      title: 'How We Use Your Information',
      icon: Users,
      content: [
        {
          subtitle: 'Platform Operations',
          items: [
            'Facilitate project matching between clients and developers',
            'Process payments and manage financial transactions',
            'Provide customer support and resolve disputes',
            'Maintain platform security and prevent fraud',
            'Improve our AI matching algorithms and recommendations'
          ]
        },
        {
          subtitle: 'Communication',
          items: [
            'Send project notifications and platform updates',
            'Provide customer support and respond to inquiries',
            'Share important policy changes and legal notices',
            'Send marketing communications (with your consent)',
            'Facilitate communication between clients and developers'
          ]
        },
        {
          subtitle: 'Analytics and Improvement',
          items: [
            'Analyze platform usage to improve user experience',
            'Generate anonymized reports and statistics',
            'Conduct research to enhance our services',
            'Develop new features and functionality',
            'Ensure compliance with legal and regulatory requirements'
          ]
        }
      ]
    },
    {
      id: 'information-sharing',
      title: 'Information Sharing and Disclosure',
      icon: Globe,
      content: [
        {
          subtitle: 'With Other Users',
          items: [
            'Public profile information visible to potential clients/developers',
            'Project proposals and work samples you choose to share',
            'Ratings, reviews, and feedback from completed projects',
            'Professional skills and experience information',
            'Communication within the platform messaging system'
          ]
        },
        {
          subtitle: 'With Service Providers',
          items: [
            'Payment processors (Stripe) for financial transactions',
            'Cloud hosting providers (AWS) for data storage and processing',
            'Email service providers for communications',
            'Analytics providers for platform improvement',
            'Customer support tools for user assistance'
          ]
        },
        {
          subtitle: 'Legal Requirements',
          items: [
            'When required by law, regulation, or court order',
            'To protect our rights, property, or safety',
            'To prevent fraud, abuse, or illegal activities',
            'In connection with business transfers or acquisitions',
            'With your explicit consent for specific purposes'
          ]
        }
      ]
    },
    {
      id: 'data-security',
      title: 'Data Security and Protection',
      icon: Lock,
      content: [
        {
          subtitle: 'Security Measures',
          items: [
            'Industry-standard encryption for data transmission and storage',
            'Secure payment processing through PCI-compliant providers',
            'Regular security audits and vulnerability assessments',
            'Access controls and authentication mechanisms',
            'Employee training on data protection and privacy practices'
          ]
        },
        {
          subtitle: 'Data Retention',
          items: [
            'Account information retained while your account is active',
            'Project data retained for 7 years for legal and tax purposes',
            'Communication logs retained for 3 years for dispute resolution',
            'Analytics data anonymized and aggregated after 2 years',
            'Right to request data deletion subject to legal requirements'
          ]
        }
      ]
    },
    {
      id: 'user-rights',
      title: 'Your Rights and Choices',
      icon: Shield,
      content: [
        {
          subtitle: 'Access and Control',
          items: [
            'Access and download your personal information',
            'Correct or update inaccurate information',
            'Delete your account and associated data',
            'Restrict or object to certain data processing',
            'Data portability to other services where technically feasible'
          ]
        },
        {
          subtitle: 'Communication Preferences',
          items: [
            'Opt out of marketing communications at any time',
            'Customize notification settings for platform activities',
            'Choose privacy settings for your public profile',
            'Control visibility of your work history and ratings',
            'Manage cookie preferences through browser settings'
          ]
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                icon={ArrowLeft}
                onClick={() => window.history.back()}
              >
                Back
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Privacy Policy</h1>
                <p className="text-gray-600">How we collect, use, and protect your information</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-emerald-500" />
              <span className="text-sm text-gray-600">Last updated: January 2024</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Introduction */}
        <div className="bg-emerald-50 rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-emerald-900 mb-4">Our Commitment to Your Privacy</h2>
          <p className="text-emerald-800 mb-4">
            At Ziely, we believe privacy is a fundamental right. This Privacy Policy explains how we collect, 
            use, disclose, and safeguard your information when you use our crowdsolving platform that connects 
            businesses with LATAM developers.
          </p>
          <p className="text-emerald-800">
            By using Ziely, you agree to the collection and use of information in accordance with this policy. 
            We will not use or share your information except as described in this Privacy Policy.
          </p>
        </div>

        {/* Sections */}
        {sections.map((section) => (
          <div key={section.id} id={section.id} className="bg-white rounded-2xl shadow-sm p-8 mb-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
                <section.icon className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-gray-900">{section.title}</h2>
            </div>

            <div className="space-y-6">
              {section.content.map((subsection, index) => (
                <div key={index}>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{subsection.subtitle}</h3>
                  <ul className="space-y-2">
                    {subsection.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start space-x-3">
                        <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* International Transfers */}
        <div className="bg-white rounded-2xl shadow-sm p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">International Data Transfers</h2>
          <p className="text-gray-700 mb-4">
            As a global platform connecting clients worldwide with LATAM developers, your information may be 
            transferred to and processed in countries other than your own. We ensure appropriate safeguards 
            are in place for such transfers:
          </p>
          <ul className="space-y-2">
            <li className="flex items-start space-x-3">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-2 flex-shrink-0"></div>
              <span className="text-gray-700">Standard Contractual Clauses for EU data transfers</span>
            </li>
            <li className="flex items-start space-x-3">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-2 flex-shrink-0"></div>
              <span className="text-gray-700">Adequacy decisions for transfers to approved countries</span>
            </li>
            <li className="flex items-start space-x-3">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-2 flex-shrink-0"></div>
              <span className="text-gray-700">Certification schemes and codes of conduct compliance</span>
            </li>
          </ul>
        </div>

        {/* Children's Privacy */}
        <div className="bg-white rounded-2xl shadow-sm p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Children's Privacy</h2>
          <p className="text-gray-700">
            Ziely is not intended for use by individuals under the age of 18. We do not knowingly collect 
            personal information from children under 18. If you become aware that a child has provided us 
            with personal information, please contact us immediately, and we will take steps to remove such 
            information from our systems.
          </p>
        </div>

        {/* Changes to Policy */}
        <div className="bg-white rounded-2xl shadow-sm p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Changes to This Privacy Policy</h2>
          <p className="text-gray-700 mb-4">
            We may update this Privacy Policy from time to time to reflect changes in our practices or for 
            other operational, legal, or regulatory reasons. We will notify you of any material changes by:
          </p>
          <ul className="space-y-2 mb-4">
            <li className="flex items-start space-x-3">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-2 flex-shrink-0"></div>
              <span className="text-gray-700">Posting the updated policy on our website</span>
            </li>
            <li className="flex items-start space-x-3">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-2 flex-shrink-0"></div>
              <span className="text-gray-700">Sending email notifications to registered users</span>
            </li>
            <li className="flex items-start space-x-3">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-2 flex-shrink-0"></div>
              <span className="text-gray-700">Providing in-app notifications for significant changes</span>
            </li>
          </ul>
          <p className="text-gray-700">
            Your continued use of Ziely after any changes indicates your acceptance of the updated Privacy Policy.
          </p>
        </div>

        {/* Contact Information */}
        <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl p-8 text-white">
          <h2 className="text-xl font-bold mb-4">Contact Us About Privacy</h2>
          <p className="text-emerald-100 mb-6">
            If you have questions about this Privacy Policy or our privacy practices, please contact us:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-2">General Privacy Inquiries</h3>
              <div className="flex items-center space-x-2 text-emerald-100">
                <Mail className="h-4 w-4" />
                <span>privacy@ziely.com</span>
              </div>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Data Protection Officer</h3>
              <div className="flex items-center space-x-2 text-emerald-100">
                <Mail className="h-4 w-4" />
                <span>dpo@ziely.com</span>
              </div>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-emerald-400">
            <p className="text-emerald-100 text-sm">
              <strong>Mailing Address:</strong> Ziely Inc., 123 Tech Street, San Francisco, CA 94105, USA
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;