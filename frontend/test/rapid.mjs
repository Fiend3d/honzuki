// Repro: flip pages too fast and check the app does not freeze on a wrong page.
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
await new Promise((r) => server.listen(8902, r));

const browser = await chromium.launch({
    executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
});
const page = await browser.newPage({ viewport: { width: 1700, height: 950 } });
page.on("console", (m) => console.log("[console]", m.type(), m.text()));
page.on("pageerror", (e) => console.log("[pageerror]", e.message, "\n", e.stack));
await page.goto("http://localhost:8902/");
await page.waitForSelector(".sheet", { timeout: 5000 });
await page.waitForTimeout(300);

const status = () => page.$eval("#status-pos", (el) => el.textContent);
console.log("initial:", await status());

// Hammer ArrowLeft: 15 presses, 25ms apart - faster than the 460ms flip.
for (let i = 0; i < 15; i++) {
    await page.keyboard.press("ArrowLeft");
    await page.waitForTimeout(25);
}
await page.waitForTimeout(900);
console.log("after 15 fast presses:", await status());
console.log("leaf still present:", await page.$(".leaf") !== null);
await page.screenshot({ path: path.join(root, "test", "shot-rapid-end.png") });

// Now hammer the other way too.
for (let i = 0; i < 10; i++) {
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(25);
}
await page.waitForTimeout(900);
console.log("after 10 fast back presses:", await status());
console.log("leaf still present:", await page.$(".leaf") !== null);
await page.screenshot({ path: path.join(root, "test", "shot-rapid-back.png") });

// Sanity: one slow press must still land exactly one leaf forward.
const before = await status();
await page.keyboard.press("ArrowLeft");
await page.waitForTimeout(700);
const after = await status();
console.log("slow press:", before, "->", after);

await browser.close();
server.close();
console.log("done");