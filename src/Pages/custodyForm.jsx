import { useEffect, useState } from 'react';
import * as Yup from 'yup';
import SelectField from '../components/forms/SelectField';
import InputField from '../components/forms/InputField';
import {
  getDepartments,
  getLocations,
  createCustodyRequest,
} from '../api/issueRequestsService';

// ⚙️ التحقق من صحة الحقول
const validationSchema = Yup.object().shape({
  departmentId: Yup.string().required('القسم والإدارة مطلوب'),
  locationId: Yup.string().required('الموقع مطلوب'),
  requestOwner: Yup.string().required('مقدم الطلب مطلوب'),
  phoneNumber: Yup.string()
    .matches(/^05\d{8}$/u, 'رقم الجوال يجب أن يبدأ ب 05 ويتكون من 10 أرقام')
    .required('رقم الجوال مطلوب'),
});

const CustodyForm = () => {
  /* -------------------------------------------------------------------------- */
  /*                                   State                                    */
  /* -------------------------------------------------------------------------- */
  const [formData, setFormData] = useState({
    departmentId: '',
    locationId: '',
    requestOwner: '',
    phoneNumber: '',
    department: { id: 0, name: '' },
    location: { id: 0, name: '' },
    childName: '',
    childAge: '',
    isAgeByMonth: false,
    date: '', // Dummy field for date
    time: '', // Dummy field for time
  });

  const [departmentOptions, setDepartmentOptions] = useState([]);
  const [locationOptions, setLocationOptions] = useState([]);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });

  /* -------------------------------------------------------------------------- */
  /*                                 Fetch data                                 */
  /* -------------------------------------------------------------------------- */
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

  /* -------------------------------------------------------------------------- */
  /*                                 Handlers                                   */
  /* -------------------------------------------------------------------------- */
  const handleChange = (name, value) => {
    setFormData((prev) => {
      const newData = { ...prev, [name]: value };

      if (name === 'departmentId') {
        const selectedDept = departmentOptions.find((d) => d.value === value);
        newData.department = {
          id: parseInt(value, 10),
          name: selectedDept ? selectedDept.label : '',
        };
      }

      if (name === 'locationId') {
        const selectedLoc = locationOptions.find((l) => l.value === value);
        newData.location = {
          id: parseInt(value, 10),
          name: selectedLoc ? selectedLoc.label : '',
        };
      }

      return newData;
    });

    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: '', message: '' });

    try {
      await validationSchema.validate(formData, { abortEarly: false });

      await createCustodyRequest({
        departmentId: parseInt(formData.departmentId, 10),
        locationId: parseInt(formData.locationId, 10),
        description: null, // ✅ description محذوف ويُرسل null
        requestOwner: formData.requestOwner,
        phoneNumber: formData.phoneNumber,
        childName: formData.childName || null,
        childAge:
          formData.childAge !== '' && formData.childAge !== null
            ? parseInt(formData.childAge, 10)
            : null,
        isAgeByMonth: !!formData.isAgeByMonth,
      });

      setSubmitStatus({ type: 'success', message: 'تم إرسال طلب الحضانة بنجاح' });

      setFormData({
        departmentId: '',
        locationId: '',
        requestOwner: '',
        phoneNumber: '',
        department: { id: 0, name: '' },
        location: { id: 0, name: '' },
        childName: '',
        childAge: '',
        isAgeByMonth: false,
        date: '', // Reset dummy date field
        time: '', // Reset dummy time field
      });
    } catch (err) {
      if (err instanceof Yup.ValidationError) {
        const newErrors = {};
        err.inner.forEach((error) => {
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

  /* -------------------------------------------------------------------------- */
  /*                                    UI                                      */
  /* -------------------------------------------------------------------------- */
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-center mb-6 text-[#025938]">
          نموذج طلب الحضانة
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
          {/* القسم والإدارة */}
          <SelectField
            label="القسم والإدارة"
            name="departmentId"
            options={departmentOptions}
            value={formData.departmentId}
            onChange={(value) => handleChange('departmentId', value)}
            error={errors.departmentId}
          />

          {/* Removed the location dropdown */}

          {/* مقدم الطلب */}
          <InputField
            label="مقدم/مقدمة الطلب"
            name="requestOwner"
            value={formData.requestOwner}
            onChange={(value) => handleChange('requestOwner', value)}
            error={errors.requestOwner}
            placeholder="أدخل الاسم"
          />

          {/* رقم الجوال */}
          <InputField
            label="رقم الجوال"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={(value) => handleChange('phoneNumber', value)}
            error={errors.phoneNumber}
            placeholder="05XXXXXXXX"
          />

          {/* اسم الطفل */}
          <InputField
            label="اسم الطفل"
            name="childName"
            value={formData.childName}
            onChange={(value) => handleChange('childName', value)}
            error={errors.childName}
            placeholder="أدخل اسم الطفل"
          />

          {/* عمر الطفل */}
          <InputField
            label="عمر الطفل"
            name="childAge"
            type="number"
            value={formData.childAge}
            onChange={(value) => handleChange('childAge', value)}
            error={errors.childAge}
            placeholder="أدخل عمر الطفل"
          />

          {/* العمر بالأشهر */}
          <div className="flex items-center mt-2">
            <input
              type="checkbox"
              id="isAgeByMonth"
              checked={formData.isAgeByMonth}
              onChange={(e) => handleChange('isAgeByMonth', e.target.checked)}
              className="mr-2"
            />
            <label htmlFor="isAgeByMonth" className="text-sm">
              العمر بالأشهر
            </label>
          </div>

          {/* Dummy Date Field */}
          <InputField
            label="التاريخ"
            name="date"
            type="date"
            value={formData.date}
            onChange={(value) => handleChange('date', value)}
            placeholder="اختر التاريخ"
          />

          {/* Dummy Time Field */}
          <InputField
            label="الوقت"
            name="time"
            type="time"
            value={formData.time}
            onChange={(value) => handleChange('time', value)}
            placeholder="اختر الوقت"
          />

          {/* زر الإرسال */}
          <div className="mt-6">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full flex items-center justify-center bg-[#025938] text-white py-2 px-4 rounded-lg transition-colors ${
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

export default CustodyForm;
