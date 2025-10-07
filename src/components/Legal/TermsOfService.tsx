import React from 'react';
import { ArrowLeft, FileText, Users, Shield, DollarSign, AlertTriangle, Scale } from 'lucide-react';
import Button from '../UI/Button';

const TermsOfService: React.FC = () => {
  const sections = [
    {
      id: 'acceptance',
      title: 'Acceptance of Terms',
      icon: FileText,
      content: [
        {
          subtitle: 'Agreement to Terms',
          items: [
            'By accessing or using Ziely, you agree to be bound by these Terms of Service',
            'These terms constitute a legally binding agreement between you and Ziely Inc.',
            'If you do not agree to these terms, you may not access or use our services',
            'You must be at least 18 years old to use Ziely',
            'You represent that you have the legal capacity to enter into this agreement'
          ]
        },
        {
          subtitle: 'Updates to Terms',
          items: [
            'We may modify these terms at any time with notice to users',
            'Material changes will be communicated via email and platform notifications',
            'Continued use after changes constitutes acceptance of new terms',
            'You are responsible for reviewing terms periodically',
            'We will maintain previous versions for your reference'
          ]
        }
      ]
    },
    {
      id: 'platform-description',
      title: 'Platform Description and Services',
      icon: Users,
      content: [
        {
          subtitle: 'Ziely Platform',
          items: [
            'Ziely is a crowdsolving platform connecting businesses with LATAM developers',
            'We facilitate Proof-of-Concept (PoC) competitions for project selection',
            'Our AI-powered matching system connects clients with suitable developers',
            'We provide project management tools and quality assurance services',
            'Token-based pricing system (ZLT) for transparent project scoping'
          ]
        },
        {
          subtitle: 'User Types',
          items: [
            'Clients: Businesses or individuals posting projects and purchasing tokens',
            'Developers: LATAM-based professionals competing for and completing projects',
            'Sponsors: Organizations purchasing memberships for developers through our philanthropy program',
            'All users must maintain accurate profile information',
            'Users may have multiple roles but must comply with all applicable terms'
          ]
        }
      ]
    },
    {
      id: 'user-accounts',
      title: 'User Accounts and Registration',
      icon: Shield,
      content: [
        {
          subtitle: 'Account Creation',
          items: [
            'You must provide accurate and complete information during registration',
            'Developers must connect and verify their GitHub accounts',
            'You are responsible for maintaining the security of your account credentials',
            'You must notify us immediately of any unauthorized account access',
            'One person may not maintain multiple accounts without permission'
          ]
        },
        {
          subtitle: 'Account Responsibilities',
          items: [
            'You are responsible for all activities that occur under your account',
            'You must keep your contact information current and accurate',
            'You may not share your account credentials with others',
            'You must comply with all applicable laws and regulations',
            'You agree to provide truthful information in all platform interactions'
          ]
        }
      ]
    },
    {
      id: 'payment-terms',
      title: 'Payment Terms and Token System',
      icon: DollarSign,
      content: [
        {
          subtitle: 'ZLT Token System',
          items: [
            'Ziely Tokens (ZLT) are purchased in packages: 1M ZLT = $10 USD',
            'Tokens are consumed based on project complexity and services used',
            'Token packages range from 5M ZLT ($50) to 100M+ ZLT ($1000+)',
            'Tokens are non-refundable once consumed for services',
            'Unused tokens remain in your account for future projects'
          ]
        },
        {
          subtitle: 'Developer Memberships',
          items: [
            'Developer membership costs $5 USD per month',
            'Membership provides access to the Bounty Board and platform tools',
            'Memberships can be gifted through our philanthropy program',
            'Membership fees are non-refundable once the billing period begins',
            'You may cancel membership at any time with effect from the next billing cycle'
          ]
        },
        {
          subtitle: 'Project Payments',
          items: [
            'Clients set bounties for projects, paid upon successful completion',
            'Ziely charges a 15% commission on all bounty payments',
            'Payment processing fees (3%) apply to all transactions',
            'Payments are processed securely through Stripe',
            'Dispute resolution may affect payment timing'
          ]
        }
      ]
    },
    {
      id: 'user-conduct',
      title: 'User Conduct and Prohibited Activities',
      icon: AlertTriangle,
      content: [
        {
          subtitle: 'Acceptable Use',
          items: [
            'Use Ziely only for legitimate business and professional purposes',
            'Provide accurate information in all project descriptions and proposals',
            'Respect intellectual property rights of all parties',
            'Maintain professional communication standards',
            'Comply with all applicable laws and regulations'
          ]
        },
        {
          subtitle: 'Prohibited Activities',
          items: [
            'Posting illegal, harmful, or inappropriate content',
            'Attempting to circumvent platform fees or payment systems',
            'Harassing, threatening, or discriminating against other users',
            'Sharing confidential information without authorization',
            'Using automated systems to manipulate platform features',
            'Creating fake accounts or misrepresenting your identity',
            'Soliciting users to work outside the platform to avoid fees'
          ]
        }
      ]
    },
    {
      id: 'intellectual-property',
      title: 'Intellectual Property Rights',
      icon: Scale,
      content: [
        {
          subtitle: 'Platform Content',
          items: [
            'Ziely owns all rights to the platform, including software and design',
            'Users retain ownership of their original content and work products',
            'By using Ziely, you grant us license to display your content on the platform',
            'We may use anonymized data for platform improvement and analytics',
            'Third-party content is subject to respective owners\' rights'
          ]
        },
        {
          subtitle: 'User Content',
          items: [
            'You retain ownership of work you create through the platform',
            'Clients receive agreed-upon rights to commissioned work',
            'You warrant that your content does not infringe third-party rights',
            'You are responsible for obtaining necessary permissions for your content',
            'Ziely may remove content that violates these terms or applicable law'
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
                <h1 className="text-2xl font-bold text-gray-900">Terms of Service</h1>
                <p className="text-gray-600">Legal terms and conditions for using Ziely</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <FileText className="h-5 w-5 text-emerald-500" />
              <span className="text-sm text-gray-600">Last updated: January 2024</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Introduction */}
        <div className="bg-blue-50 rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-blue-900 mb-4">Welcome to Ziely</h2>
          <p className="text-blue-800 mb-4">
            These Terms of Service ("Terms") govern your use of the Ziely platform, a crowdsolving service 
            that connects businesses with talented LATAM developers through AI-powered matching and 
            Proof-of-Concept competitions.
          </p>
          <p className="text-blue-800">
            Please read these Terms carefully before using our services. By accessing or using Ziely, 
            you agree to be bound by these Terms and our Privacy Policy.
          </p>
        </div>

        {/* Sections */}
        {sections.map((section) => (
          <div key={section.id} id={section.id} className="bg-white rounded-2xl shadow-sm p-8 mb-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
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
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Limitation of Liability */}
        <div className="bg-white rounded-2xl shadow-sm p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Limitation of Liability</h2>
          <p className="text-gray-700 mb-4">
            TO THE MAXIMUM EXTENT PERMITTED BY LAW, ZIELY SHALL NOT BE LIABLE FOR ANY INDIRECT, 
            INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO 
            LOSS OF PROFITS, DATA, USE, OR OTHER INTANGIBLE LOSSES.
          </p>
          <p className="text-gray-700">
            Our total liability to you for any claims arising from or related to these Terms or your 
            use of Ziely shall not exceed the amount you paid to Ziely in the twelve months preceding 
            the claim.
          </p>
        </div>

        {/* Dispute Resolution */}
        <div className="bg-white rounded-2xl shadow-sm p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Dispute Resolution</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Platform Disputes</h3>
              <p className="text-gray-700 mb-2">
                For disputes between users regarding projects, payments, or work quality:
              </p>
              <ul className="space-y-1">
                <li className="flex items-start space-x-3">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">First, attempt direct resolution through platform messaging</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">If unresolved, contact Ziely support for mediation</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">Final decisions may be made by Ziely's dispute resolution team</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Legal Disputes</h3>
              <p className="text-gray-700">
                Any legal disputes arising from these Terms shall be resolved through binding arbitration 
                in accordance with the rules of the American Arbitration Association, conducted in 
                San Francisco, California.
              </p>
            </div>
          </div>
        </div>

        {/* Termination */}
        <div className="bg-white rounded-2xl shadow-sm p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Account Termination</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Termination by You</h3>
              <p className="text-gray-700">
                You may terminate your account at any time by contacting support. Upon termination, 
                you remain responsible for any outstanding obligations and completed transactions.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Termination by Ziely</h3>
              <p className="text-gray-700 mb-2">
                We may suspend or terminate your account if you:
              </p>
              <ul className="space-y-1">
                <li className="flex items-start space-x-3">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">Violate these Terms of Service</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">Engage in fraudulent or illegal activities</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">Fail to pay required fees or charges</span>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">Pose a security risk to the platform or other users</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Governing Law */}
        <div className="bg-white rounded-2xl shadow-sm p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Governing Law</h2>
          <p className="text-gray-700">
            These Terms shall be governed by and construed in accordance with the laws of the State of 
            California, United States, without regard to its conflict of law provisions. Any legal action 
            or proceeding arising under these Terms will be brought exclusively in the federal or state 
            courts located in San Francisco, California.
          </p>
        </div>

        {/* Contact Information */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-8 text-white">
          <h2 className="text-xl font-bold mb-4">Questions About These Terms?</h2>
          <p className="text-blue-100 mb-6">
            If you have any questions about these Terms of Service, please contact us:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-2">Legal Department</h3>
              <p className="text-blue-100">legal@ziely.com</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">General Support</h3>
              <p className="text-blue-100">support@ziely.com</p>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-blue-400">
            <p className="text-blue-100 text-sm">
              <strong>Mailing Address:</strong> Ziely Inc., 123 Tech Street, San Francisco, CA 94105, USA
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;