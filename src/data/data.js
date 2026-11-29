// Ngân Hàng Câu Hỏi Ôn Thi Lập Trình Đa Nền Tảng (Dart & Flutter - DUT)
// 4 Slide Dart của TS. Nguyễn Duy Nhật Viễn (c1-c7) + 15 Chủ đề Flutter Cơ bản & Trọng tâm (c8-c11)
const APP_DATA = {
  "categories": [
    {
      "id": "c1",
      "title": "Slide 1: Giới thiệu Lập trình Đa nền tảng",
      "icon": ""
    },
    {
      "id": "c2",
      "title": "Slide 2 (P1): Nhập môn Dart, Biến, Vào-Ra, Null Safety & Toán tử",
      "icon": ""
    },
    {
      "id": "c3",
      "title": "Slide 2 (P2): Generics, Collections & Điều khiển luồng",
      "icon": ""
    },
    {
      "id": "c4",
      "title": "Slide 2 (P3): Xử lý Ngoại lệ, Hàm & Thư viện Dart",
      "icon": ""
    },
    {
      "id": "c5",
      "title": "Slide 3 (P1): OOP Cơ bản, Đóng gói, Thành viên Đặc biệt & Constructors",
      "icon": ""
    },
    {
      "id": "c6",
      "title": "Slide 3 (P2): Kế thừa, Đa hình, Trừu tượng & OOP Nâng cao",
      "icon": ""
    },
    {
      "id": "c7",
      "title": "Slide 4: Lập trình Bất đồng bộ trong Dart (Future & Stream)",
      "icon": ""
    },
    {
      "id": "c8",
      "title": "Flutter (P1): Bố cục Giao diện, Không gian, Responsive & UX",
      "icon": ""
    },
    {
      "id": "c9",
      "title": "Flutter (P2): Danh sách, Biểu mẫu, Tương tác, Animation & Điều hướng",
      "icon": ""
    },
    {
      "id": "c10",
      "title": "Flutter (P3): Quản lý Trạng thái, Chia sẻ State & Provider",
      "icon": ""
    },
    {
      "id": "c11",
      "title": "Flutter (P4): Bất đồng bộ (StreamBuilder), Isolate (compute) & MVVM",
      "icon": ""
    }
  ],
  "theory": {
    "c1": {
      "title": "Slide 1: Giới thiệu Lập trình Đa nền tảng (Chương 1, P1–P13)",
      "objectives": [
        "Nắm khái niệm Nền tảng (Platform = phần cứng + hệ điều hành) và Lập trình Đa nền tảng (Cross-platform từ một codebase duy nhất)",
        "So sánh 3 phương pháp phát triển ứng dụng: Native, Hybrid (WebView) và Cross-platform",
        "Nắm 3 giai đoạn lịch sử phát triển công nghệ đa nền tảng (Trước 2010, 2010–2017, 2018–nay) và xu thế tương lai",
        "Phân biệt 4 công nghệ đa nền tảng phổ biến: Flutter, React Native, Kotlin Multiplatform và Xamarin / .NET MAUI"
      ],
      "content": "\n<h3>1. Khái niệm Nền tảng &amp; Đa nền tảng (Slide Chương 1, P3)</h3>\n<ul>\n  <li><b>Nền tảng (Platform):</b> Là sự kết hợp giữa <b>phần cứng</b> (kiến trúc máy tính) và <b>phần mềm</b> (hệ điều hành) dùng để chạy ứng dụng. Ví dụ: CPU x86/x64 + Windows/Linux/macOS; Mobile + Android/iOS.</li>\n  <li><b>Đa nền tảng (Cross-platform):</b> Phần mềm hoặc phương pháp cho phép ứng dụng chạy trên nhiều nền tảng khác nhau từ <b>một codebase duy nhất</b>.</li>\n  <li><b>Lợi ích:</b> Tiết kiệm thời gian, chi phí phát triển và đảm bảo tính nhất quán trải nghiệm người dùng.</li>\n  <li><b>Thách thức:</b> Cần được thiết kế/biên dịch phù hợp từng nền tảng; hiệu quả có thể khác nhau do sự khác biệt về API hệ thống.</li>\n</ul>\n\n<h3>2. So sánh 3 phương pháp phát triển ứng dụng (Slide Chương 1, P4)</h3>\n<table class=\"table-data\">\n  <thead>\n    <tr>\n      <th>Đặc điểm</th>\n      <th>Native</th>\n      <th>Hybrid</th>\n      <th>Cross-platform</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><b>Công nghệ</b></td>\n      <td>Java/Kotlin (Android), Swift/Obj-C (iOS)</td>\n      <td>HTML/CSS/JS (chạy qua WebView)</td>\n      <td>Frameworks (React Native, Flutter, Xamarin/.NET MAUI)</td>\n    </tr>\n    <tr>\n      <td><b>Hiệu năng</b></td>\n      <td>Tối ưu, mượt mà</td>\n      <td>Thấp, không mượt</td>\n      <td>Gần Native, tốt hơn nhiều so với Hybrid</td>\n    </tr>\n    <tr>\n      <td><b>Truy cập HW/API</b></td>\n      <td>Toàn diện</td>\n      <td>Hạn chế</td>\n      <td>Tốt</td>\n    </tr>\n    <tr>\n      <td><b>Codebase</b></td>\n      <td>Riêng biệt từng nền tảng</td>\n      <td>Một codebase (Web)</td>\n      <td>Một codebase (Native-like)</td>\n    </tr>\n    <tr>\n      <td><b>Thời gian / Chi phí</b></td>\n      <td>Lâu, Cao</td>\n      <td>Nhanh, Thấp</td>\n      <td>Nhanh, Trung bình</td>\n    </tr>\n    <tr>\n      <td><b>Kinh nghiệm Dev</b></td>\n      <td>Chuyên biệt từng OS</td>\n      <td>Lập trình viên Web</td>\n      <td>Lập trình viên JS / Dart / C#</td>\n    </tr>\n  </tbody>\n</table>\n\n<h3>3. Lịch sử phát triển &amp; Xu thế tương lai (Slide Chương 1, P5–P6)</h3>\n<ul>\n  <li><b>Trước 2010 (Giai đoạn sơ khai):</b> Native chiếm ưu thế (Android: Java; iOS: Obj-C/Swift). Giải pháp đa nền tảng web-based như <b>Adobe AIR</b>, <b>PhoneGap</b> còn hạn chế hiệu năng.</li>\n  <li><b>2010–2017 (Trỗi dậy Hybrid &amp; Cross-platform thế hệ đầu):</b>\n    <ul>\n      <li><b>Hybrid:</b> Cordova, Ionic chạy công nghệ web trong WebView nên hiệu năng chưa cao.</li>\n      <li><b>2011:</b> Xamarin (C#, .NET).</li>\n      <li><b>2015:</b> React Native (JavaScript, UI Native).</li>\n    </ul>\n  </li>\n  <li><b>2018–Nay (Kỷ nguyên Flutter &amp; Multi-device):</b> Ra mắt <b>Flutter 1.0 (2018)</b> của Google dùng Dart với giao diện tùy biến cao, hiệu năng gần Native; mở rộng sang Mobile, Web, Desktop, TV, IoT và hệ thống nhúng.</li>\n  <li><b>Định hướng tương lai:</b> Hiệu năng tiệm cận Native, tích hợp AI/ML và AR/VR, hỗ trợ nhiều thiết bị chuyên dụng, đồng bộ UI/UX linh hoạt (\"Viết mã một lần, triển khai ở mọi nơi\").</li>\n</ul>\n\n<h3>4. Bốn công nghệ đa nền tảng phổ biến (Slide Chương 1, P7–P12)</h3>\n<table class=\"table-data\">\n  <thead>\n    <tr>\n      <th>Tiêu chí</th>\n      <th>Flutter</th>\n      <th>React Native</th>\n      <th>Kotlin Multiplatform</th>\n      <th>Xamarin / .NET MAUI</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><b>Đơn vị phát triển</b></td>\n      <td>Google (mã nguồn mở)</td>\n      <td>Facebook / Meta (mã nguồn mở)</td>\n      <td>JetBrains</td>\n      <td>Microsoft (MAUI kế thừa Xamarin)</td>\n    </tr>\n    <tr>\n      <td><b>Ngôn ngữ chính</b></td>\n      <td>Dart</td>\n      <td>JavaScript / TypeScript (React)</td>\n      <td>Kotlin</td>\n      <td>C# (.NET, XAML)</td>\n    </tr>\n    <tr>\n      <td><b>Đặc trưng nổi bật</b></td>\n      <td>Widget-based, Hot Reload, tùy biến UI cao</td>\n      <td>Component-based, Native Modules, Hot Reload, Expo</td>\n      <td>Chia sẻ logic nghiệp vụ; UI viết Native (không phải UI framework hoàn chỉnh)</td>\n      <td>Tích hợp Visual Studio, XAML khai báo UI, Native API Access, Hot Reload</td>\n    </tr>\n    <tr>\n      <td><b>Hiệu năng</b></td>\n      <td>Cao (native)</td>\n      <td>Trung bình – cao</td>\n      <td>Cao (logic + Native UI)</td>\n      <td>Trung bình – cao</td>\n    </tr>\n    <tr>\n      <td><b>Tái sử dụng mã</b></td>\n      <td>Gần như toàn bộ</td>\n      <td>Lớn (giao diện + logic)</td>\n      <td>Logic (UI riêng từng nền tảng)</td>\n      <td>Gần như toàn bộ</td>\n    </tr>\n    <tr>\n      <td><b>Nền tảng hỗ trợ</b></td>\n      <td>Android, iOS, Web, Desktop (Win/macOS/Linux)</td>\n      <td>Android, iOS (Web qua Expo)</td>\n      <td>Android, iOS, Web (giới hạn), Backend</td>\n      <td>Android, iOS, Windows, macOS</td>\n    </tr>\n    <tr>\n      <td><b>Ứng dụng tiêu biểu</b></td>\n      <td>Google Ads, Alibaba, Reflectly</td>\n      <td>Instagram, Facebook, Airbnb, Discord</td>\n      <td>Netflix, Philips</td>\n      <td>Ứng dụng hệ sinh thái .NET doanh nghiệp</td>\n    </tr>\n  </tbody>\n</table>\n"
    },
    "c2": {
      "title": "Slide 2 (Phần 1): Nhập môn Dart, Biến, Vào-Ra, Null Safety & Toán tử (Chương 2, P3–P38)",
      "objectives": [
        "Nắm lịch sử phát triển Dart (2011–nay), cơ chế JIT/AOT, cài đặt Dart SDK, IDE (VS Code, Android Studio, DartPad) và chương trình main()",
        "Phân biệt cách khai báo biến (var, kiểu tường minh, final, const, late, dynamic), phạm vi biến (toàn cục/cục bộ), cơ chế tham chiếu và 10 kiểu dữ liệu cơ bản",
        "Thành thạo Vào – Ra cơ bản: print() (dart:core), stdout.write()/writeln(), stdin.readLineSync() (dart:io), String Interpolation và int.parse()/double.parse()",
        "Hiểu vững An toàn Null (Null Safety): Non-nullable mặc định, Nullable (Type?) và 3 toán tử xử lý null (?. , ! , ??)",
        "Vận dụng chính xác 4 nhóm toán tử cơ bản: Số học (+ - * / % ~/), Gán (= += -= *= /= ??=), So sánh và Logic"
      ],
      "content": "\n<h3>1. Lịch sử, Đặc điểm, Cài đặt &amp; Chương trình Dart đầu tiên (Slide Chương 2, P3–P12)</h3>\n<ul>\n  <li><b>Lịch sử phát triển:</b>\n    <ul>\n      <li><b>10/2011:</b> Google công bố Dart tại hội nghị <i>Goto Conference</i> (ban đầu hướng tới ngôn ngữ client cho web).</li>\n      <li><b>11/2013:</b> Ra mắt <b>Dart 1.0</b>.</li>\n      <li><b>2015:</b> Google định hướng Dart làm ngôn ngữ chính cho ứng dụng di động với <b>Flutter</b>.</li>\n      <li><b>08/2018:</b> Ra mắt <b>Dart 2.0</b> cải thiện mạnh hiệu năng, độ tin cậy và cú pháp.</li>\n    </ul>\n  </li>\n  <li><b>Đặc điểm nổi bật:</b> Tối ưu cho phát triển UI mượt mà trên Web, Mobile (Android/iOS), Desktop (Windows/macOS/Linux); hỗ trợ biên dịch <b>JIT (Just-In-Time)</b> trên <b>Dart VM</b> khi phát triển (debug nhanh, sửa trực tiếp) và <b>AOT (Ahead-Of-Time)</b> khi phát hành (<code>dart compile exe hello.dart</code> sinh tệp thực thi độc lập).</li>\n  <li><b>Cài đặt SDK &amp; IDE:</b>\n    <ul>\n      <li>Tải tại <code>dart.dev/get-dart</code> (Windows: file <code>.zip</code> hoặc <code>choco install dart-sdk</code>; macOS: <code>brew install dart</code>; Linux: APT/YUM), thêm <code>bin/</code> vào <code>PATH</code> và kiểm tra bằng <code>dart --version</code> (hoặc dùng Dart tích hợp sẵn trong Flutter SDK).</li>\n      <li>IDE phổ biến: <b>VS Code</b> (cài extension Dart &amp; Flutter), <b>Android Studio / IntelliJ IDEA</b>, và <b>DartPad</b> (<code>dartpad.dev</code> — chạy trực tuyến không cần cài đặt).</li>\n    </ul>\n  </li>\n  <li><b>Hàm <code>main()</code> &amp; Lệnh chạy:</b> Mọi chương trình Dart đều bắt đầu thực thi từ <code>main()</code> (không nhận tham số hoặc nhận <code>List&lt;String&gt; args</code>). Chạy bằng <code>dart run hello.dart</code> hoặc <code>dart hello.dart</code>.</li>\n</ul>\n\n<h3>2. Biến &amp; Các kiểu dữ liệu cơ bản (Slide Chương 2, P13–P20)</h3>\n<ul>\n  <li><b>Khai báo biến:</b> Dùng <code>var</code> (tự suy luận kiểu) hoặc khai báo kiểu tường minh (<code>int</code>, <code>String</code>,...).</li>\n  <li><b>Biến không thay đổi:</b>\n    <ul>\n      <li><code>final</code>: chỉ được gán <b>một lần</b> (tại runtime), sau đó không đổi.</li>\n      <li><code>const</code>: <b>hằng số bất biến</b>, phải xác định tại <b>thời điểm biên dịch (compile-time)</b>.</li>\n    </ul>\n  </li>\n  <li><b>Phạm vi &amp; Tham chiếu:</b>\n    <ul>\n      <li><b>Toàn cục:</b> khai báo ngoài hàm, dùng trong toàn chương trình. <b>Cục bộ:</b> khai báo trong hàm/khối lệnh, chỉ tồn tại trong phạm vi đó.</li>\n      <li><b>Tham chiếu:</b> Với đối tượng/danh sách (vd: <code>var a = [1, 2, 3]; var b = a;</code>), biến <code>b</code> trỏ đến <b>cùng vùng nhớ</b> với <code>a</code>, không sao chép dữ liệu.</li>\n    </ul>\n  </li>\n  <li><b><code>late</code> và <code>dynamic</code>:</b>\n    <ul>\n      <li><code>late</code>: khai báo chưa cần khởi tạo ngay, nhưng <b>bắt buộc phải gán trước khi sử dụng</b>.</li>\n      <li><code>dynamic</code>: cho phép biến nhận <b>mọi kiểu dữ liệu trong runtime</b> (vd gán <code>123</code>, rồi <code>\"Dynamic\"</code>, rồi <code>1.12345</code>).</li>\n    </ul>\n  </li>\n  <li><b>10 kiểu dữ liệu cơ bản trong Slide:</b> <code>int</code> (số nguyên 64-bit), <code>double</code> (số thực dấu chấm động 64-bit), <code>num</code> (chứa cả <code>int</code> hoặc <code>double</code>), <code>String</code>, <code>bool</code> (<code>true</code>/<code>false</code>), <code>List</code>, <code>Map</code>, <code>dynamic</code>, <code>Object</code> (đại diện cho bất kỳ đối tượng nào), <code>Function</code> (biến có thể gán hàm).</li>\n</ul>\n\n<h3>3. Vào – Ra cơ bản (Input/Output) (Slide Chương 2, P21–P28)</h3>\n<ul>\n  <li><b>4 dạng I/O:</b> Console I/O, File I/O, Network I/O, Stream I/O. Thư viện chính là <code>dart:io</code> (console, file, network); riêng <code>print()</code> thuộc <code>dart:core</code> (có sẵn không cần import).</li>\n  <li><b>Xuất dữ liệu (Output):</b>\n    <ul>\n      <li><code>print()</code>: in mọi kiểu dữ liệu (kể cả <code>null</code>), <b>tự động thêm ký tự xuống dòng <code>\n</code></b>.</li>\n      <li><code>stdout.write()</code> (<code>dart:io</code>): in <b>không xuống dòng</b>. <code>stdout.writeln()</code>: in và xuống dòng.</li>\n      <li><b>String Interpolation:</b> chèn biến/biểu thức trực tiếp vào chuỗi bằng <code>$ten_bien</code> hoặc <code>${bieu_thuc}</code> (vd: <code>'Birth year: ${2024 - age}'</code>).</li>\n    </ul>\n  </li>\n  <li><b>Nhập dữ liệu (Input):</b>\n    <ul>\n      <li><code>stdin.readLineSync()</code> (<code>dart:io</code>): đọc đồng bộ một dòng từ console (chương trình dừng chờ nhập), trả về kiểu <b><code>String?</code></b> (có thể <code>null</code> nếu EOF).</li>\n      <li><b>Chuyển đổi kiểu:</b> Vì input từ console luôn là chuỗi, cần chuyển đổi bằng <code>int.parse()</code> hoặc <code>double.parse()</code> và đặt trong khối <code>try-catch</code> để tránh lỗi định dạng.</li>\n    </ul>\n  </li>\n</ul>\n\n<h3>4. An toàn Null (Null Safety) (Slide Chương 2, P29–P33)</h3>\n<ul>\n  <li><b>Non-Nullable (Mặc định):</b> Biến không được phép chứa <code>null</code> và phải khởi tạo giá trị khác <code>null</code> trước khi dùng (dùng biến chưa gán sẽ báo lỗi biên dịch).</li>\n  <li><b>Nullable (<code>Type?</code>):</b> Thêm dấu <code>?</code> sau kiểu dữ liệu (vd: <code>String? nullableName;</code> có giá trị mặc định là <code>null</code>).</li>\n  <li><b>3 toán tử xử lý Null trong Slide:</b>\n    <ul>\n      <li><code>?.</code> (<b>Null-aware access</b>): truy cập thuộc tính/phương thức khi đối tượng khác <code>null</code>; nếu <code>null</code> thì trả về <code>null</code> ngay mà không báo lỗi.</li>\n      <li><code>??</code> (<b>If-null operator</b>): cung cấp giá trị mặc định khi vế trái là <code>null</code> (vd: <code>nullableString ?? 'Default'</code>).</li>\n      <li><code>!</code> (<b>Assertion operator</b>): khẳng định với trình biên dịch rằng biến chắc chắn không <code>null</code>; <b>gây lỗi runtime nếu biến thực sự là <code>null</code></b>.</li>\n    </ul>\n  </li>\n</ul>\n\n<h3>5. Các toán tử cơ bản (Slide Chương 2, P34–P38)</h3>\n<ul>\n  <li><b>Số học (Arithmetic):</b> <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code> (<b>chia thực, luôn trả về <code>double</code></b>, vd <code>10 / 3</code> cho <code>3.33...</code>), <code>%</code> (chia lấy dư, <code>10 % 3 == 1</code>), <code>~/</code> (<b>chia lấy nguyên</b>, <code>10 ~/ 3 == 3</code>).</li>\n  <li><b>Gán (Assignment):</b> <code>=</code>, <code>+=</code>, <code>-=</code>, <code>*=</code>, <code>/=</code>, và <b><code>??=</code></b> (chỉ gán giá trị mới nếu biến hiện đang là <code>null</code>, vd <code>name ??= \"Guest\"</code>).</li>\n  <li><b>So sánh (Comparison):</b> <code>==</code>, <code>!=</code>, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>.</li>\n  <li><b>Logic (Logical):</b> <code>&amp;&amp;</code> (Và – AND), <code>||</code> (Hoặc – OR), <code>!</code> (Phủ định – NOT).</li>\n</ul>\n"
    },
    "c3": {
      "title": "Slide 2 (Phần 2): Generics, Collections & Điều khiển luồng (Chương 2, P39–P66)",
      "objectives": [
        "Hiểu khái niệm Kiểu tổng quát (Generics <T>) giúp tái sử dụng mã và đảm bảo an toàn kiểu (type safety)",
        "Phân biệt và sử dụng thành thạo 3 cấu trúc sưu tập: List<E>, Set<E> (cùng union/intersection/difference) và Map<K, V>",
        "Vận dụng Collection Literals nâng cao: Spread (...), Null-aware Spread (...?), Collection-if và Collection-for",
        "Thành thạo cấu trúc điều khiển luồng: if-else, for / for-in, while / do-while, break / continue",
        "Nắm vững quy tắc switch-case trong Dart: không tự fall-through, nhãn continue label, switch trên String/enum và Pattern Matching"
      ],
      "content": "\n<h3>1. Kiểu tổng quát (Generics) (Slide Chương 2, P39–P41)</h3>\n<ul>\n  <li><b>Khái niệm:</b> Generics cho phép định nghĩa lớp, hàm làm việc với nhiều kiểu dữ liệu khác nhau một cách an toàn.</li>\n  <li><b>Ký hiệu:</b> <code>&lt;T&gt;</code>, trong đó <code>T</code> là kiểu giữ chỗ (placeholder), ví dụ <code>class Cache&lt;T&gt;</code> dùng được cho cả <code>Cache&lt;String&gt;()</code> và <code>Cache&lt;int&gt;()</code>.</li>\n  <li><b>Lợi ích:</b> Tái sử dụng mã nguồn và đảm bảo <b>an toàn kiểu (type safety)</b> ngay lúc biên dịch.</li>\n</ul>\n\n<h3>2. Collections: List, Set và Map (Slide Chương 2, P42–P51)</h3>\n<table class=\"table-data\">\n  <thead>\n    <tr>\n      <th>Cấu trúc</th>\n      <th>Đặc điểm cốt lõi</th>\n      <th>Thuộc tính &amp; Phương thức trọng tâm (Slide)</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><b><code>List&lt;E&gt;</code></b></td>\n      <td>Có thứ tự, truy cập theo <b>index từ 0</b>, cho phép <b>phần tử trùng lặp</b>, kích thước động (growable) hoặc cố định (<code>List.filled(3, 0.0)</code>).</td>\n      <td><code>first</code>, <code>last</code>, <code>length</code>; <code>add()</code>, <code>insert()</code>, <code>addAll()</code>, <code>remove()</code>, <code>removeAt()</code>, <code>removeLast()</code>, <code>clear()</code>; duyệt <code>for-in</code>/<code>for</code>/<code>forEach</code>; tìm/biến đổi <code>contains()</code>, <code>indexOf()</code>, <code>where()</code>, <code>map()</code>, <code>fold()</code>.</td>\n    </tr>\n    <tr>\n      <td><b><code>Set&lt;E&gt;</code></b></td>\n      <td>Tập hợp các phần tử <b>duy nhất (không trùng lặp)</b>, không có thứ tự cố định, kiểm tra <code>contains()</code> rất nhanh. Khai báo rỗng: <code>&lt;String&gt;{}</code>.</td>\n      <td><code>add()</code> (bỏ qua nếu trùng), <code>toSet()</code>, <code>toList()</code>, <code>addAll()</code>, <code>removeAll()</code>; phép toán tập hợp: <b><code>union()</code></b> (hợp), <b><code>intersection()</code></b> (giao), <b><code>difference()</code></b> (hiệu).</td>\n    </tr>\n    <tr>\n      <td><b><code>Map&lt;K, V&gt;</code></b></td>\n      <td>Lưu cặp <b>khóa – giá trị (key-value)</b>; mỗi <b>khóa duy nhất</b>, giá trị có thể trùng lặp. Khai báo rỗng: <code>{}</code> (nếu không chỉ rõ kiểu thì <code>{}</code> mặc định là Map).</td>\n      <td>Truy cập <code>scores['Alice']</code>; kiểm tra <code>containsKey()</code>, <code>containsValue()</code>; lấy <code>keys</code>, <code>values</code>, <code>entries</code>; duyệt <code>forEach((k, v) {})</code>; biến đổi <code>map((k, v) =&gt; MapEntry(...))</code>.</td>\n    </tr>\n  </tbody>\n</table>\n\n<h3>3. Collection Literals nâng cao (Slide Chương 2, P52–P57)</h3>\n<ul>\n  <li><b>Spread operator (<code>...</code>):</b> Chèn toàn bộ phần tử từ collection khác vào collection mới (vd: <code>var list2 = [0, ...list1, 4];</code>).</li>\n  <li><b>Null-aware Spread (<code>...?</code>):</b> An toàn khi collection có thể <code>null</code> — nếu <code>null</code> thì bỏ qua không gây lỗi (vd: <code>[0, ...?nullList, 5]</code> cho <code>[0, 5]</code>).</li>\n  <li><b>Collection <code>if</code>:</b> Thêm phần tử theo điều kiện ngay bên trong literal (hỗ trợ cả <code>if (...) ... else ...</code>).</li>\n  <li><b>Collection <code>for</code> &amp; Comprehension:</b> Sinh phần tử bằng vòng lặp trực tiếp trong <code>List</code>, <code>Set</code> hoặc <code>Map</code>, có thể kết hợp với <code>if</code> để lọc điều kiện (vd: <code>[for (int i = 1; i &lt;= 10; i++) if (i % 2 == 0) i * i]</code>).</li>\n</ul>\n\n<h3>4. Điều khiển luồng chương trình (Control Flow) (Slide Chương 2, P58–P66)</h3>\n<ul>\n  <li><b>Rẽ nhánh <code>if-else</code>:</b> Rẽ nhánh dựa trên điều kiện <code>bool</code>.</li>\n  <li><b>Vòng lặp:</b>\n    <ul>\n      <li><code>for</code> cổ điển (lặp số lần xác định) và <code>for-in</code> (duyệt qua phần tử của collection).</li>\n      <li><code>while</code>: kiểm tra điều kiện <b>trước</b> khi chạy thân vòng lặp (có thể chạy 0 lần).</li>\n      <li><code>do-while</code>: luôn thực thi thân vòng lặp <b>ít nhất 1 lần</b>, sau đó mới kiểm tra điều kiện.</li>\n    </ul>\n  </li>\n  <li><b><code>break</code> và <code>continue</code>:</b> <code>break</code> thoát ngay khỏi vòng lặp; <code>continue</code> bỏ qua phần còn lại của lần lặp hiện tại và sang lần lặp kế tiếp.</li>\n  <li><b><code>switch-case</code> &amp; <code>switch</code> nâng cao (P63–P66):</b>\n    <ul>\n      <li>Dart <b>không cho phép tự \"rơi\" (fall-through)</b> ở các case có thân lệnh, <b>trừ khi case đó trống</b> (gộp nhiều case liên tiếp).</li>\n      <li>Muốn nhảy có chủ đích sang case khác, dùng nhãn kết hợp <code>continue label;</code> (vd: <code>continue two;</code>).</li>\n      <li>Hỗ trợ <code>switch</code> trên <code>String</code>, <code>enum</code> và <b>Pattern Matching</b> với điều kiện quan hệ: <code>case &lt; 10:</code>, <code>case &gt;= 10 &amp;&amp; &lt; 20:</code>.</li>\n    </ul>\n  </li>\n</ul>\n"
    },
    "c4": {
      "title": "Slide 2 (Phần 3): Xử lý Ngoại lệ, Hàm & Thư viện Dart (Chương 2, P67–P94)",
      "objectives": [
        "Nhận diện 7 loại ngoại lệ phổ biến trong Dart và biết cách ném ngoại lệ (throw) cũng như tạo Custom Exception (implements Exception)",
        "Sử dụng thành thạo try, on SpecificException, catch (e, stackTrace), khối finally và xử lý ngoại lệ bất đồng bộ (await/try-catch, Future.catchError, Stream.handleError)",
        "Nắm vững 5 Best Practices khi xử lý ngoại lệ (Fail Fast, Specific Exceptions, Meaningful Messages, Don't Catch and Ignore, Resource Management)",
        "Thành thạo Hàm trong Dart: First-class objects, 5 loại tham số, Arrow syntax (=>), Anonymous/Lambda, Closures & Lexical Scope, Higher-Order Functions, Functional Collections và Đệ quy",
        "Hiểu quản lý Thư viện & Package: thư viện có sẵn (dart:core/math/io/async), pub.dev, pubspec.yaml và chiến lược import (as, show, hide, part / part of)"
      ],
      "content": "\n<h3>1. Xử lý Ngoại lệ (Exception Handling) (Slide Chương 2, P67–P80)</h3>\n<ul>\n  <li><b>Khái niệm &amp; Vai trò:</b> Ngoại lệ là sự kiện bất thường xảy ra lúc thực thi làm gián đoạn luồng bình thường. Xử lý ngoại lệ giúp tăng độ tin cậy, đưa ra thông báo rõ ràng, cho phép phục hồi lỗi và dễ debug.</li>\n  <li><b>7 loại ngoại lệ phổ biến trong Slide (P69):</b>\n    <ul>\n      <li><code>FormatException</code>: lỗi định dạng (vd: <code>int.parse('abc')</code>).</li>\n      <li><code>RangeError</code>: truy cập chỉ số ngoài phạm vi của <code>List</code> (vd: <code>numbers[5]</code> khi list chỉ có 3 phần tử).</li>\n      <li><code>ArgumentError</code>: tham số truyền vào không hợp lệ (vd: rút số tiền &lt;= 0).</li>\n      <li><code>StateError</code>: trạng thái đối tượng không hợp lệ (vd: số dư không đủ).</li>\n      <li><code>FileSystemException</code>: lỗi thao tác file/thư mục.</li>\n      <li><code>SocketException</code>: lỗi kết nối mạng.</li>\n      <li><code>TimeoutException</code>: hết thời gian chờ.</li>\n    </ul>\n  </li>\n  <li><b>Ném ngoại lệ &amp; Ngoại lệ tùy chỉnh:</b> Dùng từ khóa <code>throw</code> (có thể ném bất kỳ đối tượng nào nhưng nên dùng <code>Exception</code> hoặc <code>Error</code>). Tạo ngoại lệ riêng bằng cách <code>class InvalidAgeException implements Exception</code> và ghi đè <code>toString()</code>.</li>\n  <li><b>Bắt ngoại lệ &amp; <code>finally</code>:</b>\n    <ul>\n      <li><code>on SpecificException catch (e)</code>: bắt đúng loại ngoại lệ cụ thể.</li>\n      <li><code>catch (e, stackTrace)</code>: bắt mọi ngoại lệ kèm dấu vết ngăn xếp để debug.</li>\n      <li><b><code>finally</code>:</b> <b>luôn được thực thi</b> bất kể có xảy ra ngoại lệ hay không, <b>kể cả khi có <code>return</code> trong <code>try</code> hoặc <code>catch</code></b> — dùng để giải phóng tài nguyên (file, database, socket) tránh memory/resource leak.</li>\n    </ul>\n  </li>\n  <li><b>Ngoại lệ bất đồng bộ (P77–P78):</b> Dùng <code>try-catch</code> bọc lệnh <code>await</code>; dùng <code>Future.catchError()</code> cho chuỗi Future; dùng <code>Stream.handleError()</code> cho Stream.</li>\n  <li><b>5 Best Practices (P79–P80):</b> (1) <b>Fail Fast</b> (phát hiện &amp; báo lỗi sớm nhất), (2) <b>Specific Exceptions</b> (dùng ngoại lệ cụ thể thay vì chung chung), (3) <b>Meaningful Messages</b>, (4) <b>Don't Catch and Ignore</b> (tuyệt đối không để khối <code>catch</code> trống rỗng), (5) <b>Resource Management</b> (luôn dọn tài nguyên trong <code>finally</code>).</li>\n</ul>\n\n<h3>2. Hàm trong Dart (Functions) (Slide Chương 2, P81–P92)</h3>\n<ul>\n  <li><b>First-class objects:</b> Hàm trong Dart có thể gán cho biến (<code>Function calculator = add;</code>), truyền làm tham số cho hàm khác hoặc làm giá trị trả về.</li>\n  <li><b>5 loại tham số (P83):</b>\n    <ol>\n      <li><b>Required Positional:</b> bắt buộc, truyền đúng thứ tự (vd: <code>multiply(int a, int b)</code>).</li>\n      <li><b>Optional Positional:</b> đặt trong ngoặc vuông <code>[...]</code> (vd: <code>greet(String name, [String title = 'Mr'])</code>).</li>\n      <li><b>Named Parameters:</b> đặt trong ngoặc nhọn <code>{...}</code>, truyền theo tên không phụ thuộc thứ tự.</li>\n      <li><b>Required Named:</b> thêm từ khóa <code>required</code> trước tham số đặt tên bắt buộc.</li>\n      <li><b>Default Values:</b> gán giá trị mặc định cho tham số tùy chọn.</li>\n    </ol>\n  </li>\n  <li><b>Arrow syntax (<code>=&gt;</code>) &amp; Lambda:</b> Cú pháp rút gọn cho hàm gồm <b>một biểu thức duy nhất</b>, tự động trả về kết quả biểu thức đó. Hàm ẩn danh (anonymous function) không có tên, hay dùng làm callback cho <code>forEach</code>, <code>map</code>.</li>\n  <li><b>Closures &amp; Lexical Scope (P86):</b> Phạm vi từ vựng (lexical scope) xác định tại thời điểm biên dịch. <b>Closure</b> là hàm có thể truy cập và \"nhớ\" các biến từ phạm vi bên ngoài nơi nó được tạo ra (vd: <code>makeMultiplier(factor)</code>, <code>createCounter()</code> tạo các bộ đếm độc lập).</li>\n  <li><b>Higher-Order Functions (P87–P88):</b> Hàm nhận hàm khác làm tham số (vd: <code>executeOperation(a, b, operation)</code>) hoặc trả về một hàm (vd: <code>createValidator</code>, <code>compose(f, g)</code>).</li>\n  <li><b>Functional Programming với Collections (P89–P90):</b> <code>map()</code> (biến đổi), <code>where()</code> (lọc), <code>fold()</code> / <code>reduce()</code> (tích lũy), <code>forEach()</code> (duyệt thực thi hành động), <code>any()</code> (có ít nhất 1 phần tử thỏa), <code>every()</code> (tất cả phần tử thỏa); hỗ trợ nối chuỗi (<b>method chaining</b>).</li>\n  <li><b>Đệ quy (Recursion) (P91–P92):</b> Hàm gọi lại chính nó (vd: <code>factorial</code>, <code>fibonacci</code>, <code>sumList</code>, <code>binarySearch</code>). <b>Bắt buộc có điều kiện dừng (base case)</b> để tránh lỗi tràn ngăn xếp (<b>stack overflow</b>).</li>\n</ul>\n\n<h3>3. Thư viện &amp; Quản lý Package (Slide Chương 2, P93)</h3>\n<ul>\n  <li><b>Thư viện tích hợp (Built-in):</b> <code>dart:core</code>, <code>dart:math</code>, <code>dart:io</code>, <code>dart:async</code>.</li>\n  <li><b>Quản lý gói:</b> Kho gói chính thức <b><code>pub.dev</code></b> và tệp cấu hình phụ thuộc <b><code>pubspec.yaml</code></b> (import theo dạng <code>package:http/http.dart</code>).</li>\n  <li><b>Chiến lược Import &amp; Tổ chức thư viện:</b>\n    <ul>\n      <li><code>as prefix</code>: đặt tiền tố tránh xung đột tên (vd: <code>import 'dart:math' as math;</code>).</li>\n      <li><code>show</code>: chỉ import một số symbol cụ thể (vd: <code>import 'dart:math' show sin, cos, pi;</code>).</li>\n      <li><code>hide</code>: import tất cả ngoại trừ các symbol chỉ định (vd: <code>import 'dart:math' hide tan;</code>).</li>\n      <li><code>part</code> và <code>part of</code>: chia nhỏ một thư viện lớn thành nhiều tệp nguồn.</li>\n    </ul>\n  </li>\n</ul>\n"
    },
    "c5": {
      "title": "Slide 3 (Phần 1): OOP Cơ bản, Đóng gói, Thành viên Đặc biệt & Constructors (Chương 3, P3–P54)",
      "objectives": [
        "Hiểu khái niệm OOP và 4 nguyên lý cốt lõi (Đóng gói, Kế thừa, Trừu tượng, Đa hình), phân biệt Lớp (Class) và Đối tượng (Object)",
        "Nắm nguyên tắc Đóng gói (Encapsulation), toán tử truy cập chấm (.), từ khóa this và 3 mức quyền truy cập (public, private với dấu _, protected không hỗ trợ trực tiếp)",
        "Phân biệt các thành viên đặc biệt: static, const, final, late (lazy initialization & phá vỡ Circular Dependencies) và Getter / Setter",
        "Phân biệt đầy đủ 7 dạng Constructor trong Slide: Mặc định, Generative, Named, Initializer List, Redirecting, Factory và Constant Constructor",
        "Hiểu Lớp bất biến (Immutable Class) và cơ chế tái sử dụng thể hiện của const constructor (identical == true)"
      ],
      "content": "\n<h3>1. Khái niệm OOP, Lớp &amp; Đối tượng (Slide Chương 3, P3–P16)</h3>\n<ul>\n  <li><b>4 nguyên lý cốt lõi của OOP:</b> <b>Đóng gói (Encapsulation)</b> bảo vệ dữ liệu; <b>Kế thừa (Inheritance)</b> tái sử dụng mã; <b>Trừu tượng (Abstraction)</b> ẩn chi tiết không cần thiết; <b>Đa hình (Polymorphism)</b> xử lý các đối tượng khác nhau qua cùng giao diện/phương thức chung.</li>\n  <li><b>Lớp (Class) &amp; Đối tượng (Object):</b> Lớp là bản thiết kế định nghĩa thuộc tính (trạng thái) và phương thức (hành vi); Đối tượng là một thể hiện cụ thể của lớp (mỗi đối tượng mang trạng thái riêng).</li>\n  <li><b>Truy cập thành viên:</b> Dùng toán tử chấm (<code>.</code>) trên đối tượng để đọc/gán thuộc tính hoặc gọi phương thức; dùng từ khóa <code>this</code> bên trong lớp để tham chiếu đến đối tượng hiện tại.</li>\n</ul>\n\n<h3>2. Đóng gói &amp; Quyền truy cập (Slide Chương 3, P17–P21)</h3>\n<ul>\n  <li><b>Đóng gói (Encapsulation):</b> Bảo vệ dữ liệu nội bộ khỏi bị truy cập/thay đổi trực tiếp từ bên ngoài (vd: <code>BankAccount</code> ẩn <code>_balance</code>, chỉ cho thao tác qua <code>deposit()</code>, <code>withdraw()</code> và getter <code>balance</code>).</li>\n  <li><b>Quyền truy cập trong Dart:</b>\n    <ul>\n      <li><b>Public (mặc định):</b> Truy cập được từ bất kỳ đâu.</li>\n      <li><b>Private (dấu gạch dưới <code>_</code>):</b> Chỉ truy cập được từ bên trong <b>cùng một lớp hoặc cùng một thư viện (file library)</b>.</li>\n      <li><b>Protected:</b> Dart <b>không hỗ trợ trực tiếp</b> từ khóa <code>protected</code> (có thể mô phỏng theo quy ước thư viện/lớp con).</li>\n    </ul>\n  </li>\n</ul>\n\n<h3>3. Các thành viên đặc biệt &amp; Getter/Setter (Slide Chương 3, P22–P33)</h3>\n<ul>\n  <li><b>Thành viên tĩnh (<code>static</code>):</b> Gắn với <b>lớp</b> thay vì từng đối tượng; truy cập trực tiếp qua tên lớp mà không cần tạo thể hiện (vd: <code>MathUtils.pi</code>, <code>MathUtils.square(5.0)</code>).</li>\n  <li><b>Thành viên hằng (<code>static const</code>):</b> Giá trị bất biến suốt vòng đời ứng dụng (vd: <code>Constants.appName</code>).</li>\n  <li><b>Thành viên <code>final</code>:</b> Gán <b>một lần duy nhất</b> khi khởi tạo đối tượng (thường qua constructor), sau đó không thể thay đổi.</li>\n  <li><b>Thành viên <code>late</code> (P29–P31):</b> Trì hoãn khởi tạo (<b>lazy initialization</b> — chỉ khởi tạo ở lần đầu truy cập) cho biến non-nullable khi chưa thể gán ngay lúc khai báo, hoặc để <b>phá vỡ phụ thuộc vòng tròn (Circular Dependencies)</b> giữa các đối tượng. Bắt buộc gán trước khi đọc, nếu không sẽ ném lỗi.</li>\n  <li><b>Getter (<code>get</code>) &amp; Setter (<code>set</code>) (P32–P33):</b> Một phần của tính đóng gói. <b>Getter</b> giúp đọc/tính toán dữ liệu giống thuộc tính chỉ đọc; <b>Setter</b> cho phép kiểm tra tính hợp lệ (validation) trước khi gán (vd: từ chối <code>newAge &lt; 0</code> hoặc <code>newName.isEmpty</code>).</li>\n</ul>\n\n<h3>4. Các loại Phương thức khởi tạo (Constructors) &amp; Lớp bất biến (Slide Chương 3, P34–P54)</h3>\n<table class=\"table-data\">\n  <thead>\n    <tr>\n      <th>Loại Constructor</th>\n      <th>Cú pháp mẫu (Slide)</th>\n      <th>Đặc điểm chính</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td><b>Default (Mặc định)</b></td>\n      <td><code>Animal() { ... }</code></td>\n      <td>Không có tham số; nếu lớp không khai báo constructor nào, Dart tự tạo constructor mặc định không tham số.</td>\n    </tr>\n    <tr>\n      <td><b>Generative (Tổng quát)</b></td>\n      <td><code>Person(this.name, this.age);</code></td>\n      <td>Hàm tạo thông thường, luôn cấp phát bộ nhớ và tạo ra <b>thể hiện mới (new instance)</b>.</td>\n    </tr>\n    <tr>\n      <td><b>Named (Có tên)</b></td>\n      <td><code>Point.origin()</code>, <code>Point.fromJson(json)</code></td>\n      <td>Giải pháp vì <b>Dart không hỗ trợ constructor overloading</b>; cung cấp nhiều cách khởi tạo rõ ràng cho cùng một lớp.</td>\n    </tr>\n    <tr>\n      <td><b>Initializer List</b></td>\n      <td><code>Circle(this.radius) : area = 3.14 * radius * radius;</code></td>\n      <td>Bắt đầu bằng dấu <code>:</code>, chạy <b>trước thân constructor</b>; dùng để khởi tạo biến <code>final</code>, tính giá trị ban đầu hoặc gọi <code>super()</code>.</td>\n    </tr>\n    <tr>\n      <td><b>Redirecting (Chuyển hướng)</b></td>\n      <td><code>Point.origin() : this(0, 0);</code></td>\n      <td>Chuyển hướng lời gọi sang một constructor khác trong cùng lớp bằng <code>this(...)</code> để tái sử dụng logic khởi tạo.</td>\n    </tr>\n    <tr>\n      <td><b>Factory</b></td>\n      <td><code>factory Database() { return _instance ??= Database._internal(); }</code></td>\n      <td>Không bắt buộc tạo mới; có thể trả về thể hiện đã tồn tại (vd: Singleton, <code>identical(db1, db2) == true</code>) hoặc đối tượng tùy điều kiện.</td>\n    </tr>\n    <tr>\n      <td><b>Constant &amp; Immutable Class</b></td>\n      <td><code>const ImmutablePoint(this.x, this.y);</code></td>\n      <td>Tạo đối tượng bất biến (mọi thuộc tính là <code>final</code>). Hai đối tượng <code>const</code> cùng giá trị trỏ về <b>cùng một thể hiện</b> (<code>identical(p1, p2) == true</code>).</td>\n    </tr>\n  </tbody>\n</table>\n"
    },
    "c6": {
      "title": "Slide 3 (Phần 2): Kế thừa, Đa hình, Trừu tượng & OOP Nâng cao (Chương 3, P55–P92)",
      "objectives": [
        "Hiểu Kế thừa đơn (extends, super) và Kế thừa đa cấp (Multilevel Inheritance: Animal -> Dog -> Puppy)",
        "Nắm cơ chế Đa hình (Polymorphism) qua ghi đè phương thức (@override) và phương thức trừu tượng",
        "Phân biệt Lớp trừu tượng (abstract class) với Lớp giao diện (Interface / implements — Dart không cần từ khóa interface riêng)",
        "Vận dụng các kỹ thuật OOP nâng cao: Mixin (with), Extension methods (extension ... on ...), Toán tử Cascade (..), Helper/Utility Class và Enum",
        "Triển khai đúng 3 thành phần của Singleton Pattern, Generic Class (Box<T>) và Factory Class trong Dart"
      ],
      "content": "\n<h3>1. Kế thừa (Inheritance) (Slide Chương 3, P55–P59)</h3>\n<ul>\n  <li><b>Kế thừa đơn (Single Inheritance):</b> Dart chỉ hỗ trợ kế thừa đơn — một lớp con chỉ được <code>extends</code> từ <b>một lớp cha duy nhất</b>. Dùng <code>super(...)</code> trong danh sách khởi tạo để gọi constructor của lớp cha.</li>\n  <li><b>Kế thừa đa cấp (Multilevel Inheritance):</b> Lớp cháu kế thừa lớp con, lớp con kế thừa lớp ông (vd trong slide: <code>Animal</code> → <code>Dog extends Animal</code> → <code>Puppy extends Dog</code>), tạo chuỗi phân cấp kế thừa và ghi đè hành vi theo từng cấp.</li>\n</ul>\n\n<h3>2. Đa hình (Polymorphism) &amp; Trừu tượng (Abstraction) (Slide Chương 3, P60–P71)</h3>\n<ul>\n  <li><b>Đa hình (Polymorphism):</b> Cho phép xử lý các đối tượng thuộc nhiều lớp con khác nhau thông qua cùng kiểu dữ liệu lớp cha/giao diện chung (vd: <code>Shape shape1 = Circle(); shape1.draw();</code>). Dart hỗ trợ đa hình qua <b>ghi đè phương thức (<code>@override</code>)</b> và <b>phương thức trừu tượng</b>.</li>\n  <li><b>Lớp trừu tượng (<code>abstract class</code>):</b> <b>Không thể khởi tạo trực tiếp</b>; có thể chứa thuộc tính, constructor, phương thức thường và <b>phương thức trừu tượng</b> (không có thân hàm, buộc lớp con phải triển khai).</li>\n  <li><b>Lớp giao diện (Interface – <code>implements</code>) (P70–P71):</b> Theo slide, bất kỳ lớp nào trong Dart cũng có thể đóng vai trò một giao diện. Khi lớp con dùng <b><code>implements</code></b> (vd: <code>class Circle implements Drawable</code>), nó <b>bắt buộc phải triển khai lại toàn bộ</b> phương thức của giao diện đó (và có thể <code>implements</code> nhiều giao diện cùng lúc).</li>\n</ul>\n\n<h3>3. Các khái niệm OOP nâng cao trong Dart (Slide Chương 3, P72–P91)</h3>\n<ul>\n  <li><b>Mixin (<code>mixin</code> &amp; <code>with</code>) (P73–P74):</b> Chia sẻ mã nguồn (thuộc tính/phương thức) cho nhiều lớp <b>mà không cần tạo cây kế thừa phức tạp</b>. Một lớp có thể kết hợp nhiều mixin (vd: <code>class Duck with Swimmable, Flyable</code>).</li>\n  <li><b>Extension Methods (<code>extension ... on ...</code>) (P75–P76):</b> Thêm phương thức mới vào một lớp có sẵn (kể cả lớp hệ thống như <code>String</code>) <b>mà không cần sửa mã nguồn gốc hay kế thừa</b> (vd: <code>extension StringExtensions on String { String reverse() ... }</code>).</li>\n  <li><b>Toán tử Cascade (<code>..</code>) (P77–P78):</b> Cho phép gọi nhiều phương thức hoặc gán nhiều thuộc tính liên tiếp trên <b>cùng một đối tượng</b> mà không cần lặp lại tên biến (vd: <code>Person('Alice', 30)..display()..name = 'Bob'..age = 25..display();</code>).</li>\n  <li><b>Helper Class &amp; Utility Class (P79–P82):</b> Nhóm các phương thức tiện ích dùng chung (thường khai báo <b><code>static</code></b>) để gọi trực tiếp không cần tạo đối tượng (vd: <code>MathHelper.sum(5, 10)</code>, <code>StringUtils.reverse('hello')</code>).</li>\n  <li><b>Enum Class (<code>enum</code>) (P83–P84):</b> Định nghĩa tập hợp hằng số có tên (vd: <code>enum Color { red, green, blue }</code>), giảm lỗi giá trị không hợp lệ, phối hợp chặt với <code>switch-case</code> và có thể chứa thuộc tính, phương thức.</li>\n  <li><b>Singleton Pattern (P85–P87):</b> Mẫu thiết kế khởi tạo (<b>Creational Design Pattern</b>) đảm bảo một lớp chỉ có <b>duy nhất một thể hiện</b> và cung cấp điểm truy cập toàn cục (dùng cho cấu hình, log, kết nối DB). Triển khai gồm <b>3 thành phần chính</b>:\n    <ol>\n      <li>Thuộc tính <code>static final</code> giữ thể hiện duy nhất (<code>_instance</code>).</li>\n      <li>Hàm tạo riêng tư (Private Constructor <code>_internal()</code>) ngăn khởi tạo từ bên ngoài.</li>\n      <li>Phương thức truy cập toàn cục — thường là <code>factory</code> constructor trả về <code>_instance</code>.</li>\n    </ol>\n  </li>\n  <li><b>Generic Class (P88–P89):</b> Lớp dùng kiểu tổng quát <code>&lt;T&gt;</code> (vd: <code>class Box&lt;T&gt;</code>) để lưu trữ/xử lý nhiều kiểu dữ liệu mà không cần viết lặp lớp riêng.</li>\n  <li><b>Factory Class (P90–P91):</b> Kiểm soát quá trình khởi tạo thông qua từ khóa <code>factory</code> (ứng dụng trong Singleton, Factory Method, Abstract Factory).</li>\n</ul>\n"
    },
    "c7": {
      "title": "Slide 4: Lập trình Bất đồng bộ trong Dart — Future & Stream (Chương 4, P1–P27)",
      "objectives": [
        "Hiểu 4 lợi ích của lập trình bất đồng bộ và phân biệt 6 khái niệm cơ bản: Future, async, await, Stream, StreamSubscription và Completer",
        "Thành thạo làm việc với Future: Future.delayed, Future.value, async/await, .then(), .catchError(), try-catch và thiết lập Timeouts (.timeout() ném TimeoutException)",
        "Hiểu kiến trúc Stream (Generator -> Stream -> Subscribers) và cách tạo Stream bằng async* / yield",
        "Phân biệt 5 phương thức khởi tạo Stream: Stream.fromIterable, Stream.periodic, StreamController, Stream.value, Stream.empty",
        "Thành thạo StreamController (add, addError, close), quản lý StreamSubscription (listen, onError, onDone, pause, resume, cancel) và Broadcast Stream (.asBroadcastStream())"
      ],
      "content": "\n<h3>1. Tổng quan &amp; 6 khái niệm cơ bản (Slide Chương 4, P3–P5)</h3>\n<ul>\n  <li><b>4 lợi ích của lập trình bất đồng bộ:</b> (1) <b>Cải thiện hiệu suất</b> (chạy nhiều tác vụ đồng thời không làm chậm ứng dụng), (2) <b>Tránh treo/đơ ứng dụng</b> khi tải mạng hoặc đọc/ghi tệp, (3) <b>Cải thiện trải nghiệm người dùng</b> (ứng dụng vẫn phản hồi trong khi chờ), (4) <b>Quản lý tác vụ phức tạp</b> từ nhiều nguồn sự kiện.</li>\n  <li><b>6 khái niệm nền tảng (P5):</b>\n    <ul>\n      <li><b><code>Future</code>:</b> Đại diện cho <b>một giá trị đơn lẻ</b> sẽ có trong tương lai (hoặc lỗi).</li>\n      <li><b><code>async</code>:</b> Đánh dấu hàm là bất đồng bộ; hàm <code>async</code> luôn trả về một <code>Future</code>.</li>\n      <li><b><code>await</code>:</b> Tạm dừng đoạn mã bên trong hàm <code>async</code> cho đến khi <code>Future</code> hoàn thành và trả về kết quả.</li>\n      <li><b><code>Stream</code>:</b> Luồng dữ liệu/sự kiện liên tục phát ra theo thời gian thực.</li>\n      <li><b><code>StreamSubscription</code>:</b> Đối tượng đại diện cho lượt đăng ký lắng nghe <code>Stream</code>, cho phép tạm dừng, tiếp tục hoặc hủy đăng ký.</li>\n      <li><b><code>Completer</code>:</b> Cho phép tự tạo một <code>Future</code> và chủ động hoàn thành nó sau này (hữu ích khi bọc mã không phải bất đồng bộ thành <code>Future</code>).</li>\n    </ul>\n  </li>\n</ul>\n\n<h3>2. Làm việc với Future &amp; Timeouts (Slide Chương 4, P6–P11)</h3>\n<ul>\n  <li><b>Khởi tạo Future:</b> Dùng <code>Future.delayed(Duration(...))</code>, <code>Future.value(...)</code> hoặc tự định nghĩa hàm <code>async</code> trả về <code>Future&lt;T&gt;</code>.</li>\n  <li><b>Xử lý kết quả &amp; lỗi:</b>\n    <ul>\n      <li>Dùng <code>async</code> / <code>await</code> kết hợp khối <code>try-catch</code> (cú pháp rõ ràng, giống mã đồng bộ).</li>\n      <li>Hoặc dùng chuỗi callback <code>.then()</code> (khi thành công) và <code>.catchError()</code> (khi có lỗi).</li>\n    </ul>\n  </li>\n  <li><b>Timeouts (P10–P11):</b> Thiết lập thời gian chờ tối đa bằng <code>future.timeout(Duration(seconds: 2))</code>. Nếu tác vụ không kịp hoàn thành trong khoảng thời gian quy định, nó sẽ bị hủy và ném ra ngoại lệ <b><code>TimeoutException</code></b>.</li>\n</ul>\n\n<h3>3. Luồng dữ liệu — Stream (Slide Chương 4, P12–P19)</h3>\n<ul>\n  <li><b>Mô hình 3 thành phần (P14):</b>\n    <ul>\n      <li><b>Generator:</b> Tạo dữ liệu mới liên tục và đẩy vào Stream.</li>\n      <li><b>Stream:</b> Kênh/luồng truyền dẫn chuỗi sự kiện theo thời gian.</li>\n      <li><b>Subscribers (sinks):</b> Đối tượng gọi <code>listen()</code> để nhận thông báo mỗi khi có dữ liệu mới.</li>\n    </ul>\n  </li>\n  <li><b>Hàm sinh luồng (<code>async*</code> và <code>yield</code>) (P15):</b> Đánh dấu hàm bằng <code>async*</code> để trả về <code>Stream&lt;T&gt;</code> và dùng từ khóa <code>yield</code> để phát từng giá trị ra luồng.</li>\n  <li><b>Lắng nghe Stream &amp; Quản lý <code>StreamSubscription</code> (P16–P17):</b>\n    <ul>\n      <li>Gọi <code>stream.listen(onData, onError: ..., onDone: ...)</code> để xử lý dữ liệu, lỗi và sự kiện hoàn tất.</li>\n      <li>Điều khiển bằng <code>StreamSubscription</code>: <code>pause()</code> (tạm dừng), <code>resume()</code> (tiếp tục) và <code>cancel()</code> (hủy đăng ký lắng nghe để tránh rò rỉ bộ nhớ).</li>\n    </ul>\n  </li>\n  <li><b>5 phương thức khởi tạo Stream trong Slide (P18–P19):</b>\n    <ul>\n      <li><code>Stream.fromIterable([1, 2, 3])</code>: tạo từ một <code>Iterable</code> (như <code>List</code>).</li>\n      <li><code>Stream.periodic(Duration(seconds: 1), (count) =&gt; count + 1)</code>: phát giá trị định kỳ theo chu kỳ (thường kết hợp <code>.take(n)</code> để giới hạn số lần).</li>\n      <li><code>StreamController</code>: tạo Stream tùy chỉnh chủ động phát sự kiện.</li>\n      <li><code>Stream.value(42)</code>: phát một giá trị duy nhất rồi đóng.</li>\n      <li><code>Stream.empty()</code>: tạo Stream rỗng không phát giá trị nào.</li>\n    </ul>\n  </li>\n</ul>\n\n<h3>4. StreamController &amp; Broadcast Stream (Slide Chương 4, P20–P26)</h3>\n<ul>\n  <li><b><code>StreamController&lt;T&gt;</code> (<code>dart:async</code>):</b>\n    <ul>\n      <li><code>controller.stream</code>: cung cấp Stream để các subscriber lắng nghe.</li>\n      <li><code>controller.add(value)</code>: thêm/phát dữ liệu mới vào Stream.</li>\n      <li><code>controller.addError(err)</code>: phát ra lỗi cho callback <code>onError</code>.</li>\n      <li><code>controller.close()</code>: kết thúc Stream (kích hoạt callback <code>onDone</code>).</li>\n    </ul>\n  </li>\n  <li><b>Nhiều Subscribers &amp; Broadcast Stream (P22–P26):</b> Stream mặc định của <code>StreamController</code> chỉ cho phép một listener (single-subscription). Để đăng ký <b>nhiều Subscribers cùng lắng nghe một Stream</b>, chuyển sang Broadcast Stream bằng <b><code>controller.stream.asBroadcastStream()</code></b> (mỗi subscriber nhận đủ dữ liệu và xử lý độc lập).</li>\n</ul>\n"
    },
    "c8": {
      "title": "Flutter (Phần 1): Bố cục Giao diện, Không gian, Responsive & UX",
      "objectives": [
        "Nắm Widget Tree, nguyên tắc xây dựng giao diện theo thành phần và vai trò của StatelessWidget, StatefulWidget, Container, Padding, SizedBox, Row, Column",
        "Hiểu Main Axis, Cross Axis, căn chỉnh, Expanded, Flexible, Stack/Positioned và cách xử lý lỗi Overflow",
        "Phân biệt Responsive và Adaptive UI, cách dùng MediaQuery, LayoutBuilder và Breakpoints",
        "Nắm tổng quan Material Design vs Cupertino, Scaffold, AppBar, Theme, Typography, màu sắc và nguyên tắc UX/khả năng tiếp cận cơ bản"
      ],
      "content": "\n<h3>1. Cơ sở thiết kế bố cục giao diện trong Flutter</h3>\n<ul>\n  <li><b>Widget Tree &amp; Tư duy thành phần:</b> Mọi thành phần giao diện trong Flutter (chữ, nút, khoảng trắng, bố cục) đều là Widget được lồng ghép tạo thành <b>Widget Tree</b>. Chia giao diện lớn thành các widget con nhỏ giúp dễ đọc, dễ bảo trì và <b>tái sử dụng</b>.</li>\n  <li><b><code>StatelessWidget</code> vs <code>StatefulWidget</code>:</b> <code>StatelessWidget</code> dùng cho phần giao diện tĩnh không tự thay đổi trạng thái bên trong; <code>StatefulWidget</code> dùng khi widget cần lưu giữ và thay đổi trạng thái theo tương tác hoặc dữ liệu.</li>\n  <li><b>Các widget bố cục nền tảng:</b>\n    <ul>\n      <li><code>Row</code> (xếp con theo hàng ngang) và <code>Column</code> (xếp con theo cột dọc).</li>\n      <li><code>Container</code>: khung đa năng hỗ trợ màu nền, viền, bo góc, kích thước, padding/margin.</li>\n      <li><code>Padding</code>: tạo khoảng đệm bên trong quanh widget con.</li>\n      <li><code>SizedBox</code>: đặt kích thước cố định hoặc tạo khoảng trống (spacing) gọn nhẹ giữa các phần tử.</li>\n    </ul>\n  </li>\n</ul>\n\n<h3>2. Tổ chức bố cục linh hoạt &amp; Xử lý không gian</h3>\n<ul>\n  <li><b>Main Axis &amp; Cross Axis:</b>\n    <ul>\n      <li>Với <code>Row</code>: Main Axis là <b>trục ngang</b>, Cross Axis là <b>trục dọc</b>.</li>\n      <li>Với <code>Column</code>: Main Axis là <b>trục dọc</b>, Cross Axis là <b>trục ngang</b>.</li>\n      <li>Căn chỉnh qua <code>mainAxisAlignment</code> và <code>crossAxisAlignment</code>.</li>\n    </ul>\n  </li>\n  <li><b><code>Expanded</code> và <code>Flexible</code>:</b> Dùng bên trong <code>Row</code>/<code>Column</code> để chia không gian còn lại theo tỷ lệ <code>flex</code>. <code>Expanded</code> buộc widget con chiếm hết phần không gian được cấp; <code>Flexible</code> cho phép widget con nhỏ hơn hoặc tối đa bằng phần không gian được cấp.</li>\n  <li><b><code>Stack</code> và <code>Positioned</code>:</b> <code>Stack</code> xếp chồng các widget lên nhau theo chiều sâu; <code>Positioned</code> định vị chính xác widget con theo các cạnh (<code>top</code>, <code>bottom</code>, <code>left</code>, <code>right</code>).</li>\n  <li><b>Lỗi Overflow &amp; Cách xử lý:</b> Xảy ra khi nội dung vượt quá kích thước khả dụng của <code>Row</code>/<code>Column</code> hoặc khi bàn phím ảo đẩy lên. Khắc phục bằng cách bọc con bằng <code>Expanded</code>/<code>Flexible</code>, dùng <code>Wrap</code> để tự xuống dòng, hoặc bọc bố cục bằng <code>SingleChildScrollView</code> / <code>ListView</code>.</li>\n</ul>\n\n<h3>3. Responsive và Adaptive UI</h3>\n<ul>\n  <li><b>Responsive Design:</b> Tự động điều chỉnh bố cục, kích thước và tỷ lệ hiển thị linh hoạt theo độ rộng/cao màn hình (điện thoại, máy tính bảng, desktop).</li>\n  <li><b>Adaptive Design:</b> Thích nghi hành vi, điều hướng và phương thức nhập liệu (cảm ứng, chuột, bàn phím) cũng như chuẩn giao diện từng hệ điều hành (Android, iOS, Desktop).</li>\n  <li><b>Công cụ cốt lõi:</b>\n    <ul>\n      <li><code>MediaQuery</code>: lấy thông tin toàn màn hình (kích thước, hướng xoay, vùng an toàn, cỡ chữ).</li>\n      <li><code>LayoutBuilder</code>: cung cấp ràng buộc kích thước thực tế (<code>BoxConstraints</code>) của widget cha chứa nó.</li>\n      <li><b>Breakpoint:</b> các mốc độ rộng (ví dụ Mobile &lt; 600px, Tablet 600–1024px, Desktop &gt; 1024px) để đổi số cột hoặc kiểu điều hướng.</li>\n    </ul>\n  </li>\n</ul>\n\n<h3>4. Thiết kế giao diện đa phong cách &amp; Nguyên tắc UX</h3>\n<ul>\n  <li><b>Material Design vs Cupertino:</b> Material là hệ thống thiết kế của Google (mặc định trên Android, dùng <code>MaterialApp</code>, <code>Scaffold</code>); Cupertino mô phỏng phong cách iOS (<code>CupertinoApp</code>, <code>CupertinoNavigationBar</code>).</li>\n  <li><b>Khung màn hình &amp; Chủ đề:</b> <code>Scaffold</code> cung cấp cấu trúc chuẩn (<code>AppBar</code>, <code>body</code>, <code>floatingActionButton</code>, <code>bottomNavigationBar</code>); <code>ThemeData</code> quản lý tập trung bảng màu (<code>ColorScheme</code>) và kiểu chữ (<code>TextTheme</code> / Typography).</li>\n  <li><b>Nguyên tắc UX &amp; Tiếp cận cơ bản:</b> Duy trì tính nhất quán (consistency), cung cấp phản hồi trực quan khi chạm/tải dữ liệu, đảm bảo độ tương phản màu – cỡ chữ dễ đọc và kích thước vùng chạm đủ lớn (hỗ trợ nhãn ngữ nghĩa <code>Semantics</code> khi cần).</li>\n</ul>\n"
    },
    "c9": {
      "title": "Flutter (Phần 2): Danh sách, Biểu mẫu, Tương tác, Animation & Điều hướng",
      "objectives": [
        "Phân biệt SingleChildScrollView, ListView, ListView.builder, GridView; hiểu lazy loading, cuộn lồng nhau và xử lý danh sách rỗng",
        "Sử dụng Form, GlobalKey<FormState>, TextField, TextFormField, validator, TextEditingController và FocusNode",
        "Phân biệt sự kiện tương tác (callback, onPressed, onTap, GestureDetector, InkWell) với nơi lưu giữ trạng thái",
        "Nắm cơ bản về Implicit Animation (AnimatedContainer), AnimationController, quản lý tài nguyên (dispose) và tác động UX",
        "Thành thạo điều hướng với Navigator (push/pop), truyền tham số, Named routes và tổng quan Router API"
      ],
      "content": "\n<h3>1. Danh sách, lưới dữ liệu và cuộn</h3>\n<ul>\n  <li><b><code>SingleChildScrollView</code>:</b> Dùng cho bố cục ngắn có thể cuộn (như màn hình biểu mẫu) khi nội dung vượt chiều cao màn hình.</li>\n  <li><b><code>ListView</code> vs <code>ListView.builder</code>:</b> <code>ListView(children: [...])</code> dựng toàn bộ phần tử ngay lập tức (chỉ hợp danh sách ít phần tử); <b><code>ListView.builder</code></b> áp dụng <b>lazy loading</b> ở mức giao diện — chỉ dựng các mục đang hiển thị trên màn hình, giúp mượt mà với danh sách dài.</li>\n  <li><b><code>GridView</code>:</b> Hiển thị dữ liệu dạng lưới nhiều cột (dùng <code>GridView.builder</code> cho dữ liệu lớn).</li>\n  <li><b>Cuộn lồng nhau &amp; Trạng thái rỗng:</b> Khi đặt danh sách bên trong vùng cuộn khác cần chú ý ràng buộc kích thước và chính sách cuộn (<code>shrinkWrap</code>, <code>NeverScrollableScrollPhysics</code> hoặc ưu tiên thiết kế một vùng cuộn duy nhất để giữ hiệu năng). Luôn xử lý trạng thái <b>danh sách rỗng (Empty State)</b> bằng thông báo rõ ràng thay vì màn hình trắng.</li>\n</ul>\n\n<h3>2. Biểu mẫu và kiểm tra dữ liệu đầu vào</h3>\n<ul>\n  <li><b><code>TextField</code> vs <code>TextFormField</code>:</b> <code>TextField</code> là ô nhập văn bản độc lập; <code>TextFormField</code> tích hợp sẵn với <code>Form</code> để hỗ trợ kiểm tra hợp lệ (<code>validator</code>).</li>\n  <li><b><code>Form</code> &amp; <code>GlobalKey&lt;FormState&gt;</code>:</b> Nhóm nhiều trường nhập và kiểm tra đồng loạt bằng <code>_formKey.currentState!.validate()</code>. Hàm <code>validator</code> trả về chuỗi thông báo lỗi nếu sai, hoặc <code>null</code> nếu hợp lệ.</li>\n  <li><b>Quản lý <code>TextEditingController</code> &amp; <code>FocusNode</code>:</b> Controller đọc/ghi nội dung ô nhập; FocusNode điều khiển tiêu điểm bàn phím. Cả hai <b>cần được gọi <code>dispose()</code></b> trong <code>State.dispose()</code> để tránh rò rỉ bộ nhớ.</li>\n  <li><b>Nguyên tắc kiểm tra dữ liệu:</b> Kiểm tra rõ ràng, hiển thị thông báo lỗi cụ thể ngay dưới trường sai và phản hồi kịp thời khi người dùng nhập/gửi biểu mẫu.</li>\n</ul>\n\n<h3>3. Sự kiện và tương tác người dùng</h3>\n<ul>\n  <li><b>Callback tương tác:</b> Các nút chuẩn cung cấp <code>onPressed</code> (như <code>ElevatedButton</code>); các phần tử tùy biến bắt thao tác chạm qua <code>onTap</code>.</li>\n  <li><b><code>GestureDetector</code> vs <code>InkWell</code>:</b> <code>GestureDetector</code> bắt đa dạng cử chỉ (chạm, chạm đúp, nhấn giữ, kéo) nhưng không có hiệu ứng thị giác; <code>InkWell</code> cung cấp thêm <b>hiệu ứng gợn sóng (ripple)</b> chuẩn Material để phản hồi rõ ràng cho người dùng.</li>\n  <li><b>Tách sự kiện với trạng thái:</b> Widget con nhận callback (vd <code>VoidCallback onTap</code>) chỉ báo sự kiện lên widget giữ trạng thái; nơi giữ state mới cập nhật dữ liệu và gọi <code>setState()</code> để dựng lại giao diện.</li>\n</ul>\n\n<h3>4. Animation và cử chỉ nâng cao</h3>\n<ul>\n  <li><b>Implicit Animation:</b> Tự động tạo chuyển động mượt mỗi khi thuộc tính thay đổi (vd <code>AnimatedContainer</code>, <code>AnimatedOpacity</code>) — chỉ cần cung cấp <code>duration</code>, không cần tự quản lý controller.</li>\n  <li><b><code>AnimationController</code> &amp; Quản lý tài nguyên:</b> Dùng khi cần kiểm soát chi tiết (chạy, dừng, lặp, đảo ngược) kết hợp với các transition cơ bản. Bắt buộc gọi <b><code>controller.dispose()</code></b> khi widget bị hủy để giải phóng tài nguyên.</li>\n  <li><b>Cử chỉ &amp; Tác động UX:</b> Animation nên ngắn gọn, có mục đích rõ ràng (dẫn hướng sự chú ý, phản hồi cử chỉ vuốt/chạm), tránh lạm dụng chuyển động quá dài gây chậm hoặc rối mắt.</li>\n</ul>\n\n<h3>5. Điều hướng và quản lý luồng màn hình</h3>\n<ul>\n  <li><b><code>Navigator</code> &amp; Route:</b> Quản lý màn hình theo cơ chế ngăn xếp (stack): <code>Navigator.push()</code> để mở màn hình mới, <code>Navigator.pop()</code> để quay lại màn hình trước.</li>\n  <li><b>Truyền và nhận tham số:</b> Truyền dữ liệu qua constructor của màn hình đích (hoặc <code>arguments</code>); nhận dữ liệu trả về bằng <code>await Navigator.push(...)</code> kết hợp <code>Navigator.pop(context, result)</code>.</li>\n  <li><b>Named Routes &amp; Router API:</b> Named routes đặt tên chuỗi cho đường dẫn (vd <code>'/detail'</code>); khi ứng dụng có luồng phức tạp (deep link, đồng bộ URL trên Web, điều hướng lồng nhau), sử dụng <b>Router API</b> (hoặc gói như <code>go_router</code>).</li>\n</ul>\n"
    },
    "c10": {
      "title": "Flutter (Phần 3): Quản lý Trạng thái, Chia sẻ State & Provider",
      "objectives": [
        "Hiểu khái niệm State, mối quan hệ UI = f(State), vòng đời cơ bản của State và cơ chế setState()",
        "Phân biệt trạng thái cục bộ (local/ephemeral state) với trạng thái cần chia sẻ (shared/app state)",
        "Hiểu truyền dữ liệu qua constructor/callback, vấn đề prop drilling và các cơ chế chia sẻ (InheritedWidget, ValueNotifier, ChangeNotifier)",
        "Thành thạo quản lý trạng thái với Provider: ChangeNotifier, notifyListeners(), ChangeNotifierProvider, Consumer, context.watch() và context.read()"
      ],
      "content": "\n<h3>1. Cơ sở quản lý trạng thái và cập nhật giao diện</h3>\n<ul>\n  <li><b>State &amp; Giao diện:</b> <b>State</b> là dữ liệu có thể thay đổi theo thời gian và quyết định giao diện hiển thị (triết lý <code>UI = f(State)</code>). Khi state đổi, Flutter gọi lại <code>build()</code> để vẽ giao diện mới.</li>\n  <li><b><code>StatelessWidget</code> vs <code>StatefulWidget</code> &amp; Vòng đời <code>State</code>:</b>\n    <ul>\n      <li><code>initState()</code>: chạy một lần khi tạo <code>State</code> (khởi tạo dữ liệu, controller, lắng nghe ban đầu).</li>\n      <li><code>build()</code>: dựng giao diện, chạy lại mỗi khi <code>setState()</code> được gọi hoặc cấu hình thay đổi.</li>\n      <li><code>dispose()</code>: chạy một lần trước khi hủy <code>State</code> để dọn dẹp tài nguyên.</li>\n    </ul>\n  </li>\n  <li><b><code>setState()</code>:</b> Thông báo cho Flutter biết trạng thái nội bộ đã thay đổi để lên lịch chạy lại <code>build()</code>.</li>\n  <li><b>Trạng thái cục bộ vs Trạng thái chia sẻ:</b> Trạng thái chỉ dùng trong 1 widget (vd tab đang chọn, trạng thái hiện/ẩn mật khẩu) nên giữ cục bộ bằng <code>setState()</code>; trạng thái nhiều màn hình cùng dùng (vd giỏ hàng, thông tin đăng nhập, theme) cần được chia sẻ.</li>\n</ul>\n\n<h3>2. Chia sẻ trạng thái giữa các widget</h3>\n<ul>\n  <li><b>Constructor &amp; Callback:</b> Widget cha truyền dữ liệu xuống con qua constructor và nhận thay đổi từ con qua hàm callback.</li>\n  <li><b>Vấn đề Prop Drilling:</b> Khi cây widget sâu, việc truyền dữ liệu/callback qua nhiều tầng widget trung gian không thực sự dùng đến dữ liệu đó làm mã rườm rà, khó bảo trì.</li>\n  <li><b>Nguyên tắc xác định nơi sở hữu trạng thái:</b> Đặt trạng thái tại <b>widget cha chung gần nhất</b> của các widget cần dùng (Lifting State Up), hoặc đưa ra tầng quản lý trạng thái dùng chung nếu cần truy cập rộng khắp ứng dụng.</li>\n  <li><b>Các cơ chế chia sẻ phổ biến trong Flutter:</b>\n    <ul>\n      <li><code>InheritedWidget</code>: cơ chế nền tảng của Flutter cho phép các widget con bên dưới truy cập dữ liệu từ trên xuống mà không phải truyền thủ công qua từng tầng.</li>\n      <li><code>ValueNotifier</code>: lưu một giá trị đơn giản và tự thông báo tới listener (thường dùng với <code>ValueListenableBuilder</code>) khi giá trị đổi.</li>\n      <li><code>ChangeNotifier</code>: lớp quản lý trạng thái phức tạp hơn nhiều trường dữ liệu, thông báo cập nhật qua <code>notifyListeners()</code>.</li>\n    </ul>\n  </li>\n</ul>\n\n<h3>3. Quản lý trạng thái với Provider và ChangeNotifier</h3>\n<ul>\n  <li><b><code>ChangeNotifier</code>:</b> Chứa dữ liệu trạng thái và các phương thức xử lý nghiệp vụ; sau khi cập nhật trạng thái thì gọi <b><code>notifyListeners()</code></b> để báo cho các widget đang lắng nghe.</li>\n  <li><b><code>ChangeNotifierProvider</code>:</b> Cung cấp một thể hiện của <code>ChangeNotifier</code> xuống cây widget con (và tự động quản lý vòng đời/<code>dispose()</code> của nó).</li>\n  <li><b>Cách đọc &amp; lắng nghe dữ liệu:</b>\n    <ul>\n      <li><b><code>context.watch&lt;T&gt;()</code>:</b> Đọc dữ liệu và <b>đăng ký rebuild</b> widget khi dữ liệu thay đổi — chỉ dùng bên trong <code>build()</code>.</li>\n      <li><b><code>context.read&lt;T&gt;()</code>:</b> Chỉ đọc tham chiếu để gọi phương thức hành động, <b>không đăng ký rebuild</b> — dùng trong callback như <code>onPressed</code>.</li>\n      <li><b><code>Consumer&lt;T&gt;</code>:</b> Bọc đúng phần giao diện nhỏ cần cập nhật lại để giảm phạm vi rebuild không cần thiết.</li>\n    </ul>\n  </li>\n  <li><b>Lợi ích:</b> Tách biệt rõ giao diện (Widget), trạng thái và logic nghiệp vụ giúp mã sạch, dễ kiểm thử và dễ mở rộng.</li>\n</ul>\n"
    },
    "c11": {
      "title": "Flutter (Phần 4): Bất đồng bộ (StreamBuilder), Isolate (compute) & Kiến trúc MVVM",
      "objectives": [
        "Vận dụng Future, async/await, StreamController và StreamBuilder để cập nhật giao diện theo luồng dữ liệu, kèm cơ chế cancel/dispose tránh rò rỉ bộ nhớ",
        "Hiểu khái niệm nghẽn luồng giao diện (UI Jank/Freeze) trên Main Thread và cách dùng hàm compute() với Isolate cho tác vụ nặng",
        "Nắm cấu trúc kiến trúc MVVM (Model, View, ViewModel), luồng dữ liệu một chiều (Unidirectional Data Flow) và tách biệt tầng Network Service (http/dio)",
        "Hiểu cách liên kết View – ViewModel và cập nhật giao diện bằng ChangeNotifier / ListenableBuilder hoặc Provider cơ bản"
      ],
      "content": "\n<h3>1. Lập trình Bất đồng bộ với Future &amp; Stream trong Flutter</h3>\n<ul>\n  <li><b><code>Future</code> &amp; <code>async</code>/<code>await</code>:</b> Xử lý tác vụ chờ một lần (như tải dữ liệu API, đọc tệp) mà không chặn luồng chính.</li>\n  <li><b>Luồng dữ liệu liên tục với <code>Stream</code> &amp; <code>StreamBuilder</code>:</b>\n    <ul>\n      <li>Dùng <code>StreamController</code> để phát dữ liệu liên tục (<code>add()</code>, <code>addError()</code>, <code>close()</code>).</li>\n      <li>Dùng widget <b><code>StreamBuilder</code></b> để tự động lắng nghe <code>Stream</code> và dựng lại giao diện dựa trên <code>AsyncSnapshot</code> (đang chờ, có dữ liệu, có lỗi).</li>\n    </ul>\n  </li>\n  <li><b>Cơ chế dọn dẹp chống Memory Leak:</b> Khi widget bị hủy (trong hàm <code>dispose()</code>), bắt buộc gọi <code>subscription.cancel()</code> đối với <code>StreamSubscription</code> và <code>controller.close()</code> đối với <code>StreamController</code> để tránh rò rỉ bộ nhớ.</li>\n</ul>\n\n<h3>2. Xử lý tác vụ nặng với Isolate (Hàm <code>compute</code>)</h3>\n<ul>\n  <li><b>Nghẽn luồng giao diện (UI Jank / Freeze):</b> Dart chạy giao diện trên một luồng chính (Main Thread / UI Isolate). Nếu chạy tác vụ tính toán nặng (parse JSON rất lớn, xử lý ảnh, tính toán phức tạp) trực tiếp trên Main Thread, khung hình sẽ bị khựng (jank) hoặc đơ giao diện (freeze).</li>\n  <li><b>Giải pháp đơn giản với <code>compute()</code>:</b> Hàm <code>compute(heavyFunction, input)</code> của Flutter tự động tạo một <b>Isolate</b> nền độc lập để thực thi tác vụ nặng rồi trả kết quả về dưới dạng <code>Future</code>, giữ cho giao diện luôn mượt mà. (Hàm truyền vào <code>compute</code> cần là hàm top-level hoặc <code>static</code>.)</li>\n</ul>\n\n<h3>3. Kiến trúc ứng dụng Flutter — Mô hình MVVM &amp; Quản lý trạng thái tách biệt</h3>\n<ul>\n  <li><b>Phân tách 3 thành phần MVVM:</b>\n    <ul>\n      <li><b>Model:</b> Định nghĩa cấu trúc dữ liệu nghiệp vụ và logic chuyển đổi dữ liệu (như <code>fromJson</code> / <code>toJson</code>).</li>\n      <li><b>View:</b> Các widget hiển thị giao diện và chuyển tiếp thao tác người dùng sang ViewModel, không chứa logic gọi API hay xử lý nghiệp vụ phức tạp.</li>\n      <li><b>ViewModel:</b> Nắm giữ trạng thái màn hình (loading, dữ liệu, lỗi), điều phối logic nghiệp vụ và gọi tầng dịch vụ để lấy dữ liệu.</li>\n    </ul>\n  </li>\n  <li><b>Luồng dữ liệu một chiều (Unidirectional Data Flow):</b> <b>Người dùng tương tác (View) → ViewModel xử lý logic &amp; cập nhật state → View tự động cập nhật giao diện</b>. Luồng rõ ràng giúp dễ theo dõi và ít lỗi trạng thái.</li>\n  <li><b>Tách biệt tầng Dịch vụ Mạng (Network Service):</b> Đóng gói các lệnh gọi REST API bằng <code>http</code> hoặc <code>dio</code> vào lớp Service độc lập, không phụ thuộc vào <code>BuildContext</code> hay widget để dễ tái sử dụng và viết kiểm thử.</li>\n  <li><b>Liên kết View – ViewModel:</b> ViewModel kế thừa <code>ChangeNotifier</code> và gọi <code>notifyListeners()</code> khi state đổi; View lắng nghe bằng <b><code>ListenableBuilder</code></b> hoặc <b><code>Provider</code></b> cơ bản (<code>Consumer</code> / <code>context.watch</code>) để tự động cập nhật giao diện.</li>\n</ul>\n"
    }
  },
  "questions": [
    {
      "id": "s1_1",
      "cat": "c1",
      "question": "Theo Slide Chương 1, khái niệm **Nền tảng (Platform)** được định nghĩa chính xác là sự kết hợp của hai yếu tố nào?",
      "options": [
        "Giao diện người dùng (UI) và kết nối mạng Internet",
        "Trình biên dịch (Compiler) và máy chủ cơ sở dữ liệu",
        "Ngôn ngữ lập trình và môi trường phát triển tích hợp (IDE)",
        "Phần cứng (kiến trúc máy tính) và phần mềm (hệ điều hành) dùng để chạy ứng dụng"
      ],
      "answer": 3,
      "explain": "Slide Chương 1 (P3): Nền tảng (Platform) là sự kết hợp của phần cứng (kiến trúc máy tính) và phần mềm (hệ điều hành) dùng để chạy ứng dụng, ví dụ CPU x86/x64 + Windows/Linux/macOS hoặc Mobile + Android/iOS.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s1_2",
      "cat": "c1",
      "question": "Đặc trưng cốt lõi của **Lập trình Đa nền tảng (Cross-platform)** là gì?",
      "options": [
        "Chỉ chạy ứng dụng trên trình duyệt web thông qua HTML thuần",
        "Bắt buộc sử dụng ngôn ngữ C/C++ cho toàn bộ giao diện",
        "Viết riêng từng mã nguồn bằng Java/Kotlin cho Android và Swift cho iOS",
        "Phát triển ứng dụng cho nhiều hệ điều hành khác nhau từ một codebase duy nhất"
      ],
      "answer": 3,
      "explain": "Slide Chương 1 (P3): Lập trình Đa nền tảng cho phép phát triển ứng dụng cho nhiều hệ điều hành từ một codebase duy nhất.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s1_3",
      "cat": "c1",
      "question": "Phương pháp phát triển ứng dụng **Hybrid** (như Cordova, Ionic) sử dụng công nghệ và cơ chế thực thi nào?",
      "options": [
        "Sử dụng ngôn ngữ C# và thư viện XAML",
        "Sử dụng HTML/CSS/JavaScript chạy bên trong WebView",
        "Sử dụng Kotlin để chia sẻ logic nghiệp vụ còn UI viết Native",
        "Biên dịch trực tiếp ra mã máy ARM64 của hệ điều hành"
      ],
      "answer": 1,
      "explain": "Slide Chương 1 (P4–P5): Ứng dụng Hybrid sử dụng công nghệ web (HTML/CSS/JS) và chạy bên trong WebView nên hiệu năng thấp hơn và truy cập phần cứng bị hạn chế.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s1_4",
      "cat": "c1",
      "question": "Trong bảng so sánh 3 phương pháp phát triển ứng dụng (Native, Hybrid, Cross-platform), phương pháp nào cho **hiệu năng tối ưu nhất** và **truy cập phần cứng/API toàn diện nhất**?",
      "options": [
        "Cross-platform",
        "Native",
        "Hybrid",
        "Cả ba phương pháp đều ngang nhau về truy cập phần cứng"
      ],
      "answer": 1,
      "explain": "Slide Chương 1 (P4): Native (Java/Kotlin trên Android, Swift/Obj-C trên iOS) có hiệu năng tối ưu, mượt mà và truy cập HW/API toàn diện, nhưng thời gian lâu và chi phí cao vì phải duy trì codebase riêng biệt từng nền tảng.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s1_5",
      "cat": "c1",
      "question": "Theo dòng lịch sử công nghệ đa nền tảng trong Slide Chương 1, mốc năm ra mắt nào sau đây là **CHÍNH XÁC**?",
      "options": [
        "2011: React Native; 2015: Flutter 1.0; 2018: Xamarin",
        "2011: Xamarin; 2015: React Native; 2018: Flutter 1.0",
        "2010: Flutter 1.0; 2013: Xamarin; 2018: Cordova",
        "2011: PhoneGap; 2015: .NET MAUI; 2018: React Native"
      ],
      "answer": 1,
      "explain": "Slide Chương 1 (P5): Giai đoạn 2010–2017 có Xamarin (2011) và React Native (2015); giai đoạn 2018–nay mở đầu bằng Flutter 1.0 (2018) của Google.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s1_6",
      "cat": "c1",
      "question": "Những giải pháp đa nền tảng sơ khai (web-based) tiêu biểu ở giai đoạn **trước 2010** được nhắc tới trong Slide Chương 1 là gì?",
      "options": [
        "Adobe AIR và PhoneGap",
        "React Native và Expo",
        "Flutter và Kotlin Multiplatform",
        ".NET MAUI và SwiftUI"
      ],
      "answer": 0,
      "explain": "Slide Chương 1 (P5): Trước 2010 là giai đoạn sơ khai, phát triển Native chiếm ưu thế còn các giải pháp đa nền tảng web-based như Adobe AIR, PhoneGap còn hạn chế hiệu năng.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s1_7",
      "cat": "c1",
      "question": "Công nghệ **Flutter** được phát triển bởi đơn vị nào và sử dụng ngôn ngữ lập trình chính nào?",
      "options": [
        "JetBrains — Kotlin",
        "Facebook — JavaScript/TypeScript",
        "Microsoft — C#",
        "Google — Dart"
      ],
      "answer": 3,
      "explain": "Slide Chương 1 (P8, P12): Flutter là framework mã nguồn mở của Google, sử dụng ngôn ngữ Dart và kiến trúc Widget-based.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s1_8",
      "cat": "c1",
      "question": "Điểm khác biệt cốt lõi của **Kotlin Multiplatform (JetBrains)** so với Flutter và React Native là gì?",
      "options": [
        "Không phải framework UI hoàn chỉnh — tập trung chia sẻ mã logic, còn giao diện (UI) vẫn thường viết Native",
        "Chỉ hỗ trợ duy nhất hệ điều hành Windows và macOS",
        "Chạy toàn bộ ứng dụng bên trong trình duyệt WebView",
        "Chỉ dùng để phát triển game 3D trên máy tính"
      ],
      "answer": 0,
      "explain": "Slide Chương 1 (P10, P12): Kotlin Multiplatform của JetBrains chia sẻ mã nguồn logic giữa Android, iOS, Web, Backend bằng Kotlin, không phải framework UI hoàn chỉnh mà giữ Native UI để tối ưu trải nghiệm.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s1_9",
      "cat": "c1",
      "question": "Framework nào của Microsoft được phát triển kế thừa từ **Xamarin** để xây dựng ứng dụng đa nền tảng bằng C#/.NET và XAML?",
      "options": [
        "Cordova Core",
        "Android Jetpack Compose",
        ".NET MAUI (Multi-platform App UI)",
        "TypeScript Native"
      ],
      "answer": 2,
      "explain": "Slide Chương 1 (P6, P11): Xamarin của Microsoft đã tiến hóa thành .NET MAUI (Multi-platform App UI), sử dụng C#, .NET, XAML và tích hợp Visual Studio.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s1_10",
      "cat": "c1",
      "question": "Trong bảng so sánh tổng quan (Slide Chương 1, P12), cặp ứng dụng tiêu biểu nào được nêu cho **Kotlin Multiplatform**?",
      "options": [
        "Netflix và Philips",
        "Google Ads và Alibaba",
        "Reflectly và Airbnb",
        "Instagram và Discord"
      ],
      "answer": 0,
      "explain": "Slide Chương 1 (P8–P10): Flutter tiêu biểu có Google Ads, Alibaba, Reflectly; React Native có Instagram, Facebook, Airbnb, Discord; Kotlin Multiplatform có Netflix, Philips.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s1_11",
      "cat": "c1",
      "question": "Theo Slide Chương 1 (P9), **React Native** xây dựng giao diện theo mô hình nào và sử dụng công cụ hệ sinh thái nổi bật nào?",
      "options": [
        "XAML khai báo kết hợp Visual Studio",
        "WebView thuần kết hợp PhoneGap",
        "Component-based kết hợp cộng đồng lớn và Expo",
        "Widget-based kết hợp DartPad"
      ],
      "answer": 2,
      "explain": "Slide Chương 1 (P9): React Native của Facebook dùng JavaScript/React, theo mô hình Component-based, hỗ trợ Native Modules, Hot Reload và hệ sinh thái Expo.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s1_12",
      "cat": "c1",
      "question": "Trong bảng so sánh tổng quan (Slide Chương 1, P12), công nghệ nào hỗ trợ đầy đủ cả **Android, iOS, Web và Desktop (Windows, macOS, Linux)** ngay từ nền tảng chính?",
      "options": [
        "React Native (không cần Expo)",
        "Kotlin Multiplatform (đầy đủ UI Desktop)",
        "Flutter",
        "Chỉ có Native"
      ],
      "answer": 2,
      "explain": "Slide Chương 1 (P8, P12): Flutter hỗ trợ đa nền tảng toàn diện gồm Android, iOS, Web và Desktop (Windows, macOS, Linux).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s1_13",
      "cat": "c1",
      "question": "Theo Slide Chương 1 (P4), nhược điểm chính của phát triển **Native** so với Cross-platform là gì?",
      "options": [
        "Thời gian phát triển lâu, chi phí cao và phải duy trì codebase riêng biệt cho từng hệ điều hành",
        "Không thể truy cập các API phần cứng thiết bị",
        "Hiệu năng thấp và giao diện giật lag",
        "Không hỗ trợ Android và iOS"
      ],
      "answer": 0,
      "explain": "Slide Chương 1 (P4): Native đòi hỏi đội ngũ chuyên biệt từng OS với codebase riêng biệt nên tốn nhiều thời gian và chi phí cao.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s1_m1",
      "cat": "c1",
      "question": "Theo Slide Chương 1 (P3), những phát biểu nào sau đây đúng về **lợi ích và thách thức** của Lập trình Đa nền tảng?",
      "options": [
        "Đảm bảo tính nhất quán trải nghiệm người dùng trên nhiều nền tảng",
        "Luôn loại bỏ hoàn toàn mọi khác biệt giữa phần cứng và hệ điều hành mà không cần cấu hình",
        "Tiết kiệm thời gian và chi phí phát triển nhờ dùng chung một codebase",
        "Cần thiết kế/biên dịch phù hợp từng nền tảng và hiệu quả có thể khác nhau do API"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explain": "Slide Chương 1 (P3): Lợi ích là tiết kiệm thời gian, chi phí và nhất quán trải nghiệm; thách thức là vẫn cần thiết kế/biên dịch cho từng nền tảng và hiệu quả có thể khác nhau do API.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s1_m2",
      "cat": "c1",
      "question": "Theo Slide Chương 1 (P8), những ưu điểm nổi bật nào thuộc về **Flutter**?",
      "options": [
        "Bắt buộc viết giao diện bằng ngôn ngữ XAML trong Visual Studio",
        "Widget-based tạo giao diện tùy biến cao, mượt mà",
        "Hot Reload giúp xem thay đổi tức thì",
        "Đa nền tảng toàn diện: Android, iOS, Web, Desktop (Windows, macOS, Linux)"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explain": "Slide Chương 1 (P8): Flutter có ưu điểm Hot Reload, Widget-based, đa nền tảng toàn diện (Android, iOS, Web, Desktop) và cộng đồng/thư viện phong phú. XAML + Visual Studio là đặc trưng của Xamarin/.NET MAUI.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s1_m3",
      "cat": "c1",
      "question": "Những ứng dụng tiêu biểu nào sau đây được nêu trong Slide Chương 1 là xây dựng bằng **React Native**?",
      "options": [
        "Airbnb và Discord",
        "Google Ads và Reflectly",
        "Instagram và Facebook",
        "Netflix và Philips"
      ],
      "answer": [
        0,
        2
      ],
      "explain": "Slide Chương 1 (P9): Ứng dụng tiêu biểu của React Native gồm Instagram, Facebook, Airbnb, Discord. Google Ads/Reflectly là Flutter; Netflix/Philips là Kotlin Multiplatform.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s1_m4",
      "cat": "c1",
      "question": "Những đặc điểm nào sau đây đúng với **Xamarin / .NET MAUI** theo Slide Chương 1 (P11–P12)?",
      "options": [
        "Hỗ trợ chia sẻ mã nguồn cho Android, iOS, Windows, macOS",
        "Chỉ dùng để chia sẻ logic, hoàn toàn không hỗ trợ chia sẻ giao diện",
        "Sử dụng XAML để định nghĩa UI khai báo và tích hợp mạnh với Visual Studio",
        "Do Microsoft phát triển, sử dụng C# và .NET"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explain": "Slide Chương 1 (P11–P12): Xamarin/.NET MAUI dùng C#/.NET, XAML, tích hợp Visual Studio, hỗ trợ Hot Reload, Native API Access và tái sử dụng mã gần như toàn bộ cho Android, iOS, Windows, macOS.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s1_m5",
      "cat": "c1",
      "question": "Những định hướng tương lai nào của công nghệ đa nền tảng được nêu trong Slide Chương 1 (P6)?",
      "options": [
        "Tăng hiệu năng, đạt mức gần Native",
        "Hỗ trợ nhiều thiết bị chuyên dụng hơn (IoT, TV, hệ thống nhúng)",
        "Thay thế hoàn toàn hệ điều hành Android và iOS bằng WebView",
        "Tích hợp AI/ML và AR/VR"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explain": "Slide Chương 1 (P6): Định hướng tương lai gồm tăng hiệu năng gần Native, tích hợp AI/ML & AR/VR, mở rộng sang thiết bị chuyên dụng (IoT, TV, nhúng) và đồng bộ UI/UX linh hoạt.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s1_m6",
      "cat": "c1",
      "question": "So sánh **Hybrid** và **Cross-platform** theo Slide Chương 1 (P4), những nhận định nào sau đây là ĐÚNG?",
      "options": [
        "Hybrid yêu cầu viết codebase riêng biệt cho từng hệ điều hành như Native",
        "Cross-platform (Flutter, React Native, .NET MAUI) cho hiệu năng gần Native và tốt hơn Hybrid",
        "Hybrid chạy HTML/CSS/JS trong WebView nên hiệu năng thấp và không mượt",
        "Cross-platform có khả năng truy cập phần cứng/API tốt hơn Hybrid"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explain": "Slide Chương 1 (P4): Cả Hybrid và Cross-platform đều dùng một codebase, nhưng Hybrid chạy trong WebView nên hiệu năng thấp và truy cập HW/API hạn chế hơn Cross-platform.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s1_m7",
      "cat": "c1",
      "question": "Những ưu điểm nào sau đây thuộc về **Kotlin Multiplatform** theo Slide Chương 1 (P10)?",
      "options": [
        "Chia sẻ mã logic giữa Android, iOS, Web, Backend giúp tiết kiệm thời gian, công sức",
        "Tương thích Native UI giúp giữ hiệu năng và trải nghiệm gốc tốt nhất",
        "Linh hoạt tích hợp với công nghệ hiện có trên từng nền tảng",
        "Sử dụng ngôn ngữ Dart và biên dịch sang WebView"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Slide Chương 1 (P10): Kotlin Multiplatform dùng ngôn ngữ Kotlin (không phải Dart), nổi bật ở khả năng chia sẻ logic, giữ nguyên Native UI và dễ tích hợp với hệ thống hiện có.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2a_1",
      "cat": "c2",
      "question": "Theo Slide Chương 2 (P4), Google công bố ngôn ngữ **Dart** lần đầu tiên vào thời điểm nào và tại sự kiện nào?",
      "options": [
        "Tháng 05/2015 tại Android Dev Summit",
        "Tháng 10/2011 tại hội nghị Goto Conference",
        "Tháng 08/2018 tại Flutter Live",
        "Tháng 11/2013 tại Google I/O"
      ],
      "answer": 1,
      "explain": "Slide Chương 2 (P4): Google công bố Dart vào tháng 10/2011 tại Goto Conference (ban đầu hướng tới ngôn ngữ client cho web); Dart 1.0 ra mắt 11/2013; năm 2015 định hướng cho Flutter; Dart 2.0 ra mắt 08/2018.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2a_2",
      "cat": "c2",
      "question": "Lệnh nào sau đây được dùng trong terminal để biên dịch **AOT (Ahead-Of-Time)** tệp `hello.dart` thành tệp thực thi độc lập (`hello.exe` / `hello.out`)?",
      "options": [
        "`dart --version hello.dart`",
        "`dart compile exe hello.dart`",
        "`dart jit build hello.dart`",
        "`dart run hello.dart`"
      ],
      "answer": 1,
      "explain": "Slide Chương 2 (P11): `dart run hello.dart` (hoặc `dart hello.dart`) chạy trên Dart VM (JIT), còn `dart compile exe hello.dart` biên dịch AOT sinh file thực thi độc lập tối ưu hiệu suất khi phát hành.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2a_3",
      "cat": "c2",
      "question": "Công cụ trực tuyến chính thức nào cho phép biên dịch và chạy thử mã Dart ngay trên trình duyệt mà không cần cài đặt SDK?",
      "options": [
        "FlutterWeb IDE",
        "DartPad (`dartpad.dev`)",
        "DartVM Cloud",
        "PubStudio"
      ],
      "answer": 1,
      "explain": "Slide Chương 2 (P8): DartPad (`dartpad.dev`) là công cụ chạy trực tuyến không cần cài đặt, thích hợp để thực hành nhanh bên cạnh VS Code và Android Studio / IntelliJ IDEA.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2a_4",
      "cat": "c2",
      "question": "Mọi chương trình Dart bắt đầu thực thi từ hàm nào và hàm này có thể nhận tham số kiểu gì?",
      "options": [
        "Hàm `start()`, nhận `String arg`",
        "Hàm `init()`, luôn trả về `int`",
        "Hàm `run()`, bắt buộc nhận `int argc`",
        "Hàm `main()`, không nhận tham số hoặc nhận `List<String> args`"
      ],
      "answer": 3,
      "explain": "Slide Chương 2 (P12): Mọi chương trình Dart đều bắt đầu thực thi từ hàm `main()`, có thể không nhận tham số hoặc nhận `List<String> args`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2a_5",
      "cat": "c2",
      "question": "Sự khác biệt cơ bản giữa từ khóa `final` và `const` khi khai báo biến không đổi trong Dart (Slide Chương 2, P15) là gì?",
      "options": [
        "`final` cho phép gán lại nhiều lần, còn `const` chỉ gán 1 lần",
        "`final` và `const` hoàn toàn giống nhau ở mọi trường hợp",
        "`final` chỉ dùng cho `int`, còn `const` chỉ dùng cho `String`",
        "`final` gán một lần rồi không đổi (tại runtime), còn `const` là hằng số bất biến phải xác định tại thời điểm biên dịch (compile-time)"
      ],
      "answer": 3,
      "explain": "Slide Chương 2 (P15): `final` gán một lần sau đó không đổi; `const` là hằng số bất biến được khởi tạo tại thời điểm biên dịch (compile-time).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2a_6",
      "cat": "c2",
      "question": "Đoạn mã sau in ra kết quả gì?\n```dart\nvar a = [1, 2, 3];\nvar b = a;\nb.add(4);\nprint(a);\n```",
      "options": [
        "Lỗi biên dịch vì không thể gán `b = a`",
        "`[4]`",
        "`[1, 2, 3]`",
        "`[1, 2, 3, 4]`"
      ],
      "answer": 3,
      "explain": "Slide Chương 2 (P16): Biến danh sách hoạt động theo cơ chế tham chiếu — `b` và `a` trỏ đến cùng một vùng nhớ (không sao chép), nên thay đổi qua `b` cũng làm thay đổi `a`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2a_7",
      "cat": "c2",
      "question": "Từ khóa `late` khi khai báo biến trong Dart (Slide Chương 2, P17) có tác dụng gì?",
      "options": [
        "Biến tự động nhận giá trị `null` nếu chưa gán",
        "Cho phép biến đổi kiểu dữ liệu tự do trong runtime",
        "Cho phép khai báo biến chưa cần khởi tạo ngay, nhưng bắt buộc phải gán giá trị trước khi sử dụng",
        "Tự động biến một biến cục bộ thành biến toàn cục"
      ],
      "answer": 2,
      "explain": "Slide Chương 2 (P17): `late` cho phép khai báo biến non-nullable chưa cần khởi tạo ngay, nhưng phải gán giá trị trước khi sử dụng.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2a_8",
      "cat": "c2",
      "question": "Đoạn mã sau có hợp lệ trong Dart không?\n```dart\ndynamic dyn = 123;\ndyn = \"Dynamic\";\ndyn = 1.12345;\n```",
      "options": [
        "Hợp lệ, vì `dynamic` cho phép biến nhận mọi kiểu dữ liệu trong runtime",
        "Lỗi biên dịch ở dòng 3 vì không thể gán `double` cho chuỗi",
        "Lỗi biên dịch ở dòng 2 vì `dyn` đã bị khóa kiểu `int`",
        "Chỉ hợp lệ nếu thay `dynamic` bằng `var`"
      ],
      "answer": 0,
      "explain": "Slide Chương 2 (P17): Khác với `var` (khóa kiểu tĩnh sau khi suy luận), `dynamic` cho phép biến nhận bất kỳ kiểu dữ liệu nào trong runtime.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2a_9",
      "cat": "c2",
      "question": "Trong hệ thống kiểu dữ liệu cơ bản của Dart (Slide Chương 2, P18), kiểu dữ liệu nào là kiểu số tổng quát có thể chứa **cả `int` lẫn `double`**?",
      "options": [
        "`num`",
        "`float`",
        "`number`",
        "`decimal`"
      ],
      "answer": 0,
      "explain": "Slide Chương 2 (P18): `int` là số nguyên 64-bit, `double` là số thực dấu chấm động 64-bit, còn `num` là kiểu số tổng quát có thể chứa cả `int` hoặc `double`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2a_10",
      "cat": "c2",
      "question": "Để sử dụng `stdout.write()` và `stdin.readLineSync()` trong Dart, ta cần import thư viện tích hợp nào?",
      "options": [
        "`dart:core`",
        "`dart:math`",
        "`dart:io`",
        "`dart:async`"
      ],
      "answer": 2,
      "explain": "Slide Chương 2 (P22, P25–P26): Thư viện `dart:io` cung cấp Console/File/Network I/O (`stdout`, `stdin`), còn `dart:core` cung cấp hàm `print()` mặc định.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2a_11",
      "cat": "c2",
      "question": "Sự khác nhau giữa `print()` và `stdout.write()` khi xuất dữ liệu ra console là gì?",
      "options": [
        "`print()` tự động thêm ký tự xuống dòng (`\\n`), còn `stdout.write()` in không xuống dòng",
        "`print()` không in được số, còn `stdout.write()` in được mọi kiểu",
        "`print()` yêu cầu import `dart:io`, còn `stdout.write()` thuộc `dart:core`",
        "`stdout.write()` tự động xuống dòng, còn `print()` không xuống dòng"
      ],
      "answer": 0,
      "explain": "Slide Chương 2 (P23, P25): `print()` thuộc `dart:core` và tự động thêm `\\n`; `stdout.write()` thuộc `dart:io` in không xuống dòng (muốn xuống dòng dùng `stdout.writeln()`).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2a_12",
      "cat": "c2",
      "question": "Kiểu trả về của hàm `stdin.readLineSync()` trong Dart là gì?",
      "options": [
        "`Future<String>`",
        "`int?`",
        "`String` (không bao giờ null)",
        "`String?` (có thể `null` nếu gặp EOF)"
      ],
      "answer": 3,
      "explain": "Slide Chương 2 (P26): `stdin.readLineSync()` là thao tác đồng bộ đọc một dòng từ console và trả về `String?` (có thể là `null` nếu gặp EOF).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2a_13",
      "cat": "c2",
      "question": "Trong String Interpolation của Dart (Slide Chương 2, P24), biểu thức nào sau đây là **ĐÚNG cú pháp** để in độ dài chuỗi `name`?",
      "options": [
        "`print('Length: %(name.length)');`",
        "`print('Length: #{name.length}');`",
        "`print('Length: ${name.length}');`",
        "`print('Length: $name.length');`"
      ],
      "answer": 2,
      "explain": "Slide Chương 2 (P24): Với biến đơn dùng `$name`, còn với biểu thức hoặc truy cập thuộc tính như `name.length`, `2024 - age` bắt buộc phải bọc trong `${...}`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2a_14",
      "cat": "c2",
      "question": "Theo cơ chế **An toàn Null (Null Safety)** của Dart (Slide Chương 2, P30–P31), đoạn mã nào sau đây sẽ gây **lỗi biên dịch**?",
      "options": [
        "`int a = 1; print(a);`",
        "`String? s = null; s = 'Dart';`",
        "`int b; print(b);`",
        "`String? nullableName; print(nullableName);`"
      ],
      "answer": 2,
      "explain": "Slide Chương 2 (P31): Theo mặc định biến là Non-Nullable nên phải được khởi tạo trước khi sử dụng; khai báo `int b;` rồi gọi `print(b);` khi chưa gán sẽ gây lỗi biên dịch.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2a_15",
      "cat": "c2",
      "question": "Đoạn mã sau in ra kết quả gì?\n```dart\nString? nullableString;\nprint(nullableString?.length);\nprint(nullableString ?? 'Default');\n```",
      "options": [
        "`null` và `'Default'`",
        "`0` và `'Default'`",
        "Lỗi runtime ở dòng 2 và `'Default'`",
        "`null` và `null`"
      ],
      "answer": 0,
      "explain": "Slide Chương 2 (P33): Toán tử `?.` trả về `null` khi đối tượng là `null` (không gây lỗi); toán tử `??` trả về giá trị mặc định `'Default'` khi vế trái là `null`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2a_16",
      "cat": "c2",
      "question": "Điều gì xảy ra khi thực thi `nullableString!.length` nếu tại thời điểm chạy `nullableString` thực sự mang giá trị `null`?",
      "options": [
        "Trả về `null`",
        "Trình biên dịch tự động đổi thành chuỗi rỗng `''`",
        "Trả về `0`",
        "Gây ra lỗi runtime (Null check operator used on a null value)"
      ],
      "answer": 3,
      "explain": "Slide Chương 2 (P32–P33): Toán tử `!` (Assertion operator) khẳng định với trình biên dịch biến không null; nếu biến thực sự null lúc chạy sẽ ném lỗi runtime.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2a_17",
      "cat": "c2",
      "question": "Với `int a = 10; int b = 3;`, kết quả của `a / b`, `a ~/ b` và `a % b` trong Dart lần lượt là gì?",
      "options": [
        "`3`, `3.333...`, `1`",
        "`3`, `3`, `1`",
        "`3.333...` (kiểu `double`), `3` (kiểu `int`), `1` (kiểu `int`)",
        "`3.333...`, `1`, `3`"
      ],
      "answer": 2,
      "explain": "Slide Chương 2 (P35): Trong Dart, `/` luôn là phép chia thực trả về `double`, `~/` là phép chia lấy nguyên, và `%` là phép chia lấy dư.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2a_18",
      "cat": "c2",
      "question": "Đoạn mã sau in ra gì?\n```dart\nString? name = \"Alice\";\nname ??= \"Guest\";\nprint(name);\n```",
      "options": [
        "`Guest`",
        "`Alice`",
        "`null`",
        "Lỗi biên dịch vì `name` không thể gán lại"
      ],
      "answer": 1,
      "explain": "Slide Chương 2 (P36): Toán tử `??=` chỉ gán giá trị mới nếu biến hiện tại là `null`. Vì `name` đang là `\"Alice\"` (khác null) nên giá trị được giữ nguyên.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2a_19",
      "cat": "c2",
      "question": "Kết quả của đoạn mã logic sau là gì?\n```dart\nbool isSunny = true;\nbool isWarm = false;\nprint(isSunny && isWarm);\nprint(isSunny || isWarm);\nprint(!isSunny);\n```",
      "options": [
        "`false`, `true`, `false`",
        "`true`, `true`, `false`",
        "`true`, `false`, `false`",
        "`false`, `false`, `true`"
      ],
      "answer": 0,
      "explain": "Slide Chương 2 (P38): `true && false` là `false`, `true || false` là `true`, `!true` là `false`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2a_20",
      "cat": "c2",
      "question": "Khi đọc tuổi người dùng nhập từ bàn phím bằng `stdin.readLineSync()`, cách xử lý nào đúng theo khuyến nghị trong Slide Chương 2 (P27)?",
      "options": [
        "Dùng `print.parse()` để đọc số nguyên",
        "Chuyển đổi chuỗi bằng `int.parse(ageInput ?? '0')` đặt trong khối `try-catch` để bắt lỗi định dạng",
        "Dùng toán tử `as int` để ép trực tiếp chuỗi thành số nguyên",
        "Gán trực tiếp `int age = stdin.readLineSync();` vì Dart tự ép kiểu"
      ],
      "answer": 1,
      "explain": "Slide Chương 2 (P27): Input từ console luôn là `String?`, cần chuyển bằng `int.parse()` / `double.parse()` và bọc trong `try-catch` để xử lý ngoại lệ khi người dùng nhập sai định dạng.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2a_21",
      "cat": "c2",
      "question": "Trong Dart (Slide Chương 2, P19–P20), khai báo `Function mathFunc = add;` minh họa điều gì về kiểu dữ liệu `Function`?",
      "options": [
        "Hàm không thể gán cho biến trong Dart",
        "Biến kiểu `Function` có thể lưu trữ/tham chiếu đến một hàm",
        "`Function` chỉ chứa được số nguyên",
        "Phải tạo một lớp kế thừa `Object` mới dùng được `Function`"
      ],
      "answer": 1,
      "explain": "Slide Chương 2 (P19–P20): `Function` là một trong các kiểu dữ liệu cơ bản trong Dart, cho phép gán hàm cho biến.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2a_m1",
      "cat": "c2",
      "question": "Theo Slide Chương 2 (P5, P11), những phát biểu nào sau đây ĐÚNG về **Dart VM, JIT và AOT**?",
      "options": [
        "Dart VM là môi trường chạy mã Dart trong quá trình phát triển",
        "Biên dịch JIT (Just-In-Time) giúp debug nhanh và sửa đổi trực tiếp khi phát triển",
        "Dart chỉ hỗ trợ chạy trên trình duyệt Web, không chạy được trên Mobile hay Desktop",
        "Biên dịch AOT (Ahead-Of-Time) tối ưu hiệu suất khi phát hành ứng dụng"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explain": "Slide Chương 2 (P5, P11): Dart chạy đa nền tảng (Web, Mobile, Desktop), dùng JIT trên Dart VM khi phát triển và AOT (`dart compile exe`) khi phát hành.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2a_m2",
      "cat": "c2",
      "question": "Theo Slide Chương 2 (P7–P8), những cách cài đặt và môi trường lập trình Dart hợp lệ nào được giới thiệu?",
      "options": [
        "Cài Dart SDK qua `choco install dart-sdk` (Windows) hoặc `brew install dart` (macOS)",
        "Lập trình với VS Code (cài extension Dart/Flutter), Android Studio/IntelliJ IDEA hoặc DartPad trực tuyến",
        "Chỉ có thể viết mã Dart trên hệ điều hành macOS bằng Xcode",
        "Cài Dart gián tiếp thông qua Flutter SDK (đã tích hợp sẵn Dart)"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explain": "Slide Chương 2 (P7–P8): Dart hỗ trợ Windows/macOS/Linux, tích hợp sẵn trong Flutter SDK và lập trình tốt trên VS Code, Android Studio/IntelliJ và DartPad.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2a_m3",
      "cat": "c2",
      "question": "Những kiểu dữ liệu cơ bản nào sau đây được liệt kê trong Slide Chương 2 (P18–P19)?",
      "options": [
        "`int`, `double`, `num`",
        "`String`, `bool`",
        "`List`, `Map`, `dynamic`, `Object`, `Function`",
        "`char`, `unsigned long`, `pointer*`"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Slide Chương 2 (P18–P19): 10 kiểu dữ liệu cơ bản trong slide gồm `int`, `double`, `num`, `String`, `bool`, `List`, `Map`, `dynamic`, `Object`, `Function`. Dart không có `char` hay con trỏ thủ công kiểu C.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2a_m4",
      "cat": "c2",
      "question": "Những phát biểu nào sau đây ĐÚNG về **biến, phạm vi và tham chiếu** trong Dart (Slide Chương 2, P14–P17)?",
      "options": [
        "Từ khóa `var` cho phép trình biên dịch tự suy luận kiểu dữ liệu",
        "Gán `var b = a;` với danh sách tạo tham chiếu cùng vùng nhớ chứ không sao chép mảng mới",
        "Biến toàn cục khai báo ngoài hàm, dùng trong toàn chương trình; biến cục bộ chỉ tồn tại trong hàm/khối lệnh",
        "Biến khai báo bằng `const` có thể gán lại giá trị mới bất kỳ lúc nào trong runtime"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Slide Chương 2 (P14–P16): `const` là hằng số bất biến lúc biên dịch nên không thể gán lại trong runtime; ba phát biểu còn lại đều chính xác.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2a_m5",
      "cat": "c2",
      "question": "Theo Slide Chương 2 (P22–P26), những phát biểu nào sau đây ĐÚNG về **Vào – Ra cơ bản (I/O)** trong Dart?",
      "options": [
        "Dart hỗ trợ Console I/O, File I/O, Network I/O và Stream I/O",
        "`print()` thuộc `dart:core`, có thể in mọi kiểu dữ liệu (kể cả `null`) và tự xuống dòng",
        "`stdout.writeln()` in và xuống dòng, còn `stdout.write()` in không xuống dòng",
        "`stdin.readLineSync()` là hàm bất đồng bộ trả về `Future<String>`"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Slide Chương 2 (P22–P26): `stdin.readLineSync()` là thao tác ĐỒNG BỘ (chương trình dừng chờ input) và trả về `String?`, không phải `Future<String>`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2a_m6",
      "cat": "c2",
      "question": "Những câu lệnh String Interpolation nào sau đây cho kết quả hợp lệ khi `String name = 'Alice'; int age = 25;`?",
      "options": [
        "`print('Name: $name');`",
        "`print('Name length: ${name.length}');`",
        "`print('Age next year: $age + 1');` (muốn in ra `26`)",
        "`print('Birth year: ${2024 - age}');`"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explain": "Slide Chương 2 (P24): `$age + 1` sẽ in chuỗi `'25 + 1'` chứ không tính thành `26`; muốn tính biểu thức phải viết `${age + 1}`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2a_m7",
      "cat": "c2",
      "question": "Những phát biểu nào sau đây ĐÚNG về **Null Safety** trong Dart (Slide Chương 2, P30–P33)?",
      "options": [
        "Mặc định mọi biến là Non-Nullable (không được phép chứa `null`)",
        "Toán tử `!` luôn an toàn và tự động thay thế `null` bằng chuỗi rỗng",
        "Toán tử `?.` trả về `null` nếu đối tượng là `null` thay vì ném lỗi",
        "Thêm dấu `?` sau kiểu dữ liệu (vd `String?`) để khai báo biến Nullable"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explain": "Slide Chương 2 (P30–P33): Toán tử `!` (Assertion operator) KHÔNG an toàn nếu biến là `null` — nó sẽ ném lỗi runtime ngay lập tức.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2a_m8",
      "cat": "c2",
      "question": "Trong các toán tử sau (Slide Chương 2, P32 & P36), những toán tử nào thuộc nhóm **xử lý Null (Null-aware / Null Safety)**?",
      "options": [
        "`?.` (Null-aware access)",
        "`~/` (Chia lấy nguyên)",
        "`??` (If-null operator)",
        "`??=` (Gán giá trị nếu biến đang là `null`)"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explain": "Slide Chương 2 (P32, P36): `?.`, `??`, `!` và `??=` là các toán tử xử lý Null; `~/` là toán tử số học chia lấy nguyên.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2a_m9",
      "cat": "c2",
      "question": "Cho `int x = 10; int y = 4;`. Những biểu thức nào sau đây trả về kết quả đúng?",
      "options": [
        "`x / y == 2` (kiểu `int`)",
        "`x / y == 2.5`",
        "`x ~/ y == 2`",
        "`x % y == 2`"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explain": "Slide Chương 2 (P35): `10 / 4` trả về `2.5` (double), `10 ~/ 4` trả về `2` (int), `10 % 4` trả về `2` (int).",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2a_m10",
      "cat": "c2",
      "question": "Những nhóm toán tử cơ bản nào được trình bày trong phần *Các toán tử cơ bản* của Slide Chương 2 (P35–P38)?",
      "options": [
        "Toán tử so sánh (`==`, `!=`, `>`, `<`, `>=`, `<=`)",
        "Toán tử logic (`&&`, `||`, `!`)",
        "Toán tử số học (`+`, `-`, `*`, `/`, `%`, `~/`)",
        "Toán tử gán (`=`, `+=`, `-=`, `*=`, `/=`, `??=`)"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explain": "Slide Chương 2 (P35–P38) trình bày đầy đủ cả 4 nhóm toán tử cơ bản này: Số học, Gán, So sánh và Logic.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2a_m11",
      "cat": "c2",
      "question": "Khi chuyển đổi dữ liệu đầu vào từ console trong ví dụ máy tính / nhập tuổi (Slide Chương 2, P27–P28), những thao tác nào được sử dụng?",
      "options": [
        "Dùng `stdout.readInt()` để đọc trực tiếp số nguyên",
        "Đọc chuỗi nhập từ bàn phím bằng `stdin.readLineSync()`",
        "Dùng `int.parse()` hoặc `double.parse()` để chuyển chuỗi sang số",
        "Dùng toán tử `?? '0'` để cung cấp giá trị dự phòng khi chuỗi nhập là `null`"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explain": "Slide Chương 2 (P27–P28): Không có hàm `stdout.readInt()`; chuẩn Dart đọc bằng `stdin.readLineSync()`, dự phòng với `?? '0'` và chuyển bằng `int.parse()` / `double.parse()`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2b_1",
      "cat": "c3",
      "question": "Trong Dart, mục đích chính của **Kiểu tổng quát (Generics `<T>`)** (Slide Chương 2, P40) là gì?",
      "options": [
        "Cho phép định nghĩa lớp/hàm làm việc với nhiều kiểu dữ liệu khác nhau, giúp tái sử dụng mã và đảm bảo an toàn kiểu (type safety)",
        "Thay thế hoàn toàn vòng lặp `for` và `while`",
        "Chỉ dùng để tăng tốc độ in chuỗi trên console",
        "Tắt kiểm tra kiểu dữ liệu để mọi biến thành `dynamic`"
      ],
      "answer": 0,
      "explain": "Slide Chương 2 (P40–P41): Generics dùng ký hiệu `<T>` (placeholder), ví dụ `class Cache<T>`, giúp tái sử dụng mã nguồn và đảm bảo an toàn kiểu (type safety).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2b_2",
      "cat": "c3",
      "question": "Cho lớp `Cache<T>` trong Slide Chương 2 (P41), câu lệnh nào sau đây khởi tạo đúng một bộ nhớ đệm chỉ lưu trữ số nguyên?",
      "options": [
        "`var intCache = Cache[int]();`",
        "`var intCache = Cache<int>();`",
        "`var intCache = generic Cache<int>;`",
        "`var intCache = Cache(int);`"
      ],
      "answer": 1,
      "explain": "Slide Chương 2 (P41): Truyền tham số kiểu trong cặp ngoặc nhọn `<int>`: `var intCache = Cache<int>();`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2b_3",
      "cat": "c3",
      "question": "Phát biểu nào sau đây mô tả đúng về **`List<E>`** trong Dart (Slide Chương 2, P42)?",
      "options": [
        "Lưu các phần tử có thứ tự, truy cập theo chỉ số bắt đầu từ 0 và cho phép phần tử trùng lặp",
        "Không cho phép phần tử trùng lặp và không có thứ tự",
        "Chỉ số phần tử đầu tiên luôn bắt đầu từ 1",
        "Chỉ lưu trữ các cặp khóa – giá trị (key-value)"
      ],
      "answer": 0,
      "explain": "Slide Chương 2 (P42): `List<E>` là danh sách có thứ tự, đánh chỉ số từ 0, cho phép phần tử trùng lặp và mặc định có thể thay đổi kích thước động (growable).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2b_4",
      "cat": "c3",
      "question": "Đoạn mã sau in ra kết quả gì?\n```dart\nList<String> fruits = ['Apple', 'Banana'];\nfruits.add('Orange');\nfruits.insert(1, 'Mango');\nfruits.remove('Banana');\nprint(fruits);\n```",
      "options": [
        "`[Mango, Apple, Orange]`",
        "`[Apple, Orange, Mango]`",
        "`[Apple, Banana, Mango, Orange]`",
        "`[Apple, Mango, Orange]`"
      ],
      "answer": 3,
      "explain": "Slide Chương 2 (P44): Sau `add('Orange')` là `['Apple', 'Banana', 'Orange']`; sau `insert(1, 'Mango')` là `['Apple', 'Mango', 'Banana', 'Orange']`; sau `remove('Banana')` còn `['Apple', 'Mango', 'Orange']`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2b_5",
      "cat": "c3",
      "question": "Trong `List`, sự khác nhau giữa `remove(value)` và `removeAt(index)` là gì?",
      "options": [
        "`remove()` xóa toàn bộ danh sách, còn `removeAt()` xóa phần tử cuối",
        "`remove()` xóa phần tử đầu tiên khớp với giá trị truyền vào, còn `removeAt()` xóa phần tử tại vị trí `index`",
        "`remove()` xóa phần tử tại vị trí chỉ số, còn `removeAt()` xóa theo giá trị",
        "Hai phương thức này hoàn toàn giống nhau"
      ],
      "answer": 1,
      "explain": "Slide Chương 2 (P43–P44): `remove()` xóa phần tử đầu tiên khớp giá trị; `removeAt()` xóa phần tử tại chỉ số chỉ định; `clear()` xóa tất cả phần tử.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2b_6",
      "cat": "c3",
      "question": "Với `List<int> numbers = [1, 2, 3, 4, 5, 6];`, biểu thức `numbers.fold(0, (prev, curr) => prev + curr)` trả về giá trị nào?",
      "options": [
        "`0`",
        "`6`",
        "`21`",
        "`[1, 2, 3, 4, 5, 6]`"
      ],
      "answer": 2,
      "explain": "Slide Chương 2 (P45): `fold` tích lũy từ giá trị khởi tạo `0`: `0 + 1 + 2 + 3 + 4 + 5 + 6 = 21`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2b_7",
      "cat": "c3",
      "question": "Cách khai báo một **`Set<String>` rỗng** đúng cú pháp trong Dart (Slide Chương 2, P46) là gì?",
      "options": [
        "`var emptySet = Set[];`",
        "`var emptySet = {};`",
        "`Set<String> emptySet = [];`",
        "`Set<String> emptySet = <String>{};`"
      ],
      "answer": 3,
      "explain": "Slide Chương 2 (P46): `{}` không chỉ rõ kiểu được hiểu là `Map` rỗng; để tạo `Set` rỗng cần chỉ rõ kiểu như `Set<String> emptySet = <String>{};`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2b_8",
      "cat": "c3",
      "question": "Cho `Set<int> set1 = {1, 2, 3, 4};` và `Set<int> set2 = {3, 4, 5, 6};`. Kết quả của `set1.intersection(set2)` và `set1.difference(set2)` lần lượt là gì?",
      "options": [
        "`{1, 2, 3, 4, 5, 6}` và `{5, 6}`",
        "`{3, 4}` và `{5, 6}`",
        "`{3, 4}` và `{1, 2}`",
        "`{1, 2}` và `{3, 4}`"
      ],
      "answer": 2,
      "explain": "Slide Chương 2 (P47–P48): `intersection()` (phép giao) trả về các phần tử chung `{3, 4}`; `difference()` (phép hiệu `set1 - set2`) trả về các phần tử có trong `set1` nhưng không có trong `set2` là `{1, 2}`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2b_9",
      "cat": "c3",
      "question": "Kết quả của `[1, 2, 2, 3, 3].toSet()` là gì?",
      "options": [
        "`{1, 2, 2, 3, 3}`",
        "`{1, 2, 3}` (kiểu `Set`, tự động loại bỏ phần tử trùng lặp)",
        "Ném ngoại lệ `StateError` vì có phần tử trùng",
        "`[1, 2, 3]` (kiểu `List`)"
      ],
      "answer": 1,
      "explain": "Slide Chương 2 (P46, P48): `Set` chỉ lưu phần tử duy nhất nên `.toSet()` loại bỏ các giá trị trùng lặp và trả về `{1, 2, 3}`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2b_10",
      "cat": "c3",
      "question": "Trong **`Map<K, V>`** (Slide Chương 2, P49), quy tắc về tính duy nhất của khóa (key) và giá trị (value) là gì?",
      "options": [
        "Cả khóa và giá trị đều có thể trùng lặp tự do",
        "Mỗi khóa là duy nhất, nhưng giá trị có thể trùng lặp",
        "Cả khóa và giá trị đều phải duy nhất",
        "Khóa có thể trùng lặp, nhưng giá trị phải duy nhất"
      ],
      "answer": 1,
      "explain": "Slide Chương 2 (P49): Trong `Map<K, V>`, mỗi khóa (key) là duy nhất, còn giá trị (value) có thể trùng lặp.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2b_11",
      "cat": "c3",
      "question": "Khi biến đổi một `Map` bằng phương thức `scores.map((name, score) => ...)`, hàm callback bắt buộc phải trả về đối tượng kiểu gì?",
      "options": [
        "`Set`",
        "`String`",
        "`MapEntry(key, value)`",
        "`List`"
      ],
      "answer": 2,
      "explain": "Slide Chương 2 (P51): Phương thức `map()` trên `Map` nhận `(key, value)` và trả về từng `MapEntry(newKey, newValue)`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2b_12",
      "cat": "c3",
      "question": "Kết quả của đoạn mã sử dụng **Null-aware Spread (`...?`)** sau là gì?\n```dart\nList<int>? nullList;\nvar list3 = [0, ...?nullList, 5];\nprint(list3);\n```",
      "options": [
        "`[0, 5]`",
        "`[]`",
        "Lỗi runtime vì `nullList` là `null`",
        "`[0, null, 5]`"
      ],
      "answer": 0,
      "explain": "Slide Chương 2 (P52–P53): Toán tử `...?` (null-aware spread) kiểm tra nếu collection là `null` thì bỏ qua an toàn, không chèn `null` và không gây lỗi → kết quả `[0, 5]`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2b_13",
      "cat": "c3",
      "question": "Đoạn mã Collection `if` sau in ra kết quả nào?\n```dart\nbool isAdmin = false;\nvar menu = ['Home', 'Profile', if (isAdmin) 'Admin Panel' else 'Member Page'];\nprint(menu);\n```",
      "options": [
        "Lỗi cú pháp vì không thể viết `else` trong `List`",
        "`[Home, Profile]`",
        "`[Home, Profile, Admin Panel]`",
        "`[Home, Profile, Member Page]`"
      ],
      "answer": 3,
      "explain": "Slide Chương 2 (P53): Collection `if` hỗ trợ cả nhánh `else`; vì `isAdmin == false` nên danh sách kết quả là `[Home, Profile, Member Page]`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2b_14",
      "cat": "c3",
      "question": "Đoạn mã Collection `for` kết hợp `if` sau tạo ra danh sách nào?\n```dart\nvar res = [\n  for (int i = 1; i <= 6; i++)\n    if (i % 2 == 0) i * i\n];\n```",
      "options": [
        "`[4, 16, 36]`",
        "`[2, 4, 6]`",
        "`[1, 9, 25]`",
        "`[1, 4, 9, 16, 25, 36]`"
      ],
      "answer": 0,
      "explain": "Slide Chương 2 (P55): Vòng lặp lọc các số chẵn từ 1 đến 6 (`2, 4, 6`) rồi bình phương từng số → `[4, 16, 36]`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2b_15",
      "cat": "c3",
      "question": "Điểm khác biệt quan trọng nhất giữa vòng lặp `while` và `do-while` (Slide Chương 2, P61) là gì?",
      "options": [
        "`while` chỉ dùng cho số nguyên, `do-while` dùng cho chuỗi",
        "`while` kiểm tra điều kiện trước (có thể chạy 0 lần), còn `do-while` thực thi thân vòng lặp ít nhất 1 lần trước khi kiểm tra điều kiện",
        "`while` luôn chạy ít nhất 1 lần còn `do-while` có thể không chạy lần nào",
        "`do-while` không hỗ trợ câu lệnh `break`"
      ],
      "answer": 1,
      "explain": "Slide Chương 2 (P61): `while` kiểm tra điều kiện trước khi chạy; `do-while` chạy thân vòng lặp ít nhất một lần rồi mới kiểm tra điều kiện.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2b_16",
      "cat": "c3",
      "question": "Đoạn mã dùng `break` và `continue` sau in ra các số nào?\n```dart\nfor (int i = 0; i < 10; i++) {\n  if (i == 5) break;\n  if (i % 2 != 0) continue;\n  print(i);\n}\n```",
      "options": [
        "`1, 3`",
        "`0, 2, 4, 6, 8`",
        "`0, 2, 4`",
        "`0, 1, 2, 3, 4`"
      ],
      "answer": 2,
      "explain": "Slide Chương 2 (P62): `continue` bỏ qua các số lẻ (`1, 3`), và `break` dừng hẳn vòng lặp khi `i == 5` → chỉ in ra `0, 2, 4`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2b_17",
      "cat": "c3",
      "question": "Trong `switch-case` của Dart (Slide Chương 2, P64), đoạn mã sau in ra gì?\n```dart\nvar x = 1;\nswitch (x) {\n  case 1:\n    print('One');\n    continue two;\n  two:\n  case 2:\n    print('Two');\n    break;\n}\n```",
      "options": [
        "Lỗi biên dịch vì không được dùng `continue` trong `switch`",
        "Chỉ in `Two`",
        "Chỉ in `One`",
        "In `One` rồi in tiếp `Two`"
      ],
      "answer": 3,
      "explain": "Slide Chương 2 (P64): Dart không tự fall-through, nhưng cho phép nhảy có chủ đích sang một `case` có nhãn bằng lệnh `continue label;` → in `One` rồi nhảy tới nhãn `two:` in tiếp `Two`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2b_18",
      "cat": "c3",
      "question": "Trong `switch-case` của Dart, trường hợp nào sau đây được phép **rơi xuống (fall-through)** sang case tiếp theo?",
      "options": [
        "Chỉ khi case đó trống (không có câu lệnh nào bên trong) để gộp nhiều giá trị cùng xử lý",
        "Mọi case dù có thân lệnh đều tự rơi xuống nếu bỏ `break`",
        "Dart cấm tuyệt đối cả case trống",
        "Chỉ khi giá trị switch là số thực `double`"
      ],
      "answer": 0,
      "explain": "Slide Chương 2 (P64–P65): Dart yêu cầu các case không được fall-through trừ khi case đó trống (như gộp `case Day.saturday: case Day.sunday:`).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2b_19",
      "cat": "c3",
      "question": "Đoạn mã `switch` với Pattern Matching (Slide Chương 2, P66) in ra gì khi `var x = 15;`?\n```dart\nswitch (x) {\n  case < 10: print('Small number');\n  case >= 10 && < 20: print('Medium number');\n  default: print('Large number');\n}\n```",
      "options": [
        "In cả `Medium number` và `Large number`",
        "`Small number`",
        "`Medium number`",
        "`Large number`"
      ],
      "answer": 2,
      "explain": "Slide Chương 2 (P66): Dart hiện đại hỗ trợ pattern matching điều kiện quan hệ trong `switch`; `x = 15` khớp `>= 10 && < 20` nên in `Medium number`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2b_20",
      "cat": "c3",
      "question": "Kết quả của biểu thức Collection `for` với `Map` sau (Slide Chương 2, P55) là gì?\n```dart\nvar wordLengths = {\n  for (String word in ['dart', 'flutter']) word: word.length\n};\n```",
      "options": [
        "Lỗi cú pháp vì `for` chỉ dùng được cho `List`",
        "`[4, 7]`",
        "`{'dart', 'flutter'}`",
        "`{'dart': 4, 'flutter': 7}`"
      ],
      "answer": 3,
      "explain": "Slide Chương 2 (P55): Collection `for` hỗ trợ cả `List`, `Set` và `Map` → tạo ra `{'dart': 4, 'flutter': 7}`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2b_m1",
      "cat": "c3",
      "question": "Những phát biểu nào sau đây ĐÚNG về **Generics** trong Dart (Slide Chương 2, P40–P41)?",
      "options": [
        "Giúp tái sử dụng mã nguồn cho nhiều kiểu dữ liệu khác nhau (vd `Cache<String>`, `Cache<int>`)",
        "Bắt buộc mọi lớp trong Dart phải có ít nhất 2 tham số kiểu `<K, V>`",
        "Đảm bảo an toàn kiểu (type safety) ngay từ lúc biên dịch",
        "Dùng ký hiệu `<T>` làm kiểu giữ chỗ (placeholder)"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explain": "Slide Chương 2 (P40–P41): Generics dùng `<T>` (hoặc nhiều tham số tùy nhu cầu như `Map<K, V>`) để tái sử dụng mã và đảm bảo type safety.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2b_m2",
      "cat": "c3",
      "question": "Những phương thức/thuộc tính nào sau đây dùng để **truy cập hoặc thêm/xóa phần tử trên `List`** theo Slide Chương 2 (P42–P44)?",
      "options": [
        "`remove()`, `removeAt()`, `removeLast()`, `clear()`",
        "`add()`, `insert()`, `addAll()`",
        "`first`, `last`, `length`",
        "`union()`, `intersection()`, `difference()`"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Slide Chương 2 (P42–P44, P47): `union()`, `intersection()`, `difference()` là các phép toán tập hợp của `Set`, không phải của `List`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2b_m3",
      "cat": "c3",
      "question": "Những cách nào sau đây hợp lệ để **duyệt hoặc biến đổi `List<int>`** trong Dart (Slide Chương 2, P45)?",
      "options": [
        "Dùng `numbers.forEach((num) => print(num))`",
        "Dùng vòng lặp `for (int num in numbers)` hoặc `for (int i = 0; i < numbers.length; i++)`",
        "Dùng `numbers.containsKey(...)`",
        "Dùng `numbers.map(...)`, `numbers.where(...)`, `numbers.fold(...)`"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explain": "Slide Chương 2 (P45, P49): `containsKey()` là phương thức của `Map`; `List` dùng `contains()`, `indexOf()`, `where()`, `map()`, `fold()`, `forEach()`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2b_m4",
      "cat": "c3",
      "question": "Những đặc điểm nào sau đây ĐÚNG với **`Set<E>`** trong Dart (Slide Chương 2, P46–P48)?",
      "options": [
        "Truy cập phần tử trực tiếp bằng chỉ số `mySet[0]` giống `List`",
        "Lưu trữ các phần tử duy nhất, thêm phần tử trùng lặp sẽ không làm thay đổi tập hợp",
        "Hiệu quả rất cao cho việc kiểm tra sự tồn tại bằng `contains()`",
        "Hỗ trợ các phép toán tập hợp `union()`, `intersection()`, `difference()`"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explain": "Slide Chương 2 (P46–P48): `Set` là tập hợp phần tử duy nhất không truy cập theo toán tử chỉ số `mySet[0]`, mạnh về `contains()` và các phép toán tập hợp.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2b_m5",
      "cat": "c3",
      "question": "Những thuộc tính và phương thức nào sau đây thuộc về **`Map<K, V>`** trong Slide Chương 2 (P49–P51)?",
      "options": [
        "`keys`, `values`, `entries`",
        "`containsKey()` và `containsValue()`",
        "`removeLast()` và `insert(index, element)`",
        "`forEach((k, v) { ... })` và `map((k, v) => MapEntry(...))`"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explain": "Slide Chương 2 (P49–P51): `removeLast()` và `insert()` là phương thức của `List`; các mục còn lại đều thuộc `Map`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2b_m6",
      "cat": "c3",
      "question": "Những tính năng **Collection Literals nâng cao** nào được giới thiệu trong Slide Chương 2 (P52–P55)?",
      "options": [
        "Collection `for` sinh phần tử bằng vòng lặp cho cả `List`, `Set` và `Map`",
        "Toán tử Spread (`...`) để chèn toàn bộ phần tử từ collection khác",
        "Null-aware Spread (`...?`) an toàn khi collection nguồn có thể `null`",
        "Collection `if` thêm phần tử theo điều kiện"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explain": "Slide Chương 2 (P52–P55) giới thiệu đầy đủ cả 4 kỹ thuật Collection Literals nâng cao này.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2b_m7",
      "cat": "c3",
      "question": "Cho `Set<int> a = {1, 2, 3};` và `Set<int> b = {3, 4};`. Những kết quả nào sau đây là ĐÚNG?",
      "options": [
        "`b.difference(a)` cho `{1, 2}`",
        "`a.difference(b)` cho `{1, 2}`",
        "`a.intersection(b)` cho `{3}`",
        "`a.union(b)` cho `{1, 2, 3, 4}`"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explain": "Slide Chương 2 (P48): `b.difference(a)` lấy phần tử thuộc `b` nhưng không thuộc `a`, nên phải ra `{4}` chứ không phải `{1, 2}`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2b_m8",
      "cat": "c3",
      "question": "Những phát biểu nào sau đây ĐÚNG về **vòng lặp và lệnh điều khiển** trong Dart (Slide Chương 2, P60–P62)?",
      "options": [
        "`for-in` dùng để duyệt qua từng phần tử của một collection",
        "`while` luôn chạy thân vòng lặp ít nhất một lần kể cả khi điều kiện ban đầu là `false`",
        "`break` thoát ngay khỏi vòng lặp, còn `continue` bỏ qua lần lặp hiện tại để sang lần lặp tiếp theo",
        "`do-while` luôn thực thi thân vòng lặp ít nhất một lần"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explain": "Slide Chương 2 (P60–P62): `while` kiểm tra điều kiện trước nên nếu điều kiện ban đầu là `false` sẽ chạy 0 lần.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2b_m9",
      "cat": "c3",
      "question": "Theo Slide Chương 2 (P64–P66), câu lệnh **`switch` trong Dart hiện đại** hỗ trợ những tính năng nào sau đây?",
      "options": [
        "Gộp nhiều case trống liên tiếp để dùng chung một khối xử lý",
        "So khớp trực tiếp trên kiểu `String` và `enum`",
        "Pattern matching với điều kiện quan hệ như `case >= 10 && < 20:`",
        "Nhảy có chủ đích tới case khác bằng nhãn kết hợp `continue label;`"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explain": "Slide Chương 2 (P64–P66): Tất cả 4 tính năng trên đều được minh họa trực tiếp bằng ví dụ trong slide.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2b_m10",
      "cat": "c3",
      "question": "Trong ví dụ quản lý danh sách sinh viên (Slide Chương 2, P56–P57), những kỹ thuật nào được kết hợp để xử lý `List<Map<String, dynamic>> students`?",
      "options": [
        "Dùng `scores.fold(0, (sum, score) => sum + score) / scores.length` để tính điểm trung bình",
        "Dùng `{for (var s in students) s['age']}` tạo `Set` các độ tuổi duy nhất",
        "Dùng `{for (var s in students) s['name']: s['average']}` tạo `Map` tên → điểm trung bình",
        "Dùng `students.where((s) => s['average'] >= 85).toList()` để lọc sinh viên giỏi"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explain": "Slide Chương 2 (P56–P57): Ví dụ tổng hợp kết hợp nhuần nhuyễn cả `fold`, `where`, Set comprehension và Map comprehension.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2c_1",
      "cat": "c4",
      "question": "Khi thực thi `int.parse('abc')` trong Dart, loại ngoại lệ nào sẽ được ném ra?",
      "options": [
        "`RangeError`",
        "`StateError`",
        "`SocketException`",
        "`FormatException`"
      ],
      "answer": 3,
      "explain": "Slide Chương 2 (P69–P70): `FormatException` xảy ra khi dữ liệu sai định dạng, ví dụ parse chuỗi `'abc'` thành số nguyên.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2c_2",
      "cat": "c4",
      "question": "Cho `List<int> numbers = [1, 2, 3];`. Khi truy cập `numbers[5]`, Dart sẽ ném ra ngoại lệ nào?",
      "options": [
        "`RangeError`",
        "`TimeoutException`",
        "`ArgumentError`",
        "`FormatException`"
      ],
      "answer": 0,
      "explain": "Slide Chương 2 (P69–P70): Truy cập chỉ số nằm ngoài phạm vi hợp lệ của `List` ném ra `RangeError`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2c_3",
      "cat": "c4",
      "question": "Để định nghĩa một **ngoại lệ tùy chỉnh (Custom Exception)** trong Dart theo Slide Chương 2 (P72), cú pháp chuẩn là gì?",
      "options": [
        "`enum InvalidAgeException extends Exception { ... }`",
        "`class InvalidAgeException with Error { ... }`",
        "`exception InvalidAgeException { ... }`",
        "`class InvalidAgeException implements Exception { ... }`"
      ],
      "answer": 3,
      "explain": "Slide Chương 2 (P72): Tạo ngoại lệ tùy chỉnh bằng cách khai báo lớp `implements Exception` (thường ghi đè `toString()` để mô tả lỗi).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2c_4",
      "cat": "c4",
      "question": "Trong cấu trúc bắt ngoại lệ của Dart (Slide Chương 2, P73–P74), từ khóa **`on`** dùng để làm gì?",
      "options": [
        "Dùng để ném ngoại lệ ra ngoài hàm",
        "Dùng để bỏ qua mọi ngoại lệ mà không cần xử lý",
        "Dùng để bắt một loại ngoại lệ cụ thể theo kiểu (vd: `on StateError catch (e)`)",
        "Dùng để thay thế hoàn toàn khối `finally`"
      ],
      "answer": 2,
      "explain": "Slide Chương 2 (P73–P74): `on` bắt ngoại lệ cụ thể theo kiểu, còn `catch(e, stackTrace)` lấy đối tượng ngoại lệ `e` và dấu vết ngăn xếp `stackTrace`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2c_5",
      "cat": "c4",
      "question": "Trong `catch (e, s)`, hai tham số `e` và `s` lần lượt đại diện cho thông tin gì?",
      "options": [
        "`e` là thông điệp thành công, `s` là đối tượng ngoại lệ",
        "`e` là đối tượng ngoại lệ, `s` là `stackTrace` (dấu vết ngăn xếp lời gọi)",
        "`e` là mã lỗi số nguyên, `s` là tên tệp nguồn",
        "`e` là thời gian xảy ra lỗi, `s` là trạng thái bộ nhớ"
      ],
      "answer": 1,
      "explain": "Slide Chương 2 (P73–P74): `catch (e, stackTrace)` cho phép lấy thông tin đối tượng ngoại lệ (`e`) và dấu vết ngăn xếp (`stackTrace`).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2c_6",
      "cat": "c4",
      "question": "Đặc tính quan trọng nhất của khối **`finally`** trong xử lý ngoại lệ Dart (Slide Chương 2, P75) là gì?",
      "options": [
        "Chỉ chạy khi KHÔNG có ngoại lệ xảy ra",
        "Chỉ chạy khi có ngoại lệ xảy ra",
        "Luôn được thực thi bất kể có ngoại lệ hay không, ngay cả khi có lệnh `return` trong `try` hoặc `catch`",
        "Bị bỏ qua nếu gặp `on FileSystemException`"
      ],
      "answer": 2,
      "explain": "Slide Chương 2 (P75): Khối `finally` luôn chạy (kể cả khi có `return` trong `try`/`catch`), dùng để giải phóng tài nguyên (file, database, socket) tránh memory/resource leak.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2c_7",
      "cat": "c4",
      "question": "Để xử lý lỗi trong chuỗi `Future` hoặc trên một `Stream` theo Slide Chương 2 (P77–P78), ta lần lượt dùng hai phương thức nào?",
      "options": [
        "`Future.finally()` và `Stream.throwError()`",
        "`Future.onError()` và `Stream.tryCatch()`",
        "`Future.stop()` và `Stream.ignore()`",
        "`Future.catchError()` và `Stream.handleError()`"
      ],
      "answer": 3,
      "explain": "Slide Chương 2 (P77–P78): Xử lý ngoại lệ bất đồng bộ dùng `try-catch` với `await`, `Future.catchError()` cho Future chains và `Stream.handleError()` cho Stream.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2c_8",
      "cat": "c4",
      "question": "Trong các nguyên tắc **Best Practices** xử lý ngoại lệ (Slide Chương 2, P79–P80), viết khối `catch (e) { }` hoàn toàn trống rỗng vi phạm nguyên tắc nào?",
      "options": [
        "Specific Exceptions",
        "Meaningful Messages",
        "Fail Fast",
        "Don't Catch and Ignore (không bắt ngoại lệ rồi bỏ qua im lặng)"
      ],
      "answer": 3,
      "explain": "Slide Chương 2 (P79–P80): Bắt ngoại lệ rồi bỏ qua trong khối `catch (e) {}` trống là lỗi rất nguy hiểm, vi phạm nguyên tắc Don't Catch and Ignore.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2c_9",
      "cat": "c4",
      "question": "Trong Dart, hàm được gọi là **first-class objects** (Slide Chương 2, P82) có nghĩa là gì?",
      "options": [
        "Hàm không bao giờ có kiểu trả về",
        "Hàm có thể gán cho biến, truyền làm tham số cho hàm khác hoặc được trả về từ hàm",
        "Hàm luôn phải được đặt bên trong một `class`",
        "Mỗi tệp Dart chỉ được phép có duy nhất một hàm"
      ],
      "answer": 1,
      "explain": "Slide Chương 2 (P82): Hàm là first-class objects — ví dụ `Function calculator = add; int result = calculator(5, 3);`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2c_10",
      "cat": "c4",
      "question": "Cú pháp khai báo tham số nào sau đây dùng cho **Optional Positional Parameters** (tham số tùy chọn theo vị trí) trong Dart?",
      "options": [
        "`String greet(String name, optional String title)`",
        "`String greet(String name, {String title = 'Mr'})`",
        "`String greet(String name, [String title = 'Mr'])`",
        "`String greet(String name, <String title = 'Mr'>)`"
      ],
      "answer": 2,
      "explain": "Slide Chương 2 (P83): Optional Positional đặt trong ngoặc vuông `[...]`, còn Named Parameters đặt trong ngoặc nhọn `{...}`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2c_11",
      "cat": "c4",
      "question": "Cho hàm khai báo theo Slide Chương 2 (P83):\n```dart\nvoid createUser({required String name, int age = 18, String? email}) { ... }\n```\nLời gọi hàm nào sau đây là **HỢP LỆ**?",
      "options": [
        "`createUser('Alice', 20);`",
        "`createUser(age: 20);`",
        "`createUser(name: 'Alice', email: 'alice@email.com');`",
        "`createUser(required: 'Alice');`"
      ],
      "answer": 2,
      "explain": "Slide Chương 2 (P83): `name` là tham số đặt tên bắt buộc (`required`), `age` có giá trị mặc định `18`, `email` là nullable tùy chọn → gọi bằng tên `createUser(name: 'Alice', email: ...)`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2c_12",
      "cat": "c4",
      "question": "Cú pháp mũi tên (**Arrow syntax `=>`**) trong Dart (Slide Chương 2, P84) được áp dụng cho loại hàm nào?",
      "options": [
        "Hàm có nhiều câu lệnh `if-else` và nhiều vòng lặp `for` bên trong",
        "Hàm chỉ gồm một biểu thức duy nhất và tự động `return` kết quả biểu thức đó",
        "Chỉ dùng được cho hàm `void main()`",
        "Chỉ dùng được khi khai báo trong `abstract class`"
      ],
      "answer": 1,
      "explain": "Slide Chương 2 (P84): Arrow syntax (`=>`) là cú pháp rút gọn cho hàm gồm một biểu thức duy nhất và tự động trả về kết quả biểu thức.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2c_13",
      "cat": "c4",
      "question": "Đoạn mã minh họa **Closure** sau (Slide Chương 2, P86) in ra kết quả lần lượt là gì?\n```dart\nFunction createCounter() {\n  int count = 0;\n  return () { count++; return count; };\n}\nvar c1 = createCounter();\nvar c2 = createCounter();\nprint(c1());\nprint(c1());\nprint(c2());\n```",
      "options": [
        "`0`, `1`, `0`",
        "`1`, `2`, `1`",
        "`1`, `2`, `3`",
        "`1`, `1`, `1`"
      ],
      "answer": 1,
      "explain": "Slide Chương 2 (P86): Mỗi lần gọi `createCounter()` tạo một closure độc lập \"nhớ\" biến `count` riêng của nó → `c1()` ra `1`, `c1()` ra `2`, còn `c2()` bắt đầu riêng từ `1`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2c_14",
      "cat": "c4",
      "question": "Đoạn mã minh họa **Higher-Order Function (`compose`)** sau (Slide Chương 2, P88) in ra giá trị nào?\n```dart\nFunction compose(Function f, Function g) => (x) => f(g(x));\nvar addOne = (int x) => x + 1;\nvar multiplyTwo = (int x) => x * 2;\nvar addThenMultiply = compose(multiplyTwo, addOne);\nprint(addThenMultiply(5));\n```",
      "options": [
        "`12`",
        "`10`",
        "`11`",
        "`7`"
      ],
      "answer": 0,
      "explain": "Slide Chương 2 (P88): `compose(multiplyTwo, addOne)(5)` thực thi `multiplyTwo(addOne(5))` = `(5 + 1) * 2 = 12`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2c_15",
      "cat": "c4",
      "question": "Trong Functional Programming với Collections (Slide Chương 2, P89–P90), sự khác nhau giữa `any()` và `every()` là gì?",
      "options": [
        "`any()` trả về `true` nếu có ít nhất 1 phần tử thỏa điều kiện; `every()` chỉ trả về `true` khi tất cả phần tử đều thỏa điều kiện",
        "`any()` lọc ra danh sách mới; `every()` tính tổng danh sách",
        "`any()` chỉ chạy trên `Set`; `every()` chỉ chạy trên `Map`",
        "Cả hai đều trả về kiểu `List`"
      ],
      "answer": 0,
      "explain": "Slide Chương 2 (P89–P90): `numbers.any((n) => n % 2 == 0)` kiểm tra có ít nhất 1 số chẵn; `numbers.every((n) => n > 0)` kiểm tra mọi phần tử đều dương.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2c_16",
      "cat": "c4",
      "question": "Với `List<int> numbers = [1, 2, 3, 4, 5, 6];`, kết quả của chuỗi phương thức sau là gì?\n```dart\nvar res = numbers.where((n) => n % 2 == 0).map((n) => n * n).where((n) => n > 10).toList();\n```",
      "options": [
        "`[4, 16, 36]`",
        "`[16, 36]`",
        "`[36]`",
        "`[2, 4, 6]`"
      ],
      "answer": 1,
      "explain": "Slide Chương 2 (P90): Lọc số chẵn `[2, 4, 6]` → bình phương `[4, 16, 36]` → lọc `> 10` còn `[16, 36]`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s2c_17",
      "cat": "c4",
      "question": "Trong **Đệ quy (Recursion)** (Slide Chương 2, P91), điều gì bắt buộc phải có để hàm đệ quy không rơi vào vòng lặp vô hạn gây **stack overflow**?",
      "options": [
        "Khối `finally`",
        "Ít nhất một vòng lặp `for`",
        "Từ khóa `async`",
        "Điều kiện dừng (base case)"
      ],
      "answer": 3,
      "explain": "Slide Chương 2 (P91–P92): Hàm đệ quy gọi chính nó, bắt buộc có base case (ví dụ `if (n <= 1) return 1;` trong `factorial`) để dừng và tránh stack overflow.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2c_18",
      "cat": "c4",
      "question": "Trong quản lý thư viện Dart (Slide Chương 2, P93), câu lệnh `import 'dart:math' as math;` có tác dụng gì?",
      "options": [
        "Đặt tiền tố (prefix) `math` để tránh xung đột tên (conflict) với các thư viện khác",
        "Chỉ nạp các hàm số nguyên trong `dart:math`",
        "Ẩn toàn bộ nội dung của `dart:math`",
        "Tải gói `math` từ `pub.dev` về máy"
      ],
      "answer": 0,
      "explain": "Slide Chương 2 (P93): Dùng `as prefix` đặt tiền tố (vd `math.sqrt(16)`, `math.pi`) giúp tránh xung đột tên giữa các thư viện.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2c_19",
      "cat": "c4",
      "question": "Sự khác nhau giữa từ khóa **`show`** và **`hide`** khi import thư viện trong Dart (Slide Chương 2, P93) là gì?",
      "options": [
        "`show` chỉ nạp các symbol được liệt kê; `hide` nạp tất cả ngoại trừ các symbol bị liệt kê",
        "`show` ẩn symbol; `hide` hiển thị symbol",
        "`show` chỉ dùng cho package từ `pub.dev`; `hide` chỉ dùng cho `dart:core`",
        "Cả hai từ khóa đều dùng để đổi tên thư viện"
      ],
      "answer": 0,
      "explain": "Slide Chương 2 (P93): `import 'dart:math' show sin, cos, pi;` chỉ nhập 3 symbol này; `import 'dart:math' hide tan;` nhập mọi thứ trừ `tan`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s2c_20",
      "cat": "c4",
      "question": "Kho gói thư viện chính thức và tệp cấu hình quản lý các gói phụ thuộc của dự án Dart (Slide Chương 2, P93) lần lượt là gì?",
      "options": [
        "`npmjs.com` và `package.json`",
        "`maven.org` và `pom.xml`",
        "`pub.dev` và `pubspec.yaml`",
        "`pypi.org` và `requirements.txt`"
      ],
      "answer": 2,
      "explain": "Slide Chương 2 (P93): Quản lý package trong Dart sử dụng kho `pub.dev` và tệp cấu hình `pubspec.yaml`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2c_m1",
      "cat": "c4",
      "question": "Những loại ngoại lệ nào sau đây nằm trong danh sách các ngoại lệ phổ biến được giới thiệu ở Slide Chương 2 (P69)?",
      "options": [
        "`PointerArithmeticError` và `SegmentationFaultException`",
        "`FileSystemException`, `SocketException` và `TimeoutException`",
        "`ArgumentError` (tham số không hợp lệ) và `StateError` (trạng thái đối tượng không hợp lệ)",
        "`FormatException` (lỗi định dạng khi parse) và `RangeError` (truy cập index ngoài phạm vi)"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explain": "Slide Chương 2 (P69): 7 ngoại lệ phổ biến gồm `FormatException`, `RangeError`, `ArgumentError`, `StateError`, `FileSystemException`, `SocketException`, `TimeoutException`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2c_m2",
      "cat": "c4",
      "question": "Theo Slide Chương 2 (P68), những lý do nào giải thích **tại sao cần xử lý ngoại lệ** trong ứng dụng?",
      "options": [
        "Tăng độ tin cậy và ổn định của ứng dụng",
        "Cung cấp thông báo lỗi có ý nghĩa cho người dùng",
        "Cho phép chương trình phục hồi từ lỗi và giúp debug/bảo trì dễ dàng hơn",
        "Giúp trình biên dịch tự động sửa lỗi cú pháp mà không cần lập trình viên"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Slide Chương 2 (P68): Xử lý ngoại lệ giúp tăng độ tin cậy, đưa ra thông báo rõ ràng, phục hồi từ lỗi và dễ debug/bảo trì.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2c_m3",
      "cat": "c4",
      "question": "Những phát biểu nào sau đây ĐÚNG về **cơ chế `try`, `on`, `catch` và `finally`** (Slide Chương 2, P73–P76)?",
      "options": [
        "Khối `finally` chỉ chạy khi ngoại lệ không được bắt bởi bất kỳ nhánh `catch` nào",
        "Khối `finally` luôn được thực thi ngay cả khi có `return` trong `try` hoặc `catch`",
        "Có thể kết hợp nhiều nhánh `on SpecificException` và một nhánh `catch (e, stackTrace)` chung trong cùng một khối",
        "Nên dùng khối `finally` để giải phóng tài nguyên như file, kết nối database, socket"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explain": "Slide Chương 2 (P73–P76): `finally` luôn chạy trong mọi trường hợp (có hay không có ngoại lệ, có hay không có `return`).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2c_m4",
      "cat": "c4",
      "question": "Những nguyên tắc nào thuộc bộ **5 Best Practices xử lý ngoại lệ** trong Slide Chương 2 (P79)?",
      "options": [
        "Fail Fast (phát hiện và báo lỗi sớm nhất có thể)",
        "Don't Catch and Ignore & Resource Management trong `finally`",
        "Catch Everything Silently (luôn dùng `catch (e) {}` trống để ẩn mọi lỗi)",
        "Specific Exceptions (dùng ngoại lệ cụ thể thay vì chung chung) & Meaningful Messages"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explain": "Slide Chương 2 (P79): 5 Best Practices gồm Fail Fast, Specific Exceptions, Meaningful Messages, Don't Catch and Ignore và Resource Management trong `finally`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2c_m5",
      "cat": "c4",
      "question": "Những loại tham số hàm nào sau đây được Dart hỗ trợ theo Slide Chương 2 (P83)?",
      "options": [
        "Named Parameters (theo tên trong `{}`) và Required Named (thêm `required`)",
        "Default Values (gán giá trị mặc định cho tham số)",
        "Required Positional (bắt buộc theo thứ tự) và Optional Positional (tùy chọn trong `[]`)",
        "Pointer Parameters (truyền địa chỉ bộ nhớ trực tiếp bằng `*` và `&`)"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Slide Chương 2 (P83): 5 loại tham số gồm Required Positional, Optional Positional `[]`, Named `{}`, Required Named `required` và Default Values.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2c_m6",
      "cat": "c4",
      "question": "Những phát biểu nào sau đây ĐÚNG về **Closures và Lexical Scope** trong Dart (Slide Chương 2, P86)?",
      "options": [
        "Lexical scope nghĩa là phạm vi biến được xác định tại thời điểm biên dịch (compile-time)",
        "Closure rất hữu ích khi xây dựng factory functions và callbacks",
        "Biến cục bộ trong hàm tạo closure luôn bị xóa ngay khi hàm cha vừa kết thúc nên closure không đọc được",
        "Closure là hàm có thể truy cập và \"nhớ\" các biến từ phạm vi bên ngoài nơi nó được tạo"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explain": "Slide Chương 2 (P86): Closure giữ lại môi trường (các biến ở scope bao ngoài) nơi nó được tạo ra, ví dụ `makeMultiplier(factor)` nhớ giá trị `factor`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2c_m7",
      "cat": "c4",
      "question": "Những đặc trưng nào sau đây đúng với **Higher-Order Functions** (Slide Chương 2, P87–P88)?",
      "options": [
        "Giúp tăng tính tái sử dụng và tính linh hoạt trong lập trình hàm",
        "Bắt buộc phải là hàm đệ quy mới được gọi là Higher-Order Function",
        "Là hàm có thể nhận một hàm khác làm tham số (vd: `executeOperation(a, b, operation)`)",
        "Là hàm có thể trả về một hàm khác (vd: `createValidator(minLength)`, `compose(f, g)`)"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explain": "Slide Chương 2 (P87–P88): Higher-Order Function nhận hàm làm tham số và/hoặc trả về hàm, không yêu cầu phải là đệ quy.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2c_m8",
      "cat": "c4",
      "question": "Những phương thức nào sau đây thuộc nhóm **Functional Programming với Collections** được nêu trong Slide Chương 2 (P89–P90)?",
      "options": [
        "`forEach()`, `any()` và `every()`",
        "`throw()` và `finally()`",
        "`fold()` / `reduce()` (tính toán tích lũy)",
        "`map()` (biến đổi từng phần tử) và `where()` (lọc theo điều kiện)"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explain": "Slide Chương 2 (P89–P90): Các phương thức lập trình hàm trên collections gồm `map`, `where`, `fold`/`reduce`, `forEach`, `any`, `every` và hỗ trợ method chaining.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2c_m9",
      "cat": "c4",
      "question": "Những phát biểu nào sau đây ĐÚNG về **Đệ quy (Recursion)** theo Slide Chương 2 (P91–P92)?",
      "options": [
        "Hàm đệ quy là hàm gọi lại chính nó để giải quyết bài toán con nhỏ hơn",
        "Cần có điều kiện dừng (base case) và phải cẩn thận với lỗi stack overflow",
        "Hữu ích cho bài toán/cấu trúc phân cấp (ví dụ `factorial`, `fibonacci`, `binarySearch`)",
        "Đệ quy trong Dart không thể sử dụng tham số tùy chọn `[int index = 0]`"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Slide Chương 2 (P91–P92): Trong slide có ví dụ `sumList(List<int> list, [int index = 0])` và `binarySearch(..., [int left = 0, int? right])` sử dụng tham số tùy chọn rất gọn.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s2c_m10",
      "cat": "c4",
      "question": "Những khái niệm và cú pháp nào thuộc phần **Thư viện Dart và Package Management** (Slide Chương 2, P93)?",
      "options": [
        "Các thư viện tích hợp sẵn: `dart:core`, `dart:math`, `dart:io`, `dart:async`",
        "Khai báo phụ thuộc gói từ `pub.dev` trong tệp `pubspec.yaml`",
        "Tổ chức mã nguồn trong thư viện bằng `part` và `part of`",
        "Chiến lược import: `as` (prefix), `show` (chọn symbol), `hide` (loại trừ symbol)"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explain": "Slide Chương 2 (P93): Cả 4 mục trên đều được trình bày trong slide Thư viện Dart và Package Management.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3a_1",
      "cat": "c5",
      "question": "Trong OOP (Slide Chương 3, P5 & P7), sự khác biệt cơ bản giữa **Lớp (Class)** và **Đối tượng (Object)** là gì?",
      "options": [
        "Lớp chỉ chứa phương thức còn đối tượng chỉ chứa thuộc tính",
        "Lớp là bản thiết kế định nghĩa thuộc tính và phương thức; Đối tượng là một thể hiện cụ thể của lớp có trạng thái và hành vi riêng",
        "Mỗi lớp chỉ có thể tạo ra tối đa một đối tượng duy nhất",
        "Đối tượng là bản thiết kế; Lớp là dữ liệu cụ thể trong bộ nhớ"
      ],
      "answer": 1,
      "explain": "Slide Chương 3 (P5, P7): Class là bản thiết kế, Object là thể hiện cụ thể của class; có thể tạo nhiều đối tượng từ cùng một lớp với trạng thái khác nhau.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3a_2",
      "cat": "c5",
      "question": "Để truy cập thuộc tính hoặc gọi phương thức của một đối tượng trong Dart (Slide Chương 3, P15), ta sử dụng toán tử nào?",
      "options": [
        "Toán tử dấu phẩy `,`",
        "Toán tử mũi tên `->`",
        "Toán tử hai chấm `::`",
        "Toán tử chấm `.`"
      ],
      "answer": 3,
      "explain": "Slide Chương 3 (P15–P16): Dùng toán tử chấm (`.`) trên đối tượng, ví dụ `student1.name`, `student1.study()`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s3a_3",
      "cat": "c5",
      "question": "Trong Dart (Slide Chương 3, P20), làm thế nào để đánh dấu một thuộc tính hoặc phương thức là **private**?",
      "options": [
        "Đặt dấu `#` ở đầu tên thành viên",
        "Đặt dấu gạch dưới (`_`) ở đầu tên thành viên (vd: `_balance`, `_age`)",
        "Đặt từ khóa `protected` trước tên thành viên",
        "Đặt từ khóa `private` trước tên thành viên"
      ],
      "answer": 1,
      "explain": "Slide Chương 3 (P20–P21): Dart không dùng từ khóa `private`; thành viên bắt đầu bằng dấu gạch dưới (`_`) là private trong phạm vi lớp/thư viện.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s3a_4",
      "cat": "c5",
      "question": "Về quyền truy cập **`protected`** trong Dart, Slide Chương 3 (P20) khẳng định điều gì?",
      "options": [
        "Tất cả thành viên trong Dart đều mặc định là `protected`",
        "Dart có từ khóa `protected` giống hệt Java/C++",
        "Dart không hỗ trợ trực tiếp từ khóa `protected`, nhưng có thể áp dụng quy ước tương tự thông qua thư viện và lớp con",
        "Mọi biến bắt đầu bằng `__` (hai dấu gạch dưới) là `protected`"
      ],
      "answer": 2,
      "explain": "Slide Chương 3 (P20): Dart không hỗ trợ trực tiếp từ khóa `protected`; chỉ có public (mặc định) và private (dấu `_` cấp lớp/thư viện).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3a_5",
      "cat": "c5",
      "question": "Nguyên tắc **Đóng gói (Encapsulation)** được minh họa qua lớp `BankAccount` (Slide Chương 3, P18–P19) bằng cách nào?",
      "options": [
        "Ẩn `_accountNumber` và `_balance` ở mức private, chỉ cho tương tác qua các phương thức công khai `deposit()`, `withdraw()` và getter `balance`",
        "Không sử dụng bất kỳ constructor nào",
        "Khai báo `_balance` là public để mọi nơi tự cộng trừ trực tiếp",
        "Khai báo toàn bộ thuộc tính là `static`"
      ],
      "answer": 0,
      "explain": "Slide Chương 3 (P18–P19): Đóng gói bảo vệ tính toàn vẹn dữ liệu bằng cách ẩn thuộc tính bằng `_` và kiểm soát thao tác qua phương thức public/getter/setter.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3a_6",
      "cat": "c5",
      "question": "Đặc điểm chính của **thành viên tĩnh (`static`)** trong lớp Dart (Slide Chương 3, P23–P24) là gì?",
      "options": [
        "Gắn với từng đối tượng riêng lẻ, bắt buộc tạo đối tượng mới truy cập được",
        "Liên kết với lớp thay vì các thể hiện; có thể truy cập trực tiếp qua tên lớp (vd `MathUtils.square(5.0)`) mà không cần tạo đối tượng",
        "Tự động biến thuộc tính thành private",
        "Chỉ dùng được bên trong constructor"
      ],
      "answer": 1,
      "explain": "Slide Chương 3 (P23–P24): Thành viên `static` thuộc về lớp, dùng để lưu giá trị chung hoặc hàm tiện ích và gọi trực tiếp qua tên lớp.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s3a_7",
      "cat": "c5",
      "question": "Trong lớp `User` có khai báo `final String username;`, khi nào giá trị của `username` có thể được gán và sau đó có đổi được không?",
      "options": [
        "Chỉ được gán giá trị cố định tại thời điểm biên dịch giống `static const`",
        "Có thể thay đổi giá trị nhiều lần qua setter",
        "Bắt buộc phải gán giá trị `null`",
        "Được gán một lần duy nhất khi khởi tạo đối tượng (vd qua constructor) và không thể thay đổi sau đó"
      ],
      "answer": 3,
      "explain": "Slide Chương 3 (P27–P28): Thành viên `final` được gán một lần duy nhất (thường qua constructor khi tạo từng đối tượng) và không thể thay đổi sau khi đã gán.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s3a_8",
      "cat": "c5",
      "question": "Trong ví dụ `late final String applicationName = _getAppNameFromConfig();` (Slide Chương 3, P31), hàm `_getAppNameFromConfig()` được gọi khi nào?",
      "options": [
        "Chỉ được gọi một lần duy nhất ở lần đầu tiên biến `applicationName` được truy cập (lazy initialization)",
        "Không bao giờ được gọi",
        "Được gọi lại mỗi lần in biến `applicationName`",
        "Ngay lập tức khi chương trình vừa khởi động trước hàm `main()`"
      ],
      "answer": 0,
      "explain": "Slide Chương 3 (P29–P31): `late` hỗ trợ lazy initialization — hàm khởi tạo chỉ chạy một lần duy nhất ở lần truy cập đầu tiên; các lần truy cập sau dùng lại kết quả.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s3a_9",
      "cat": "c5",
      "question": "Theo Slide Chương 3 (P32–P33), vai trò chính của **Setter (`set`)** trong OOP là gì?",
      "options": [
        "Kiểm soát việc gán giá trị cho thuộc tính (kiểm tra tính hợp lệ/validation), ngăn chặn gán sai để bảo vệ tính toàn vẹn dữ liệu",
        "Cho phép truy cập trực tiếp thuộc tính private từ bên ngoài mà không kiểm tra",
        "Thay thế constructor khi tạo đối tượng mới",
        "Tăng tốc độ biên dịch AOT"
      ],
      "answer": 0,
      "explain": "Slide Chương 3 (P32–P33): Getter dùng để lấy/tính giá trị an toàn như thuộc tính chỉ đọc; Setter dùng để kiểm soát logic gán (vd `if (newAge >= 0)`).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3a_10",
      "cat": "c5",
      "question": "Phát biểu nào sau đây ĐÚNG về **Constructor (Phương thức khởi tạo)** trong Dart (Slide Chương 3, P35, P42)?",
      "options": [
        "Constructor không thể nhận tham số",
        "Một lớp trong Dart chỉ được có duy nhất 1 constructor",
        "Constructor phải khai báo kiểu trả về là `void`",
        "Constructor có cùng tên với lớp, không có kiểu trả về; nếu không khai báo constructor nào thì Dart tự tạo constructor mặc định không tham số"
      ],
      "answer": 3,
      "explain": "Slide Chương 3 (P35, P42): Constructor cùng tên với lớp, không có kiểu trả về; Dart tự tạo constructor mặc định không tham số nếu lớp không định nghĩa constructor nào.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3a_11",
      "cat": "c5",
      "question": "**Generative Constructor (Hàm tạo tổng quát)** trong Dart (Slide Chương 3, P37) có nhiệm vụ chính là gì?",
      "options": [
        "Chuyển đổi đối tượng thành chuỗi JSON",
        "Cấp phát bộ nhớ tạo ra một thể hiện mới (new instance) của lớp và khởi tạo các thuộc tính của đối tượng đó",
        "Luôn trả về một thể hiện cũ đã lưu trong cache",
        "Hủy đối tượng khỏi bộ nhớ"
      ],
      "answer": 1,
      "explain": "Slide Chương 3 (P37–P38): Generative Constructor là hàm tạo thông thường (đối lập với Factory Constructor), luôn tạo ra một thể hiện mới của lớp.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3a_12",
      "cat": "c5",
      "question": "Tại sao Dart cung cấp **Named Constructor (Phương thức khởi tạo có tên)** như `Point.origin()`, `Point.fromJson()` (Slide Chương 3, P39–P40)?",
      "options": [
        "Vì Dart không hỗ trợ constructor overloading (nhiều hàm tạo không tên khác tham số), nên Named Constructor cung cấp nhiều cách khởi tạo rõ ràng cho cùng một lớp",
        "Vì Dart không cho phép tạo constructor có tham số",
        "Vì Named Constructor là cách duy nhất để khai báo biến `static`",
        "Vì Named Constructor tự động biến lớp thành `abstract class`"
      ],
      "answer": 0,
      "explain": "Slide Chương 3 (P39–P40): Dart không hỗ trợ constructor overloading, nên Named Constructor giải quyết việc khởi tạo đối tượng từ nhiều nguồn/quy tắc khác nhau với tên rõ ràng.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3a_13",
      "cat": "c5",
      "question": "Trong cú pháp `Circle(this.radius) : area = 3.14 * radius * radius;` (Slide Chương 3, P44–P45), phần sau dấu hai chấm (`:`) được gọi là gì và chạy ở thời điểm nào?",
      "options": [
        "Named Constructor — chạy song song với thân constructor",
        "Cascade operator — chạy sau thân constructor",
        "Danh sách khởi tạo (Initializer List) — chạy TRƯỚC khi thực thi thân của constructor",
        "Factory body — chạy sau khi hàm `main()` kết thúc"
      ],
      "answer": 2,
      "explain": "Slide Chương 3 (P44–P46): Initializer list bắt đầu bằng dấu `:` và thực thi TRƯỚC thân constructor, rất phù hợp để khởi tạo thuộc tính `final`, tính toán ngay giá trị ban đầu hoặc gọi `super()`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s3a_14",
      "cat": "c5",
      "question": "Đoạn mã nào sau đây là ví dụ chuẩn về **Redirecting Constructor (Phương thức khởi tạo chuyển hướng)** trong Slide Chương 3 (P48)?",
      "options": [
        "`factory Point.origin() => Point(0, 0);`",
        "`static Point origin() => Point(0, 0);`",
        "`Point.origin() : super(0, 0);`",
        "`Point.origin() : this(0, 0);`"
      ],
      "answer": 3,
      "explain": "Slide Chương 3 (P47–P48): Redirecting Constructor dùng `: this(...)` để ủy quyền sang một constructor khác trong cùng lớp nhằm tái sử dụng logic khởi tạo.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s3a_15",
      "cat": "c5",
      "question": "Điểm khác biệt cốt lõi giữa **Factory Constructor** và **Generative Constructor** (Slide Chương 3, P49–P50) là gì?",
      "options": [
        "Factory Constructor không bắt buộc tạo đối tượng mới mà có thể trả về thể hiện đã tồn tại (vd Singleton) hoặc đối tượng khác tùy logic",
        "Factory Constructor không thể chứa câu lệnh `return`",
        "Generative Constructor không thể nhận tham số",
        "Factory Constructor chỉ dùng cho các thuộc tính `const`"
      ],
      "answer": 0,
      "explain": "Slide Chương 3 (P49–P50): Factory constructor kiểm soát quá trình khởi tạo và có thể trả về thể hiện đã tồn tại (như `Database._instance`) hoặc tạo thể hiện mới tùy điều kiện.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3a_16",
      "cat": "c5",
      "question": "Đoạn mã sau (Slide Chương 3, P50) in ra kết quả gì?\n```dart\nclass Database {\n  static Database? _instance;\n  factory Database() => _instance ??= Database._internal();\n  Database._internal();\n}\nvoid main() {\n  Database db1 = Database();\n  Database db2 = Database();\n  print(identical(db1, db2));\n}\n```",
      "options": [
        "`null`",
        "`false`",
        "`true` (cả `db1` và `db2` trỏ tới cùng một thể hiện duy nhất)",
        "Lỗi biên dịch vì `_internal()` là private"
      ],
      "answer": 2,
      "explain": "Slide Chương 3 (P50): Factory constructor kiểm tra `_instance ??= Database._internal()` nên mọi lần gọi `Database()` đều trả về cùng một thể hiện → `identical(db1, db2)` là `true`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s3a_17",
      "cat": "c5",
      "question": "Điều kiện bắt buộc để một lớp có thể khai báo **Constant Constructor (`const Point(this.x, this.y)`)** (Slide Chương 3, P51–P54) là gì?",
      "options": [
        "Lớp phải khai báo từ khóa `abstract`",
        "Mọi thuộc tính của lớp phải là `final` (không thể thay đổi sau khi khởi tạo)",
        "Mọi thuộc tính của lớp phải là `dynamic`",
        "Lớp không được có bất kỳ phương thức nào"
      ],
      "answer": 1,
      "explain": "Slide Chương 3 (P51–P54): Constant constructor tạo đối tượng bất biến (immutable class) nên tất cả các thuộc tính phải khai báo là `final`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3a_18",
      "cat": "c5",
      "question": "Cho lớp `const Point(this.x, this.y);` (Slide Chương 3, P52). Khi chạy:\n```dart\nconst Point p1 = Point(3.0, 4.0);\nconst Point p2 = Point(3.0, 4.0);\nprint(identical(p1, p2));\n```\nKết quả in ra là gì?",
      "options": [
        "`null`",
        "`false` vì tạo hai biến riêng",
        "`true` vì hai đối tượng `const` cùng giá trị được Dart tái sử dụng chung một thể hiện",
        "Lỗi biên dịch vì thiếu từ khóa `new`"
      ],
      "answer": 2,
      "explain": "Slide Chương 3 (P52): Khi tạo các đối tượng hằng `const` với cùng giá trị, Dart nhận ra chúng giống nhau và dùng chung một thể hiện duy nhất → `identical(p1, p2)` là `true`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s3a_19",
      "cat": "c5",
      "question": "Trong Slide Chương 3 (P53–P54), lợi ích nổi bật của **Lớp bất biến (Immutable Class)** trong các ứng dụng đa luồng hoặc bất đồng bộ là gì?",
      "options": [
        "Cho phép tự do sửa thuộc tính `point1.x = 5.0` ở mọi luồng",
        "Giảm số lượng dòng lệnh `import`",
        "Bảo vệ dữ liệu không bị thay đổi ngoài ý muốn sau khi khởi tạo, giúp cải thiện hiệu suất và dễ bảo trì",
        "Tự động tạo cơ sở dữ liệu SQLite"
      ],
      "answer": 2,
      "explain": "Slide Chương 3 (P53–P54): Immutable Class có các thuộc tính `final` và hàm tạo `const`, ngăn chặn thay đổi không mong muốn từ bên ngoài và rất an toàn trong ứng dụng bất đồng bộ/đa luồng.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3a_20",
      "cat": "c5",
      "question": "Từ khóa `this` bên trong một lớp Dart (Slide Chương 3, P11, P38) dùng để làm gì?",
      "options": [
        "Khai báo thuộc tính tĩnh",
        "Tham chiếu đến biến toàn cục bên ngoài tệp",
        "Tham chiếu đến lớp cha trực tiếp",
        "Tham chiếu đến đối tượng (thể hiện) hiện tại của lớp"
      ],
      "answer": 3,
      "explain": "Slide Chương 3 (P11, P38): `this` tham chiếu đến thể hiện hiện tại của lớp (vd `this.name = nameC;` hoặc cú pháp rút gọn `Person(this.name, this.age);`).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3a_m1",
      "cat": "c5",
      "question": "Theo Slide Chương 3 (P4–P5), 4 nguyên lý cơ bản của Lập trình Hướng đối tượng (OOP) trong Dart gồm những gì?",
      "options": [
        "Trừu tượng (Abstraction)",
        "Kế thừa (Inheritance)",
        "Đóng gói (Encapsulation)",
        "Đa hình (Polymorphism)"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explain": "Slide Chương 3 (P4–P5): OOP trong Dart xoay quanh Lớp, Đối tượng và 4 nguyên lý nền tảng: Đóng gói, Kế thừa, Trừu tượng, Đa hình.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3a_m2",
      "cat": "c5",
      "question": "Những phát biểu nào sau đây ĐÚNG về **Đóng gói và Quyền truy cập** trong Dart (Slide Chương 3, P18–P21)?",
      "options": [
        "Thành viên có tiền tố `_` là private, chỉ truy cập được trong cùng lớp hoặc cùng thư viện",
        "Dart không có từ khóa `protected` trực tiếp",
        "Trong cùng một file Dart, viết `private int age;` là cú pháp chuẩn của ngôn ngữ",
        "Thành viên không có dấu `_` mặc định là public, truy cập được từ bất kỳ đâu"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explain": "Slide Chương 3 (P20–P21): Dart không có từ khóa `private` hay `protected`; tính riêng tư được xác định bằng tiền tố dấu gạch dưới `_`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3a_m3",
      "cat": "c5",
      "question": "Theo Slide Chương 3 (P30), **khi nào nên sử dụng thành viên `late`** trong lớp Dart?",
      "options": [
        "Khi cần phá vỡ vòng lặp phụ thuộc (Circular Dependencies) giữa hai đối tượng trong quá trình khởi tạo",
        "Khi muốn biến tự động nhận giá trị `null` an toàn mỗi khi quên gán",
        "Khi muốn biến chỉ được khởi tạo ở lần đầu tiên truy cập (lazy initialization), đặc biệt với tác vụ tốn thời gian",
        "Khi muốn khai báo biến non-nullable nhưng chưa thể gán ngay tại thời điểm khai báo (sẽ gán sau trong constructor)"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explain": "Slide Chương 3 (P29–P30): `late` KHÔNG gán `null` khi quên khởi tạo mà sẽ gây lỗi nếu đọc trước khi gán; ba tình huống còn lại là đúng 3 lý do dùng `late` trong slide.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3a_m4",
      "cat": "c5",
      "question": "Những phát biểu nào sau đây ĐÚNG về **Getter (`get`) và Setter (`set`)** (Slide Chương 3, P32–P33)?",
      "options": [
        "Mọi thuộc tính có Getter đều bắt buộc phải định nghĩa thêm Setter",
        "Setter dùng để đặt giá trị kèm logic kiểm tra hợp lệ giúp bảo vệ tính toàn vẹn dữ liệu",
        "Getter dùng để lấy/tính toán dữ liệu giống thuộc tính chỉ đọc, ẩn chi tiết nội bộ",
        "Cả Getter và Setter đều là một phần của tính đóng gói (Encapsulation)"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explain": "Slide Chương 3 (P19, P32–P33): Có thể chỉ định nghĩa Getter mà không có Setter (như `double get balance => _balance;` trong `BankAccount`) để tạo thuộc tính chỉ đọc.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3a_m5",
      "cat": "c5",
      "question": "Theo Slide Chương 3 (P46), **Danh sách khởi tạo (Initializer List `:`)** thường được sử dụng cho những mục đích nào sau đây?",
      "options": [
        "Khởi tạo các thuộc tính `final` ngay khi đối tượng được tạo ra",
        "Đảm bảo thuộc tính được khởi tạo trước khi thân constructor chạy",
        "Gọi hàm tạo của lớp cha (`super()`) trong trường hợp kế thừa",
        "Trả về một đối tượng có sẵn từ bộ nhớ đệm giống `factory`"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Slide Chương 3 (P46): Initializer list dùng để khởi tạo biến `final`/biểu thức trước thân constructor và gọi `super()`; việc trả về instance cũ từ cache là vai trò của `factory` constructor.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3a_m6",
      "cat": "c5",
      "question": "Theo Slide Chương 3 (P40), khi nào nên sử dụng **Named Constructor**?",
      "options": [
        "Để thay thế hoàn toàn dấu chấm `.` khi gọi phương thức",
        "Để tăng tính rõ ràng cho mã nguồn bằng tên có ý nghĩa (vd `Point.origin()` thay vì `Point(0, 0)`)",
        "Để tạo các phiên bản đặc biệt của đối tượng",
        "Khi có nhiều cách hợp lệ để tạo đối tượng từ các nguồn khác nhau (vd từ tọa độ X, Y hoặc từ Map JSON `Point.fromJson`)"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explain": "Slide Chương 3 (P40): Ba tình huống còn lại là đúng 3 trường hợp sử dụng Named Constructor trong slide; Named Constructor không thay thế toán tử chấm `.`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3a_m7",
      "cat": "c5",
      "question": "So sánh các thành viên đặc biệt trong lớp Dart (Slide Chương 3, P23–P28), những phát biểu nào sau đây là ĐÚNG?",
      "options": [
        "Thành viên hằng của lớp thường được khai báo bằng `static const` (vd `static const double pi = 3.14159;`)",
        "Thành viên `final` của đối tượng có thể nhận giá trị khác nhau cho từng đối tượng qua constructor, nhưng sau khi gán thì không đổi",
        "Thành viên `static` truy cập qua tên lớp mà không cần tạo đối tượng",
        "Thành viên `final` bắt buộc phải truy cập thông qua tên lớp chứ không truy cập được qua đối tượng"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Slide Chương 3 (P23–P28): Thành viên `final` không có `static` thuộc về từng đối tượng (instance) như `user.username`, truy cập qua đối tượng bình thường.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3a_m8",
      "cat": "c5",
      "question": "Những phát biểu nào sau đây ĐÚNG về **Constant Constructor và Lớp bất biến (Immutable Class)** (Slide Chương 3, P51–P54)?",
      "options": [
        "Khai báo bằng từ khóa `const` trước tên constructor",
        "Các thuộc tính của lớp bất biến được khai báo là `final` nên không thể gán lại sau khi khởi tạo",
        "Có thể thay đổi giá trị thuộc tính của đối tượng bất biến thông qua toán tử chấm `point1.x = 5.0;`",
        "Hai đối tượng `const` khởi tạo với cùng giá trị có `identical(p1, p2) == true`"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explain": "Slide Chương 3 (P52–P54): Thuộc tính của lớp bất biến là `final` nên cố gán `point1.x = 5.0;` sẽ gây lỗi biên dịch.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3a_m9",
      "cat": "c5",
      "question": "Những loại phương thức khởi tạo (Constructor) nào sau đây được trình bày trong Slide Chương 3 (P35–P52)?",
      "options": [
        "Factory Constructor (`factory`) và Constant Constructor (`const`)",
        "Default Constructor và Generative Constructor",
        "Named Constructor và Initializer List",
        "Redirecting Constructor (`: this(...)`)"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explain": "Slide Chương 3 (P35–P52) giới thiệu đầy đủ cả 7 dạng khởi tạo này.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3a_m10",
      "cat": "c5",
      "question": "Trong ví dụ `Calculator` và `Student` (Slide Chương 3, P11–P16), những phát biểu nào sau đây ĐÚNG về **thuộc tính và phương thức**?",
      "options": [
        "Thuộc tính (properties) là biến định nghĩa trong lớp, đại diện cho trạng thái của đối tượng",
        "Một lớp chỉ có thể định nghĩa tối đa 1 phương thức công khai",
        "Phương thức (methods) là hàm định nghĩa trong lớp, đại diện cho hành vi của đối tượng",
        "Phương thức có thể nhận tham số, trả về giá trị và ném ngoại lệ (vd kiểm tra `b == 0` trong `divide`)"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explain": "Slide Chương 3 (P11–P16): Lớp có thể định nghĩa nhiều thuộc tính và nhiều phương thức công khai/riêng tư tùy ý.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3b_1",
      "cat": "c6",
      "question": "Trong Dart (Slide Chương 3, P56), một lớp con có thể kế thừa trực tiếp (`extends`) tối đa bao nhiêu lớp cha?",
      "options": [
        "Không giới hạn số lượng lớp cha nếu là `abstract class`",
        "Tối đa hai lớp cha",
        "Chỉ duy nhất một lớp cha (kế thừa đơn – Single Inheritance)",
        "Nhiều lớp cha cùng lúc (đa kế thừa)"
      ],
      "answer": 2,
      "explain": "Slide Chương 3 (P56): Dart hỗ trợ kế thừa đơn — một lớp chỉ có thể `extends` từ một lớp cha duy nhất.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3b_2",
      "cat": "c6",
      "question": "Trong cú pháp `Dog(String name) : super(name);` (Slide Chương 3, P57), `super(name)` dùng để làm gì?",
      "options": [
        "Gọi một constructor khác trong cùng lớp `Dog`",
        "Ghi đè phương thức `makeSound()` của lớp cha",
        "Tạo một đối tượng `Animal` độc lập mới",
        "Gọi constructor của lớp cha `Animal` để khởi tạo thuộc tính kế thừa"
      ],
      "answer": 3,
      "explain": "Slide Chương 3 (P57): `super(name)` trong danh sách khởi tạo dùng để gọi constructor của lớp cha.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s3b_3",
      "cat": "c6",
      "question": "Cấu trúc `Animal` → `Dog extends Animal` → `Puppy extends Dog` (Slide Chương 3, P58–P59) là ví dụ của hình thức kế thừa nào?",
      "options": [
        "Triển khai giao diện (Interface Implementation)",
        "Kế thừa đa cấp (Multilevel Inheritance)",
        "Kế thừa vòng tròn (Circular Inheritance)",
        "Đa kế thừa (Multiple Inheritance)"
      ],
      "answer": 1,
      "explain": "Slide Chương 3 (P58–P59): Kế thừa đa cấp (Multilevel Inheritance) là khi lớp con kế thừa lớp cha, và lớp cha đó lại kế thừa từ lớp ông.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3b_4",
      "cat": "c6",
      "question": "Đoạn mã minh họa **Đa hình (Polymorphism)** sau (Slide Chương 3, P63) in ra kết quả nào?\n```dart\nShape shape1 = Circle();\nshape1.draw();\nShape shape2 = Square();\nshape2.draw();\n```",
      "options": [
        "Lỗi biên dịch vì không thể gán `Circle()` cho biến kiểu `Shape`",
        "`'Vẽ hình tròn'` và `'Vẽ hình vuông'`",
        "Cả hai đều in `'Vẽ hình dạng chung'`",
        "Chỉ in `'Vẽ hình tròn'`"
      ],
      "answer": 1,
      "explain": "Slide Chương 3 (P61–P63): Nhờ đa hình và ghi đè (`@override`), khi gọi `draw()` qua tham chiếu kiểu cha `Shape`, phiên bản phương thức của lớp con thực tế (`Circle`, `Square`) sẽ được thực thi.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s3b_5",
      "cat": "c6",
      "question": "Annotation nào được đặt trước phương thức ở lớp con để đánh dấu việc **ghi đè (overriding)** phương thức của lớp cha (Slide Chương 3, P62)?",
      "options": [
        "`@override`",
        "`@extends`",
        "`@super`",
        "`@virtual`"
      ],
      "answer": 0,
      "explain": "Slide Chương 3 (P62): Dùng `@override` trước phương thức trong lớp con để ghi đè triển khai của lớp cha.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s3b_6",
      "cat": "c6",
      "question": "Đặc điểm bắt buộc của **Lớp trừu tượng (`abstract class`)** trong Dart (Slide Chương 3, P68) là gì?",
      "options": [
        "Có thể khởi tạo đối tượng trực tiếp bằng `Animal('A')`",
        "Không được chứa thuộc tính hay constructor",
        "Không thể khởi tạo trực tiếp, chỉ dùng để các lớp con kế thừa và triển khai các phương thức trừu tượng",
        "Không thể chứa bất kỳ phương thức có thân hàm nào"
      ],
      "answer": 2,
      "explain": "Slide Chương 3 (P68–P69): `abstract class` không thể khởi tạo trực tiếp; nó có thể chứa thuộc tính, constructor và phương thức trừu tượng (không có thân hàm, buộc lớp con triển khai).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3b_7",
      "cat": "c6",
      "question": "Theo Slide Chương 3 (P70–P71), để một lớp `Circle` triển khai một giao diện (Interface) `Drawable` trong Dart, ta dùng từ khóa nào?",
      "options": [
        "`class Circle with Drawable`",
        "`class Circle implements Drawable`",
        "`class Circle extends Drawable`",
        "`class Circle interface Drawable`"
      ],
      "answer": 1,
      "explain": "Slide Chương 3 (P70–P71): Lớp triển khai giao diện dùng từ khóa `implements` (vd `class Circle implements Drawable`) và bắt buộc ghi đè triển khai các phương thức giao diện.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s3b_8",
      "cat": "c6",
      "question": "Công dụng chính của **Mixin (`mixin` & `with`)** trong Dart (Slide Chương 3, P73–P74) là gì?",
      "options": [
        "Thay thế hoàn toàn hàm `main()`",
        "Dùng để tạo ngoại lệ tùy chỉnh",
        "Biến tất cả thuộc tính thành hằng số `const`",
        "Chia sẻ và tái sử dụng phương thức/thuộc tính cho nhiều lớp khác nhau mà không cần tạo cây kế thừa phức tạp"
      ],
      "answer": 3,
      "explain": "Slide Chương 3 (P73–P74): Mixin cho phép kết hợp hành vi từ một hoặc nhiều mixin vào lớp bằng từ khóa `with` (vd `class Duck with Swimmable, Flyable`).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s3b_9",
      "cat": "c6",
      "question": "Trong ví dụ Mixin (Slide Chương 3, P74), khai báo `class Duck with Swimmable, Flyable` cho phép đối tượng `Duck` làm gì?",
      "options": [
        "Gọi được cả phương thức `swim()`, `fly()` từ hai mixin cùng với phương thức riêng `quack()` của `Duck`",
        "Chỉ gọi được phương thức của `Swimmable` vì Dart không cho dùng 2 mixin",
        "Bắt buộc ghi đè lại `swim()` và `fly()` nếu không sẽ lỗi biên dịch",
        "Không thể khai báo constructor riêng cho `Duck`"
      ],
      "answer": 0,
      "explain": "Slide Chương 3 (P74): `Duck` dùng `with Swimmable, Flyable` nên kế thừa trực tiếp `swim()` và `fly()` để gọi cùng với `quack()`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s3b_10",
      "cat": "c6",
      "question": "**Extension methods** trong Dart (Slide Chương 3, P75–P76) cho phép lập trình viên làm gì?",
      "options": [
        "Ghi đè toán tử chấm `.`",
        "Xóa bớt phương thức mặc định của lớp `Object`",
        "Biến đổi một lớp thường thành Singleton",
        "Mở rộng một lớp có sẵn bằng cách thêm phương thức mới mà không cần sửa mã nguồn gốc hay kế thừa"
      ],
      "answer": 3,
      "explain": "Slide Chương 3 (P75–P76): Dùng cú pháp `extension StringExtensions on String { ... }` để thêm phương thức mới như `original.reverse()` cho lớp có sẵn mà không cần sửa lớp gốc hay kế thừa.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s3b_11",
      "cat": "c6",
      "question": "Cú pháp đúng để định nghĩa một **Extension method** `reverse()` cho lớp `String` (Slide Chương 3, P76) là gì?",
      "options": [
        "`class StringExtensions extends String { String reverse() { ... } }`",
        "`extend String with reverse() { ... }`",
        "`extension StringExtensions on String { String reverse() { ... } }`",
        "`mixin StringExtensions on String { String reverse() { ... } }`"
      ],
      "answer": 2,
      "explain": "Slide Chương 3 (P76): Extension methods dùng cú pháp `extension <TenExtension> on <KieuDuLieu> { ... }`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s3b_12",
      "cat": "c6",
      "question": "Đoạn mã dùng **toán tử Cascade (`..`)** sau (Slide Chương 3, P78) in ra kết quả nào?\n```dart\nPerson person = Person('Alice', 30)\n  ..display()\n  ..name = 'Bob'\n  ..age = 25\n  ..display();\n```",
      "options": [
        "In `Tên: Alice, Tuổi: 30` trước, sau đó in `Tên: Bob, Tuổi: 25`",
        "Lỗi biên dịch vì không thể gán thuộc tính bằng `..`",
        "Chỉ in `Tên: Bob, Tuổi: 25`",
        "Chỉ in `Tên: Alice, Tuổi: 30`"
      ],
      "answer": 0,
      "explain": "Slide Chương 3 (P77–P78): Toán tử cascade (`..`) gọi liên tiếp các phương thức và gán thuộc tính trên cùng đối tượng `Person` → lần đầu `display()` in Alice/30, sau khi đổi tên và tuổi thì `display()` lần hai in Bob/25.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s3b_13",
      "cat": "c6",
      "question": "Các phương thức trong **Helper Class** (`MathHelper`) và **Utility Class** (`StringUtils`) (Slide Chương 3, P79–P82) thường được khai báo với từ khóa nào?",
      "options": [
        "`late`",
        "`factory`",
        "`abstract`",
        "`static` (để gọi trực tiếp qua tên lớp mà không cần tạo thể hiện)"
      ],
      "answer": 3,
      "explain": "Slide Chương 3 (P79–P82): Helper Class và Utility Class nhóm các hàm tiện ích dùng chung ở dạng `static` (vd `MathHelper.sum(5, 10)`, `StringUtils.reverse('hello')`).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3b_14",
      "cat": "c6",
      "question": "Mục đích chính của **Enum (`enum Color { red, green, blue }`)** trong Dart (Slide Chương 3, P83–P84) là gì?",
      "options": [
        "Định nghĩa một tập hợp các hằng số có tên cố định (trạng thái, loại, tùy chọn), giảm lỗi dùng giá trị không hợp lệ và tăng tính dễ đọc",
        "Lưu trữ danh sách động không giới hạn số phần tử",
        "Thay thế hoàn toàn `Map<String, int>`",
        "Tạo các luồng bất đồng bộ"
      ],
      "answer": 0,
      "explain": "Slide Chương 3 (P83–P84): `enum` định nghĩa tập hợp hằng số có tên, kết hợp chặt với `switch-case` và còn hỗ trợ thuộc tính, phương thức.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3b_15",
      "cat": "c6",
      "question": "Theo Slide Chương 3 (P85), mẫu thiết kế **Singleton** thuộc nhóm mẫu thiết kế nào và mục tiêu chính là gì?",
      "options": [
        "Mẫu thiết kế bất đồng bộ — quản lý Stream",
        "Mẫu thiết kế khởi tạo (Creational Design Pattern) — đảm bảo lớp chỉ có duy nhất một thể hiện và cung cấp điểm truy cập toàn cục",
        "Mẫu thiết kế cấu trúc (Structural) — chia nhỏ file nguồn",
        "Mẫu thiết kế hành vi (Behavioral) — tạo nhiều thể hiện song song"
      ],
      "answer": 1,
      "explain": "Slide Chương 3 (P85): Singleton là Creational Design Pattern đảm bảo một lớp chỉ có duy nhất 1 thể hiện trong suốt vòng đời ứng dụng (dùng cho cấu hình, log, kết nối DB).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3b_16",
      "cat": "c6",
      "question": "Trong triển khai **Singleton Class** `AppConfig` (Slide Chương 3, P86–P87), tại sao cần khai báo **Private Constructor (`AppConfig._internal();`)**?",
      "options": [
        "Để ngăn chặn việc khởi tạo thêm thể hiện mới từ bên ngoài lớp",
        "Để biến `AppConfig` thành `abstract class`",
        "Để tự động xóa bộ nhớ sau mỗi lần gọi",
        "Để cho phép mọi nơi dùng `new AppConfig._internal()` tạo nhiều bản sao"
      ],
      "answer": 0,
      "explain": "Slide Chương 3 (P86–P87): Private constructor ngăn mã bên ngoài tự ý tạo thêm đối tượng mới, buộc mọi nơi đi qua `factory AppConfig()` để nhận chung `_instance`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3b_17",
      "cat": "c6",
      "question": "Đoạn mã với Singleton `AppConfig` sau (Slide Chương 3, P87) in ra gì?\n```dart\nAppConfig c1 = AppConfig();\nAppConfig c2 = AppConfig();\nc1.appName = 'Updated Name';\nprint(c1 == c2);\nprint(c2.appName);\n```",
      "options": [
        "`false` và `'My Awesome App'`",
        "`true` và `'My Awesome App'`",
        "`true` và `'Updated Name'`",
        "`false` và `'Updated Name'`"
      ],
      "answer": 2,
      "explain": "Slide Chương 3 (P87): Vì `c1` và `c2` cùng trỏ về thể hiện duy nhất `_instance`, nên `c1 == c2` là `true` và thay đổi `c1.appName` lập tức phản ánh qua `c2.appName`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s3b_18",
      "cat": "c6",
      "question": "Trong ví dụ **Generic Class** `class Box<T> { T content; Box(this.content); }` (Slide Chương 3, P88–P89), lợi ích chính của kiểu tổng quát `T` là gì?",
      "options": [
        "Tự động lưu `Box` vào file hệ thống",
        "Loại bỏ hoàn toàn constructor của lớp",
        "Bắt buộc mọi `Box` chỉ chứa kiểu `String`",
        "Tạo các đối tượng `Box<int>(123)` và `Box<String>('Hello')` linh hoạt mà không cần viết các lớp riêng cho từng kiểu dữ liệu"
      ],
      "answer": 3,
      "explain": "Slide Chương 3 (P88–P89): Generic class hoạt động với nhiều kiểu dữ liệu khác nhau nhờ tham số kiểu `T`, giảm lặp mã và đảm bảo type safety.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s3b_19",
      "cat": "c6",
      "question": "Theo Slide Chương 3 (P90), **Factory Class** (dùng từ khóa `factory`) thường được áp dụng trong những mẫu thiết kế nào?",
      "options": [
        "Chỉ dùng để đọc dữ liệu từ bàn phím",
        "Singleton, Factory Method và Abstract Factory",
        "Observer, Iterator và Strategy bắt buộc dùng `factory`",
        "Chỉ dùng duy nhất trong vòng lặp `for-in`"
      ],
      "answer": 1,
      "explain": "Slide Chương 3 (P90): Factory class kiểm soát việc khởi tạo đối tượng và thường dùng trong các mẫu thiết kế Singleton, Factory Method và Abstract Factory.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3b_20",
      "cat": "c6",
      "question": "Khác biệt chính giữa `extends`, `implements` và `with` trong Dart (Slide Chương 3, P56, P70, P73) là gì?",
      "options": [
        "`with` chỉ cho phép dùng tối đa 1 mixin còn `extends` cho phép kế thừa nhiều lớp cha",
        "Cả ba từ khóa đều hoàn toàn thay thế cho nhau được",
        "`extends`: kế thừa đơn 1 lớp cha; `implements`: triển khai 1 hoặc nhiều giao diện (bắt buộc viết lại các phương thức); `with`: nhúng tính năng từ 1 hoặc nhiều mixin",
        "`extends` dùng cho mixin; `with` dùng cho lớp cha; `implements` dùng cho extension"
      ],
      "answer": 2,
      "explain": "Slide Chương 3 (P56, P70–P74): `extends` (kế thừa đơn), `implements` (triển khai giao diện), `with` (kết hợp một hoặc nhiều mixin).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3b_m1",
      "cat": "c6",
      "question": "Những phát biểu nào sau đây ĐÚNG về **Kế thừa (Inheritance)** trong Dart (Slide Chương 3, P56–P59)?",
      "options": [
        "Dart chỉ hỗ trợ kế thừa đơn (một lớp con kế thừa từ một lớp cha duy nhất)",
        "Lớp con có thể tái sử dụng, mở rộng hoặc ghi đè phương thức của lớp cha",
        "Dart hỗ trợ kế thừa đa cấp (Multilevel Inheritance: `Animal` → `Dog` → `Puppy`)",
        "Một lớp con trong Dart có thể viết `class C extends A, B` để kế thừa 2 lớp cha"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Slide Chương 3 (P56–P59): Dart hỗ trợ kế thừa đơn và kế thừa đa cấp; KHÔNG hỗ trợ đa kế thừa lớp `extends A, B`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3b_m2",
      "cat": "c6",
      "question": "Những phát biểu nào sau đây ĐÚNG về **Đa hình (Polymorphism)** trong Dart (Slide Chương 3, P61–P65)?",
      "options": [
        "Cho phép lớp con thay đổi hành vi phương thức mà không cần sửa mã nguồn lớp cha",
        "Được triển khai trong Dart thông qua ghi đè phương thức (`@override`) và phương thức trừu tượng",
        "Bắt buộc mọi lớp con phải đổi tên phương thức khác hoàn toàn với lớp cha",
        "Cho phép xử lý các đối tượng thuộc các lớp con khác nhau thông qua cùng một giao diện hoặc kiểu lớp cha"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explain": "Slide Chương 3 (P61–P65): Đa hình dựa trên cùng tên/chữ ký phương thức chung ở lớp cha và ghi đè hành vi ở lớp con.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3b_m3",
      "cat": "c6",
      "question": "Những đặc điểm nào sau đây ĐÚNG với **Lớp trừu tượng (`abstract class`)** (Slide Chương 3, P64, P67–P69)?",
      "options": [
        "Không thể khởi tạo trực tiếp thành đối tượng",
        "Giúp ẩn chi tiết cụ thể và định nghĩa giao diện chung dễ bảo trì",
        "Buộc các lớp con cụ thể kế thừa nó phải triển khai các phương thức trừu tượng",
        "Có thể chứa các phương thức trừu tượng (không có phần thân hàm)"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explain": "Slide Chương 3 (P64, P67–P69): Cả 4 đặc điểm đều đúng với khái niệm trừu tượng và `abstract class` trong Dart.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3b_m4",
      "cat": "c6",
      "question": "Những phát biểu nào sau đây ĐÚNG về **Lớp giao diện (Interface)** theo Slide Chương 3 (P70–P71)?",
      "options": [
        "Chỉ định các phương thức mà lớp triển khai phải cung cấp thân hàm",
        "Lớp con dùng `implements` sẽ tự động kế thừa sẵn phần thân hàm mà không cần viết lại",
        "Lớp triển khai sử dụng từ khóa `implements` và `@override` các phương thức của giao diện",
        "Bất kỳ lớp nào trong Dart cũng có thể đóng vai trò giao diện khi lớp khác dùng `implements`"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explain": "Slide Chương 3 (P70–P71): Dùng `implements` bắt buộc lớp triển khai phải cung cấp thân hàm cho các phương thức giao diện, không tự tái sử dụng thân hàm như `extends`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3b_m5",
      "cat": "c6",
      "question": "Những phát biểu nào sau đây ĐÚNG về **Mixin** trong Dart (Slide Chương 3, P73–P74)?",
      "options": [
        "Tránh việc tạo ra cấu trúc phân cấp kế thừa quá phức tạp",
        "Sử dụng từ khóa `mixin` để khai báo và từ khóa `with` để gắn vào lớp",
        "Một lớp có thể kết hợp nhiều mixin cùng lúc (vd `class Duck with Swimmable, Flyable`)",
        "Chia sẻ phương thức và thuộc tính giữa các lớp mà không cần sử dụng kế thừa"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explain": "Slide Chương 3 (P73–P74): Tất cả 4 phát biểu đều mô tả chính xác Mixin trong Dart.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3b_m6",
      "cat": "c6",
      "question": "Những ưu điểm nào thuộc về **Extension methods** và **Toán tử Cascade (`..`)** (Slide Chương 3, P75–P78)?",
      "options": [
        "Toán tử cascade (`..`) chỉ dùng được cho số nguyên `int`",
        "Extension methods thêm phương thức mới cho lớp có sẵn mà không cần sửa mã gốc hay kế thừa",
        "Toán tử cascade (`..`) cho phép gọi nhiều phương thức hoặc gán nhiều thuộc tính trên cùng một đối tượng mà không lặp lại tên biến",
        "Phương thức mở rộng được gọi trực tiếp trên đối tượng giống phương thức bình thường (vd `original.reverse()`)"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explain": "Slide Chương 3 (P75–P78): Toán tử cascade (`..`) dùng trên mọi đối tượng (như `Person('Alice', 30)..display()..name = 'Bob'`), không giới hạn ở `int`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3b_m7",
      "cat": "c6",
      "question": "Theo Slide Chương 3 (P86–P87), **3 đặc điểm cấu thành một Singleton Class** chuẩn trong Dart là gì?",
      "options": [
        "Phương thức truy cập toàn cục — thường là `factory` constructor trả về `_instance`",
        "Hàm tạo riêng tư (Private Constructor như `_internal()`) ngăn tạo thể hiện mới từ bên ngoài",
        "Khai báo lớp bằng từ khóa `abstract` để không ai gọi được",
        "Thuộc tính `static final` (như `_instance`) lưu trữ thể hiện duy nhất"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explain": "Slide Chương 3 (P86–P87): 3 thành phần chính của Singleton Class gồm: (1) Private constructor, (2) Thuộc tính `static final` giữ instance duy nhất, (3) Điểm truy cập toàn cục qua `factory` constructor.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3b_m8",
      "cat": "c6",
      "question": "Những bài toán thực tế nào được nêu trong Slide Chương 3 (P85) là phù hợp để áp dụng mẫu thiết kế **Singleton**?",
      "options": [
        "Quản lý kết nối cơ sở dữ liệu (Database) hoặc tài nguyên chia sẻ chung",
        "Ghi log hệ thống (Logging)",
        "Quản lý cấu hình ứng dụng (AppConfig)",
        "Tạo hàng trăm thực thể sinh viên khác nhau trong danh sách lớp học"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Slide Chương 3 (P85): Singleton áp dụng cho cấu hình ứng dụng, ghi log, quản lý kết nối DB hoặc tài nguyên chia sẻ chung.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3b_m9",
      "cat": "c6",
      "question": "Những phát biểu nào sau đây ĐÚNG về **Helper Class, Utility Class và Enum Class** (Slide Chương 3, P79–P84)?",
      "options": [
        "Helper Class và Utility Class nhóm các phương thức tiện ích tĩnh (`static`) để tái sử dụng không cần tạo đối tượng",
        "Helper Class bắt buộc phải khởi tạo bằng `new MathHelper()` mới gọi được phương thức `static`",
        "Enum định nghĩa tập hợp hằng số có tên giúp giảm lỗi dùng giá trị không hợp lệ",
        "Enum trong Dart có thể sử dụng trong câu lệnh `switch` và hỗ trợ thêm thuộc tính, phương thức"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explain": "Slide Chương 3 (P79–P84): Phương thức `static` trong Helper/Utility Class gọi trực tiếp qua tên lớp mà không cần tạo đối tượng.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s3b_m10",
      "cat": "c6",
      "question": "Những phát biểu nào sau đây ĐÚNG về **Generic Class** và **Factory Class** (Slide Chương 3, P88–P91)?",
      "options": [
        "Generic Class chỉ cho phép sử dụng duy nhất kiểu `String`",
        "Generic Class dùng kiểu tổng quát `<T>` (vd `class Box<T>`) để hoạt động với nhiều kiểu dữ liệu mà không cần viết lặp lớp",
        "Generic thường được ứng dụng rộng rãi trong các cấu trúc dữ liệu như `List`, `Set`, `Map`",
        "Factory Class sử dụng từ khóa `factory` để kiểm soát việc tạo hoặc tái sử dụng thể hiện đối tượng"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explain": "Slide Chương 3 (P88–P91): Generic Class hoạt động với bất kỳ kiểu dữ liệu nào (`int`, `String`, lớp tùy chỉnh...); ba phát biểu còn lại đều chính xác.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s4_1",
      "cat": "c7",
      "question": "Theo Slide Chương 4 (P5), đối tượng **`Future`** trong lập trình bất đồng bộ Dart đại diện cho điều gì?",
      "options": [
        "Một giá trị (hoặc lỗi) sẽ có trong tương lai, dùng để xử lý kết quả của một tác vụ bất đồng bộ",
        "Một luồng dữ liệu phát ra liên tục vô hạn các sự kiện",
        "Một hàm đồng bộ chạy tức thì trên console",
        "Một đối tượng dùng để hủy đăng ký lắng nghe Stream"
      ],
      "answer": 0,
      "explain": "Slide Chương 4 (P5–P6): `Future` đại diện cho một giá trị có thể có trong tương lai dùng để xử lý kết quả tác vụ bất đồng bộ (tải mạng, đọc/ghi tệp...).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s4_2",
      "cat": "c7",
      "question": "Một hàm được đánh dấu bằng từ khóa **`async`** trong Dart (Slide Chương 4, P5–P6) luôn trả về kiểu đối tượng nào?",
      "options": [
        "`void` đồng bộ",
        "`Future`",
        "`Completer`",
        "`Stream`"
      ],
      "answer": 1,
      "explain": "Slide Chương 4 (P5): `async` đánh dấu một hàm là bất đồng bộ và hàm này sẽ trả về một `Future` (vd `Future<String>`, `Future<void>`).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s4_3",
      "cat": "c7",
      "question": "Từ khóa **`await`** trong Dart (Slide Chương 4, P5, P7) có tác dụng gì?",
      "options": [
        "Tạo mới một `StreamController`",
        "Chạy song song mọi hàm đồng bộ cùng lúc",
        "Đợi kết quả của một `Future` — tạm dừng thực thi đoạn mã trong hàm `async` cho đến khi `Future` hoàn thành",
        "Hủy bỏ ngay lập tức một `Future` đang chạy"
      ],
      "answer": 2,
      "explain": "Slide Chương 4 (P5, P7): `await` dùng bên trong hàm `async` để đợi kết quả từ một `Future` trước khi chạy tiếp các dòng lệnh phía sau.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s4_4",
      "cat": "c7",
      "question": "Theo Slide Chương 4 (P5), đối tượng **`Completer`** trong Dart được dùng khi nào?",
      "options": [
        "Khi muốn xóa sạch toàn bộ dữ liệu trong `StreamController`",
        "Khi muốn thiết lập thời gian timeout cho `Future`",
        "Khi muốn chuyển `Stream` thành `List`",
        "Khi cần tạo một `Future` và chủ động hoàn thành nó sau này (hữu ích khi tạo `Future` từ mã không phải bất đồng bộ)"
      ],
      "answer": 3,
      "explain": "Slide Chương 4 (P5): `Completer` cho phép tạo một `Future` và hoàn thành nó sau này — rất hữu ích khi bọc mã callback/không bất đồng bộ thành `Future`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s4_5",
      "cat": "c7",
      "question": "Khi xử lý `Future` bằng chuỗi callback thay vì `async`/`await` (Slide Chương 4, P6, P8), cặp phương thức nào dùng để xử lý **kết quả thành công** và **lỗi**?",
      "options": [
        "`.listen()` và `.onError()`",
        "`.success()` và `.fail()`",
        "`.yield()` và `.close()`",
        "`.then()` và `.catchError()`"
      ],
      "answer": 3,
      "explain": "Slide Chương 4 (P6, P8): Xử lý `Future` có thể dùng `async`/`await` + `try-catch`, hoặc chuỗi phương thức `.then()` (thành công) và `.catchError()` (lỗi).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s4_6",
      "cat": "c7",
      "question": "Trong ví dụ Timeouts (Slide Chương 4, P10–P11):\n```dart\nFuture<String> fetchDataWithTimeout() async {\n  return Future.delayed(Duration(seconds: 5), () => 'OK');\n}\nString data = await fetchDataWithTimeout().timeout(Duration(seconds: 2));\n```\nĐiều gì sẽ xảy ra sau 2 giây?",
      "options": [
        "Trả về chuỗi rỗng `''`",
        "Chương trình tự động kéo dài timeout lên 5 giây",
        "Trả về `'OK'` sớm hơn dự kiến",
        "Tác vụ bị hủy chờ và ném ra ngoại lệ `TimeoutException`"
      ],
      "answer": 3,
      "explain": "Slide Chương 4 (P10–P11): Phương thức `.timeout(Duration(seconds: 2))` giới hạn thời gian chờ tối đa 2 giây; vì tác vụ mất 5 giây nên sau 2 giây sẽ ném ra `TimeoutException`.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s4_7",
      "cat": "c7",
      "question": "Theo Slide Chương 4 (P13–P14), **Stream** khác với **Future** ở điểm cốt lõi nào?",
      "options": [
        "Hai khái niệm này hoàn toàn giống nhau",
        "`Future` đại diện cho một giá trị đơn lẻ trong tương lai, còn `Stream` đại diện cho một chuỗi nhiều sự kiện/dữ liệu phát ra liên tục theo thời gian",
        "`Stream` là đồng bộ còn `Future` là bất đồng bộ",
        "`Stream` chỉ trả về tối đa 1 giá trị, còn `Future` trả về nhiều giá trị"
      ],
      "answer": 1,
      "explain": "Slide Chương 4 (P5, P13): `Future` xử lý 1 kết quả trong tương lai; `Stream` là luồng dữ liệu/sự kiện liên tục phát theo thời gian thực.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s4_8",
      "cat": "c7",
      "question": "Trong mô hình kiến trúc `Stream` (Slide Chương 4, P14), 3 thành phần chính theo thứ tự dòng chảy dữ liệu là gì?",
      "options": [
        "Generator → Stream → Subscribers (sinks)",
        "Client → Server → Database",
        "Compiler → Future → Main",
        "Controller → Timeout → CatchError"
      ],
      "answer": 0,
      "explain": "Slide Chương 4 (P14): Generator tạo dữ liệu mới liên tục và đẩy qua Stream; Subscribers (sinks) đăng ký `listen` sẽ nhận thông báo mỗi khi có dữ liệu mới.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s4_9",
      "cat": "c7",
      "question": "Để định nghĩa một hàm generator bất đồng bộ trả về `Stream<int>` và phát từng giá trị ra luồng (Slide Chương 4, P15), ta sử dụng cặp từ khóa nào?",
      "options": [
        "`stream` và `push`",
        "`sync` và `emit`",
        "`async*` và `yield`",
        "`async` và `return`"
      ],
      "answer": 2,
      "explain": "Slide Chương 4 (P15): Hàm trả về `Stream` dùng từ khóa `async*` và phát từng giá trị ra luồng bằng `yield` (vd `Stream<int> generateNumbers() async* { ... yield i; }`).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s4_10",
      "cat": "c7",
      "question": "Khi gọi `numberStream.listen(...)` (Slide Chương 4, P16–P17), phương thức này trả về đối tượng kiểu nào dùng để quản lý việc tạm dừng/tiếp tục/hủy lắng nghe?",
      "options": [
        "`Future<T>`",
        "`StreamController<T>`",
        "`Completer<T>`",
        "`StreamSubscription<T>`"
      ],
      "answer": 3,
      "explain": "Slide Chương 4 (P16–P17): `stream.listen(...)` trả về `StreamSubscription<T>`, cho phép gọi `.pause()`, `.resume()`, `.cancel()`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s4_11",
      "cat": "c7",
      "question": "Phương thức khởi tạo nào tạo một `Stream` từ một `List` có sẵn như `[1, 2, 3, 4, 5]` (Slide Chương 4, P18–P19)?",
      "options": [
        "`Stream.empty([1, 2, 3, 4, 5])`",
        "`Stream.fromIterable([1, 2, 3, 4, 5])`",
        "`Stream.periodic([1, 2, 3, 4, 5])`",
        "`Stream.value([1, 2, 3, 4, 5])` (phát từng số nguyên riêng lẻ)"
      ],
      "answer": 1,
      "explain": "Slide Chương 4 (P18–P19): `Stream.fromIterable` tạo Stream phát lần lượt từng phần tử từ một `Iterable` (như `List`). `Stream.value` chỉ phát 1 giá trị duy nhất.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s4_12",
      "cat": "c7",
      "question": "Đoạn mã sau (Slide Chương 4, P19) tạo ra Stream phát các giá trị nào?\n```dart\nStream<int> periodicStream = Stream.periodic(\n  Duration(seconds: 1),\n  (count) => count + 1,\n).take(5);\n```",
      "options": [
        "Phát vô hạn `0, 1, 2, 3, ...` mỗi giây",
        "Phát duy nhất số `5` sau 1 giây",
        "Không phát giá trị nào",
        "Phát lần lượt `1, 2, 3, 4, 5` mỗi 1 giây rồi kết thúc"
      ],
      "answer": 3,
      "explain": "Slide Chương 4 (P19): `count` bắt đầu từ `0` nên `count + 1` phát `1, 2, 3, 4, 5` mỗi giây và `.take(5)` dừng sau 5 phần tử.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s4_13",
      "cat": "c7",
      "question": "Phương thức khởi tạo `Stream.empty()` (Slide Chương 4, P18–P19) tạo ra luồng như thế nào?",
      "options": [
        "Stream phát ra một giá trị `null`",
        "Stream phát ra lỗi `StateError` ngay khi lắng nghe",
        "Stream rỗng không phát bất kỳ giá trị nào rồi hoàn thành",
        "Stream phát ra số `0` vô hạn lần"
      ],
      "answer": 2,
      "explain": "Slide Chương 4 (P18–P19): `Stream.empty()` tạo một Stream rỗng không có giá trị nào; `Stream.value(42)` phát 1 giá trị duy nhất.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s4_14",
      "cat": "c7",
      "question": "Với `StreamController<int> controller = StreamController<int>();` (Slide Chương 4, P20–P21), bộ 3 phương thức dùng để **thêm dữ liệu**, **phát lỗi** và **đóng/hoàn thành Stream** lần lượt là gì?",
      "options": [
        "`send()`, `fail()`, `dispose()`",
        "`add()`, `addError()`, `close()`",
        "`yield()`, `catchError()`, `cancel()`",
        "`push()`, `throwError()`, `stop()`"
      ],
      "answer": 1,
      "explain": "Slide Chương 4 (P20–P21): `StreamController` cung cấp `controller.add(...)` để phát dữ liệu, `controller.addError(...)` để phát lỗi và `controller.close()` để hoàn thành Stream.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s4_15",
      "cat": "c7",
      "question": "Trong ví dụ `Subscribers` (Slide Chương 4, P23–P24), khi `subscription.pause()` được gọi sau 1 giây rồi `subscription.resume()` sau 3 giây, tác dụng của hai lệnh này là gì?",
      "options": [
        "`resume()` phát lại từ đầu tất cả các giá trị đã in trước đó",
        "`pause()` hủy vĩnh viễn subscription nên `resume()` không chạy được nữa",
        "`pause()` tạm dừng nhận sự kiện từ Stream, và `resume()` tiếp tục nhận lại các sự kiện sau đó",
        "`pause()` đóng luôn `StreamController`"
      ],
      "answer": 2,
      "explain": "Slide Chương 4 (P23–P24): `subscription.pause()` tạm dừng lắng nghe, `subscription.resume()` tiếp tục lắng nghe (nhận tiếp giá trị `3`, lỗi `Lỗi demo`, rồi `onDone`), và `subscription.cancel()` hủy đăng ký hẳn.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s4_16",
      "cat": "c7",
      "question": "Để cho phép **nhiều Subscribers cùng đăng ký lắng nghe** một `Stream` tạo từ `StreamController` (Slide Chương 4, P25), ta cần chuyển Stream sang dạng nào?",
      "options": [
        "`controller.stream.asBroadcastStream()`",
        "`controller.stream.take(2)`",
        "`controller.stream.toList()`",
        "`controller.stream.timeout(...)`"
      ],
      "answer": 0,
      "explain": "Slide Chương 4 (P25): Chuyển thành broadcast stream bằng `controller.stream.asBroadcastStream()` để cả `sub1` và `sub2` cùng lắng nghe và nhận đủ sự kiện từ Stream.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s4_17",
      "cat": "c7",
      "question": "Trong ví dụ Broadcast Stream ở Slide Chương 4 (P25–P26) với `sub1` và `sub2` lắng nghe `controller.add(10); controller.add(20); controller.close();`, kết quả nào đúng?",
      "options": [
        "Cả `sub1` và `sub2` đều nhận đủ `10`, `20` và cả hai đều kích hoạt `onDone` khi `controller.close()`",
        "Chương trình ném lỗi vì không thể có 2 subscriber",
        "Chỉ `sub1` nhận được `10, 20`, còn `sub2` không nhận được gì",
        "`sub1` nhận `10`, `sub2` nhận `20` (chia đôi dữ liệu)"
      ],
      "answer": 0,
      "explain": "Slide Chương 4 (P25–P26): Broadcast stream phân phối mọi sự kiện (10, 20, 30) và sự kiện `done` đến tất cả các subscriber đang lắng nghe.",
      "trap": "",
      "difficulty": "medium",
      "theory": false,
      "syntax": true
    },
    {
      "id": "s4_18",
      "cat": "c7",
      "question": "Trong `stream.listen(onData, onError: ..., onDone: ...)` (Slide Chương 4, P17, P23), callback `onDone` được gọi vào thời điểm nào?",
      "options": [
        "Chỉ khi có lỗi `addError` xảy ra",
        "Ngay sau khi nhận phần tử đầu tiên",
        "Khi Stream đã phát xong tất cả dữ liệu và kết thúc (đóng)",
        "Khi gọi `subscription.pause()`"
      ],
      "answer": 2,
      "explain": "Slide Chương 4 (P16–P17, P23–P24): `onDone` là callback được kích hoạt khi Stream hoàn thành/kết thúc (vd sau khi vòng lặp `async*` chạy xong hoặc `controller.close()`).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s4_m1",
      "cat": "c7",
      "question": "Theo Slide Chương 4 (P4), **4 lợi ích chính** của lập trình bất đồng bộ trong Dart là gì?",
      "options": [
        "Cải thiện hiệu suất (thực hiện nhiều tác vụ đồng thời không làm chậm ứng dụng)",
        "Quản lý tác vụ phức tạp từ nhiều sự kiện/nguồn dữ liệu hiệu quả",
        "Tránh treo/đơ ứng dụng khi xử lý tác vụ tốn thời gian (tải mạng, đọc/ghi tệp)",
        "Cải thiện trải nghiệm người dùng (ứng dụng tiếp tục phản hồi khi chờ kết quả)"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explain": "Slide Chương 4 (P4) nêu đầy đủ 4 lợi ích này của lập trình bất đồng bộ.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s4_m2",
      "cat": "c7",
      "question": "Những khái niệm nào thuộc **6 khái niệm cơ bản** của lập trình bất đồng bộ được giới thiệu ở Slide Chương 4 (P5)?",
      "options": [
        "`Mixin` và `Extension`",
        "`Future`, `async`, `await`",
        "`Stream` và `StreamSubscription`",
        "`Completer`"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explain": "Slide Chương 4 (P5): 6 khái niệm cơ bản gồm `Future`, `async`, `await`, `Stream`, `StreamSubscription` và `Completer`. `Mixin`/`Extension` thuộc OOP (Chương 3).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s4_m3",
      "cat": "c7",
      "question": "Những cách nào sau đây hợp lệ để **tạo và xử lý `Future`** theo Slide Chương 4 (P6–P9)?",
      "options": [
        "Xử lý bằng `async` / `await` kết hợp khối `try-catch`",
        "Đọc kết quả trực tiếp từ `Future` bằng toán tử chỉ số `myFuture[0]`",
        "Xử lý bằng chuỗi `.then()` (thành công) và `.catchError()` (xử lý lỗi)",
        "Tạo `Future` bằng `Future.delayed`, `Future.value` hoặc định nghĩa hàm `async` trả về `Future`"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explain": "Slide Chương 4 (P6–P9): Không truy cập `Future` bằng chỉ số `[0]`; dùng `await` + `try-catch` hoặc `.then()` / `.catchError()`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s4_m4",
      "cat": "c7",
      "question": "Những phát biểu nào sau đây ĐÚNG về **Timeouts** trong Dart (Slide Chương 4, P10–P11)?",
      "options": [
        "Thiết lập bằng phương thức `.timeout(Duration(...))` trên đối tượng `Future`",
        "Timeout là khoảng thời gian tối đa một tác vụ bất đồng bộ được phép mất để hoàn thành",
        "Có thể bắt `TimeoutException` bằng khối `try-catch` bọc quanh lệnh `await`",
        "Nếu vượt quá thời gian chỉ định, tác vụ bị hủy chờ và ném ra ngoại lệ `TimeoutException`"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explain": "Slide Chương 4 (P10–P11): Cả 4 phát biểu đều đúng với cơ chế Timeouts của `Future` trong Dart.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s4_m5",
      "cat": "c7",
      "question": "Những phương thức khởi tạo `Stream` nào sau đây được liệt kê trong Slide Chương 4 (P18–P19)?",
      "options": [
        "`Stream.fromIterable` (từ một `Iterable` như `List`)",
        "`StreamController` (tạo Stream tùy chỉnh)",
        "`Stream.value` (một giá trị duy nhất) và `Stream.empty` (luồng rỗng)",
        "`Stream.periodic` (phát giá trị theo chu kỳ định kỳ)"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explain": "Slide Chương 4 (P18–P19): Slide liệt kê chính xác 5 cách khởi tạo Stream này.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s4_m6",
      "cat": "c7",
      "question": "Những phát biểu nào sau đây ĐÚNG về **lắng nghe `Stream` và `StreamSubscription`** (Slide Chương 4, P16–P17, P22–P24)?",
      "options": [
        "Dùng `.listen()` để đăng ký lắng nghe các sự kiện từ Stream",
        "Có thể cung cấp callback cho dữ liệu thành công, `onError` (khi có lỗi) và `onDone` (khi hoàn thành)",
        "Hàm `.listen()` chỉ nhận duy nhất callback dữ liệu, không hỗ trợ xử lý lỗi hay kết thúc",
        "Có thể điều khiển `StreamSubscription` bằng `pause()`, `resume()` và `cancel()`"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explain": "Slide Chương 4 (P16–P17, P23): `.listen()` hỗ trợ đầy đủ callback dữ liệu, `onError`, `onDone` và trả về `StreamSubscription` có `pause`, `resume`, `cancel`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s4_m7",
      "cat": "c7",
      "question": "Những phát biểu nào sau đây ĐÚNG về **`StreamController`** (Slide Chương 4, P20–P21)?",
      "options": [
        "Không thể phát lỗi vào Stream khi dùng `StreamController`",
        "Cung cấp thuộc tính `.stream` để lắng nghe, `.add()` để thêm dữ liệu, `.addError()` để phát lỗi và `.close()` để kết thúc",
        "Thuộc thư viện `dart:async`",
        "Cho phép tạo Stream tùy chỉnh và chủ động phát sự kiện từ mã nguồn"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explain": "Slide Chương 4 (P20–P21): `StreamController` thuộc `dart:async`, cung cấp `.stream`, `.add()`, `.addError()` và `.close()`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s4_m8",
      "cat": "c7",
      "question": "Những phát biểu nào sau đây ĐÚNG về **Subscribers và Broadcast Stream** (Slide Chương 4, P22–P26)?",
      "options": [
        "Subscribers là các đối tượng lắng nghe sự kiện từ Stream và xử lý theo cách riêng",
        "Mỗi Subscriber trên Broadcast Stream đều nhận được các sự kiện được phát ra và callback `onDone` khi đóng",
        "Không thể hủy đăng ký lắng nghe của một Subscriber sau khi đã gọi `.listen()`",
        "Chuyển Stream từ `StreamController` sang dạng nhiều người nghe bằng `.asBroadcastStream()`"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explain": "Slide Chương 4 (P22–P26): Có thể hủy đăng ký bất kỳ lúc nào bằng `subscription.cancel()`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "s4_m9",
      "cat": "c7",
      "question": "Trong ví dụ `Stream<int> generateNumbers() async*` (Slide Chương 4, P15 & P17), những chi tiết nào sau đây là ĐÚNG?",
      "options": [
        "Từ khóa `yield i;` phát từng giá trị `i` ra Stream sau mỗi lần `await Future.delayed(...)`",
        "Nếu thay `yield i;` bằng `return i;` thì vẫn phát được cả 5 số từ 1 đến 5 bình thường",
        "Từ khóa `async*` đánh dấu hàm là bộ sinh luồng bất đồng bộ (async generator)",
        "Hàm trả về kiểu `Stream<int>`"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explain": "Slide Chương 4 (P15): Trong hàm `async*`, phải dùng `yield` để phát từng giá trị ra `Stream` (không thể dùng `return i;` để phát giá trị).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "s4_m10",
      "cat": "c7",
      "question": "So sánh các thành phần bất đồng bộ trong Slide Chương 4, những ghép đôi **Tên – Vai trò** nào sau đây là CHÍNH XÁC?",
      "options": [
        "`Future.delayed` — giả lập tác vụ tốn thời gian trả về kết quả sau một `Duration`",
        "`Future.timeout` — giới hạn thời gian chờ tối đa, quá hạn ném `TimeoutException`",
        "`StreamSubscription.cancel` — hủy đăng ký lắng nghe Stream",
        "`Completer` — chuyển đổi một `Stream` thành `Broadcast Stream`"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Slide Chương 4 (P5, P10, P16, P25): Chuyển sang Broadcast Stream dùng `.asBroadcastStream()`, còn `Completer` dùng để tự tạo và hoàn thành một `Future` sau này.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_1",
      "cat": "c8",
      "question": "Trong Flutter, giao diện người dùng được tổ chức theo cấu trúc nào?",
      "options": [
        "Danh sách phẳng các tệp HTML và CSS tách rời",
        "Các đoạn mã vẽ từng pixel thủ công không có thành phần con",
        "Cây các thành phần lồng nhau gọi là Widget Tree",
        "Bảng cơ sở dữ liệu quan hệ giữa các màn hình"
      ],
      "answer": 2,
      "explain": "Flutter xây dựng giao diện theo nguyên tắc thành phần (composition): các widget lồng nhau tạo thành Widget Tree.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_2",
      "cat": "c8",
      "question": "Khi nào nên sử dụng **`StatelessWidget`** thay vì `StatefulWidget`?",
      "options": [
        "Khi widget cần gọi `setState()` liên tục mỗi giây",
        "Khi widget cần quản lý `TextEditingController` và `AnimationController`",
        "Khi widget chỉ hiển thị giao diện dựa trên dữ liệu truyền vào và không cần tự thay đổi trạng thái nội bộ",
        "Chỉ dùng cho màn hình có danh sách dài hơn 1000 mục"
      ],
      "answer": 2,
      "explain": "`StatelessWidget` phù hợp cho phần giao diện tĩnh không lưu trạng thái thay đổi bên trong; nếu cần quản lý trạng thái thay đổi theo tương tác thì dùng `StatefulWidget`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_3",
      "cat": "c8",
      "question": "Để tạo một khoảng trống (spacing) đơn giản giữa hai widget trong `Column` hoặc `Row`, widget nào nhẹ và thường được ưu tiên nhất?",
      "options": [
        "`SizedBox` (ví dụ `SizedBox(height: 12)`)",
        "`Navigator`",
        "`Stack`",
        "`Scaffold`"
      ],
      "answer": 0,
      "explain": "`SizedBox` rất gọn nhẹ để đặt kích thước cố định hoặc tạo khoảng cách giữa các phần tử trong `Row`/`Column`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_4",
      "cat": "c8",
      "question": "Sự khác nhau cơ bản về vai trò giữa **`Padding`** và **`Container`** trong Flutter là gì?",
      "options": [
        "`Container` không thể chứa widget con, còn `Padding` chứa được nhiều widget con",
        "`Padding` chuyên dùng để tạo khoảng đệm quanh widget con; `Container` là khung đa năng hỗ trợ thêm màu nền, viền, bo góc, kích thước và margin",
        "`Padding` chỉ dùng được trong `Row`, còn `Container` chỉ dùng trong `Column`",
        "Hai widget này hoàn toàn giống nhau về mọi thuộc tính"
      ],
      "answer": 1,
      "explain": "`Padding` làm đúng một nhiệm vụ là tạo khoảng đệm; `Container` tổng hợp nhiều chức năng trang trí và định kích thước.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_5",
      "cat": "c8",
      "question": "Lợi ích lớn nhất của việc tách một màn hình phức tạp thành nhiều **widget con nhỏ** là gì?",
      "options": [
        "Bắt buộc mọi widget con đều phải dùng `StatefulWidget`",
        "Tăng khả năng tái sử dụng, giúp mã giao diện dễ đọc và dễ bảo trì hơn",
        "Loại bỏ hoàn toàn nhu cầu dùng `Row` và `Column`",
        "Giúp ứng dụng không cần biên dịch mã Dart"
      ],
      "answer": 1,
      "explain": "Chia nhỏ giao diện thành các widget độc lập giúp tái sử dụng ở nhiều nơi, dễ đọc và dễ sửa đổi.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_6",
      "cat": "c8",
      "question": "Trong Flutter, **Main Axis (trục chính)** và **Cross Axis (trục phụ)** của **`Row`** lần lượt là hai hướng nào?",
      "options": [
        "Main Axis là trục ngang, Cross Axis là trục dọc",
        "Main Axis là trục dọc, Cross Axis là trục ngang",
        "Cả Main Axis và Cross Axis đều là trục ngang",
        "Main Axis luôn là trục chiều sâu Z"
      ],
      "answer": 0,
      "explain": "Với `Row` (xếp ngang): Main Axis là trục ngang và Cross Axis là trục dọc. Ngược lại, với `Column`: Main Axis là trục dọc và Cross Axis là trục ngang.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_7",
      "cat": "c8",
      "question": "Điểm khác biệt chính giữa **`Expanded`** và **`Flexible`** khi đặt bên trong `Row` hoặc `Column` là gì?",
      "options": [
        "`Expanded` xếp chồng các widget lên nhau, còn `Flexible` tạo khoảng trống",
        "`Flexible` không hỗ trợ thuộc tính `flex`",
        "`Flexible` chỉ dùng trong `Row`, còn `Expanded` chỉ dùng trong `Column`",
        "`Expanded` buộc widget con lấp đầy toàn bộ phần không gian được chia; `Flexible` cho phép widget con có kích thước nhỏ hơn hoặc tối đa bằng phần không gian được chia"
      ],
      "answer": 3,
      "explain": "`Expanded` tương đương `Flexible(fit: FlexFit.tight)` — ép con chiếm hết không gian được cấp, còn `Flexible` mặc định là `loose` nên con chỉ chiếm vừa đủ kích thước của nó.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_8",
      "cat": "c8",
      "question": "Khi muốn đặt một nhãn giảm giá nhỏ đè lên góc trên bên phải của một tấm ảnh sản phẩm, cặp widget nào phù hợp nhất?",
      "options": [
        "`Stack` và `Positioned`",
        "`SingleChildScrollView` và `Expanded`",
        "`Row` và `SizedBox`",
        "`Column` và `Padding`"
      ],
      "answer": 0,
      "explain": "`Stack` cho phép xếp chồng các widget lên nhau, kết hợp với `Positioned(top: ..., right: ...)` để định vị chính xác theo các cạnh.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_9",
      "cat": "c8",
      "question": "Nguyên nhân phổ biến nhất gây ra lỗi **Overflow** (dải sọc vàng đen) trong `Row` hoặc `Column` là gì?",
      "options": [
        "Đặt quá nhiều comment trong mã Dart",
        "Tổng kích thước nội dung các widget con vượt quá không gian khả dụng của `Row`/`Column` (hoặc bị bàn phím ảo thu hẹp chiều cao)",
        "Dùng `StatelessWidget` thay vì `StatefulWidget`",
        "Sử dụng màu chữ quá nhạt"
      ],
      "answer": 1,
      "explain": "Overflow xảy ra khi kích thước con vượt quá ràng buộc không gian của cha (ví dụ chuỗi `Text` quá dài trong `Row`, hoặc `Column` không cuộn được khi bàn phím hiện lên).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_10",
      "cat": "c8",
      "question": "Trong một `Row` chứa một biểu tượng và một đoạn `Text` rất dài bị tràn ngang (overflow), cách xử lý đơn giản và chuẩn nhất là gì?",
      "options": [
        "Đổi `Row` thành `Stack`",
        "Bọc widget `Text` bằng `Expanded` (hoặc `Flexible`) để văn bản tự động gói trong phần chiều rộng còn lại",
        "Tăng cỡ chữ của `Text` lên gấp đôi",
        "Xóa bỏ thuộc tính `padding` của toàn ứng dụng"
      ],
      "answer": 1,
      "explain": "Bọc `Text` bằng `Expanded` trong `Row` giúp giới hạn độ rộng của `Text` vào phần không gian còn dư và tự xuống dòng hoặc cắt gọn bằng `overflow: TextOverflow.ellipsis`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_11",
      "cat": "c8",
      "question": "Sự khác nhau cơ bản giữa **Responsive Design** và **Adaptive Design** trong Flutter là gì?",
      "options": [
        "Responsive dùng cho văn bản; Adaptive chỉ dùng cho hình ảnh",
        "Responsive điều chỉnh bố cục/kích thước linh hoạt theo độ rộng màn hình; Adaptive thích nghi hành vi, điều hướng và phương thức nhập liệu phù hợp từng thiết bị/nền tảng",
        "Hai khái niệm này trái ngược nhau và không thể kết hợp trong cùng một ứng dụng",
        "Responsive chỉ dùng cho Android; Adaptive chỉ dùng cho iOS"
      ],
      "answer": 1,
      "explain": "Responsive tập trung co giãn/thay đổi bố cục theo kích thước màn hình; Adaptive tập trung thích nghi tương tác, điều hướng và quy ước nền tảng (cảm ứng vs chuột/bàn phím, iOS vs Android).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_12",
      "cat": "c8",
      "question": "Điểm khác biệt quan trọng giữa **`MediaQuery`** và **`LayoutBuilder`** khi thiết kế giao diện responsive là gì?",
      "options": [
        "`MediaQuery` cung cấp kích thước toàn màn hình/cửa sổ ứng dụng; `LayoutBuilder` cung cấp ràng buộc kích thước (`BoxConstraints`) thực tế của widget cha trực tiếp",
        "`MediaQuery` chỉ dùng để phát âm thanh và video",
        "`LayoutBuilder` không đọc được chiều rộng (`maxWidth`)",
        "`MediaQuery` chỉ chạy trên Web; `LayoutBuilder` chỉ chạy trên Android"
      ],
      "answer": 0,
      "explain": "`MediaQuery.of(context).size` trả về kích thước toàn màn hình, còn `LayoutBuilder` cho biết không gian thực tế mà vùng chứa cha cấp cho widget con (rất hữu ích cho widget tái sử dụng).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_13",
      "cat": "c8",
      "question": "Khái niệm **Breakpoint** trong thiết kế Responsive UI dùng để làm gì?",
      "options": [
        "Ngắt kết nối mạng khi ứng dụng chạy nền",
        "Chia nhỏ tệp dữ liệu JSON thành nhiều dòng",
        "Đặt điểm dừng gỡ lỗi (debug) trong VS Code",
        "Các mốc ngưỡng kích thước màn hình (vd Mobile / Tablet / Desktop) để quyết định thay đổi cấu trúc bố cục như số cột hoặc thanh điều hướng"
      ],
      "answer": 3,
      "explain": "Breakpoint là các ngưỡng độ rộng (ví dụ < 600px là Mobile, 600–1024px là Tablet, > 1024px là Desktop) dùng để chuyển đổi bố cục hợp lý.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_14",
      "cat": "c8",
      "question": "Khi thiết kế ứng dụng Adaptive chạy trên cả điện thoại (cảm ứng) và máy tính (chuột, bàn phím), nguyên tắc nào sau đây là hợp lý?",
      "options": [
        "Bắt buộc người dùng desktop phải xoay màn hình dọc",
        "Luôn khóa cố định giao diện ở độ rộng 360px kể cả trên màn hình desktop lớn",
        "Bố trí điều hướng phù hợp (vd thanh dưới ở mobile, thanh bên ở màn hình rộng) và hỗ trợ thêm tương tác chuột/bàn phím (hover, phím tắt, focus)",
        "Ẩn toàn bộ nút bấm khi người dùng dùng chuột"
      ],
      "answer": 2,
      "explain": "Adaptive UI cân nhắc cả kích thước màn hình lẫn phương thức nhập liệu (cảm ứng vs chuột/bàn phím) để tối ưu trải nghiệm từng thiết bị.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_15",
      "cat": "c8",
      "question": "Khi một thẻ (card) có thể được đặt ở cả cột hẹp (sidebar) lẫn vùng nội dung rộng, công cụ nào phù hợp hơn để thẻ tự điều chỉnh bố cục bên trong nó?",
      "options": [
        "`StreamController`",
        "`GlobalKey<FormState>`",
        "`Navigator`",
        "`LayoutBuilder` vì nó dựa vào không gian thực tế của vùng cha chứa thẻ"
      ],
      "answer": 3,
      "explain": "`LayoutBuilder` đọc `constraints.maxWidth` của chính vùng chứa cha thay vì độ rộng toàn màn hình, giúp component tái sử dụng tự thích nghi chính xác.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_16",
      "cat": "c8",
      "question": "Hai bộ ngôn ngữ thiết kế tích hợp sẵn trong Flutter dùng cho phong cách Android và phong cách iOS lần lượt là gì?",
      "options": [
        "HTML5 và SwiftUI",
        "Bootstrap và Tailwind",
        "Fluent UI và GTK",
        "Material Design và Cupertino"
      ],
      "answer": 3,
      "explain": "Flutter cung cấp sẵn thư viện `material.dart` (Material Design của Google) và `cupertino.dart` (phong cách thiết kế của Apple/iOS).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_17",
      "cat": "c8",
      "question": "Vai trò chính của widget **`Scaffold`** trong ứng dụng Material Design là gì?",
      "options": [
        "Dùng để lưu trữ biến toàn cục của ứng dụng",
        "Dùng để gửi yêu cầu HTTP lên máy chủ",
        "Cung cấp bộ khung bố cục cơ bản cho một màn hình như `AppBar`, `body`, `floatingActionButton`, `drawer`, `bottomNavigationBar`",
        "Dùng để biên dịch mã Dart sang mã máy"
      ],
      "answer": 2,
      "explain": "`Scaffold` dựng khung cấu trúc chuẩn cho màn hình Material (thanh tiêu đề `AppBar`, vùng nội dung `body`, nút nổi, thanh điều hướng dưới...).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_18",
      "cat": "c8",
      "question": "Quản lý màu sắc và kiểu chữ tập trung thông qua **`ThemeData`** (`ColorScheme`, `TextTheme`) mang lại lợi ích gì?",
      "options": [
        "Đảm bảo tính nhất quán về màu sắc, phông chữ trên toàn ứng dụng và dễ dàng thay đổi giao diện (như đổi màu thương hiệu hoặc Light/Dark mode)",
        "Tự động tạo cơ sở dữ liệu lưu người dùng",
        "Không cần khai báo widget `Text` nữa",
        "Loại bỏ hoàn toàn lỗi Overflow trong `Row`"
      ],
      "answer": 0,
      "explain": "`ThemeData` giúp chuẩn hóa hệ thống màu và typography, giữ giao diện đồng bộ và dễ bảo trì.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_19",
      "cat": "c8",
      "question": "Yếu tố nào sau đây góp phần quan trọng vào **khả năng đọc (readability)** và **khả năng tiếp cận cơ bản (accessibility)** trên giao diện?",
      "options": [
        "Dùng chữ xám rất nhạt trên nền trắng với cỡ chữ 9px để hiển thị được nhiều nội dung hơn",
        "Tắt mọi phản hồi khi người dùng bấm nút",
        "Dùng 7 màu nhấn khác nhau trên cùng một thanh tiêu đề",
        "Độ tương phản rõ giữa chữ và nền, cỡ chữ hợp lý và kích thước vùng chạm đủ lớn"
      ],
      "answer": 3,
      "explain": "Khả năng đọc và tiếp cận cơ bản đòi hỏi độ tương phản đủ cao, phân cấp chữ rõ ràng, vùng chạm đủ rộng và hỗ trợ mô tả ngữ nghĩa khi cần.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_20",
      "cat": "c8",
      "question": "Trong UX, tại sao giao diện cần có **phản hồi tương tác (interaction feedback)** khi người dùng nhấn nút hoặc gửi dữ liệu?",
      "options": [
        "Để ngăn người dùng quay lại màn hình trước",
        "Chỉ để làm tăng dung lượng ứng dụng",
        "Giúp người dùng nhận biết thao tác của mình đã được hệ thống tiếp nhận (vd hiệu ứng chạm, trạng thái đang tải, thông báo kết quả)",
        "Để bắt buộc ứng dụng luôn chạy trên Web"
      ],
      "answer": 2,
      "explain": "Phản hồi tương tác kịp thời (hiệu ứng chạm, vòng chờ loading, thông báo thành công/lỗi) giúp người dùng an tâm và tránh bấm lặp nhiều lần.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_21",
      "cat": "c8",
      "question": "Khi sử dụng `Column`, thuộc tính nào dùng để căn chỉnh các widget con theo **chiều ngang**?",
      "options": [
        "`crossAxisAlignment`",
        "`mainAxisAlignment`",
        "`mainAxisSize`",
        "`verticalDirection`"
      ],
      "answer": 0,
      "explain": "Với `Column`, trục chính (Main Axis) là chiều dọc, nên trục phụ (Cross Axis) là chiều ngang → dùng `crossAxisAlignment`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_m1",
      "cat": "c8",
      "question": "Những phát biểu nào sau đây ĐÚNG về **Widget Tree và các widget bố cục cơ bản** trong Flutter?",
      "options": [
        "`Row` sắp xếp các widget con theo chiều ngang; `Column` sắp xếp theo chiều dọc",
        "`Padding` dùng để tạo khoảng đệm, `SizedBox` thường dùng để đặt kích thước cố định hoặc tạo khoảng trống",
        "Giao diện Flutter được xây dựng bằng cách kết hợp các widget nhỏ thành Widget Tree",
        "`StatelessWidget` luôn bắt buộc phải chứa phương thức `setState()`"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`StatelessWidget` không có đối tượng `State` nên không có `setState()`; ba phát biểu còn lại đều chính xác.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_m2",
      "cat": "c8",
      "question": "Những thuộc tính trang trí/bố cục nào thường được hỗ trợ bởi widget **`Container`**?",
      "options": [
        "Kích thước (`width`, `height`) và căn chỉnh (`alignment`)",
        "Khoảng đệm bên trong (`padding`) và lề bên ngoài (`margin`)",
        "Quản lý ngăn xếp điều hướng nhiều màn hình thay cho `Navigator`",
        "Màu nền, viền và bo góc (thông qua `color` hoặc `decoration: BoxDecoration(...)`)"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explain": "`Container` hỗ trợ `padding`, `margin`, `width`/`height`, `alignment`, màu nền/viền/bo góc; điều hướng là vai trò của `Navigator`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_m3",
      "cat": "c8",
      "question": "Những phát biểu nào sau đây ĐÚNG về **Main Axis và Cross Axis**?",
      "options": [
        "Trong cả `Row` và `Column`, Main Axis luôn là chiều dọc",
        "Trong `Row`: Main Axis là ngang, Cross Axis là dọc",
        "`mainAxisAlignment` điều khiển phân bố phần tử dọc theo trục chính (như `start`, `center`, `spaceBetween`)",
        "Trong `Column`: Main Axis là dọc, Cross Axis là ngang"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explain": "Trục chính phụ thuộc vào hướng của widget: `Row` có trục chính ngang, `Column` có trục chính dọc.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_m4",
      "cat": "c8",
      "question": "Những giải pháp nào sau đây có thể dùng để **khắc phục lỗi Overflow** trong các bố cục Flutter?",
      "options": [
        "Bọc widget con trong `Row`/`Column` bằng `Expanded` hoặc `Flexible`",
        "Đổi tất cả widget sang `StatelessWidget` để tự động co kích thước",
        "Bọc nội dung cao vượt màn hình (như biểu mẫu) bằng `SingleChildScrollView` hoặc `ListView`",
        "Dùng `Wrap` để các phần tử tự động xuống dòng khi hết chiều ngang"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explain": "Đổi sang `StatelessWidget` không liên quan đến ràng buộc kích thước; xử lý overflow cần `Expanded`/`Flexible`, `SingleChildScrollView`/`ListView` hoặc `Wrap`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_m5",
      "cat": "c8",
      "question": "Những phát biểu nào sau đây ĐÚNG về **`Expanded`, `Flexible`, `Stack` và `Positioned`**?",
      "options": [
        "`Expanded` và `Flexible` đều hỗ trợ thuộc tính `flex` để chia tỷ lệ không gian trong `Row`/`Column`",
        "`Positioned` có thể đặt trực tiếp làm con của `Row` để chia tỷ lệ cột",
        "`Expanded` bắt buộc con lấp đầy phần không gian được cấp, còn `Flexible` cho phép con chiếm nhỏ hơn",
        "`Stack` xếp chồng các widget lên nhau, còn `Positioned` định vị con theo các cạnh của `Stack`"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explain": "`Positioned` chỉ có tác dụng khi là con của `Stack`, không dùng trong `Row`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_m6",
      "cat": "c8",
      "question": "Những thông tin nào có thể lấy được thông qua **`MediaQuery`** khi xây dựng giao diện Responsive?",
      "options": [
        "Danh sách toàn bộ các tệp hình ảnh trong thư mục `assets/`",
        "Kích thước màn hình (`size.width`, `size.height`)",
        "Vùng đệm an toàn hệ thống (`padding` cho tai thỏ/thanh trạng thái) hoặc phần bàn phím ảo (`viewInsets`)",
        "Hướng màn hình dọc hay ngang (`orientation`)"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explain": "`MediaQuery` cung cấp dữ liệu môi trường hiển thị như kích thước, hướng xoay, vùng an toàn (`padding`), bàn phím (`viewInsets`) và tỷ lệ chữ.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_m7",
      "cat": "c8",
      "question": "Những nguyên tắc nào thuộc về thiết kế **Responsive & Adaptive UI** tốt?",
      "options": [
        "Chỉ kiểm thử giao diện trên đúng một kích thước điện thoại duy nhất",
        "Tránh gán cứng kích thước tuyệt đối làm vỡ giao diện trên màn hình nhỏ",
        "Sử dụng breakpoint hợp lý để chuyển đổi bố cục giữa điện thoại, máy tính bảng và desktop",
        "Cân nhắc phương thức nhập liệu khác nhau (cảm ứng trên mobile, chuột và bàn phím trên desktop)"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explain": "Responsive & Adaptive UI cần kiểm thử trên nhiều kích thước màn hình và tính đến phương thức nhập liệu đa dạng.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_m8",
      "cat": "c8",
      "question": "Những thành phần nào sau đây thuộc hệ sinh thái **Material Design** trong Flutter?",
      "options": [
        "`AppBar` và `FloatingActionButton`",
        "`ThemeData` với `ColorScheme` và `TextTheme`",
        "`MaterialApp` và `Scaffold`",
        "`CupertinoNavigationBar` (thanh điều hướng đặc trưng iOS)"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`CupertinoNavigationBar` thuộc bộ Cupertino mô phỏng iOS; ba nhóm còn lại thuộc Material Design.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_m9",
      "cat": "c8",
      "question": "Những nguyên tắc UX và khả năng tiếp cận cơ bản nào nên áp dụng khi thiết kế màn hình Flutter?",
      "options": [
        "Cung cấp phản hồi rõ ràng khi người dùng tương tác hoặc chờ dữ liệu",
        "Đảm bảo độ tương phản màu dễ đọc, phân cấp tiêu đề rõ ràng và vùng chạm đủ lớn",
        "Đặt toàn bộ nội dung bằng chữ in hoa cùng một cỡ chữ để đồng bộ",
        "Giữ tính nhất quán về màu sắc, kiểu chữ và khoảng cách giữa các màn hình"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explain": "Phân cấp chữ rõ ràng (heading/body/caption), độ tương phản tốt, nhất quán và phản hồi tương tác rõ ràng là nền tảng UX tốt.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_m10",
      "cat": "c8",
      "question": "Khi tổ chức khoảng cách và căn chỉnh trong giao diện Flutter, những cách làm nào là hợp lý?",
      "options": [
        "Kết hợp `mainAxisAlignment` và `crossAxisAlignment` trong `Row`/`Column` để căn lề gọn gàng",
        "Dùng hệ thống khoảng cách đồng nhất (vd bội số 8px: 8, 16, 24) bằng `Padding` và `SizedBox`",
        "Tách các khối lặp lại (như thẻ thông tin, nút tùy biến) thành widget riêng để tái sử dụng",
        "Lồng 5 lớp `Container` rỗng liên tiếp chỉ để tạo một khoảng cách 16px"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Dùng `Padding`/`SizedBox` và tách widget tái sử dụng giúp cây widget gọn gàng, sạch sẽ và nhất quán.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl1_m11",
      "cat": "c8",
      "question": "Khi so sánh **`Material`** và **`Cupertino`** trong thiết kế đa phong cách, những nhận định nào sau đây là ĐÚNG?",
      "options": [
        "Cupertino cung cấp các widget mang phong cách iOS (vd `CupertinoButton`, `CupertinoSwitch`)",
        "Flutter cấm dùng bất kỳ widget Cupertino nào nếu ứng dụng chạy trên Android",
        "Material Design là hệ thống thiết kế của Google, thường dùng làm nền tảng chung cho ứng dụng Flutter",
        "Một ứng dụng có thể dùng widget thích ứng (như `Switch.adaptive`) để tự điều chỉnh giao diện theo nền tảng"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explain": "Flutter cho phép dùng Material, Cupertino hoặc các widget `.adaptive` linh hoạt trên cả Android và iOS.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_1",
      "cat": "c9",
      "question": "Khi cần hiển thị danh sách dài có hàng trăm hoặc hàng nghìn mục dữ liệu, widget nào nên được ưu tiên để đảm bảo hiệu năng?",
      "options": [
        "`Stack` xếp chồng 1000 mục",
        "`Column` bọc trong `SingleChildScrollView`",
        "`ListView.builder` vì áp dụng lazy loading, chỉ dựng các mục đang hiển thị trên màn hình",
        "`ListView(children: [...])` dựng trước toàn bộ 1000 mục"
      ],
      "answer": 2,
      "explain": "`ListView.builder` chỉ tạo widget cho các phần tử nằm trong vùng nhìn thấy (lazy loading), tiết kiệm RAM và giữ cuộn mượt.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_2",
      "cat": "c9",
      "question": "Widget **`SingleChildScrollView`** phù hợp nhất trong tình huống nào sau đây?",
      "options": [
        "Lưới ảnh cuộn vô hạn",
        "Một màn hình ngắn có số lượng thành phần cố định (như biểu mẫu đăng ký) cần cuộn khi màn hình nhỏ hoặc bàn phím bật lên",
        "Thay thế hoàn toàn `Navigator`",
        "Danh sách 10.000 sản phẩm tải từ máy chủ"
      ],
      "answer": 1,
      "explain": "`SingleChildScrollView` dựng toàn bộ nội dung con một lần nên chỉ phù hợp với màn hình có lượng nội dung vừa phải, không dùng cho danh sách rất dài.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_3",
      "cat": "c9",
      "question": "Để hiển thị danh sách sản phẩm theo dạng lưới nhiều cột (ví dụ 2 cột trên mobile, 4 cột trên tablet), ta sử dụng widget nào?",
      "options": [
        "`GridView` (ưu tiên `GridView.builder` cho dữ liệu nhiều)",
        "`Row`",
        "`SizedBox`",
        "`TextFormField`"
      ],
      "answer": 0,
      "explain": "`GridView` / `GridView.builder` chuyên dùng để hiển thị tập dữ liệu dạng lưới nhiều cột có thể cuộn.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_4",
      "cat": "c9",
      "question": "Khi đặt một `ListView` bên trong một `Column` mà không giới hạn chiều cao cho `ListView`, điều gì thường xảy ra?",
      "options": [
        "Không có vấn đề gì xảy ra",
        "`ListView` tự động chuyển thành `GridView`",
        "Lỗi ràng buộc chiều cao vô hạn (Unbounded height) vì `ListView` muốn mở rộng vô hạn trong `Column`",
        "Ứng dụng tự ẩn tất cả phần tử trong danh sách"
      ],
      "answer": 2,
      "explain": "`ListView` cần chiều cao hữu hạn khi nằm trong `Column` — thường khắc phục bằng cách bọc `ListView` bằng `Expanded` hoặc đặt chiều cao cụ thể.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_5",
      "cat": "c9",
      "question": "Khi dữ liệu danh sách tải về có `items.isEmpty == true`, cách xử lý giao diện tốt nhất cho trải nghiệm người dùng là gì?",
      "options": [
        "Ném ngoại lệ `RangeError` để người dùng biết",
        "Hiển thị trạng thái danh sách rỗng (Empty State) rõ ràng kèm thông báo phù hợp hoặc nút hành động",
        "Tự động đóng ứng dụng",
        "Để màn hình trắng hoàn toàn mà không có thông báo nào"
      ],
      "answer": 1,
      "explain": "Luôn xử lý rõ trạng thái danh sách rỗng để người dùng phân biệt được giữa 'không có dữ liệu' và 'lỗi tải trang'.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_6",
      "cat": "c9",
      "question": "Điểm khác biệt chính giữa **`TextField`** và **`TextFormField`** là gì?",
      "options": [
        "`TextFormField` tích hợp sẵn với widget `Form`, hỗ trợ thuộc tính `validator` để kiểm tra đồng loạt nhiều trường nhập liệu",
        "`TextFormField` không dùng được `TextEditingController`",
        "`TextField` chỉ nhập được số, còn `TextFormField` chỉ nhập được chữ",
        "Hai widget này hoàn toàn không liên quan đến nhập văn bản"
      ],
      "answer": 0,
      "explain": "`TextFormField` bọc `TextField` bên trong một `FormField` để làm việc chung với `Form` và `GlobalKey<FormState>`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_7",
      "cat": "c9",
      "question": "Trong Flutter, **`GlobalKey<FormState>`** gắn vào widget `Form` thường dùng để làm gì?",
      "options": [
        "Đẩy tác vụ nặng sang Isolate nền",
        "Tạo hiệu ứng gợn sóng khi chạm vào nút",
        "Đổi màu nền cho toàn bộ ứng dụng",
        "Gọi `_formKey.currentState!.validate()` để kích hoạt kiểm tra hợp lệ cho tất cả `TextFormField` bên trong biểu mẫu"
      ],
      "answer": 3,
      "explain": "`GlobalKey<FormState>` cho phép truy cập `FormState` để gọi `validate()`, `save()` hoặc `reset()` đồng loạt các trường trong biểu mẫu.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_8",
      "cat": "c9",
      "question": "Trong hàm `validator: (value) { ... }` của `TextFormField`, giá trị trả về nào cho biết dữ liệu đầu vào là **HỢP LỆ**?",
      "options": [
        "`\"OK\"`",
        "`\"\"` (chuỗi rỗng)",
        "`null`",
        "`true`"
      ],
      "answer": 2,
      "explain": "Hàm `validator` trả về `null` khi dữ liệu hợp lệ; nếu trả về bất kỳ chuỗi `String` nào (kể cả chuỗi rỗng), chuỗi đó sẽ được hiểu là thông báo lỗi.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_9",
      "cat": "c9",
      "question": "Tại sao cần gọi `dispose()` cho **`TextEditingController`** và **`FocusNode`** trong phương thức `State.dispose()`?",
      "options": [
        "Không cần gọi `dispose()` vì Flutter không bao giờ giữ listener của controller",
        "Để giải phóng bộ nhớ và hủy các listener gắn với chúng khi widget bị loại khỏi cây, tránh rò rỉ bộ nhớ",
        "Để tự động lưu văn bản lên máy chủ REST API",
        "Để xóa sạch nội dung của các màn hình khác"
      ],
      "answer": 1,
      "explain": "`TextEditingController` và `FocusNode` giữ các listener và tài nguyên hệ thống nên phải gọi `.dispose()` khi `State` bị hủy.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_10",
      "cat": "c9",
      "question": "**`FocusNode`** trong biểu mẫu Flutter được sử dụng nhằm mục đích chính nào?",
      "options": [
        "Kiểm tra định dạng email bằng biểu thức chính quy",
        "Quản lý định tuyến giữa các màn hình",
        "Tạo danh sách cuộn dạng lưới",
        "Điều khiển tiêu điểm nhập liệu (focus), như tự động chuyển con trỏ sang ô tiếp theo hoặc ẩn bàn phím khi hoàn tất"
      ],
      "answer": 3,
      "explain": "`FocusNode` giúp quản lý trạng thái focus của các ô nhập liệu và hỗ trợ luồng nhập liệu mượt mà cho người dùng.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_11",
      "cat": "c9",
      "question": "Sự khác biệt dễ thấy nhất giữa **`GestureDetector`** và **`InkWell`** khi bắt sự kiện `onTap` là gì?",
      "options": [
        "`InkWell` hiển thị thêm hiệu ứng gợn sóng (ripple) chuẩn Material khi chạm, còn `GestureDetector` chỉ bắt cử chỉ mà không tạo hiệu ứng thị giác",
        "`GestureDetector` không hỗ trợ sự kiện `onTap`",
        "`GestureDetector` bắt buộc phải nằm trong `Scaffold`",
        "`InkWell` chỉ dùng được cho việc nhập văn bản"
      ],
      "answer": 0,
      "explain": "`InkWell` cung cấp phản hồi thị giác (Material ripple) giúp người dùng thấy rõ vùng có thể bấm; `GestureDetector` dùng khi muốn bắt nhiều loại cử chỉ mà không cần hiệu ứng ripple.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_12",
      "cat": "c9",
      "question": "Trong Flutter, khi truyền `VoidCallback onPressed` từ widget cha xuống một widget nút con, vai trò của **sự kiện tương tác** và **nơi lưu giữ trạng thái** được phân tách như thế nào?",
      "options": [
        "Cả sự kiện lẫn trạng thái đều phải đặt trong hàm `main()`",
        "Widget con tự ý sửa biến `final` của widget cha trực tiếp",
        "Widget con chỉ phát hiện thao tác và gọi callback `onPressed`; widget cha (nơi giữ state) xử lý logic và cập nhật trạng thái",
        "Callback chỉ dùng để đổi màu chữ, không thể thay đổi trạng thái"
      ],
      "answer": 2,
      "explain": "Tách sự kiện tương tác (nút con gọi callback) khỏi nơi sở hữu state giúp widget con gọn nhẹ và dễ tái sử dụng ở nhiều ngữ cảnh.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_13",
      "cat": "c9",
      "question": "Trong một nút chuẩn như `ElevatedButton(onPressed: null, child: Text('Gửi'))`, việc truyền `onPressed: null` có ý nghĩa gì?",
      "options": [
        "Xóa nút khỏi màn hình",
        "Vô hiệu hóa nút (disabled state) — người dùng không thể bấm và nút tự hiển thị kiểu bị khóa",
        "Tự động bấm nút liên tục mỗi giây",
        "Gây crash ứng dụng ngay lập tức"
      ],
      "answer": 1,
      "explain": "Truyền `onPressed: null` là cách chuẩn trong Flutter để đưa nút về trạng thái vô hiệu hóa (disabled), ví dụ khi biểu mẫu đang gửi dữ liệu.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_14",
      "cat": "c9",
      "question": "Để cập nhật giao diện ở mức cơ bản ngay sau khi người dùng bấm nút tăng bộ đếm trong một `StatefulWidget`, ta cần gọi gì bên trong callback `onPressed`?",
      "options": [
        "Chỉ cần viết `count++;` mà không cần gọi gì thêm",
        "Gọi `Navigator.pop(context)`",
        "Gọi `dispose()`",
        "Gọi `setState(() { count++; });`"
      ],
      "answer": 3,
      "explain": "Thay đổi biến trong `setState(...)` báo cho Flutter biết trạng thái đã thay đổi và cần chạy lại hàm `build()` để cập nhật giao diện.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_15",
      "cat": "c9",
      "question": "Khi một phần tử giao diện tùy biến (như một thẻ card sản phẩm) cần có phản hồi chạm trực quan rõ ràng trên giao diện Material, ta nên bọc nó bằng widget nào?",
      "options": [
        "`SizedBox`",
        "`FutureBuilder`",
        "`InkWell` (kết hợp `onTap` bên trong ngữ cảnh `Material`)",
        "`Padding`"
      ],
      "answer": 2,
      "explain": "`InkWell` mang lại hiệu ứng ripple rõ ràng khi chạm, tăng trải nghiệm phản hồi tương tác.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_16",
      "cat": "c9",
      "question": "Đặc trưng của **Implicit Animation** (như `AnimatedContainer`, `AnimatedOpacity`) trong Flutter là gì?",
      "options": [
        "Chỉ cần cung cấp `duration` và thay đổi giá trị thuộc tính (kích thước, màu sắc, độ mờ...), Flutter tự động tạo chuyển động mượt mà không cần tự quản lý `AnimationController`",
        "Bắt buộc phải tự tạo `AnimationController`, `Tween` và tự gọi `dispose()` thủ công",
        "Chỉ chạy được trên máy tính để bàn",
        "Không thể thay đổi kích thước hay màu sắc"
      ],
      "answer": 0,
      "explain": "Implicit animation rất đơn giản cho các hiệu ứng chuyển trạng thái cơ bản: chỉ cần đổi thuộc tính trong `setState` kèm `duration`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_17",
      "cat": "c9",
      "question": "Khi nào nên sử dụng **`AnimationController`** thay vì Implicit Animation cơ bản?",
      "options": [
        "Khi cần kiểm tra hợp lệ dữ liệu biểu mẫu",
        "Khi cần kiểm soát chi tiết tiến trình hoạt ảnh như chủ động chạy, dừng, lặp lại hoặc đảo ngược chuyển động",
        "Khi không muốn viết bất kỳ mã quản lý tài nguyên nào",
        "Khi chỉ cần đổi màu nền một nút bấm trong 200ms"
      ],
      "answer": 1,
      "explain": "`AnimationController` (Explicit Animation) cho phép điều khiển linh hoạt (`forward`, `reverse`, `repeat`, `stop`) mà Implicit Animation không đáp ứng đủ.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_18",
      "cat": "c9",
      "question": "Nguyên tắc quan trọng nhất khi quản lý tài nguyên của **`AnimationController`** trong `StatefulWidget` là gì?",
      "options": [
        "Không bao giờ dừng controller kể cả khi đã thoát màn hình",
        "Khởi tạo `AnimationController` mới bên trong mỗi lần chạy `build()`",
        "Lưu `AnimationController` trong biến `const`",
        "Luôn gọi `controller.dispose()` bên trong phương thức `State.dispose()` để tránh rò rỉ tài nguyên"
      ],
      "answer": 3,
      "explain": "Giống các controller khác, `AnimationController` giữ ticker theo nhịp khung hình nên bắt buộc phải `dispose()` khi widget bị hủy.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_19",
      "cat": "c9",
      "question": "Nhận định nào sau đây ĐÚNG về **thời điểm sử dụng animation và tác động tới UX**?",
      "options": [
        "Animation hoàn toàn không ảnh hưởng đến trải nghiệm người dùng",
        "Animation nên ngắn gọn, mượt và có mục đích rõ ràng (dẫn hướng sự chú ý, phản hồi thao tác); lạm dụng animation quá chậm sẽ gây khó chịu cho người dùng",
        "Mọi màn hình càng có nhiều hiệu ứng nhấp nháy kéo dài 3–5 giây thì UX càng tốt",
        "Chỉ nên thêm animation sau khi tắt hết phản hồi tương tác"
      ],
      "answer": 1,
      "explain": "Animation hiệu quả giúp giao diện tự nhiên và dễ hiểu trạng thái thay đổi, nhưng nếu quá dài hoặc thừa thãi sẽ làm chậm thao tác người dùng.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_20",
      "cat": "c9",
      "question": "Trong các cử chỉ nâng cao (`GestureDetector`), ngoài chạm đơn (`onTap`), những cử chỉ phổ biến nào thường kết hợp với animation phản hồi?",
      "options": [
        "Chạm đúp (`onDoubleTap`), nhấn giữ (`onLongPress`) và kéo/vuốt (`onPanUpdate` / `Dismissible`)",
        "Chỉ có duy nhất sự kiện `onBuild`",
        "Chỉ có sự kiện `onDispose`",
        "Không thể kết hợp cử chỉ với animation trong Flutter"
      ],
      "answer": 0,
      "explain": "Kết hợp cử chỉ (`onDoubleTap`, `onLongPress`, kéo/vuốt) với animation phản hồi giúp giao diện trực quan và tự nhiên hơn.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_21",
      "cat": "c9",
      "question": "Widget **`Navigator`** trong Flutter quản lý các màn hình (routes) theo cấu trúc dữ liệu nào?",
      "options": [
        "Tệp văn bản tuần tự",
        "Hàng đợi vòng tròn không thể quay lại",
        "Bảng băm ngẫu nhiên không có thứ tự",
        "Ngăn xếp (Stack — vào sau ra trước): `push` để mở màn hình mới, `pop` để quay lại màn hình trước"
      ],
      "answer": 3,
      "explain": "`Navigator` quản lý các `Route` theo ngăn xếp: `Navigator.push` đẩy màn hình mới lên đỉnh stack và `Navigator.pop` gỡ màn hình hiện tại để quay lại.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_22",
      "cat": "c9",
      "question": "Cách phổ biến và an toàn kiểu (type-safe) nhất để **truyền tham số** sang màn hình chi tiết khi dùng `Navigator.push` là gì?",
      "options": [
        "Nối tất cả dữ liệu vào tiêu đề `AppBar`",
        "Ghi dữ liệu vào một tệp tạm trên ổ cứng rồi đọc lại",
        "Dùng biến toàn cục `dynamic` cho mọi màn hình",
        "Truyền trực tiếp dữ liệu qua **constructor** của widget màn hình đích trong `MaterialPageRoute`"
      ],
      "answer": 3,
      "explain": "Truyền tham số trực tiếp qua constructor (vd `DetailScreen(product: item)`) rõ ràng, dễ kiểm tra kiểu lúc biên dịch.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_23",
      "cat": "c9",
      "question": "Để màn hình B trả một kết quả (ví dụ lựa chọn của người dùng) về lại màn hình A khi quay về, ta kết hợp cặp thao tác nào?",
      "options": [
        "Màn hình A dùng `final result = await Navigator.push(...);` và màn hình B gọi `Navigator.pop(context, data);`",
        "Màn hình A gọi `Navigator.pop()` trước khi mở màn hình B",
        "Màn hình B gọi `setState()` của màn hình A trực tiếp",
        "Không thể trả dữ liệu ngược về màn hình trước trong Flutter"
      ],
      "answer": 0,
      "explain": "`Navigator.push` trả về một `Future` sẽ hoàn thành với giá trị truyền vào `Navigator.pop(context, data)`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_24",
      "cat": "c9",
      "question": "Khi ứng dụng có luồng điều hướng phức tạp (nhiều tầng lồng nhau, cần đồng bộ URL trên Web hoặc hỗ trợ deep linking), giải pháp điều hướng nào được Flutter khuyến nghị tìm hiểu?",
      "options": [
        "Tạo nhiều hàm `main()` khác nhau",
        "Router API (Navigator 2.0 / các gói xây dựng trên Router API như `go_router`)",
        "Chỉ dùng duy nhất `setState()` để ẩn hiện toàn bộ ứng dụng trong một `Column`",
        "Dùng `SingleChildScrollView` thay cho điều hướng"
      ],
      "answer": 1,
      "explain": "Named routes phù hợp ứng dụng nhỏ/vừa, còn khi luồng phức tạp (deep link, Web URL, điều hướng lồng nhau) nên dùng Router API (như `go_router`).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_25",
      "cat": "c9",
      "question": "Khi người dùng đăng nhập thành công và chuyển sang màn hình chính (Home), tại sao thường dùng `Navigator.pushReplacement` thay vì `Navigator.push`?",
      "options": [
        "Để giữ lại 10 bản sao của màn hình Đăng nhập trong bộ nhớ",
        "Để tắt hoàn toàn nút bấm trên màn hình chính",
        "Để thay thế màn hình Đăng nhập trong stack, tránh việc người dùng bấm nút Back lại quay ngược về màn hình Đăng nhập",
        "Vì `Navigator.push` không mở được màn hình chính"
      ],
      "answer": 2,
      "explain": "Quản lý stack điều hướng hợp lý (như `pushReplacement` sau đăng nhập) giúp luồng quay lại tự nhiên và đúng kỳ vọng UX.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_26",
      "cat": "c9",
      "question": "Trong Named Routes, câu lệnh `Navigator.pushNamed(context, '/settings')` thực hiện việc gì?",
      "options": [
        "Tải lại tệp `pubspec.yaml`",
        "Xóa đường dẫn `'/settings'` khỏi bộ nhớ",
        "Mở màn hình đã được đăng ký tương ứng với tên đường dẫn `'/settings'` trong bảng `routes` của ứng dụng",
        "Đóng toàn bộ ứng dụng ngay lập tức"
      ],
      "answer": 2,
      "explain": "Named routes ánh xạ chuỗi tên đường dẫn (như `'/settings'`) tới màn hình tương ứng giúp quản lý điểm đến tập trung.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_m1",
      "cat": "c9",
      "question": "Những phát biểu nào sau đây ĐÚNG về **danh sách, lưới dữ liệu và cuộn** trong Flutter?",
      "options": [
        "`ListView.builder` áp dụng lazy loading ở mức giao diện nên rất hiệu quả cho danh sách dài",
        "`SingleChildScrollView` thích hợp cho bố cục ngắn có thể cuộn như trang biểu mẫu",
        "`GridView` dùng để trình bày các phần tử theo dạng lưới nhiều cột",
        "`ListView(children: [...])` tự động lazy load 100.000 mục mà không tốn bộ nhớ"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`ListView(children: [...])` khởi tạo sẵn toàn bộ danh sách con; muốn lazy loading phải dùng `ListView.builder` hoặc `GridView.builder`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_m2",
      "cat": "c9",
      "question": "Khi xử lý **cuộn lồng nhau (nested scrolling)** và **tập dữ liệu dài**, những lưu ý nào sau đây là ĐÚNG?",
      "options": [
        "Có thể dùng `NeverScrollableScrollPhysics` cho danh sách con ngắn hoặc tổ chức lại thành một vùng cuộn thống nhất",
        "Luôn đặt 3 `ListView` không giới hạn chiều cao lồng trực tiếp vào nhau để tăng tốc độ",
        "Lạm dụng `shrinkWrap: true` trên danh sách dài bên trong vùng cuộn khác có thể làm giảm hiệu năng vì mất lợi thế lazy loading",
        "Cần xử lý rõ ràng trạng thái danh sách rỗng (Empty State) khi không có dữ liệu"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explain": "Thiết kế một vùng cuộn thống nhất và tránh `shrinkWrap` trên danh sách dài giúp duy trì hiệu năng cuộn mượt.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_m3",
      "cat": "c9",
      "question": "Những thành phần nào sau đây thường phối hợp với nhau khi xây dựng **Biểu mẫu có kiểm tra dữ liệu (Form Validation)**?",
      "options": [
        "Widget `Form` và `GlobalKey<FormState>`",
        "`TextEditingController` để đọc/điều khiển văn bản và `FocusNode` để quản lý tiêu điểm",
        "Các trường nhập `TextFormField` có thuộc tính `validator`",
        "`AnimatedOpacity` để kiểm tra định dạng email"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`Form`, `GlobalKey<FormState>`, `TextFormField` (`validator`), `TextEditingController` và `FocusNode` là bộ công cụ chuẩn của biểu mẫu Flutter.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_m4",
      "cat": "c9",
      "question": "Những nguyên tắc nào sau đây là TỐT khi kiểm tra dữ liệu đầu vào và phản hồi người dùng trên biểu mẫu?",
      "options": [
        "Chỉ hiển thị duy nhất dòng chữ `'Lỗi'` chung chung mà không chỉ rõ trường nào bị sai",
        "Phản hồi rõ trạng thái khi người dùng gửi biểu mẫu (thành công, đang xử lý hoặc lỗi)",
        "Hiển thị thông báo lỗi rõ ràng, cụ thể ngay bên dưới trường nhập sai",
        "Gọi `dispose()` cho `TextEditingController` và `FocusNode` khi widget bị hủy"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explain": "Thông báo lỗi cụ thể theo từng trường và giải phóng tài nguyên đúng cách giúp biểu mẫu thân thiện và ổn định.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_m5",
      "cat": "c9",
      "question": "Những phát biểu nào sau đây ĐÚNG về **sự kiện và tương tác người dùng** trong Flutter?",
      "options": [
        "Các nút như `ElevatedButton`, `IconButton` dùng callback `onPressed`",
        "Sự kiện tương tác luôn bắt buộc phải trực tiếp lưu giữ toàn bộ trạng thái ứng dụng bên trong nút bấm",
        "`InkWell` hỗ trợ `onTap` kèm hiệu ứng ripple phản hồi trực quan theo Material Design",
        "`GestureDetector` bắt được nhiều loại cử chỉ nhưng không tự có hiệu ứng gợn sóng"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explain": "Nên tách biệt rõ sự kiện tương tác (callback) với nơi lưu giữ trạng thái (widget cha / lớp quản lý state).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_m6",
      "cat": "c9",
      "question": "Những phát biểu nào sau đây ĐÚNG về **Implicit Animation** (như `AnimatedContainer`)?",
      "options": [
        "Cần khai báo thuộc tính `duration` (và tùy chọn `curve`)",
        "Không cần lập trình viên tự khởi tạo và hủy `AnimationController`",
        "Chỉ hoạt động khi viết mã C++ trong tầng Engine",
        "Tự động nội suy mượt giữa giá trị cũ và mới khi thuộc tính thay đổi"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explain": "Implicit Animation cực kỳ tiện lợi cho chuyển đổi thuộc tính đơn giản vì Flutter tự quản lý vòng đời hoạt ảnh.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_m7",
      "cat": "c9",
      "question": "Những phát biểu nào sau đây ĐÚNG về **`AnimationController`** và quản lý tài nguyên animation?",
      "options": [
        "Cho phép kiểm soát chi tiết việc chạy (`forward`), đảo ngược (`reverse`), lặp (`repeat`) hoặc dừng (`stop`)",
        "Bắt buộc gọi `dispose()` khi widget bị hủy để tránh rò rỉ tài nguyên",
        "Chỉ nên dùng khi các Implicit Animation không đáp ứng được yêu cầu kiểm soát chuyển động",
        "Không bao giờ cần hủy vì `AnimationController` không tiêu tốn tài nguyên"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`AnimationController` cần được `dispose()` trong `State.dispose()` và nên dùng khi cần kiểm soát chi tiết hoạt ảnh.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_m8",
      "cat": "c9",
      "question": "Những thao tác điều hướng cơ bản nào được thực hiện thông qua **`Navigator`**?",
      "options": [
        "`Navigator.pushNamed(...)` để chuyển tới màn hình theo tên đường dẫn đã khai báo",
        "`Navigator.push(...)` để mở màn hình mới lên đỉnh ngăn xếp",
        "`Navigator.validateForm()` để kiểm tra trường nhập email",
        "`Navigator.pop(context, result)` để quay lại màn hình trước và tùy chọn trả dữ liệu về"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explain": "`Navigator` chịu trách nhiệm đẩy/gỡ các route trong ngăn xếp điều hướng (`push`, `pop`, `pushNamed`, `pushReplacement`...).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_m9",
      "cat": "c9",
      "question": "Những cách nào sau đây giúp **truyền hoặc trao đổi dữ liệu giữa hai màn hình** khi điều hướng trong Flutter?",
      "options": [
        "Truyền tham số trực tiếp qua constructor của widget màn hình đích",
        "Truyền qua thuộc tính `arguments` khi sử dụng Named Routes",
        "Dùng `SizedBox` để gửi dữ liệu qua mạng",
        "Nhận dữ liệu trả về qua `await Navigator.push(...)` kết hợp `Navigator.pop(context, value)`"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explain": "Constructor, `arguments` (Named Routes) và `await push` + `pop(context, value)` là 3 cách trao đổi dữ liệu điều hướng chuẩn.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_m10",
      "cat": "c9",
      "question": "Khi so sánh **Named Routes** với **Router API** (như `go_router`), những nhận định nào là ĐÚNG?",
      "options": [
        "Router API hữu ích khi ứng dụng có luồng điều hướng phức tạp, điều hướng lồng nhau hoặc cần deep link / đồng bộ URL Web",
        "Router API chỉ dùng được cho ứng dụng không có nút quay lại",
        "Named routes đơn giản, phù hợp các ứng dụng có cấu trúc màn hình không quá phức tạp",
        "Thiết kế luồng điều hướng và hành vi nút quay lại (Back) rõ ràng có ảnh hưởng trực tiếp tới UX"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explain": "Router API xử lý mạnh các tình huống phức tạp như deep link, URL trình duyệt và nested navigation.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_m11",
      "cat": "c9",
      "question": "Trong việc xử lý tương tác và cập nhật giao diện ở mức cơ bản, những trường hợp nào thể hiện **phản hồi UX tốt**?",
      "options": [
        "Không thay đổi bất cứ hiển thị nào sau khi người dùng bấm nút lưu",
        "Vô hiệu hóa nút gửi (`onPressed: null`) và hiện chỉ báo chờ trong lúc đang xử lý",
        "Hiển thị hiệu ứng chạm (`InkWell` / nút Material) ngay khi người dùng nhấn",
        "Hiển thị thông báo ngắn (vd `SnackBar`) sau khi thực hiện xong thao tác xóa hoặc lưu"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explain": "Phản hồi tức thì bằng hiệu ứng chạm, trạng thái loading/disabled và `SnackBar` giúp người dùng nắm rõ trạng thái ứng dụng.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_m12",
      "cat": "c9",
      "question": "Những nguyên nhân nào sau đây có thể gây **giảm hiệu năng** khi hiển thị danh sách dữ liệu lớn?",
      "options": [
        "Sử dụng `ListView.builder` với `itemCount` rõ ràng",
        "Dùng `ListView(children: [...])` hoặc `Column` trong `SingleChildScrollView` cho hàng nghìn mục",
        "Thực hiện các phép tính nặng lặp lại ngay trong hàm xây dựng từng item khi cuộn",
        "Dùng `shrinkWrap: true` cho danh sách quá dài lồng trong một vùng cuộn khác"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explain": "`ListView.builder` là giải pháp tối ưu hiệu năng; ba phương án còn lại đều làm tốn bộ nhớ hoặc gây giật khi cuộn.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_m13",
      "cat": "c9",
      "question": "Trong `TextFormField`, những công việc nào có thể thực hiện bằng **`TextEditingController`**?",
      "options": [
        "Đọc giá trị văn bản người dùng đã nhập qua thuộc tính `.text`",
        "Lắng nghe thay đổi nội dung khi người dùng đang gõ",
        "Gán trước giá trị mặc định hoặc xóa trắng ô nhập bằng `.clear()`",
        "Tự động tạo bảng điều hướng Named Routes"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`TextEditingController` quản lý nội dung văn bản (đọc, gán, xóa, lắng nghe thay đổi) và cần được gọi `dispose()` khi hủy widget.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl2_m14",
      "cat": "c9",
      "question": "Những yếu tố nào nên cân nhắc khi thêm **animation** vào một màn hình Flutter?",
      "options": [
        "Mục đích sử dụng rõ ràng (chuyển trạng thái mượt, dẫn hướng mắt người dùng, phản hồi cử chỉ)",
        "Thời lượng hợp lý (thường vài trăm mili-giây) để không làm chậm thao tác",
        "Chạy thật nhiều animation vô hạn đồng thời dù không liên quan đến nội dung",
        "Giải phóng `AnimationController` trong `dispose()` nếu dùng Explicit Animation"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explain": "Animation tốt cần có mục đích, thời lượng gọn nhẹ và quản lý tài nguyên cẩn thận.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_1",
      "cat": "c10",
      "question": "Trong Flutter, khái niệm **State (trạng thái)** và mối quan hệ của nó với giao diện được hiểu như thế nào?",
      "options": [
        "State là dữ liệu có thể thay đổi theo thời gian và quyết định giao diện hiển thị (`UI = f(State)`); khi state đổi, giao diện được dựng lại tương ứng",
        "State là các tệp hình ảnh cố định trong thư mục `assets/`",
        "State chỉ tồn tại trong `StatelessWidget` và không bao giờ thay đổi",
        "Giao diện và State hoàn toàn độc lập, thay đổi State không ảnh hưởng đến giao diện"
      ],
      "answer": 0,
      "explain": "Trong Flutter (lập trình giao diện khai báo), giao diện là hàm của trạng thái (`UI = f(State)`): đổi state → rebuild UI.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_2",
      "cat": "c10",
      "question": "Trong vòng đời cơ bản của `State` (`StatefulWidget`), phương thức nào chỉ chạy **một lần duy nhất khi `State` vừa được khởi tạo** (thích hợp để khởi tạo controller hoặc dữ liệu ban đầu)?",
      "options": [
        "`build()`",
        "`setState()`",
        "`initState()`",
        "`dispose()`"
      ],
      "answer": 2,
      "explain": "`initState()` chạy một lần khi `State` được gắn vào cây widget; `build()` chạy lại nhiều lần mỗi khi cần vẽ lại; `dispose()` chạy một lần khi hủy `State`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_3",
      "cat": "c10",
      "question": "Phương thức **`dispose()`** trong vòng đời của `State` được gọi vào thời điểm nào và dùng để làm gì?",
      "options": [
        "Được gọi ngay trước khi `State` bị hủy vĩnh viễn khỏi cây, dùng để dọn dẹp tài nguyên (controller, stream subscription, focus node...)",
        "Dùng để tải dữ liệu từ Internet",
        "Được gọi mỗi khi người dùng bấm nút tăng bộ đếm",
        "Được gọi trước `initState()` để tạo biến mới"
      ],
      "answer": 0,
      "explain": "`dispose()` là nơi giải phóng tài nguyên tránh rò rỉ bộ nhớ (memory leak) khi widget không còn trên màn hình.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_4",
      "cat": "c10",
      "question": "Gọi **`setState(() { ... })`** bên trong `StatefulWidget` có tác dụng gì?",
      "options": [
        "Hủy bỏ widget hiện tại khỏi màn hình",
        "Khởi động lại toàn bộ ứng dụng từ hàm `main()`",
        "Tự động lưu trạng thái lên cơ sở dữ liệu đám mây",
        "Cập nhật biến trạng thái và thông báo cho Flutter lên lịch gọi lại `build()` để cập nhật giao diện"
      ],
      "answer": 3,
      "explain": "`setState()` đánh dấu widget là cần cập nhật để Flutter chạy lại phương thức `build()` với dữ liệu trạng thái mới.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_5",
      "cat": "c10",
      "question": "Trường hợp nào sau đây là ví dụ điển hình của **trạng thái cục bộ (local/ephemeral state)** nên quản lý đơn giản bằng `setState()`?",
      "options": [
        "Chủ đề Sáng/Tối (Theme) áp dụng cho mọi màn hình",
        "Giỏ hàng mua sắm cần đồng bộ giữa màn hình danh sách, chi tiết và thanh toán",
        "Trạng thái hiện/ẩn mật khẩu của một ô nhập hoặc tab đang chọn trong một màn hình",
        "Trạng thái đăng nhập và thông tin người dùng dùng chung toàn ứng dụng"
      ],
      "answer": 2,
      "explain": "Trạng thái chỉ ảnh hưởng nội bộ một widget duy nhất là trạng thái cục bộ; các trạng thái nhiều màn hình cùng dùng là trạng thái chia sẻ (shared/app state).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_6",
      "cat": "c10",
      "question": "Nếu thay đổi giá trị biến trạng thái (vd `counter++`) trong `StatefulWidget` mà **quên gọi `setState()`**, điều gì sẽ xảy ra trên giao diện?",
      "options": [
        "Widget tự động chuyển thành `StatelessWidget`",
        "Flutter tự động chạy lại `initState()` ngay lập tức",
        "Giá trị biến trong bộ nhớ đổi nhưng giao diện không được tự động dựng lại để hiển thị giá trị mới",
        "Ứng dụng bị lỗi biên dịch"
      ],
      "answer": 2,
      "explain": "Flutter chỉ lên lịch rebuild widget khi `setState()` được gọi (hoặc khi listener từ cơ chế state management thông báo).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_7",
      "cat": "c10",
      "question": "Cách đơn giản nhất để một widget cha chia sẻ dữ liệu và nhận sự kiện thay đổi từ một widget con trực tiếp là gì?",
      "options": [
        "Tạo một `Navigator` mới mỗi lần đổi số",
        "Gọi `dispose()` từ widget con",
        "Truyền dữ liệu xuống qua **constructor** của widget con và truyền hàm **callback** để con báo ngược lên cha",
        "Dùng biến `const` ở widget con để sửa trực tiếp widget cha"
      ],
      "answer": 2,
      "explain": "Truyền dữ liệu xuống qua constructor và báo sự kiện lên qua callback là cơ chế chuẩn cho quan hệ cha – con gần nhau.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_8",
      "cat": "c10",
      "question": "Vấn đề **Prop Drilling** trong cây widget Flutter là gì?",
      "options": [
        "Lỗi khi `Row` bị tràn chiều ngang",
        "Việc tách một file Dart lớn thành nhiều file nhỏ",
        "Lỗi khi `Future` vượt quá thời gian timeout",
        "Phải truyền lặp đi lặp lại dữ liệu/callback qua nhiều tầng widget trung gian dù các widget trung gian đó không hề sử dụng dữ liệu"
      ],
      "answer": 3,
      "explain": "Prop drilling khiến mã rườm rà, khó bảo trì khi cây widget sâu — đó là lý do cần các cơ chế chia sẻ như `InheritedWidget` hoặc `Provider`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_9",
      "cat": "c10",
      "question": "Theo nguyên tắc xác định **nơi sở hữu trạng thái (Lifting State Up)**, nếu hai widget anh em cùng cần đọc và cập nhật một dữ liệu chung, trạng thái đó nên đặt ở đâu?",
      "options": [
        "Đặt ngẫu nhiên trong một widget cháu ở nhánh khác",
        "Tạo hai bản sao dữ liệu rời rạc ở mỗi widget con",
        "Chỉ lưu trong `TextEditingController`",
        "Ở widget cha chung gần nhất của cả hai widget (hoặc ở lớp quản lý trạng thái dùng chung phía trên chúng)"
      ],
      "answer": 3,
      "explain": "Đưa trạng thái lên widget cha chung gần nhất (hoặc Provider ở phía trên) giúp đảm bảo một nguồn dữ liệu duy nhất (single source of truth).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_10",
      "cat": "c10",
      "question": "Vai trò nền tảng của **`InheritedWidget`** trong Flutter là gì?",
      "options": [
        "Dùng để tạo hiệu ứng hoạt ảnh ẩn hiện",
        "Cho phép truyền và chia sẻ dữ liệu từ widget phía trên xuống các widget con cháu ở sâu bên dưới trong cây mà không cần truyền thủ công qua từng constructor",
        "Dùng để kiểm tra dữ liệu nhập của `Form`",
        "Dùng để chạy tác vụ nặng trên luồng nền"
      ],
      "answer": 1,
      "explain": "`InheritedWidget` là cơ chế tích hợp sẵn của Flutter (nền tảng của `Theme.of`, `MediaQuery.of`, `Provider`) giúp chia sẻ dữ liệu theo cây widget tránh prop drilling.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_11",
      "cat": "c10",
      "question": "Khi nào nên sử dụng **`ValueNotifier<T>`** thay vì viết một lớp `ChangeNotifier` đầy đủ?",
      "options": [
        "Khi cần định tuyến đa màn hình với Router API",
        "Khi cần gọi API mạng song song",
        "Khi chỉ cần chia sẻ và lắng nghe sự thay đổi của **một giá trị đơn lẻ** (như một biến `int`, `bool` hoặc `ThemeMode`)",
        "Khi cần quản lý 20 trường dữ liệu phức tạp kèm nhiều phương thức nghiệp vụ"
      ],
      "answer": 2,
      "explain": "`ValueNotifier<T>` gọn nhẹ cho một giá trị đơn duy nhất (tự thông báo mỗi khi `.value` thay đổi), còn `ChangeNotifier` phù hợp cho trạng thái gồm nhiều thuộc tính/nghiệp vụ.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_12",
      "cat": "c10",
      "question": "Trong lớp kế thừa **`ChangeNotifier`**, phương thức nào phải được gọi sau khi cập nhật dữ liệu trạng thái để báo cho các widget đang lắng nghe cập nhật lại giao diện?",
      "options": [
        "`setState()`",
        "`rebuildAll()`",
        "`initState()`",
        "`notifyListeners()`"
      ],
      "answer": 3,
      "explain": "`ChangeNotifier` sử dụng `notifyListeners()` để thông báo tới tất cả listener (như `Consumer`, `context.watch`, `ListenableBuilder`) rằng trạng thái đã thay đổi.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_13",
      "cat": "c10",
      "question": "Vai trò của **`ChangeNotifierProvider`** trong gói `provider` là gì?",
      "options": [
        "Thay thế hoàn toàn `MaterialApp` và `Scaffold`",
        "Khởi tạo/cung cấp thể hiện của `ChangeNotifier` xuống toàn bộ cây widget con bên dưới và tự động dọn dẹp (`dispose`) khi không còn dùng",
        "Chỉ dùng để tạo danh sách cuộn",
        "Dùng để gửi yêu cầu HTTP GET"
      ],
      "answer": 1,
      "explain": "`ChangeNotifierProvider` đặt ở phía trên các widget cần dùng state, cung cấp đối tượng `ChangeNotifier` và quản lý vòng đời của nó.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_14",
      "cat": "c10",
      "question": "Sự khác biệt quan trọng nhất giữa **`context.watch<T>()`** và **`context.read<T>()`** trong Provider là gì?",
      "options": [
        "`context.watch<T>()` lắng nghe và khiến widget **rebuild khi state thay đổi**; `context.read<T>()` chỉ lấy đối tượng để gọi phương thức và **không lắng nghe rebuild**",
        "Hai phương thức hoàn toàn giống nhau",
        "`context.read<T>()` tự động rebuild widget, còn `context.watch<T>()` thì không",
        "`context.watch<T>()` chỉ dùng trong `onPressed`, còn `context.read<T>()` chỉ dùng trong `build()`"
      ],
      "answer": 0,
      "explain": "Quy tắc cốt lõi: `context.watch<T>()` dùng trong `build()` để hiển thị và tự cập nhật UI; `context.read<T>()` dùng trong callback (như `onPressed`) để gọi hành động.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_15",
      "cat": "c10",
      "question": "Trong callback `onPressed` của một nút bấm tăng giỏ hàng, cách gọi đúng theo Provider là gì?",
      "options": [
        "`onPressed: () => context.watch<CartModel>().addItem(item)`",
        "`onPressed: () => setState(() => context.watch<CartModel>())`",
        "`onPressed: () => CartModel().notifyListeners()`",
        "`onPressed: () => context.read<CartModel>().addItem(item)`"
      ],
      "answer": 3,
      "explain": "Trong callback sự kiện (`onPressed`, `onTap`) luôn dùng `context.read<T>()` để gọi hành động; dùng `context.watch<T>()` trong callback sẽ gây lỗi runtime.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": true
    },
    {
      "id": "fl3_16",
      "cat": "c10",
      "question": "Ưu điểm chính của việc dùng widget **`Consumer<T>`** khi xây dựng một màn hình lớn là gì?",
      "options": [
        "Cho phép bỏ qua việc gọi `notifyListeners()`",
        "Giới hạn phạm vi rebuild chỉ trong phần giao diện nhỏ cần hiển thị dữ liệu thay đổi (và giữ nguyên phần tĩnh qua tham số `child`)",
        "Tự động tạo cơ sở dữ liệu cục bộ",
        "Thay thế `ChangeNotifierProvider` ở gốc ứng dụng"
      ],
      "answer": 1,
      "explain": "`Consumer<T>` giúp khoanh vùng rebuild nhỏ gọn thay vì dựng lại toàn bộ màn hình lớn mỗi khi state đổi.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_17",
      "cat": "c10",
      "question": "Lợi ích cốt lõi của việc quản lý trạng thái bằng **Provider + ChangeNotifier** so với nhồi nhét toàn bộ logic vào `setState()` trong widget là gì?",
      "options": [
        "Tách biệt rõ giao diện (Widget), trạng thái và logic nghiệp vụ; dễ chia sẻ state giữa nhiều màn hình và dễ kiểm thử",
        "Tự động biến ứng dụng thành ứng dụng web tĩnh",
        "Loại bỏ hoàn toàn nhu cầu dùng `Navigator`",
        "Không cần viết bất kỳ phương thức `build()` nào nữa"
      ],
      "answer": 0,
      "explain": "Provider + ChangeNotifier giúp mã sạch sẽ, phân tách rõ trách nhiệm UI vs State/Logic và tránh prop drilling.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_18",
      "cat": "c10",
      "question": "Nếu một widget gọi `context.watch<CounterModel>()` bên trong `build()`, nhưng quên không đặt `ChangeNotifierProvider<CounterModel>` ở bất kỳ widget cha nào phía trên, điều gì sẽ xảy ra?",
      "options": [
        "Flutter/Provider sẽ báo lỗi `ProviderNotFoundException` vì không tìm thấy provider tương ứng trên cây widget",
        "Provider tự động tạo mới một `CounterModel` ngầm ở ngoài màn hình",
        "Ứng dụng bỏ qua lỗi và in số `0`",
        "Widget tự động chuyển sang dùng `ValueNotifier`"
      ],
      "answer": 0,
      "explain": "Provider tìm kiếm theo cây widget từ dưới lên trên; bắt buộc phải bọc `ChangeNotifierProvider` ở một widget tổ tiên phía trên nơi đọc/watch.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_19",
      "cat": "c10",
      "question": "Trong `ChangeNotifier`, tại sao các phương thức cập nhật dữ liệu (vd `increment()`, `addToCart()`) nên đặt **bên trong lớp `ChangeNotifier`** thay vì để widget tự sửa trực tiếp danh sách rồi gọi `notifyListeners()`?",
      "options": [
        "Để tăng số lần gọi `setState()` trong widget",
        "Để đóng gói logic nghiệp vụ tập trung một chỗ, đảm bảo dữ liệu luôn nhất quán và gọi `notifyListeners()` đúng lúc",
        "Vì `ChangeNotifier` không thể chứa biến private",
        "Vì Dart cấm widget gọi phương thức của lớp khác"
      ],
      "answer": 1,
      "explain": "Đặt logic nghiệp vụ trong lớp `ChangeNotifier` giúp tách rời hoàn toàn logic khỏi giao diện và dễ viết unit test.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_20",
      "cat": "c10",
      "question": "Trong Flutter, khi quyết định chọn giữa `setState()`, `ValueNotifier` và `Provider + ChangeNotifier`, nguyên tắc chung nào là hợp lý nhất?",
      "options": [
        "Chỉ dùng `InheritedWidget` viết tay cho mọi bài toán nhỏ",
        "State cục bộ đơn giản trong 1 widget dùng `setState()`; một giá trị đơn chia sẻ nhẹ dùng `ValueNotifier`; state phức tạp chia sẻ nhiều màn hình dùng `Provider + ChangeNotifier`",
        "Tuyệt đối không bao giờ dùng `setState()` trong Flutter",
        "Mọi biến dù chỉ dùng để bật/tắt 1 biểu tượng cũng bắt buộc tạo Provider toàn cục"
      ],
      "answer": 1,
      "explain": "Chọn công cụ phù hợp quy mô trạng thái giúp mã đơn giản, dễ hiểu và tránh phức tạp hóa không cần thiết.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_m1",
      "cat": "c10",
      "question": "Những phát biểu nào sau đây ĐÚNG về **State và vòng đời `StatefulWidget`** trong Flutter?",
      "options": [
        "`setState()` thông báo Flutter chạy lại `build()` để phản ánh trạng thái mới",
        "`dispose()` chạy một lần trước khi `State` bị hủy để dọn dẹp tài nguyên",
        "Giao diện phản ánh trạng thái hiện tại theo nguyên tắc `UI = f(State)`",
        "`initState()` chạy một lần khi khởi tạo `State`, thích hợp cho thiết lập ban đầu"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explain": "Cả 4 phát biểu mô tả chính xác nền tảng State và vòng đời cơ bản của `StatefulWidget`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_m2",
      "cat": "c10",
      "question": "Những ví dụ nào sau đây thường được xếp vào **trạng thái cần chia sẻ (shared/app state)** thay vì trạng thái cục bộ?",
      "options": [
        "Thông tin phiên đăng nhập của người dùng hiện tại",
        "Trạng thái đóng/mở tạm thời của một ô nhập mật khẩu duy nhất",
        "Danh sách sản phẩm trong giỏ hàng hiển thị ở nhiều màn hình",
        "Cài đặt ngôn ngữ hoặc giao diện Sáng/Tối toàn ứng dụng"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explain": "Trạng thái ẩn/hiện mật khẩu chỉ dùng nội bộ 1 widget nên là trạng thái cục bộ; ba trạng thái còn lại cần chia sẻ xuyên suốt nhiều màn hình.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_m3",
      "cat": "c10",
      "question": "Những nhược điểm nào phát sinh từ vấn đề **Prop Drilling** khi chỉ truyền dữ liệu qua constructor trên cây widget sâu?",
      "options": [
        "Các widget trung gian phải nhận và chuyển tiếp nhiều tham số dù không hề dùng đến chúng",
        "Mã nguồn trở nên rườm rà, khó đọc và khó tái sử dụng widget",
        "Làm cho `StatelessWidget` không thể hiển thị văn bản `Text`",
        "Khi thêm hoặc đổi kiểu một tham số, phải sửa hàng loạt widget trung gian trên đường đi"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explain": "Prop drilling gây phụ thuộc chặt chẽ giữa nhiều tầng widget và khó bảo trì khi dự án lớn lên.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_m4",
      "cat": "c10",
      "question": "Những cơ chế nào sau đây được dùng để **chia sẻ trạng thái giữa các widget** mà không cần prop drilling thủ công?",
      "options": [
        "`InheritedWidget` (cơ chế nền tảng của Flutter)",
        "`ValueNotifier` kết hợp `ValueListenableBuilder`",
        "`SizedBox` và `Padding`",
        "`ChangeNotifier` kết hợp `ListenableBuilder` hoặc gói `Provider`"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explain": "`InheritedWidget`, `ValueNotifier` và `ChangeNotifier` (cùng `Provider`) là các cơ chế chia sẻ trạng thái chuẩn trong Flutter.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_m5",
      "cat": "c10",
      "question": "Những phát biểu nào sau đây ĐÚNG về **`ChangeNotifier` và `notifyListeners()`**?",
      "options": [
        "`ChangeNotifier` tự động gửi thông báo sau mỗi dòng gán biến mà không cần gọi `notifyListeners()`",
        "Lớp trạng thái kế thừa hoặc dùng mixin `ChangeNotifier`",
        "Gọi `notifyListeners()` sau khi thay đổi dữ liệu để thông báo cho các widget đang lắng nghe",
        "Giúp tách trạng thái và logic nghiệp vụ ra khỏi mã dựng giao diện của Widget"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explain": "Khác với `ValueNotifier` (tự gọi khi `.value` đổi), `ChangeNotifier` yêu cầu gọi `notifyListeners()` khi muốn phát tín hiệu cập nhật.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_m6",
      "cat": "c10",
      "question": "Những cách sử dụng **`context.watch()`**, **`context.read()`** và **`Consumer`** nào sau đây là ĐÚNG chuẩn?",
      "options": [
        "Dùng `Consumer<T>` để chỉ rebuild một nhánh giao diện nhỏ cần cập nhật",
        "Dùng `context.watch<T>()` trong phương thức `build()` để lấy dữ liệu và tự động rebuild khi dữ liệu thay đổi",
        "Dùng `context.read<T>()` trong `onPressed` hoặc `onTap` để gọi hàm cập nhật trạng thái",
        "Dùng `context.watch<T>()` bên trong `onPressed` của nút bấm"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Không dùng `context.watch<T>()` trong `onPressed` (gây lỗi); trong callback chỉ dùng `context.read<T>()`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_m7",
      "cat": "c10",
      "question": "Những nguyên tắc nào giúp **xác định đúng nơi sở hữu trạng thái** trong ứng dụng Flutter?",
      "options": [
        "Nhân bản cùng một dữ liệu vào 4 biến riêng biệt ở 4 màn hình rồi tự đồng bộ tay",
        "Nếu state cần truy cập ở nhiều màn hình khác nhau, đặt vào lớp quản lý trạng thái (`ChangeNotifier` / `Provider`) ở tầng trên",
        "Nếu chỉ 1 widget cần dữ liệu đó, giữ state cục bộ ngay trong widget đó",
        "Nếu nhiều widget cần cùng một dữ liệu, nâng state lên widget cha chung gần nhất (Lifting State Up)"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explain": "Tránh nhân bản state ở nhiều nơi gây lệch dữ liệu; luôn đặt state ở vị trí chung hợp lý nhất.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_m8",
      "cat": "c10",
      "question": "Trong gói `provider`, **`ChangeNotifierProvider`** đảm nhận những nhiệm vụ nào?",
      "options": [
        "Cung cấp đối tượng `ChangeNotifier` cho các widget con trong cây",
        "Tự động chuyển đổi mọi `Future` thành `Isolate`",
        "Lắng nghe thay đổi từ `ChangeNotifier` để thông báo cho các widget sử dụng `watch`/`Consumer`",
        "Tự động gọi `dispose()` trên `ChangeNotifier` khi `ChangeNotifierProvider` bị gỡ khỏi cây"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explain": "`ChangeNotifierProvider` tạo, chia sẻ, lắng nghe và tự động `dispose()` đối tượng `ChangeNotifier`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_m9",
      "cat": "c10",
      "question": "Những lợi ích nào đạt được khi **tách giao diện, trạng thái và logic nghiệp vụ** bằng Provider + ChangeNotifier?",
      "options": [
        "Widget chỉ tập trung hiển thị UI và chuyển tiếp sự kiện người dùng",
        "Nhiều màn hình có thể dùng chung và phản ứng đồng bộ với cùng một nguồn trạng thái",
        "Logic nghiệp vụ có thể kiểm thử độc lập (unit test) mà không cần dựng toàn bộ giao diện",
        "Không cần khai báo bất kỳ `Widget` nào trong ứng dụng"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Tách biệt UI và State/Logic giúp mã rõ ràng, dễ test và dễ mở rộng.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl3_m10",
      "cat": "c10",
      "question": "Khi so sánh **`ValueNotifier`** và **`ChangeNotifier`**, những điểm nào sau đây là CHÍNH XÁC?",
      "options": [
        "`ValueNotifier<T>` là lớp con tiện lợi của `ChangeNotifier` dành cho một giá trị đơn lẻ `.value`",
        "`ValueNotifier` tự động gọi `notifyListeners()` khi gán giá trị mới khác giá trị cũ vào `.value`",
        "`ChangeNotifier` linh hoạt hơn khi trạng thái gồm nhiều thuộc tính và nhiều hành động nghiệp vụ",
        "Cả hai đều có thể lắng nghe từ giao diện mà không cần truyền prop qua nhiều tầng nếu kết hợp cơ chế chia sẻ"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explain": "Cả 4 nhận định đều chính xác về `ValueNotifier` và `ChangeNotifier` trong Flutter.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_1",
      "cat": "c11",
      "question": "Trong Flutter, khi cần thực hiện một tác vụ chờ một lần (như tải thông tin hồ sơ từ API) mà không làm đơ giao diện, ta dùng cơ chế nào?",
      "options": [
        "Vòng lặp `while (true)` chờ trên Main Thread",
        "Chỉ dùng `SizedBox`",
        "`GlobalKey<FormState>`",
        "`Future` kết hợp cú pháp `async` / `await`"
      ],
      "answer": 3,
      "explain": "`Future` + `async`/`await` xử lý gọn gàng các tác vụ chờ đơn lẻ mà không chặn luồng giao diện chính.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_2",
      "cat": "c11",
      "question": "Trong Flutter, widget nào dùng để tự động lắng nghe một **`Stream`** dữ liệu liên tục và cập nhật giao diện mỗi khi có sự kiện mới?",
      "options": [
        "`AnimatedContainer`",
        "`GestureDetector`",
        "`SingleChildScrollView`",
        "`StreamBuilder`"
      ],
      "answer": 3,
      "explain": "`StreamBuilder` đăng ký lắng nghe `Stream` và tự gọi lại hàm `builder(context, snapshot)` mỗi khi có dữ liệu, lỗi hoặc thay đổi trạng thái kết nối.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_3",
      "cat": "c11",
      "question": "Khi kết hợp **`StreamController`** với **`StreamBuilder`** trong Flutter, vai trò của `StreamController` là gì?",
      "options": [
        "Quản lý và phát dữ liệu mới vào luồng (qua `.add()` / `.addError()`), cung cấp `.stream` cho `StreamBuilder` lắng nghe",
        "Vẽ trực tiếp các nút bấm lên màn hình",
        "Thay thế hoàn toàn `Navigator`",
        "Tạo các breakpoint responsive"
      ],
      "answer": 0,
      "explain": "`StreamController` là đầu phát sự kiện (`add`, `addError`, `close`) và cung cấp thuộc tính `.stream` để `StreamBuilder` lắng nghe và cập nhật UI.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_4",
      "cat": "c11",
      "question": "Trong hàm `builder: (context, snapshot)` của `StreamBuilder`, đối tượng **`snapshot` (`AsyncSnapshot`)** cho biết những thông tin gì để dựng giao diện?",
      "options": [
        "Danh sách tất cả các route trong `Navigator`",
        "Chỉ cho biết chiều rộng màn hình",
        "Trạng thái kết nối (`connectionState`), đã có dữ liệu hay chưa (`hasData`, `data`) và có lỗi hay không (`hasError`, `error`)",
        "Chỉ cho biết tên hệ điều hành Android hay iOS"
      ],
      "answer": 2,
      "explain": "Dựa vào `snapshot` (`connectionState`, `hasError`, `hasData`, `data`), giao diện hiển thị linh hoạt trạng thái đang chờ, lỗi hoặc dữ liệu mới nhất.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_5",
      "cat": "c11",
      "question": "Tại sao bắt buộc phải **hủy lắng nghe (`subscription.cancel()`) và đóng `StreamController` (`controller.close()`)** trong phương thức `dispose()`?",
      "options": [
        "Để tránh rò rỉ bộ nhớ (memory leak) và ngăn các sự kiện tiếp tục gọi vào widget đã bị hủy khỏi màn hình",
        "Vì Flutter không cho phép khai báo `StreamController` nếu thiếu `async*`",
        "Để tăng số lượng dữ liệu phát ra sau khi thoát màn hình",
        "Để xóa dữ liệu trên máy chủ backend"
      ],
      "answer": 0,
      "explain": "Nếu không `cancel()`/`close()` trong `dispose()`, stream/subscription vẫn tồn tại trong bộ nhớ gây memory leak và có thể gây lỗi khi cập nhật UI đã unmount.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_6",
      "cat": "c11",
      "question": "Khi gọi `setState()` sau khi một tác vụ `await` hoàn tất trong `StatefulWidget`, tại sao nên kiểm tra **`if (mounted)`** trước khi gọi `setState()`?",
      "options": [
        "Để đổi từ `StatelessWidget` sang `StatefulWidget`",
        "Để đảm bảo widget vẫn còn tồn tại trên màn hình (người dùng chưa thoát màn hình trong lúc chờ `await`), tránh lỗi gọi `setState()` sau `dispose()`",
        "Để buộc `Future` chạy lại lần thứ hai",
        "Để hủy `StreamController`"
      ],
      "answer": 1,
      "explain": "Nếu người dùng đã rời màn hình trước khi `await` xong, `mounted` sẽ là `false`; kiểm tra `if (mounted)` giúp tránh lỗi runtime.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_7",
      "cat": "c11",
      "question": "Hiện tượng **UI Jank / Freeze** (giật khung hình hoặc đơ giao diện) trong Flutter xảy ra khi nào?",
      "options": [
        "Khi dùng `SizedBox(height: 8)` giữa hai nút bấm",
        "Khi thực hiện các tác vụ tính toán hoặc xử lý dữ liệu nặng (vd parse JSON rất lớn, xử lý ảnh) trực tiếp trên Main Thread (luồng giao diện chính)",
        "Khi gọi `Navigator.pop(context)`",
        "Khi sử dụng `StatelessWidget` cho các nhãn văn bản ngắn"
      ],
      "answer": 1,
      "explain": "Main Thread vừa lo vẽ giao diện vừa xử lý sự kiện; nếu bị chiếm dụng bởi tác vụ CPU nặng, khung hình sẽ bị nghẽn gây giật hoặc đơ UI.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_8",
      "cat": "c11",
      "question": "Giải pháp xử lý đa luồng đơn giản tích hợp sẵn trong Flutter để đẩy một tác vụ tính toán nặng chạy ngầm mà không làm đơ giao diện là gì?",
      "options": [
        "Sử dụng hàm **`compute()`** (chạy tác vụ trên một Isolate nền và trả về `Future`)",
        "Tăng `duration` của `AnimatedContainer`",
        "Gọi tác vụ nặng bên trong phương thức `build()`",
        "Đặt tác vụ nặng vào trong `setState()`"
      ],
      "answer": 0,
      "explain": "Hàm `compute(callback, message)` tự động tạo Isolate nền để xử lý tác vụ nặng song song với Main Thread, giữ UI luôn mượt mà.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_9",
      "cat": "c11",
      "question": "Tại sao chỉ dùng `async`/`await` với `Future` **vẫn không đủ** để chống đơ giao diện nếu bên trong là một vòng lặp tính toán CPU rất nặng?",
      "options": [
        "Vì `async`/`await` tự động tạo 100 luồng gây hết RAM",
        "Vì `Future` không thể trả về số hoặc danh sách",
        "Vì `async`/`await` chỉ chạy trên Android",
        "Vì `Future` và `async`/`await` vẫn chạy trên cùng Main Thread (cùng một Isolate); chỉ khi đẩy sang **Isolate** khác (như qua `compute()`) mới giải phóng Main Thread"
      ],
      "answer": 3,
      "explain": "`async`/`await` tốt cho tác vụ chờ I/O (mạng, file), còn tác vụ tốn nhiều CPU cần đẩy sang Isolate nền qua `compute()`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_10",
      "cat": "c11",
      "question": "Hàm xử lý nặng truyền vào tham số đầu tiên của **`compute(heavyTask, input)`** trong Flutter cần thỏa mãn yêu cầu nào?",
      "options": [
        "Bắt buộc phải là phương thức `build()` của `StatelessWidget`",
        "Bắt buộc phải gọi `setState()` trực tiếp bên trong",
        "Phải là một hàm cấp cao nhất (top-level function) hoặc phương thức tĩnh (`static`), không phụ thuộc trực tiếp vào trạng thái `this` của widget",
        "Chỉ được trả về kiểu `void`"
      ],
      "answer": 2,
      "explain": "Do các Isolate không dùng chung bộ nhớ, hàm truyền vào `compute()` cần là top-level function hoặc `static` method để tách biệt hoàn toàn với đối tượng widget.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_11",
      "cat": "c11",
      "question": "Tác vụ nào sau đây là trường hợp phù hợp nhất để dùng hàm **`compute()`**?",
      "options": [
        "Cộng hai số `a + b` khi người dùng bấm nút",
        "Đổi màu nền của một nút bấm từ trắng sang xanh",
        "Phân tích (parse) một chuỗi JSON rất lớn chứa hàng chục nghìn bản ghi hoặc xử lý nén/lọc ảnh nặng",
        "Kiểm tra một chuỗi email có chứa ký tự `@` hay không"
      ],
      "answer": 2,
      "explain": "`compute()` dành cho tác vụ tốn nhiều CPU có nguy cơ gây nghẽn khung hình; không cần dùng cho các phép tính siêu nhẹ vì tạo Isolate cũng có chi phí khởi tạo nhỏ.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_12",
      "cat": "c11",
      "question": "Kiểu giá trị trả về khi gọi `compute(parseLargeJson, rawString)` là gì?",
      "options": [
        "Một `Widget` để gắn trực tiếp vào `Scaffold.body`",
        "Một `GlobalKey`",
        "Luôn trả về `null`",
        "Một `Future<R>` chứa kết quả tính toán từ Isolate nền, có thể chờ bằng `await`"
      ],
      "answer": 3,
      "explain": "`compute<M, R>(callback, message)` trả về `Future<R>`, giúp mã gọi dùng `await compute(...)` gọn gàng như bất kỳ tác vụ bất đồng bộ nào.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_13",
      "cat": "c11",
      "question": "Trong kiến trúc **MVVM** của Flutter, vai trò chính của tầng **Model** là gì?",
      "options": [
        "Bắt sự kiện chạm nút của người dùng",
        "Biểu diễn cấu trúc dữ liệu nghiệp vụ và logic chuyển đổi dữ liệu (như parse JSON với `fromJson` / `toJson`)",
        "Vẽ các widget `Scaffold`, `AppBar`, `ListView` lên màn hình",
        "Điều hướng chuyển giữa các trang"
      ],
      "answer": 1,
      "explain": "Model là lớp dữ liệu thuần Dart (ví dụ `Product`, `User`) cùng các phương thức ánh xạ dữ liệu như `fromJson` / `toJson`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_14",
      "cat": "c11",
      "question": "Trong mô hình **MVVM**, tầng **View** (các widget giao diện) nên đảm nhiệm trách nhiệm nào?",
      "options": [
        "Hiển thị dữ liệu theo trạng thái từ ViewModel và chuyển tiếp tương tác người dùng cho ViewModel xử lý",
        "Gọi trực tiếp REST API bằng `http.get()` và tự parse JSON ngay trong hàm `build()`",
        "Tự tạo lớp `Model` mới thay cho ViewModel",
        "Lưu trữ toàn bộ quy tắc nghiệp vụ phức tạp và truy vấn cơ sở dữ liệu"
      ],
      "answer": 0,
      "explain": "View chỉ lo hiển thị UI và gửi hành động người dùng sang ViewModel — giữ tầng giao diện mỏng, gọn và dễ bảo trì.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_15",
      "cat": "c11",
      "question": "Trong mô hình **MVVM**, tầng **ViewModel** đảm nhận vai trò gì?",
      "options": [
        "Thay thế hoàn toàn lớp `Model`",
        "Chỉ chứa các widget `Row`, `Column`, `Container`",
        "Chỉ định nghĩa bảng màu và font chữ của `ThemeData`",
        "Chứa logic nghiệp vụ, quản lý trạng thái màn hình (loading, dữ liệu, lỗi), gọi tầng Service lấy dữ liệu và thông báo cập nhật cho View"
      ],
      "answer": 3,
      "explain": "ViewModel đóng vai trò cầu nối giữa Model/Service và View: xử lý nghiệp vụ, giữ state màn hình và phát thông báo cập nhật (thường qua `ChangeNotifier`).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_16",
      "cat": "c11",
      "question": "Trình tự nào mô tả đúng **Luồng dữ liệu một chiều (Unidirectional Data Flow)** trong kiến trúc MVVM?",
      "options": [
        "Người dùng tương tác (View) → ViewModel xử lý logic & cập nhật state → View tự động cập nhật giao diện theo state mới",
        "Model bắt sự kiện bấm nút → View gọi API → ViewModel bị bỏ qua",
        "View tự sửa dữ liệu trên máy chủ → Model vẽ lại màn hình → ViewModel chỉ đứng xem",
        "Dữ liệu chạy ngẫu nhiên hai chiều không theo trình tự"
      ],
      "answer": 0,
      "explain": "Unidirectional Data Flow: User Action (View) → ViewModel xử lý & đổi State → View phản ánh State mới.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_17",
      "cat": "c11",
      "question": "Tại sao cần **tách biệt tầng Dịch vụ Mạng (Network Service)** dùng `http`/`dio` thành lớp độc lập không phụ thuộc vào widget?",
      "options": [
        "Để bỏ qua việc xử lý lỗi mạng",
        "Để bắt buộc mọi màn hình phải truyền `BuildContext` vào lớp gọi API",
        "Để đóng gói logic gọi REST API tập trung, dễ tái sử dụng cho nhiều ViewModel, dễ thay thế thư viện và dễ viết kiểm thử (mock/test)",
        "Vì thư viện `http`/`dio` không thể chạy nếu gọi từ bên ngoài widget"
      ],
      "answer": 2,
      "explain": "Network Service độc lập (không nhận `BuildContext` hay widget) giúp tách rõ tầng dữ liệu khỏi UI, dễ bảo trì và kiểm thử.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_18",
      "cat": "c11",
      "question": "Cơ chế phổ biến và nhẹ nhàng nhất trong Flutter để **liên kết View với ViewModel** (kế thừa `ChangeNotifier`) mà không cần phụ thuộc phức tạp là gì?",
      "options": [
        "Dùng `SingleChildScrollView`",
        "Dùng **`ListenableBuilder`** (tích hợp sẵn trong Flutter) hoặc **`Provider`** cơ bản (`ChangeNotifierProvider` / `Consumer` / `context.watch`)",
        "Dùng vòng lặp `Timer` gọi `setState()` mỗi 10 mili-giây",
        "Dùng `GlobalKey<FormState>`"
      ],
      "answer": 1,
      "explain": "ViewModel kế thừa `ChangeNotifier` có thể liên kết rất gọn với View bằng `ListenableBuilder` có sẵn của Flutter hoặc `Provider` cơ bản.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_19",
      "cat": "c11",
      "question": "Trong ViewModel thực hiện tải danh sách từ Network Service, 3 trạng thái giao diện cơ bản nào nên được quản lý rõ ràng để View hiển thị?",
      "options": [
        "Trạng thái `Padding`, `Margin` và `Border`",
        "Chỉ cần trạng thái Đang tải",
        "Đang tải (Loading), Thành công có dữ liệu (Success) và Có lỗi (Error)",
        "Chỉ cần trạng thái Thành công, bỏ qua lỗi mạng"
      ],
      "answer": 2,
      "explain": "Quản lý rõ Loading / Success / Error trong ViewModel giúp View luôn phản hồi rõ ràng (vòng chờ, dữ liệu, hoặc thông báo lỗi kèm nút thử lại).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_20",
      "cat": "c11",
      "question": "Khi ViewModel kế thừa `ChangeNotifier` cập nhật xong biến `isLoading = false` và `items = data`, ViewModel cần gọi lệnh nào để `ListenableBuilder` / `Provider` cập nhật View?",
      "options": [
        "`Navigator.pop();`",
        "`notifyListeners();`",
        "`compute();`",
        "`stream.close();`"
      ],
      "answer": 1,
      "explain": "Gọi `notifyListeners()` là tín hiệu chuẩn của `ChangeNotifier` giúp `ListenableBuilder` hoặc `Provider` dựng lại phần View liên quan.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_m1",
      "cat": "c11",
      "question": "Những phát biểu nào sau đây ĐÚNG về **lập trình bất đồng bộ với `Future` & `Stream` trong Flutter**?",
      "options": [
        "`Future` và `async`/`await` dùng để xử lý tác vụ chờ một lần như gọi API",
        "`StreamBuilder` lắng nghe `Stream` và tự động cập nhật giao diện theo `AsyncSnapshot`",
        "Không cần đóng `StreamController` hay hủy `StreamSubscription` khi màn hình bị đóng",
        "`StreamController` dùng để phát chuỗi sự kiện/dữ liệu liên tục vào `Stream`"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explain": "Luôn phải `cancel()` subscription và `close()` `StreamController` trong `dispose()` để tránh rò rỉ bộ nhớ.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_m2",
      "cat": "c11",
      "question": "Những hành động **dọn dẹp tài nguyên** nào nên thực hiện trong phương thức `dispose()` để tránh rò rỉ bộ nhớ (memory leak)?",
      "options": [
        "Gọi `setState()` liên tục trong `dispose()`",
        "Gọi `controller.close()` với các `StreamController` do widget sở hữu",
        "Gọi `subscription.cancel()` với các `StreamSubscription` đang lắng nghe thủ công",
        "Gọi `.dispose()` với các controller như `TextEditingController`, `AnimationController`, `FocusNode`"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explain": "Không bao giờ gọi `setState()` trong `dispose()`; ba thao tác còn lại đều là các bước dọn dẹp quan trọng chống memory leak.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_m3",
      "cat": "c11",
      "question": "Những phát biểu nào sau đây ĐÚNG về **UI Jank/Freeze và hàm `compute()` (Isolate)** trong Flutter?",
      "options": [
        "Chạy tính toán nặng trực tiếp trên Main Thread sẽ làm nghẽn khung hình gây giật (UI Jank) hoặc đơ (Freeze)",
        "Hàm `compute()` giúp đẩy tác vụ tính toán nặng chạy trên một Isolate nền độc lập mà không làm đơ giao diện",
        "Kết quả từ `compute()` được trả về dưới dạng `Future` để giao diện chờ bằng `await`",
        "Mọi tác vụ đơn giản như tăng `counter++` đều nên chạy bằng `compute()`"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`compute()` chỉ dùng cho tác vụ tính toán nặng (parse JSON lớn, xử lý ảnh/dữ liệu phức tạp), không cần cho thao tác cực nhẹ.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_m4",
      "cat": "c11",
      "question": "Trong kiến trúc **MVVM** của Flutter, những phân công trách nhiệm nào sau đây là CHÍNH XÁC?",
      "options": [
        "**Model:** định nghĩa cấu trúc dữ liệu nghiệp vụ và parse JSON (`fromJson`/`toJson`)",
        "**ViewModel:** chứa logic nghiệp vụ, quản lý trạng thái màn hình và điều phối gọi dữ liệu",
        "**Model:** trực tiếp dựng `Scaffold` và `AppBar` của màn hình",
        "**View:** hiển thị giao diện và chuyển tiếp thao tác người dùng cho ViewModel"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explain": "Model chỉ chứa dữ liệu và parse JSON, hoàn toàn không dính dáng đến widget giao diện.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_m5",
      "cat": "c11",
      "question": "Những đặc điểm nào sau đây ĐÚNG với **Luồng dữ liệu một chiều (Unidirectional Data Flow)** trong MVVM?",
      "options": [
        "View tự ý sửa ngầm dữ liệu nội bộ của Network Service mà không qua ViewModel",
        "View lắng nghe trạng thái từ ViewModel để tự động cập nhật giao diện",
        "ViewModel xử lý nghiệp vụ, cập nhật trạng thái và phát thông báo thay đổi",
        "Người dùng tương tác trên View và kích hoạt hành động của ViewModel"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explain": "Luồng một chiều đi theo vòng khép kín rõ ràng: View (tương tác) → ViewModel (xử lý & đổi state) → View (cập nhật UI).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_m6",
      "cat": "c11",
      "question": "Những lợi ích nào có được khi **tách biệt tầng Network Service (`http`/`dio`)** độc lập khỏi widget?",
      "options": [
        "Giúp ứng dụng tự động hoạt động mà không cần kết nối Internet",
        "Đóng gói logic gọi REST API ở một nơi duy nhất, không lặp mã gọi mạng trong nhiều widget",
        "Không phụ thuộc vào widget hay `BuildContext`, dễ tái sử dụng cho nhiều ViewModel",
        "Dễ dàng thay thế mock service khi viết kiểm thử (unit test) cho ViewModel"
      ],
      "answer": [
        1,
        2,
        3
      ],
      "explain": "Tách tầng Network Service giúp tái sử dụng, bảo trì dễ dàng và kiểm thử ViewModel độc lập.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_m7",
      "cat": "c11",
      "question": "Những công cụ nào sau đây phù hợp để **liên kết View với ViewModel** kế thừa `ChangeNotifier`?",
      "options": [
        "`ChangeNotifierProvider` kết hợp `Consumer` hoặc `context.watch` (từ gói `provider`)",
        "`GridView.count` (tự động lắng nghe mọi `ChangeNotifier`)",
        "Truyền hàm hành động của ViewModel cho nút bấm (qua `viewModel.loadData()` hoặc `context.read<VM>().loadData()`)",
        "`ListenableBuilder` (widget tích hợp sẵn trong Flutter)"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explain": "`ListenableBuilder` và `Provider` cơ bản (`ChangeNotifierProvider`, `Consumer`, `context.watch`/`read`) đều liên kết rất gọn View với `ChangeNotifier` ViewModel.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_m8",
      "cat": "c11",
      "question": "Khi sử dụng **`StreamBuilder`** trong Flutter, những trạng thái nào của `snapshot` thường cần kiểm tra trong hàm `builder`?",
      "options": [
        "`snapshot.hasError` để hiển thị thông báo lỗi thân thiện khi luồng gặp sự cố",
        "`snapshot.isAnimationFinished` để hủy `Navigator`",
        "`snapshot.connectionState == ConnectionState.waiting` để hiển thị trạng thái đang chờ dữ liệu đầu tiên",
        "`snapshot.hasData` để lấy `snapshot.data` và hiển thị nội dung lên giao diện"
      ],
      "answer": [
        0,
        2,
        3
      ],
      "explain": "Ba kiểm tra chuẩn trên `AsyncSnapshot` gồm `connectionState`, `hasError` và `hasData`.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_m9",
      "cat": "c11",
      "question": "Khi nào nên dùng **`Future` (`async`/`await`)**, khi nào dùng **`Stream` (`StreamBuilder`)**, và khi nào dùng **`compute()` (Isolate)**?",
      "options": [
        "`Stream` (`StreamBuilder`): luồng dữ liệu phát ra **liên tục theo thời gian** (vd bộ đếm thời gian, tin nhắn realtime, trạng thái kết nối)",
        "`Future` (`async`/`await`): tác vụ bất đồng bộ trả về **một kết quả duy nhất** (vd gọi 1 API lấy chi tiết sản phẩm)",
        "`compute()` (Isolate): tác vụ **tính toán CPU nặng** có nguy cơ gây giật/đơ Main Thread",
        "`StreamBuilder`: dùng để thay thế mọi nút bấm `ElevatedButton`"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Chọn đúng công cụ: `Future` (1 kết quả chờ I/O), `Stream` (nhiều sự kiện liên tục), `compute()` (tác vụ CPU nặng tránh đơ UI).",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "fl4_m10",
      "cat": "c11",
      "question": "Khi xây dựng một tính năng tải danh sách bài viết theo chuẩn **MVVM** trong Flutter, bộ thành phần nào phối hợp đúng vai trò?",
      "options": [
        "`PostModel` chứa thuộc tính bài viết và `factory PostModel.fromJson(Map<String, dynamic> json)`",
        "`PostApiService` dùng `http`/`dio` để gọi REST API lấy danh sách JSON",
        "`PostListView` lắng nghe `PostViewModel` (qua `ListenableBuilder` hoặc `Provider`) để hiển thị danh sách",
        "`PostViewModel extends ChangeNotifier` gọi `PostApiService`, quản lý `isLoading`/`posts`/`error` và gọi `notifyListeners()`"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explain": "Cả 4 thành phần phối hợp chuẩn xác theo kiến trúc MVVM tách biệt tầng dịch vụ mạng trong Flutter.",
      "trap": "",
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    }
  ]
};
