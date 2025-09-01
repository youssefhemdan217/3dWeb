import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import SelectField from '../components/forms/SelectField';
import InputField from '../components/forms/InputField';
import DatePickerField from '../components/forms/DatePickerField';
import TimePickerField from '../components/forms/TimePickerField';
import {
  getDepartments,
  getOffices,
  createMeetingRequest
} from '../api/issueRequestsService';

const validationSchema = Yup.object().shape({
  departmentId: Yup.string().required('اسم الإدارة مطلوب'),
  requestOwner: Yup.string().required('مقدم الطلب مطلوب'),
  requestVisitor: Yup.string().required('اسم الزائر مطلوب'),
  phoneNumber: Yup.string()
    .matches(/^05\d{8}$/, 'رقم الجوال يجب أن يبدأ ب 05 ويتكون من 10 أرقام')
    .required('رقم الجوال مطلوب'),
  visitDate: Yup.date().required('تاريخ الزيارة مطلوب'),
  visitTime: Yup.date().required('وقت الزيارة مطلوب'),
  officeId: Yup.string().required('المكتب مطلوب'),
});

const MeetingForm = () => {
  const [formData, setFormData] = useState({
    departmentId: '',
    requestOwner: '',
    requestVisitor: '',
    phoneNumber: '',
    visitDate: null,
    visitTime: null,
    officeId: '',
  });

  const [errors, setErrors] = useState({});
  const [departments, setDepartments] = useState([]);
  const [offices, setOffices] = useState([]);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const [deptData, officeData] = await Promise.all([
          getDepartments(),
          getOffices()
        ]);
        setDepartments(deptData.map(d => ({ value: d.id.toString(), label: d.name })));
        setOffices(officeData.map(o => ({ value: o.id.toString(), label: o.name })));
      } catch (error) {
        console.error('Error loading dropdown data', error);
      }
    };

    fetchOptions();
  }, []);

  const handleChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus({ type: '', message: '' });
    setIsSubmitting(true);

    try {
      await validationSchema.validate(formData, { abortEarly: false });

      const visitDateTime = new Date(formData.visitDate);
      if (formData.visitTime) {
        visitDateTime.setHours(formData.visitTime.getHours());
        visitDateTime.setMinutes(formData.visitTime.getMinutes());
      }

      await createMeetingRequest({
        departmentId: parseInt(formData.departmentId),
        requestOwner: formData.requestOwner,
        requestVisitor: formData.requestVisitor,
        phoneNumber: formData.phoneNumber,
        visitDate: visitDateTime.toISOString(),
        visitTime: formData.visitTime
          ? formData.visitTime.toLocaleTimeString('en-GB', {
              hour: '2-digit',
              minute: '2-digit',
              hour12: false,
            })
          : null,
        officeId: parseInt(formData.officeId),
      });

      setSubmitStatus({
        type: 'success',
        message: 'تم إرسال طلب الزيارة بنجاح',
      });

      setFormData({
        departmentId: '',
        requestOwner: '',
        requestVisitor: '',
        phoneNumber: '',
        visitDate: null,
        visitTime: null,
        officeId: '',
      });
      window.location.href = '/viewer.html';
    } catch (err) {
      if (err instanceof Yup.ValidationError) {
        const newErrors = {};
        err.inner.forEach(error => {
          if (error.path) newErrors[error.path] = error.message;
        });
        setErrors(newErrors);
      } else {
        setSubmitStatus({
          type: 'error',
          message: 'حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى.',
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-center mb-6 text-[#025938]">نموذج الاجتماعات والزيارات</h2>

        {submitStatus.message && (
          <div
            className={`mb-4 p-3 rounded ${
              submitStatus.type === 'success'
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'
            }`}
          >
            {submitStatus.message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <SelectField
            label="اسم الإدارة"
            name="departmentId"
            options={departments}
            value={formData.departmentId}
            onChange={(value) => handleChange('departmentId', value)}
            error={errors.departmentId}
          />

          <InputField
            label="مقدم/مقدمة الطلب"
            name="requestOwner"
            value={formData.requestOwner}
            onChange={(value) => handleChange('requestOwner', value)}
            error={errors.requestOwner}
            placeholder="أدخل الاسم"
          />

          <InputField
            label="اسم الزائر"
            name="requestVisitor"
            value={formData.requestVisitor}
            onChange={(value) => handleChange('requestVisitor', value)}
            error={errors.requestVisitor}
            placeholder="أدخل اسم الزائر"
          />

          <InputField
            label="رقم الجوال"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={(value) => handleChange('phoneNumber', value)}
            error={errors.phoneNumber}
            placeholder="05XXXXXXXX"
          />

          <div className="flex gap-4">
            <DatePickerField
              label="تاريخ الزيارة"
              name="visitDate"
              selected={formData.visitDate}
              onChange={(date) => handleChange('visitDate', date)}
              error={errors.visitDate}
              placeholderText="اختر التاريخ"
            />

            <TimePickerField
              label="وقت الزيارة"
              name="visitTime"
              selected={formData.visitTime}
              onChange={(time) => handleChange('visitTime', time)}
              error={errors.visitTime}
              placeholderText="اختر الوقت"
            />
          </div>

          <SelectField
            label="المكتب"
            name="officeId"
            options={offices}
            value={formData.officeId}
            onChange={(value) => handleChange('officeId', value)}
            error={errors.officeId}
          />

          <div className="mt-6">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full bg-[#025938] text-white py-2 px-4 rounded-lg transition-colors ${
                isSubmitting ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#176623]'
              }`}
            >
              {isSubmitting ? 'جاري الإرسال...' : 'إرسال الطلب'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MeetingForm;
