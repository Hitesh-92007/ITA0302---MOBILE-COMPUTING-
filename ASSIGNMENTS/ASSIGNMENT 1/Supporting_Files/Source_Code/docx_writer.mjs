// docx_writer.mjs — Zero-dependency pure Node.js OpenXML (.docx) generator with PNG embedding
import fs from "fs";
import zlib from "zlib";

function escXml(s) {
  return String(s ?? "")
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function readPngSize(buf) {
  // PNG IHDR width (bytes 16..19), height (bytes 20..23) big-endian
  const w = buf.readUInt32BE(16);
  const h = buf.readUInt32BE(20);
  return { w, h };
}

// CRC32 + ZIP builder (STORE or DEFLATE)
const crcTable = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  crcTable[i] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function buildZip(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const ent of entries) {
    const nameBuf = Buffer.from(ent.name.replace(/\\/g, "/"), "utf8");
    const raw = Buffer.isBuffer(ent.data) ? ent.data : Buffer.from(ent.data, "utf8");
    const comp = zlib.deflateRawSync(raw);
    const crc = crc32(raw);

    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0);
    lh.writeUInt16LE(20, 4);
    lh.writeUInt16LE(0, 6);
    lh.writeUInt16LE(8, 8); // deflate
    lh.writeUInt16LE(0, 10);
    lh.writeUInt16LE(0, 12);
    lh.writeUInt32LE(crc, 14);
    lh.writeUInt32LE(comp.length, 18);
    lh.writeUInt32LE(raw.length, 22);
    lh.writeUInt16LE(nameBuf.length, 26);
    lh.writeUInt16LE(0, 28);

    localParts.push(lh, nameBuf, comp);

    const ch = Buffer.alloc(46);
    ch.writeUInt32LE(0x02014b50, 0);
    ch.writeUInt16LE(20, 4);
    ch.writeUInt16LE(20, 6);
    ch.writeUInt16LE(0, 8);
    ch.writeUInt16LE(8, 10);
    ch.writeUInt16LE(0, 12);
    ch.writeUInt16LE(0, 14);
    ch.writeUInt32LE(crc, 16);
    ch.writeUInt32LE(comp.length, 20);
    ch.writeUInt32LE(raw.length, 24);
    ch.writeUInt16LE(nameBuf.length, 28);
    ch.writeUInt16LE(0, 30);
    ch.writeUInt16LE(0, 32);
    ch.writeUInt16LE(0, 34);
    ch.writeUInt16LE(0, 36);
    ch.writeUInt32LE(0, 38);
    ch.writeUInt32LE(offset, 42);

    centralParts.push(ch, nameBuf);
    offset += lh.length + nameBuf.length + comp.length;
  }

  const centralDir = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralDir.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralDir, eocd]);
}

export class DocxDocument {
  constructor(headerText = "SIMATS ENGINEERING  |  ITA0302 (ITA03) – Mobile Computing  |  HITESH C (192524005)") {
    this.body = [];
    this.images = []; // { id, rId, name, buf, cx, cy }
    this.headerText = headerText;
    this.nextImgId = 1;
  }

