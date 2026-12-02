import '../../assets/FieldGroupContainer.css';import '../../assets/FieldDecorator.css';/* empty css                               */
import { jsx as e, jsxs as t } from "react/jsx-runtime";
//#region src/palmyra/form/FieldDecorator.tsx
var n = "py-form-field-container", r = (e) => n + "-" + e + "colspan", i = (i) => {
	if (i.label) {
		var a = i.customContainerClass ? n + " " + i.customContainerClass : n;
		i.colspan && (a += " " + r(i.colspan));
		let o = i.customLabelClass ? "py-form-field-label " + i.customLabelClass : "py-form-field-label", s = i.customFieldClass ? "py-form-field-data " + i.customFieldClass : "py-form-field-data";
		return /* @__PURE__ */ t("div", {
			className: a,
			children: [/* @__PURE__ */ e("div", {
				className: o,
				children: i.label
			}), /* @__PURE__ */ e("div", {
				className: s,
				children: i.children
			})]
		});
	}
	var o = n;
	return o += " " + (i.customFieldClass ? "py-form-field-data " + i.customFieldClass : "py-form-field-data"), i.colspan && (o += " " + r(i.colspan)), /* @__PURE__ */ e("div", {
		className: o,
		children: i.children
	});
};
//#endregion
export { i as FieldDecorator };
