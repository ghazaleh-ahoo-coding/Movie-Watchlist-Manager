export default function SelectInput({ label, value, onChange, options }) {
  return (
    <div className="field">
      <label className="label">{label}</label>
      <select
        className="input"
        multiple
        value={value} 
        onChange={(e) => {
        
          const selectedOptions = Array.from(
            e.target.selectedOptions,
            (option) => option.value
          );
          onChange(selectedOptions);
        }}
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
