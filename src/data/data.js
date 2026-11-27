// Ngân Hàng Câu Hỏi Ôn Thi Lập Trình Đa Nền Tảng (Dart & Flutter - DUT)
// Bám sát 4 slide của TS. Nguyễn Duy Nhật Viễn (Chương 1-4) + Chuyên đề Flutter (P1-P3)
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
      "title": "Flutter (P1): Kiến trúc Flutter, Platform Channels & JIT/AOT",
      "icon": ""
    },
    {
      "id": "c9",
      "title": "Flutter (P2): Flutter Core, Bố cục & Giao diện (12 Chủ đề)",
      "icon": ""
    },
    {
      "id": "c10",
      "title": "Flutter (P3): Quản lý Trạng thái & Kiến trúc (Provider, MVVM, Isolate)",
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
      "title": "Flutter (Phần 1): Kiến trúc Flutter, Platform Channels & JIT/AOT",
      "objectives": [
        "Hiểu kiến trúc 3 tầng cốt lõi của Flutter: Framework (Dart) -> Engine (C/C++) -> Embedder (Platform-specific)",
        "Phân biệt cơ chế dựng UI riêng của Flutter (Skia / Impeller) so với cầu nối Native Bridge của React Native",
        "Hiểu cơ chế giao tiếp phần cứng/native qua Platform Channels (MethodChannel, EventChannel)",
        "Phân biệt chế độ biên dịch JIT (Debug: Stateful Hot Reload vs Hot Restart) và AOT (Release: Native Machine Code) kèm Tree Shaking"
      ],
      "content": "\n<h3>1. Kiến trúc 3 tầng của Flutter</h3>\n<ul>\n  <li><b>Tầng Framework (Dart):</b> Tầng lập trình viên tương tác trực tiếp, chứa Material/Cupertino, Widgets, Rendering, Animation, Painting, Gestures và Foundation.</li>\n  <li><b>Tầng Engine (C/C++):</b> Chứa công cụ đồ họa <b>Skia / Impeller</b>, <b>Dart Runtime</b> và bố cục văn bản (Text Layout), chịu trách nhiệm rasterize trực tiếp từng pixel ở 60–120 FPS.</li>\n  <li><b>Tầng Embedder (Platform-specific):</b> Viết bằng ngôn ngữ gốc từng hệ điều hành (Java/Kotlin, Objective-C/Swift, C++) làm cầu nối khởi chạy Engine, cung cấp bề mặt hiển thị (Surface) và chuyển tiếp sự kiện hệ thống.</li>\n</ul>\n\n<h3>2. Cơ chế dựng UI &amp; Platform Channels</h3>\n<ul>\n  <li><b>Tự vẽ toàn bộ UI (Own Rendering Engine):</b> Khác với React Native dùng Bridge ánh xạ sang UI Native, Flutter vẽ trực tiếp mọi Widget lên canvas nhờ Skia/Impeller → giao diện đồng nhất trên mọi hệ điều hành và không nghẽn cổ chai Bridge.</li>\n  <li><b>Platform Channels:</b> Khi cần gọi API phần cứng/HĐH (Camera, GPS, cảm biến, pin), Flutter giao tiếp bất đồng bộ qua <code>MethodChannel</code> (gọi lời gọi 1 lần) và <code>EventChannel</code> (luồng sự kiện liên tục).</li>\n</ul>\n\n<h3>3. Biên dịch JIT vs AOT &amp; Hot Reload vs Hot Restart</h3>\n<ul>\n  <li><b>JIT (Debug mode):</b> Hỗ trợ <b>Stateful Hot Reload</b> (bơm mã nguồn mới vào Dart VM dưới 1 giây, giữ nguyên trạng thái <code>State</code> hiện tại) và <b>Hot Restart</b> (khởi động lại app, xóa toàn bộ State về ban đầu).</li>\n  <li><b>AOT (Release mode):</b> Biên dịch thẳng ra mã máy gốc (ARM64/x86_64) kết hợp <b>Tree Shaking</b> (loại bỏ mã không dùng đến) cho tốc độ khởi chạy nhanh và kích thước gọn nhẹ.</li>\n</ul>\n"
    },
    "c9": {
      "title": "Flutter (Phần 2): Flutter Core, Bố cục & Giao diện (12 Chủ đề)",
      "objectives": [
        "Kiến trúc 3 cây: Widget Tree (cấu hình), Element Tree (vòng đời & state), RenderObject Tree (layout & painting)",
        "Phân biệt StatelessWidget vs StatefulWidget và vòng đời đầy đủ của State (initState -> didChangeDependencies -> build -> didUpdateWidget -> dispose)",
        "Quy tắc trục trong Row và Column: Main Axis vs Cross Axis, Expanded (tight) vs Flexible (loose)",
        "Xử lý dứt điểm lỗi sọc vàng đen RenderFlex Overflow (SingleChildScrollView, Expanded)",
        "Tổ chức không gian xếp chồng với Stack và Positioned",
        "Thiết kế Responsive & Adaptive: MediaQuery (toàn màn hình) vs LayoutBuilder (BoxConstraints widget cha), Breakpoints",
        "Hệ thống Material Design 3 (Scaffold, AppBar, ThemeData) vs Cupertino iOS",
        "Tối ưu hiệu năng cuộn với ListView.builder (Lazy Rendering O(1)) thay vì ListView thường",
        "Biểu mẫu và Validation: Form, GlobalKey<FormState>, validator, TextEditingController, FocusNode",
        "Bắt sự kiện và tương tác: GestureDetector vs InkWell (Material Ripple effect)",
        "Hoạt ảnh chuyển động: Implicit Animations (AnimatedContainer, AnimatedOpacity) vs Explicit Animations (AnimationController, Tween)",
        "Điều hướng màn hình: Navigator.push, Navigator.pop, pushReplacement, MaterialPageRoute và Named Routes"
      ],
      "content": "\n<h3>1. Cấu trúc 3 Cây (Three Trees) & Vòng đời Widget</h3>\n<ul>\n  <li><b>Widget Tree:</b> Cực nhẹ, bất biến (Immutable), đóng vai trò như bản vẽ thiết kế (Blueprint) mô tả giao diện cần hiển thị.</li>\n  <li><b>Element Tree:</b> Cầu nối trung gian quản lý vòng đời và giữ trạng thái (State). Element quyết định khi nào cần cập nhật hay tái sử dụng RenderObject.</li>\n  <li><b>RenderObject Tree:</b> Đối tượng nặng chịu trách nhiệm tính toán kích thước hình học (Layout/Constraints) và vẽ trực tiếp từng pixel lên màn hình (Painting).</li>\n  <li><b>Vòng đời State (StatefulWidget Lifecycle):</b>\n    <ol>\n      <li><code>initState()</code>: Gọi <b>duy nhất 1 lần</b> khi State được khởi tạo và gắn vào cây. Dùng để khởi tạo controller, đăng ký Stream/Timer.</li>\n      <li><code>didChangeDependencies()</code>: Gọi ngay sau <code>initState()</code> hoặc khi một <code>InheritedWidget</code> phụ thuộc thay đổi giá trị.</li>\n      <li><code>build()</code>: Được gọi nhiều lần để trả về cây widget tương ứng với State hiện tại.</li>\n      <li><code>didUpdateWidget()</code>: Gọi khi widget cha rebuild và gửi cấu hình mới cùng kiểu <code>runtimeType</code> và <code>key</code>.</li>\n      <li><code>dispose()</code>: Gọi khi widget bị hủy vĩnh viễn khỏi cây. <b>Bắt buộc</b> gọi <code>controller.dispose()</code>, <code>timer.cancel()</code> để chống rò rỉ bộ nhớ.</li>\n    </ol>\n  </li>\n</ul>\n\n<h3>2. Tổ chức Bố cục (Layout) & Bẫy RenderFlex Overflow</h3>\n<ul>\n  <li><b>Quy ước trục:</b>\n    <ul>\n      <li><b><code>Row</code>:</b> Main Axis là chiều ngang (Horizontal); Cross Axis là chiều dọc (Vertical).</li>\n      <li><b><code>Column</code>:</b> Main Axis là chiều dọc (Vertical); Cross Axis là chiều ngang (Horizontal).</li>\n    </ul>\n  </li>\n  <li><b><code>Expanded</code> vs <code>Flexible</code>:</b>\n    <ul>\n      <li><code>Expanded</code> (tương đương <code>fit: FlexFit.tight</code>): Ép widget con phải giãn nở chiếm hết phần không gian còn trống của Row/Column.</li>\n      <li><code>Flexible</code> (mặc định <code>fit: FlexFit.loose</code>): Cho phép widget con co giãn linh hoạt nhưng không ép buộc phải chiếm hết không gian.</li>\n    </ul>\n  </li>\n  <li><b>📌 Lưu ý lỗi sọc vàng đen <code>RenderFlex overflowed by ... pixels</code>:</b>\n    <ul>\n      <li><b>Nguyên nhân:</b> Kích thước tổng thể của các widget con vượt quá chiều dài vật lý của màn hình (hoặc khi bàn phím ảo xuất hiện đẩy màn hình lên).</li>\n      <li><b>Giải pháp khắc phục:</b> Bọc widget con dài trong <code>Expanded</code> / <code>Flexible</code>, hoặc bọc toàn bộ khung chứa bằng <code>SingleChildScrollView</code> để cho phép cuộn.</li>\n    </ul>\n  </li>\n  <li><b><code>Stack</code> & <code>Positioned</code>:</b> Xếp chồng các widget lên nhau theo chiều sâu trục Z. Dùng <code>Positioned(top, left, right, bottom)</code> để định vị tuyệt đối phần tử con.</li>\n</ul>\n\n<h3>3. Thiết kế Responsive & Adaptive UI</h3>\n<ul>\n  <li><b><code>MediaQuery.of(context)</code>:</b> Cung cấp kích thước tổng thể toàn màn hình (<code>size.width</code>, <code>size.height</code>), hướng xoay (<code>orientation</code>) và vùng đệm hệ thống (<code>padding</code>).</li>\n  <li><b><code>LayoutBuilder</code>:</b> Cung cấp <code>BoxConstraints</code> (<code>maxWidth</code>, <code>maxHeight</code>) của <b>chính widget cha trực tiếp</b>. Rất hữu ích khi xây dựng custom widget tái sử dụng.</li>\n  <li><b>Chiến lược Breakpoints chuẩn:</b> Mobile (&lt; 600px: hiển thị 1 cột, BottomNavigationBar) &rarr; Tablet (600 - 900px: 2 cột) &rarr; Desktop (&gt; 900px: nhiều cột, NavigationRail / Drawer cố định).</li>\n</ul>\n\n<h3>4. Thành phần Giao diện Thiết yếu (Components & UX)</h3>\n<ul>\n  <li><b><code>Scaffold</code>:</b> Bộ khung layout chuẩn của Material Design (cung cấp <code>appBar</code>, <code>body</code>, <code>floatingActionButton</code>, <code>drawer</code>, <code>bottomNavigationBar</code>).</li>\n  <li><b><code>ListView.builder</code> (Lazy Rendering):</b> Chỉ khởi tạo và vẽ những phần tử đang xuất hiện trong tầm nhìn (viewport). <b>Tuyệt đối không dùng <code>ListView(children: [...])</code></b> với danh sách lớn vì sẽ làm tràn RAM và giật lag.</li>\n  <li><b>Biểu mẫu Form & Validation:</b> Dùng <code>GlobalKey<FormState>()</code> làm chìa khóa điều khiển. Gọi <code>_formKey.currentState!.validate()</code> để kích hoạt hàm <code>validator</code> của từng <code>TextFormField</code>. Quản lý văn bản bằng <code>TextEditingController</code>.</li>\n  <li><b>Tương tác:</b> <code>GestureDetector</code> (bắt cử chỉ toàn diện, không hiệu ứng) vs <code>InkWell</code> (tạo hiệu ứng sóng gợn Material Ripple, bắt buộc phải có tổ tiên <code>Material</code>).</li>\n  <li><b>Hoạt ảnh (Animation):</b>\n    <ul>\n      <li><i>Implicit (Ngầm định):</i> <code>AnimatedContainer</code>, <code>AnimatedOpacity</code> (chỉ cần đổi giá trị thuộc tính kèm <code>duration</code>, Flutter tự động nội suy chuyển động).</li>\n      <li><i>Explicit (Tường minh):</i> Dùng <code>AnimationController</code> kết hợp với <code>CurvedAnimation</code> (đường cong gia tốc) và <code>Tween</code> (dải giá trị).</li>\n    </ul>\n  </li>\n  <li><b>Điều hướng (Navigation Stack):</b> <code>Navigator.push()</code> (thêm màn hình), <code>Navigator.pop()</code> (đóng màn hình), <code>Navigator.pushReplacement()</code> (thay thế màn hình hiện tại, dùng cho Splash &rarr; Home).</li>\n</ul>\n\n<h3>5. Material Design 3 vs Cupertino, GridView & Widget Keys</h3>\n<ul>\n  <li><b>Material 3 vs Cupertino:</b> <code>MaterialApp</code> / <code>Scaffold</code> / <code>ThemeData(useMaterial3: true, colorScheme: ...)</code> mang phong cách Google Android hiện đại; <code>CupertinoApp</code> / <code>CupertinoPageScaffold</code> mô phỏng chuẩn giao diện iOS.</li>\n  <li><b><code>GridView.builder</code> & Empty State:</b> Dùng cho bố cục lưới nhiều cột kết hợp <code>SliverGridDelegateWithFixedCrossAxisCount</code>; luôn kiểm tra <code>list.isEmpty</code> để hiển thị giao diện trạng thái rỗng (Empty State) thân thiện.</li>\n  <li><b>FocusNode & TextEditingController:</b> <code>TextEditingController</code> đọc/ghi nội dung ô nhập liệu; <code>FocusNode</code> điều khiển focus bàn phím; cả hai phải được gọi <code>.dispose()</code> khi hủy Widget.</li>\n  <li><b>Widget Keys:</b> Dùng để Flutter phân biệt các Widget cùng loại khi thay đổi thứ tự/xóa phần tử trong danh sách động: <code>ValueKey</code> (theo ID/giá trị), <code>ObjectKey</code> (theo object), <code>UniqueKey</code> (duy nhất), và <code>GlobalKey</code> (truy cập State từ bên ngoài như <code>GlobalKey&lt;FormState&gt;</code>).</li>\n</ul>\n"
    },
    "c10": {
      "title": "Flutter (Phần 3): Quản lý Trạng thái & Kiến trúc (Provider, MVVM, Isolate)",
      "objectives": [
        "Triết lý cốt lõi: UI = f(State), phân biệt Ephemeral State (cục bộ) vs App State (toàn cục)",
        "Vấn đề Prop Drilling & Nguyên tắc Lifting State Up (LCA)",
        "Cơ chế InheritedWidget với độ phức tạp tra cứu O(1)",
        "Quản lý trạng thái chuyên nghiệp với Provider: ChangeNotifier, ChangeNotifierProvider, Consumer",
        "Bẫy kinh điển: Phân biệt chính xác context.watch() vs context.read() và bẫy gọi sai vị trí",
        "Bẫy bất đồng bộ: setState() called after dispose() và giải pháp if (mounted)",
        "Lập trình Realtime với Stream và StreamBuilder, giải phóng tài nguyên ở dispose()",
        "Xử lý tác vụ tính toán nặng với Isolate và hàm compute() để bảo toàn 60 FPS / 120 FPS",
        "Kiến trúc phần mềm 4 tầng MVVM (Model, Service, ViewModel, View), luồng dữ liệu một chiều",
        "Kỹ thuật xử lý lỗi tập trung Safe Execution Wrapper và Custom Exception chống crash app"
      ],
      "content": "\n<h3>1. Cơ sở Quản lý Trạng thái (State Management)</h3>\n<ul>\n  <li><b>Triết lý Declarative UI:</b> <code>UI = f(State)</code>. Giao diện người dùng là kết quả trực tiếp của trạng thái dữ liệu. Khi dữ liệu thay đổi, ta không can thiệp sửa trực tiếp cây UI (như cách DOM làm) mà cập nhật State và để Flutter tự vẽ lại.</li>\n  <li><b>Ephemeral State vs App State:</b>\n    <ul>\n      <li><b>Ephemeral State:</b> Trạng thái cục bộ nội bộ của 1 widget (như index tab đang chọn, bật/tắt checkbox). Quản lý đơn giản bằng <code>StatefulWidget</code> và <code>setState()</code>.</li>\n      <li><b>App State:</b> Trạng thái dùng chung xuyên suốt nhiều màn hình (thông tin user đăng nhập, giỏ hàng, theme ứng dụng). Cần các giải pháp như <code>Provider</code>, <code>Bloc</code>, <code>Riverpod</code>.</li>\n    </ul>\n  </li>\n  <li><b>Prop Drilling & Lifting State Up (LCA):</b> Thay vì truyền dữ liệu qua nhiều tầng widget con cháu (Prop Drilling), ta chuyển state lên nút tổ tiên chung thấp nhất (Lowest Common Ancestor - LCA).</li>\n  <li><b><code>InheritedWidget</code>:</b> Widget nền tảng của Flutter cho phép con cháu ở mọi độ sâu truy cập dữ liệu với tốc độ <b><code>O(1)</code></b> thông qua bảng băm của Element Tree.</li>\n</ul>\n\n<h3>2. Quản lý Trạng thái với Provider (ChangeNotifier)</h3>\n<ul>\n  <li><b><code>ChangeNotifier</code>:</b> Lớp chứa dữ liệu và logic nghiệp vụ. Khi dữ liệu thay đổi, gọi phương thức <b><code>notifyListeners()</code></b> để phát tín hiệu cập nhật cho các widget đang theo dõi.</li>\n  <li><b><code>ChangeNotifierProvider</code>:</b> Widget bọc ở tầng trên của cây để cung cấp instance của <code>ChangeNotifier</code> cho toàn bộ các widget con bên dưới.</li>\n  <li><b>📌 Quy tắc quan trọng: <code>context.watch<T>()</code> vs <code>context.read<T>()</code>:</b>\n    <table style=\"width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 0.9em;\">\n      <tr style=\"border-bottom: 2px solid var(--border-color); text-align: left;\">\n        <th style=\"padding: 6px;\">Phương thức</th>\n        <th style=\"padding: 6px;\">Hành vi</th>\n        <th style=\"padding: 6px;\">Vị trí sử dụng</th>\n        <th style=\"padding: 6px;\">Lưu ý vị trí dùng</th>\n      </tr>\n      <tr style=\"border-bottom: 1px solid var(--border-color);\">\n        <td style=\"padding: 6px;\"><b><code>context.watch<T>()</code></b></td>\n        <td style=\"padding: 6px;\">Đăng ký lắng nghe & <b>tự động rebuild</b> widget khi có thông báo</td>\n        <td style=\"padding: 6px;\"><b>Chỉ trong hàm <code>build()</code></b></td>\n        <td style=\"padding: 6px;\">❌ Gọi trong <code>onPressed()</code> hoặc callback &rarr; <b>Văng Crash Exception!</b></td>\n      </tr>\n      <tr>\n        <td style=\"padding: 6px;\"><b><code>context.read<T>()</code></b></td>\n        <td style=\"padding: 6px;\">Chỉ đọc đối tượng 1 lần, <b>KHÔNG lắng nghe</b>, không rebuild</td>\n        <td style=\"padding: 6px;\"><b>Trong callback sự kiện (<code>onPressed</code>)</b></td>\n        <td style=\"padding: 6px;\">❌ Dùng trong <code>build()</code> để hiển thị dữ liệu &rarr; <b>Giao diện không bao giờ cập nhật!</b></td>\n      </tr>\n    </table>\n  </li>\n  <li><b><code>Consumer<T></code>:</b> Giúp thu hẹp phạm vi rebuild. Chỉ widget con nằm trong builder của <code>Consumer</code> bị rebuild, các phần tử tĩnh truyền vào tham số <code>child</code> được giữ nguyên giúp tối ưu hiệu năng.</li>\n  <li><b>📌 Lưu ý bất đồng bộ: <code>setState() called after dispose()</code>:</b> Khi tác vụ <code>await</code> mạng hoàn tất, nếu người dùng đã bấm Back thoát màn hình thì widget đã bị unmount. Gọi <code>setState()</code> sẽ gây lỗi crash. <b>Khắc phục:</b> Luôn kiểm tra <code>if (mounted) { setState(...) }</code>.</li>\n</ul>\n\n<h3>3. Lập trình Realtime với Stream & Tối ưu Luồng với Isolate</h3>\n<ul>\n  <li><b><code>StreamBuilder<T></code>:</b> Tự động lắng nghe một luồng <code>Stream</code> và dựng lại giao diện mỗi khi có sự kiện mới. Quản lý qua <code>snapshot.connectionState</code> (waiting, active, done) và <code>snapshot.data</code>.</li>\n  <li><b>Giải phóng tài nguyên:</b> Mọi <code>StreamSubscription</code> và <code>StreamController</code> bắt buộc phải gọi <code>.cancel()</code> và <code>.close()</code> trong hàm <code>dispose()</code> để chống rò rỉ bộ nhớ (Memory Leak).</li>\n  <li><b>Xử lý tác vụ nặng với <code>compute()</code>:</b> Khi tính toán ma trận lớn, phân tích file JSON khổng lồ hay mã hóa dữ liệu:\n    <ul>\n      <li>Nếu chạy trực tiếp trên Main Thread: UI bị đơ cứng (UI Jank/Freeze), thanh cuộn bị giật, con quay <code>CircularProgressIndicator</code> bị đứng hình.</li>\n      <li><b>Giải pháp:</b> Gọi <code>await compute(myHeavyFunction, data)</code>. Hàm này tự động tạo <b>Isolate</b> nền độc lập để tính toán trên nhân CPU khác và trả kết quả về, giữ trọn vẹn <b>60 FPS / 120 FPS</b> mượt mà cho giao diện.</li>\n      <li><i>Lưu ý:</i> Hàm truyền vào <code>compute()</code> bắt buộc phải là <b>Top-level function</b> hoặc <b>static method</b>.</li>\n    </ul>\n  </li>\n</ul>\n\n<h3>4. Kiến trúc Ứng dụng Chuẩn 4 Tầng MVVM</h3>\n<ul>\n  <li><b>Model:</b> Đại diện cấu trúc thực thể dữ liệu (Data Class), chứa phương thức chuyển đổi <code>factory Model.fromJson(...)</code> và <code>toJson()</code>.</li>\n  <li><b>Service (Data Layer):</b> Chịu trách nhiệm giao tiếp với thế giới bên ngoài (gọi REST API qua <code>http</code>, truy vấn cơ sở dữ liệu SQLite, đọc cache SharedPreferences). Bọc bằng <b>Safe Execution Wrapper</b> với khối <code>try-catch</code> tập trung để chống sập ứng dụng.</li>\n  <li><b>ViewModel (Logic Layer):</b> Kế thừa <code>ChangeNotifier</code>, nắm giữ trạng thái giao diện (State: Loading, Success, Error). Tiếp nhận yêu cầu từ View, gọi Service xử lý, cập nhật biến state và gọi <code>notifyListeners()</code>.</li>\n  <li><b>View (UI Layer):</b> Các widget Flutter thuần túy. Chỉ đảm nhận 2 nhiệm vụ: (1) Hiển thị dữ liệu từ ViewModel thông qua <code>context.watch()</code> hoặc <code>Consumer</code>; (2) Chuyển tiếp hành vi bấm nút của người dùng cho ViewModel thông qua <code>context.read()</code>.</li>\n  <li><b>Quy tắc 3 trạng thái bất đồng bộ:</b> Tầng View luôn phải xử lý mượt mà 3 trạng thái: <b>Loading</b> (hiển thị vòng xoay đang tải), <b>Success</b> (hiển thị danh sách dữ liệu), và <b>Error</b> (hiển thị thông báo thân thiện kèm nút Thử lại - Retry).</li>\n</ul>\n\n<h3>5. Tối ưu với Selector, FutureBuilder & Safe Execution Wrapper</h3>\n<ul>\n  <li><b><code>Selector&lt;ViewModel, FieldType&gt;</code>:</b> Lọc chính xác một trường dữ liệu cụ thể từ Provider; Widget chỉ rebuild khi giá trị trường được chọn thay đổi (tối ưu hơn <code>Consumer</code> khi ViewModel chứa nhiều trường).</li>\n  <li><b><code>MultiProvider</code>:</b> Khai báo gọn nhiều Provider ở tầng gốc ứng dụng mà không bị lồng nhiều cấp ngoặc sâu.</li>\n  <li><b><code>FutureBuilder&lt;T&gt;</code>:</b> Tự động lắng nghe trạng thái của một <code>Future</code> thông qua <code>AsyncSnapshot</code> (<code>ConnectionState.waiting</code>, <code>hasError</code>, <code>hasData</code>). Lưu ý khởi tạo biến <code>Future</code> trong <code>initState()</code> chứ không gọi trực tiếp hàm fetch bên trong <code>build()</code>.</li>\n  <li><b>Safe Execution Wrapper & Custom Exception:</b> Bao bọc các lệnh gọi API/Database ở tầng Service trong một hàm an toàn chung (<code>try - on TimeoutException / SocketException - catch</code>) và ném ra Custom Exception có thông điệp rõ ràng cho tầng ViewModel xử lý.</li>\n</ul>\n"
    }
  },
  "questions": [
    {
      "id": "s1_1",
      "cat": "c1",
      "question": "Theo Slide Chương 1, khái niệm **Nền tảng (Platform)** được định nghĩa chính xác là sự kết hợp của hai yếu tố nào?",
      "options": [
        "Phần cứng (kiến trúc máy tính) và phần mềm (hệ điều hành) dùng để chạy ứng dụng",
        "Ngôn ngữ lập trình và môi trường phát triển tích hợp (IDE)",
        "Trình biên dịch (Compiler) và máy chủ cơ sở dữ liệu",
        "Giao diện người dùng (UI) và kết nối mạng Internet"
      ],
      "answer": 0,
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
        "Viết riêng từng mã nguồn bằng Java/Kotlin cho Android và Swift cho iOS",
        "Phát triển ứng dụng cho nhiều hệ điều hành khác nhau từ một codebase duy nhất",
        "Chỉ chạy ứng dụng trên trình duyệt web thông qua HTML thuần",
        "Bắt buộc sử dụng ngôn ngữ C/C++ cho toàn bộ giao diện"
      ],
      "answer": 1,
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
        "Biên dịch trực tiếp ra mã máy ARM64 của hệ điều hành",
        "Sử dụng HTML/CSS/JavaScript chạy bên trong WebView",
        "Sử dụng Kotlin để chia sẻ logic nghiệp vụ còn UI viết Native",
        "Sử dụng ngôn ngữ C# và thư viện XAML"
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
        "Native",
        "Hybrid",
        "Cross-platform",
        "Cả ba phương pháp đều ngang nhau về truy cập phần cứng"
      ],
      "answer": 0,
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
        "Flutter và Kotlin Multiplatform",
        "Adobe AIR và PhoneGap",
        "React Native và Expo",
        ".NET MAUI và SwiftUI"
      ],
      "answer": 1,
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
        "Facebook — JavaScript/TypeScript",
        "JetBrains — Kotlin",
        "Google — Dart",
        "Microsoft — C#"
      ],
      "answer": 2,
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
        "Chỉ dùng để phát triển game 3D trên máy tính",
        "Không phải framework UI hoàn chỉnh — tập trung chia sẻ mã logic, còn giao diện (UI) vẫn thường viết Native",
        "Chạy toàn bộ ứng dụng bên trong trình duyệt WebView",
        "Chỉ hỗ trợ duy nhất hệ điều hành Windows và macOS"
      ],
      "answer": 1,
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
        ".NET MAUI (Multi-platform App UI)",
        "TypeScript Native",
        "Cordova Core",
        "Android Jetpack Compose"
      ],
      "answer": 0,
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
        "Google Ads và Alibaba",
        "Instagram và Discord",
        "Netflix và Philips",
        "Reflectly và Airbnb"
      ],
      "answer": 2,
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
        "Widget-based kết hợp DartPad",
        "Component-based kết hợp cộng đồng lớn và Expo",
        "XAML khai báo kết hợp Visual Studio",
        "WebView thuần kết hợp PhoneGap"
      ],
      "answer": 1,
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
        "Flutter",
        "React Native (không cần Expo)",
        "Kotlin Multiplatform (đầy đủ UI Desktop)",
        "Chỉ có Native"
      ],
      "answer": 0,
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
        "Hiệu năng thấp và giao diện giật lag",
        "Không thể truy cập các API phần cứng thiết bị",
        "Thời gian phát triển lâu, chi phí cao và phải duy trì codebase riêng biệt cho từng hệ điều hành",
        "Không hỗ trợ Android và iOS"
      ],
      "answer": 2,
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
        "Tiết kiệm thời gian và chi phí phát triển nhờ dùng chung một codebase",
        "Đảm bảo tính nhất quán trải nghiệm người dùng trên nhiều nền tảng",
        "Cần thiết kế/biên dịch phù hợp từng nền tảng và hiệu quả có thể khác nhau do API",
        "Luôn loại bỏ hoàn toàn mọi khác biệt giữa phần cứng và hệ điều hành mà không cần cấu hình"
      ],
      "answer": [
        0,
        1,
        2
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
        "Hot Reload giúp xem thay đổi tức thì",
        "Widget-based tạo giao diện tùy biến cao, mượt mà",
        "Đa nền tảng toàn diện: Android, iOS, Web, Desktop (Windows, macOS, Linux)",
        "Bắt buộc viết giao diện bằng ngôn ngữ XAML trong Visual Studio"
      ],
      "answer": [
        0,
        1,
        2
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
        "Instagram và Facebook",
        "Airbnb và Discord",
        "Google Ads và Reflectly",
        "Netflix và Philips"
      ],
      "answer": [
        0,
        1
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
        "Do Microsoft phát triển, sử dụng C# và .NET",
        "Hỗ trợ chia sẻ mã nguồn cho Android, iOS, Windows, macOS",
        "Sử dụng XAML để định nghĩa UI khai báo và tích hợp mạnh với Visual Studio",
        "Chỉ dùng để chia sẻ logic, hoàn toàn không hỗ trợ chia sẻ giao diện"
      ],
      "answer": [
        0,
        1,
        2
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
        "Tích hợp AI/ML và AR/VR",
        "Hỗ trợ nhiều thiết bị chuyên dụng hơn (IoT, TV, hệ thống nhúng)",
        "Thay thế hoàn toàn hệ điều hành Android và iOS bằng WebView"
      ],
      "answer": [
        0,
        1,
        2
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
        "Hybrid chạy HTML/CSS/JS trong WebView nên hiệu năng thấp và không mượt",
        "Cross-platform (Flutter, React Native, .NET MAUI) cho hiệu năng gần Native và tốt hơn Hybrid",
        "Cross-platform có khả năng truy cập phần cứng/API tốt hơn Hybrid",
        "Hybrid yêu cầu viết codebase riêng biệt cho từng hệ điều hành như Native"
      ],
      "answer": [
        0,
        1,
        2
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
        "Tháng 10/2011 tại hội nghị Goto Conference",
        "Tháng 11/2013 tại Google I/O",
        "Tháng 08/2018 tại Flutter Live",
        "Tháng 05/2015 tại Android Dev Summit"
      ],
      "answer": 0,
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
        "`dart run hello.dart`",
        "`dart compile exe hello.dart`",
        "`dart --version hello.dart`",
        "`dart jit build hello.dart`"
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
        "DartPad (`dartpad.dev`)",
        "DartVM Cloud",
        "PubStudio",
        "FlutterWeb IDE"
      ],
      "answer": 0,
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
        "Hàm `main()`, không nhận tham số hoặc nhận `List<String> args`",
        "Hàm `run()`, bắt buộc nhận `int argc`",
        "Hàm `init()`, luôn trả về `int`"
      ],
      "answer": 1,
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
        "`final` chỉ dùng cho `int`, còn `const` chỉ dùng cho `String`",
        "`final` cho phép gán lại nhiều lần, còn `const` chỉ gán 1 lần",
        "`final` gán một lần rồi không đổi (tại runtime), còn `const` là hằng số bất biến phải xác định tại thời điểm biên dịch (compile-time)",
        "`final` và `const` hoàn toàn giống nhau ở mọi trường hợp"
      ],
      "answer": 2,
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
        "`[1, 2, 3]`",
        "`[1, 2, 3, 4]`",
        "`[4]`",
        "Lỗi biên dịch vì không thể gán `b = a`"
      ],
      "answer": 1,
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
        "Cho phép biến đổi kiểu dữ liệu tự do trong runtime",
        "Cho phép khai báo biến chưa cần khởi tạo ngay, nhưng bắt buộc phải gán giá trị trước khi sử dụng",
        "Biến tự động nhận giá trị `null` nếu chưa gán",
        "Tự động biến một biến cục bộ thành biến toàn cục"
      ],
      "answer": 1,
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
        "Lỗi biên dịch ở dòng 2 vì `dyn` đã bị khóa kiểu `int`",
        "Lỗi biên dịch ở dòng 3 vì không thể gán `double` cho chuỗi",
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
        "`number`",
        "`num`",
        "`float`",
        "`decimal`"
      ],
      "answer": 1,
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
        "`print()` không in được số, còn `stdout.write()` in được mọi kiểu",
        "`print()` tự động thêm ký tự xuống dòng (`\\n`), còn `stdout.write()` in không xuống dòng",
        "`stdout.write()` tự động xuống dòng, còn `print()` không xuống dòng",
        "`print()` yêu cầu import `dart:io`, còn `stdout.write()` thuộc `dart:core`"
      ],
      "answer": 1,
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
        "`String` (không bao giờ null)",
        "`String?` (có thể `null` nếu gặp EOF)",
        "`int?`",
        "`Future<String>`"
      ],
      "answer": 1,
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
        "`print('Length: $name.length');`",
        "`print('Length: ${name.length}');`",
        "`print('Length: #{name.length}');`",
        "`print('Length: %(name.length)');`"
      ],
      "answer": 1,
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
        "`String? nullableName; print(nullableName);`",
        "`int b; print(b);`",
        "`String? s = null; s = 'Dart';`"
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
        "`0` và `'Default'`",
        "`null` và `'Default'`",
        "Lỗi runtime ở dòng 2 và `'Default'`",
        "`null` và `null`"
      ],
      "answer": 1,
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
        "Trả về `0`",
        "Trả về `null`",
        "Gây ra lỗi runtime (Null check operator used on a null value)",
        "Trình biên dịch tự động đổi thành chuỗi rỗng `''`"
      ],
      "answer": 2,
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
        "`3.333...` (kiểu `double`), `3` (kiểu `int`), `1` (kiểu `int`)",
        "`3`, `3`, `1`",
        "`3.333...`, `1`, `3`"
      ],
      "answer": 1,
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
        "`true`, `false`, `false`",
        "`false`, `false`, `true`",
        "`true`, `true`, `false`"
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
        "Gán trực tiếp `int age = stdin.readLineSync();` vì Dart tự ép kiểu",
        "Chuyển đổi chuỗi bằng `int.parse(ageInput ?? '0')` đặt trong khối `try-catch` để bắt lỗi định dạng",
        "Dùng toán tử `as int` để ép trực tiếp chuỗi thành số nguyên",
        "Dùng `print.parse()` để đọc số nguyên"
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
        "Biên dịch AOT (Ahead-Of-Time) tối ưu hiệu suất khi phát hành ứng dụng",
        "Dart chỉ hỗ trợ chạy trên trình duyệt Web, không chạy được trên Mobile hay Desktop"
      ],
      "answer": [
        0,
        1,
        2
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
        "Cài Dart gián tiếp thông qua Flutter SDK (đã tích hợp sẵn Dart)",
        "Lập trình với VS Code (cài extension Dart/Flutter), Android Studio/IntelliJ IDEA hoặc DartPad trực tuyến",
        "Chỉ có thể viết mã Dart trên hệ điều hành macOS bằng Xcode"
      ],
      "answer": [
        0,
        1,
        2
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
        "Biến toàn cục khai báo ngoài hàm, dùng trong toàn chương trình; biến cục bộ chỉ tồn tại trong hàm/khối lệnh",
        "Gán `var b = a;` với danh sách tạo tham chiếu cùng vùng nhớ chứ không sao chép mảng mới",
        "Biến khai báo bằng `const` có thể gán lại giá trị mới bất kỳ lúc nào trong runtime"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Slide Chương 2 (P14–P16): `const` là hằng số bất biến lúc biên dịch nên không thể gán lại trong runtime; ba phát biểu đầu hoàn toàn chính xác.",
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
        "`print('Birth year: ${2024 - age}');`",
        "`print('Name length: ${name.length}');`",
        "`print('Age next year: $age + 1');` (muốn in ra `26`)"
      ],
      "answer": [
        0,
        1,
        2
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
        "Thêm dấu `?` sau kiểu dữ liệu (vd `String?`) để khai báo biến Nullable",
        "Toán tử `?.` trả về `null` nếu đối tượng là `null` thay vì ném lỗi",
        "Toán tử `!` luôn an toàn và tự động thay thế `null` bằng chuỗi rỗng"
      ],
      "answer": [
        0,
        1,
        2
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
        "`??` (If-null operator)",
        "`??=` (Gán giá trị nếu biến đang là `null`)",
        "`~/` (Chia lấy nguyên)"
      ],
      "answer": [
        0,
        1,
        2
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
        "`x / y == 2.5`",
        "`x ~/ y == 2`",
        "`x % y == 2`",
        "`x / y == 2` (kiểu `int`)"
      ],
      "answer": [
        0,
        1,
        2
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
        "Toán tử số học (`+`, `-`, `*`, `/`, `%`, `~/`)",
        "Toán tử gán (`=`, `+=`, `-=`, `*=`, `/=`, `??=`)",
        "Toán tử so sánh (`==`, `!=`, `>`, `<`, `>=`, `<=`)",
        "Toán tử logic (`&&`, `||`, `!`)"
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
        "Đọc chuỗi nhập từ bàn phím bằng `stdin.readLineSync()`",
        "Dùng toán tử `?? '0'` để cung cấp giá trị dự phòng khi chuỗi nhập là `null`",
        "Dùng `int.parse()` hoặc `double.parse()` để chuyển chuỗi sang số",
        "Dùng `stdout.readInt()` để đọc trực tiếp số nguyên"
      ],
      "answer": [
        0,
        1,
        2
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
        "Tắt kiểm tra kiểu dữ liệu để mọi biến thành `dynamic`",
        "Cho phép định nghĩa lớp/hàm làm việc với nhiều kiểu dữ liệu khác nhau, giúp tái sử dụng mã và đảm bảo an toàn kiểu (type safety)",
        "Chỉ dùng để tăng tốc độ in chuỗi trên console",
        "Thay thế hoàn toàn vòng lặp `for` và `while`"
      ],
      "answer": 1,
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
        "`var intCache = Cache<int>();`",
        "`var intCache = Cache(int);`",
        "`var intCache = Cache[int]();`",
        "`var intCache = generic Cache<int>;`"
      ],
      "answer": 0,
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
        "Không cho phép phần tử trùng lặp và không có thứ tự",
        "Lưu các phần tử có thứ tự, truy cập theo chỉ số bắt đầu từ 0 và cho phép phần tử trùng lặp",
        "Chỉ lưu trữ các cặp khóa – giá trị (key-value)",
        "Chỉ số phần tử đầu tiên luôn bắt đầu từ 1"
      ],
      "answer": 1,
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
        "`[Apple, Mango, Orange]`",
        "`[Mango, Apple, Orange]`",
        "`[Apple, Orange, Mango]`",
        "`[Apple, Banana, Mango, Orange]`"
      ],
      "answer": 0,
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
        "`remove()` xóa phần tử tại vị trí chỉ số, còn `removeAt()` xóa theo giá trị",
        "`remove()` xóa phần tử đầu tiên khớp với giá trị truyền vào, còn `removeAt()` xóa phần tử tại vị trí `index`",
        "`remove()` xóa toàn bộ danh sách, còn `removeAt()` xóa phần tử cuối",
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
        "`6`",
        "`21`",
        "`[1, 2, 3, 4, 5, 6]`",
        "`0`"
      ],
      "answer": 1,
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
        "`var emptySet = {};`",
        "`Set<String> emptySet = <String>{};`",
        "`Set<String> emptySet = [];`",
        "`var emptySet = Set[];`"
      ],
      "answer": 1,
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
        "`{3, 4}` và `{1, 2}`",
        "`{1, 2}` và `{3, 4}`",
        "`{3, 4}` và `{5, 6}`"
      ],
      "answer": 1,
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
        "`[1, 2, 3]` (kiểu `List`)",
        "`{1, 2, 3}` (kiểu `Set`, tự động loại bỏ phần tử trùng lặp)",
        "`{1, 2, 2, 3, 3}`",
        "Ném ngoại lệ `StateError` vì có phần tử trùng"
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
        "Cả khóa và giá trị đều phải duy nhất",
        "Mỗi khóa là duy nhất, nhưng giá trị có thể trùng lặp",
        "Khóa có thể trùng lặp, nhưng giá trị phải duy nhất",
        "Cả khóa và giá trị đều có thể trùng lặp tự do"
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
        "`List`",
        "`Set`",
        "`MapEntry(key, value)`",
        "`String`"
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
        "`[0, null, 5]`",
        "`[0, 5]`",
        "Lỗi runtime vì `nullList` là `null`",
        "`[]`"
      ],
      "answer": 1,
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
        "`[Home, Profile, Admin Panel]`",
        "`[Home, Profile, Member Page]`",
        "`[Home, Profile]`",
        "Lỗi cú pháp vì không thể viết `else` trong `List`"
      ],
      "answer": 1,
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
        "`[1, 4, 9, 16, 25, 36]`",
        "`[4, 16, 36]`",
        "`[2, 4, 6]`",
        "`[1, 9, 25]`"
      ],
      "answer": 1,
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
        "`do-while` không hỗ trợ câu lệnh `break`",
        "`while` luôn chạy ít nhất 1 lần còn `do-while` có thể không chạy lần nào"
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
        "`0, 2, 4`",
        "`0, 2, 4, 6, 8`",
        "`1, 3`",
        "`0, 1, 2, 3, 4`"
      ],
      "answer": 0,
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
        "Chỉ in `One`",
        "In `One` rồi in tiếp `Two`",
        "Chỉ in `Two`",
        "Lỗi biên dịch vì không được dùng `continue` trong `switch`"
      ],
      "answer": 1,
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
        "Mọi case dù có thân lệnh đều tự rơi xuống nếu bỏ `break`",
        "Chỉ khi case đó trống (không có câu lệnh nào bên trong) để gộp nhiều giá trị cùng xử lý",
        "Dart cấm tuyệt đối cả case trống",
        "Chỉ khi giá trị switch là số thực `double`"
      ],
      "answer": 1,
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
        "`Small number`",
        "`Medium number`",
        "`Large number`",
        "In cả `Medium number` và `Large number`"
      ],
      "answer": 1,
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
        "`[4, 7]`",
        "`{'dart': 4, 'flutter': 7}`",
        "`{'dart', 'flutter'}`",
        "Lỗi cú pháp vì `for` chỉ dùng được cho `List`"
      ],
      "answer": 1,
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
        "Dùng ký hiệu `<T>` làm kiểu giữ chỗ (placeholder)",
        "Giúp tái sử dụng mã nguồn cho nhiều kiểu dữ liệu khác nhau (vd `Cache<String>`, `Cache<int>`)",
        "Đảm bảo an toàn kiểu (type safety) ngay từ lúc biên dịch",
        "Bắt buộc mọi lớp trong Dart phải có ít nhất 2 tham số kiểu `<K, V>`"
      ],
      "answer": [
        0,
        1,
        2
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
        "`first`, `last`, `length`",
        "`add()`, `insert()`, `addAll()`",
        "`remove()`, `removeAt()`, `removeLast()`, `clear()`",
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
        "Dùng vòng lặp `for (int num in numbers)` hoặc `for (int i = 0; i < numbers.length; i++)`",
        "Dùng `numbers.forEach((num) => print(num))`",
        "Dùng `numbers.map(...)`, `numbers.where(...)`, `numbers.fold(...)`",
        "Dùng `numbers.containsKey(...)`"
      ],
      "answer": [
        0,
        1,
        2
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
        "Lưu trữ các phần tử duy nhất, thêm phần tử trùng lặp sẽ không làm thay đổi tập hợp",
        "Hiệu quả rất cao cho việc kiểm tra sự tồn tại bằng `contains()`",
        "Hỗ trợ các phép toán tập hợp `union()`, `intersection()`, `difference()`",
        "Truy cập phần tử trực tiếp bằng chỉ số `mySet[0]` giống `List`"
      ],
      "answer": [
        0,
        1,
        2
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
        "`containsKey()` và `containsValue()`",
        "`keys`, `values`, `entries`",
        "`forEach((k, v) { ... })` và `map((k, v) => MapEntry(...))`",
        "`removeLast()` và `insert(index, element)`"
      ],
      "answer": [
        0,
        1,
        2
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
        "Toán tử Spread (`...`) để chèn toàn bộ phần tử từ collection khác",
        "Null-aware Spread (`...?`) an toàn khi collection nguồn có thể `null`",
        "Collection `if` thêm phần tử theo điều kiện",
        "Collection `for` sinh phần tử bằng vòng lặp cho cả `List`, `Set` và `Map`"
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
        "`a.union(b)` cho `{1, 2, 3, 4}`",
        "`a.intersection(b)` cho `{3}`",
        "`a.difference(b)` cho `{1, 2}`",
        "`b.difference(a)` cho `{1, 2}`"
      ],
      "answer": [
        0,
        1,
        2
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
        "`do-while` luôn thực thi thân vòng lặp ít nhất một lần",
        "`break` thoát ngay khỏi vòng lặp, còn `continue` bỏ qua lần lặp hiện tại để sang lần lặp tiếp theo",
        "`while` luôn chạy thân vòng lặp ít nhất một lần kể cả khi điều kiện ban đầu là `false`"
      ],
      "answer": [
        0,
        1,
        2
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
        "So khớp trực tiếp trên kiểu `String` và `enum`",
        "Gộp nhiều case trống liên tiếp để dùng chung một khối xử lý",
        "Nhảy có chủ đích tới case khác bằng nhãn kết hợp `continue label;`",
        "Pattern matching với điều kiện quan hệ như `case >= 10 && < 20:`"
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
        "Dùng `students.where((s) => s['average'] >= 85).toList()` để lọc sinh viên giỏi",
        "Dùng `{for (var s in students) s['age']}` tạo `Set` các độ tuổi duy nhất",
        "Dùng `{for (var s in students) s['name']: s['average']}` tạo `Map` tên → điểm trung bình"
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
        "`FormatException`",
        "`StateError`",
        "`SocketException`"
      ],
      "answer": 1,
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
        "`FormatException`",
        "`ArgumentError`",
        "`RangeError`",
        "`TimeoutException`"
      ],
      "answer": 2,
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
        "`class InvalidAgeException implements Exception { ... }`",
        "`exception InvalidAgeException { ... }`",
        "`class InvalidAgeException with Error { ... }`",
        "`enum InvalidAgeException extends Exception { ... }`"
      ],
      "answer": 0,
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
        "Dùng để bắt một loại ngoại lệ cụ thể theo kiểu (vd: `on StateError catch (e)`)",
        "Dùng để thay thế hoàn toàn khối `finally`",
        "Dùng để bỏ qua mọi ngoại lệ mà không cần xử lý"
      ],
      "answer": 1,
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
        "`e` là mã lỗi số nguyên, `s` là tên tệp nguồn",
        "`e` là đối tượng ngoại lệ, `s` là `stackTrace` (dấu vết ngăn xếp lời gọi)",
        "`e` là thông điệp thành công, `s` là đối tượng ngoại lệ",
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
        "Chỉ chạy khi có ngoại lệ xảy ra",
        "Chỉ chạy khi KHÔNG có ngoại lệ xảy ra",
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
        "`Future.onError()` và `Stream.tryCatch()`",
        "`Future.catchError()` và `Stream.handleError()`",
        "`Future.finally()` và `Stream.throwError()`",
        "`Future.stop()` và `Stream.ignore()`"
      ],
      "answer": 1,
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
        "Fail Fast",
        "Don't Catch and Ignore (không bắt ngoại lệ rồi bỏ qua im lặng)",
        "Specific Exceptions",
        "Meaningful Messages"
      ],
      "answer": 1,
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
        "Hàm luôn phải được đặt bên trong một `class`",
        "Hàm có thể gán cho biến, truyền làm tham số cho hàm khác hoặc được trả về từ hàm",
        "Mỗi tệp Dart chỉ được phép có duy nhất một hàm",
        "Hàm không bao giờ có kiểu trả về"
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
        "`String greet(String name, {String title = 'Mr'})`",
        "`String greet(String name, [String title = 'Mr'])`",
        "`String greet(String name, <String title = 'Mr'>)`",
        "`String greet(String name, optional String title)`"
      ],
      "answer": 1,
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
        "Hàm chỉ gồm một biểu thức duy nhất và tự động `return` kết quả biểu thức đó",
        "Hàm có nhiều câu lệnh `if-else` và nhiều vòng lặp `for` bên trong",
        "Chỉ dùng được cho hàm `void main()`",
        "Chỉ dùng được khi khai báo trong `abstract class`"
      ],
      "answer": 0,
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
        "`1`, `2`, `3`",
        "`1`, `1`, `1`",
        "`1`, `2`, `1`",
        "`0`, `1`, `0`"
      ],
      "answer": 2,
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
        "`11`",
        "`12`",
        "`10`",
        "`7`"
      ],
      "answer": 1,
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
        "`[2, 4, 6]`",
        "`[36]`"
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
        "Từ khóa `async`",
        "Điều kiện dừng (base case)",
        "Ít nhất một vòng lặp `for`",
        "Khối `finally`"
      ],
      "answer": 1,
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
        "Chỉ nạp các hàm số nguyên trong `dart:math`",
        "Đặt tiền tố (prefix) `math` để tránh xung đột tên (conflict) với các thư viện khác",
        "Ẩn toàn bộ nội dung của `dart:math`",
        "Tải gói `math` từ `pub.dev` về máy"
      ],
      "answer": 1,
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
        "`pub.dev` và `pubspec.yaml`",
        "`pypi.org` và `requirements.txt`",
        "`maven.org` và `pom.xml`"
      ],
      "answer": 1,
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
        "`FormatException` (lỗi định dạng khi parse) và `RangeError` (truy cập index ngoài phạm vi)",
        "`ArgumentError` (tham số không hợp lệ) và `StateError` (trạng thái đối tượng không hợp lệ)",
        "`FileSystemException`, `SocketException` và `TimeoutException`",
        "`PointerArithmeticError` và `SegmentationFaultException`"
      ],
      "answer": [
        0,
        1,
        2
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
        "Có thể kết hợp nhiều nhánh `on SpecificException` và một nhánh `catch (e, stackTrace)` chung trong cùng một khối",
        "Khối `finally` luôn được thực thi ngay cả khi có `return` trong `try` hoặc `catch`",
        "Nên dùng khối `finally` để giải phóng tài nguyên như file, kết nối database, socket",
        "Khối `finally` chỉ chạy khi ngoại lệ không được bắt bởi bất kỳ nhánh `catch` nào"
      ],
      "answer": [
        0,
        1,
        2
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
        "Specific Exceptions (dùng ngoại lệ cụ thể thay vì chung chung) & Meaningful Messages",
        "Don't Catch and Ignore & Resource Management trong `finally`",
        "Catch Everything Silently (luôn dùng `catch (e) {}` trống để ẩn mọi lỗi)"
      ],
      "answer": [
        0,
        1,
        2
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
        "Required Positional (bắt buộc theo thứ tự) và Optional Positional (tùy chọn trong `[]`)",
        "Named Parameters (theo tên trong `{}`) và Required Named (thêm `required`)",
        "Default Values (gán giá trị mặc định cho tham số)",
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
        "Closure là hàm có thể truy cập và \"nhớ\" các biến từ phạm vi bên ngoài nơi nó được tạo",
        "Closure rất hữu ích khi xây dựng factory functions và callbacks",
        "Biến cục bộ trong hàm tạo closure luôn bị xóa ngay khi hàm cha vừa kết thúc nên closure không đọc được"
      ],
      "answer": [
        0,
        1,
        2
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
        "Là hàm có thể nhận một hàm khác làm tham số (vd: `executeOperation(a, b, operation)`)",
        "Là hàm có thể trả về một hàm khác (vd: `createValidator(minLength)`, `compose(f, g)`)",
        "Giúp tăng tính tái sử dụng và tính linh hoạt trong lập trình hàm",
        "Bắt buộc phải là hàm đệ quy mới được gọi là Higher-Order Function"
      ],
      "answer": [
        0,
        1,
        2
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
        "`map()` (biến đổi từng phần tử) và `where()` (lọc theo điều kiện)",
        "`fold()` / `reduce()` (tính toán tích lũy)",
        "`forEach()`, `any()` và `every()`",
        "`throw()` và `finally()`"
      ],
      "answer": [
        0,
        1,
        2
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
        "Chiến lược import: `as` (prefix), `show` (chọn symbol), `hide` (loại trừ symbol)",
        "Tổ chức mã nguồn trong thư viện bằng `part` và `part of`",
        "Khai báo phụ thuộc gói từ `pub.dev` trong tệp `pubspec.yaml`"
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
        "Lớp là bản thiết kế định nghĩa thuộc tính và phương thức; Đối tượng là một thể hiện cụ thể của lớp có trạng thái và hành vi riêng",
        "Đối tượng là bản thiết kế; Lớp là dữ liệu cụ thể trong bộ nhớ",
        "Mỗi lớp chỉ có thể tạo ra tối đa một đối tượng duy nhất",
        "Lớp chỉ chứa phương thức còn đối tượng chỉ chứa thuộc tính"
      ],
      "answer": 0,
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
        "Toán tử mũi tên `->`",
        "Toán tử chấm `.`",
        "Toán tử hai chấm `::`",
        "Toán tử dấu phẩy `,`"
      ],
      "answer": 1,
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
        "Đặt từ khóa `private` trước tên thành viên",
        "Đặt dấu gạch dưới (`_`) ở đầu tên thành viên (vd: `_balance`, `_age`)",
        "Đặt từ khóa `protected` trước tên thành viên",
        "Đặt dấu `#` ở đầu tên thành viên"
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
        "Dart có từ khóa `protected` giống hệt Java/C++",
        "Dart không hỗ trợ trực tiếp từ khóa `protected`, nhưng có thể áp dụng quy ước tương tự thông qua thư viện và lớp con",
        "Mọi biến bắt đầu bằng `__` (hai dấu gạch dưới) là `protected`",
        "Tất cả thành viên trong Dart đều mặc định là `protected`"
      ],
      "answer": 1,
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
        "Khai báo `_balance` là public để mọi nơi tự cộng trừ trực tiếp",
        "Ẩn `_accountNumber` và `_balance` ở mức private, chỉ cho tương tác qua các phương thức công khai `deposit()`, `withdraw()` và getter `balance`",
        "Khai báo toàn bộ thuộc tính là `static`",
        "Không sử dụng bất kỳ constructor nào"
      ],
      "answer": 1,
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
        "Chỉ dùng được bên trong constructor",
        "Tự động biến thuộc tính thành private"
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
        "Được gán một lần duy nhất khi khởi tạo đối tượng (vd qua constructor) và không thể thay đổi sau đó",
        "Chỉ được gán giá trị cố định tại thời điểm biên dịch giống `static const`",
        "Có thể thay đổi giá trị nhiều lần qua setter",
        "Bắt buộc phải gán giá trị `null`"
      ],
      "answer": 0,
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
        "Ngay lập tức khi chương trình vừa khởi động trước hàm `main()`",
        "Chỉ được gọi một lần duy nhất ở lần đầu tiên biến `applicationName` được truy cập (lazy initialization)",
        "Được gọi lại mỗi lần in biến `applicationName`",
        "Không bao giờ được gọi"
      ],
      "answer": 1,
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
        "Thay thế constructor khi tạo đối tượng mới",
        "Kiểm soát việc gán giá trị cho thuộc tính (kiểm tra tính hợp lệ/validation), ngăn chặn gán sai để bảo vệ tính toàn vẹn dữ liệu",
        "Tăng tốc độ biên dịch AOT",
        "Cho phép truy cập trực tiếp thuộc tính private từ bên ngoài mà không kiểm tra"
      ],
      "answer": 1,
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
        "Constructor phải khai báo kiểu trả về là `void`",
        "Constructor có cùng tên với lớp, không có kiểu trả về; nếu không khai báo constructor nào thì Dart tự tạo constructor mặc định không tham số",
        "Một lớp trong Dart chỉ được có duy nhất 1 constructor",
        "Constructor không thể nhận tham số"
      ],
      "answer": 1,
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
        "Luôn trả về một thể hiện cũ đã lưu trong cache",
        "Cấp phát bộ nhớ tạo ra một thể hiện mới (new instance) của lớp và khởi tạo các thuộc tính của đối tượng đó",
        "Chuyển đổi đối tượng thành chuỗi JSON",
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
        "Factory body — chạy sau khi hàm `main()` kết thúc",
        "Danh sách khởi tạo (Initializer List) — chạy TRƯỚC khi thực thi thân của constructor",
        "Named Constructor — chạy song song với thân constructor",
        "Cascade operator — chạy sau thân constructor"
      ],
      "answer": 1,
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
        "`Point.origin() : this(0, 0);`",
        "`Point.origin() : super(0, 0);`",
        "`factory Point.origin() => Point(0, 0);`",
        "`static Point origin() => Point(0, 0);`"
      ],
      "answer": 0,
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
        "Factory Constructor không thể chứa câu lệnh `return`",
        "Factory Constructor không bắt buộc tạo đối tượng mới mà có thể trả về thể hiện đã tồn tại (vd Singleton) hoặc đối tượng khác tùy logic",
        "Factory Constructor chỉ dùng cho các thuộc tính `const`",
        "Generative Constructor không thể nhận tham số"
      ],
      "answer": 1,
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
        "`false`",
        "`true` (cả `db1` và `db2` trỏ tới cùng một thể hiện duy nhất)",
        "`null`",
        "Lỗi biên dịch vì `_internal()` là private"
      ],
      "answer": 1,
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
        "Mọi thuộc tính của lớp phải là `final` (không thể thay đổi sau khi khởi tạo)",
        "Mọi thuộc tính của lớp phải là `dynamic`",
        "Lớp không được có bất kỳ phương thức nào",
        "Lớp phải khai báo từ khóa `abstract`"
      ],
      "answer": 0,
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
        "`false` vì tạo hai biến riêng",
        "`true` vì hai đối tượng `const` cùng giá trị được Dart tái sử dụng chung một thể hiện",
        "Lỗi biên dịch vì thiếu từ khóa `new`",
        "`null`"
      ],
      "answer": 1,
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
        "Bảo vệ dữ liệu không bị thay đổi ngoài ý muốn sau khi khởi tạo, giúp cải thiện hiệu suất và dễ bảo trì",
        "Tự động tạo cơ sở dữ liệu SQLite",
        "Giảm số lượng dòng lệnh `import`"
      ],
      "answer": 1,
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
        "Tham chiếu đến lớp cha trực tiếp",
        "Tham chiếu đến đối tượng (thể hiện) hiện tại của lớp",
        "Tham chiếu đến biến toàn cục bên ngoài tệp",
        "Khai báo thuộc tính tĩnh"
      ],
      "answer": 1,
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
        "Đóng gói (Encapsulation)",
        "Kế thừa (Inheritance)",
        "Trừu tượng (Abstraction)",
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
        "Thành viên không có dấu `_` mặc định là public, truy cập được từ bất kỳ đâu",
        "Thành viên có tiền tố `_` là private, chỉ truy cập được trong cùng lớp hoặc cùng thư viện",
        "Dart không có từ khóa `protected` trực tiếp",
        "Trong cùng một file Dart, viết `private int age;` là cú pháp chuẩn của ngôn ngữ"
      ],
      "answer": [
        0,
        1,
        2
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
        "Khi muốn biến chỉ được khởi tạo ở lần đầu tiên truy cập (lazy initialization), đặc biệt với tác vụ tốn thời gian",
        "Khi muốn khai báo biến non-nullable nhưng chưa thể gán ngay tại thời điểm khai báo (sẽ gán sau trong constructor)",
        "Khi cần phá vỡ vòng lặp phụ thuộc (Circular Dependencies) giữa hai đối tượng trong quá trình khởi tạo",
        "Khi muốn biến tự động nhận giá trị `null` an toàn mỗi khi quên gán"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Slide Chương 3 (P29–P30): `late` KHÔNG gán `null` khi quên khởi tạo mà sẽ gây lỗi nếu đọc trước khi gán; 3 trường hợp đầu là đúng 3 lý do dùng `late` trong slide.",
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
        "Cả Getter và Setter đều là một phần của tính đóng gói (Encapsulation)",
        "Getter dùng để lấy/tính toán dữ liệu giống thuộc tính chỉ đọc, ẩn chi tiết nội bộ",
        "Setter dùng để đặt giá trị kèm logic kiểm tra hợp lệ giúp bảo vệ tính toàn vẹn dữ liệu",
        "Mọi thuộc tính có Getter đều bắt buộc phải định nghĩa thêm Setter"
      ],
      "answer": [
        0,
        1,
        2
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
        "Khi có nhiều cách hợp lệ để tạo đối tượng từ các nguồn khác nhau (vd từ tọa độ X, Y hoặc từ Map JSON `Point.fromJson`)",
        "Để tăng tính rõ ràng cho mã nguồn bằng tên có ý nghĩa (vd `Point.origin()` thay vì `Point(0, 0)`)",
        "Để tạo các phiên bản đặc biệt của đối tượng",
        "Để thay thế hoàn toàn dấu chấm `.` khi gọi phương thức"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Slide Chương 3 (P40): Ba mục đầu là đúng 3 tình huống sử dụng Named Constructor trong slide.",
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
        "Thành viên `static` truy cập qua tên lớp mà không cần tạo đối tượng",
        "Thành viên hằng của lớp thường được khai báo bằng `static const` (vd `static const double pi = 3.14159;`)",
        "Thành viên `final` của đối tượng có thể nhận giá trị khác nhau cho từng đối tượng qua constructor, nhưng sau khi gán thì không đổi",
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
        "Hai đối tượng `const` khởi tạo với cùng giá trị có `identical(p1, p2) == true`",
        "Có thể thay đổi giá trị thuộc tính của đối tượng bất biến thông qua toán tử chấm `point1.x = 5.0;`"
      ],
      "answer": [
        0,
        1,
        2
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
        "Default Constructor và Generative Constructor",
        "Named Constructor và Initializer List",
        "Redirecting Constructor (`: this(...)`)",
        "Factory Constructor (`factory`) và Constant Constructor (`const`)"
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
        "Phương thức (methods) là hàm định nghĩa trong lớp, đại diện cho hành vi của đối tượng",
        "Phương thức có thể nhận tham số, trả về giá trị và ném ngoại lệ (vd kiểm tra `b == 0` trong `divide`)",
        "Một lớp chỉ có thể định nghĩa tối đa 1 phương thức công khai"
      ],
      "answer": [
        0,
        1,
        2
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
        "Nhiều lớp cha cùng lúc (đa kế thừa)",
        "Chỉ duy nhất một lớp cha (kế thừa đơn – Single Inheritance)",
        "Tối đa hai lớp cha",
        "Không giới hạn số lượng lớp cha nếu là `abstract class`"
      ],
      "answer": 1,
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
        "Gọi constructor của lớp cha `Animal` để khởi tạo thuộc tính kế thừa",
        "Gọi một constructor khác trong cùng lớp `Dog`",
        "Ghi đè phương thức `makeSound()` của lớp cha",
        "Tạo một đối tượng `Animal` độc lập mới"
      ],
      "answer": 0,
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
        "Đa kế thừa (Multiple Inheritance)",
        "Kế thừa đa cấp (Multilevel Inheritance)",
        "Triển khai giao diện (Interface Implementation)",
        "Kế thừa vòng tròn (Circular Inheritance)"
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
        "Cả hai đều in `'Vẽ hình dạng chung'`",
        "`'Vẽ hình tròn'` và `'Vẽ hình vuông'`",
        "Lỗi biên dịch vì không thể gán `Circle()` cho biến kiểu `Shape`",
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
        "`@extends`",
        "`@override`",
        "`@super`",
        "`@virtual`"
      ],
      "answer": 1,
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
        "Không thể khởi tạo trực tiếp, chỉ dùng để các lớp con kế thừa và triển khai các phương thức trừu tượng",
        "Không được chứa thuộc tính hay constructor",
        "Không thể chứa bất kỳ phương thức có thân hàm nào"
      ],
      "answer": 1,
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
        "`class Circle extends Drawable`",
        "`class Circle implements Drawable`",
        "`class Circle with Drawable`",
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
        "Chia sẻ và tái sử dụng phương thức/thuộc tính cho nhiều lớp khác nhau mà không cần tạo cây kế thừa phức tạp",
        "Biến tất cả thuộc tính thành hằng số `const`",
        "Thay thế hoàn toàn hàm `main()`",
        "Dùng để tạo ngoại lệ tùy chỉnh"
      ],
      "answer": 0,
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
        "Chỉ gọi được phương thức của `Swimmable` vì Dart không cho dùng 2 mixin",
        "Gọi được cả phương thức `swim()`, `fly()` từ hai mixin cùng với phương thức riêng `quack()` của `Duck`",
        "Bắt buộc ghi đè lại `swim()` và `fly()` nếu không sẽ lỗi biên dịch",
        "Không thể khai báo constructor riêng cho `Duck`"
      ],
      "answer": 1,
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
        "Mở rộng một lớp có sẵn bằng cách thêm phương thức mới mà không cần sửa mã nguồn gốc hay kế thừa",
        "Xóa bớt phương thức mặc định của lớp `Object`",
        "Biến đổi một lớp thường thành Singleton",
        "Ghi đè toán tử chấm `.`"
      ],
      "answer": 0,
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
        "`extension StringExtensions on String { String reverse() { ... } }`",
        "`extend String with reverse() { ... }`",
        "`class StringExtensions extends String { String reverse() { ... } }`",
        "`mixin StringExtensions on String { String reverse() { ... } }`"
      ],
      "answer": 0,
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
        "Chỉ in `Tên: Bob, Tuổi: 25`",
        "In `Tên: Alice, Tuổi: 30` trước, sau đó in `Tên: Bob, Tuổi: 25`",
        "Lỗi biên dịch vì không thể gán thuộc tính bằng `..`",
        "Chỉ in `Tên: Alice, Tuổi: 30`"
      ],
      "answer": 1,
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
        "`abstract`",
        "`static` (để gọi trực tiếp qua tên lớp mà không cần tạo thể hiện)",
        "`late`",
        "`factory`"
      ],
      "answer": 1,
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
        "Tạo các luồng bất đồng bộ",
        "Thay thế hoàn toàn `Map<String, int>`"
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
        "Mẫu thiết kế hành vi (Behavioral) — tạo nhiều thể hiện song song",
        "Mẫu thiết kế khởi tạo (Creational Design Pattern) — đảm bảo lớp chỉ có duy nhất một thể hiện và cung cấp điểm truy cập toàn cục",
        "Mẫu thiết kế cấu trúc (Structural) — chia nhỏ file nguồn",
        "Mẫu thiết kế bất đồng bộ — quản lý Stream"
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
        "Để cho phép mọi nơi dùng `new AppConfig._internal()` tạo nhiều bản sao",
        "Để ngăn chặn việc khởi tạo thêm thể hiện mới từ bên ngoài lớp",
        "Để tự động xóa bộ nhớ sau mỗi lần gọi",
        "Để biến `AppConfig` thành `abstract class`"
      ],
      "answer": 1,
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
        "`true` và `'Updated Name'`",
        "`true` và `'My Awesome App'`",
        "`false` và `'Updated Name'`"
      ],
      "answer": 1,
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
        "Tạo các đối tượng `Box<int>(123)` và `Box<String>('Hello')` linh hoạt mà không cần viết các lớp riêng cho từng kiểu dữ liệu",
        "Bắt buộc mọi `Box` chỉ chứa kiểu `String`",
        "Tự động lưu `Box` vào file hệ thống",
        "Loại bỏ hoàn toàn constructor của lớp"
      ],
      "answer": 0,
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
        "Singleton, Factory Method và Abstract Factory",
        "Chỉ dùng duy nhất trong vòng lặp `for-in`",
        "Observer, Iterator và Strategy bắt buộc dùng `factory`",
        "Chỉ dùng để đọc dữ liệu từ bàn phím"
      ],
      "answer": 0,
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
        "`extends`: kế thừa đơn 1 lớp cha; `implements`: triển khai 1 hoặc nhiều giao diện (bắt buộc viết lại các phương thức); `with`: nhúng tính năng từ 1 hoặc nhiều mixin",
        "`extends` dùng cho mixin; `with` dùng cho lớp cha; `implements` dùng cho extension",
        "Cả ba từ khóa đều hoàn toàn thay thế cho nhau được",
        "`with` chỉ cho phép dùng tối đa 1 mixin còn `extends` cho phép kế thừa nhiều lớp cha"
      ],
      "answer": 0,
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
        "Lớp con có thể tái sử dụng, mở rộng hoặc ghi đè phương thức của lớp cha",
        "Dart chỉ hỗ trợ kế thừa đơn (một lớp con kế thừa từ một lớp cha duy nhất)",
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
        "Cho phép xử lý các đối tượng thuộc các lớp con khác nhau thông qua cùng một giao diện hoặc kiểu lớp cha",
        "Được triển khai trong Dart thông qua ghi đè phương thức (`@override`) và phương thức trừu tượng",
        "Cho phép lớp con thay đổi hành vi phương thức mà không cần sửa mã nguồn lớp cha",
        "Bắt buộc mọi lớp con phải đổi tên phương thức khác hoàn toàn với lớp cha"
      ],
      "answer": [
        0,
        1,
        2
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
        "Có thể chứa các phương thức trừu tượng (không có phần thân hàm)",
        "Buộc các lớp con cụ thể kế thừa nó phải triển khai các phương thức trừu tượng",
        "Giúp ẩn chi tiết cụ thể và định nghĩa giao diện chung dễ bảo trì"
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
        "Bất kỳ lớp nào trong Dart cũng có thể đóng vai trò giao diện khi lớp khác dùng `implements`",
        "Lớp triển khai sử dụng từ khóa `implements` và `@override` các phương thức của giao diện",
        "Lớp con dùng `implements` sẽ tự động kế thừa sẵn phần thân hàm mà không cần viết lại"
      ],
      "answer": [
        0,
        1,
        2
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
        "Chia sẻ phương thức và thuộc tính giữa các lớp mà không cần sử dụng kế thừa",
        "Sử dụng từ khóa `mixin` để khai báo và từ khóa `with` để gắn vào lớp",
        "Một lớp có thể kết hợp nhiều mixin cùng lúc (vd `class Duck with Swimmable, Flyable`)",
        "Tránh việc tạo ra cấu trúc phân cấp kế thừa quá phức tạp"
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
        "Extension methods thêm phương thức mới cho lớp có sẵn mà không cần sửa mã gốc hay kế thừa",
        "Phương thức mở rộng được gọi trực tiếp trên đối tượng giống phương thức bình thường (vd `original.reverse()`)",
        "Toán tử cascade (`..`) cho phép gọi nhiều phương thức hoặc gán nhiều thuộc tính trên cùng một đối tượng mà không lặp lại tên biến",
        "Toán tử cascade (`..`) chỉ dùng được cho số nguyên `int`"
      ],
      "answer": [
        0,
        1,
        2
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
        "Hàm tạo riêng tư (Private Constructor như `_internal()`) ngăn tạo thể hiện mới từ bên ngoài",
        "Thuộc tính `static final` (như `_instance`) lưu trữ thể hiện duy nhất",
        "Phương thức truy cập toàn cục — thường là `factory` constructor trả về `_instance`",
        "Khai báo lớp bằng từ khóa `abstract` để không ai gọi được"
      ],
      "answer": [
        0,
        1,
        2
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
        "Quản lý cấu hình ứng dụng (AppConfig)",
        "Ghi log hệ thống (Logging)",
        "Quản lý kết nối cơ sở dữ liệu (Database) hoặc tài nguyên chia sẻ chung",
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
        "Enum định nghĩa tập hợp hằng số có tên giúp giảm lỗi dùng giá trị không hợp lệ",
        "Enum trong Dart có thể sử dụng trong câu lệnh `switch` và hỗ trợ thêm thuộc tính, phương thức",
        "Helper Class bắt buộc phải khởi tạo bằng `new MathHelper()` mới gọi được phương thức `static`"
      ],
      "answer": [
        0,
        1,
        2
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
        "Generic Class dùng kiểu tổng quát `<T>` (vd `class Box<T>`) để hoạt động với nhiều kiểu dữ liệu mà không cần viết lặp lớp",
        "Generic thường được ứng dụng rộng rãi trong các cấu trúc dữ liệu như `List`, `Set`, `Map`",
        "Factory Class sử dụng từ khóa `factory` để kiểm soát việc tạo hoặc tái sử dụng thể hiện đối tượng",
        "Generic Class chỉ cho phép sử dụng duy nhất kiểu `String`"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Slide Chương 3 (P88–P91): Generic Class hoạt động với bất kỳ kiểu dữ liệu nào (`int`, `String`, lớp tùy chỉnh...); ba phát biểu đầu đều chính xác.",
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
        "Một luồng dữ liệu phát ra liên tục vô hạn các sự kiện",
        "Một giá trị (hoặc lỗi) sẽ có trong tương lai, dùng để xử lý kết quả của một tác vụ bất đồng bộ",
        "Một hàm đồng bộ chạy tức thì trên console",
        "Một đối tượng dùng để hủy đăng ký lắng nghe Stream"
      ],
      "answer": 1,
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
        "`Stream`",
        "`Future`",
        "`Completer`",
        "`void` đồng bộ"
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
        "Chạy song song mọi hàm đồng bộ cùng lúc",
        "Đợi kết quả của một `Future` — tạm dừng thực thi đoạn mã trong hàm `async` cho đến khi `Future` hoàn thành",
        "Tạo mới một `StreamController`",
        "Hủy bỏ ngay lập tức một `Future` đang chạy"
      ],
      "answer": 1,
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
        "Khi cần tạo một `Future` và chủ động hoàn thành nó sau này (hữu ích khi tạo `Future` từ mã không phải bất đồng bộ)",
        "Khi muốn thiết lập thời gian timeout cho `Future`",
        "Khi muốn chuyển `Stream` thành `List`",
        "Khi muốn xóa sạch toàn bộ dữ liệu trong `StreamController`"
      ],
      "answer": 0,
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
        "`.success()` và `.fail()`",
        "`.then()` và `.catchError()`",
        "`.listen()` và `.onError()`",
        "`.yield()` và `.close()`"
      ],
      "answer": 1,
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
        "Trả về `'OK'` sớm hơn dự kiến",
        "Trả về chuỗi rỗng `''`",
        "Tác vụ bị hủy chờ và ném ra ngoại lệ `TimeoutException`",
        "Chương trình tự động kéo dài timeout lên 5 giây"
      ],
      "answer": 2,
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
        "`Future` đại diện cho một giá trị đơn lẻ trong tương lai, còn `Stream` đại diện cho một chuỗi nhiều sự kiện/dữ liệu phát ra liên tục theo thời gian",
        "`Stream` chỉ trả về tối đa 1 giá trị, còn `Future` trả về nhiều giá trị",
        "`Stream` là đồng bộ còn `Future` là bất đồng bộ",
        "Hai khái niệm này hoàn toàn giống nhau"
      ],
      "answer": 0,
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
        "Compiler → Future → Main",
        "Generator → Stream → Subscribers (sinks)",
        "Controller → Timeout → CatchError",
        "Client → Server → Database"
      ],
      "answer": 1,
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
        "`async` và `return`",
        "`async*` và `yield`",
        "`sync` và `emit`",
        "`stream` và `push`"
      ],
      "answer": 1,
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
        "`StreamController<T>`",
        "`StreamSubscription<T>`",
        "`Future<T>`",
        "`Completer<T>`"
      ],
      "answer": 1,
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
        "`Stream.fromIterable([1, 2, 3, 4, 5])`",
        "`Stream.periodic([1, 2, 3, 4, 5])`",
        "`Stream.value([1, 2, 3, 4, 5])` (phát từng số nguyên riêng lẻ)",
        "`Stream.empty([1, 2, 3, 4, 5])`"
      ],
      "answer": 0,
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
        "Phát lần lượt `1, 2, 3, 4, 5` mỗi 1 giây rồi kết thúc",
        "Phát duy nhất số `5` sau 1 giây",
        "Không phát giá trị nào"
      ],
      "answer": 1,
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
        "Stream phát ra số `0` vô hạn lần",
        "Stream rỗng không phát bất kỳ giá trị nào rồi hoàn thành",
        "Stream phát ra lỗi `StateError` ngay khi lắng nghe",
        "Stream phát ra một giá trị `null`"
      ],
      "answer": 1,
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
        "`push()`, `throwError()`, `stop()`",
        "`add()`, `addError()`, `close()`",
        "`yield()`, `catchError()`, `cancel()`",
        "`send()`, `fail()`, `dispose()`"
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
        "`pause()` hủy vĩnh viễn subscription nên `resume()` không chạy được nữa",
        "`pause()` tạm dừng nhận sự kiện từ Stream, và `resume()` tiếp tục nhận lại các sự kiện sau đó",
        "`pause()` đóng luôn `StreamController`",
        "`resume()` phát lại từ đầu tất cả các giá trị đã in trước đó"
      ],
      "answer": 1,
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
        "`controller.stream.toList()`",
        "`controller.stream.take(2)`",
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
        "Chỉ `sub1` nhận được `10, 20`, còn `sub2` không nhận được gì",
        "Cả `sub1` và `sub2` đều nhận đủ `10`, `20` và cả hai đều kích hoạt `onDone` khi `controller.close()`",
        "`sub1` nhận `10`, `sub2` nhận `20` (chia đôi dữ liệu)",
        "Chương trình ném lỗi vì không thể có 2 subscriber"
      ],
      "answer": 1,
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
        "Ngay sau khi nhận phần tử đầu tiên",
        "Khi Stream đã phát xong tất cả dữ liệu và kết thúc (đóng)",
        "Chỉ khi có lỗi `addError` xảy ra",
        "Khi gọi `subscription.pause()`"
      ],
      "answer": 1,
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
        "Tránh treo/đơ ứng dụng khi xử lý tác vụ tốn thời gian (tải mạng, đọc/ghi tệp)",
        "Cải thiện trải nghiệm người dùng (ứng dụng tiếp tục phản hồi khi chờ kết quả)",
        "Quản lý tác vụ phức tạp từ nhiều sự kiện/nguồn dữ liệu hiệu quả"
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
        "`Future`, `async`, `await`",
        "`Stream` và `StreamSubscription`",
        "`Completer`",
        "`Mixin` và `Extension`"
      ],
      "answer": [
        0,
        1,
        2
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
        "Tạo `Future` bằng `Future.delayed`, `Future.value` hoặc định nghĩa hàm `async` trả về `Future`",
        "Xử lý bằng `async` / `await` kết hợp khối `try-catch`",
        "Xử lý bằng chuỗi `.then()` (thành công) và `.catchError()` (xử lý lỗi)",
        "Đọc kết quả trực tiếp từ `Future` bằng toán tử chỉ số `myFuture[0]`"
      ],
      "answer": [
        0,
        1,
        2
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
        "Timeout là khoảng thời gian tối đa một tác vụ bất đồng bộ được phép mất để hoàn thành",
        "Thiết lập bằng phương thức `.timeout(Duration(...))` trên đối tượng `Future`",
        "Nếu vượt quá thời gian chỉ định, tác vụ bị hủy chờ và ném ra ngoại lệ `TimeoutException`",
        "Có thể bắt `TimeoutException` bằng khối `try-catch` bọc quanh lệnh `await`"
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
        "`Stream.periodic` (phát giá trị theo chu kỳ định kỳ)",
        "`StreamController` (tạo Stream tùy chỉnh)",
        "`Stream.value` (một giá trị duy nhất) và `Stream.empty` (luồng rỗng)"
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
        "Có thể điều khiển `StreamSubscription` bằng `pause()`, `resume()` và `cancel()`",
        "Hàm `.listen()` chỉ nhận duy nhất callback dữ liệu, không hỗ trợ xử lý lỗi hay kết thúc"
      ],
      "answer": [
        0,
        1,
        2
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
        "Thuộc thư viện `dart:async`",
        "Cho phép tạo Stream tùy chỉnh và chủ động phát sự kiện từ mã nguồn",
        "Cung cấp thuộc tính `.stream` để lắng nghe, `.add()` để thêm dữ liệu, `.addError()` để phát lỗi và `.close()` để kết thúc",
        "Không thể phát lỗi vào Stream khi dùng `StreamController`"
      ],
      "answer": [
        0,
        1,
        2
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
        "Chuyển Stream từ `StreamController` sang dạng nhiều người nghe bằng `.asBroadcastStream()`",
        "Mỗi Subscriber trên Broadcast Stream đều nhận được các sự kiện được phát ra và callback `onDone` khi đóng",
        "Không thể hủy đăng ký lắng nghe của một Subscriber sau khi đã gọi `.listen()`"
      ],
      "answer": [
        0,
        1,
        2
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
        "Từ khóa `async*` đánh dấu hàm là bộ sinh luồng bất đồng bộ (async generator)",
        "Từ khóa `yield i;` phát từng giá trị `i` ra Stream sau mỗi lần `await Future.delayed(...)`",
        "Hàm trả về kiểu `Stream<int>`",
        "Nếu thay `yield i;` bằng `return i;` thì vẫn phát được cả 5 số từ 1 đến 5 bình thường"
      ],
      "answer": [
        0,
        1,
        2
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
      "id": "c9_35",
      "cat": "c8",
      "question": "Khác biệt kiến trúc CỐT TỬ về cơ chế dựng giao diện (UI Rendering) giữa Flutter và React Native là gì?",
      "options": [
        "Flutter chạy bên trong WebView, còn React Native chạy mã máy native",
        "React Native sử dụng JavaScript Bridge để điều khiển các widget Native của hệ điều hành, trong khi Flutter sở hữu engine đồ họa riêng (Skia/Impeller) tự vẽ trực tiếp từng pixel lên canvas mà không dùng Bridge",
        "Flutter chỉ hỗ trợ nền tảng Web, còn React Native chỉ chạy trên Android",
        "React Native không dùng JavaScript mà dùng ngôn ngữ Dart"
      ],
      "answer": 1,
      "explain": "React Native phải gửi dữ liệu JSON qua tầng JavaScript Bridge trung gian để yêu cầu các widget Native của HĐH vẽ giao diện (gây nghẽn cổ chai khi scroll nhanh). Ngược lại, Flutter mang theo engine đồ họa riêng (Skia hoặc Impeller) tự vẽ thẳng lên Canvas ở tầng mã máy, loại bỏ hoàn toàn Bridge và đạt độ mượt mà cao.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c9_m2",
      "cat": "c8",
      "question": "Những phát biểu nào sau đây ĐÚNG về cơ chế biên dịch JIT và AOT trong hệ sinh thái Flutter?",
      "options": [
        "JIT (Just-In-Time) được kích hoạt trong chế độ Debug để cung cấp khả năng Stateful Hot Reload và Hot Restart tức thì",
        "AOT (Ahead-Of-Time) được dùng trong chế độ Release để biên dịch mã nguồn Dart trực tiếp thành mã máy ARM/x86 gốc",
        "Ứng dụng biên dịch bằng AOT trong chế độ Release có tốc độ khởi động nhanh hơn và kích thước tối ưu hơn hẳn bản Debug JIT",
        "Chế độ Release vẫn giữ lại toàn bộ Dart VM service và cho phép kết nối DevTools để Hot Reload từ xa"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "JIT dùng cho Debug hỗ trợ Hot Reload; AOT dùng cho Release biên dịch trực tiếp ra mã nhị phân ARM/x86 cho hiệu năng cao nhất. Trong Release mode, toàn bộ VM debugging services và JIT compiler bị vô hiệu hóa hoàn toàn, không thể Hot Reload.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c9_t1",
      "cat": "c8",
      "question": "Kiến trúc tổng thể của Flutter được tổ chức theo 3 tầng (Layers) từ trên xuống dưới gồm những tầng nào?",
      "options": [
        "Framework (Dart) -> Engine (C/C++, Skia/Impeller, Dart VM) -> Embedder (Mã nhúng riêng của Android/iOS/Desktop)",
        "HTML/CSS -> JavaScript Bridge -> Native OEM Views",
        "Database -> Controller -> View",
        "JVM -> Dalvik -> Kernel"
      ],
      "answer": 0,
      "explain": "Flutter gồm 3 tầng phân cấp rõ ràng: (1) Framework viết bằng Dart (Widgets, Material, Cupertino, Rendering); (2) Engine viết bằng C/C++ (đồ họa Skia/Impeller, Dart Runtime, Text layout); (3) Embedder giao tiếp trực tiếp với từng hệ điều hành đích.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c9_t2",
      "cat": "c8",
      "question": "Sự khác biệt bản chất nhất về cơ chế dựng giao diện (UI Rendering) giúp Flutter đạt độ nhất quán giao diện cao và mượt mà 60–120 FPS so với React Native là gì?",
      "options": [
        "Flutter sử dụng HTML và CSS bên trong WebView ẩn",
        "Flutter tự sở hữu Engine đồ họa riêng (Skia / Impeller) để vẽ trực tiếp từng điểm ảnh lên Canvas của màn hình mà KHÔNG phụ thuộc vào các Native UI Components qua cầu nối JS Bridge",
        "Flutter dịch tự động mã nguồn Dart sang mã React JavaScript",
        "Flutter ép hệ điều hành tải thêm trình duyệt Chrome nhúng sẵn"
      ],
      "answer": 1,
      "explain": "React Native (kiến trúc Bridge truyền thống) phải chuyển dữ liệu qua JS Bridge để điều khiển Native OEM Views. Flutter bỏ qua tầng OEM Widgets, tự vẽ 100% giao diện trực tiếp lên Skia/Impeller Canvas nên giao diện đồng nhất trên mọi phiên bản Android/iOS.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c9_t3",
      "cat": "c8",
      "question": "Trong Flutter, **Platform Channels** (như `MethodChannel`, `EventChannel`) được sử dụng để giải quyết bài toán gì?",
      "options": [
        "Truyền dữ liệu giữa hai Widget con trong cùng màn hình",
        "Cho phép mã nguồn Dart giao tiếp bất đồng bộ hai chiều với mã Native của hệ điều hành (Kotlin/Java trên Android, Swift/Obj-C trên iOS) để gọi phần cứng hoặc SDK gốc",
        "Tăng tốc độ tải trang web trên Internet",
        "Biên dịch code Flutter sang mã WebAssembly"
      ],
      "answer": 1,
      "explain": "Khi cần dùng cảm biến, Bluetooth, camera chuyên sâu hoặc SDK thanh toán của riêng Android/iOS chưa có plugin sẵn, Flutter dùng Platform Channels gửi nhận thông điệp giữa Dart và tầng Native.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c9_t4",
      "cat": "c8",
      "question": "Phân biệt chính xác hai cơ chế phát triển nhanh trên Flutter: **Stateful Hot Reload** và **Hot Restart**?",
      "options": [
        "Hot Reload nạp code mới vào Dart VM trong chưa tới 1 giây và GIỮ NGUYÊN State hiện tại của ứng dụng; Hot Restart khởi động lại toàn bộ ứng dụng từ `main()` và ĐẶT LẠI (mất) toàn bộ State về ban đầu",
        "Hot Reload làm mất toàn bộ dữ liệu đang nhập trên màn hình",
        "Hot Restart hoạt động ngay cả trên file APK/IPA bản Release ngoài thực tế",
        "Không có sự khác biệt nào giữa hai thao tác này"
      ],
      "answer": 0,
      "explain": "Hot Reload (nhờ JIT compiler ở Debug mode) chỉ tiêm mã nguồn cập nhật vào Dart VM và gọi lại `build()`, giữ nguyên trạng thái đang chạy (State). Khi sửa biến toàn cục, sửa `main()` hoặc `initState()`, lập trình viên cần dùng Hot Restart.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c9_t6",
      "cat": "c8",
      "question": "Những tầng thành phần nào sau đây nằm trong **Tầng Framework (viết bằng ngôn ngữ Dart)** của kiến trúc Flutter?",
      "options": [
        "Thư viện thiết kế Material Design và Cupertino (iOS style)",
        "Hệ thống Widgets, Gestures (cử chỉ) và Animation",
        "Tầng Rendering (quản lý bố cục, cây RenderObject)",
        "Bộ máy đồ họa C++ Skia / Impeller và Dart VM"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Material, Cupertino, Widgets, Animation, Gestures, Rendering và Foundation đều thuộc tầng **Framework (Dart)**. Còn Skia/Impeller và Dart VM (C/C++) nằm ở tầng **Engine** bên dưới.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c9_k1",
      "cat": "c8",
      "question": "So với cách sử dụng `ListView(children: [...])`, tại sao `ListView.builder` lại được coi là giải pháp tiêu chuẩn về kỹ thuật hiệu năng cho danh sách lớn?",
      "options": [
        "Áp dụng cơ chế Lazy Rendering (chỉ khởi tạo, layout và vẽ các phần tử đang nằm trong khung nhìn Viewport, đồng thời tái sử dụng/thu hồi khi cuộn qua)",
        "Tự động tải trước toàn bộ dữ liệu từ server ngay khi mở app",
        "Tự động nén kích thước mọi hình ảnh trong danh sách",
        "Chuyển toàn bộ giao diện danh sách sang chạy trên WebView"
      ],
      "answer": [
        0
      ],
      "explain": "`ListView(children: [...])` dựng đồng loạt toàn bộ nghìn widget trong RAM ngay lập tức gây giật lag/OOM; `ListView.builder` áp dụng Lazy Rendering nên mức tiêu thụ bộ nhớ giữ ổn định bất kể danh sách dài bao nhiêu.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c9_fl_m1",
      "cat": "c8",
      "question": "Kiến trúc 3 tầng của Flutter (`Framework`, `Engine`, `Embedder`) có những đặc điểm nào sau đây?",
      "options": [
        "Tầng `Framework` viết bằng Dart, cung cấp Widgets, Material, Cupertino, Animation và Gestures",
        "Tầng `Engine` viết bằng C/C++, chứa bộ máy đồ họa Skia/Impeller và Dart VM Runtime",
        "Tầng `Embedder` là lớp nhúng riêng theo từng hệ điều hành (Android, iOS, Desktop, Web) cấp Canvas và vòng lặp sự kiện",
        "Tầng `Framework` dịch toàn bộ giao diện thành các thẻ HTML/CSS chạy bên trong WebView"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Flutter gồm 3 tầng: Framework (Dart) -> Engine (C/C++ Skia/Impeller + Dart VM) -> Embedder (Platform-specific). Flutter không chạy giao diện trên WebView.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c9_fl_m2",
      "cat": "c8",
      "question": "Những đặc điểm kỹ thuật nào giải thích tại sao Flutter đạt hiệu năng cao (60–120 FPS) và đồng nhất giao diện trên nhiều hệ điều hành?",
      "options": [
        "Tự vẽ trực tiếp từng điểm ảnh lên Canvas bằng Engine đồ họa riêng (Skia/Impeller) thay vì phụ thuộc vào OEM Native Views",
        "Không phải đi qua cầu nối tuần tự hóa JSON (JS Bridge) mỗi khi cập nhật giao diện",
        "Khi phát hành (Release), mã nguồn Dart được biên dịch AOT trực tiếp sang mã máy nhị phân gốc của thiết bị",
        "Bắt buộc phải tải lại toàn bộ giao diện từ máy chủ đám mây mỗi lần mở màn hình"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Flutter tự vẽ lên Canvas qua Skia/Impeller (bỏ qua JS Bridge và OEM Widgets) kết hợp biên dịch AOT ra mã máy gốc ở chế độ Release.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c9_fl_m3",
      "cat": "c8",
      "question": "Trong kiến trúc Flutter, `Platform Channels` (`MethodChannel`, `EventChannel`) có những đặc điểm nào sau đây?",
      "options": [
        "Cho phép mã Dart giao tiếp hai chiều với mã Native (Kotlin/Java trên Android, Swift/Obj-C trên iOS)",
        "Hoạt động theo cơ chế truyền thông điệp bất đồng bộ để không chặn luồng giao diện UI",
        "Được sử dụng khi cần truy cập cảm biến, phần cứng hoặc SDK gốc của hệ điều hành mà Dart chưa hỗ trợ trực tiếp",
        "Chỉ hỗ trợ duy nhất hệ điều hành Android, không chạy được trên iOS"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Platform Channels là cầu nối truyền thông điệp bất đồng bộ giữa Dart và Native (cả Android lẫn iOS) để khai thác tính năng phần cứng/SDK gốc.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_1",
      "cat": "c9",
      "question": "Trong kiến trúc dựng hình (Rendering Pipeline) của Flutter, hệ thống tổ chức giao diện dựa trên 3 cây (Three Trees) nào sau đây?",
      "options": [
        "Source Tree, Binary Tree và DOM Tree",
        "Widget Tree (cấu hình bất biến), Element Tree (quản lý vòng đời) và RenderObject Tree (vẽ và tính toán layout)",
        "HTML Tree, CSS Tree và Virtual DOM Tree",
        "Activity Tree, Fragment Tree và View Tree"
      ],
      "answer": 1,
      "explain": "Flutter sử dụng 3 cây đồng bộ: (1) Widget Tree: Cực nhẹ, bất biến (immutable), chứa cấu hình UI; (2) Element Tree: Cầu nối quản lý vòng đời và giữ trạng thái (State); (3) RenderObject Tree: Đối tượng nặng chịu trách nhiệm tính toán kích thước (Layout/Constraints) và vẽ trực tiếp lên màn hình (Painting).",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_2",
      "cat": "c9",
      "question": "Sự khác biệt cốt lõi nhất giữa StatelessWidget và StatefulWidget trong Flutter là gì?",
      "options": [
        "StatelessWidget chạy trên CPU, còn StatefulWidget chạy trên GPU",
        "StatelessWidget là bất biến (không lưu giữ trạng thái thay đổi theo thời gian), trong khi StatefulWidget gắn liền với đối tượng State có thể thay đổi dữ liệu và kích hoạt vẽ lại giao diện bằng setState()",
        "StatelessWidget chỉ dùng cho hệ điều hành Android, còn StatefulWidget dùng cho iOS",
        "StatelessWidget có vòng đời phức tạp hơn StatefulWidget"
      ],
      "answer": 1,
      "explain": "StatelessWidget là widget bất biến (immutable), một khi đã build thì không thể tự thay đổi. StatefulWidget gồm 2 phần: chính widget đó (vẫn immutable) và đối tượng State đi kèm (mutable) có thể lưu trữ trạng thái và gọi `setState()` để yêu cầu Flutter build lại giao diện.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_3",
      "cat": "c9",
      "question": "Vòng đời (Lifecycle) chuẩn của một đối tượng State trong StatefulWidget diễn ra theo thứ tự tuần tự nào sau đây?",
      "options": [
        "build() &rarr; initState() &rarr; dispose()",
        "initState() &rarr; didChangeDependencies() &rarr; build() &rarr; didUpdateWidget() &rarr; dispose()",
        "dispose() &rarr; initState() &rarr; build()",
        "initState() &rarr; build() &rarr; didChangeDependencies() &rarr; setState()"
      ],
      "answer": 1,
      "explain": "Vòng đời chuẩn của State: (1) initState(): Khởi tạo 1 lần duy nhất; (2) didChangeDependencies(): Gọi ngay sau initState hoặc khi InheritedWidget phụ thuộc thay đổi; (3) build(): Vẽ giao diện; (4) didUpdateWidget(): Gọi khi widget cha rebuild và gửi cấu hình mới; (5) dispose(): Giải phóng tài nguyên khi widget bị xóa khỏi cây.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_4",
      "cat": "c9",
      "question": "Phương thức nào trong vòng đời của State CHỈ ĐƯỢC GỌI DUY NHẤT MỘT LẦN khi đối tượng State được tạo và gắn vào cây widget?",
      "options": [
        "build()",
        "initState()",
        "didChangeDependencies()",
        "setState()"
      ],
      "answer": 1,
      "explain": "Phương thức `initState()` chỉ được gọi đúng 1 lần khi đối tượng State được khởi tạo và chèn vào cây Element. Đây là nơi lý tưởng để khởi tạo controller, đăng ký Stream/Timer hoặc nạp dữ liệu ban đầu.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_5",
      "cat": "c9",
      "question": "Để tránh hiện tượng rò rỉ bộ nhớ (Memory Leak), các tác vụ hủy bỏ StreamSubscription, Timer hoặc giải phóng TextEditingController bắt buộc phải thực hiện trong phương thức nào?",
      "options": [
        "initState()",
        "build()",
        "dispose()",
        "didChangeDependencies()"
      ],
      "answer": 2,
      "explain": "Phương thức `dispose()` được gọi khi đối tượng State bị loại bỏ vĩnh viễn khỏi cây widget. Lập trình viên bắt buộc phải gọi `.cancel()` hoặc `.dispose()` cho các Controller, Animation, Timer để giải phóng tài nguyên.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_6",
      "cat": "c9",
      "question": "Quy ước về trục chính (Main Axis) và trục phụ (Cross Axis) bên trong widget Row và Column là như thế nào?",
      "options": [
        "Cả Row và Column đều có Main Axis là chiều dọc",
        "Row có Main Axis là chiều ngang (Horizontal), Cross Axis là chiều dọc (Vertical); Column có Main Axis là chiều dọc (Vertical), Cross Axis là chiều ngang (Horizontal)",
        "Row có Main Axis là chiều dọc, Cross Axis là chiều ngang",
        "Trục của Row và Column hoàn toàn do người dùng tự đặt tên"
      ],
      "answer": 1,
      "explain": "Theo quy ước Flutter: Row sắp xếp theo chiều ngang nên Main Axis là Horizontal, Cross Axis là Vertical. Column sắp xếp theo chiều dọc nên Main Axis là Vertical, Cross Axis là Horizontal.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_7",
      "cat": "c9",
      "question": "Widget nào được sử dụng để bao bọc một widget con bên trong Row hoặc Column nhằm ÉP widget con đó giãn nở chiếm trọn toàn bộ phần không gian còn trống dọc theo trục chính?",
      "options": [
        "Container",
        "Expanded",
        "SizedBox",
        "Padding"
      ],
      "answer": 1,
      "explain": "Widget `Expanded` (với mặc định `flex: 1` và `fit: FlexFit.tight`) ép widget con bên trong nó phải co giãn để chiếm hết toàn bộ khoảng không gian còn lại của Row hoặc Column dọc theo Main Axis.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_8",
      "cat": "c9",
      "question": "Điểm khác biệt quan trọng nhất giữa widget Flexible và widget Expanded là gì?",
      "options": [
        "Expanded chỉ dùng trong Row, còn Flexible chỉ dùng trong Column",
        "Flexible có thuộc tính fit: FlexFit.loose cho phép widget con giữ kích thước tự nhiên nếu nó nhỏ hơn không gian cho phép, trong khi Expanded ép buộc widget con phải giãn nở tối đa (FlexFit.tight)",
        "Flexible là một widget hoạt ảnh, còn Expanded là widget cố định",
        "Không có sự khác biệt nào giữa Flexible và Expanded"
      ],
      "answer": 1,
      "explain": "Thực chất `Expanded` là một lớp con kế thừa từ `Flexible` với thuộc tính cố định `fit: FlexFit.tight`. Ngược lại, `Flexible` cho phép thiết lập `fit: FlexFit.loose`, nghĩa là widget con có thể nhỏ hơn không gian được chia mà không bị ép giãn hết cỡ.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_9",
      "cat": "c9",
      "question": "Lỗi giao diện kinh điển xuất hiện dải sọc vàng đen cảnh báo 'RenderFlex overflowed by ... pixels' trong Flutter thường xảy ra do nguyên nhân nào và xử lý bằng cách nào?",
      "options": [
        "Do màn hình bị hỏng phần cứng; cần khởi động lại máy",
        "Do tổng kích thước các widget con vượt quá không gian hiển thị của Row hoặc Column; khắc phục bằng cách bọc widget con trong Expanded hoặc bọc toàn bộ khung chứa bằng SingleChildScrollView",
        "Do chưa import thư viện dart:math",
        "Do widget chưa được gắn key định danh"
      ],
      "answer": 1,
      "explain": "Lỗi 'RenderFlex overflowed' (sọc vàng đen) xảy ra khi nội dung con trong Row/Column vượt quá kích thước vật lý của màn hình (hoặc khi bàn phím ảo xuất hiện đẩy khung lên). Cách giải quyết chuẩn là bọc bằng `SingleChildScrollView` (cho phép cuộn) hoặc bọc các phần tử co giãn bằng `Expanded`.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_10",
      "cat": "c9",
      "question": "Cặp widget nào trong Flutter cho phép lập trình viên xếp chồng các widget lên nhau theo chiều sâu không gian (trục Z) và ghim vị trí tuyệt đối (top, bottom, left, right)?",
      "options": [
        "Row và Column",
        "Stack và Positioned",
        "ListView và GridView",
        "Flex và Spacer"
      ],
      "answer": 1,
      "explain": "Widget `Stack` cho phép các phần tử con xếp chồng lên nhau theo chiều sâu (Z-index). Để định vị tuyệt đối một phần tử con trong Stack (như cách mép trên 10px, mép phải 15px), ta dùng widget `Positioned` bọc ngoài phần tử đó.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_11",
      "cat": "c9",
      "question": "Trong thiết kế giao diện đa nền tảng Responsive & Adaptive, sự khác biệt giữa MediaQuery.of(context) và LayoutBuilder là gì?",
      "options": [
        "MediaQuery dùng cho di động, còn LayoutBuilder dùng cho web",
        "MediaQuery cung cấp kích thước toàn màn hình thiết bị và hướng xoay (Orientation); trong khi LayoutBuilder cung cấp BoxConstraints (kích thước tối đa/tối thiểu maxWidth, maxHeight) của chính widget cha chứa nó",
        "LayoutBuilder chạy nhanh hơn MediaQuery gấp 10 lần",
        "Cả hai đều trả về thông tin giống nhau tuyệt đối"
      ],
      "answer": 1,
      "explain": "`MediaQuery.of(context)` đọc kích thước tổng thể toàn bộ cửa sổ/màn hình thiết bị. Ngược lại, `LayoutBuilder` đọc `BoxConstraints` của chính khung chứa cha trực tiếp của widget đó (rất hữu ích khi viết custom widget tái sử dụng ở nhiều vị trí có kích thước khác nhau).",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_12",
      "cat": "c9",
      "question": "Thành phần giao diện nền tảng nào trong thư viện Material Design cung cấp sẵn cấu trúc khung chuẩn cho một màn hình (bao gồm AppBar, Drawer, Body, BottomNavigationBar và FloatingActionButton)?",
      "options": [
        "Container",
        "Scaffold",
        "MaterialApp",
        "SafeArea"
      ],
      "answer": 1,
      "explain": "Widget `Scaffold` đóng vai trò là bộ khung kiến trúc tiêu chuẩn cho một màn hình ứng dụng Material Design, cung cấp sẵn các khe cắm (slots) tiện lợi như `appBar`, `body`, `floatingActionButton`, `drawer`, `bottomNavigationBar`...",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_13",
      "cat": "c9",
      "question": "Khi hiển thị danh sách dữ liệu lớn gồm hàng nghìn phần tử, tại sao bắt buộc phải sử dụng ListView.builder thay vì ListView(children: [...])?",
      "options": [
        "Vì ListView.builder hỗ trợ kéo để làm mới (Pull-to-refresh) tự động",
        "Vì ListView(children: [...]) dựng sẵn toàn bộ hàng nghìn widget vào bộ nhớ cùng một lúc gây nghẽn RAM và giật lag, trong khi ListView.builder sử dụng cơ chế Lazy Rendering chỉ dựng và tái sử dụng các phần tử đang hiển thị trên màn hình",
        "Vì ListView thường chỉ hỗ trợ tối đa 10 phần tử",
        "Vì ListView.builder không cần truyền BuildContext"
      ],
      "answer": 1,
      "explain": "`ListView(children: [...])` khởi tạo toàn bộ widget con ngay lập tức dù chúng chưa cuộn tới. Ngược lại, `ListView.builder` dùng cơ chế Lazy Rendering (dựng lười): chỉ cấp phát và vẽ những item đang hiển thị trong viewport, giúp ứng dụng mượt mà 60fps và tiết kiệm tối đa bộ nhớ RAM.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_14",
      "cat": "c9",
      "question": "Trong xử lý biểu mẫu (Form) của Flutter, đối tượng nào được gắn vào thuộc tính key của widget Form để cho phép kiểm tra tính hợp lệ (Validation) và lưu trạng thái toàn bộ các trường nhập liệu?",
      "options": [
        "TextEditingController",
        "GlobalKey<FormState>",
        "FocusNode",
        "ValueNotifier<String>"
      ],
      "answer": 1,
      "explain": "Để quản lý trạng thái của Form, ta khởi tạo `final _formKey = GlobalKey<FormState>();` và truyền vào `Form(key: _formKey, ...)`. Khi người dùng bấm nút Gửi, ta gọi `if (_formKey.currentState!.validate())` để kích hoạt hàm validator của tất cả các ô nhập liệu.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_15",
      "cat": "c9",
      "question": "Trong widget TextFormField, thuộc tính nào nhận vào một hàm callback để kiểm tra dữ liệu người dùng nhập vào có hợp lệ hay không (trả về chuỗi thông báo lỗi hoặc null nếu hợp lệ)?",
      "options": [
        "onChanged",
        "validator",
        "controller",
        "onSaved"
      ],
      "answer": 1,
      "explain": "Thuộc tính `validator: (value) { if (value == null || value.isEmpty) return 'Vui lòng nhập dữ liệu'; return null; }` được dùng để kiểm tra tính hợp lệ. Trả về `null` nghĩa là dữ liệu hợp lệ, trả về chuỗi `String` sẽ hiển thị cảnh báo lỗi màu đỏ.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_16",
      "cat": "c9",
      "question": "Để theo dõi sự thay đổi ký tự theo thời gian thực, đọc giá trị hiện tại hoặc thiết lập nội dung văn bản mặc định cho ô nhập liệu trong Flutter, ta sử dụng lớp tiện ích nào?",
      "options": [
        "FocusNode",
        "TextEditingController",
        "InputDecoration",
        "ScrollController"
      ],
      "answer": 1,
      "explain": "Lớp `TextEditingController` cho phép đọc giá trị qua `_controller.text`, thay đổi nội dung bằng code `_controller.text = 'Mới'`, và bắt buộc phải giải phóng trong `dispose()` bằng `_controller.dispose()`.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_17",
      "cat": "c9",
      "question": "Điểm khác biệt quan trọng giữa GestureDetector và InkWell khi bắt sự kiện tương tác chạm (onTap) của người dùng là gì?",
      "options": [
        "GestureDetector chỉ bắt được sự kiện vuốt ngang",
        "Cả hai đều bắt được cử chỉ chạm, nhưng InkWell bổ sung hiệu ứng sóng gợn đồ họa (Material Ink Splash Ripple) và yêu cầu phải có một widget Material làm tổ tiên, trong khi GestureDetector không có hiệu ứng đồ họa này",
        "InkWell chỉ chạy được trên hệ điều hành iOS",
        "GestureDetector bắt buộc phải bọc trong widget Scaffold"
      ],
      "answer": 1,
      "explain": "`GestureDetector` bắt rất nhiều cử chỉ đa dạng (tap, double tap, long press, drag, scale) nhưng không có hiệu ứng thị giác. `InkWell` tạo ra hiệu ứng sóng gợn (ripple effect) theo chuẩn Material Design, và cần tổ tiên có `Material` để hiển thị vết mực lan tỏa.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_18",
      "cat": "c9",
      "question": "Các widget hoạt ảnh ngầm định (Implicit Animations) có sẵn trong Flutter như AnimatedContainer, AnimatedOpacity, AnimatedAlign có ưu điểm gì nổi bật?",
      "options": [
        "Không bao giờ làm tiêu tốn chu kỳ GPU",
        "Lập trình viên không cần tự khởi tạo và quản lý AnimationController hay TickerProvider; Flutter tự động tạo hiệu ứng chuyển tiếp mượt mà mỗi khi thuộc tính (như kích thước, màu sắc, độ mờ) thay đổi trong setState()",
        "Chỉ có thể chạy hoạt ảnh đúng 1 lần duy nhất khi ứng dụng mở lên",
        "Bắt buộc phải viết mã nhị phân C++"
      ],
      "answer": 1,
      "explain": "Implicit Animations cực kỳ dễ dùng: chỉ cần thay đổi giá trị thuộc tính (ví dụ chiều rộng từ 100 thành 200 trong `AnimatedContainer`) kèm theo tham số `duration: Duration(milliseconds: 300)`, Flutter sẽ tự động nội suy chuyển đổi mượt mà mà không cần tạo `AnimationController` thủ công.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_19",
      "cat": "c9",
      "question": "Trong điều hướng màn hình (Navigation) cơ bản của Flutter, câu lệnh nào được dùng để đẩy một màn hình mới (Route) vào đỉnh của ngăn xếp (Navigation Stack)?",
      "options": [
        "Navigator.pop(context)",
        "Navigator.push(context, MaterialPageRoute(builder: (context) => NextScreen()))",
        "Navigator.replace(context)",
        "Navigator.clear(context)"
      ],
      "answer": 1,
      "explain": "Để chuyển đến màn hình mới, Flutter sử dụng mô hình ngăn xếp (LIFO Stack). `Navigator.push()` sẽ đẩy màn hình mới lên đỉnh ngăn xếp che phủ màn hình cũ.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_20",
      "cat": "c9",
      "question": "Để đóng màn hình hiện tại và quay trở về màn hình trước đó, đồng thời có thể truyền kết quả trả về (result) cho màn hình trước, lệnh nào là ĐÚNG?",
      "options": [
        "Navigator.push(context)",
        "Navigator.pop(context, [result])",
        "Navigator.remove(context)",
        "Navigator.exit(context)"
      ],
      "answer": 1,
      "explain": "`Navigator.pop(context, result)` rút màn hình ở đỉnh ngăn xếp ra khỏi stack, đóng màn hình đó lại và gửi kết quả `result` về cho lời gọi `await Navigator.push()` ở màn hình trước.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_21",
      "cat": "c9",
      "question": "Phương thức điều hướng nào thường được sử dụng khi chuyển từ màn hình Splash (chờ khởi động) hoặc màn hình Đăng nhập sang màn hình Trang chủ (Home) để người dùng KHÔNG THỂ bấm nút Back quay lại màn hình trước?",
      "options": [
        "Navigator.push()",
        "Navigator.pushReplacement()",
        "Navigator.canPop()",
        "Navigator.maybePop()"
      ],
      "answer": 1,
      "explain": "`Navigator.pushReplacement()` sẽ gỡ bỏ màn hình hiện tại và thay thế nó bằng màn hình mới trên đỉnh ngăn xếp, ngăn người dùng bấm phím Back quay lại màn hình Splash/Login.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_22",
      "cat": "c9",
      "question": "Để bảo vệ nội dung hiển thị của ứng dụng không bị che khuất bởi tai thỏ (Notch), camera đục lỗ hoặc thanh điều hướng hệ thống ở đáy màn hình, ta bọc widget trong thành phần nào?",
      "options": [
        "Container",
        "SafeArea",
        "Center",
        "Card"
      ],
      "answer": 1,
      "explain": "Widget `SafeArea` tự động chèn khoảng đệm (padding) thích hợp dựa trên hệ điều hành để đảm bảo nội dung UI không bị camera đục lỗ, tai thỏ hay viền bo tròn của thiết bị che lấp.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_24",
      "cat": "c9",
      "question": "Bộ thư viện Cupertino trong Flutter được thiết kế chuyên biệt để mô phỏng ngôn ngữ thiết kế của hệ điều hành nào?",
      "options": [
        "Android của Google",
        "iOS / macOS của Apple",
        "Windows của Microsoft",
        "Ubuntu Linux"
      ],
      "answer": 1,
      "explain": "Thư viện `package:flutter/cupertino.dart` cung cấp các widget (CupertinoButton, CupertinoNavigationBar, CupertinoSwitch...) mô phỏng chuẩn xác phong cách thiết kế Human Interface Guidelines của Apple iOS.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_25",
      "cat": "c9",
      "question": "Thuộc tính mainAxisAlignment và crossAxisAlignment trong Row/Column được dùng để làm gì?",
      "options": [
        "Đặt màu nền cho widget",
        "Căn chỉnh vị trí và phân bổ khoảng cách của các widget con dọc theo trục chính (main) và trục phụ (cross)",
        "Chuyển đổi kiểu dữ liệu của widget",
        "Tự động dịch ngôn ngữ giao diện"
      ],
      "answer": 1,
      "explain": "`mainAxisAlignment` (như center, spaceBetween, spaceAround) điều khiển vị trí dọc theo trục chính; `crossAxisAlignment` (như center, start, stretch) điều khiển căn lề vuông góc với trục chính.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_27",
      "cat": "c9",
      "question": "Widget Spacer() được sử dụng bên trong Row hoặc Column có tác dụng tương đương với đoạn mã nào sau đây?",
      "options": [
        "Container(color: Colors.white)",
        "Expanded(child: SizedBox())",
        "Padding(padding: EdgeInsets.zero)",
        "Align(alignment: Alignment.center)"
      ],
      "answer": 1,
      "explain": "`Spacer(flex: n)` là một widget tiện ích của Flutter, có mã nguồn tương đương với `Expanded(flex: n, child: SizedBox())`, dùng để tạo khoảng trống co giãn đẩy các phần tử khác về hai phía của trục chính.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_30",
      "cat": "c9",
      "question": "Để hiển thị dữ liệu dạng lưới 2 chiều (Grid) với số lượng phần tử rất lớn hoặc vô hạn lấy từ API, widget nào tối ưu bộ nhớ nhất?",
      "options": [
        "GridView.count()",
        "GridView.builder()",
        "Table()",
        "Wrap()"
      ],
      "answer": 1,
      "explain": "Tương tự như `ListView.builder`, `GridView.builder` áp dụng cơ chế Lazy Rendering: chỉ khởi tạo và vẽ những ô lưới (cells) đang nằm trong tầm nhìn của màn hình, ngăn ngừa việc tràn RAM khi tải lưới ảnh lớn.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_32",
      "cat": "c9",
      "question": "Trong Scaffold, nút hành động nổi tròn thường nằm ở góc dưới cùng bên phải màn hình được khai báo qua thuộc tính nào?",
      "options": [
        "appBar",
        "floatingActionButton",
        "bottomNavigationBar",
        "drawer"
      ],
      "answer": 1,
      "explain": "Thuộc tính `floatingActionButton: FloatingActionButton(onPressed: ..., child: Icon(...))` trong `Scaffold` cung cấp nút hành động nổi tiêu chuẩn của Material.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_33",
      "cat": "c9",
      "question": "Để xây dựng thanh điều hướng chuyển đổi tab ở đáy màn hình di động trong Scaffold, widget nào được sử dụng?",
      "options": [
        "TabBarView",
        "BottomNavigationBar",
        "AppBar",
        "Drawer"
      ],
      "answer": 1,
      "explain": "Thuộc tính `bottomNavigationBar: BottomNavigationBar(currentIndex: _idx, onTap: (idx) => setState(...), items: [...])` cung cấp thanh tab điều hướng chuyển đổi màn hình chuẩn ở đáy ứng dụng.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_34",
      "cat": "c9",
      "question": "Trong Scaffold, để tạo menu trượt điều hướng từ mép trái màn hình khi người dùng bấm vào biểu tượng 3 dấu gạch ngang (Hamburger icon), ta dùng thuộc tính nào?",
      "options": [
        "bottomSheet",
        "drawer: Drawer(child: ...)",
        "endDrawer",
        "persistentFooterButtons"
      ],
      "answer": 1,
      "explain": "Thuộc tính `drawer: Drawer(child: ListView(...))` của `Scaffold` tự động tạo icon menu 3 gạch trên AppBar và hỗ trợ cử chỉ vuốt từ mép trái ra để mở thanh menu bên hông.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_38",
      "cat": "c9",
      "question": "Để hiển thị một thanh thông báo thông tin ngắn gọn (Toast/Banner) ở đáy màn hình và tự động biến mất sau vài giây, lệnh chuẩn trong Flutter là gì?",
      "options": [
        "print('Thông báo')",
        "ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('...')))",
        "showDialog(context: context, ...)",
        "Navigator.push()"
      ],
      "answer": 1,
      "explain": "`ScaffoldMessenger.of(context).showSnackBar(SnackBar(...))` là API chuẩn để hiển thị thanh thông báo nổi ở đáy màn hình mà không làm block tương tác của người dùng.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_39",
      "cat": "c9",
      "question": "Để hiển thị một hộp thoại xác nhận (Popup Modal Dialog) yêu cầu người dùng lựa chọn 'Đồng ý' hoặc 'Hủy bỏ', hàm nào được sử dụng?",
      "options": [
        "showModalBottomSheet()",
        "showDialog(context: context, builder: (context) => AlertDialog(...))",
        "Navigator.push()",
        "ScaffoldMessenger.showDialog()"
      ],
      "answer": 1,
      "explain": "`showDialog()` hiển thị một `AlertDialog` đè lên giao diện hiện tại, chặn tương tác nền và trả về kết quả lựa chọn của người dùng khi gọi `Navigator.pop(context, true)`.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_41",
      "cat": "c9",
      "question": "Để truy cập màu sắc chủ đạo, kiểu chữ và cấu hình giao diện chung của ứng dụng từ Theme hệ thống, câu lệnh chuẩn là gì?",
      "options": [
        "Color.of(context)",
        "Theme.of(context).colorScheme / textTheme",
        "MediaQuery.of(context).theme",
        "MaterialApp.getTheme()"
      ],
      "answer": 1,
      "explain": "`Theme.of(context)` sử dụng cơ chế `InheritedWidget` để truy xuất đối tượng `ThemeData` toàn cục, cho phép lấy màu chính `colorScheme.primary`, màu nền `colorScheme.surface`, phông chữ `textTheme.titleLarge`...",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_m1",
      "cat": "c9",
      "question": "Những khẳng định nào sau đây ĐÚNG về kiến trúc Ba cây (Three Trees) cốt lõi của Flutter?",
      "options": [
        "Widget Tree chứa các đối tượng bất biến (Immutable), hoạt động như bản vẽ thiết kế (Blueprint) của giao diện",
        "Element Tree đóng vai trò cầu nối, quản lý vòng đời và lưu trữ trạng thái tại một vị trí xác định trong cây",
        "RenderObject Tree trực tiếp chịu trách nhiệm tính toán hình học (Layout: đo đạc kích thước constraints, xác định tọa độ) và vẽ (Paint) lên màn hình",
        "Mỗi khi gọi hàm setState(), Flutter sẽ phá hủy toàn bộ RenderObject Tree cũ để tạo mới lại từ đầu"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Flutter phân tách rõ ràng 3 cây: Widget Tree (blueprint nhẹ, immutable), Element Tree (cầu nối quản lý lifecycle và state), RenderObject Tree (xử lý layout và paint). Khi `setState()`, Flutter tái sử dụng RenderObject thông qua Element (chỉ cập nhật thông số khi cần), tuyệt đối không hủy và tạo mới lại toàn bộ cây RenderObject.",
      "trap": false,
      "difficulty": "hard",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_m2",
      "cat": "c9",
      "question": "Những trường hợp nào dưới đây sẽ gây ra lỗi sọc vàng đen `RenderFlex Overflow` trong bố cục Flutter?",
      "options": [
        "Đặt một Expanded trực tiếp bên trong một ListView cuộn dọc thông thường không giới hạn kích thước",
        "Đặt một Row chứa một đoạn Text quá dài mà không bọc Text trong Expanded hoặc Flexible",
        "Đặt một ListView cuộn dọc bên trong một Column thông thường mà không bọc ListView trong Expanded hoặc SizedBox cố định",
        "Đặt một SizedBox(width: 50, height: 50) chứa một Container nhỏ bên trong"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "RenderFlex Overflow xảy ra khi con của Row/Column đòi hỏi không gian vượt quá ràng buộc (constraints). `Expanded` trong `ListView` gây lỗi vì ListView có chiều cao vô hạn (unbounded); `Row` chứa `Text` dài gây overflow ngang; `ListView` trong `Column` gây lỗi chiều cao unbounded. Còn `SizedBox` xác định kích thước rõ ràng nên an toàn.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_m3",
      "cat": "c9",
      "question": "Những phương thức nào sau đây thuộc Vòng đời (Lifecycle) chuẩn của đối tượng `State` trong `StatefulWidget`?",
      "options": [
        "initState(): Được gọi đúng 1 lần duy nhất khi State được chèn vào cây Element",
        "didChangeDependencies(): Được gọi ngay sau initState() và mỗi khi InheritedWidget phụ thuộc bị thay đổi",
        "didUpdateWidget(): Được gọi khi Widget cha cấu hình lại và Widget con cần cập nhật theo widget mới cùng runtimeType và key",
        "dispose(): Được gọi khi đối tượng State bị loại bỏ vĩnh viễn khỏi cây để giải phóng Controller, Timer, Stream"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explain": "Cả 4 phương thức trên tạo nên vòng đời hoàn chỉnh của một `State`: `initState()` -> `didChangeDependencies()` -> `build()` -> (khi cha rebuild: `didUpdateWidget()` -> `build()`) -> `deactivate()` -> `dispose()`.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_m4",
      "cat": "c9",
      "question": "Những Widget nào sau đây thuộc nhóm bố cục cho phép sắp xếp các Widget con xếp chồng đè lên nhau theo trục không gian Z?",
      "options": [
        "Stack",
        "Positioned",
        "IndexedStack",
        "Column"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`Stack` xếp chồng các con theo trục Z; `Positioned` căn chỉnh tọa độ tuyệt đối bên trong Stack; `IndexedStack` xếp chồng các con nhưng chỉ hiển thị 1 con theo chỉ số index mà vẫn giữ nguyên state. `Column` xếp các phần tử tuần tự theo chiều dọc Y.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_s1",
      "cat": "c9",
      "question": "Trong thiết kế giao diện `Row` và `Column` của Flutter, thuộc tính nào dùng để căn chỉnh vị trí các Widget con dọc theo trục chính (Main Axis)?",
      "options": [
        "crossAxisAlignment",
        "mainAxisAlignment",
        "textAlign",
        "alignment"
      ],
      "answer": 1,
      "explain": "`mainAxisAlignment` căn chỉnh các phần tử theo trục chính (ngang với `Row`, dọc với `Column`); còn `crossAxisAlignment` căn chỉnh theo trục phụ vuông góc.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_s2",
      "cat": "c9",
      "question": "Khi chỉ cần tạo một khoảng trống kích thước cố định (width/height) hoặc khoảng cách giữa các Widget trong Row/Column mà không cần trang trí màu sắc/viền/bo góc, Widget nào nhẹ và được khuyến nghị dùng hơn `Container`?",
      "options": [
        "SizedBox",
        "Scaffold",
        "Card",
        "Expanded"
      ],
      "answer": 0,
      "explain": "`SizedBox` là widget siêu nhẹ chỉ xử lý kích thước (`width`/`height`) và còn hỗ trợ constructor `const SizedBox(...)` tối ưu hiệu năng; trong khi `Container` nặng hơn do tích hợp nhiều lớp con (Padding, DecoratedBox, Align...).",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_s3",
      "cat": "c9",
      "question": "Trong Flutter, sự khác biệt chính giữa **Implicit Animation** (như `AnimatedContainer`) và **Explicit Animation** (dùng `AnimationController`) là gì?",
      "options": [
        "Implicit Animation tự động nội suy chuyển động khi thay đổi thuộc tính kèm `duration`; còn Explicit Animation cho phép lập trình viên kiểm soát chi tiết tiến trình (start, stop, reverse, repeat) thông qua `AnimationController`",
        "Explicit Animation không bao giờ cần `StatefulWidget`",
        "Implicit Animation chạy mượt hơn vì dùng Isolate",
        "Không có sự khác biệt nào về cách điều khiển"
      ],
      "answer": [
        0
      ],
      "explain": "Implicit Animation đơn giản (chỉ đổi thuộc tính đích + `duration` là tự chạy); Explicit Animation mạnh mẽ hơn khi cần lặp lại vô hạn, đảo ngược hoặc đồng bộ nhiều hoạt ảnh qua `AnimationController` + `Tween`.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_fl_m1",
      "cat": "c9",
      "question": "So sánh `StatelessWidget` và `StatefulWidget` trong Flutter, những phát biểu nào sau đây ĐÚNG?",
      "options": [
        "`StatelessWidget` là bất biến, không lưu giữ trạng thái thay đổi nội bộ và chỉ vẽ lại khi Widget cha truyền dữ liệu mới xuống",
        "`StatefulWidget` tách biệt thành lớp Widget cấu hình bất biến và lớp `State` lưu giữ trạng thái có thể thay đổi theo thời gian",
        "Bên trong lớp `State`, việc gọi `setState()` sẽ thông báo cho Flutter gọi lại `build()` để cập nhật giao diện",
        "`StatelessWidget` cũng có sẵn hàm `initState()` và `setState()` giống hệt `StatefulWidget`"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`StatelessWidget` không có đối tượng `State` nên không có `initState()` hay `setState()`. Chỉ `StatefulWidget` mới có vòng đời `State` để lưu trạng thái động.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_fl_m2",
      "cat": "c9",
      "question": "Trong bố cục không gian của Flutter, `Row` và `Column` có những đặc điểm nào sau đây?",
      "options": [
        "`Row` sắp xếp các phần tử con theo chiều ngang (Main Axis ngang, Cross Axis dọc)",
        "`Column` sắp xếp các phần tử con theo chiều dọc (Main Axis dọc, Cross Axis ngang)",
        "Thuộc tính `mainAxisAlignment` căn chỉnh theo trục chính, còn `crossAxisAlignment` căn chỉnh theo trục phụ",
        "Cả `Row` và `Column` đều tự động sinh thanh cuộn (scroll) khi nội dung vượt quá màn hình"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`Row` có trục chính ngang, `Column` có trục chính dọc. Bản thân `Row`/`Column` KHÔNG hỗ trợ cuộn (muốn cuộn phải bọc `SingleChildScrollView` hoặc dùng `ListView`).",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_fl_m3",
      "cat": "c9",
      "question": "Khi phân chia không gian cho các Widget con trong `Row` hoặc `Column`, `Expanded` và `Flexible` có những đặc điểm nào?",
      "options": [
        "`Expanded` (`FlexFit.tight`) ép Widget con giãn nở chiếm hết phần không gian trống được phân bổ theo tỷ lệ `flex`",
        "`Flexible` (`FlexFit.loose`) cho phép Widget con giữ kích thước nhỏ hơn không gian tối đa được phân bổ nếu nội dung ngắn",
        "Cả hai đều dùng tham số `flex` để chia tỷ lệ không gian còn trống giữa các phần tử anh em",
        "Cả hai có thể đặt trực tiếp làm con của `Container` hoặc `Stack` mà không cần `Row`/`Column`"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`Expanded` (tight) ép chiếm hết phần chia, `Flexible` (loose) cho phép co giãn tự nhiên. Cả hai chỉ được phép nằm trực tiếp bên trong `Row`, `Column` hoặc `Flex`.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_fl_m4",
      "cat": "c9",
      "question": "Về thiết kế Responsive & Adaptive UI trong Flutter, những phát biểu nào sau đây ĐÚNG?",
      "options": [
        "`MediaQuery.of(context)` cung cấp kích thước toàn màn hình, hướng xoay (`orientation`) và vùng đệm hệ thống (`padding`)",
        "`LayoutBuilder` cung cấp `BoxConstraints` (`maxWidth`, `maxHeight`) từ Widget cha trực tiếp truyền xuống",
        "Chiến lược Breakpoints giúp thay đổi bố cục phù hợp theo độ rộng màn hình (Mobile 1 cột -> Tablet 2 cột -> Desktop nhiều cột)",
        "`LayoutBuilder` luôn trả về kích thước toàn màn hình vật lý giống hệt `MediaQuery` bất kể kích thước Widget cha"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`MediaQuery` đo toàn màn hình thiết bị, còn `LayoutBuilder` đo đúng ràng buộc không gian của Widget cha trực tiếp bao bọc nó.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_fl_m5",
      "cat": "c9",
      "question": "So với `ListView(children: [...])`, `ListView.builder` có những ưu điểm và đặc điểm nào sau đây?",
      "options": [
        "Áp dụng cơ chế Lazy Rendering: chỉ khởi tạo và vẽ các phần tử đang nằm trong tầm nhìn (Viewport)",
        "Tiết kiệm tối đa bộ nhớ RAM và duy trì độ mượt mà ngay cả với danh sách hàng nghìn phần tử",
        "Tái sử dụng vùng nhớ hiển thị khi người dùng cuộn lên/xuống",
        "Bắt buộc khởi tạo trước 100% phần tử trong bộ nhớ ngay lúc mở màn hình"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`ListView.builder` dùng Lazy Rendering chỉ render phần tử nhìn thấy trong Viewport, giúp không bị tràn RAM/giật lag khi danh sách dài.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_fl_m6",
      "cat": "c9",
      "question": "Trong xử lý Biểu mẫu (`Form`) và Tương tác người dùng của Flutter, những nhận định nào sau đây ĐÚNG?",
      "options": [
        "`GlobalKey<FormState>` cho phép gọi `validate()` để kích hoạt kiểm tra đồng loạt mọi `TextFormField` nằm trong `Form`",
        "`TextEditingController` giúp đọc, lắng nghe và điều khiển nội dung chữ trong `TextField`/`TextFormField`, và phải giải phóng bằng `dispose()`",
        "`InkWell` tạo hiệu ứng gợn sóng Material Ripple khi chạm (cần tổ tiên `Material`), còn `GestureDetector` bắt cử chỉ thuần túy không tạo hiệu ứng gợn sóng",
        "`GestureDetector` chỉ hỗ trợ bắt chạm đơn (`onTap`), không hỗ trợ kéo hay nhấn giữ"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`GlobalKey<FormState>` quản lý `Form`; `TextEditingController` điều khiển text và cần `dispose()`; `InkWell` có ripple effect còn `GestureDetector` bắt đa dạng cử chỉ (tap, doubleTap, longPress, pan/drag) nhưng không có ripple.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c10_fl_m7",
      "cat": "c9",
      "question": "Về Điều hướng màn hình (`Navigator`) và Hoạt ảnh (`Animation`) trong Flutter, những phát biểu nào sau đây ĐÚNG?",
      "options": [
        "`Navigator` quản lý các màn hình theo cấu trúc Ngăn xếp (Stack - LIFO): `push()` thêm màn hình mới lên đỉnh, `pop()` đóng màn hình hiện tại",
        "`Navigator.pushReplacement()` thay thế màn hình hiện tại bằng màn hình mới (thường dùng từ Splash/Login sang Home)",
        "Implicit Animations (như `AnimatedContainer`, `AnimatedOpacity`) tự động nội suy chuyển động khi thay đổi thuộc tính kèm `duration`",
        "Explicit Animations (`AnimationController`) không thể dừng, lặp lại hoặc đảo ngược chuyển động"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`Navigator` dùng ngăn xếp LIFO; `pushReplacement` thay thế route hiện tại; Implicit Animations tự chạy không cần controller, còn Explicit Animations dùng `AnimationController` để điều khiển toàn quyền (forward, reverse, repeat, stop).",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_1",
      "cat": "c10",
      "question": "Triết lý cốt lõi của Flutter về mối quan hệ giữa Giao diện người dùng (UI) và Trạng thái dữ liệu (State) được biểu diễn qua công thức toán học nào?",
      "options": [
        "State = f(UI)",
        "UI = f(State)",
        "UI = State * Time",
        "State = UI + Logic"
      ],
      "answer": 1,
      "explain": "Triết lý Declarative UI của Flutter: `UI = f(State)`. Giao diện hiển thị là một hàm ánh xạ thuần túy của trạng thái hiện tại. Khi State thay đổi, Flutter sẽ tự động gọi lại hàm build để tính toán và cập nhật lại UI tương ứng.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_2",
      "cat": "c10",
      "question": "Khái niệm 'Ephemeral State' (Trạng thái cục bộ) trong Flutter được hiểu là gì?",
      "options": [
        "Trạng thái tài khoản người dùng và token đăng nhập lưu trên máy chủ đám mây",
        "Trạng thái chỉ tồn tại và được quản lý bên trong một widget duy nhất (ví dụ: chỉ số tab đang chọn, trạng thái con trỏ PageView, checkbox bật tắt)",
        "Trạng thái dữ liệu chia sẻ giữa tất cả các màn hình trong ứng dụng",
        "Trạng thái pin và sóng mạng của thiết bị di động"
      ],
      "answer": 1,
      "explain": "Ephemeral State (hay UI State cục bộ) là dữ liệu chỉ liên quan đến một widget đơn lẻ, không cần chia sẻ ra ngoài và thường được quản lý gọn gàng bằng `StatefulWidget` và `setState()`.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_3",
      "cat": "c10",
      "question": "Hiện tượng 'Prop Drilling' trong Flutter là gì và tại sao nó được xem là một anti-pattern cần tránh?",
      "options": [
        "Lỗi tràn bộ nhớ do cấp phát con trỏ không hợp lệ",
        "Hiện tượng phải truyền dữ liệu và hàm callback qua quá nhiều tầng widget trung gian (dù các widget trung gian đó không hề sử dụng dữ liệu này), làm mã nguồn rối rắm và khó bảo trì",
        "Hiện tượng widget bị rung lắc khi cuộn nhanh",
        "Cơ chế tự động tối ưu hóa cây render"
      ],
      "answer": 1,
      "explain": "Prop Drilling xảy ra khi widget A muốn truyền dữ liệu cho widget D ở tầng rất sâu, buộc phải truyền qua widget B và C dù B và C không cần dùng đến. Giải pháp là dùng giải pháp State Management như `InheritedWidget` hoặc `Provider`.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_4",
      "cat": "c10",
      "question": "Nguyên tắc 'Lifting State Up' (Đưa trạng thái lên nút tổ tiên chung thấp nhất - LCA) được áp dụng khi nào?",
      "options": [
        "Khi muốn lưu dữ liệu vĩnh viễn vào ổ cứng SSD",
        "Khi hai hoặc nhiều widget anh em cần truy cập và đồng bộ hóa cùng một trạng thái dữ liệu, ta chuyển trạng thái đó lên widget cha chung gần nhất của chúng",
        "Khi cần dịch ứng dụng sang ngôn ngữ khác",
        "Khi muốn tắt kiểm tra null-safety"
      ],
      "answer": 1,
      "explain": "Khi hai widget con cần chia sẻ dữ liệu hoặc tương tác lẫn nhau, nguyên tắc chuẩn của Flutter là đẩy trạng thái đó lên widget tổ tiên chung thấp nhất (Lowest Common Ancestor - LCA), rồi truyền trạng thái và callback xuống cho các con.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_5",
      "cat": "c10",
      "question": "Ưu điểm kỹ thuật vượt trội của InheritedWidget trong việc chia sẻ trạng thái xuống cây con là gì?",
      "options": [
        "Tự động lưu dữ liệu vào cơ sở dữ liệu SQLite",
        "Cho phép các widget con ở bất kỳ tầng sâu nào tra cứu và truy cập dữ liệu với độ phức tạp thời gian O(1) mà không cần truyền tham số qua từng tầng, đồng thời chỉ rebuild các widget con thực sự lắng nghe",
        "Chạy mã logic trên luồng nền của hệ điều hành",
        "Loại bỏ hoàn toàn nhu cầu sử dụng hàm build"
      ],
      "answer": 1,
      "explain": "`InheritedWidget` là nền tảng của các hệ thống quản lý state trong Flutter (như Provider, Theme, MediaQuery). Nhờ bảng băm nội bộ trong Element Tree, việc tra cứu `context.dependOnInheritedWidgetOfExactType<MyInherited>()` đạt tốc độ $O(1)$ cực nhanh.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_6",
      "cat": "c10",
      "question": "Khi sử dụng thư viện provider với lớp kế thừa ChangeNotifier, phương thức nào BẮT BUỘC phải được gọi sau khi thay đổi dữ liệu để phát tín hiệu yêu cầu các widget đang lắng nghe rebuild lại giao diện?",
      "options": [
        "setState()",
        "notifyListeners()",
        "updateState()",
        "rebuildUI()"
      ],
      "answer": 1,
      "explain": "Trong `ChangeNotifier`, mỗi khi thay đổi thuộc tính dữ liệu, lập trình viên gọi `notifyListeners()`. Phương thức này sẽ phát thông báo đến tất cả các listener (như `context.watch()` hay `Consumer`) để tự động kích hoạt build lại giao diện với dữ liệu mới.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_7",
      "cat": "c10",
      "question": "Trong thư viện provider, sự khác biệt CỐT TỬ giữa context.watch<T>() và context.read<T>() là gì?",
      "options": [
        "context.watch dùng cho biến số thực, context.read dùng cho biến chuỗi",
        "context.watch<T>() đăng ký lắng nghe thay đổi và TỰ ĐỘNG REBUILD widget khi T phát notifyListeners() (chỉ dùng trong hàm build); trong khi context.read<T>() chỉ đọc giá trị 1 lần và KHÔNG đăng ký lắng nghe (thường dùng trong hàm callback sự kiện như onPressed)",
        "context.read<T>() xóa dữ liệu sau khi đọc",
        "Cả hai hoàn toàn giống nhau có thể thay thế lẫn nhau ở mọi nơi"
      ],
      "answer": 1,
      "explain": "`context.watch<T>()` gắn chặt với vòng đời build: khi T thay đổi thì widget gọi watch sẽ rebuild. Ngược lại, `context.read<T>()` chỉ lấy tham chiếu đến đối tượng để gọi hàm (ví dụ `context.read<CartModel>().addItem()`), không đăng ký rebuild.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_8",
      "cat": "c10",
      "question": "Nếu bạn gọi context.watch<MyModel>() bên trong một hàm callback sự kiện như onPressed() của nút bấm, điều gì sẽ xảy ra?",
      "options": [
        "Ứng dụng chạy bình thường không có vấn đề gì",
        "Sẽ văng ngoại lệ runtime thông báo lỗi: Không được phép gọi context.watch() bên ngoài hàm build() hoặc các hàm không có khả năng rebuild",
        "Nút bấm tự động đổi màu sang màu đỏ",
        "Dữ liệu của MyModel bị xóa sạch"
      ],
      "answer": 1,
      "explain": "Provider kiểm tra nghiêm ngặt: `context.watch()` chỉ được gọi trực tiếp trong hàm `build()`. Nếu gọi trong callback bất đồng bộ hoặc callback sự kiện (`onPressed`), Provider sẽ ném ngoại lệ vì vị trí đó không thể kích hoạt rebuild widget.",
      "trap": false,
      "difficulty": "hard",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_9",
      "cat": "c10",
      "question": "Nếu bạn gọi context.read<MyModel>() bên trong hàm build() để hiển thị dữ liệu lên Text widget, điều gì sẽ xảy ra?",
      "options": [
        "Ứng dụng bị sập crash ngay lập tức",
        "Văn bản hiển thị được giá trị ban đầu, nhưng khi MyModel thay đổi và gọi notifyListeners(), giao diện này SẼ KHÔNG BAO GIỜ TỰ ĐỘNG CẬP NHẬT vì context.read không đăng ký lắng nghe",
        "Màn hình bị nhấp nháy liên tục",
        "Dữ liệu tự động nhảy sang giá trị null"
      ],
      "answer": 1,
      "explain": "`context.read()` không lắng nghe sự kiện thay đổi. Nếu dùng trong hàm `build` để hiển thị dữ liệu, widget sẽ không bao giờ được rebuild khi dữ liệu thay đổi. Trong hàm `build()`, bắt buộc phải dùng `context.watch()` hoặc `Consumer`.",
      "trap": false,
      "difficulty": "hard",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_10",
      "cat": "c10",
      "question": "Khi một tác vụ await mạng hoàn tất và bạn gọi setState(), nhưng trước đó người dùng đã bấm Back thoát khỏi màn hình, ứng dụng sẽ gặp lỗi gì và cách khắc phục chuẩn là gì?",
      "options": [
        "Lỗi OutOfMemoryError; khắc phục bằng cách tăng RAM máy ảo",
        "Lỗi 'setState() called after dispose()'; khắc phục bằng cách kiểm tra điều kiện if (mounted) trước khi gọi setState()",
        "Lỗi Deadlock; khắc phục bằng cách restart ứng dụng",
        "Không có lỗi nào xảy ra"
      ],
      "answer": 1,
      "explain": "Khi widget đã bị unmount/dispose khỏi cây, việc gọi `setState()` là bất hợp pháp và ném ngoại lệ. Khắc phục chuẩn: luôn kiểm tra thuộc tính getter `if (mounted) { setState(() { ... }); }` sau các bước await bất đồng bộ.",
      "trap": false,
      "difficulty": "hard",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_11",
      "cat": "c10",
      "question": "Ưu điểm nổi bật của widget Consumer<T> trong thư viện Provider là gì?",
      "options": [
        "Cho phép tải ảnh từ internet cực nhanh",
        "Cho phép tối ưu hóa hiệu năng bằng cách CHỈ REBUILD một phạm vi widget con nhỏ nhất định được bọc bên trong Consumer, thay vì phải rebuild toàn bộ cây widget lớn của cả hàm build()",
        "Tự động chuyển đổi dữ liệu sang định dạng XML",
        "Bảo vệ ứng dụng khỏi mã độc"
      ],
      "answer": 1,
      "explain": "Thay vì gọi `context.watch()` ở đầu hàm `build` khiến cả trang màn hình lớn phải rebuild, ta dùng `Consumer<T>(builder: (context, model, child) => ...)` bọc đúng nút bấm hoặc text cần cập nhật. Tham số `child` của Consumer còn giúp giữ nguyên không rebuild các widget con tĩnh.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_12",
      "cat": "c10",
      "question": "Để tự động cập nhật và dựng lại giao diện mỗi khi có sự kiện dữ liệu mới phát ra từ một Stream bất đồng bộ, Flutter cung cấp widget chuyên dụng nào?",
      "options": [
        "FutureBuilder<T>",
        "StreamBuilder<T>",
        "AnimatedBuilder",
        "StatefulBuilder"
      ],
      "answer": 1,
      "explain": "Widget `StreamBuilder<T>` lắng nghe một `Stream<T>` và tự động gọi lại hàm `builder(context, AsyncSnapshot<T> snapshot)` mỗi khi stream phát ra item mới, có lỗi hoặc hoàn thành.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_13",
      "cat": "c10",
      "question": "Trong AsyncSnapshot của FutureBuilder hoặc StreamBuilder, các giá trị thuộc tính connectionState gồm những trạng thái tuần tự nào?",
      "options": [
        "start, run, stop, end",
        "ConnectionState.none, ConnectionState.waiting, ConnectionState.active, ConnectionState.done",
        "loading, success, error",
        "open, pending, closed"
      ],
      "answer": 1,
      "explain": "4 trạng thái ConnectionState: `none` (chưa kết nối stream), `waiting` (đang chờ sự kiện đầu tiên), `active` (stream đang phát dữ liệu - chỉ có ở Stream), và `done` (future hoặc stream đã hoàn thành).",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_14",
      "cat": "c10",
      "question": "Để thực hiện một tác vụ tính toán toán học hoặc phân tích tệp dữ liệu cực nặng ngốn CPU (CPU-intensive) trên một Isolate nền riêng biệt trong Flutter mà không làm đóng băng giao diện (UI Freeze), hàm tiện ích tiêu chuẩn nào được sử dụng?",
      "options": [
        "Future.sync()",
        "compute(callbackFunction, message)",
        "scheduleMicrotask()",
        "Timer.run()"
      ],
      "answer": 1,
      "explain": "Hàm `compute()` trong `package:flutter/foundation.dart` tự động tạo ra một Isolate nền mới, chạy hàm callback với dữ liệu truyền vào, nhận kết quả trả về và tự động giải phóng Isolate đó mà không làm đơ Main Thread (giữ vững 60 FPS).",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_15",
      "cat": "c10",
      "question": "Điều kiện BẮT BUỘC đối với hàm callback truyền vào hàm compute(callback, message) trong Flutter là gì?",
      "options": [
        "Hàm phải là một hàm private bên trong StatefulWidget",
        "Hàm phải là một hàm toàn cục (Top-level function) hoặc phương thức tĩnh (Static method), không được là một closure bắt biến ngữ cảnh xung quanh",
        "Hàm phải trả về kiểu void",
        "Hàm bắt buộc phải có từ khóa async*"
      ],
      "answer": 1,
      "explain": "Vì hàm chạy trên Isolate riêng biệt (bộ nhớ tách biệt hoàn toàn), nó không thể truy cập con trỏ `this` hay closure của Isolate chính. Do đó, hàm truyền vào `compute()` bắt buộc phải là Top-level function hoặc static method.",
      "trap": false,
      "difficulty": "hard",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_16",
      "cat": "c10",
      "question": "Trong kiến trúc phần mềm 4 tầng MVVM (Model - View - ViewModel) áp dụng cho ứng dụng Flutter, tầng ViewModel có trách nhiệm chính là gì?",
      "options": [
        "Vẽ các widget giao diện như Scaffold, Text, Container",
        "Quản lý trạng thái dữ liệu (State), tiếp nhận các hành động từ View, gọi tầng Service để xử lý nghiệp vụ/API, và thông báo cho View cập nhật giao diện thông qua notifyListeners()",
        "Chứa mã nguồn kết nối trực tiếp với cổng phần cứng Bluetooth",
        "Định nghĩa bảng cơ sở dữ liệu SQLite"
      ],
      "answer": 1,
      "explain": "Tầng ViewModel (thường kế thừa `ChangeNotifier`) đứng làm cầu nối trung gian: tách biệt hoàn toàn logic nghiệp vụ ra khỏi giao diện (View). View chỉ việc hiển thị dữ liệu từ ViewModel và gửi hành vi người dùng về cho ViewModel xử lý.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_17",
      "cat": "c10",
      "question": "Trong kiến trúc MVVM của Flutter, luồng truyền dữ liệu và sự kiện tuân thủ theo nguyên tắc nào sau đây?",
      "options": [
        "Luồng dữ liệu hai chiều tự do không kiểm soát",
        "Luồng dữ liệu một chiều (Unidirectional Data Flow): Người dùng tương tác &rarr; View gửi Event đến ViewModel &rarr; ViewModel gọi Service &rarr; Cập nhật State &rarr; Phát notifyListeners() &rarr; View tự động render lại",
        "View gọi trực tiếp cơ sở dữ liệu không qua ViewModel",
        "Service tự động vẽ giao diện"
      ],
      "answer": 1,
      "explain": "Luồng dữ liệu 1 chiều (Unidirectional Data Flow) đảm bảo tính minh bạch, dễ viết unit test và kiểm soát lỗi: State chỉ đi từ ViewModel xuống View, và Event chỉ đi từ View lên ViewModel.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_18",
      "cat": "c10",
      "question": "Để đảm bảo trải nghiệm người dùng chuyên nghiệp khi tải dữ liệu bất đồng bộ từ mạng, tầng View trong kiến trúc MVVM bắt buộc phải xử lý đủ 3 trạng thái nào sau đây?",
      "options": [
        "Start, Run, Stop",
        "Loading (đang nạp dữ liệu - hiện vòng xoay), Success (thành công - hiện danh sách), và Error (thất bại - hiện thông báo lỗi kèm nút 'Thử lại')",
        "Open, Pending, Closed",
        "Fast, Normal, Slow"
      ],
      "answer": 1,
      "explain": "Một ứng dụng chuẩn production không bao giờ để màn hình trống rỗng. Luôn cần 3 trạng thái: (1) Loading: hiển thị `CircularProgressIndicator`; (2) Success: hiển thị dữ liệu chính; (3) Error: hiển thị thông báo lỗi rõ ràng kèm nút 'Thử lại' (Retry).",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_19",
      "cat": "c10",
      "question": "Trong lập trình OOP nâng cao của Flutter, Factory Constructor thường được ứng dụng phổ biến nhất trong tình huống nào?",
      "options": [
        "Dùng để xóa đối tượng khỏi bộ nhớ",
        "Xây dựng mẫu thiết kế Singleton (đảm bảo chỉ có 1 instance duy nhất) và phân tích cú pháp dữ liệu JSON từ API thành đối tượng Model (phương thức fromJson)",
        "Chỉ dùng khi cần ép kiểu số nguyên sang số thực",
        "Dùng để thay thế hoàn toàn StatefulWidget"
      ],
      "answer": 1,
      "explain": "`factory Constructor` có thể trả về một instance đã tồn tại từ cache/singleton hoặc trả về instance của một lớp con. Ứng dụng phổ biến nhất là `factory Model.fromJson(Map<String, dynamic> json)` và triển khai Singleton pattern.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_20",
      "cat": "c10",
      "question": "Tính năng Mixin trong ngôn ngữ Dart giải quyết bài toán kiến trúc quan trọng nào cho lập trình viên Flutter?",
      "options": [
        "Thay thế hoàn toàn bộ nhớ RAM",
        "Tái sử dụng mã nguồn và chia sẻ hành vi trên nhiều nhánh cây lớp phân cấp khác nhau mà không bị ràng buộc bởi giới hạn kế thừa đơn (Single Inheritance)",
        "Tự động nén dung lượng file ảnh PNG",
        "Ngăn chặn việc sửa đổi mã nguồn ứng dụng"
      ],
      "answer": 1,
      "explain": "Dart chỉ hỗ trợ đơn kế thừa (`extends 1 lớp cha`). `Mixin` (dùng từ khóa `with`) cho phép 'nhúng' các đoạn mã chức năng (như log audit, kiểm tra quyền, ticker animation) vào bất kỳ lớp nào một cách linh hoạt.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_21",
      "cat": "c10",
      "question": "Kỹ thuật 'Safe Execution Wrapper' trong tầng Service / Repository của Flutter được thiết kế nhằm mục đích chính là gì?",
      "options": [
        "Tăng tốc độ mạng internet lên gấp đôi",
        "Bọc các lệnh gọi mạng / tệp bằng khối try-catch tập trung, chuyển đổi các ngoại lệ kỹ thuật thô thành các Custom Exception có ngữ nghĩa rõ ràng, ngăn ngừa ứng dụng bị sập đột ngột (Crash)",
        "Tự động sinh mã nguồn giao diện",
        "Mã hóa màn hình hiển thị"
      ],
      "answer": 1,
      "explain": "Safe Execution Wrapper bắt toàn bộ các lỗi tiềm ẩn (SocketException, HttpException, TimeoutException) tại tầng Service và bọc lại thành các lỗi nghiệp vụ dễ hiểu (NetworkException, ServerException), ngăn chặn hoàn toàn việc văng lỗi unhandled exception làm crash app.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_22",
      "cat": "c10",
      "question": "Để chuyển một luồng Stream từ dạng 'Single-subscription' (chỉ cho phép 1 listener duy nhất) sang dạng cho phép NHIỀU listener cùng đồng thời lắng nghe trong Flutter, phương thức nào được sử dụng?",
      "options": [
        "stream.toList()",
        "stream.asBroadcastStream()",
        "stream.distinct()",
        "stream.expand()"
      ],
      "answer": 1,
      "explain": "Mặc định `Stream` trong Dart chỉ cho phép 1 đối tượng đăng ký `listen()`. Nếu gọi `listen()` lần thứ hai sẽ ném `StateError`. Sử dụng `stream.asBroadcastStream()` để chuyển đổi thành Broadcast Stream cho phép nhiều widget cùng lắng nghe.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_23",
      "cat": "c10",
      "question": "Khi sử dụng AnimationController trong Flutter, tại sao State của StatefulWidget bắt buộc phải sử dụng mixin TickerProviderStateMixin hoặc SingleTickerProviderStateMixin?",
      "options": [
        "Để có thể dùng được hàm print()",
        "Để cung cấp Ticker (bộ đếm nhịp đồng hồ đồng bộ với tần số quét của màn hình 60/120 Hz) cho AnimationController, đồng thời tự động dừng Ticker khi widget không còn hiển thị để tiết kiệm pin",
        "Để tải video từ mạng",
        "Để cho phép xoay màn hình ngang"
      ],
      "answer": 1,
      "explain": "`AnimationController` cần tham số `vsync: this`. Mixin `SingleTickerProviderStateMixin` biến State thành một `TickerProvider`, giúp hoạt ảnh đồng bộ chính xác với chu kỳ vẽ khung hình (vSync) của phần cứng và ngừng đếm khi màn hình bị ẩn.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_24",
      "cat": "c10",
      "question": "Lớp CurvedAnimation trong hệ thống hoạt ảnh Flutter được dùng nhằm mục đích gì?",
      "options": [
        "Bo tròn góc của Container",
        "Áp dụng đường cong gia tốc (Curve) phi tuyến tính (như Curves.easeInOut, Curves.bounceOut) lên giá trị tiến trình hoạt ảnh của AnimationController để chuyển động trông tự nhiên và có độ nảy",
        "Tự động tăng tốc độ CPU",
        "Vẽ đường cong parabol trên đồ thị"
      ],
      "answer": 1,
      "explain": "`AnimationController` tăng giá trị tuyến tính đều đặn từ 0.0 đến 1.0 (nhìn rất cứng nhắc). `CurvedAnimation(parent: controller, curve: Curves.bounceOut)` biến đổi tiến trình này theo các hàm phi tuyến tính, tạo ra các hiệu ứng chuyển động chân thực (nảy, giảm tốc, đàn hồi).",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_25",
      "cat": "c10",
      "question": "Trong kiến trúc Flutter, 'Platform Channels' (Kênh nền tảng) đóng vai trò gì?",
      "options": [
        "Kênh truyền hình trực tuyến dành riêng cho lập trình viên Flutter",
        "Cơ chế truyền thông điệp nhị phân bất đồng bộ cho phép mã Dart gọi các API native bản địa của hệ điều hành (như pin, camera, cảm biến) và nhận kết quả trả về từ mã Java/Kotlin hoặc Swift/Objective-C",
        "Công cụ tự động dịch giao diện sang tiếng Việt",
        "Hệ thống phân phối gói thư viện pub.dev"
      ],
      "answer": 1,
      "explain": "Flutter sử dụng `MethodChannel` (thuộc Platform Channels) làm cầu nối gửi các thông điệp có cấu trúc giữa mã Dart và mã Native (Android: Kotlin/Java; iOS: Swift/Obj-C) để truy cập các tính năng phần cứng độc quyền mà framework chưa bọc sẵn.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_26",
      "cat": "c10",
      "question": "Trong thư viện provider, phương thức context.select<T, R>(R Function(T) selector) được sử dụng nhằm mục đích tối ưu hóa hiệu năng nào sau đây?",
      "options": [
        "Tự động giải phóng bộ nhớ của model T",
        "Chỉ lắng nghe một trường dữ liệu (thuộc tính) cụ thể trong model T; widget chỉ rebuild khi trường dữ liệu R này thực sự thay đổi giá trị, bỏ qua các thay đổi của những trường khác",
        "Xóa bỏ hoàn toàn nhu cầu sử dụng hàm build()",
        "Chuyển đổi kiểu dữ liệu của T sang kiểu R"
      ],
      "answer": 1,
      "explain": "`context.select<T, R>()` là kỹ thuật tối ưu hóa re-render vi mô (fine-grained re-rendering): widget chỉ rebuild khi kết quả trả về của hàm selector thay đổi (ví dụ: `context.select<CartModel, int>((c) => c.itemCount)` chỉ rebuild khi số lượng item đổi, giá trị tổng tiền đổi không làm rebuild widget này).",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_27",
      "cat": "c10",
      "question": "Widget Selector<A, S> trong Provider có điểm khác biệt nổi bật gì so với widget Consumer<A>?",
      "options": [
        "Selector chạy trên luồng nền của hệ điều hành",
        "Consumer lắng nghe toàn bộ model A và rebuild mỗi khi A gọi notifyListeners(), trong khi Selector nhận vào hàm selector: (context, a) => ... để lọc lấy giá trị S và CHỈ REBUILD khi giá trị S bị thay đổi",
        "Selector chỉ có thể dùng cho số nguyên int",
        "Selector không có tham số builder"
      ],
      "answer": 1,
      "explain": "`Selector<A, S>` kết hợp sức mạnh của `Consumer` và `context.select`: nó lọc một phần dữ liệu từ model A thông qua hàm selector, và chỉ khi giá trị được chọn thay đổi thì builder của Selector mới chạy lại, giúp tối ưu hiệu năng tối đa cho màn hình phức tạp.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_28",
      "cat": "c10",
      "question": "Widget MultiProvider được thiết kế để giải quyết vấn đề cấu trúc mã nguồn nào khi một ứng dụng cần cung cấp nhiều Provider khác nhau ở gốc (Root)?",
      "options": [
        "Tự động kết nối cơ sở dữ liệu Firebase",
        "Tránh hiện tượng 'Pyramid of Doom' (lồng nhau quá nhiều tầng Provider con lùi sâu vào góc màn hình), giúp định nghĩa danh sách các Provider một cách phẳng và gọn gàng",
        "Chạy các provider song song trên đa nhân CPU",
        "Tăng dung lượng lưu trữ của máy ảo"
      ],
      "answer": 1,
      "explain": "Thay vì viết lồng nhau: `ProviderA(child: ProviderB(child: ProviderC(child: MyApp())))`, ta dùng `MultiProvider(providers: [ProviderA(), ProviderB(), ProviderC()], child: MyApp())` để mã nguồn phẳng, rõ ràng và dễ bảo trì.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_29",
      "cat": "c10",
      "question": "Tại sao việc gọi phương thức notifyListeners() trực tiếp bên trong hàm build() của một Widget lại bị nghiêm cấm trong Flutter?",
      "options": [
        "Vì notifyListeners() chỉ được phép viết bằng tiếng Anh",
        "Vì hàm build() đang trong quá trình tính toán dựng cây giao diện; nếu gọi notifyListeners() sẽ kích hoạt một chu kỳ rebuild mới ngay trong lúc đang build, dẫn đến vòng lặp vô tận (Infinite Rebuild Loop) và ném ngoại lệ FlutterError",
        "Vì notifyListeners() sẽ xóa sạch biến State của widget",
        "Vì nó làm ứng dụng tự động đóng lại"
      ],
      "answer": 1,
      "explain": "Gọi `notifyListeners()` (hoặc `setState()`) trong hàm `build()` sẽ gây lỗi: 'setState() or markNeedsBuild() called during build'. Khi đang dựng giao diện, không được phép phát tín hiệu yêu cầu dựng lại giao diện, gây crash hoặc vòng lặp vô tận.",
      "trap": false,
      "difficulty": "hard",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_30",
      "cat": "c10",
      "question": "Sự khác biệt kỹ thuật giữa ValueNotifier<T> và ChangeNotifier trong Flutter là gì?",
      "options": [
        "ValueNotifier không thể dùng được trên mobile",
        "ChangeNotifier quản lý nhiều trạng thái phức tạp và yêu cầu lập trình viên phải tự gọi notifyListeners(); trong khi ValueNotifier<T> là lớp con kế thừa quản lý một giá trị đơn lẻ và TỰ ĐỘNG gọi notifyListeners() mỗi khi thuộc tính .value được gán giá trị mới",
        "ValueNotifier chỉ lưu được kiểu chuỗi String",
        "ChangeNotifier không hỗ trợ mô hình hướng đối tượng"
      ],
      "answer": 1,
      "explain": "`ValueNotifier<T>` bọc một giá trị đơn lẻ. Khi ta gán `notifier.value = newValue;`, setter nội bộ sẽ so sánh và tự động kích hoạt `notifyListeners()` nếu giá trị thay đổi, không cần lập trình viên phải gọi hàm thông báo thủ công.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_31",
      "cat": "c10",
      "question": "Widget ValueListenableBuilder<T> có ưu điểm kiến trúc gì khi muốn quản lý trạng thái phản ứng mà KHÔNG CẦN cài đặt thêm bất kỳ thư viện bên ngoài nào?",
      "options": [
        "Tự động vẽ đồ thị hình tròn",
        "Lắng nghe trực tiếp một ValueNotifier<T> (đã có sẵn trong core Flutter) và tự động rebuild phần widget con mỗi khi .value thay đổi, mang lại giải pháp State Management cực nhẹ không phụ thuộc third-party",
        "Chỉ có thể chạy trên trình duyệt web",
        "Không nhận tham số builder"
      ],
      "answer": 1,
      "explain": "`ValueListenableBuilder<T>` là widget dựng sẵn của Flutter core, nhận vào `valueListenable: myNotifier` và `builder: (context, value, child) => ...`. Đây là cách quản lý state cực nhẹ cho các màn hình đơn giản mà không cần cài thêm package `provider`.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_35",
      "cat": "c10",
      "question": "Thực nghiệm đối chứng giữa 2 nút bấm xử lý bài toán nặng (như tính số Fibonacci thứ 45) chứng minh điều gì?",
      "options": [
        "Nút 1 chạy trên Main Thread làm con quay CircularProgressIndicator bị đơ cứng (UI Freeze); trong khi Nút 2 chạy qua hàm compute() chuyển tác vụ sang Isolate nền giúp con quay vẫn xoay mượt mà 60 FPS",
        "Cả 2 nút bấm đều làm treo ứng dụng như nhau",
        "Hàm compute() chỉ chạy được trên điện thoại iPhone",
        "Main Thread luôn xử lý toán học nhanh hơn Isolate gấp 10 lần"
      ],
      "answer": 0,
      "explain": "Vì Dart chạy đơn luồng trên Main UI Thread, nếu chạy vòng lặp tính toán nặng trực tiếp, UI Thread sẽ bị nghẽn (con quay progress bị đông cứng). Khi dùng `compute()`, tác vụ được đẩy sang Isolate chạy trên nhân CPU khác, giúp Main Thread thảnh thơi vẽ khung hình 60/120 FPS.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_36",
      "cat": "c10",
      "question": "Khi sử dụng hàm tiện ích compute(callbackFunction, message), nếu cần truyền NHIỀU THAM SỐ khác nhau vào hàm xử lý nền, cách giải quyết chuẩn mực trong Dart là gì?",
      "options": [
        "Không thể truyền nhiều tham số; hàm compute chỉ hỗ trợ đúng 1 biến số nguyên",
        "Gom toàn bộ các tham số cần thiết vào một cấu trúc dữ liệu duy nhất (như Map<String, dynamic>, List, một đối tượng Data Class hoặc Dart 3 Record) rồi truyền vào đối số message",
        "Gán các tham số vào biến toàn cục static rồi đọc trong callback",
        "Gọi hàm compute liên tiếp nhiều lần"
      ],
      "answer": 1,
      "explain": "Hàm `compute()` chỉ nhận duy nhất một đối số thứ hai là `message`. Để truyền nhiều tham số (ví dụ: chuỗi json, mã khóa token, đường dẫn tệp), ta đóng gói chúng vào một `Map`, `Record` (ví dụ `(data, threshold)`) hoặc một custom data class.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_37",
      "cat": "c10",
      "question": "Trong kiến trúc 4 tầng MVVM, tầng View giao tiếp với tầng Service (API / Database) theo quy tắc nào để đảm bảo tính chuẩn mực?",
      "options": [
        "Tầng View gọi trực tiếp các hàm của Service để nhận kết quả cho nhanh",
        "Tầng View TUYỆT ĐỐI KHÔNG giao tiếp trực tiếp với Service; mọi yêu cầu lấy dữ liệu phải thông qua ViewModel, và View chỉ lắng nghe trạng thái (State) từ ViewModel",
        "Tầng Service sẽ tự động khởi tạo View khi có dữ liệu mạng trả về",
        "Tầng View và Service hợp nhất vào làm một file duy nhất"
      ],
      "answer": 1,
      "explain": "Trong MVVM, nguyên tắc phân tách trách nhiệm (Separation of Concerns) quy định: View không được biết đến Service. View chỉ tương tác với ViewModel. Điều này giúp View độc lập với nguồn dữ liệu, và logic trong ViewModel có thể dễ dàng viết Unit Test mà không cần render UI.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_38",
      "cat": "c10",
      "question": "Để quản lý trạng thái tải dữ liệu bất đồng bộ một cách trực quan trong ViewModel, việc sử dụng một Enum ViewState (như enum ViewState { idle, busy, error }) mang lại lợi ích gì?",
      "options": [
        "Giảm kích thước file cài đặt APK xuống một nửa",
        "Rõ ràng hóa các pha trạng thái của màn hình; tầng View có thể switch-case trên ViewState để hiển thị chính xác: vòng xoay đang tải (busy), giao diện dữ liệu (idle) hoặc thông báo lỗi (error)",
        "Tự động giải phóng con trỏ bộ nhớ",
        "Tắt toàn bộ thông báo lỗi của hệ điều hành"
      ],
      "answer": 1,
      "explain": "Sử dụng `enum ViewState { idle, busy, error }` là mẫu thiết kế chuẩn trong Flutter MVVM. Thay vì dùng nhiều cờ boolean rời rạc (`isLoading`, `hasError`), một biến trạng thái duy nhất giúp tránh các trạng thái mâu thuẫn (như vừa loading vừa error).",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_41",
      "cat": "c10",
      "question": "Để xây dựng bảng giá chứng khoán cập nhật liên tục hoặc đồng hồ đếm ngược, tại sao StreamBuilder lại vượt trội hơn dùng Timer kết hợp setState()?",
      "options": [
        "Vì StreamBuilder không tiêu tốn pin của thiết bị",
        "Vì StreamBuilder thu hẹp phạm vi re-render: chỉ có chính widget hiển thị giá tiền/đồng hồ được vẽ lại cục bộ, không làm rebuild toàn bộ cây giao diện của trang màn hình như setState()",
        "Vì StreamBuilder tự động kết nối mạng vệ tinh",
        "Vì Timer bị cấm sử dụng trong Flutter"
      ],
      "answer": 1,
      "explain": "Gọi `setState()` trong StatefulWidget sẽ làm chạy lại toàn bộ hàm `build()` của màn hình (kể cả Header, Background, các nút bấm tĩnh). Dùng `StreamBuilder` bao bọc riêng ô hiển thị số đếm sẽ chỉ rebuild đúng ô đó, giữ giao diện cực kỳ mượt mà.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_43",
      "cat": "c10",
      "question": "Kỹ thuật Safe Execution Wrapper bọc các lời gọi hàm nghiệp vụ bằng khối try-catch và chuyển đổi sang Custom Exception (như NetworkException, ServerException) mang lại lợi ích gì?",
      "options": [
        "Tự động sửa lỗi phần cứng cho máy tính",
        "Ngăn chặn triệt để lỗi ngoại lệ không được kiểm soát (Unhandled Exception) làm sập (crash) ứng dụng, đồng thời chuẩn hóa thông báo lỗi thân thiện cho tầng giao diện người dùng",
        "Tăng tốc độ truy vấn cơ sở dữ liệu lên 200%",
        "Thay thế hoàn toàn ngôn ngữ lập trình Dart"
      ],
      "answer": 1,
      "explain": "Safe Execution Wrapper là kỹ thuật phòng vệ: bắt tất cả các lỗi hạ tầng (SocketException, TimeoutException) tại Service và bọc lại thành các ngoại lệ có ý nghĩa nghiệp vụ (Custom Exception). Tầng UI chỉ cần bắt các Custom Exception này và hiển thị thông báo rõ ràng cho người dùng.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_44",
      "cat": "c10",
      "question": "Trong mô hình luồng dữ liệu một chiều (Unidirectional Data Flow) của kiến trúc MVVM, thứ tự các bước diễn ra khi người dùng bấm nút 'Tải lại danh sách' là gì?",
      "options": [
        "View &rarr; Service &rarr; Database &rarr; View",
        "View tiếp nhận sự kiện bấm &rarr; View gọi hàm trên ViewModel qua context.read() &rarr; ViewModel cập nhật state sang Busy & phát notifyListeners() &rarr; ViewModel gọi Service lấy dữ liệu &rarr; ViewModel cập nhật dữ liệu & phát notifyListeners() &rarr; View tự động render lại kết quả",
        "Service gọi ViewModel &rarr; ViewModel gọi View &rarr; View gọi Database",
        "ViewModel tự động bấm nút trên View"
      ],
      "answer": 1,
      "explain": "Luồng dữ liệu một chiều chuẩn: Sự kiện người dùng đi từ View lên ViewModel. ViewModel gọi Service lấy dữ liệu, thay đổi trạng thái và phát `notifyListeners()`. Dữ liệu mới và trạng thái giao diện chảy từ ViewModel xuống View qua `context.watch()`.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_49",
      "cat": "c10",
      "question": "Trong mô hình MVVM, tại sao việc khởi tạo đối tượng Service trực tiếp bằng `final _service = MyService();` bên trong ViewModel lại kém linh hoạt hơn việc truyền qua Constructor (Dependency Injection)?",
      "options": [
        "Vì MyService() sẽ chiếm gấp đôi dung lượng bộ nhớ RAM",
        "Vì khởi tạo cứng sẽ tạo ra sự phụ thuộc chặt chẽ (Tightly Coupled), khiến lập trình viên KHÔNG THỂ tráo đổi sang MockService (dịch vụ giả lập) khi viết Unit Test tự động cho ViewModel",
        "Vì Dart không cho phép khởi tạo đối tượng trong class",
        "Vì MyService bắt buộc phải có từ khóa late"
      ],
      "answer": 1,
      "explain": "Áp dụng Dependency Injection (DI) qua constructor `MyViewModel({MyService? service}) : _service = service ?? MyService();` cho phép ta dễ dàng truyền `MockService` khi viết Unit Test mà không cần phải gọi API thực tế.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_50",
      "cat": "c10",
      "question": "Tóm kết kiến trúc State Management trong Flutter: Khi nào nên sử dụng `setState()`, khi nào nên sử dụng `Provider`, và khi nào nên sử dụng `compute()`?",
      "options": [
        "Luôn luôn dùng setState() cho mọi tình huống bất kể kích thước ứng dụng",
        "Dùng setState() cho Ephemeral State cục bộ (1 widget nhỏ); dùng Provider cho App State chia sẻ nhiều màn hình và tách biệt MVVM; dùng compute() khi có tác vụ tính toán nặng ngốn CPU cần chạy trên Isolate nền để không giật lag UI",
        "Dùng compute() để hiển thị văn bản Text, dùng setState() cho mạng, dùng Provider để đóng ứng dụng",
        "Không có quy tắc nào, sử dụng tùy hứng"
      ],
      "answer": 1,
      "explain": "Quy chuẩn kiến trúc Flutter: (1) `setState`: Quản lý UI state nhỏ cục bộ (index tab, ẩn hiện textfield); (2) `Provider`: Quản lý App state toàn cục, logic nghiệp vụ tách tầng MVVM; (3) `compute()`: Xử lý tác vụ tính toán CPU-intensive trên luồng Isolate độc lập để giữ vững 60 FPS mượt mà.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_m1",
      "cat": "c10",
      "question": "Những cách nào sau đây khi đọc dữ liệu từ `Provider` trong Flutter sẽ KHÔNG gây Rebuild lại Widget khi State thay đổi?",
      "options": [
        "context.read<MyModel>()",
        "Provider.of<MyModel>(context, listen: false)",
        "context.watch<MyModel>()",
        "Consumer<MyModel>(builder: ...)"
      ],
      "answer": [
        0,
        1
      ],
      "explain": "`context.read<T>()` và `Provider.of<T>(context, listen: false)` chỉ lấy tham chiếu hiện tại của Model một lần duy nhất mà không đăng ký lắng nghe thay đổi, do đó không trigger rebuild Widget (thường dùng trong callback hàm `onPressed`). Ngược lại, `watch` và `Consumer` đều đăng ký lắng nghe và sẽ rebuild Widget mỗi khi `notifyListeners()` được gọi.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_m2",
      "cat": "c10",
      "question": "Những phát biểu nào sau đây ĐÚNG về `InheritedWidget` trong nền tảng Flutter?",
      "options": [
        "Là cơ chế cấp thấp giúp phân phối dữ liệu hiệu quả từ tổ tiên xuống các Widget con ở mọi độ sâu trong cây",
        "Widget con tra cứu dữ liệu từ InheritedWidget tổ tiên với độ phức tạp thời gian O(1) thông qua bảng băm của Element",
        "Phương thức updateShouldNotify() quyết định việc có thông báo cho các Widget con phụ thuộc rebuild lại khi dữ liệu thay đổi hay không",
        "Bản thân InheritedWidget có thể lưu trữ trạng thái biến đổi (mutable state) và trực tiếp gọi setState()"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`InheritedWidget` là nền tảng của Provider/Theme/MediaQuery, cho phép tra cứu $O(1)$ thông qua bảng băm của Element và điều phối rebuild qua `updateShouldNotify()`. Tuy nhiên, bản thân InheritedWidget là `Widget` (luôn immutable), nó không thể tự lưu mutable state hay gọi `setState()` trực tiếp mà phải được quản lý bởi một `StatefulWidget` bao bọc bên ngoài.",
      "trap": false,
      "difficulty": "hard",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_m3",
      "cat": "c10",
      "question": "Trong kiến trúc chuẩn 4 tầng MVVM của dự án Flutter chuyên nghiệp, những tầng nào sau đây KHÔNG ĐƯỢC PHÉP chứa code giao diện (BuildContext, Widget UI)?",
      "options": [
        "Models (Thực thể dữ liệu & Serialization)",
        "Services (Gọi API qua mạng, cơ sở dữ liệu local)",
        "ViewModels (Quản lý State và logic nghiệp vụ, kế thừa ChangeNotifier)",
        "Views (Các màn hình, trang và custom Widget giao diện)"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Trong kiến trúc MVVM: Models, Services và ViewModels là các tầng logic nghiệp vụ hoàn toàn độc lập với UI framework, tuyệt đối không được dính líu đến `BuildContext` hay các Widget cụ thể để đảm bảo khả năng Unit Test tự động. Chỉ có tầng Views mới chịu trách nhiệm hiển thị UI và nhận tương tác từ người dùng.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_m4",
      "cat": "c10",
      "question": "Những Widget nào sau đây có khả năng tự động lắng nghe và rebuild lại giao diện khi có dữ liệu mới từ các luồng bất đồng bộ mà KHÔNG cần gọi `setState()` thủ công?",
      "options": [
        "FutureBuilder",
        "StreamBuilder",
        "ListenableBuilder",
        "Container"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`FutureBuilder` tự động theo dõi tiến trình của `Future`; `StreamBuilder` tự động lắng nghe sự kiện từ `Stream`; `ListenableBuilder` tự động rebuild khi `Listenable` (như ChangeNotifier/ValueNotifier) phát tín hiệu. `Container` là widget bố cục thông thường, không có cơ chế tự lắng nghe bất đồng bộ.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_m5",
      "cat": "c10",
      "question": "Những phát biểu nào sau đây ĐÚNG về tiện ích `Selector` trong thư viện `provider` của Flutter?",
      "options": [
        "Giúp chọn lọc (select) chính xác một trường dữ liệu cụ thể từ ViewModel mà Widget con thực sự cần",
        "Chỉ kích hoạt rebuild Widget khi và chỉ khi giá trị của trường dữ liệu được chọn bị thay đổi (tối ưu hiệu năng triệt để)",
        "Giúp tránh hiện tượng Rebuild lan truyền không cần thiết trên các cây Widget phức tạp",
        "Selector đã bị Google khai tử và cấm sử dụng trong các dự án Flutter hiện đại"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`Selector` là công cụ tối ưu hóa hiệu năng cực mạnh trong Provider: nó lọc ra đúng trường cần quan tâm và chỉ rebuild khi giá trị trường đó thay đổi, giúp tránh rebuild thừa toàn bộ subtree. `Selector` là tính năng chính thức của thư viện Provider, không hề bị khai tử.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_s1",
      "cat": "c10",
      "question": "Trong kiến trúc 4 tầng MVVM của ứng dụng Flutter, 4 tầng chuẩn bao gồm những tầng nào?",
      "options": [
        "Model (Thực thể dữ liệu)",
        "Service (Tầng truy xuất dữ liệu: API, Database, Cache)",
        "ViewModel (Quản lý State & logic nghiệp vụ)",
        "View (Giao diện người dùng UI Widgets)"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explain": "Mô hình 4 tầng phân tách trách nhiệm rõ ràng gồm: Model -> Service -> ViewModel (`ChangeNotifier`) -> View (UI).",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_s2",
      "cat": "c10",
      "question": "Khi hiển thị dữ liệu từ một `Future` bất đồng bộ (ví dụ gọi API một lần khi mở màn hình) và muốn giao diện tự cập nhật theo các trạng thái chờ/có dữ liệu/lỗi mà không cần gọi `setState()` thủ công, nên dùng Widget nào?",
      "options": [
        "StreamBuilder",
        "FutureBuilder",
        "ListView.builder",
        "LayoutBuilder"
      ],
      "answer": 1,
      "explain": "`FutureBuilder` lắng nghe một `Future` (cho kết quả 1 lần) qua `AsyncSnapshot`; còn `StreamBuilder` lắng nghe một `Stream` (phát dữ liệu nhiều lần liên tục).",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_fl_m1",
      "cat": "c10",
      "question": "Những đặc điểm nào sau đây mô tả ĐÚNG về nguyên lý Quản lý Trạng thái trong Flutter?",
      "options": [
        "Tuân theo triết lý khai báo `UI = f(State)`: cập nhật dữ liệu State để Flutter tự dựng lại giao diện tương ứng",
        "**Ephemeral State** là trạng thái cục bộ trong 1 Widget đơn lẻ (quản lý bằng `setState()`), còn **App State** là trạng thái dùng chung giữa nhiều màn hình",
        "**Lifting State Up** đưa State lên nút tổ tiên chung thấp nhất (LCA) để các Widget con cùng chia sẻ",
        "**Prop Drilling** (truyền tham số thủ công qua nhiều tầng Widget trung gian không dùng tới) là kiến trúc tối ưu nhất cho dự án lớn"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Flutter dùng `UI = f(State)`, phân biệt Ephemeral vs App State và dùng Lifting State Up cho state chia sẻ gần nhau. Prop Drilling là anti-pattern cần tránh bằng InheritedWidget/Provider.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_fl_m2",
      "cat": "c10",
      "question": "Trong quản lý trạng thái với thư viện `Provider`, những phát biểu nào sau đây ĐÚNG?",
      "options": [
        "Lớp quản lý trạng thái kế thừa `ChangeNotifier` phải gọi `notifyListeners()` để thông báo cho các Widget đang theo dõi cập nhật lại",
        "`context.watch<T>()` chỉ dùng trong `build()` để lắng nghe thay đổi và tự động rebuild Widget",
        "`context.read<T>()` dùng trong các callback (như `onPressed`) để đọc và gọi hàm xử lý mà KHÔNG đăng ký rebuild",
        "`Consumer<T>` và `Selector<T, V>` giúp thu hẹp phạm vi rebuild Widget để tối ưu hiệu năng"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explain": "Cả 4 phát biểu đều hoàn toàn chính xác về cơ chế hoạt động chuẩn của Provider trong Flutter.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_fl_m3",
      "cat": "c10",
      "question": "Trong Flutter, `FutureBuilder` và `StreamBuilder` có những đặc điểm chung và riêng nào sau đây?",
      "options": [
        "Đều tự động lắng nghe dữ liệu bất đồng bộ và dựng lại giao diện mà không cần gọi `setState()` thủ công",
        "Đều cung cấp đối tượng `AsyncSnapshot` chứa trạng thái kết nối (`ConnectionState`), dữ liệu (`data`) và lỗi (`error`)",
        "`FutureBuilder` dùng cho tác vụ trả về 1 kết quả duy nhất, còn `StreamBuilder` dùng cho luồng sự kiện liên tục theo thời gian",
        "Cả hai Widget đều tự động tạo Isolate mới cho mọi tác vụ bên trong"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`FutureBuilder` và `StreamBuilder` đều dựa trên `AsyncSnapshot` để cập nhật UI phản ứng theo Future (1 lần) hoặc Stream (nhiều lần). Chúng chạy trên Event Loop chính chứ không tự tạo Isolate.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_fl_m4",
      "cat": "c10",
      "question": "Trong kiến trúc 4 tầng MVVM (`Model - Service - ViewModel - View`) của ứng dụng Flutter, những khẳng định nào sau đây ĐÚNG?",
      "options": [
        "Tầng **Model** chứa cấu trúc thực thể dữ liệu thuần túy (`fromJson` / `toJson`)",
        "Tầng **Service** giao tiếp với nguồn dữ liệu bên ngoài (API, Database, Cache) và xử lý lỗi tập trung",
        "Tầng **ViewModel** kế thừa `ChangeNotifier`, quản lý trạng thái (Loading, Success, Error) và logic nghiệp vụ",
        "Tầng **View** chỉ hiển thị UI từ ViewModel và chuyển tiếp hành động người dùng, tuân theo luồng dữ liệu một chiều"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explain": "Tất cả 4 tầng trên phân tách trách nhiệm rõ ràng (Separation of Concerns), giúp mã nguồn sạch, dễ bảo trì và dễ viết Unit Test.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c11_fl_m5",
      "cat": "c10",
      "question": "Để phòng tránh rò rỉ bộ nhớ (Memory Leak) và lỗi `setState() called after dispose()` trong Flutter, lập trình viên cần thực hiện những nguyên tắc nào?",
      "options": [
        "Giải phóng `TextEditingController`, `AnimationController`, `FocusNode`, `Timer` và `StreamSubscription` trong hàm `dispose()`",
        "Đóng `StreamController` bằng phương thức `close()` khi Widget hoặc ViewModel bị hủy",
        "Kiểm tra `if (mounted)` trước khi gọi `setState()` sau khi một lệnh `await` kết thúc",
        "Đặt lệnh gọi API `Future` trực tiếp bên trong hàm `build()` để Flutter tự dọn dẹp"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Luôn dọn dẹp controller/subscription ở `dispose()` và kiểm tra `mounted` sau `await`. Không gọi trực tiếp API tạo `Future` mới trong `build()` vì sẽ gây gọi lại API lặp đi lặp lại mỗi lần rebuild.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    }
  ]
};