  addBanner(title, subtitle, metaLines = []) {
    const rowsXml = [];
    const paras = [];
    paras.push(
      `<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="40" w:after="40"/></w:pPr>` +
      `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:b/><w:color w:val="1B4F72"/><w:sz w:val="28"/></w:rPr>` +
      `<w:t>${escXml(title)}</w:t></w:r></w:p>`
    );
    paras.push(
      `<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="20" w:after="60"/></w:pPr>` +
      `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:b/><w:color w:val="2874A6"/><w:sz w:val="23"/></w:rPr>` +
      `<w:t>${escXml(subtitle)}</w:t></w:r></w:p>`
    );
    for (const m of metaLines) {
      paras.push(
        `<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="10" w:after="20"/></w:pPr>` +
        `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:b/><w:color w:val="212F3D"/><w:sz w:val="20"/></w:rPr>` +
        `<w:t>${escXml(m)}</w:t></w:r></w:p>`
      );
    }
    rowsXml.push(
      `<w:tr><w:tc><w:tcPr><w:tcW w:w="9864" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="EBF5FB"/>` +
      `<w:tcBorders><w:top w:val="single" w:sz="18" w:space="0" w:color="1B4F72"/>` +
      `<w:bottom w:val="single" w:sz="18" w:space="0" w:color="2874A6"/>` +
      `<w:left w:val="none"/><w:right w:val="none"/></w:tcBorders>` +
      `<w:tcMar><w:top w:w="120" w:type="dxa"/><w:bottom w:w="120" w:type="dxa"/><w:left w:w="180" w:type="dxa"/><w:right w:w="180" w:type="dxa"/></w:tcMar>` +
      `</w:tcPr>${paras.join("")}</w:tc></w:tr>`
    );
    this.body.push(
      `<w:tbl><w:tblPr><w:tblW w:w="9864" w:type="dxa"/><w:jc w:val="center"/></w:tblPr>` +
      `<w:tblGrid><w:gridCol w:w="9864"/></w:tblGrid>${rowsXml.join("")}</w:tbl>` +
      `<w:p><w:pPr><w:spacing w:before="0" w:after="80"/></w:pPr></w:p>`
    );
  }

  addTaskBar(taskTitle, marksLabel) {
    this.body.push(
      `<w:tbl><w:tblPr><w:tblW w:w="9864" w:type="dxa"/><w:jc w:val="center"/></w:tblPr>` +
      `<w:tblGrid><w:gridCol w:w="8200"/><w:gridCol w:w="1664"/></w:tblGrid>` +
      `<w:tr><w:tc><w:tcPr><w:tcW w:w="8200" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="1B4F72"/>` +
      `<w:tcMar><w:top w:w="90" w:type="dxa"/><w:bottom w:w="90" w:type="dxa"/><w:left w:w="140" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tcMar>` +
      `</w:tcPr><w:p><w:pPr><w:spacing w:before="0" w:after="0"/><w:keepNext/></w:pPr>` +
      `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:b/><w:color w:val="FFFFFF"/><w:sz w:val="22"/></w:rPr>` +
      `<w:t>${escXml(taskTitle)}</w:t></w:r></w:p></w:tc>` +
      `<w:tc><w:tcPr><w:tcW w:w="1664" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="1B4F72"/>` +
      `<w:tcMar><w:top w:w="90" w:type="dxa"/><w:bottom w:w="90" w:type="dxa"/><w:left w:w="100" w:type="dxa"/><w:right w:w="140" w:type="dxa"/></w:tcMar>` +
      `</w:tcPr><w:p><w:pPr><w:jc w:val="right"/><w:spacing w:before="0" w:after="0"/><w:keepNext/></w:pPr>` +
      `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:b/><w:color w:val="FFFFFF"/><w:sz w:val="20"/></w:rPr>` +
      `<w:t>${escXml(marksLabel)}</w:t></w:r></w:p></w:tc></w:tr></w:tbl>` +
      `<w:p><w:pPr><w:spacing w:before="0" w:after="60"/></w:pPr></w:p>`
    );
  }

  addHeading(text) {
    this.body.push(
      `<w:p><w:pPr><w:spacing w:before="140" w:after="60"/><w:keepNext/></w:pPr>` +
      `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:b/><w:color w:val="1B4F72"/><w:sz w:val="22"/></w:rPr>` +
      `<w:t>${escXml(text)}</w:t></w:r></w:p>`
    );
  }

  addParagraph(text, boldPrefix = null) {
    const pre = boldPrefix
      ? `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:b/><w:color w:val="1B2631"/><w:sz w:val="20"/></w:rPr><w:t xml:space="preserve">${escXml(boldPrefix)}</w:t></w:r>`
      : "";
    this.body.push(
      `<w:p><w:pPr><w:spacing w:before="0" w:after="80" w:line="264" w:lineRule="auto"/></w:pPr>` +
      `${pre}<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:color w:val="212F3D"/><w:sz w:val="20"/></w:rPr>` +
      `<w:t xml:space="preserve">${escXml(text)}</w:t></w:r></w:p>`
    );
  }

