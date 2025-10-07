import React from 'react';
import { ArrowLeft, Shield, Eye, Download, Trash2, CreditCard as Edit, Globe, CheckCircle } from 'lucide-react';
import Button from '../UI/Button';

const GDPRCompliance: React.FC = () => {
  const rights = [
    {
      icon: Eye,
      title: 'Right to Access',
      description: 'Request a copy of all personal data we hold about you',
      action: 'Request Data Export',
      timeframe: 'Within 30 days'
    },
    {
      icon: Edit,
      title: 'Right to Rectification',
      description: 'Correct any inaccurate or incomplete personal information',
      action: 'Update Profile',
      timeframe: 'Immediate'
    },
    {
      icon: Trash2,
      title: 'Right to Erasure',
      description: 'Request deletion of your personal data (subject to legal requirements)',
      action: 'Delete Account',
      timeframe: 'Within 30 days'
    },
    {
      icon: Shield,
      title: 'Right to Restrict Processing',
      description: 'Limit how we process your personal data in certain circumstances',
      action: 'Contact Support',
      timeframe: 'Within 30 days'
    },
    {
      icon: Download,
      title: 'Right to Data Portability',
      description: 'Receive your data in a structured, machine-readable format',
      action: 'Export Data',
      timeframe: 'Within 30 days'
    },
    {
      icon: Globe,
      title: 'Right to Object',
      description: 'Object to processing of your data for marketing or legitimate interests',
      action: 'Opt Out',
      timeframe: 'Immediate'
    }
  ];

  const legalBases = [
    {
      basis: 'Consent',
      description: 'Marketing communications, optional features',
      examples: ['Newsletter subscriptions', 'Product updates', 'Event invitations'],
      withdrawal: 'You can withdraw consent at any time through your account settings'
    },
    {
      basis: 'Contract Performance',
      description: 'Essential services for platform operation',
      examples: ['Account management', 'Project matching', 'Payment processing'],
      withdrawal: 'Required for service provision - cannot be withdrawn while using Ziely'
    },
    {
      basis: 'Legitimate Interest',
      description: 'Platform improvement and security',
      examples: ['Analytics', 'Fraud prevention', 'Customer support'],
      withdrawal: 'You can object to this processing - we will assess and respond'
    },
    {
      basis: 'Legal Obligation',
      description: 'Compliance with applicable laws',
      examples: ['Tax reporting', 'Anti-money laundering', 'Data breach notifications'],
      withdrawal: 'Cannot be withdrawn due to legal requirements'
    }
  ];

  const dataCategories = [
    {
      category: 'Identity Data',
      examples: ['Name', 'Email address', 'Phone number', 'Profile photo'],
      retention: '7 years after account closure',
      sharing: 'Visible to other users as per privacy settings'
    },
    {
      category: 'Professional Data',
      examples: ['Skills', 'Experience', 'GitHub profile', 'Work samples'],
      retention: '7 years after account closure',
      sharing: 'Visible to potential clients and collaborators'
    },
    {
      category: 'Financial Data',
      examples: ['Payment information', 'Earnings', 'Tax details'],
      retention: '10 years for tax and legal compliance',
      sharing: 'Not shared with other users'
    },
    {
      category: 'Usage Data',
      examples: ['Login times', 'Feature usage', 'Platform interactions'],
      retention: '2 years, then anonymized',
      sharing: 'Used only for analytics and improvement'
    },
    {
      category: 'Communication Data',
      examples: ['Messages', 'Support tickets', 'Feedback'],
      retention: '3 years for dispute resolution',
      sharing: 'Only with relevant parties for support'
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
                <h1 className="text-2xl font-bold text-gray-900">GDPR Compliance</h1>
                <p className="text-gray-600">Your data protection rights under European law</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-emerald-500" />
              <span className="text-sm text-gray-600">GDPR Compliant</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Introduction */}
        <div className="bg-purple-50 rounded-2xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-purple-900 mb-4">Your Data Protection Rights</h2>
          <p className="text-purple-800 mb-4">
            The General Data Protection Regulation (GDPR) gives you specific rights regarding your personal data. 
            At Ziely, we are committed to respecting these rights and providing you with full control over your information.
          </p>
          <p className="text-purple-800">
            This page explains your rights, how we process your data, and how you can exercise your rights. 
            If you have any questions, our Data Protection Officer is available to help.
          </p>
        </div>

        {/* Your Rights */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Your GDPR Rights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rights.map((right, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center mb-4">
                  <right.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{right.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{right.description}</p>
                <div className="flex items-center justify-between">
                  <Button variant="outline" size="sm" className="text-xs">
                    {right.action}
                  </Button>
                  <span className="text-xs text-gray-500">{right.timeframe}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legal Bases */}
        <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Legal Bases for Processing</h2>
          <p className="text-gray-600 mb-6">
            Under GDPR, we must have a legal basis for processing your personal data. Here are the legal bases we rely on:
          </p>
          <div className="space-y-6">
            {legalBases.map((basis, index) => (
              <div key={index} className="border border-gray-200 rounded-xl p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">{basis.basis}</h3>
                  <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                </div>
                <p className="text-gray-700 mb-3">{basis.description}</p>
                <div className="mb-3">
                  <h4 className="font-medium text-gray-900 mb-2">Examples:</h4>
                  <div className="flex flex-wrap gap-2">
                    {basis.examples.map((example, idx) => (
                      <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm">
                        {example}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-sm text-gray-700">
                    <strong>Your control:</strong> {basis.withdrawal}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Data Categories */}
        <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Data We Process</h2>
          <p className="text-gray-600 mb-6">
            Here's a breakdown of the personal data we collect, how long we keep it, and who can see it:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Data Category</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Examples</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Retention Period</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Sharing</th>
                </tr>
              </thead>
              <tbody>
                {dataCategories.map((category, index) => (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="py-4 px-4">
                      <span className="font-medium text-gray-900">{category.category}</span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex flex-wrap gap-1">
                        {category.examples.map((example, idx) => (
                          <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs">
                            {example}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-gray-600">{category.retention}</td>
                    <td className="py-4 px-4 text-sm text-gray-600">{category.sharing}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* International Transfers */}
        <div className="bg-white rounded-2xl shadow-sm p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">International Data Transfers</h2>
          <p className="text-gray-700 mb-4">
            As a global platform, we may transfer your data outside the European Economic Area (EEA). 
            We ensure appropriate safeguards are in place:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-emerald-50 p-6 rounded-xl">
              <h3 className="font-semibold text-emerald-900 mb-3">Adequacy Decisions</h3>
              <p className="text-emerald-800 text-sm mb-3">
                We transfer data to countries with adequacy decisions from the European Commission.
              </p>
              <ul className="text-emerald-700 text-sm space-y-1">
                <li>• United Kingdom</li>
                <li>• Canada</li>
                <li>• Japan</li>
              </ul>
            </div>
            <div className="bg-blue-50 p-6 rounded-xl">
              <h3 className="font-semibold text-blue-900 mb-3">Standard Contractual Clauses</h3>
              <p className="text-blue-800 text-sm mb-3">
                For other countries, we use Standard Contractual Clauses approved by the EU.
              </p>
              <ul className="text-blue-700 text-sm space-y-1">
                <li>• United States (AWS, Stripe)</li>
                <li>• Other service providers</li>
                <li>• Regular compliance monitoring</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Exercise Your Rights */}
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl p-8 text-white mb-8">
          <h2 className="text-2xl font-bold mb-4">Exercise Your Rights</h2>
          <p className="text-purple-100 mb-6">
            Ready to exercise your GDPR rights? We've made it easy for you to control your data.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button 
              variant="secondary" 
              className="bg-white text-purple-600 hover:bg-gray-50"
            >
              Request Data Export
            </Button>
            <Button 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-purple-600"
            >
              Update Privacy Settings
            </Button>
            <Button 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-purple-600"
            >
              Contact DPO
            </Button>
          </div>
        </div>

        {/* Contact DPO */}
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Our Data Protection Officer</h2>
          <p className="text-gray-700 mb-6">
            Our Data Protection Officer (DPO) is available to help with any questions about your data rights, 
            our privacy practices, or GDPR compliance.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Contact Information</h3>
              <div className="space-y-2 text-gray-700">
                <p><strong>Email:</strong> dpo@ziely.com</p>
                <p><strong>Response Time:</strong> Within 72 hours</p>
                <p><strong>Languages:</strong> English, Spanish, Portuguese</p>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">What We Can Help With</h3>
              <ul className="space-y-1 text-gray-700 text-sm">
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span>Exercising your GDPR rights</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span>Privacy questions and concerns</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span>Data processing complaints</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle className="h-4 w-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span>GDPR compliance questions</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-gray-600 text-sm">
              <strong>Supervisory Authority:</strong> If you're not satisfied with our response, you have the right to 
              lodge a complaint with your local data protection authority or the Irish Data Protection Commission 
              (our lead supervisory authority in the EU).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GDPRCompliance;