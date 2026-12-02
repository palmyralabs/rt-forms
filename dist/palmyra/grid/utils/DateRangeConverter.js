import { getValueByKey as e } from "@palmyralabs/ts-utils";
import t from "dayjs";
//#region src/palmyra/grid/utils/DateRangeConverter.ts
function n(e) {
	return e ? t(e).isValid() : !1;
}
var r = class {
	serverPattern;
	constructor(e, t) {
		this.serverPattern = e.serverPattern || e.displayPattern || t;
	}
	getFieldData = (t, n) => e(n.attribute, t);
	getRawdata = (t, n) => e(n.attribute, t);
	format(e) {
		if (e) return n(e.from) ? n(e.to) ? this._formatDate(e.from) + "..." + this._formatDate(e.to) : ">" + this._formatDate(e.from) : n(e.to) ? "<" + this._formatDate(e.to) : void 0;
	}
	_formatDate(e) {
		return t(e).format(this.serverPattern);
	}
	parse(e) {
		var t, n;
		if (e && typeof e == "string") {
			let r = e.charAt(0);
			if (r == ">") t = this._parseDate(e.slice(1));
			else if (r == "<") n = this._parseDate(e.slice(1));
			else {
				let r = e.split("...");
				t = this._parseDate(r[0]), r[1] && (n = this._parseDate(r[1]));
			}
		}
		return {
			from: t,
			to: n
		};
	}
	_parseDate(e) {
		if (e) return t(e, this.serverPattern).toDate();
	}
	convert(e) {
		return e;
	}
	getDefaultValue = (e) => e || "";
};
//#endregion
export { r as DateRangeConverter };
