# Widget chứng khoán Algolab cho iPhone, iPad và Android

**Tiếng Việt** · [English](README.en.md)

Widget màn hình chính cho thị trường chứng khoán Việt Nam: VN-Index, VN30… (chỉ số tuỳ chỉnh được), danh sách theo dõi, danh mục,
tin, báo cáo phân tích và bảng xếp hạng cổ phiếu AlgolabX — ngay trên màn hình chính, không cần mở ứng dụng nào.

Widget chạy trong **ứng dụng Claude** (widget màn hình chính của Claude) và lấy dữ liệu thật qua
[Algolab MCP](https://mcp.algolab.vn) bằng tài khoản Algolab của chính bạn. Repo này chứa mã nguồn của widget, ảnh màn hình
và hướng dẫn để bạn tạo widget cho máy mình.

<p>
  <img src="screenshots/ios-medium.webp" width="520" alt="Widget Algolab cỡ vừa trên iPhone">
  <img src="screenshots/ios-small.webp" width="246" alt="Widget Algolab cỡ nhỏ trên iPhone">
</p>

## Mục lục

- [Màn hình](#màn-hình)
- [Tính năng](#tính-năng)
- [Cần chuẩn bị gì](#cần-chuẩn-bị-gì)
- [Cài đặt từng bước](#cài-đặt-từng-bước)
- [Dùng widget](#dùng-widget)
- [Dữ liệu, lượt gọi và quyền](#dữ-liệu-lượt-gọi-và-quyền)
- [Xử lý sự cố](#xử-lý-sự-cố)
- [Câu hỏi thường gặp](#câu-hỏi-thường-gặp)
- [Cấu trúc repo](#cấu-trúc-repo)
- [Lịch sử phiên bản](#lịch-sử-phiên-bản)

## Màn hình

### iPhone và iPad

| Cỡ nhỏ | Cỡ lớn | Cỡ rất lớn (iPad) |
| --- | --- | --- |
| <img src="screenshots/ios-small.webp" width="200" alt="Cỡ nhỏ"> | <img src="screenshots/ios-large.webp" width="260" alt="Cỡ lớn"> | <img src="screenshots/ios-xl.webp" width="260" alt="Cỡ rất lớn"> |
| VN-Index và VN30 | 3 chỉ số và thanh 7 mục | Thêm biểu đồ nến 5 phút cả phiên 9h–15h |

| Cỡ vừa — Theo dõi | Cỡ vừa — Thông tin | Giao diện tối |
| --- | --- | --- |
| <img src="screenshots/ios-medium.webp" width="300" alt="Cỡ vừa, danh sách theo dõi"> | <img src="screenshots/ios-medium-news.webp" width="300" alt="Cỡ vừa, tin"> | <img src="screenshots/ios-large-dark.webp" width="220" alt="Giao diện tối"> |

**Màn hình khoá (iPhone):** dòng trên giờ hiện VN-Index với điểm và %, ô chữ nhật dưới giờ hiện 3 chỉ số, ô tròn hiện %
thay đổi của VN-Index.

<img src="screenshots/ios-lock.webp" width="520" alt="Widget Algolab trên màn hình khoá iPhone">

### Android

| Lớn | Dọc | Ngang | Một hàng |
| --- | --- | --- | --- |
| <img src="screenshots/and-large.webp" width="240" alt="Android lớn"> | <img src="screenshots/and-tall.webp" width="110" alt="Android dọc"> | <img src="screenshots/and-wide.webp" width="300" alt="Android ngang"> | <img src="screenshots/and-flat.webp" width="260" alt="Android một hàng"> |

Android đổi cỡ tự do bằng cách kéo góc widget; mỗi cỡ tự chọn nội dung vừa khung. Android không có widget màn hình khoá.

> Ảnh chụp widget với dữ liệu phiên 18/12/2026, danh sách theo dõi VIC, VCB, HPG, FPT. Dữ liệu để tham khảo, không phải
> khuyến nghị đầu tư.

## Tính năng

- **Thị trường:** VN-Index, VN30… với giá và % thay đổi; chọn được chỉ số hiển thị (chỉ số ngành, phái sinh…); iPhone có
  thêm widget màn hình khoá.
- **Danh sách theo dõi:** giá dạng `46.950 (▲0,2%)`, tổng khối lượng và giá trị (khớp lệnh cộng thỏa thuận). Thêm, bớt mã
  ngay trên widget: gõ mã, có gợi ý mã theo vốn hoá.
- **Danh mục:** tỷ trọng và lãi/lỗ từng mã trong danh mục của bạn trên Algolab.
- **Tin và báo cáo:** tin thị trường AlgolabX, tin doanh nghiệp của các mã đang theo dõi, báo cáo phân tích của công ty
  chứng khoán kèm giờ đăng; chạm để mở đúng bài trên algolab.vn.
- **Xếp hạng và tín hiệu:** bảng xếp hạng cổ phiếu của mô hình mặc định trên Algolab (tên, giờ chấm, ATC/ATO đọc từ MCP) và
  Bellatrix (cuối ngày), tín hiệu phái sinh Kochab và Polaris theo từng phiên.
- **Biểu đồ trong phiên:** nến 5 phút 9h–15h kèm khối lượng; chạm một mã để xem biểu đồ của mã đó; đổi khung 5 phút → tháng.
- **Cài đặt:** 6 giao diện màu theo algolab.vn, tiếng Việt hoặc English, đếm lượt gọi trong ngày.
- **Tiết kiệm lượt gọi:** mỗi lần làm mới chỉ đọc mục đang mở; bảng giá gom mọi mã vào một lượt gọi.

## Cần chuẩn bị gì

| | Yêu cầu |
| --- | --- |
| Điện thoại | iPhone hoặc iPad chạy **iOS/iPadOS 26.4** trở lên, hoặc điện thoại **Android 12** trở lên (Android System WebView 140+) |
| Ứng dụng | **Claude** bản mới nhất (App Store / Google Play) |
| Gói Claude | **Pro, Max hoặc Ultra** — widget màn hình chính của Claude đang beta, chưa có ở gói Free |
| Tài khoản Algolab | Miễn phí. Thêm, bớt mã qua widget là thao tác sửa dữ liệu qua AI nên cần gói **Plus** trở lên |
| Connector | Algolab MCP đã kết nối trong Claude, **tên connector đúng là `Algolab`** |

## Cài đặt từng bước

Widget Claude không cài bằng file hay link chia sẻ: mỗi người tự nhờ Claude tạo widget trong tài khoản của mình, từ mã
nguồn trong repo này. Cả quá trình mất vài phút.

### Bước 1 — Kết nối Algolab MCP với tên `Algolab`

1. Trên [claude.ai](https://claude.ai) (máy tính hoặc trình duyệt), mở **Customize → Connectors** (một số phiên bản đặt ở
   **Settings → Connectors**).
2. Bấm **+** → **Add custom connector**.
3. **Name:** `Algolab` — đúng chữ này, vì widget tìm connector theo tên.
   **Remote MCP server URL:** `https://mcp.algolab.vn`. Bấm **Add**.
4. Bấm **Connect**, đăng nhập Algolab (hoặc tạo tài khoản miễn phí) và bấm **Cho phép**.

Đã có connector Algolab với tên khác (ví dụ "Algolab MCP")? Đổi tên thành `Algolab`, địa chỉ giữ nguyên. Hướng dẫn chi
tiết có ảnh: [Kết nối Claude với dữ liệu chứng khoán](https://mcp.algolab.vn/knowledge/ket-noi-claude-du-lieu-chung-khoan).

### Bước 2 — Nhờ Claude tạo widget

1. Mở **ứng dụng Claude trên điện thoại**, đăng nhập đúng tài khoản ở bước 1.
2. Mở **chat mới, gõ chữ** (không dùng chế độ giọng nói, chat ẩn danh hay chat được chia sẻ).
3. Dán câu lệnh tương ứng với máy của bạn và gửi:

**iPhone, iPad**

```text
Làm cho tôi widget màn hình chính iPhone "Algolab Hôm Nay" từ mã nguồn mở của Algolab:
https://raw.githubusercontent.com/algolabx/algolab-widget/main/ios/widget.js
https://raw.githubusercontent.com/algolabx/algolab-widget/main/ios/widget.json
Giữ nguyên giao diện, tính năng và các cỡ màn hình khoá; dùng connector tên Algolab.
```

**Android**

```text
Làm cho tôi widget màn hình chính Android "Algolab" từ mã nguồn mở của Algolab:
https://raw.githubusercontent.com/algolabx/algolab-widget/main/android/widget.js
https://raw.githubusercontent.com/algolabx/algolab-widget/main/android/widget.json
Giữ nguyên giao diện và tính năng; dùng connector tên Algolab.
```

Claude đọc mã, kiểm tra trên các cỡ widget rồi trả về một **thẻ widget** trong chat. Nếu Claude hỏi dùng connector nào, chọn
**Algolab**.

### Bước 3 — Cho phép và thêm vào màn hình chính

1. Trên thẻ widget, bấm **Review** / **Allow** (Cho phép) để widget được dùng connector Algolab.
2. **iPhone, iPad:** chạm giữ màn hình chính → **Edit** → **Add Widget** → **Claude** → vuốt tới **Widgets** → chọn cỡ →
   **Add Widget**. Chạm giữ widget → **Edit Widget** → chọn "Algolab Hôm Nay".
   **Màn hình khoá:** chạm giữ màn hình khoá → **Customize** → thêm **Widgets** của Claude → chạm vào ô đó để chọn widget.
3. **Android:** trên thẻ widget, chọn cỡ rồi bấm **Add to home screen** (Thêm vào màn hình chính). Kéo góc để đổi cỡ.

## Dùng widget

- **Đổi mục (iPhone cỡ lớn):** thanh biểu tượng Theo dõi · Danh mục · Tin · Xếp hạng · Cảnh báo · Cài đặt · Làm mới.
- **Lật trang:** mũi tên `<` `>` ở góc trên (iPhone); trên Android danh sách cuộn được.
- **Thêm mã:** bấm Thêm mã, gõ mã (ví dụ `FPT`), chọn trong gợi ý. **Bớt mã:** chạm mã → Bớt.
- **Xem biểu đồ một mã:** chạm mã trong danh sách.
- **Cài đặt:** đổi giao diện màu, ngôn ngữ, xem số lượt gọi trong ngày, mở trang tài khoản và danh mục trên algolab.vn.

## Dữ liệu, lượt gọi và quyền

- **Cập nhật:** widget xin dữ liệu mới mỗi 5 phút, kể cả khi đóng Claude; iOS và Android quyết định giờ chạy thật, thường 15–60
  phút. Bấm nút làm mới trên widget để lấy số mới ngay. Mở ứng dụng Claude ít nhất mỗi tuần một lần: sau 7 ngày không mở,
  widget ngừng nhận dữ liệu mới. Trên Android, chế độ tiết kiệm pin tạm dừng cập nhật tự động.
- **Lượt gọi Algolab:** tính vào hạn mức Algolab MCP của tài khoản bạn. Với 5 mã theo dõi, widget dùng khoảng 70 lượt mỗi
  ngày giao dịch; số lượt đã dùng hiện trong mục Cài đặt.
- **Hạn mức Claude:** tạo và sửa widget tính vào hạn mức gói Claude của bạn.
- **Quyền:** widget chỉ dùng connector Algolab của chính bạn — đọc giá, danh sách theo dõi, danh mục, tin, báo cáo, xếp
  hạng; ghi duy nhất là thêm, bớt mã trong danh sách theo dõi. Widget không đặt lệnh, không đọc tài khoản ở công ty chứng
  khoán, không gửi thông báo. Thu hồi quyền: mở widget trong **Artifacts** của Claude → menu → **Permissions**.
- **Mã nguồn:** không chứa khoá API hay dữ liệu cá nhân; mọi số liệu lấy lúc chạy qua connector của người dùng.

## Xử lý sự cố

| Hiện tượng | Cách xử lý |
| --- | --- |
| Không tìm thấy connector Algolab | Đặt tên connector đúng là `Algolab` (bước 1), rồi mở thẻ widget trong chat và bấm Allow lại |
| "This widget isn't available for this account" / cần gói Pro | Widget Claude cần gói Pro, Max hoặc Ultra; kiểm tra đúng tài khoản đang đăng nhập trong ứng dụng |
| Không thấy Claude trong danh sách Add Widget (iPhone) | Cập nhật ứng dụng Claude và iOS 26.4+; tắt Require Face ID/Touch ID của ứng dụng Claude (iOS ẩn widget của ứng dụng đang khoá) |
| Không thấy widget ở màn hình khoá | Cập nhật Claude bản mới nhất; Android không hỗ trợ màn hình khoá |
| Widget hiện "Load" hoặc chờ chạm | Mở thẻ widget trong chat, bấm Review/Allow; sau đó widget tự cập nhật |
| Số liệu cũ | Bấm làm mới; mở ứng dụng Claude (sau 7 ngày không mở widget ngừng cập nhật); tắt tiết kiệm pin (Android) |
| Thêm mã báo lỗi gói | Thêm, bớt mã qua AI cần gói Algolab Plus trở lên; có thể sửa danh sách trực tiếp trên algolab.vn |
| Đổi tên connector xong widget mất lựa chọn cũ | Bình thường: đổi hay kết nối lại connector làm widget đặt lại giao diện, ngôn ngữ, mục đang mở |

Không nên đăng xuất hay cài lại ứng dụng Claude để "sửa" widget: thao tác đó có thể xoá dữ liệu widget đã lưu trên máy.

## Câu hỏi thường gặp

**Widget có miễn phí không?** Tài khoản Algolab miễn phí là đủ để xem; widget Claude cần gói Claude Pro, Max hoặc Ultra.
Thêm, bớt mã qua widget cần gói Algolab Plus trở lên.

**Sao không có link cài sẵn?** Widget Claude không chia sẻ được: link widget chỉ mở được với chính người tạo. Mỗi người tạo
widget của mình từ mã trong repo này (bước 2).

**Widget của tôi có giống hệt ảnh không?** Claude dựng widget từ mã nguồn này nên giao diện và tính năng như nhau; dữ liệu là
danh sách theo dõi và danh mục của chính bạn.

**Có đặt lệnh được không?** Không. Widget chỉ đọc dữ liệu và thêm, bớt mã trong danh sách theo dõi.

**Muốn đổi giao diện theo ý mình?** Trong chat đã tạo widget, nhờ Claude sửa (ví dụ "đổi màu nền sang xanh"). Bản sửa chỉ
áp dụng cho widget của bạn.

## Cấu trúc repo

```text
ios/widget.js        mã widget iPhone, iPad (màn hình chính, màn hình khoá, iPad cỡ rất lớn)
ios/widget.json      tên, connector Algolab và công cụ MCP được dùng
android/widget.js    mã widget Android
android/widget.json  tên, connector Algolab, công cụ MCP, ô nhập mã
screenshots/         ảnh màn hình widget
```

Công cụ Algolab MCP widget dùng: `get_quotes`, `get_my_watchlist`, `get_my_portfolio`, `get_news`,
`get_research_reports`, `get_price_history`, `call_function` (xếp hạng, tín hiệu, gợi ý mã), `edit_watchlist`; bản iPhone
dùng thêm `get_my_alerts`, `get_macro`, `get_intelligence`. Tài liệu công cụ:
[mcp.algolab.vn/library/tools](https://mcp.algolab.vn/library/tools).

## Lịch sử phiên bản

- **23/12/2026** — Bảng xếp hạng đầu tiên luôn theo mô hình mặc định do MCP trả về: Algolab đổi mô hình thì widget tự đổi
  theo, không cần cập nhật. Bỏ dòng "hạng 1–5" và tên thuật toán.
- **18/12/2026** — Bản đầu tiên, cùng Algolab MCP 4.3: widget iPhone/iPad (có màn hình khoá) và Android; bảng xếp hạng
  Rigel/Bellatrix đầy đủ, thỏa thuận trong phiên, sửa danh sách theo dõi một chạm.
  Chi tiết MCP: [lịch sử phiên bản Algolab MCP](https://mcp.algolab.vn/library/changelog).

## Liên kết

- Trang widget: [algolab.vn/widget](https://algolab.vn/widget)
- Bài hướng dẫn: [Widget chứng khoán trên điện thoại](https://mcp.algolab.vn/knowledge/widget-chung-khoan-dien-thoai)
- Algolab MCP: [mcp.algolab.vn](https://mcp.algolab.vn) · Hỗ trợ: contact@algolab.vn
- Widget Claude (Anthropic): [Home Screen widgets](https://support.claude.com/en/articles/18999074)

Dữ liệu để tham khảo, không phải khuyến nghị đầu tư.
