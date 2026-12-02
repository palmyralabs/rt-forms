import { getValueByKey as e } from "@palmyralabs/ts-utils";
var t = new class {
	getFieldData = (t, n) => e(n.attribute, t);
	getRawdata = (t, n) => e(n.attribute, t);
	format = (e) => e;
	parse = (e) => e;
	convert = (e) => e;
	getDefaultValue = (e) => e || "";
}();
//#endregion
export { t as noopConverter };
