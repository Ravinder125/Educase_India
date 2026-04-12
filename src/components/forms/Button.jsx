const variants = {
  submit: "submit-btn",
  normal: "normal-btn",
};

const Button = ({ variant = "normal-btn", children, isDisable = false }) => {
  if (!children) return null;
  return (
    <button disabled={isDisable} className={`${variants[variant]}`}>
      {children}
    </button>
  );
};

export default Button;
