const SelectField = ({ label, options, value, onChange, error, name }) => {
  return (
    <div className="mb-6">
      <label className="block text-gray-700 text-base font-semibold mb-3 text-right" htmlFor={name}>
        {label}:
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full px-3 py-2 text-right border rounded-lg text-base ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
      >
        <option value="">اختر</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="text-red-500 text-sm font-medium mt-2 text-right">{error}</p>}
    </div>
  );
};

export default SelectField; 