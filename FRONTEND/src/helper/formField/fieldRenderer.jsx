import "../../app/ViewType/Form/Form.css";

const FIELD_VIEWS = {
  text: (field, value, onChange, disabled, allValue, mode) => (
    <input
      id={field.key}
      type="text"
      name={field.key}
      value={value ?? ""}
      placeholder={field.placeholder ?? ""}
      disabled={disabled}
      onChange={(e) => onChange(field, e)}
    />
  ),
  number: (field, value, onChange, disabled, allValue, mode) => (
    <input
      id={field.key}
      type="number"
      name={field.key}
      value={
        (allValue.type === "reference" && field.key === "ratio") ||
        (allValue.type === "equal" && field.key === "ratio")
          ? 1
          : value ?? ""
      }
      placeholder={field.placeholder ?? ""}
      min={field.min}
      max={field.max}
      step={field.step}
      disabled={
        ((allValue.type === "reference" && field.key === "ratio") ||
          (allValue.type === "equal" && field.key === "ratio")) ??
        true
      }
      onChange={(e) => onChange(field, e)}
    />
  ),
  textarea: (field, value, onChange, disabled, allValue, mode) => (
    <textarea
      id={field.key}
      name={field.key}
      rows={field.rows ?? 3}
      value={value ?? ""}
      placeholder={field.placeholder ?? ""}
      disabled={disabled}
      onChange={(e) => onChange(field, e)}
    />
  ),
  select: (field, value, onChange, disabled, allValue, mode) => (
    <select
      id={field.key}
      name={field.key}
      value={value ?? ""}
      disabled={disabled}
      onChange={(e) => onChange(field, e)}
    >
      {mode === "edit" && (
        <>
          <option value={value}>{field.placeholder ?? value}</option>
          {(field.options ?? [])
            .filter((f) => f.value !== value)
            .map((opt) => (
              <option key={String(opt.value)} value={opt.value}>
                {opt.label}
              </option>
            ))}
        </>
      )}
      {mode === "create" && (
        <>
          <option value="">{field.placeholder ?? "select ..."}</option>
          {(field.options ?? []).map((opt) => (
            <option key={String(opt.value)} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </>
      )}
    </select>
  ),
  checkbox: (field, value, onChange, disabled, allValue, mode) => (
    <input
      id={field.key}
      type="checkbox"
      name={field.key}
      checked={Boolean(value)}
      disabled={disabled}
      onChange={(e) => onChange(field, e)}
    />
  ),
  radio: (field, value, onChange, disabled, allValue, mode, reference) => {
    return (
      <div className="radio-group">
        {(field.options ?? []).map((opt, idx) => {
          const optionId = `${field.key}-${idx}`;
          const isDisabled =
            opt.value === "reference"
              ? { ...opt, disabled: reference === true ? true : false }
              : opt;
          return (
            <span key={String(opt.value)}>
              <input
                id={optionId}
                type="radio"
                name={field.key}
                checked={value === opt.value}
                disabled={
                  ((allValue.category === "" && field.key === "type") ??
                    true) ||
                  isDisabled.disabled
                }
                onChange={() => onChange(field, opt.value)}
              />
              <label htmlFor={optionId}>{opt.label}</label>
            </span>
          );
        })}
      </div>
    );
  },
  date: (field, value, onChange, disabled, allValue, mode) => (
    <input
      id={field.key}
      type="date"
      name={field.key}
      value={value ?? ""}
      disabled={disabled}
      onChange={(e) => onChange(field, e)}
    />
  ),
  file: (field, value, onChange, disabled, allValue, mode) => (
    <input
      id={field.key}
      type="file"
      name={field.key}
      accept={field.accept}
      multiple={Boolean(field.multiple)}
      disabled={disabled}
      onChange={(e) => onChange(field, e)}
    />
  ),
};

export function FieldRenderer({
  field,
  value,
  onChange,
  isReadOnly,
  allValue,
  mode,
  reference,
}) {
  const view = FIELD_VIEWS[field.typeInput] ?? FIELD_VIEWS.text;
  const disabled = isReadOnly || Boolean(field.disabled);
  return (
    <>
      {view(field, value, onChange, disabled, allValue, mode, reference)}
      {field.typeInput !== "radio" && <label htmlFor={field.key}></label>}
    </>
  );
}
