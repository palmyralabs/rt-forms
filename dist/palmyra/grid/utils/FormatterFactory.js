import { n as e, t } from "../../../chunks/customParseFormat.js";
import { DateTimeConverter as n } from "./DateConverter.js";
import { DateRangeConverter as r } from "./DateRangeConverter.js";
import { noopConverter as i } from "./NoopConverter.js";
import a from "dayjs";
//#region src/palmyra/grid/utils/FormatterFactory.ts
var o = /* @__PURE__ */ e(t(), 1);
a.extend(o.default);
var s = (e, t) => {
	switch (e.type) {
		case "date": return new n(e, "YYYY-MM-DD");
		case "datetime": return new n(e, "YYYY-MM-DDTHH:mm:ss");
		case "dateRange": return new r(e, "YYYY-MM-DD");
		case "sliderRange": return new SliderRangeConverter(e);
		default: return i;
	}
};
//#endregion
export { s as getFormatConverter };