  addBullet(text, boldPrefix = null) {
    const pre = boldPrefix
      ? `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:b/><w:color w:val="1B4F72"/><w:sz w:val="20"/></w:rPr><w:t xml:space="preserve">${escXml(boldPrefix)}</w:t></w:r>`
      : "";
    this.body.push(
      `<w:p><w:pPr><w:ind w:left="360" w:hanging="220"/><w:spacing w:before="0" w:after="60" w:line="260" w:lineRule="auto"/></w:pPr>` +
      `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:b/><w:color w:val="1B4F72"/><w:sz w:val="20"/></w:rPr><w:t xml:space="preserve">•  </w:t></w:r>` +
      `${pre}<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:color w:val="212F3D"/><w:sz w:val="20"/></w:rPr>` +
      `<w:t xml:space="preserve">${escXml(text)}</w:t></w:r></w:p>`
    );
  }

  addCodeBlock(codeText) {
    const lines = String(codeText).split(/\r?\n/);
    const paras = lines.map((line) =>
      `<w:p><w:pPr><w:spacing w:before="0" w:after="20" w:line="230" w:lineRule="auto"/></w:pPr>` +
      `<w:r><w:rPr><w:rFonts w:ascii="Consolas" w:hAnsi="Consolas"/><w:color w:val="1B2631"/><w:sz w:val="17"/></w:rPr>` +
      `<w:t xml:space="preserve">${escXml(line)}</w:t></w:r></w:p>`
    ).join("");
    this.body.push(
      `<w:tbl><w:tblPr><w:tblW w:w="9864" w:type="dxa"/><w:jc w:val="center"/></w:tblPr>` +
      `<w:tblGrid><w:gridCol w:w="9864"/></w:tblGrid>` +
      `<w:tr><w:tc><w:tcPr><w:tcW w:w="9864" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="F4F6F7"/>` +
      `<w:tcBorders><w:top w:val="single" w:sz="4" w:space="0" w:color="D0D7DE"/>` +
      `<w:bottom w:val="single" w:sz="4" w:space="0" w:color="D0D7DE"/>` +
      `<w:right w:val="single" w:sz="4" w:space="0" w:color="D0D7DE"/>` +
      `<w:left w:val="single" w:sz="16" w:space="0" w:color="2874A6"/></w:tcBorders>` +
      `<w:tcMar><w:top w:w="90" w:type="dxa"/><w:bottom w:w="90" w:type="dxa"/><w:left w:w="140" w:type="dxa"/><w:right w:w="120" w:type="dxa"/></w:tcMar>` +
      `</w:tcPr>${paras}</w:tc></w:tr></w:tbl>` +
      `<w:p><w:pPr><w:spacing w:before="0" w:after="60"/></w:pPr></w:p>`
    );
  }

