# 国保連 請求CSV出力 — ghi chú tiến độ (handoff)

Cập nhật lần cuối: 2026-11-30. File này là nguồn sự thật để tiếp tục công việc trên máy khác hoặc ở phiên chat mới.

## 1. Yêu cầu của khách (đã chốt)

- Phase 1: まるくる phải **xuất được CSV đúng chuẩn 国保連**. Việc gửi lên 国保連 (ký số, 伝送API) là **khách tự làm**, nằm ngoài phạm vi.
- Gồm 3 file, đối chiếu với 3 file mẫu tháng 2026/04 của khách:

| Tên trong yêu cầu | File mẫu | Nội dung (交換情報識別番号) | 事業所番号 |
|---|---|---|---|
| 介護伝送.csv | `KS202604 (1).csv` | 介護: 7111 (請求書) + 7131 (明細書 訪問介護; record 01 基本 / 02 明細 / 10 集計) | 2371304607 |
| 障害介護給付費明細書 | `介護給付費明細書_202604 (1).csv` | **障害**: J111 (請求書) + J121 (明細書 居宅介護; 01/02/03/04/05) | 2318000961 |
| 障害実績記録票 | `実績記録票_202604 (1).csv` | 障害: J611 (01 基本, 02 明細 = từng lần thăm) | 2318000961 |

- Không cần 7121 (spec 事業所編: 「平成14年2月以降提出不要」). File mẫu cũng không có.

## 2. Tài liệu

| Tài liệu | Ở đâu |
|---|---|
| 介護 事業所編 R6.4, 介護 共通編 R8.6, 障害 共通編 R7.10 | Khách gửi (PDF ở root repo, untracked) |
| **障害 事業所編 R7.10** (layout J111/J121/J611) | Công khai, tải tại https://www.mhlw.go.jp/content/12200000/001565561.pdf (trang: https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000174643_00020.html). Có bản mới hơn 令和8年6月施行分: https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000174643_00025.html |
| Excel `国保連CSV仕様_抽出データ_注釈付き.xlsx` | Khách gửi, AI trích, **chỉ tham khảo**. Sheet J611 chỉ có record 01, thiếu record 02 (spec trang 72 trở đi) |
| `202208_028.pdf` (伝送システム仕様書) | Dùng làm checklist validate: ≥3 record; dòng đầu/giữa/cuối = 1/2/3; control record 12 mục; 事業所番号 khớp; YYYYMM hợp lệ |
| Bảng サービスコード | WAM NET https://www.wam.go.jp/gyoseiShiryou/detail-list?bun=050070020 (chỉ để tra, không import) |
| 3 file CSV mẫu | **Không commit** (dữ liệu cá nhân). Chép tay sang máy khác, đặt ở root repo |

## 3. Format CSV (đã kiểm chứng trên file mẫu)

- Shift_JIS (cp932), CRLF, mọi cột bọc `"`, không có header, tháng xử lý = tháng dịch vụ + 1 (202604 → `202605`).
- Control record **khác nhau**:
  - 介護 có 12 cột: `"1","1","0",<件数>,"711","0","0",<事業所番号>,"0","7",<処理年月>,"0"`
  - 障害 có 11 cột: `"1","1","0",<件数>,"J11"|"J61","0",<事業所番号>,"0","1",<処理年月>,""`
- End record: `"3",<連番>`.
- Số cột theo record trong file mẫu: 7111 = 20; 7131-01 = 58, -02 = 20, -10 = 40; J111-01 = 25, -02 = 16; J121-01 = 37, -02 = 14, -03 = 13, -04 = 35, -05 = 13; J611-01 = 174, -02 = 115 (tính cả 2 cột đầu là 種別 và 連番).

## 4. Công thức (khớp 100% với file mẫu)

- 費用 = floor(単位 × 単価). 単価: 介護 11.05, 障害 10.90.
- 保険請求 = 90% (給付率 90), 利用者負担 = phần còn lại. Có 生活保護 (法別 12) thì 公費 trả phần 10%.
- 処遇改善 là một dòng mã riêng: 介護 `116274` = 単位 × 22.4%; 障害 `115121` = 単位 × 40.2% (theo tỉ lệ tháng 4).
- Mã dịch vụ trong file mẫu: 介護 `111111`(244) `111112`(305) `111211`(387) `116274`; 障害 `111111`(256) `111195`(320) `111215`(320) `111251`(384) `115121`.
- Kiểm chứng tổng: 7131 → 7111 = 485,593 単位; 公費 = 235,632 円; J121 → J111 = 466,046 単位 / 5,079,897 円; người trong J611 = người trong J121 (8).
- **Quy tắc 障害:** số giờ đưa vào 請求 bị cắt theo **契約支給量** (thực tế 45h → nộp 44h; 30h → 29h). Chờ khách xác nhận.

## 5. Hiện trạng DB và code của まるくる

