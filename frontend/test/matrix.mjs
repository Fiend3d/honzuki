// Timing matrix for L/L then R/R in vertical mode; print settled spread.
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
await new Promise((r) => server.listen(8904, r));

const browser = await chromium.launch({
    executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
});
const page = await browser.newPage({ viewport: { width: 1700, height: 950 } });
page.on("pageerror", (e) => console.log("[pageerror]", e.message, "\n", e.stack));
await page.goto("http://localhost:8904/");
await page.waitForSelector(".sheet", { timeout: 5000 });
await page.waitForTimeout(300);

const status = () => page.$eval("#status-pos", (el) => el.textContent);
const sheets = () => page.$$eval(".sheet .page-number", (els) => els.map((e) => e.textContent));
const reset = async () => { await page.keyboard.press("Home"); await page.waitForTimeout(700); };

const combos = [
    ["LL fast, pause, RR fast", [30, 700, 30]],
    ["LL fast, RR fast no pause", [30, 0, 30]],
    ["LL slow, RR fast", [600, 0, 30]],
    ["LL fast, RR same tick", [30, 700, 0]],
    ["LL fast, R during flip", [30, 100, 30]],
    ["all four at 30ms", [30, 30, 30]],
];

for (const [name, gaps] of combos) {
    await reset();
    await page.keyboard.press("ArrowLeft"); await page.waitForTimeout(gaps[0]);
    await page.keyboard.press("ArrowLeft"); await page.waitForTimeout(gaps[1]);
    await page.keyboard.press("ArrowRight"); await page.waitForTimeout(gaps[2] ?? 30);
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(900);
    console.log(name, "->", await status(), "sheets:", (await sheets()).join(","));
}

await browser.close();
server.close();
console.log("done");