  addTable(headers, rows) {
    const totalW = 9864; // 6.85 inches in twips
    const nCols = headers.length;
    const colW = Math.floor(totalW / nCols);
    const grid = Array(nCols).fill(`<w:gridCol w:w="${colW}"/>`).join("");

    const hdrCells = headers.map((h) =>
      `<w:tc><w:tcPr><w:tcW w:w="${colW}" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="1B4F72"/>` +
      `<w:tcMar><w:top w:w="70" w:type="dxa"/><w:bottom w:w="70" w:type="dxa"/><w:left w:w="80" w:type="dxa"/><w:right w:w="80" w:type="dxa"/></w:tcMar>` +
      `</w:tcPr><w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="0" w:after="0"/></w:pPr>` +
      `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:b/><w:color w:val="FFFFFF"/><w:sz w:val="17"/></w:rPr>` +
      `<w:t>${escXml(h)}</w:t></w:r></w:p></w:tc>`
    ).join("");

    const dataRows = rows.map((row, idx) => {
      const fill = idx % 2 === 1 ? "F4F8FB" : "FFFFFF";
      const cells = row.map((val) =>
        `<w:tc><w:tcPr><w:tcW w:w="${colW}" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="${fill}"/>` +
        `<w:tcMar><w:top w:w="60" w:type="dxa"/><w:bottom w:w="60" w:type="dxa"/><w:left w:w="80" w:type="dxa"/><w:right w:w="80" w:type="dxa"/></w:tcMar>` +
        `</w:tcPr><w:p><w:pPr><w:spacing w:before="0" w:after="0"/></w:pPr>` +
        `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:color w:val="212F3D"/><w:sz w:val="17"/></w:rPr>` +
        `<w:t xml:space="preserve">${escXml(String(val))}</w:t></w:r></w:p></w:tc>`
      ).join("");
      return `<w:tr>${cells}</w:tr>`;
    }).join("");

    this.body.push(
      `<w:tbl><w:tblPr><w:tblW w:w="${totalW}" w:type="dxa"/><w:jc w:val="center"/>` +
      `<w:tblBorders><w:top w:val="single" w:sz="8" w:space="0" w:color="1B4F72"/>` +
      `<w:bottom w:val="single" w:sz="8" w:space="0" w:color="1B4F72"/>` +
      `<w:left w:val="single" w:sz="6" w:space="0" w:color="B0BEC5"/>` +
      `<w:right w:val="single" w:sz="6" w:space="0" w:color="B0BEC5"/>` +
      `<w:insideH w:val="single" w:sz="4" w:space="0" w:color="D0D7DE"/>` +
      `<w:insideV w:val="single" w:sz="4" w:space="0" w:color="D0D7DE"/></w:tblBorders></w:tblPr>` +
      `<w:tblGrid>${grid}</w:tblGrid><w:tr><w:trPr><w:tblHeader/></w:trPr>${hdrCells}</w:tr>${dataRows}</w:tbl>` +
      `<w:p><w:pPr><w:spacing w:before="0" w:after="70"/></w:pPr></w:p>`
    );
  }

  addImage(pngPath, caption = null, maxWidthInches = 6.35) {
    if (!fs.existsSync(pngPath)) return;
    const buf = fs.readFileSync(pngPath);
    const { w, h } = readPngSize(buf);
    const aspect = h / w;
    let wIn = maxWidthInches;
    let hIn = wIn * aspect;
    if (hIn > 4.4) {
      hIn = 4.4;
      wIn = hIn / aspect;
    }
    const cx = Math.round(wIn * 914400);
    const cy = Math.round(hIn * 914400);
    const id = this.nextImgId++;
    const rId = `rIdImg${id}`;
    const imgName = `image${id}.png`;
    this.images.push({ id, rId, name: imgName, buf });

    this.body.push(
      `<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="80" w:after="30"/>${caption ? "<w:keepNext/>" : ""}</w:pPr>` +
      `<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0">` +
      `<wp:extent cx="${cx}" cy="${cy}"/><wp:effectExtent l="0" t="0" r="0" b="0"/>` +
      `<wp:docPr id="${id}" name="Picture ${id}"/><wp:cNvGraphicFramePr><a:graphicFrameLocks xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" noChangeAspect="1"/></wp:cNvGraphicFramePr>` +
      `<a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">` +
      `<pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">` +
      `<pic:nvPicPr><pic:cNvPr id="${id}" name="${imgName}"/><pic:cNvPicPr/></pic:nvPicPr>` +
      `<pic:blipFill><a:blip r:embed="${rId}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>` +
      `<pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr>` +
      `</pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>`
    );

    if (caption) {
      this.body.push(
        `<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="0" w:after="100"/></w:pPr>` +
        `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:i/><w:color w:val="566573"/><w:sz w:val="17"/></w:rPr>` +
        `<w:t>${escXml(caption)}</w:t></w:r></w:p>`
      );
    }
  }

