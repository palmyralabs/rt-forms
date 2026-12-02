import e from "dayjs";
//#region src/palmyra/grid/utils/DateConverter.ts
var t = class {
	serverPattern;
	displayPattern;
	constructor(e, t) {
		this.serverPattern = e.serverPattern || e.displayPattern || t, this.displayPattern = e.displayPattern || t;
	}
	format(t) {
		return t && e(t, this.serverPattern).format(this.displayPattern);
	}
	parse(t) {
		if (t) {
			if (t instanceof Date) return t;
			let n = Number(t);
			return !isNaN(n) && n.toString() === t.toString() ? new Date(n) : e(t, this.serverPattern).toDate();
		}
		return t;
	}
	convert(t) {
		let n = this.parse(t);
		return n && n instanceof Date && this.displayPattern ? e(n).format(this.displayPattern) : t;
	}
	getDefaultValue = (e) => e || "";
};
//#endregion
export { t as DateTimeConverter };
