const TextAreaField = ({ 
  label, 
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
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={4}
        className={`w-full p-3 text-right border rounded-lg text-base ${
          error ? 'border-red-500' : 'border-gray-300'
        }`}
      />
      {error && <p className="text-red-500 text-sm font-medium mt-2 text-right">{error}</p>}
    </div>
  );
};

export default TextAreaField; 