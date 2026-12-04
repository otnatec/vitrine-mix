"""Aplica preços coletados do Mercado Livre em src/data/products.json.

Uso: python scripts/aplicar-precos.py precos.json [AAAA-MM-DD]

precos.json vem de scripts/coletar-precos.js: objeto
  código do link meli.la -> [preço, preço anterior, preço em outros meios, condição, nota, vendidos]
"condição" é "no Pix", "com cupom" ou null.
"""
import json
import re
import sys
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PRODUCTS = ROOT / "src" / "data" / "products.json"


def main():
    data = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    day = sys.argv[2] if len(sys.argv) > 2 else date.today().isoformat()
    products = json.loads(PRODUCTS.read_text(encoding="utf-8-sig"))
    changed, missing = [], []
    for p in products:
        code = p["affiliateLink"].rstrip("/").split("/")[-1]
        row = data.get(code)
        if not row or row[0] is None:
            missing.append(p["name"])
            continue
        now, prev, other, note, rating, sold = row[:6]
        if abs(now - p["priceCurrent"]) > 0.009:
            changed.append((p["name"], p["priceCurrent"], now))
        p["priceCurrent"] = round(now, 2)
        # quando o "preço anterior" é só o preço fora do Pix, não é desconto de verdade
        if prev and other and abs(prev - other) < 0.01:
            prev = None
        p["priceOriginal"] = round(prev, 2) if prev and prev > now else None
        p["priceOther"] = round(other, 2) if other and other > now else None
        p["priceNote"] = note
        if rating:
            p["rating"] = rating
        if sold:
            p["sold"] = sold
        if rating and sold:
            s = f"{sold // 1000} mil" if sold >= 1000 else str(sold)
            p["description"] = re.sub(r"\(nota [\d,]+, mais de [^)]+ vendidos\)",
                                      f"(nota {str(rating).replace('.', ',')}, mais de {s} vendidos)", p["description"])
        p["checkedAt"] = day
    PRODUCTS.write_text(json.dumps(products, ensure_ascii=False, indent=2), encoding="utf-8")
    sys.stdout.reconfigure(encoding="utf-8")
    print(f"{len(changed)} de {len(products)} preços mudaram; {len(missing)} sem dados")
    for name, old, new in sorted(changed, key=lambda c: abs(c[2] - c[1]), reverse=True):
        print(f"  {name}: {old:.2f} -> {new:.2f}")
    for name in missing:
        print("  SEM DADOS:", name)


if __name__ == "__main__":
    main()
