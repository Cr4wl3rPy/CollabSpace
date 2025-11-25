export default function Input({
  label,
  className = "",
  ...props
}) {
  return (
    <label>
      {label && <span className="label">{label}</span>}
      <input className={`input ${className}`} {...props} />
    </label>
  );
}
