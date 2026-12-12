// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
// test/mock.ts
var CancellablePromise = class extends Promise {};
var kana = "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん";
function fakeBook() {
	const paragraphs = [];
	for (let i = 0; i < 40; i++) {
		let text = "";
		for (let j = 0; j < 120; j++) text += kana[(i * 7 + j) % 46];
		paragraphs.push({
			index: i,
			text
		});
	}
	return {
		path: "test",
		title: "Test",
		encoding: "UTF-8",
		chapters: [],
		paragraphs
	};
}
function resolve(id, args) {
	console.log("[mock] call", id);
	switch (id) {
		case 2758386894: return ["UTF-8"];
		case 3723463392: return fakeBook();
		case 3202970713: return "test";
		case 4181794346: return [null, false];
		case 2444402007: return [];
		case 1618510507: return [];
		default: return null;
	}
}
var Call = { ByID(id, ...args) {
	return new CancellablePromise((res) => res(resolve(id, args)));
} };
var Create = {
	Data: (x) => x,
	Any: (x) => x,
	Array: (f) => (src) => Array.isArray(src) ? src.map(f) : src,
	Nullable: (f) => f
};
var Events = {
	On(_name, _cb) {},
	Off(_name) {}
};
// bindings/github.com/vlad/honzuki/models.ts
/**
* Book is one opened file, ready to render.
*/
var Book = class Book {
	/** Creates a new Book instance. */
	constructor($$source = {}) {
		if (!("path" in $$source)) this["path"] = "";
		if (!("title" in $$source)) this["title"] = "";
		if (!("encoding" in $$source)) this["encoding"] = "";
		if (!("paragraphs" in $$source)) this["paragraphs"] = [];
		if (!("chapters" in $$source)) this["chapters"] = [];
		if (!("size" in $$source)) this["size"] = 0;
		if (!("charCount" in $$source)) this["charCount"] = 0;
		Object.assign(this, $$source);
	}
	/**
	* Creates a new Book instance from a string or object.
	*/
	static createFrom($$source = {}) {
		const $$createField3_0 = $$createType1$2;
		const $$createField4_0 = $$createType3$1;
		let $$parsedSource = typeof $$source === "string" ? JSON.parse($$source) : $$source;
		if ("paragraphs" in $$parsedSource) $$parsedSource["paragraphs"] = $$createField3_0($$parsedSource["paragraphs"]);
		if ("chapters" in $$parsedSource) $$parsedSource["chapters"] = $$createField4_0($$parsedSource["chapters"]);
		return new Book($$parsedSource);
	}
};
/**
* Chapter is a detected heading used for the table-of-contents control.
*/
var Chapter = class Chapter {
	/** Creates a new Chapter instance. */
	constructor($$source = {}) {
		if (!("title" in $$source)) this["title"] = "";
		if (!("paraIdx" in $$source)) this["paraIdx"] = 0;
		if (!("charOff" in $$source)) this["charOff"] = 0;
		Object.assign(this, $$source);
	}
	/**
	* Creates a new Chapter instance from a string or object.
	*/
	static createFrom($$source = {}) {
		let $$parsedSource = typeof $$source === "string" ? JSON.parse($$source) : $$source;
		return new Chapter($$parsedSource);
	}
};
/**
* DictEntry is one dictionary hit for a word.
*/
var DictEntry = class DictEntry {
	/** Creates a new DictEntry instance. */
	constructor($$source = {}) {
		if (!("expression" in $$source)) this["expression"] = "";
		if (!("reading" in $$source)) this["reading"] = "";
		if (!("definitions" in $$source)) this["definitions"] = [];
		if (!("tags" in $$source)) this["tags"] = [];
		if (!("source" in $$source)) this["source"] = "";
		if (!("kind" in $$source)) this["kind"] = "";
		Object.assign(this, $$source);
	}
	/**
	* Creates a new DictEntry instance from a string or object.
	*/
	static createFrom($$source = {}) {
		const $$createField2_0 = $$createType4$1;
		const $$createField3_0 = $$createType4$1;
		const $$createField6_0 = $$createType5$1;
		let $$parsedSource = typeof $$source === "string" ? JSON.parse($$source) : $$source;
		if ("definitions" in $$parsedSource) $$parsedSource["definitions"] = $$createField2_0($$parsedSource["definitions"]);
		if ("tags" in $$parsedSource) $$parsedSource["tags"] = $$createField3_0($$parsedSource["tags"]);
		if ("pitch" in $$parsedSource) $$parsedSource["pitch"] = $$createField6_0($$parsedSource["pitch"]);
		return new DictEntry($$parsedSource);
	}
};
/**
* OpenedFile is what the open dialog returns to the frontend.
*/
var OpenedFile = class OpenedFile {
	/** Creates a new OpenedFile instance. */
	constructor($$source = {}) {
		if (!("path" in $$source)) this["path"] = "";
		if (!("book" in $$source)) this["book"] = null;
		Object.assign(this, $$source);
	}
	/**
	* Creates a new OpenedFile instance from a string or object.
	*/
	static createFrom($$source = {}) {
		const $$createField1_0 = $$createType7$1;
		let $$parsedSource = typeof $$source === "string" ? JSON.parse($$source) : $$source;
		if ("book" in $$parsedSource) $$parsedSource["book"] = $$createField1_0($$parsedSource["book"]);
		return new OpenedFile($$parsedSource);
	}
};
/**
* Paragraph is one block of book text. In Japanese prose each paragraph
* normally starts on its own line, so a blank line terminates a paragraph and
* consecutive non-blank lines are joined into it.
*/
var Paragraph = class Paragraph {
	/** Creates a new Paragraph instance. */
	constructor($$source = {}) {
		if (!("index" in $$source)) this["index"] = 0;
		if (!("text" in $$source)) this["text"] = "";
		if (!("chapter" in $$source)) this["chapter"] = 0;
		Object.assign(this, $$source);
	}
	/**
	* Creates a new Paragraph instance from a string or object.
	*/
	static createFrom($$source = {}) {
		let $$parsedSource = typeof $$source === "string" ? JSON.parse($$source) : $$source;
		return new Paragraph($$parsedSource);
	}
};
/**
* Position is the saved reading state for one file.
* 
* Both CharOffset and Page are stored: Page is a fast resume when nothing has
* changed, while CharOffset is what actually survives a settings change
* (font size and column height change the page count, so a page index becomes
* meaningless). The frontend prefers CharOffset.
*/
var Position = class Position {
	/** Creates a new Position instance. */
	constructor($$source = {}) {
		if (!("path" in $$source)) this["path"] = "";
		if (!("charOffset" in $$source)) this["charOffset"] = 0;
		if (!("page" in $$source)) this["page"] = 0;
		if (!("fontSize" in $$source)) this["fontSize"] = 0;
		if (!("lineHeight" in $$source)) this["lineHeight"] = 0;
		if (!("columnHeight" in $$source)) this["columnHeight"] = 0;
		if (!("margin" in $$source)) this["margin"] = 0;
		if (!("letterSpacing" in $$source)) this["letterSpacing"] = 0;
		if (!("horizontal" in $$source)) this["horizontal"] = false;
		if (!("openedAt" in $$source)) this["openedAt"] = 0;
		Object.assign(this, $$source);
	}
	/**
	* Creates a new Position instance from a string or object.
	*/
	static createFrom($$source = {}) {
		let $$parsedSource = typeof $$source === "string" ? JSON.parse($$source) : $$source;
		return new Position($$parsedSource);
	}
};
/**
* RecentEntry is one item of the "recent files" list.
*/
var RecentEntry = class RecentEntry {
	/** Creates a new RecentEntry instance. */
	constructor($$source = {}) {
		if (!("path" in $$source)) this["path"] = "";
		if (!("title" in $$source)) this["title"] = "";
		if (!("charOffset" in $$source)) this["charOffset"] = 0;
		if (!("openedAt" in $$source)) this["openedAt"] = 0;
		Object.assign(this, $$source);
	}
	/**
	* Creates a new RecentEntry instance from a string or object.
	*/
	static createFrom($$source = {}) {
		let $$parsedSource = typeof $$source === "string" ? JSON.parse($$source) : $$source;
		return new RecentEntry($$parsedSource);
	}
};
var $$createType0$2 = Paragraph.createFrom;
var $$createType1$2 = Create.Array($$createType0$2);
var $$createType2$2 = Chapter.createFrom;
var $$createType3$1 = Create.Array($$createType2$2);
var $$createType4$1 = Create.Array(Create.Any);
var $$createType5$1 = Create.Array(Create.Any);
var $$createType6$1 = Book.createFrom;
var $$createType7$1 = Create.Nullable($$createType6$1);
// bindings/github.com/vlad/honzuki/bookservice.ts
/**
* BookService is the single service bound to the frontend.
* @module
*/
/**
* Encodings returns the manual override list for the UI dropdown.
*/
function Encodings() {
	return Call.ByID(2758386894).then(($result) => {
		return $$createType0$1($result);
	});
}
/**
* Load reads, decodes, and structures a file.
*/
function Load(path) {
	return Call.ByID(3723463392, path).then(($result) => {
		return $$createType2$1($result);
	});
}
/**
* OpenDialog shows the native Windows file picker filtered to text files and
* loads the choice.
* 
* A cancelled dialog returns (nil, nil): the frontend keeps the current book
* open. Errors are returned as errors so the frontend can show them.
*/
function OpenDialog() {
	return Call.ByID(207983740).then(($result) => {
		return $$createType4($result);
	});
}
/**
* PendingFile returns a path passed on the command line, once. The frontend
* calls it at startup; a second call returns "" so a reload does not reopen.
*/
function PendingFile() {
	return Call.ByID(3202970713);
}
/**
* PositionFor returns the saved reading position for a path.
*/
function PositionFor(path) {
	return Call.ByID(4181794346, path).then(($result) => {
		$result[0] = $$createType5($result[0]);
		return $result;
	});
}
/**
* Recent returns the recently opened files, newest first.
*/
function Recent() {
	return Call.ByID(2444402007).then(($result) => {
		return $$createType7($result);
	});
}
/**
* Reinterpret decodes the same file again with an explicitly chosen encoding,
* for the rare case where auto-detection guessed wrong.
*/
function Reinterpret(path, encoding) {
	return Call.ByID(3170091874, path, encoding).then(($result) => {
		return $$createType2$1($result);
	});
}
/**
* Report logs a frontend message on the Go side. WebView2 does not forward
* console.log to the host process on Windows, so the pager sends its layout
* timings through here; they appear in the Go log for benchmarking.
*/
function Report(message) {
	return Call.ByID(248926030, message);
}
/**
* SavePosition persists the reading position. Called from the frontend on
* navigation and settings changes (debounced there).
*/
function SavePosition(path, pos) {
	return Call.ByID(3426663886, path, pos);
}
var $$createType0$1 = Create.Array(Create.Any);
var $$createType1$1 = Book.createFrom;
var $$createType2$1 = Create.Nullable($$createType1$1);
var $$createType3 = OpenedFile.createFrom;
var $$createType4 = Create.Nullable($$createType3);
var $$createType5 = Position.createFrom;
var $$createType6 = RecentEntry.createFrom;
var $$createType7 = Create.Array($$createType6);
// bindings/github.com/vlad/honzuki/dictionaryservice.ts
/**
* DictionaryService loads Yomichan-format dictionary packs (.zip) from the
* dicts folder and answers word lookups for the reader.
* 
* Supported packs are the ones published for Yomichan / Yomitan: a zip with
* index.json plus term_bank_*.json* (terms with inline definitions) and
* term_meta_bank_*.json* (extra per-term data such as pitch accent).
* Both JSONL (one entry per line) and whole-file JSON arrays are accepted.
* 
* The dictionaries themselves are NOT distributed with honzuki; the user
* downloads them (see README) and drops the zips into dicts/.
* @module
*/
/**
* LookupPrefix finds the longest dictionary headword that is a prefix of
* text - the reader sends the characters from the clicked position onward.
*/
function LookupPrefix(text) {
	return Call.ByID(3660506275, text).then(($result) => {
		return $$createType1($result);
	});
}
/**
* Status reports what is loaded (used by the frontend status bar).
*/
function Status() {
	return Call.ByID(1618510507).then(($result) => {
		return $$createType2($result);
	});
}
var $$createType0 = DictEntry.createFrom;
var $$createType1 = Create.Array($$createType0);
var $$createType2 = Create.Array(Create.Any);
// src/pager.ts
var MIN_COLUMN_PX = 200;
function runeLen(s) {
	return Array.from(s).length;
}
/** Rune offsets of every U+2028 (intra-paragraph line break) in the text. */
function breakOffsets(s) {
	const offsets = [];
	let i = 0;
	for (const ch of s) {
		if (ch === "\u2028") offsets.push(i);
		i += 1;
	}
	return offsets;
}
/**
* The length of one column in the current layout: the inline size, which is the
* height in vertical mode and the width in horizontal mode.
*/
function measureColumnLength(host) {
	const rect = host.container.getBoundingClientRect();
	const length = document.body.dataset.orientation === "vertical" ? rect.height : rect.width;
	return Math.max(MIN_COLUMN_PX, Math.floor(length));
}
/** Build the <p> for one slice, honouring headings and U+2028 line breaks. */
function buildParaNode(slice, headingByPara) {
	const isHeading = headingByPara.has(slice.paragraph.index) && slice.from === 0;
	const p = document.createElement("p");
	p.className = isHeading ? "para chapter-heading" : "para";
	if (slice.continued) p.classList.add("continuation");
	const text = slice.paragraph.text.slice(slice.from, slice.from + slice.length);
	if (isHeading) p.textContent = text;
	else text.split("\u2028").forEach((part, i) => {
		if (i > 0) p.appendChild(document.createElement("br"));
		p.appendChild(document.createTextNode(part));
	});
	return p;
}
/** How far an element's content overflows the page box, in pixels. */
function measureOverflow(el, host) {
	const vertical = document.body.dataset.orientation === "vertical";
	const rect = host.container.getBoundingClientRect();
	return vertical ? el.scrollWidth - rect.width : el.scrollHeight - rect.height;
}
/**
* Upper bound on how many characters can fit on one page, derived from the
* live CSS (font size, letter spacing, line height, page box). Real text
* only fits less than this - U+2028 breaks and kinsoku waste column tails -
* so it is safe as a search bound: it prevents the pager from measuring
* whole multi-page paragraphs one character-starved slice at a time.
*/
function estimateCapacity(host) {
	const cs = window.getComputedStyle(host.container);
	const fontSize = parseFloat(cs.fontSize) || 16;
	const letterSpacing = parseFloat(cs.letterSpacing) || 0;
	const lineHeight = parseFloat(cs.lineHeight) || fontSize * 1.2;
	const rect = host.container.getBoundingClientRect();
	const vertical = document.body.dataset.orientation === "vertical";
	const columnLength = vertical ? rect.height : rect.width;
	const pageBreadth = vertical ? rect.width : rect.height;
	const perColumn = Math.max(1, Math.floor(columnLength / (fontSize + letterSpacing)));
	const columns = Math.max(1, Math.floor(pageBreadth / lineHeight));
	return {
		chars: Math.max(200, perColumn * columns),
		perColumn,
		columns
	};
}
/**
* Analytic guess at how many characters of a paragraph fit in `columns`
* columns, accounting for U+2028 breaks: each break starts a new column and
* wastes the tail of the old one. Kinsoku rules shift characters by one or
* two columns, so the guess is verified (and corrected) by measurement -
* but it is close enough to turn an 11-probe binary search into 2-4 probes.
*/
function estimateFit(from, limit, perColumn, columns, breaks) {
	const end = from + limit;
	let usedColumns = 0;
	let taken = 0;
	let segStart = from;
	for (const b of breaks) {
		if (b <= segStart) continue;
		if (b >= end) break;
		const segLen = b - segStart;
		const cols = Math.ceil(segLen / perColumn);
		if (usedColumns + cols > columns) return taken + Math.max(0, (columns - usedColumns) * perColumn);
		usedColumns += cols;
		taken += segLen;
		segStart = b + 1;
	}
	const segLen = end - segStart;
	if (usedColumns + Math.ceil(segLen / perColumn) > columns) return taken + Math.max(0, (columns - usedColumns) * perColumn);
	return limit;
}
/**
* Cut a book into pages by measuring candidate pages against the live CSS.
*
* Measurement is incremental: each page keeps one live column element and
* paragraphs are appended to it as they are accepted (and removed again when
* rejected). Rebuilding the whole page for every trial made layout quadratic
* in paragraphs-per-page.
*/
function layoutBook(book, host, onProgress) {
	const paragraphs = book.paragraphs ?? [];
	const headingByPara = headingMap(book);
	const lengths = paragraphs.map((p) => runeLen(p.text));
	const breaks = paragraphs.map((p) => breakOffsets(p.text));
	const totalChars = lengths.reduce((sum, n) => sum + n, 0);
	const pages = [];
	const cap = estimateCapacity(host);
	let paraIdx = 0;
	let paraOffset = 0;
	let globalOffset = 0;
	let acceptedChars = 0;
	while (paraIdx < paragraphs.length) {
		const startOffset = globalOffset;
		const slices = [];
		acceptedChars = 0;
		const column = document.createElement("div");
		column.className = "column";
		host.container.replaceChildren(column);
		while (paraIdx < paragraphs.length) {
			const remaining = lengths[paraIdx] - paraOffset;
			if (remaining > cap.chars) break;
			const slice = {
				paragraph: paragraphs[paraIdx],
				from: paraOffset,
				length: remaining,
				continued: paraOffset > 0,
				continues: false
			};
			const node = buildParaNode(slice, headingByPara);
			column.appendChild(node);
			if (measureOverflow(column, host) > 0) {
				column.removeChild(node);
				break;
			}
			slices.push(slice);
			acceptedChars += remaining;
			globalOffset += remaining;
			paraIdx += 1;
			paraOffset = 0;
		}
		if (paraIdx < paragraphs.length) {
			const remaining = lengths[paraIdx] - paraOffset;
			const taken = fitParagraphByCharacter(paragraphs[paraIdx], paraOffset, host, column, cap, headingByPara, breaks[paraIdx], acceptedChars);
			if (taken > 0) {
				const slice = {
					paragraph: paragraphs[paraIdx],
					from: paraOffset,
					length: taken,
					continued: paraOffset > 0,
					continues: paraOffset + taken < remaining
				};
				column.appendChild(buildParaNode(slice, headingByPara));
				slices.push(slice);
				globalOffset += taken;
				paraOffset += taken;
				if (paraOffset >= lengths[paraIdx]) {
					paraIdx += 1;
					paraOffset = 0;
				}
			} else if (slices.length === 0) {
				const last = paraOffset + 1 >= lengths[paraIdx];
				slices.push({
					paragraph: paragraphs[paraIdx],
					from: paraOffset,
					length: 1,
					continued: paraOffset > 0,
					continues: !last
				});
				column.appendChild(buildParaNode(slices[0], headingByPara));
				globalOffset += 1;
				paraOffset += 1;
				if (last) {
					paraIdx += 1;
					paraOffset = 0;
				}
			}
		}
		pages.push({
			startOffset,
			endOffset: globalOffset,
			number: pages.length + 1,
			slices
		});
		onProgress?.(globalOffset, totalChars);
	}
	if (pages.length % 2 === 1) pages.push({
		startOffset: globalOffset,
		endOffset: globalOffset,
		number: pages.length + 1,
		slices: []
	});
	host.container.replaceChildren();
	return {
		pages,
		totalChars
	};
}
/**
* Binary-search the largest prefix of a paragraph that fits the space left in
* `column` (which already holds the page's accepted slices).
*
* The trial node is appended to the live column and removed again, so each
* step measures once without rebuilding what is already accepted.
*/
/**
* Find the largest prefix of a paragraph that fits the space left in
* `column` (which already holds the page's accepted slices).
*
* The search is seeded by an analytic estimate (columns minus U+2028 waste)
* and verified by measurement; the estimate is usually within a character or
* two, so a page that used to cost ~11 forced layouts costs 2-4.
*/
function fitParagraphByCharacter(para, from, host, column, cap, headingByPara, breaks, acceptedChars) {
	const chars = runeLen(para.text);
	let lo = 1;
	let hi = Math.min(chars - from, Math.max(1, cap.chars + cap.perColumn - acceptedChars));
	let best = 0;
	const fits = (n) => {
		const node = buildParaNode({
			paragraph: para,
			from,
			length: n,
			continued: from > 0,
			continues: false
		}, headingByPara);
		column.appendChild(node);
		const ok = measureOverflow(column, host) <= 0;
		column.removeChild(node);
		return ok;
	};
	const seed = acceptedChars === 0 ? estimateFit(from, hi, cap.perColumn, cap.columns, breaks) : Math.min(hi, Math.max(1, cap.chars - acceptedChars));
	if (seed >= 1 && seed <= hi && fits(seed)) {
		best = seed;
		if (seed + 1 > hi || !fits(seed + 1)) return best;
		let n = seed + 1;
		best = n;
		let step = Math.max(8, seed >> 4);
		while (n + step <= hi && fits(n + step)) {
			n += step;
			best = n;
		}
		lo = n + 1;
		hi = Math.min(hi, n + step - 1);
	} else {
		let n = seed - cap.perColumn;
		let found = false;
		while (n >= lo) {
			if (fits(n)) {
				found = true;
				break;
			}
			n -= cap.perColumn;
		}
		if (found) {
			best = n;
			lo = n + 1;
			hi = Math.min(hi, n + cap.perColumn - 1);
		}
	}
	while (lo <= hi) {
		const mid = lo + hi >> 1;
		if (fits(mid)) {
			best = mid;
			lo = mid + 1;
		} else hi = mid - 1;
	}
	return best;
}
/** The page index that contains a character offset. */
function pageForOffset(pages, offset) {
	if (pages.length === 0) return 0;
	let lo = 0;
	let hi = pages.length - 1;
	while (lo < hi) {
		const mid = lo + hi >> 1;
		if (pages[mid].endOffset <= offset) lo = mid + 1;
		else hi = mid;
	}
	return lo;
}
/** Build the column DOM for one stored page (the caller wraps it in a sheet). */
function buildPageElement(page, headingByPara) {
	const column = document.createElement("div");
	column.className = "column";
	for (const slice of page.slices) column.appendChild(buildParaNode(slice, headingByPara));
	return column;
}
function headingMap(book) {
	const map = /* @__PURE__ */ new Map();
	for (const c of book.chapters ?? []) map.set(c.paraIdx, c.title);
	return map;
}
// src/settings.ts
var DEFAULT_SETTINGS = {
	fontSize: 20,
	lineHeight: 1.9,
	letterSpacing: .03,
	margin: 40,
	orientation: "vertical",
	pageWidth: 560,
	pageHeight: 820
};
var PAGE_PRESETS = [
	{
		name: "文庫",
		width: 480,
		height: 700
	},
	{
		name: "新書",
		width: 560,
		height: 820
	},
	{
		name: "A5",
		width: 640,
		height: 920
	},
	{
		name: "大判",
		width: 720,
		height: 1040
	}
];
var STORAGE_KEY = "honzuki:settings";
function loadSettings() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return { ...DEFAULT_SETTINGS };
		const parsed = JSON.parse(raw);
		return {
			...DEFAULT_SETTINGS,
			...parsed
		};
	} catch {
		return { ...DEFAULT_SETTINGS };
	}
}
function saveSettings(s) {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
	} catch {}
}
function applySettings(s) {
	const root = document.documentElement.style;
	root.setProperty("--font-size", `${s.fontSize}px`);
	root.setProperty("--line-height", String(s.lineHeight));
	root.setProperty("--letter-spacing", `${s.letterSpacing}em`);
	root.setProperty("--margin", `${s.margin}px`);
	root.setProperty("--page-w", `${s.pageWidth}px`);
	root.setProperty("--page-h", `${s.pageHeight}px`);
	document.body.dataset.orientation = s.orientation;
}
function clamp(value, min, max, fallback) {
	if (!Number.isFinite(value)) return fallback;
	return Math.min(max, Math.max(min, value));
}
function setFontSize(s, size) {
	s.fontSize = clamp(size, 12, 48, DEFAULT_SETTINGS.fontSize);
	applySettings(s);
	saveSettings(s);
	return s;
}
function setPageSize(s, width, height) {
	s.pageWidth = clamp(width, 300, 1400, DEFAULT_SETTINGS.pageWidth);
	s.pageHeight = clamp(height, 400, 1800, DEFAULT_SETTINGS.pageHeight);
	applySettings(s);
	saveSettings(s);
	return s;
}
function setMargin(s, margin) {
	s.margin = clamp(margin, 8, 140, DEFAULT_SETTINGS.margin);
	applySettings(s);
	saveSettings(s);
	return s;
}
function toggleOrientation(s) {
	s.orientation = s.orientation === "vertical" ? "horizontal" : "vertical";
	applySettings(s);
	saveSettings(s);
	return s;
}
// src/main.ts
var els = {
	page: document.getElementById("page"),
	spread: document.getElementById("spread"),
	measure: document.getElementById("measure"),
	welcome: document.getElementById("welcome"),
	welcomeOpen: document.getElementById("welcome-open"),
	recent: document.getElementById("recent"),
	status: document.getElementById("status"),
	statusTitle: document.getElementById("status-title"),
	statusPos: document.getElementById("status-pos"),
	encoding: document.getElementById("encoding"),
	toast: document.getElementById("toast"),
	statusDict: document.getElementById("status-dict"),
	settings: document.getElementById("settings"),
	settingsPresets: document.getElementById("settings-presets"),
	settingsClose: document.getElementById("settings-close"),
	pageW: document.getElementById("page-w"),
	pageH: document.getElementById("page-h"),
	pageMargin: document.getElementById("page-margin"),
	pageFont: document.getElementById("page-font")
};
var host = { container: els.measure };
var SPREAD_GAP = 0;
var COVER_PAD = 7;
var settings = loadSettings();
var book = null;
var laidOut = null;
var headings = /* @__PURE__ */ new Map();
var current = 0;
var saveTimer = null;
var toastTimer = null;
var layoutKey = "";
function currentLayoutKey() {
	return [
		settings.pageWidth,
		settings.pageHeight,
		settings.margin,
		settings.orientation,
		settings.fontSize,
		settings.lineHeight,
		settings.letterSpacing
	].join("|");
}
function toast(message) {
	els.toast.textContent = message;
	els.toast.hidden = false;
	els.toast.offsetWidth;
	els.toast.classList.add("visible");
	if (toastTimer !== null) window.clearTimeout(toastTimer);
	toastTimer = window.setTimeout(() => {
		els.toast.classList.remove("visible");
	}, 2600);
}
function currentPosition() {
	const page = laidOut?.pages[current];
	return {
		path: book?.path ?? "",
		charOffset: page?.startOffset ?? 0,
		page: page?.number ?? 1,
		fontSize: settings.fontSize,
		lineHeight: settings.lineHeight,
		columnHeight: laidOut ? measureColumnLength(host) : 0,
		margin: settings.margin,
		letterSpacing: settings.letterSpacing,
		horizontal: settings.orientation === "horizontal",
		encoding: book?.encoding ?? "",
		openedAt: Math.floor(Date.now() / 1e3)
	};
}
/** Debounced so rapid page turns do not hammer the store. */
function schedulePositionSave() {
	if (!book) return;
	if (saveTimer !== null) window.clearTimeout(saveTimer);
	saveTimer = window.setTimeout(() => {
		const pos = currentPosition();
		SavePosition(book.path, pos).catch((err) => {
			console.error("SavePosition failed:", err);
		});
	}, 400);
}
/** Usable viewport area. The status bar sits in its own flex row, so the
*  page area already excludes it. */
function availArea() {
	const rect = els.page.getBoundingClientRect();
	return {
		w: rect.width,
		h: rect.height
	};
}
/** 2 when the window is wide enough for a full-size spread (including the
*  desk padding on both sides), else 1. */
function spreadCount() {
	return availArea().w >= settings.pageWidth * 2 + SPREAD_GAP + 56 ? 2 : 1;
}
function updateStatus(visiblePages) {
	if (!book || !laidOut) return;
	const page = laidOut.pages[current];
	if (!page) return;
	const last = laidOut.pages[Math.min(current + visiblePages - 1, laidOut.pages.length - 1)];
	if (!last) return;
	els.statusTitle.textContent = book.title;
	const pct = laidOut.totalChars > 0 ? Math.round(page.startOffset / laidOut.totalChars * 100) : 0;
	const range = last.number > page.number ? `${page.number}–${last.number}` : `${page.number}`;
	els.statusPos.textContent = `${range} / ${laidOut.pages.length} 頁 · ${pct}% · ${page.startOffset} 字`;
	els.encoding.value = book.encoding;
	els.statusDict.textContent = dictNames.length > 0 ? `辞書 ${dictNames.length}` : "";
}
/** Build one page sheet: the vertical text columns plus the printed page
*  number. Shared by the static spread and the page-turn animation. */
function buildSheet(p) {
	const sheet = document.createElement("div");
	sheet.className = "sheet";
	const columns = document.createElement("div");
	columns.className = "columns";
	columns.appendChild(buildPageElement(p, headings));
	sheet.appendChild(columns);
	const num = document.createElement("div");
	num.className = "page-number";
	num.textContent = String(p.number);
	sheet.appendChild(num);
	return sheet;
}
/**
* Render the current spread: one or two fixed-size sheets, scaled down (never
* up) so they fit the window. Cheap - safe to call on every resize.
*/
function renderSpread() {
	if (!laidOut || !book) {
		els.spread.replaceChildren();
		return;
	}
	if (!laidOut.pages[current]) return;
	const count = Math.min(spreadCount(), laidOut.pages.length - current);
	const pages = laidOut.pages.slice(current, current + Math.max(1, count));
	const ordered = settings.orientation === "vertical" && pages.length === 2 ? [pages[1], pages[0]] : pages;
	const sheets = ordered.map((p) => buildSheet(p));
	if (ordered.length === 2) {
		sheets[0].classList.add("spine-right");
		sheets[1].classList.add("spine-left");
	}
	const row = document.createElement("div");
	row.className = "sheets";
	row.append(...sheets);
	if (ordered.length === 2) {
		const spine = document.createElement("div");
		spine.className = "spine";
		row.appendChild(spine);
	}
	els.spread.replaceChildren(row);
	const avail = availArea();
	const neededW = pages.length * settings.pageWidth + (pages.length - 1) * SPREAD_GAP + 14;
	const neededH = settings.pageHeight + 14;
	const scale = Math.min(1, (avail.w - 56) / neededW, (avail.h - 56) / neededH);
	els.spread.style.width = `${Math.round(neededW * scale)}px`;
	els.spread.style.height = `${Math.round(neededH * scale)}px`;
	row.style.transform = `translate(-50%, -50%) scale(${scale})`;
	updateStatus(pages.length);
}
function showWelcome() {
	els.welcome.hidden = false;
	els.status.hidden = true;
	els.page.hidden = true;
	refreshRecent();
}
function showBook() {
	els.welcome.hidden = true;
	els.status.hidden = false;
	els.page.hidden = false;
}
/** Close the book and return to the start screen, keeping the read position. */
function closeBook() {
	if (!book) return;
	closeDictPopup();
	clearSelection();
	const path = book.path;
	SavePosition(path, currentPosition()).catch((err) => {
		console.error("SavePosition failed:", err);
	});
	book = null;
	laidOut = null;
	els.spread.replaceChildren();
	showWelcome();
}
async function refreshRecent() {
	let entries = [];
	try {
		entries = await Recent() ?? [];
	} catch (err) {
		console.error("Recent failed:", err);
		return;
	}
	els.recent.replaceChildren();
	for (const entry of entries) {
		const li = document.createElement("li");
		li.dataset.path = entry.path;
		const title = document.createElement("span");
		title.className = "recent-title";
		title.textContent = entry.title;
		const where = document.createElement("span");
		where.className = "recent-where";
		where.textContent = entry.charOffset > 0 ? `${entry.charOffset} 字から` : "最初から";
		li.append(title, where);
		li.addEventListener("click", () => void openPath(entry.path));
		els.recent.appendChild(li);
	}
}
async function openBook(next, resumeAt) {
	console.log("[dbg] openBook enter", typeof next, Object.keys(next ?? {}).join(","), next?.paragraphs?.length);
	book = next;
	headings = headingMap(next);
	laidOut = null;
	current = 0;
	showBook();
	let at = resumeAt ?? 0;
	if (resumeAt === void 0) try {
		const [saved, found] = await PositionFor(next.path);
		if (found && saved && saved.charOffset > 0) at = saved.charOffset;
	} catch {}
	console.log("[dbg] openBook relayout start");
	await relayout(false, at, true);
	console.log("[dbg] openBook relayout done", laidOut?.pages.length);
	if (at > 0) toast(`${at} 字目から再開`);
}
/**
* Re-run pagination. `restore` keeps the reader on the same text rather than
* the same page index, which is what makes font and page-size changes
* harmless. An explicit `resumeAt` overrides the lookup (used when opening).
*/
async function relayout(restore, resumeAt, force = false) {
	if (!book) return;
	closeDictPopup();
	clearSelection();
	const key = currentLayoutKey();
	if (!force && laidOut && key === layoutKey) {
		renderSpread();
		return;
	}
	layoutKey = key;
	const at = resumeAt ?? (restore ? laidOut?.pages[current]?.startOffset ?? 0 : 0);
	const t0 = performance.now();
	console.log("[dbg] relayout layoutBook");
	laidOut = layoutBook(book, host);
	console.log("[dbg] relayout pages", laidOut.pages.length);
	const layoutMs = Math.round(performance.now() - t0);
	Report(`layout: ${laidOut.pages.length} pages in ${layoutMs} ms`).catch(() => {});
	if (laidOut.pages.length === 0) {
		laidOut = null;
		toast("表示できるテキストがありません");
		showWelcome();
		book = null;
		return;
	}
	current = pageForOffset(laidOut.pages, at);
	renderSpread();
	schedulePositionSave();
}
async function openPath(path) {
	try {
		console.log("[dbg] openPath load", path);
		const next = await Load(path);
		console.log("[dbg] openPath loaded", !!next);
		if (!next) return;
		await openBook(next);
	} catch (err) {
		toast(errorMessage(err));
	}
}
async function openViaDialog() {
	try {
		const opened = await OpenDialog();
		if (!opened || !opened.book) return;
		await openBook(opened.book);
	} catch (err) {
		toast(errorMessage(err));
	}
}
function errorMessage(err) {
	if (typeof err === "string") return err;
	if (err instanceof Error) return err.message;
	return "開けませんでした";
}
function isSpread() {
	return spreadCount() === 2;
}
function alignSpread(index) {
	return isSpread() ? index - index % 2 : index;
}
function goTo(index) {
	if (!laidOut) return;
	closeDictPopup();
	clearSelection();
	const clamped = alignSpread(Math.max(0, Math.min(laidOut.pages.length - 1, index)));
	if (clamped === current) return;
	current = clamped;
	renderSpread();
	schedulePositionSave();
}
/** Right-to-left flow: the next page is to the left. In a spread, a turn
*  flips a whole leaf - two pages - like a real book; in single-page mode
*  there is no leaf to flip, so it steps instantly. */
function nextPage() {
	if (isSpread()) turnTo(current + 2);
	else goTo(current + 1);
}
function prevPage() {
	if (isSpread()) turnTo(current - 2);
	else goTo(current - 1);
}
var turnAnim = null;
function orderSpread(pages) {
	return settings.orientation === "vertical" && pages.length === 2 ? [pages[1], pages[0]] : pages;
}
/**
* Turn to a new page index with a 3D page-flip. The right-hand leaf lifts and
* rotates about the spine: its front is the page being turned, its back is
* the page that lands on the far side. The base layer holds the pages that
* stay put (the old left page, and the new right page being revealed), so the
* flip uncovers and covers exactly the right sheets.
*/
function turnTo(next) {
	if (!laidOut || !book) return;
	const clamped = alignSpread(Math.max(0, Math.min(laidOut.pages.length - 1, next)));
	if (clamped === current) return;
	closeDictPopup();
	clearSelection();
	if (turnAnim) {
		turnAnim.cancel();
		turnAnim = null;
	}
	const forward = clamped > current;
	const oldCount = Math.min(spreadCount(), laidOut.pages.length - current);
	const newCount = Math.min(spreadCount(), laidOut.pages.length - clamped);
	const oldOrdered = orderSpread(laidOut.pages.slice(current, current + Math.max(1, oldCount)));
	const newOrdered = orderSpread(laidOut.pages.slice(clamped, clamped + Math.max(1, newCount)));
	const right = (a) => a[a.length - 1];
	const left = (a) => a[0];
	const vertical = settings.orientation === "vertical";
	const baseLeft = oldOrdered.length === 2 ? left(oldOrdered) : null;
	const baseRight = right(newOrdered);
	const leafFront = right(oldOrdered);
	const leafBack = left(newOrdered);
	const leafIndex = baseLeft ? 1 : 0;
	const origin = "left center";
	const land = vertical ? 180 : -180;
	const row = document.createElement("div");
	row.className = "sheets turning";
	const baseLeftEl = baseLeft ? buildSheet(baseLeft) : null;
	if (baseLeftEl) {
		baseLeftEl.classList.add("spine-right");
		row.appendChild(baseLeftEl);
	}
	const baseRightEl = buildSheet(baseRight);
	baseRightEl.classList.add("spine-left");
	row.appendChild(baseRightEl);
	const crease = document.createElement("div");
	crease.className = "spine";
	row.appendChild(crease);
	const leaf = document.createElement("div");
	leaf.className = "leaf";
	leaf.style.left = `${COVER_PAD + leafIndex * settings.pageWidth}px`;
	leaf.style.top = `${COVER_PAD}px`;
	leaf.style.width = `${settings.pageWidth}px`;
	leaf.style.height = `${settings.pageHeight}px`;
	leaf.style.transformOrigin = origin;
	const front = document.createElement("div");
	front.className = "leaf-face front";
	front.appendChild(buildSheet(leafFront));
	const back = document.createElement("div");
	back.className = "leaf-face back";
	back.appendChild(buildSheet(leafBack));
	leaf.append(front, back);
	row.appendChild(leaf);
	els.spread.replaceChildren(row);
	const avail = availArea();
	const neededW = (baseLeft ? 2 : 1) * settings.pageWidth + 14;
	const neededH = settings.pageHeight + 14;
	const scale = Math.min(1, (avail.w - 56) / neededW, (avail.h - 56) / neededH);
	els.spread.style.width = `${Math.round(neededW * scale)}px`;
	els.spread.style.height = `${Math.round(neededH * scale)}px`;
	row.style.transform = `translate(-50%, -50%) scale(${scale})`;
	const from = forward ? 0 : land;
	const to = forward ? land : 0;
	leaf.style.transform = `rotateY(${from}deg)`;
	turnAnim = leaf.animate([{ transform: `rotateY(${from}deg)` }, { transform: `rotateY(${to}deg)` }], {
		duration: 460,
		easing: "cubic-bezier(0.3, 0.1, 0.25, 1)",
		fill: "forwards"
	});
	turnAnim.onfinish = () => {
		turnAnim = null;
		current = clamped;
		renderSpread();
		schedulePositionSave();
	};
	turnAnim.oncancel = () => {
		current = clamped;
		renderSpread();
		schedulePositionSave();
	};
}
function firstPage() {
	goTo(0);
}
function lastPage() {
	if (laidOut) goTo(laidOut.pages.length - 1);
}
function renderPresetButtons() {
	els.settingsPresets.replaceChildren();
	for (const preset of PAGE_PRESETS) {
		const btn = document.createElement("button");
		btn.type = "button";
		btn.textContent = preset.name;
		btn.classList.toggle("active", preset.width === settings.pageWidth && preset.height === settings.pageHeight);
		btn.addEventListener("click", () => {
			setPageSize(settings, preset.width, preset.height);
			els.pageW.value = String(settings.pageWidth);
			els.pageH.value = String(settings.pageHeight);
			renderPresetButtons();
			relayout(true);
		});
		els.settingsPresets.appendChild(btn);
	}
}
function openSettings() {
	els.pageW.value = String(settings.pageWidth);
	els.pageH.value = String(settings.pageHeight);
	els.pageMargin.value = String(settings.margin);
	els.pageFont.value = String(settings.fontSize);
	renderPresetButtons();
	els.settings.hidden = false;
	els.pageW.focus();
}
function closeSettings() {
	els.settings.hidden = true;
}
var settingsTimer = null;
function onSettingsInput() {
	if (settingsTimer !== null) window.clearTimeout(settingsTimer);
	settingsTimer = window.setTimeout(() => {
		setPageSize(settings, Number(els.pageW.value), Number(els.pageH.value));
		setMargin(settings, Number(els.pageMargin.value));
		setFontSize(settings, Number(els.pageFont.value));
		els.pageW.value = String(settings.pageWidth);
		els.pageH.value = String(settings.pageHeight);
		renderPresetButtons();
		relayout(true);
	}, 350);
}
async function applyFont(size) {
	setFontSize(settings, size);
	els.pageFont.value = String(settings.fontSize);
	await relayout(true);
}
async function applyOrientation() {
	toggleOrientation(settings);
	saveSettings(settings);
	await relayout(true);
}
Events.On("honzuki:book", (ev) => {
	const book = ev.data;
	if (book) openBook(book);
});
Events.On("honzuki:fontsize", (ev) => {
	const size = Number(ev.data);
	if (Number.isFinite(size)) applyFont(size);
});
Events.On("honzuki:toggleorientation", () => {
	applyOrientation();
});
Events.On("honzuki:settings", () => {
	openSettings();
});
Events.On("honzuki:filesdropped", (ev) => {
	const path = ev.data?.[0];
	if (path) openPath(path);
});
els.welcomeOpen.addEventListener("click", () => void openViaDialog());
els.settingsClose.addEventListener("click", closeSettings);
for (const input of [
	els.pageW,
	els.pageH,
	els.pageMargin,
	els.pageFont
]) input.addEventListener("input", onSettingsInput);
els.encoding.addEventListener("change", async () => {
	if (!book) return;
	const chosen = els.encoding.value;
	try {
		const next = await Reinterpret(book.path, chosen);
		if (!next) return;
		await openBook(next, laidOut?.pages[current]?.startOffset ?? 0);
		toast(`文字コードを ${next.encoding} で読み直しました`);
	} catch (err) {
		toast(errorMessage(err));
	}
});
window.addEventListener("keydown", (ev) => {
	if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
	if (!els.settings.hidden) {
		if (ev.key === "Escape") {
			ev.preventDefault();
			closeSettings();
		}
		return;
	}
	const tag = ev.target?.tagName;
	if (tag === "INPUT" || tag === "SELECT") return;
	switch (ev.key) {
		case "ArrowLeft":
			ev.preventDefault();
			if (settings.orientation === "vertical") nextPage();
			else prevPage();
			break;
		case "ArrowRight":
			ev.preventDefault();
			if (settings.orientation === "vertical") prevPage();
			else nextPage();
			break;
		case "PageDown":
		case " ":
			ev.preventDefault();
			nextPage();
			break;
		case "PageUp":
			ev.preventDefault();
			prevPage();
			break;
		case "Home":
			ev.preventDefault();
			firstPage();
			break;
		case "End":
			ev.preventDefault();
			lastPage();
			break;
		case "Escape":
			ev.preventDefault();
			if (dictPopup) {
				closeDictPopup();
				clearSelection();
				break;
			}
			closeBook();
			break;
		case "+":
		case "=":
			ev.preventDefault();
			applyFont(settings.fontSize + 2);
			break;
		case "-":
		case "_":
			ev.preventDefault();
			applyFont(settings.fontSize - 2);
	}
});
window.addEventListener("resize", () => {
	if (book) renderSpread();
});
var dictPopup = null;
var dictNames = [];
var selectionTimer = null;
var DICT_MAX_SELECT = 16;
function closeDictPopup() {
	if (dictPopup) {
		dictPopup.remove();
		dictPopup = null;
	}
}
function clearSelection() {
	document.getSelection()?.removeAllRanges();
}
function pitchLabel(entry) {
	if (!entry.pitch || entry.pitch.length === 0) return "";
	return `ピッチ ${entry.pitch.map((p) => p === 0 ? "0(平板)" : String(p)).join(" · ")}`;
}
function moraClusters(kana) {
	const clusters = [];
	for (const ch of kana) {
		if ("ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮヵヶ".includes(ch)) {
			if (clusters.length === 0) return null;
			clusters[clusters.length - 1] += ch;
			continue;
		}
		if (!/[\u3041-\u309f\u30a1-\u30ff]/.test(ch)) return null;
		clusters.push(ch);
	}
	return clusters.length > 0 ? clusters : null;
}
function pitchSpans(reading, pitchPos) {
	const clusters = moraClusters(reading);
	if (!clusters) return null;
	const morae = clusters.length;
	const pos = Math.min(Math.max(pitchPos, 0), morae);
	const spans = [];
	clusters.forEach((cluster, i) => {
		let high;
		if (pos === 0) high = true;
		else if (pos === morae) high = i !== 0;
		else high = i < pos;
		spans.push({
			high,
			text: cluster
		});
	});
	if (pos === morae) spans.push({
		high: false,
		text: ""
	});
	return spans;
}
function renderPitchReading(entry, pitchPos) {
	const spans = pitchSpans(entry.reading || entry.expression, pitchPos);
	if (!spans) return null;
	const wrap = document.createElement("span");
	wrap.className = "dict-reading dict-pitch-reading";
	spans.forEach((span, i) => {
		const el = document.createElement("span");
		el.className = span.high ? "pitch-high" : "pitch-low";
		if (i > 0) {
			const prevHigh = spans[i - 1].high;
			el.classList.add(prevHigh === span.high ? "link-flat" : "link-drop");
		}
		if (span.text === "") el.classList.add("tail");
		el.textContent = span.text;
		wrap.appendChild(el);
	});
	return wrap;
}
function showDictPopup(x, y, entries) {
	closeDictPopup();
	const box = document.createElement("div");
	box.className = "dict-popup";
	for (const entry of entries.slice(0, 6)) {
		const item = document.createElement("div");
		item.className = "dict-entry";
		const head = document.createElement("div");
		head.className = "dict-head";
		const term = document.createElement("b");
		term.textContent = entry.expression;
		head.appendChild(term);
		const pitchPos = entry.pitch && entry.pitch.length > 0 ? entry.pitch[0] : null;
		const pitchReading = pitchPos !== null ? renderPitchReading(entry, pitchPos) : null;
		if (pitchReading) head.appendChild(pitchReading);
		else if (entry.reading && entry.reading !== entry.expression) {
			const reading = document.createElement("span");
			reading.className = "dict-reading";
			reading.textContent = entry.reading;
			head.appendChild(reading);
		}
		if (pitchPos !== null) {
			const badge = document.createElement("span");
			badge.className = "dict-pitch";
			badge.textContent = pitchLabel(entry);
			head.appendChild(badge);
		}
		const src = document.createElement("span");
		src.className = "dict-source";
		src.textContent = entry.source;
		head.appendChild(src);
		item.appendChild(head);
		if (entry.kind === "pitch") {
			const line = document.createElement("div");
			line.className = "dict-def";
			line.textContent = pitchLabel(entry);
			item.appendChild(line);
		} else for (const def of entry.definitions.slice(0, 3)) for (const rawLine of def.split("\n").slice(0, 3)) {
			const line = document.createElement("div");
			line.className = "dict-def";
			line.textContent = rawLine.trim();
			item.appendChild(line);
		}
		box.appendChild(item);
	}
	document.body.appendChild(box);
	dictPopup = box;
	const rect = box.getBoundingClientRect();
	const px = Math.max(8, Math.min(x + 12, window.innerWidth - rect.width - 8));
	const py = Math.max(8, Math.min(y + 12, window.innerHeight - rect.height - 8));
	box.style.left = `${px}px`;
	box.style.top = `${py}px`;
}
async function lookupSelection() {
	if (dictNames.length === 0) return;
	const sel = document.getSelection();
	if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
		closeDictPopup();
		return;
	}
	const node = sel.anchorNode;
	if (dictPopup && node && dictPopup.contains(node)) return;
	const text = sel.toString().replace(/\s+/g, "").slice(0, DICT_MAX_SELECT);
	if (text.length === 0) {
		closeDictPopup();
		return;
	}
	try {
		const hits = await LookupPrefix(text);
		if (hits && hits.length > 0) {
			const rect = sel.getRangeAt(0).getBoundingClientRect();
			showDictPopup(rect.right, rect.bottom, hits);
		} else closeDictPopup();
	} catch {}
}
document.addEventListener("selectionchange", () => {
	if (selectionTimer !== null) window.clearTimeout(selectionTimer);
	selectionTimer = window.setTimeout(() => {
		selectionTimer = null;
		lookupSelection();
	}, 150);
});
Events.On("honzuki:dictready", (ev) => {
	dictNames = ev.data?.dictionaries ?? [];
	if (dictNames.length > 0) dictNames = dictNames.map((n) => n.replace(/^\[.*?\]\s*/, "").replace(/\.zip$/, ""));
});
async function start() {
	applySettings(settings);
	const encodings = await Encodings() ?? [];
	els.encoding.replaceChildren();
	for (const enc of encodings) {
		const opt = document.createElement("option");
		opt.value = enc;
		opt.textContent = enc;
		els.encoding.appendChild(opt);
	}
	showWelcome();
	try {
		const status = await Status();
		if (status && status.length > 0) dictNames = status.map((n) => n.replace(/^\[.*?\]\s*/, "").replace(/\.zip$/, ""));
	} catch {}
	try {
		const pending = await PendingFile();
		if (pending) await openPath(pending);
	} catch (err) {
		toast(errorMessage(err));
	}
}
start();
