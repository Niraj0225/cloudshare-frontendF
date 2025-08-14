import React from 'react'
import DashboardLayout from '../layout/DashboardLayout'

const plans = [
  {
    title: "Free",
    price: "₹ 0",
    description: "Perfect for getting started",
    features: [
      "5 file uploads",
      "Basic file sharing",
      "7-day file retention",
      "Email support",
    ],
    buttonText: "Get Started",
    buttonStyle: "bg-white text-pink-500 border border-pink-500",
  },
  {
    title: "Premium",
    price: "₹ 500",
    description: "For individuals with larger needs",
    features: [
      "500 file uploads",
      "Advanced file sharing",
      "30-day file retention",
      "Priority email support",
      "File analytics",
    ],
    popular: true,
    buttonText: "Go Premium",
    buttonStyle: "bg-pink-500 text-white",
  },
  {
    title: "Ultimate",
    price: "₹ 2500",
    description: "For teams and businesses",
    features: [
      "5000 file uploads",
      "Team sharing capabilities",
      "Unlimited file retention",
      "24/7 priority support",
      "Advanced analytics",
      "API access",
    ],
    buttonText: "Go Ultimate",
    buttonStyle: "bg-white text-pink-500 border border-pink-500",
  },
];

const Subscription = () => {
  return (
    <DashboardLayout activeMenu="Subscription">
     <div className="text-center mt-2">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Choose the plan that's right for you
          </p>

     <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid gap-8 md:grid-cols-3">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`rounded-lg shadow-md p-6 flex flex-col justify-between border ${
              plan.title=== 'Free' ? 'border-pink-500' : 'border-gray-200'
            } ${plan.popular ? 'relative bg-white' : 'bg-white'}`}
          >
            {plan.popular && (
              <span className="absolute top-2 right-2 bg-pink-100 text-pink-600 text-xs font-semibold px-2 py-1 rounded-full">
                Popular
              </span>
            )}
            <div>
              <h2 className="text-xl font-semibold">{plan.title}</h2>
              <p className="text-sm text-gray-500">{plan.description}</p>
              <p className="text-3xl font-bold mt-4">{plan.price}</p>
              <ul className="mt-4 space-y-2 text-sm text-gray-700">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-pink-500 mr-2">✔</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <button
              className={`mt-6 py-2 px-4 rounded ${plan.buttonStyle} hover:opacity-90`}
            >
              {plan.buttonText}
            </button>
          </div>
        ))}
      </div>
    </div>
      </div>
    </DashboardLayout>
  )
}

export default Subscription