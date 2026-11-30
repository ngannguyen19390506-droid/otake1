---
name: kokuho-csv
description: Continue the 国保連 請求CSV export work for まるくる (介護 7111/7131, 障害 J111/J121/J611). Use when the user mentions 国保連, 請求CSV, 介護伝送, 実績記録票, 明細書, KS202604, kokuho, the client's sample CSVs, checking production data for billing, or asks to resume this task.
---

# 国保連 請求CSV — resume the work

1. **Read `docs/kokuho-csv/NOTES.md` first.** It holds the requirement, the file→record mapping, verified formulas, the DB gaps, production findings, decisions already made, and open questions. Do not re-derive or re-ask what it already settles. Update it when new facts or decisions come up.
2. The user speaks Vietnamese; reply in Vietnamese, in plain terms, citing evidence (spec page, CSV column, code path, or data count) for every claim or question to the client.

## Inputs (check they exist at repo root; the CSVs are gitignored and must be copied by hand)
- `KS202604 (1).csv` (介護 7111+7131), `介護給付費明細書_202604 (1).csv` (障害 J111+J121), `実績記録票_202604 (1).csv` (障害 J611)
- Spec PDFs at repo root. The 障害 事業所編 is public (URL in NOTES.md §2); download it if needed.

## Tools (`docs/kokuho-csv/tools/`)
- `extract_text.py`: PDF/Excel → text (needs `pymupdf`, `openpyxl`; install to a temp dir if missing).
- `analyze_samples.py <介護> <障害明細> <障害実績>`: structure + totals checks. Use it on the samples and later on our generated output.
- `ro_client.py`: **read-only** production API client.

## Production rules (strict)
- Read only. Use `ro_client.py` only (POST login + whitelisted GETs). Never call write endpoints, and never `GET /admin/recipients/:id` (it runs `update`).
- Credentials only via env vars `MARUKURU_USER` / `MARUKURU_PASS`. Ask the user to set them; never write them to files.
- In Git Bash set `MSYS_NO_PATHCONV=1`.
- Save downloads only under `docs/kokuho-csv/.prod-data/` (gitignored). Print aggregates only (no names, insurance numbers, マイナンバー). Delete `.prod-data/` when done.
- Confirm with the user before touching production at all in a new session.

## Next steps (from NOTES.md §9)
Column mapping table → staging demo (new fields, generator, validator, pre-export error/warning screen) → compare output with the samples via `analyze_samples.py`.
