import React, { useState } from 'react';
import { Check, Star } from 'lucide-react';

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: 'Basic',
      price: isAnnual ? 7.99 : 9.99,
      description: 'Perfect for individuals',
      features: [
        '1 simultaneous stream',
        'HD (720p) quality',
        'Watch on 1 device',
        'Basic content library',
        'Cancel anytime'
      ],
      popular: false
    },
    {
      name: 'Standard',
      price: isAnnual ? 11.99 : 14.99,
      description: 'Great for couples and small families',
      features: [
        '2 simultaneous streams',
        'Full HD (1080p) quality',
        'Watch on 2 devices',
        'Full content library',
        'Download for offline viewing',
        'Cancel anytime'
      ],
      popular: true
    },
    {
      name: 'Premium',
      price: isAnnual ? 15.99 : 19.99,
      description: 'Best for large families',
      features: [
        '4 simultaneous streams',
        '4K Ultra HD quality',
        'Watch on 4 devices',
        'Full content library + exclusives',
        'Download for offline viewing',
        'HDR & Dolby Atmos',
        'Priority customer support',
        'Cancel anytime'
      ],
      popular: false
    }
  ];

  return (
    <div className="pt-16 bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Choose Your Perfect Plan
          </h1>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            No hidden fees. No commitments. Cancel anytime.
          </p>
          
          {/* Billing Toggle */}
          <div className="bg-white bg-opacity-20 p-2 rounded-lg inline-flex items-center space-x-4">
            <span className={`px-4 py-2 rounded ${!isAnnual ? 'text-blue-600 bg-white' : 'text-white'} transition-all duration-200`}>
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className="relative w-12 h-6 bg-white bg-opacity-20 rounded-full transition-colors duration-200"
            >
              <div
                className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 ${
                  isAnnual ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`px-4 py-2 rounded ${isAnnual ? 'text-blue-600 bg-white' : 'text-white'} transition-all duration-200`}>
              Annual
              <span className="ml-2 bg-green-500 text-white px-2 py-1 rounded text-sm">Save 20%</span>
            </span>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 ${
                  plan.popular ? 'ring-2 ring-blue-500 scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center">
                      <Star className="h-4 w-4 mr-1" />
                      Most Popular
                    </div>
                  </div>
                )}
                
                <div className="p-8">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{plan.name}</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">{plan.description}</p>
                    <div className="flex items-center justify-center">
                      <span className="text-4xl font-bold text-gray-900 dark:text-white">${plan.price}</span>
                      <span className="text-gray-600 dark:text-gray-400 ml-2">/{isAnnual ? 'year' : 'month'}</span>
                    </div>
                    {isAnnual && (
                      <p className="text-green-600 text-sm mt-2 font-medium">
                        Save ${((plans[index].price * 1.25 * 12) - (plan.price * 12)).toFixed(2)} per year
                      </p>
                    )}
                  </div>
                  
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                          <Check className="h-3 w-3 text-green-600" />
                        </div>
                        <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button
                    className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-200 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg transform hover:scale-105'
                        : 'bg-gray-900 dark:bg-gray-700 text-white hover:bg-gray-800 dark:hover:bg-gray-600'
                    }`}
                  >
                    Choose {plan.name}
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              All plans include a 7-day free trial. No credit card required.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              Prices shown in USD. Taxes may apply. Plans and pricing may vary by region.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white dark:bg-gray-800 transition-colors duration-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-6">
            {[
              {
                question: 'Can I cancel my subscription anytime?',
                answer: 'Yes, you can cancel your subscription at any time. There are no long-term contracts or cancellation fees.'
              },
              {
                question: 'Do you offer a free trial?',
                answer: 'All plans come with a 7-day free trial. You can enjoy full access to our content library without any charges.'
              },
              {
                question: 'Can I change my plan later?',
                answer: 'Absolutely! You can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.'
              },
              {
                question: 'How many devices can I use?',
                answer: 'The number of devices depends on your plan. Basic allows 1 device, Standard allows 2, and Premium allows up to 4 simultaneous streams.'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-gray-50 dark:bg-gray-700 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">{faq.question}</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;