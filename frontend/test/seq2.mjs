// Compare rendered sheet text before vs after the fast L/L R/R sequence.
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
await new Promise((r) => server.listen(8905, r));

const browser = await chromium.launch({
    executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
});
const page = await browser.newPage({ viewport: { width: 1700, height: 950 } });
page.on("pageerror", (e) => console.log("[pageerror]", e.message, "\n", e.stack));
await page.goto("http://localhost:8905/");
await page.waitForSelector(".sheet", { timeout: 5000 });
await page.waitForTimeout(300);

const sheets = () => page.$$eval(".sheet", (els) => els.map((e) => ({
    num: e.querySelector(".page-number")?.textContent,
    head: e.textContent.slice(0, 12),
})));

console.log("initial:", JSON.stringify(await sheets()));

await page.keyboard.press("ArrowLeft"); await page.waitForTimeout(30);
await page.keyboard.press("ArrowLeft"); await page.waitForTimeout(700);
console.log("after LL:", JSON.stringify(await sheets()));

await page.keyboard.press("ArrowRight"); await page.waitForTimeout(30);
await page.keyboard.press("ArrowRight"); await page.waitForTimeout(900);
console.log("after RR:", JSON.stringify(await sheets()));
await page.screenshot({ path: path.join(root, "test", "shot-seq2.png") });

await browser.close();
server.close();
console.log("done");