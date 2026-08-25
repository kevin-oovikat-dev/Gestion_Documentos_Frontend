function Form({ fields, values, onChange, onSubmit, submitLabel }) {
  return (
    <form onSubmit={onSubmit} className="auth-form">
      {fields.map((field) => (
        <label key={field.name}>
          {field.label}
          <input
            type={field.type}
            name={field.name}
            value={values[field.name]}
            onChange={onChange}
            placeholder={field.placeholder}
            required
          />
        </label>
      ))}
      <button type="submit">{submitLabel}</button>
    </form>
  )
}

export default Form