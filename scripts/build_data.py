import zipfile
import xml.etree.ElementTree as ET
import io
import json
import os

ods_path = r"C:\Users\Coord Planeación\.gemini\antigravity\scratch\incrementos-2027\data\INCREMENTOS_2027.ods"
out_path = r"C:\Users\Coord Planeación\.gemini\antigravity\scratch\incrementos-2027\public\data\contracts.json"
os.makedirs(os.path.dirname(out_path), exist_ok=True)

ns_t = "{urn:oasis:names:tc:opendocument:xmlns:table:1.0}"
ns_o = "{urn:oasis:names:tc:opendocument:xmlns:office:1.0}"
ns_x = "{urn:oasis:names:tc:opendocument:xmlns:text:1.0}"

with zipfile.ZipFile(ods_path) as z:
    xml_data = z.read("content.xml")

contracts = {}
duplicates = 0
skipped = 0

for ev, el in ET.iterparse(io.BytesIO(xml_data), events=("end",)):
    if el.tag == ns_t + "table-row":
        vals = []
        for cell in el.findall(ns_t + "table-cell"):
            rep = int(cell.attrib.get(ns_t + "number-columns-repeated", 1))
            val = cell.attrib.get(ns_o + "value")
            if val is None:
                ps = ["".join(p.itertext()) for p in cell.findall(ns_x + "p")]
                val = " ".join(ps).strip()
            if rep > 1 and not val:
                continue
            vals.extend([val] * min(rep, 4))
        if vals and vals[0] and vals[0] != "IDCONTRATO":
            cid = str(vals[0]).strip().upper()
            if len(vals) >= 4:
                try:
                    cuota = round(float(vals[1]), 2)
                    inc = round(float(vals[2]), 2)
                    final = round(float(vals[3]), 2)
                    if cid in contracts:
                        duplicates += 1
                    contracts[cid] = [
                        int(cuota) if cuota.is_integer() else cuota,
                        int(inc) if inc.is_integer() else inc,
                        int(final) if final.is_integer() else final,
                    ]
                except ValueError:
                    skipped += 1
            else:
                skipped += 1
        el.clear()

with open(out_path, "w", encoding="utf-8") as f:
    json.dump(contracts, f, separators=(",", ":"), ensure_ascii=False)

size_mb = os.path.getsize(out_path) / (1024 * 1024)
print(f"Exported {len(contracts)} unique contracts ({duplicates} duplicates, {skipped} skipped) -> {size_mb:.2f} MB")
