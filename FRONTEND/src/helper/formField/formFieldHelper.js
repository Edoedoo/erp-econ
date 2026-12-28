export function getInitialFormValues(config) {
  const columns = [...(config.column1 ?? []), ...(config.column2 ?? [])];
  return columns.reduce((acc, field) => {
    if (field.defaultValue !== undefined) {
      acc[field.key] = field.defaultValue;
    } else if (field.typeInput === "checkbox") {
      acc[field.key] = false;
    } else if (field.typeInput === "file") {
      acc[field.key] = field.multiple ? [] : null;
    } else {
      acc[field.key] = "";
    }
    return acc;
  }, {});
}

export function extractFieldValue(typeInput, eventOrValue) {
  if (typeInput === "radio") return eventOrValue;

  const target = eventOrValue?.target;
  if (!target) return eventOrValue;

  switch (typeInput) {
    case "checkbox":
      return Boolean(target.checked);
    case "file":
      return target.multiple
        ? Array.from(target.files ?? [])
        : target.files?.[0] ?? null;
    case "number": {
      if (target.value === "") return "";
      const parsed = Number(target.value);
      return Number.isNaN(parsed) ? target.value : parsed;
    }
    default:
      return target.value;
  }
}

export function createFieldChangeHandler(setFormValues) {
  return (field, eventOrValue) => {
    const cleanValue = extractFieldValue(field.typeInput, eventOrValue);
    setFormValues((prev) => ({
      ...prev,
      [field.key]: cleanValue,
    }));
  };
}
