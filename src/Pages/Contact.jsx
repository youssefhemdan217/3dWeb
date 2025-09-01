import { useState } from 'react';

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-[#025938] text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            تواصل معنا
          </h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            نحن هنا لمساعدتك. لا تتردد في التواصل معنا لأي استفسار أو مساعدة تحتاجها
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-[#025938] mb-6">
                معلومات التواصل
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* Email */}
              <div className="bg-white p-8 rounded-xl shadow-lg text-center">
                <div className="w-16 h-16 bg-[#025938] rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-[#025938] mb-3">البريد الإلكتروني</h3>
                <p className="text-gray-600 text-xl">services00@outlook.sa</p>
              </div>

              {/* Phone */}
              <div className="bg-white p-8 rounded-xl shadow-lg text-center">
                <div className="w-16 h-16 bg-[#025938] rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-[#025938] mb-3">رقم الهاتف</h3>
                <p className="text-gray-600 text-xl">0572135445</p>
              </div>
            </div>

            {/* Additional Info */}
            <div className="mt-12 bg-[#E8F5E9] p-8 rounded-xl text-center">
              <h3 className="text-2xl font-semibold text-[#025938] mb-4">معلومات إضافية</h3>
              <p className="text-gray-700 text-lg">
                يمكنكم التواصل معنا عبر البريد الإلكتروني أو الاتصال على الرقم المخصص. 
                نلتزم بالرد على جميع الاستفسارات في أقرب وقت ممكن.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact; 