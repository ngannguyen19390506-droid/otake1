"""Extract text from spec PDFs (Japanese) or the client's Excel so they can be grepped.

Needs: pip install pymupdf openpyxl   (pdftotext from Git for Windows lacks Japanese CMaps)
Usage: python extract_text.py <file.pdf|file.xlsx> <out.txt>
"""
import sys

src, out = sys.argv[1], sys.argv[2]
with open(out, "w", encoding="utf-8") as f:
    if src.lower().endswith(".pdf"):
        import pymupdf
        for i, page in enumerate(pymupdf.open(src)):
            f.write(f"\n=== PAGE {i + 1} ===\n" + page.get_text())
    else:
        import openpyxl
        wb = openpyxl.load_workbook(src, data_only=True)
        for ws in wb.worksheets:
            f.write(f"\n##### SHEET {ws.title}\n")
            for row in ws.iter_rows(values_only=True):
                if any(c is not None for c in row):
                    f.write("\t".join("" if c is None else str(c).replace("\n", " ") for c in row) + "\n")
print("written", out)
