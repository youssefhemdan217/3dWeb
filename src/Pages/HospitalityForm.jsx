import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import SelectField from '../components/forms/SelectField';
import InputField from '../components/forms/InputField';
import TextAreaField from '../components/forms/TextAreaField';
import {
  getDepartments,
  getLocations,
  createHospitalityRequest
} from '../api/issueRequestsService';

const validationSchema = Yup.object().shape({
  departmentId: Yup.string().required('القسم والإدارة مطلوب'),
  locationId: Yup.string().required('الموقع مطلوب'),
  description: Yup.string().required('تفاصيل الصيانة المطلوبة مطلوبة'),
  requestOwner: Yup.string(), // Made optional
  phoneNumber: Yup.string()
    .matches(/^05\d{8}$/, 'رقم الجوال يجب أن يبدأ ب 05 ويتكون من 10 أرقام'), // Made optional
});

const HospitalityForm = () => {
  const [formData, setFormData] = useState({
    departmentId: '',
    locationId: '',
    description: '',
    requestOwner: '',
    phoneNumber: '',
    department: { id: 0, name: '' },
    location: { id: 0, name: '' },
  });

  const [departmentOptions, setDepartmentOptions] = useState([]);
  const [locationOptions, setLocationOptions] = useState([]);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const [departments, locations] = await Promise.all([
          getDepartments(),
          getLocations(),
        ]);

        setDepartmentOptions(
          departments.map((d) => ({ value: d.id.toString(), label: d.name }))
        );
        setLocationOptions(
          locations.map((l) => ({ value: l.id.toString(), label: l.name }))
        );

        // Automatically set the default locationId to the first element in the list
        if (locations.length > 0) {
          setFormData((prev) => ({
            ...prev,
            locationId: locations[0].id.toString(),
            location: { id: locations[0].id, name: locations[0].name },
          }));
        }
      } catch (error) {
        console.error('Failed to fetch dropdown data:', error);
      }
    };

    fetchOptions();
  }, []);

  const handleChange = (name, value) => {
    setFormData((prev) => {
      const newData = { ...prev, [name]: value };

      if (name === 'departmentId') {
        const selectedDept = departmentOptions.find((d) => d.value === value);
        newData.department = {
          id: parseInt(value),
          name: selectedDept?.label || '',
        };
      }

      if (name === 'locationId') {
        const selectedLoc = locationOptions.find((l) => l.value === value);
        newData.location = {
          id: parseInt(value),
          name: selectedLoc?.label || '',
        };
      }

      return newData;
    });

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: '', message: '' });

    try {
      await validationSchema.validate(formData, { abortEarly: false });

      await createHospitalityRequest({
        departmentId: parseInt(formData.departmentId),
        locationId: parseInt(formData.locationId),
        description: formData.description,
        requestOwner: formData.requestOwner,
        phoneNumber: formData.phoneNumber,
      });

      setSubmitStatus({
        type: 'success',
        message: 'تم إرسال طلب الضيافة بنجاح',
      });

      setFormData({
        departmentId: '',
        locationId: '',
        description: '',
        requestOwner: '',
        phoneNumber: '',
        department: { id: 0, name: '' },
        location: { id: 0, name: '' },
      });
    } catch (err) {
      if (err instanceof Yup.ValidationError) {
        const newErrors = {};
        err.inner.forEach((error) => {
          if (error.path) {
            newErrors[error.path] = error.message;
          }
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
        <h2 className="text-2xl font-bold text-center mb-6 text-[#025938]">
          نموذج طلب الضيافة
        </h2>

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
            label="القسم والإدارة"
            name="departmentId"
            options={departmentOptions}
            value={formData.departmentId}
            onChange={(value) => handleChange('departmentId', value)}
            error={errors.departmentId}
          />

          {/* Removed the location dropdown */}

          <TextAreaField
            label="تفاصيل الضيافة المطلوبة"
            name="description"
            value={formData.description}
            onChange={(value) => handleChange('description', value)}
            error={errors.description}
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
            label="رقم الجوال"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={(value) => handleChange('phoneNumber', value)}
            error={errors.phoneNumber}
            placeholder="05XXXXXXXX"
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

export default HospitalityForm;
