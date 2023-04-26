const Input = ({
  name,
  label,
  type,
  register,
  errors,
  defaultValue,
  placeholder,
  pattern,
  required,
  value,
  disabled
}) => {
  return (
    <div className="flex flex-col">
      {label && (
        <label htmlFor={name} className="block text-sm leading-relaxed text-[#666666]">
          {label}
        </label>
      )}
      <input
        {...register(name, {
          required: required && {
            value: required.value
          },
          pattern: pattern && {
            value: pattern.regex,
            message: pattern.message
          }
        })}
        id={name}
        type={type}
        defaultValue={defaultValue}
        value={value}
        disabled={disabled}
        placeholder={placeholder}
        className={`rounded border-[#BBBBBB] w-full placeholder:text-[#BBBBBB] ${
          errors[name] ? "border-[#C7251A] focus:ring-[#C7251A] focus:border-[#C7251A]" : ""
        }`}
      />
    </div>
  );
};

export default Input;
