import http from "node:http";
import { readFileSync } from "node:fs";
import { add } from "./add.js";

const page = readFileSync(new URL("./page.html", import.meta.url));

function sendJson(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

// Turns a query value into a number, or NaN if it is missing or blank
// (Number("") would otherwise silently become 0).
function parseNumber(value) {
  if (value === null || value.trim() === "") return NaN;
  return Number(value);
}

export function createApp() {
  return http.createServer((req, res) => {
    const url = new URL(req.url, "http://localhost");

    if (req.method === "GET" && url.pathname === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(page);
      return;
    }

    if (req.method === "GET" && url.pathname === "/api/add") {
      const a = parseNumber(url.searchParams.get("a"));
      const b = parseNumber(url.searchParams.get("b"));
      try {
        sendJson(res, 200, { result: add(a, b) });
      } catch (err) {
        if (!(err instanceof TypeError)) throw err;
        sendJson(res, 400, { error: err.message });
      }
      return;
    }

    sendJson(res, 404, { error: "Not found" });
  });
}
