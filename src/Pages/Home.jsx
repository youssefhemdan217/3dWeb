import landingImage from '@/assets/images/landing home.jpg';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <>
      {/* Landing Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-16">
          {/* Content Column */}
          <div className="flex-[2] max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#025938] mb-6 leading-tight">
              مرحبًا بكم في إدارة خدمات المساندة
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              يسرّنا خدمتكم وتلبية احتياجاتكم بكل احترافية واهتمام.
              نعمل على تقديم الدعم الإداري والفني التشغيلي لضمان سير الأعمال بسلاسة وكفاءة، 
              ونسعد بتواصلكم معنا في أي وقت.
            </p>
            {/* <button
              onClick={() => navigate('/today-visits')}
              className="mt-8 bg-[#025938] text-white px-8 py-3 rounded-lg hover:bg-[#176623] transition-colors"
            >
              زيارات اليوم
            </button> */}

          </div>

          {/* Image Column */}
          <div className="flex-1 w-full mx-auto max-w-lg rounded-xl shadow-sm shadow-gray-500">
            <img 
              src={landingImage} 
              alt="منظر المكتب الحديث" 
              className="w-full h-auto object-cover rounded-xl"
            />
          </div>
        </div>
      </section>

      {/* Forms Section */}
      <section className="bg-[#E8F5E9] py-16">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl md:text-4xl font-bold text-center text-[#025938] mb-12">
      خدماتنا
    </h2>

    {/* شبكة مكوَّنة من 4 أعمدة في الشاشات المتوسطة وفوق، وعمود واحد في الشاشات الصغيرة */}
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
      {[
        { label: 'طلب صيانة', path: '/maintenance' },
        { label: 'طلب ضيافة', path: '/hospitality' },
        { label: 'طلب حضانة', path: '/custody' },
        { label: 'مواعيد الزيارات والاجتماعات', path: '/meeting' },
      ].map(({ label, path }) => (
        <button
          key={path}
          onClick={() => navigate(path)}
          className="
           
            h-16
            flex items-center justify-center
            bg-[#025938] text-white text-lg font-semibold
            rounded-lg shadow-lg transition-colors
            hover:bg-[#176623] hover:shadow-xl
            whitespace-normal leading-tight
          "
        >
          {label}
        </button>
      ))}
    </div>
  </div>
</section>

    </>
  );
};

export default Home;
