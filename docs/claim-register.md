# Claim register — PBBSmart! homepage (Version 1)

Purpose: record what supports each factual claim on the page (proposal, Table 2.4, "Evidence and illustrations"; test case TC05).
Status values: **Unsupported** = no evidence available to the team · **Owner** = product owner must confirm · **Illustration** = sample content, must be labelled as such · **Capability** = describes what the product does; needs owner confirmation but is not a figure.

Nothing here was verified against the real product. The team only has the public page and repository.

## A. Quantitative and social-proof claims (highest risk)

| # | Claim (as shown) | Location | Evidence in hand | Status | Action |
|---|---|---|---|---|---|
| C01 | "+18,4%" — "rata-rata kenaikan realisasi PAD (YoY)" | Hero stats strip | None. No source, period, region set, or publication permission | **Unsupported** | Owner supplies source, period and permission, otherwise remove (`TODO(A02)` in `index.html`) |
| C02 | "342K+" — "Nomor Objek Pajak aktif dikelola" | Hero stats strip | None | **Unsupported** | Same as C01; clarify whether it is one region or all customers |
| C03 | "Dipercaya oleh banyak kabupaten/kota yang tersebar di Indonesia" | Hero trust badge | None. No customer list or reference permission | **Unsupported** | Owner names regions and permits it, or replace with a factual statement |
| C04 | "H+0 — rekonsiliasi pembayaran bank real-time" and "tanpa jeda H+1" | Hero stats strip, module card, FAQ | None; depends on each bank integration | **Owner** | Confirm which banks support it and under what conditions |
| C05 | "1 klik — cetak e-SPPT massal terjadwal" | Hero stats strip | None | **Owner** | Confirm; "1 klik" and "terjadwal" together may mislead |
| C06 | "dalam hitungan menit" (mass reminder letters) | Module card, receivables | None | **Owner** | Confirm or soften |

## B. Illustrations and sample data

| # | Item | Location | Evidence in hand | Status | Action |
|---|---|---|---|---|---|
| C07 | Map image with NOP/ZNT/NJOP values, "Confidence 97%", "AI Estimated Value" | Hero image (`assets/peta-bidang-*`) | Image is a static illustration; the badge now says "Ilustrasi" (A03) | **Illustration** | Done. Owner may replace with an approved screenshot |
| C08 | Dashboard mock-up with figures such as "Rp 377.000.000 / Rp 500.000.000", "SPPT 2026" and a year filter | "Modul Inti" section | Not labelled as sample data | **Illustration** | Add a visible "Contoh tampilan" label, or replace with an approved screenshot |

## C. Capability claims (FAQ and module descriptions)

| # | Claim | Location | Status | Action |
|---|---|---|---|---|
| C09 | Replaces/modernises SISMIOP; SISMIOP described as isolated on the office local network | FAQ 1, hero | **Capability** | Owner confirms wording about SISMIOP (a government system) |
| C10 | Mass valuation, ZNT boundaries, NIR, NJOP/NJOPTKP/NJKP calculation, rate-change simulation against PAD projection | FAQ 2, module cards | **Capability** | Owner confirms |
| C11 | Individual valuation of special-characteristic objects (toll roads, airports, ports, fuel stations, pipelines, industrial estates, plantations) | FAQ 3 | **Capability** | Owner confirms each object type |
| C12 | Taxpayer web portal: check NOP assessment, download e-SPPT with electronic signature and QR code, request mutation/split/merge/correction/reduction without queuing | FAQ 4 | **Capability** | Owner confirms, especially "tanda tangan elektronik" and "pengurangan" |
| C13 | Receivables module: aging segmentation, fictitious/duplicate NOP detection, priority dashboard, mass reminder letters and "surat paksa", export for field collection | FAQ 5 | **Capability** | Owner confirms |
| C14 | Open API, Host-to-Host integration with BPD banks, Himbara banks, QRIS, e-commerce, payment points; sync with Kementerian ATR/BPN data and regional e-BPHTB | FAQ 6, "Ekosistem" section | **Capability** | Owner confirms each named partner/integration is live, not planned; naming government bodies implies a relationship |
| C15 | "Tanpa disrupsi operasional", "pengalaman layanan digital terbaik bagi warga", "penerimaan daerah yang teramankan" | Contact section | **Unsupported** (superlative / outcome promise) | Soften or remove |

## D. Changes already made because of this register
- A01 name standardised to "PBBSmart!".
- A03 map labelled "Ilustrasi"; alt text describes it as an illustration.
- A04 unsupported structured data (`SearchAction`, `Offer`) removed.
- Hero copy and button label follow the proposal's specification; the claim-heavy hero text ("terpetakan / akurat / tertagih", "Tingkatkan Realisasi PAD") was removed.
- FAQ JSON-LD now generated from the visible FAQ (`npm run check:faq`), so structured data does not contain claims absent from the page. It still contains the capability claims C09–C14 until the owner confirms them.

## E. Rule for publication
Before the revised page is published: C01–C03 are confirmed with evidence or removed; C08 is labelled; owner has answered the confirmations in `docs/pesan-ke-pemilik-produk.md`. Capability claims already existed in Version 0 and are not newly introduced, but remain unverified.
