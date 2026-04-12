const Radio = ({
  label = "choose one option",
  options = [
    { label: "yes", value: true },
    { label: "no", value: false },
  ],
  name = "",
  value = true,
  onChange,
  required = false,
}) => {
  return (
    <div className="input-radio">
      {label && <label>{label}</label>}
      <div>
        {options.map((option) => (
          <div key={option.label}>
            <input
              type="radio"
              id={option.label}
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={(e) => onChange(e)}
              required={required}
            />
            <label htmlFor={option.label}>{option.label}</label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Radio;
