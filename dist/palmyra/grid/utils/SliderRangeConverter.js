import { getValueByKey as e } from "@palmyralabs/ts-utils";
//#region src/palmyra/grid/utils/SliderRangeConverter.ts
var t = class {
	min = 0;
	max = 100;
	constructor(e) {
		this.min = e.min || this.min, this.max = e.max || this.max;
	}
	getFieldData = (t, n) => e(n.attribute, t);
	getRawdata = (t, n) => e(n.attribute, t);
	format(e) {
		if (e) return e[0] + "..." + e[1];
	}
	parse(e) {
		var t, n;
		if (e && typeof e == "string") {
			let r = e.split("...");
			t = this._parseNumber(r[0]), n = this._parseNumber(r[1]);
		}
		return [t, n];
	}
	_parseNumber(e) {
		if (e) return Number.parseInt(e);
	}
	convert(e) {
		return e;
	}
	getDefaultValue = (e) => e || this.min + "..." + this.max;
};
//#endregion
export { t as SliderRangeConverter };
