import React from 'react';
import { Play, Download, Smartphone, Monitor, Wifi, Star, Globe, Clock } from 'lucide-react';

const Features = () => {
  const mainFeatures = [
    {
      icon: <Play className="h-12 w-12" />,
      title: 'Unlimited Streaming',
      description: 'Watch as much as you want, whenever you want, on any device.',
      benefits: ['No ads during playback', 'Unlimited access', 'Cancel anytime']
    },
    {
      icon: <Download className="h-12 w-12" />,
      title: 'Offline Downloads',
      description: 'Download your favorite shows and movies to watch offline.',
      benefits: ['Download on multiple devices', 'Watch without internet', 'Auto-delete after 30 days']
    },
    {
      icon: <Smartphone className="h-12 w-12" />,
      title: 'Multi-Device Support',
      description: 'Stream on your phone, tablet, computer, or smart TV.',
      benefits: ['Up to 4 simultaneous streams', 'Cross-device sync', 'Seamless switching']
    },
    {
      icon: <Star className="h-12 w-12" />,
      title: 'Premium Content',
      description: 'Access exclusive originals and the latest blockbusters.',
      benefits: ['Original series', 'New releases', 'Exclusive documentaries']
    }
  ];

  const additionalFeatures = [
    { icon: <Monitor className="h-6 w-6" />, title: '4K Ultra HD', description: 'Crystal clear picture quality' },
    { icon: <Wifi className="h-6 w-6" />, title: 'Adaptive Streaming', description: 'Optimized for your connection' },
    { icon: <Globe className="h-6 w-6" />, title: 'Global Content', description: 'Movies and shows from around the world' },
    { icon: <Clock className="h-6 w-6" />, title: '24/7 Support', description: 'Round-the-clock customer service' },
  ];

  return (
    <div className="pt-16 bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-gray-900 to-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Powerful Features for the
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Ultimate Streaming Experience
            </span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Discover all the features that make StreamEase the premier choice for entertainment lovers worldwide.
          </p>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20 bg-white dark:bg-gray-800 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {mainFeatures.map((feature, index) => (
              <div
                key={index}
                className="group hover:bg-gradient-to-br hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 p-8 rounded-2xl transition-all duration-300"
              >
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-xl w-fit mb-6 group-hover:shadow-lg transition-all duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-lg mb-6 leading-relaxed">
                  {feature.description}
                </p>
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center text-gray-700 dark:text-gray-300">
                      <div className="bg-green-100 p-1 rounded-full mr-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      </div>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features Grid */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Even More to Love
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Additional features that enhance your streaming experience
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {additionalFeatures.map((feature, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 text-center"
              >
                <div className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-600 p-3 rounded-lg w-fit mx-auto mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Quality Showcase */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
                Experience Cinema-Quality Streaming
              </h2>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                With support for 4K Ultra HD, HDR, and Dolby Atmos, every movie night becomes a cinematic experience.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="bg-green-500 p-1 rounded-full mr-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <span className="text-lg">4K Ultra HD Resolution</span>
                </div>
                <div className="flex items-center">
                  <div className="bg-green-500 p-1 rounded-full mr-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <span className="text-lg">HDR10 & Dolby Vision</span>
                </div>
                <div className="flex items-center">
                  <div className="bg-green-500 p-1 rounded-full mr-3">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <span className="text-lg">Dolby Atmos Surround Sound</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-8 rounded-2xl shadow-2xl">
                <div className="bg-black rounded-lg aspect-video flex items-center justify-center">
                  <div className="bg-white bg-opacity-20 p-6 rounded-full">
                    <Play className="h-12 w-12 text-white" />
                  </div>
                </div>
                <div className="mt-6 text-center">
                  <h3 className="text-xl font-semibold mb-2">Sample 4K Content</h3>
                  <p className="text-blue-200">Experience the difference in quality</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;