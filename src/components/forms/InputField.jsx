const InputField = ({ 
  label, 
  type = "text", 
  value, 
  onChange, 
  error, 
  name,
  placeholder 
}) => {
  return (
    <div className="mb-6">
      <label className="block text-gray-700 text-base font-semibold mb-3 text-right" htmlFor={name}>
        {label}:
      </label>
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full px-3 py-2 text-right border rounded-lg text-base ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
      />
      {error && <p className="text-red-500 text-sm font-medium mt-2 text-right">{error}</p>}
    </div>
  );
};

export default InputField; 