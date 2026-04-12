const Input = ({
  type = "text",
  placeholder = "Enter something",
  label,
  value,
  name,
  onChange,
  disabled = false,
  required = false,
  ...props
}) => {
  return (
    <div className="input-box">
      {label && <label htmlFor={label}>{label}</label>}
      <input
        id={name}
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
        {...props}
      />
    </div>
  );
};

export default Input;
