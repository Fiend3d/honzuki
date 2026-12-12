// Three very fast ArrowRight presses in vertical mode; watch it settle.
import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { chromium } from "playwright";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = path.join(root, "test-dist");
const server = http.createServer((req, res) => {
    let p = path.join(dist, req.url === "/" ? "index.html" : req.url);
    const ext = path.extname(p);
    const type = ext === ".js" ? "text/javascript" : ext === ".css" ? "text/css" : "text/html";
    try {
        res.setHeader("content-type", type);
        const st = fs.createReadStream(p);
        st.on("error", () => { res.statusCode = 404; res.end(); });
        st.pipe(res);
    } catch { res.statusCode = 404; res.end(); }
});
await new Promise((r) => server.listen(8907, r));
const browser = await chromium.launch({
    executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
});
const page = await browser.newPage({ viewport: { width: 1700, height: 950 } });
page.on("pageerror", (e) => console.log("[pageerror]", e.message, "\n", e.stack));
await page.goto("http://localhost:8907/");
await page.waitForSelector(".sheet", { timeout: 5000 });
await page.waitForTimeout(300);

const status = () => page.$eval("#status-pos", (el) => el.textContent);
const sheets = () => page.$$eval(".sheet .page-number", (els) => els.map((e) => e.textContent).join(","));

// Get somewhere back-flippable: two settled lefts.
await page.keyboard.press("ArrowLeft"); await page.waitForTimeout(600);
await page.keyboard.press("ArrowLeft"); await page.waitForTimeout(600);
console.log("before:", await status(), "sheets:", await sheets());

// Three very fast rights.
await page.keyboard.press("ArrowRight");
await page.keyboard.press("ArrowRight");
await page.keyboard.press("ArrowRight");
for (let i = 0; i < 6; i++) {
    await page.waitForTimeout(100);
    console.log(`t+${(i + 1) * 100}ms:`, await status(), "sheets:", await sheets(),
        "leaf:", await page.$(".leaf") !== null);
}
await page.screenshot({ path: path.join(root, "test", "shot-rrr.png") });
await browser.close();
server.close();
console.log("done");