  addPageBreak() {
    this.body.push(`<w:p><w:r><w:br w:type="page"/></w:r></w:p>`);
  }

  save(outPath) {
    const contentTypes =
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
      `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">` +
      `<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>` +
      `<Default Extension="xml" ContentType="application/xml"/>` +
      `<Default Extension="png" ContentType="image/png"/>` +
      `<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>` +
      `<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>` +
      `<Override PartName="/word/header1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.header+xml"/>` +
      `<Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/>` +
      `</Types>`;

    const rootRels =
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
      `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
      `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>` +
      `</Relationships>`;

    const docRelsList = [
      `<Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>`,
      `<Relationship Id="rIdHdr" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/header" Target="header1.xml"/>`,
      `<Relationship Id="rIdFtr" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/>`,
      ...this.images.map((im) =>
        `<Relationship Id="${im.rId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/${im.name}"/>`
      )
    ];
    const docRels =
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
      `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${docRelsList.join("")}</Relationships>`;

    const stylesXml =
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
      `<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">` +
      `<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/>` +
      `<w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:sz w:val="20"/><w:color w:val="212F3D"/></w:rPr></w:style>` +
      `</w:styles>`;

    const headerXml =
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
      `<w:hdr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">` +
      `<w:p><w:pPr><w:jc w:val="right"/></w:pPr>` +
      `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:color w:val="566573"/><w:sz w:val="16"/></w:rPr>` +
      `<w:t>${escXml(this.headerText)}</w:t></w:r></w:p></w:hdr>`;

    const footerXml =
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
      `<w:ftr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">` +
      `<w:p><w:pPr><w:jc w:val="center"/></w:pPr>` +
      `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:color w:val="566573"/><w:sz w:val="16"/></w:rPr>` +
      `<w:t xml:space="preserve">ITA0302 Assignment 1 (CO1) – Hitesh C (192524005)   |   Page </w:t></w:r>` +
      `<w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> PAGE </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:t>1</w:t></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r>` +
      `<w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:color w:val="566573"/><w:sz w:val="16"/></w:rPr>` +
      `<w:t xml:space="preserve"> of </w:t></w:r>` +
      `<w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> NUMPAGES </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:t>1</w:t></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r>` +
      `</w:p></w:ftr>`;

    const documentXml =
      `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
      `<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" ` +
      `xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" ` +
      `xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing">` +
      `<w:body>${this.body.join("")}` +
      `<w:sectPr>` +
      `<w:headerReference w:type="default" r:id="rIdHdr"/>` +
      `<w:footerReference w:type="default" r:id="rIdFtr"/>` +
      `<w:pgSz w:w="11906" w:h="16838"/>` +
      `<w:pgMar w:top="936" w:right="1022" w:bottom="936" w:left="1022" w:header="450" w:footer="450" w:gutter="0"/>` +
      `<w:pgBorders w:offsetFrom="page">` +
      `<w:top w:val="single" w:sz="12" w:space="18" w:color="1B4F72"/>` +
      `<w:left w:val="single" w:sz="12" w:space="18" w:color="1B4F72"/>` +
      `<w:bottom w:val="single" w:sz="12" w:space="18" w:color="1B4F72"/>` +
      `<w:right w:val="single" w:sz="12" w:space="18" w:color="1B4F72"/>` +
      `</w:pgBorders></w:sectPr></w:body></w:document>`;

    const entries = [
      { name: "[Content_Types].xml", data: contentTypes },
      { name: "_rels/.rels", data: rootRels },
      { name: "word/_rels/document.xml.rels", data: docRels },
      { name: "word/styles.xml", data: stylesXml },
      { name: "word/header1.xml", data: headerXml },
      { name: "word/footer1.xml", data: footerXml },
      { name: "word/document.xml", data: documentXml },
      ...this.images.map((im) => ({ name: `word/media/${im.name}`, data: im.buf }))
    ];

    fs.writeFileSync(outPath, buildZip(entries));
  }
}
