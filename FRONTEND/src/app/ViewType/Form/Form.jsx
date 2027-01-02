import "./Form.css";
import btnFavorite from "../../../Assets/SVG/btnFavorite.svg";
import btnFavoriteYellow from "../../../Assets/SVG/btnFavoriteYellow.svg";
import { useState, useEffect } from "react";
import { params } from "../../../helper/paramsQuery";
import {
  engineFieldsFormHarbor,
  engineLayoutFormHarbor,
} from "../../../harbor/engine";

import {
  getInitialFormValues,
  createFieldChangeHandler,
} from "../../../helper/formField/formFieldHelper";
import { FieldRenderer } from "../../../helper/formField/fieldRenderer";

function Form({ vt, component }) {
  const [favorite, setFavorite] = useState(false);
  const [, setRender] = useState(0);
  const layoutForm = engineLayoutFormHarbor?.()?.getState?.().layout;
  const fieldsForm = engineFieldsFormHarbor?.()?.getState?.().fields;

  const valueDetail = component.data.find((i) => i.id === params.id());
  const [formValues, setFormValues] = useState(() =>
    valueDetail === undefined ? getInitialFormValues(fieldsForm) : valueDetail
  );
  // console.log(valueDetail);
  const handleFieldChange = createFieldChangeHandler(setFormValues);
  const handleMode = fieldsForm.modeForm();
  useEffect(() => {
    const unsubscribeLayout = engineLayoutFormHarbor().subscribe(() => {
      setRender((prev) => prev + 1);
    });
    const unsubscribeFields = engineFieldsFormHarbor().subscribe(() => {
      setRender((prev) => prev + 1);
    });
    return () => {
      unsubscribeLayout();
      unsubscribeFields();
    };
  }, []);
  useEffect(() => {
    if (fieldsForm && Object.keys(fieldsForm).length > 0) {
      valueDetail === undefined
        ? setFormValues(getInitialFormValues(fieldsForm))
        : setFormValues(valueDetail);
    }
  }, [fieldsForm]);

  const reference = component.data.find(
    (ref) => ref.category === formValues.category && ref.type === "reference"
  );

  const renderField = (field) => {
    if (!field || typeof FieldRenderer !== "function") {
      return <span className="field-loading">Loading field...</span>;
    }

    return (
      <FieldRenderer
        field={field}
        value={formValues?.[field.key] ?? ""}
        allValue={formValues}
        onChange={handleFieldChange}
        mode={handleMode}
        reference={Boolean(reference)}
      />
    );
  };

  return (
    <div className="form">
      {layoutForm.layoutStatusBar && (
        <div className="form-header">
          {layoutForm.vtForm && <h4>{fieldsForm.modeForm()}</h4>}
          {layoutForm.statusBarForm && (
            <div className="form-header-right">
              {fieldsForm.statusBarForm.map((s) => {
                return (
                  <div key={s.key}>
                    <span className="status"></span>
                    <span className="status">{s.label}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
      {layoutForm.layoutFormTitle && (
        <div className="form-title">
          {layoutForm.title && (
            <div className="title">
              <div
                onClick={() => setFavorite(favorite === true ? false : true)}
              >
                {favorite === true ? (
                  <img src={btnFavoriteYellow} alt="" />
                ) : (
                  <img className="default" src={btnFavorite} alt="" />
                )}
              </div>
              <h2>WH/Stock/00200</h2>
            </div>
          )}
          {layoutForm.image && (
            <div className="img">
              <span>img</span>
            </div>
          )}
        </div>
      )}
      {layoutForm.layoutFormGroup && (
        <div className="form-group">
          {layoutForm.column1 && (
            <div className="column-1">
              {fieldsForm.column1.map((col1) => (
                <div key={col1.key} className="field-column">
                  <h5>{col1.label}</h5>
                  <div className="input">{renderField(col1)}</div>
                </div>
              ))}
            </div>
          )}

          {layoutForm.column2 && (
            <div className="column-2">
              {fieldsForm.column2.map((col2) => (
                <div key={col2.key} className="field-column">
                  <h5>{col2.label}</h5>
                  <div className="input">{renderField(col2)}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      <span className="description">
        <span> * </span>
        {fieldsForm.description({
          uom: formValues.uom,
          type: formValues.type,
          ratio: formValues.ratio,
          reference: reference?.uom === undefined ? "" : reference?.uom,
        })}
      </span>

      {layoutForm.layoutFormSheet && (
        <div className="form-pages">
          <div className="pages-header">
            <div className="title-sheet">information</div>
            <div className="title-sheet activee">purchase</div>
            <div className="last"></div>
          </div>
          <div className="sheets">
            <span>cth...</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default Form;
