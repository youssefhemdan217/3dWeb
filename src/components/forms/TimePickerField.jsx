import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";

const TimePickerField = ({ 
  label, 
  selected, 
  onChange, 
  error, 
  name,
  placeholderText
}) => {
  return (
    <div className="mb-6 flex-1">
      <label className="block text-gray-700 text-base font-semibold mb-3 text-right" htmlFor={name}>
        {label}:
      </label>
      <DatePicker
        selected={selected}
        onChange={onChange}
        showTimeSelect
        showTimeSelectOnly
        timeIntervals={15}
        timeCaption="الوقت"
        dateFormat="h:mm aa"
        timeFormat="h:mm aa"
        id={name}
        name={name}
        placeholderText={placeholderText}
        className={`w-full px-3 py-2 text-right border rounded-lg text-base ${
          error ? 'border-red-500' : 'border-gray-300'
        } focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
      />
      {error && <p className="text-red-500 text-sm font-medium mt-2 text-right">{error}</p>}
    </div>
  );
};

export default TimePickerField; 