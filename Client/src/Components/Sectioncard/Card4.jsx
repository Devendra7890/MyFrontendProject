import React from 'react';

const plans = [
  {
    title: 'Personal Plan',
    subtitle: 'For you (Individual)',
    price: 'Starting at ₹850 per month',
    buttonText: 'Start subscription',
    features: [
      '✅ Access to 13,000+ top courses',
      '✅ Certification prep',
      '✅ Goal-focused recommendations',
      '✅ AI-powered coding exercises',
    ],
  },
  {
    title: 'Team Plan',
    subtitle: 'For your team (2 to 20 people)',
    price: '₹2000 a month per user',
    note: 'Billed annually. Cancel anytime',
    buttonText: 'Start subscription',
    features: [
      '✅ Access to 13,000+ top courses',
      '✅ Certification prep',
      '✅ Goal-focused recommendations',
      '✅ AI-powered coding exercises',
      '✅ Analytics and adoption reports',
    ],
  },
  {
    title: 'Enterprise Plan',
    subtitle: 'For your whole organization (20+ people)',
    price: 'Contact sales for pricing',
    buttonText: 'Request a demo',
    features: [
      '✅ Access to 13,000+ top courses',
      '✅ Certification prep',
      '✅ Goal-focused recommendations',
      '✅ AI-powered coding exercises',
      '✅ Advanced analytics and insights',
      '✅ Dedicated customer success team',
      '✅ International course collection',
      '✅ Customizable content',
      '✅ Hands-on tech training (add-on)',
      '✅ Strategic implementation services (add-on)',
    ],
  },
];

const Card4 = () => {
  return (
    <div className="flex flex-wrap justify-center gap-6 mt-10 px-4">
      {plans.map((plan, index) => (
        <div
          key={index}
          className="bg-white border border-gray-200 rounded-2xl shadow-md hover:shadow-lg transition-all w-full sm:w-[300px] md:w-[320px] xl:w-[350px] p-6 text-left"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-1">{plan.title}</h2>
          <p className="text-sm text-gray-500 mb-1">{plan.subtitle}</p>
          {plan.note && <p className="text-xs text-gray-400 mb-2">{plan.note}</p>}
          <h3 className="text-blue-600 font-semibold mt-2 mb-4">{plan.price}</h3>
          <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition mb-4 capitalize">
            {plan.buttonText}
          </button>
          <ul className="space-y-2 text-sm text-gray-700 text-left">
            {plan.features.map((feature, i) => (
              <li key={i}>{feature}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Card4;
