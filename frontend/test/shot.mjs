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
await new Promise((r) => server.listen(8901, r));

const browser = await chromium.launch({
    executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
});
const page = await browser.newPage({ viewport: { width: 1700, height: 950 } });
page.on("console", (m) => console.log("[console]", m.type(), m.text()));
page.on("pageerror", (e) => console.log("[pageerror]", e.message, "\n", e.stack));
await page.goto("http://localhost:8901/");
await page.waitForTimeout(800);
await page.screenshot({ path: path.join(root, "test", "shot-debug.png") });
await page.waitForSelector(".sheet", { timeout: 5000 });
await page.waitForTimeout(300);
await page.screenshot({ path: path.join(root, "test", "shot-0-initial.png") });

// Move forward first so there is a previous spread to flip back from.
await page.keyboard.press("ArrowLeft");
await page.waitForTimeout(700);

// Previous turn (ArrowRight in vertical = prev), capture mid-flip frames.
await page.keyboard.press("ArrowRight");
await page.waitForTimeout(60); await page.screenshot({ path: path.join(root, "test", "shot-prev-0.png") });
await page.waitForTimeout(80); await page.screenshot({ path: path.join(root, "test", "shot-prev-1.png") });
await page.waitForTimeout(100); await page.screenshot({ path: path.join(root, "test", "shot-prev-2.png") });
await page.waitForTimeout(100); await page.screenshot({ path: path.join(root, "test", "shot-prev-3.png") });
await page.waitForTimeout(400);
await page.screenshot({ path: path.join(root, "test", "shot-prev-end.png") });

// Next turn (ArrowLeft = next), dense frames through the settle.
await page.keyboard.press("ArrowLeft");
await page.waitForTimeout(140); await page.screenshot({ path: path.join(root, "test", "shot-next-0.png") });
await page.waitForTimeout(160); await page.screenshot({ path: path.join(root, "test", "shot-next-1.png") });
await page.waitForTimeout(100); await page.screenshot({ path: path.join(root, "test", "shot-next-2.png") });
await page.waitForTimeout(60); await page.screenshot({ path: path.join(root, "test", "shot-next-3.png") });
await page.waitForTimeout(60); await page.screenshot({ path: path.join(root, "test", "shot-next-4.png") });
await page.waitForTimeout(120); await page.screenshot({ path: path.join(root, "test", "shot-next-5.png") });

// Last page should be a full pair (text + blank verso), never a lone sheet.
await page.keyboard.press("End");
await page.waitForTimeout(300);
await page.screenshot({ path: path.join(root, "test", "shot-last.png") });

await browser.close();
server.close();
console.log("done");
