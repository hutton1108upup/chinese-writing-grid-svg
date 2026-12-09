const fs = require("fs");
const path = require("path");

const outDir = path.join(__dirname, "templates");
fs.mkdirSync(outDir, { recursive: true });

function buildSvg(type, paper, cols) {
  const W = paper === "letter" ? 215.9 : 210;
  const H = paper === "letter" ? 279.4 : 297;
  const margin = 15;
  const usableW = W - margin * 2;
  const cell = usableW / cols;
  const rows = Math.floor((H - margin * 2 - 12) / cell);
  const startY = margin + 8;
  let cells = "";
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = (margin + c * cell).toFixed(2);
      const y = (startY + r * cell).toFixed(2);
      const cx = (margin + c * cell + cell / 2).toFixed(2);
      const cy = (startY + r * cell + cell / 2).toFixed(2);
      const x2 = (margin + (c + 1) * cell).toFixed(2);
      const y2 = (startY + (r + 1) * cell).toFixed(2);
      cells += `<rect x="${x}" y="${y}" width="${cell.toFixed(2)}" height="${cell.toFixed(2)}" fill="none" stroke="#c84b31" stroke-width="0.35"/>`;
      cells += `<line x1="${cx}" y1="${y}" x2="${cx}" y2="${y2}" stroke="#e2a898" stroke-width="0.2" stroke-dasharray="1.2,1.2"/>`;
      cells += `<line x1="${x}" y1="${cy}" x2="${x2}" y2="${cy}" stroke="#e2a898" stroke-width="0.2" stroke-dasharray="1.2,1.2"/>`;
      if (type === "mi") {
        cells += `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="#e2a898" stroke-width="0.18" stroke-dasharray="1.2,1.2"/>`;
        cells += `<line x1="${x2}" y1="${y}" x2="${x}" y2="${y2}" stroke="#e2a898" stroke-width="0.18" stroke-dasharray="1.2,1.2"/>`;
      }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}mm" height="${H}mm"><rect width="${W}" height="${H}" fill="#ffffff"/>${cells}<text x="${W/2}" y="${H - 6}" text-anchor="middle" font-size="3.2" fill="#9ca3af" font-family="sans-serif">gridhanzi.org · Free Chinese Character Practice Sheets</text></svg>`;
}

fs.writeFileSync(path.join(outDir, "tian-zi-ge-a4.svg"), buildSvg("tian", "a4", 10), "utf8");
fs.writeFileSync(path.join(outDir, "mi-zi-ge-a4.svg"), buildSvg("mi", "a4", 10), "utf8");
fs.writeFileSync(path.join(outDir, "tian-zi-ge-letter.svg"), buildSvg("tian", "letter", 10), "utf8");
fs.writeFileSync(path.join(outDir, "mi-zi-ge-letter.svg"), buildSvg("mi", "letter", 10), "utf8");
console.log("GENERATED 4 SVGS OK");
