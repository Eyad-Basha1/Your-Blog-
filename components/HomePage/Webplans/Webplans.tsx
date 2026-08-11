import { FaCaretRight, FaCrown, FaStar } from "react-icons/fa";

const WebPlans = () => {
  return (
    <div className="bg-linear-to-br from-gray-50 to-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-12">
          <h2 className="text-4xl md:text-5xl font-extrabold text-center bg-linear-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-6">
            Web Plans
          </h2>
          <p className="text-gray-600 text-center text-lg mx-auto max-w-2xl">
            Choose the perfect plan tailored for your project. Flexible
            features, transparent pricing, and scalability to help your web
            presence grow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-gray-100 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Starter Plan
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-600">
                  <FaCaretRight className="w-5 h-5 text-green-500 mr-2 shrink-0" />
                  <span>1 Free Domain Name</span>
                </li>
                <li className="flex items-center text-gray-600">
                  <FaCaretRight className="w-5 h-5 text-green-500 mr-2 shrink-0" />
                  <span>10GB SSD Storage</span>
                </li>
                <li className="flex items-center text-gray-600">
                  <FaCaretRight className="w-5 h-5 text-green-500 mr-2 shrink-0" />
                  <span>Free SSL Certificate</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 p-8 border-2 border-blue-500 flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 right-0 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider flex items-center gap-1 shadow-sm">
              <FaStar className="w-3 h-3 text-yellow-300" /> Popular
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 mt-2">
                Pro Plan
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-700 font-medium">
                  <FaCaretRight className="w-5 h-5 text-blue-500 mr-2 shrink-0" />
                  <span>Unlimited Bandwidth & Traffic</span>
                </li>
                <li className="flex items-center text-gray-700 font-medium">
                  <FaCaretRight className="w-5 h-5 text-blue-500 mr-2 shrink-0" />
                  <span>50GB NVMe SSD Storage</span>
                </li>
                <li className="flex items-center text-gray-700 font-medium">
                  <FaCaretRight className="w-5 h-5 text-blue-500 mr-2 shrink-0" />
                  <span>24/7 Priority Support & SEO Tools</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 p-8 transform md:scale-105 border-2 border-emerald-500 flex flex-col justify-between overflow-hidden">
            <div className="absolute top-0 right-0 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider flex items-center gap-1 shadow-sm">
              <FaCrown className="w-3 h-3 text-amber-300" /> Ultimate
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 mt-2">
                Enterprise Plan
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center text-gray-700 font-medium">
                  <FaCaretRight className="w-5 h-5 text-emerald-500 mr-2 shrink-0" />
                  <span>Dedicated High-Speed Server</span>
                </li>
                <li className="flex items-center text-gray-700 font-medium">
                  <FaCaretRight className="w-5 h-5 text-emerald-500 mr-2 shrink-0" />
                  <span>Unlimited Storage & Cloud Backups</span>
                </li>
                <li className="flex items-center text-gray-700 font-medium">
                  <FaCaretRight className="w-5 h-5 text-emerald-500 mr-2 shrink-0" />
                  <span>24/7 VIP Phone Support & Security</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebPlans;