- Mã dịch vụ: `services.service_code` tự sinh `0001…`, không sửa được (backend/app/api/v1/admin/service_api.rb:47). **Cần thêm cột mã 国保連 6 số.** `unit_price` thực chất là 単位数 (đúng với file mẫu).
- 単価 vùng: `system_management_profiles.rate_registration_nursing_care` = 11.05, `rate_registration_disability` = 10.9 (đã đúng).
- 事業所番号: `business_number` có ô nhập (管理メニュー → プロフィール), nhưng **trên prod đang trống**. Cần thêm ô thứ hai cho 障害.
- 処遇改善: bảng `treatment_improvements`, gán theo care plan. Prod hiện là 26.6% / 44.1% (khác file tháng 4). Quyết định: **xuất theo giá trị đang cài**; test tháng 4 thì đặt tạm 22.4 / 40.2 trên staging.
- `insurance_cards.benefit_limit` = 90 với mọi người, thực chất là **給付率**, không phải 区分支給限度額.
- `care_level` lưu dạng 「要介護度1〜5」 → đổi sang mã 21–25.
- 居宅介護支援事業所: chỉ có ô tên. **Cần thêm ô số 10 chữ số** (7131-01 bắt buộc).
- 保有資格 nhân viên: bảng `degrees` (name là chữ tự do). Không có code phân loại 初任者/基礎研修.
- Mỗi lần thăm chỉ có 1 `nurse_id` → 派遣人数 cố định 1.
- 加算 duy nhất là 処遇改善. Ca đêm/sáng sớm là dịch vụ riêng (身体介護1・夜, 身体夜・0.5…).
- Cùng một người có thể có cả `NursingCarePlan` (介護) lẫn `DisabilityCarePlan` (障害).

## 6. Kết quả đối chiếu production tháng 2026/04 (đọc ngày 2026-11-30)

- Lần thăm có ghi chép: 2,727 (19 người). 介護 1,741 lần; 障害 986 lần (file mẫu: 968).
- 介護: 16/18 被保険者番号 trong file mẫu có trên prod; **13/16 khớp chính xác tổng 単位**. 3 người có 単位 trên prod cao hơn file nộp; 3 người có lịch 介護 trên prod nhưng không có trong file nộp.
- 障害: 8 người (khớp). Chỉ **2/8** có 受給者証 trên prod. 1 người thực tế 60h nhưng nộp 53h, chưa rõ lý do.
- 公費: prod có 2 người (生活保護); file mẫu có 8.
- 居宅介護支援事業所番号: 0/28 thẻ bảo hiểm có nhập. 1 thẻ bảo hiểm đã hết hạn (2025-10).
- Nhân viên 障害: 900 lần do người có 介護福祉士; 71 lần do 1 nhân viên chưa nhập 資格; 15 lần chưa gán nhân viên.
- API prod `GET /admin/schedule_dates/by_month` và `by_customer` trả lỗi 500 (lỗi sẵn có).

## 7. Quyết định đã chốt

- Xuất theo dữ liệu trong まるくる. Dữ liệu sai thì khách sửa trên まるくる. Không cố làm khớp với file mẫu ở các chỗ do dữ liệu khác.
- Làm **demo trên staging** (ô nhập mới + nút xuất CSV + màn hình kiểm tra lỗi/cảnh báo) để khách xác nhận, thay vì gửi danh sách câu hỏi dài.
- Kiểm tra trước khi xuất (đề xuất, chờ khách xác nhận):
  - Lần thăm chưa gán nhân viên → **lỗi, không cho xuất**.
  - Nhân viên chưa nhập 資格 → **cảnh báo**, tính 100%.

## 8. Còn chờ khách xác nhận

1. Quy tắc cắt theo 契約支給量 (ví dụ: 契約 44h, thực tế 45h → nộp 44h).
2. Cách xử lý ở mục 7 (chưa gán nhân viên / chưa nhập 資格).
3. (Tùy chọn) Lý do các chỗ lệch ở mục 6, nếu là quy tắc thì phải đưa vào chương trình.

## 9. Bước tiếp theo

1. Viết bảng mapping từng cột (7111 / 7131 / J111 / J121 / J611 ↔ bảng.cột trong DB).
2. Làm demo: migration (mã 国保連, 事業所番号 障害, 居宅介護支援事業所番号), generator + validator, màn hình xuất.
3. Test: dữ liệu tháng 4 trên staging, xuất ra rồi so với 3 file mẫu bằng `tools/analyze_samples.py`.

## 10. Lưu ý an toàn

- Production chỉ được **đọc**. Dùng `tools/ro_client.py` (whitelist GET). **Không gọi** `GET /admin/recipients/:id`, vì handler này có `recipient.update`.
- Không lưu mật khẩu vào file hay chat. Truyền qua biến môi trường `MARUKURU_USER` / `MARUKURU_PASS`.
- API chi tiết nhân viên trả về cả マイナンバー. Không in ra; xóa dữ liệu tải về sau khi phân tích.
- Không commit file CSV mẫu (`.gitignore` đã chặn).
