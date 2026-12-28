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
        (allValue.typeUom === "reference" && field.key === "ratioUom") ||
        (allValue.typeUom === "equal" && field.key === "ratioUom")
          ? 1
          : value ?? ""
      }
      placeholder={field.placeholder ?? ""}
      min={field.min}
      max={field.max}
      step={field.step}
      disabled={
        ((allValue.typeUom === "reference" && field.key === "ratioUom") ||
          (allValue.typeUom === "equal" && field.key === "ratioUom")) ??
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
      <option value="">{field.placeholder ?? "select ..."}</option>
      {mode === "create" && (
        <>
          {(field.options ?? []).map((opt) => (
            <option key={String(opt.value)} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </>
      )}
      {mode === "edit" && (
        <>
          <option value={"tester1"}>Tester1</option>
          <option value={"tester2"}>Tester2</option>
          <option value={"tester3"}>Tester3</option>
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
  radio: (field, value, onChange, disabled, allValue, mode) => (
    <div className="radio-group">
      {(field.options ?? []).map((opt, idx) => {
        const optionId = `${field.key}-${idx}`;
        return (
          <span key={String(opt.value)}>
            <input
              id={optionId}
              type="radio"
              name={field.key}
              checked={value === opt.value}
              disabled={
                (allValue.categoryUom === "" && field.key === "typeUom") ?? true
              }
              onChange={() => onChange(field, opt.value)}
            />
            <label htmlFor={optionId}>{opt.label}</label>
          </span>
        );
      })}
    </div>
  ),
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
}) {
  const view = FIELD_VIEWS[field.typeInput] ?? FIELD_VIEWS.text;
  const disabled = isReadOnly || Boolean(field.disabled);

  return (
    <>
      {view(field, value, onChange, disabled, allValue, mode)}
      {field.typeInput !== "radio" && <label htmlFor={field.key}></label>}
    </>
  );
}
