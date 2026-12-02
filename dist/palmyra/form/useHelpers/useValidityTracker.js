import { useCallback as e, useRef as t } from "react";
import { delayGenerator as n } from "@palmyralabs/ts-utils";
//#region src/palmyra/form/useHelpers/useValidityTracker.tsx
var r = (r, i) => {
	let a = t({}), o = e(() => n(i), [i])(), s = (e, t) => {
		if (t) {
			if (!a.current[e]) return;
			delete a.current[e], c() && o(r, !0);
		} else {
			if (a.current[e]) return;
			let t = c();
			a.current[e] = e, t && o(r, !1);
		}
	}, c = () => Object.keys(a.current).length == 0;
	return {
		isValid: c,
		setValidity: s
	};
};
//#endregion
export { r as useValidityTracker };
