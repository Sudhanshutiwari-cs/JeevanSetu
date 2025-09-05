export default function ESanjeevaniPage() {
  return (
    <div className="min-h-screen  bg-gray-200 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-blue-900 mb-2">JeevanSetu</h1>
          <p className="text-lg text-gray-600">India's National Telemedicine Platform</p>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          {/* Left Column - Top */}
          <div className="space-y-6">
            <FeatureCard
              icon="💻"
              title="Cloud-based telemedicine system"
              description="JeevanSetu is accessible via an Internet connection from anywhere (in India) and any computing device."
              bgColor="bg-teal-100"
              iconBg="bg-teal-500"
            />

            <FeatureCard
              icon="🏥"
              title="ABDM Compliant"
              description="JeevanSetu allows users to create their Ayushman Bharat Health Account (ABHA) and use it to link and manage their existing health records."
              bgColor="bg-green-100"
              iconBg="bg-green-500"
            />
          </div>

          {/* Center Column - Doctor Illustration */}
          <div className="flex flex-col items-center justify-center py-8">
            <div className="relative">
              {/* Doctor Illustration */}
              <div className="w-64 h-64 bg-orange-400 rounded-full flex items-center justify-center mb-4 relative overflow-hidden">
                <div className="text-8xl">👩‍⚕️</div>
                {/* People silhouettes around */}
                <div className="absolute bottom-0 left-0 right-0 flex justify-center space-x-2">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} className="w-6 h-12 bg-blue-600 rounded-t-full opacity-80" />
                  ))}
                </div>
              </div>

              {/* Hindi Text */}
              <div className="text-center">
                <h2 className="text-2xl md:text-3xl font-bold text-blue-800 mb-2">स्वस्थ भारत</h2>
                <p className="text-sm text-gray-600">Healthy India</p>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <FeatureCard
              icon="👥"
              title="Assisted Telemedicine"
              description="Community Health Officers at Ayushman Bharat Health & Wellness Centres (spokes) in rural areas across the country facilitate assisted consultations with doctors and specialists in hubs."
              bgColor="bg-blue-100"
              iconBg="bg-blue-500"
            />

            <FeatureCard
              icon="🏷️"
              title="SNOMED CT Compliant"
              description="eSanjeevani complies with Systematized Nomenclature of Medicine - Clinical Terms - a global standard to promote semantic interoperability (certain content exchange and vocabulary)."
              bgColor="bg-cyan-100"
              iconBg="bg-cyan-500"
            />
          </div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <FeatureCard
            icon="📋"
            title="EHR Guidelines"
            description="JeevanSetu complies with Electronic Health Record Guidelines (2016) of the Ministry of Health and Family Welfare, Govt. of India."
            bgColor="bg-indigo-100"
            iconBg="bg-indigo-500"
            horizontal
          />

          <FeatureCard
            icon="📄"
            title="Telemedicine Practice Guidelines"
            description="JeevanSetu complies with Govt. of India's Telemedicine Practice Guidelines (2020) for Registered Medical Practitioners."
            bgColor="bg-purple-100"
            iconBg="bg-purple-500"
            horizontal
          />
        </div>

        {/* Footer */}
        <div className="text-center mt-12 py-8 border-t border-gray-200">
          <p className="text-gray-600">Empowering healthcare delivery across India through digital innovation</p>
        </div>
      </div>
    </div>
  )
}

function FeatureCard({ icon, title, description, bgColor, iconBg, horizontal = false }) {
  return (
    <div className={`${bgColor} border-0 shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-lg`}>
      <div className={`p-6 ${horizontal ? "flex items-start space-x-4" : ""}`}>
        <div
          className={`${iconBg} w-12 h-12 rounded-lg flex items-center justify-center text-white text-xl ${horizontal ? "flex-shrink-0" : "mb-4"}`}
        >
          {icon}
        </div>
        <div className={horizontal ? "flex-1" : ""}>
          <h3 className="font-bold text-gray-900 mb-2 text-lg">{title}</h3>
          <p className="text-gray-700 text-sm leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  )
}
