//#region src/palmyra/grid/utils/GridFieldConverter.tsx
var e = (e) => {
	var n = [];
	return e.filter((e) => e.searchable).map((e, r) => {
		n.push(t(e));
	}), n;
}, t = (e) => {
	var t = {
		name: e.name,
		attribute: e.attribute,
		label: e.label,
		required: !1,
		type: n(e.type)
	};
	return e.displayPattern && (t.displayPattern = e.displayPattern), e.serverPattern && (t.serverPattern = e.serverPattern), e.options && (t.options = e.options), t;
}, n = (e) => {
	switch (e) {
		case "select": return "multiSelect";
		case "radio": return "checkbox";
		case "date": return "dateRange";
		case "number": return "string";
		default: return e;
	}
};
//#endregion
export { e as convertToField };
