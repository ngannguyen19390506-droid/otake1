"""Structure + totals check for 国保連 CSV files (sample files or our generated output).

Usage: python analyze_samples.py <介護 CSV> <障害 明細書 CSV> <障害 実績記録票 CSV>
Prints only aggregates (no names / insurance numbers).
"""
import collections
import csv
import io
import sys


def load(path):
    raw = open(path, "rb").read()
    assert raw.endswith(b"\r\n"), f"{path}: last line must end with CRLF"
    return list(csv.reader(io.StringIO(raw.decode("cp932"))))


def structure(name, rows):
    print(f"== {name}: {len(rows)} rows | control={rows[0]} | end={rows[-1]}")
    assert rows[0][0] == "1" and rows[-1][0] == "3" and all(r[0] == "2" for r in rows[1:-1]), "record types 1/2/3"
    assert int(rows[0][3]) == len(rows) - 2, "control record count != data rows"
    c, nf = collections.Counter(), collections.defaultdict(set)
    for r in rows[1:-1]:
        k = (r[2], r[3] if r[2] != "7111" else "-")
        c[k] += 1
        nf[k].add(len(r))
    for k in sorted(c):
        print(f"   {k}: {c[k]} rows, fields {sorted(nf[k])}")


def check_kaigo(rows):
    d = [r for r in rows if r[0] == "2"]
    s10 = [r for r in d if r[2] == "7131" and r[3] == "10"]
    per = collections.Counter()
    for r in d:
        if r[2] == "7131" and r[3] == "02":
            per[r[7]] += int(r[15])
    ok = all(per[r[7]] == int(r[15]) for r in s10)
    total = sum(int(r[15]) for r in s10)
    hoken = [r for r in d if r[2] == "7111" and r[5] == "1"]
    print(f"   介護: persons={len(s10)} detail==集計:{ok} total units={total} 7111 units={hoken[0][9] if hoken else '-'}")


def check_shogai(rows_m, rows_j):
    d = [r for r in rows_m if r[0] == "2"]
    j4 = [r for r in d if r[2] == "J121" and r[3] == "04"]
    per = collections.Counter()
    for r in d:
        if r[2] == "J121" and r[3] == "03":
            per[r[7]] += int(r[11])
    ok = all(per[r[7]] == int(r[11]) for r in j4)
    cost_ok = all(int(r[11]) * int(r[12]) // 1000 == int(r[14]) for r in j4)
    p6 = {r[7] for r in rows_j if r[0] == "2"}
    print(f"   障害: persons={len(j4)} detail==集計:{ok} cost=floor(units*単価):{cost_ok} "
          f"units={sum(int(r[11]) for r in j4)} J611 persons match:{p6 == {r[7] for r in j4}} "
          f"J611 visits={sum(1 for r in rows_j if r[0] == '2' and r[3] == '02')}")


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    k, m, j = (load(p) for p in sys.argv[1:4])
    structure("介護", k); check_kaigo(k)
    structure("障害 明細書", m); structure("障害 実績記録票", j); check_shogai(m, j)
