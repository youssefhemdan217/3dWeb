import aboutUsImage from "@/assets/images/about_us.jpg";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-[#025938] text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">من نحن</h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            إدارة خدمات المساندة - شريككم الموثوق في التميز الإداري
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Text Content */}
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-[#025938] mb-6">
                  رؤيتنا ورسالتنا
                </h2>

                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p className="text-lg">
                    نحن إدارة خدمات المساندة، نعمل كحلقة وصل أساسية تدعم مختلف
                    الإدارات والجهات داخليًا، من خلال توفير مجموعة متكاملة من
                    الخدمات الإدارية والتشغيلية التي تضمن بيئة عمل منظّمة وآمنة
                    ومحفّزة للإنتاجية.
                  </p>

                  <p className="text-lg">
                    نسعى باستمرار إلى تطوير خدماتنا وتحسين جودة الدعم المقدَّم،
                    بما يحقق الكفاءة ويعزز من أداء المنظومة ككل.
                  </p>
                </div>

                {/* Values Section */}
                <div className="mt-8 space-y-4">
                  <h3 className="text-2xl font-semibold text-[#025938]">
                    قيمنا الأساسية
                  </h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-[#025938]">
                      <h4 className="font-semibold text-[#025938] mb-2">
                        الاحترافية
                      </h4>
                      <p className="text-gray-600 text-sm">
                        نلتزم بأعلى معايير الجودة والاحترافية في جميع خدماتنا
                      </p>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-[#025938]">
                      <h4 className="font-semibold text-[#025938] mb-2">
                        الكفاءة
                      </h4>
                      <p className="text-gray-600 text-sm">
                        نسعى لتحقيق أقصى كفاءة في العمليات والخدمات المقدمة
                      </p>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-[#025938]">
                      <h4 className="font-semibold text-[#025938] mb-2">
                        الابتكار
                      </h4>
                      <p className="text-gray-600 text-sm">
                        نطور خدماتنا باستمرار لمواكبة التحديات المستقبلية
                      </p>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-[#025938]">
                      <h4 className="font-semibold text-[#025938] mb-2">
                        التعاون
                      </h4>
                      <p className="text-gray-600 text-sm">
                        نعمل كفريق متكامل مع جميع الإدارات والجهات
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Image Section */}
              <div className="relative">
                <div className="bg-gradient-to-br from-[#1E882F] to-[#176623] p-1 rounded-2xl shadow-xl">
                  <div className="bg-white rounded-xl text-center">
                    <div className="w-full h-full bg-gray-200 rounded-lg flex items-center justify-center">
                      <img
                        src={aboutUsImage}
                        alt="إدارة خدمات المساندة"
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="bg-[#E8F5E9] py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-[#025938] mb-8">
              خدماتنا الرئيسية
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="w-12 h-12 bg-[#025938] rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-[#025938] mb-2">
                  خدمات الصيانة
                </h3>
                <p className="text-gray-600">
                  تقديم خدمات الصيانة والدعم الفني للمرافق والمعدات
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="w-12 h-12 bg-[#025938] rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-[#025938] mb-2">
                  إدارة المواعيد
                </h3>
                <p className="text-gray-600">
                  تنظيم وإدارة الزيارات والاجتماعات بكفاءة عالية
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <div className="w-12 h-12 bg-[#025938] rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-[#025938] mb-2">
                  الدعم الإداري
                </h3>
                <p className="text-gray-600">
                  تقديم الدعم الإداري والتشغيلي لجميع الإدارات
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
