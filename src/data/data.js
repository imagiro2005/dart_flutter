// Ngân Hàng Câu Hỏi Ôn Thi Cuối Kỳ Môn Lập Trình Đa Nền Tảng (DUT)
// Trọng tâm: Lý thuyết Flutter/Isolate/MVVM (Multi-select) + Nền tảng & Syntax Dart cơ bản
const APP_DATA = {
  "categories": [
    {
      "id": "c1",
      "title": "Chương 1: Kiến trúc Máy ảo Dart, Hệ thống Kiểu & Biến",
      "icon": "🎯"
    },
    {
      "id": "c2",
      "title": "Chương 2: Toán tử (Operators)",
      "icon": "🔣"
    },
    {
      "id": "c3",
      "title": "Chương 3: Control Flow (Điều khiển luồng)",
      "icon": "🔀"
    },
    {
      "id": "c4",
      "title": "Chương 4: Chuỗi và số (Strings & Numbers)",
      "icon": "🔢"
    },
    {
      "id": "c5",
      "title": "Chương 5: Functions, Null Safety & Ngoại lệ",
      "icon": "⚡"
    },
    {
      "id": "c6",
      "title": "Chương 6: Collections & Generics",
      "icon": "📦"
    },
    {
      "id": "c7",
      "title": "Chương 7: Lập trình hướng đối tượng (OOP)",
      "icon": "🏛️"
    },
    {
      "id": "c8",
      "title": "Chương 8: Lập trình bất đồng bộ (Async & Streams)",
      "icon": "⏳"
    },
    {
      "id": "c9",
      "title": "Chương 9: Tổng quan Đa nền tảng & Kiến trúc Flutter",
      "icon": "🌐"
    },
    {
      "id": "c10",
      "title": "Chương 10: Flutter Core, Bố cục & Giao diện (12 Chủ đề)",
      "icon": "📱"
    },
    {
      "id": "c11",
      "title": "Chương 11: Quản lý Trạng thái & Kiến trúc Flutter (Provider, MVVM)",
      "icon": "🔄"
    }
  ],
  "theory": {
    "c1": {
      "title": "Chương 1: Kiến trúc Máy ảo Dart, Hệ thống Kiểu & Biến",
      "objectives": [
        "So sánh nền tảng Dart vs Ngôn ngữ C: Điểm giống về cú pháp (C-style) và điểm khác về bản chất (Thuần OOP, Garbage Collector, Sound Null Safety, không con trỏ thủ công)",
        "Kiểu dữ liệu cơ bản chuẩn 64-bit: int, double, num, String, bool và Everything is an object",
        "Phạm vi biến (Toàn cục vs Cục bộ) & Cơ chế Tham chiếu vùng nhớ (Reference vs Value)",
        "Môi trường thực thi Dart VM: JIT (Debug / Hot Reload) vs AOT (Release / Native Machine Code) & Tree Shaking",
        "Khai báo biến: var (suy luận kiểu), final (runtime), const (compile-time & canonicalized), late, Object vs dynamic",
        "Quy ước đặt tên chuẩn Dart (UpperCamelCase, lowerCamelCase, snake_case) & Vào/Ra cơ bản"
      ],
      "content": "\n<h3>1. Dart so với Ngôn ngữ C &amp; Đặc tính Kỹ thuật Cốt lõi</h3>\n<ul>\n  <li><b>Giống C ở cú pháp (C-style syntax):</b> Nếu bạn đã học C/C++ hoặc Java, Dart cực kỳ quen thuộc ở bề mặt: kết thúc câu lệnh bằng dấu chấm phẩy <code>;</code>, gom khối lệnh bằng ngoặc nhọn <code>{ }</code>, chương trình chạy từ hàm <code>main()</code>, chú thích <code>//</code> hay <code>/* ... */</code>, các cấu trúc <code>if/else</code>, <code>for</code>, <code>while</code>, <code>do-while</code>, <code>switch-case</code>, và toán tử <code>++</code>, <code>--</code>, <code>&amp;&amp;</code>, <code>||</code>.</li>\n  <li><b>Khác C ở bản chất kỹ thuật:</b>\n    <table style=\"width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 0.9em;\">\n      <thead>\n        <tr style=\"border-bottom: 2px solid var(--border-color); text-align: left;\">\n          <th style=\"padding: 6px;\">Tiêu chí</th>\n          <th style=\"padding: 6px;\">Ngôn ngữ C</th>\n          <th style=\"padding: 6px;\">Ngôn ngữ Dart</th>\n        </tr>\n      </thead>\n      <tbody>\n        <tr style=\"border-bottom: 1px solid var(--border-color);\">\n          <td style=\"padding: 6px;\"><b>Mô hình lập trình</b></td>\n          <td style=\"padding: 6px;\">Hướng thủ tục (Procedural)</td>\n          <td style=\"padding: 6px;\"><b>Thuần Hướng đối tượng</b> (Everything is an object)</td>\n        </tr>\n        <tr style=\"border-bottom: 1px solid var(--border-color);\">\n          <td style=\"padding: 6px;\"><b>Quản lý bộ nhớ</b></td>\n          <td style=\"padding: 6px;\">Con trỏ &amp; cấp phát thủ công (<code>malloc</code>/<code>free</code>)</td>\n          <td style=\"padding: 6px;\"><b>Tự động bằng Garbage Collector (GC)</b>, không con trỏ thủ công</td>\n        </tr>\n        <tr style=\"border-bottom: 1px solid var(--border-color);\">\n          <td style=\"padding: 6px;\"><b>An toàn Null</b></td>\n          <td style=\"padding: 6px;\">Dễ lỗi con trỏ NULL lúc chạy</td>\n          <td style=\"padding: 6px;\"><b>Sound Null Safety</b> (mặc định không nhận null trừ khi có <code>?</code>)</td>\n        </tr>\n        <tr style=\"border-bottom: 1px solid var(--border-color);\">\n          <td style=\"padding: 6px;\"><b>Phép chia nguyên</b></td>\n          <td style=\"padding: 6px;\"><code>5 / 2</code> ra <code>2</code> (chia nguyên)</td>\n          <td style=\"padding: 6px;\"><code>5 / 2</code> ra <code>2.5</code> (double); chia nguyên dùng <b><code>~/</code></b></td>\n        </tr>\n        <tr>\n          <td style=\"padding: 6px;\"><b>Switch-case</b></td>\n          <td style=\"padding: 6px;\">Tự rơi xuống case dưới nếu thiếu <code>break</code></td>\n          <td style=\"padding: 6px;\"><b>Không tự fall-through</b> ở các case có thân lệnh</td>\n        </tr>\n      </tbody>\n    </table>\n  </li>\n  <li><b>Dart VM (JIT vs AOT) &amp; Tree Shaking:</b>\n    <ul>\n      <li><b>JIT (Just-In-Time):</b> Dùng ở Debug mode giúp hỗ trợ <b>Stateful Hot Reload</b> dưới 1 giây mà giữ nguyên State.</li>\n      <li><b>AOT (Ahead-Of-Time):</b> Dùng ở Release mode biên dịch thẳng ra mã máy gốc (ARM64/x86_64) kết hợp <b>Tree Shaking</b> (loại bỏ code không dùng đến).</li>\n    </ul>\n  </li>\n</ul>\n\n<h3>2. Kiểu dữ liệu Cơ bản, Phạm vi Biến &amp; Tham chiếu</h3>\n<ul>\n  <li><b>Kiểu dữ liệu nền tảng (64-bit trên VM):</b> <code>int</code> (số nguyên 64-bit), <code>double</code> (số thực dấu chấm động 64-bit chuẩn IEEE 754), <code>num</code> (lớp cha chung của int và double), <code>String</code>, <code>bool</code>, <code>List</code>, <code>Set</code>, <code>Map</code>, <code>Function</code>.</li>\n  <li><b>Phạm vi biến (Scope):</b> Biến <b>Toàn cục</b> khai báo ngoài hàm/lớp (dùng chung trong file thư viện); biến <b>Cục bộ</b> khai báo trong hàm hoặc khối <code>{ }</code> (chỉ tồn tại trong khối đó).</li>\n  <li><b>Cơ chế Tham chiếu (Reference):</b> Mọi biến Dart nắm giữ tham chiếu tới đối tượng trên vùng nhớ Heap. Khi gán <code>b = a</code> với List/Object, cả hai trỏ chung một vùng nhớ (sửa qua <code>b</code> thì <code>a</code> cũng thấy thay đổi).</li>\n  <li><b><code>var</code>, <code>final</code>, <code>const</code>, <code>late</code>, <code>Object</code> vs <code>dynamic</code>:</b>\n    <ul>\n      <li><code>var</code>: Tự suy luận kiểu tĩnh lúc khai báo rồi khóa cố định kiểu đó.</li>\n      <li><code>final</code>: Gán 1 lần tại Runtime; với List/Map vẫn sửa phần tử bên trong được.</li>\n      <li><code>const</code>: Hằng số xác định tại Compile-time, bất biến sâu và Canonicalized (dùng chung 1 ô nhớ).</li>\n      <li><code>late</code>: Trì hoãn gán giá trị (Lazy initialization) cho biến Non-nullable; đọc trước khi gán gây <code>LateInitializationError</code>.</li>\n      <li><code>Object</code> vs <code>dynamic</code>: <code>Object</code> vẫn kiểm tra kiểu tĩnh ở Compile-time; <code>dynamic</code> tắt kiểm tra kiểu tĩnh và kiểm tra lúc Runtime.</li>\n    </ul>\n  </li>\n</ul>\n\n<h3>3. Quy ước Đặt tên, Chuỗi &amp; Vào/Ra Chuẩn</h3>\n<ul>\n  <li><b>Quy ước đặt tên (Naming Conventions):</b> <code>UpperCamelCase</code> cho Class/Enum/Mixin (vd: <code>StudentModel</code>); <code>lowerCamelCase</code> cho biến/hàm (vd: <code>studentAge</code>); <code>snake_case</code> cho tên file/package (vd: <code>home_screen.dart</code>).</li>\n  <li><b>Chuỗi &amp; Vào/Ra:</b> Nội suy <code>$bien</code> và <code>${bieu_thuc}</code>, Raw string <code>r'...'</code>; <code>print()</code> tự xuống dòng, <code>stdout.write()</code> không xuống dòng, <code>stdin.readLineSync()</code> trả về <code>String?</code>.</li>\n</ul>\n"
    },
    "c2": {
      "title": "Chương 2: Toán tử (Operators) & Biểu thức",
      "objectives": [
        "Toán tử số học: +, -, *, / (luôn trả về double), ~/ (chia lấy nguyên), % (chia dư)",
        "Toán tử gán: =, +=, -=, *=, /=, ~/=, %=, ??=",
        "Toán tử so sánh: ==, !=, <, >, <=, >=",
        "Toán tử logic: &&, ||, ! và cơ chế Short-circuit evaluation",
        "Toán tử tăng giảm: tiền tố ++count vs hậu tố count++",
        "Toán tử kiểm tra & ép kiểu: is, is!, as (ném TypeError nếu sai kiểu)"
      ],
      "content": "\n<h3>1. Toán tử số học & Gán (Slide Chương 2 P34-36)</h3>\n<ul>\n  <li><b>Toán tử chia thực (<code>/</code>):</b> <b>LUÔN LUÔN trả về kiểu <code>double</code></b>, kể cả khi chia hết: <code>10 / 5</code> cho <code>2.0</code>.</li>\n  <li><b>Toán tử chia lấy nguyên (<code>~/</code>):</b> Bỏ phần thập phân, trả về số nguyên (<code>int</code>): <code>7 ~/ 2</code> cho <code>3</code>. (Lưu ý: <code>//</code> là chú thích, không phải toán tử).</li>\n  <li><b>Toán tử chia dư (<code>%</code>):</b> <code>10 % 3</code> trả về <code>1</code>.</li>\n  <li><b>Toán tử gán kết hợp:</b> <code>+=</code>, <code>-=</code>, <code>*=</code>, <code>~/=</code>.</li>\n  <li><b>Toán tử <code>??=</code> (Null-aware assignment):</b> <code>x ??= 10;</code> chỉ gán 10 vào <code>x</code> nếu <code>x</code> đang mang giá trị <code>null</code>. Nếu <code>x</code> khác null (kể cả <code>x = 0</code>), biểu thức bỏ qua.</li>\n</ul>\n\n<h3>2. Toán tử Logic & Đánh giá lười (Short-circuit) (Slide P37-38)</h3>\n<ul>\n  <li>Độ ưu tiên: <code>&&</code> (AND) được ưu tiên tính trước <code>||</code> (OR).</li>\n  <li><b>Short-circuit trong <code>&&</code>:</b> Nếu vế trái là <code>false</code>, Dart không bao giờ thực thi vế phải.</li>\n  <li><b>Short-circuit trong <code>||</code>:</b> Nếu vế trái là <code>true</code>, Dart không bao giờ thực thi vế phải.</li>\n</ul>\n\n<h3>3. Toán tử kiểm tra kiểu & Ép kiểu</h3>\n<ul>\n  <li><code>x is int</code>: Trả về <code>true</code> nếu x thuộc kiểu int.</li>\n  <li><code>x is! String</code>: Trả về <code>true</code> nếu x KHÔNG thuộc kiểu String.</li>\n  <li><code>x as double</code>: Ép kiểu tham chiếu. Nếu x thực tế là int (10), phép ép <code>10 as double</code> sẽ ném ngoại lệ <b>TypeError</b>. Muốn đổi giá trị phải gọi <code>x.toDouble()</code>.</li>\n</ul>\n"
    },
    "c3": {
      "title": "Chương 3: Control Flow (Điều khiển luồng)",
      "objectives": [
        "Câu lệnh rẽ nhánh: if-else, if-else if lồng nhau",
        "Vòng lặp: for, for-in, while, do-while (chạy ít nhất 1 lần)",
        "Điều khiển vòng lặp: break, continue",
        "Câu lệnh switch-case: quy tắc fall-through, kết thúc bằng break, gộp case, continue label;",
        "Pattern matching trong switch với điều kiện quan hệ (case >= 10 && < 20)",
        "Câu lệnh assert(condition, message): chỉ chạy trong Debug, bị loại bỏ trong Production"
      ],
      "content": "\n<h3>1. Cấu trúc lặp & Điều khiển (Slide Chương 2 P58-62)</h3>\n<ul>\n  <li><code>while</code>: Kiểm tra điều kiện trước, thân vòng lặp có thể không chạy lần nào.</li>\n  <li><code>do-while</code>: Luôn luôn thực thi thân vòng lặp ít nhất 1 lần trước khi kiểm tra điều kiện.</li>\n  <li><code>break</code>: Thoát khỏi vòng lặp trong cùng gần nhất.</li>\n  <li><code>continue</code>: Bỏ qua phần còn lại của bước lặp hiện tại, chuyển sang bước lặp tiếp theo.</li>\n</ul>\n\n<h3>2. Câu lệnh Switch-case (Slide P63-66)</h3>\n<ul>\n  <li><b>Quy tắc truyền thống:</b> Mỗi case có thân lệnh bắt buộc phải kết thúc bằng <code>break</code> hoặc <code>continue</code>. Không có fall-through tự động.</li>\n  <li><b>Gộp case:</b> Viết liên tiếp: <code>case 'A': case 'B': message = 'Giỏi/Khá'; break;</code>.</li>\n  <li><b>Nhảy nhãn với <code>continue label;</code>:</b> Nhảy có chủ đích từ case này sang case khác có nhãn (ví dụ: <code>continue two;</code>).</li>\n  <li><b>Pattern matching trong switch (Slide P66):</b> Kiểm tra khoảng giá trị quan hệ: <code>case >= 10 && < 20:</code>.</li>\n  <li><b>Câu lệnh <code>assert()</code>:</b> Dùng để kiểm tra điều kiện giả định trong môi trường phát triển (Debug). Bị bỏ qua 100% trong Production/Release.</li>\n</ul>\n"
    },
    "c4": {
      "title": "Chương 4: Chuỗi và số (Strings & Numbers)",
      "objectives": [
        "Bất biến của chuỗi (String Immutability): các method không sửa chuỗi gốc mà trả về chuỗi mới",
        "Thuộc tính & phương thức String: length, isEmpty, isNotEmpty, [index], substring, indexOf, contains, startsWith, endsWith, trim, toUpperCase, toLowerCase, replaceAll, replaceFirst, split, padLeft",
        "Toán tử nhân chuỗi * và nối chuỗi join()",
        "Chuyển đổi số và chuỗi: int.parse (ném FormatException), int.tryParse (trả về null), toStringAsFixed(n), radix cơ số 2/16",
        "Phương thức Number: abs(), round(), floor(), ceil(), clamp(min, max), isNaN, isInfinite"
      ],
      "content": "\n<h3>1. Tính bất biến & Xử lý Chuỗi (Slide Chương 2 P18, P24)</h3>\n<ul>\n  <li><b>Immutable:</b> Chuỗi trong Dart không thể thay đổi giá trị tại chỗ. <code>s.toUpperCase()</code> trả về chuỗi mới; nếu không gán lại <code>s = s.toUpperCase();</code> thì biến <code>s</code> giữ nguyên.</li>\n  <li><code>s.length</code>: Số lượng đơn vị mã UTF-16.</li>\n  <li><code>s.isEmpty</code>: Độ dài bằng 0 (chỉ đúng với <code>''</code>, chuỗi khoảng trắng <code>' '</code> có isEmpty == false).</li>\n  <li><code>s.substring(start, [end])</code>: Cắt chuỗi. Nếu <code>end > s.length</code> sẽ ném ngoại lệ <b>RangeError</b> lúc runtime!</li>\n  <li><code>s.indexOf('x')</code>: Trả về vị trí đầu tiên hoặc <b>-1</b> nếu không tìm thấy.</li>\n  <li><code>s.replaceFirst('a', 'o')</code> (đổi chữ đầu tiên) vs <code>s.replaceAll('a', 'o')</code> (đổi toàn bộ).</li>\n  <li><code>'-' * 5</code>: Tạo ra <code>'-----'</code>.</li>\n</ul>\n\n<h3>2. Phương thức xử lý số (Numbers)</h3>\n<ul>\n  <li><code>int.parse('42')</code> ném <b>FormatException</b> nếu chuỗi chứa ký tự lạ (kể cả <code>'12.0'</code>).</li>\n  <li><code>int.parse('FF', radix: 16)</code> &rarr; 255; <code>int.parse('1010', radix: 2)</code> &rarr; 10.</li>\n  <li><code>doubleVal.toStringAsFixed(1)</code>: Định dạng số thực có 1 chữ số thập phân.</li>\n  <li><code>(0.0 / 0.0).isNaN</code> &rarr; <code>true</code>; <code>(5.0 / 0.0).isInfinite</code> &rarr; <code>true</code> (chia số thực cho 0 không crash).</li>\n  <li><code>clamp(1, 10)</code>: Ép giá trị nằm gọn trong khoảng [1, 10].</li>\n</ul>\n"
    },
    "c5": {
      "title": "Chương 5: Functions, Null Safety, Ngoại lệ & Thư viện",
      "objectives": [
        "Khai báo hàm: Arrow function =>, First-class functions, Anonymous functions / Lambda",
        "Tham số hàm: Positional, Optional Positional [param = default], Named {required param, param = default}",
        "Lexical Closures: hàm đóng gói và lưu giữ trạng thái ngữ cảnh cục bộ độc lập",
        "Sound Null Safety: Non-nullable mặc định, Nullable Type?, toán tử ?., ??, !, ?[], ?..",
        "Xử lý ngoại lệ (Exception Handling - Slide P67-80): try, on SpecificException, catch (e, stackTrace), finally, throw, rethrow",
        "Quản lý Thư viện (Package Management - Slide P93): import, as (alias), show, hide, part, part of"
      ],
      "content": "\n<h3>1. Hàm & Tham số (Slide Chương 2 P81-88)</h3>\n<ul>\n  <li><b>Optional Positional <code>[...]</code>:</b> <code>void log(String msg, [int level = 1])</code>.</li>\n  <li><b>Named Parameters <code>{...}</code>:</b> <code>void create({required String name, int age = 0})</code>. Bắt buộc gọi theo cú pháp <code>create(name: 'Alice', age: 20)</code>.</li>\n  <li><b>Quy tắc quan trọng:</b> Giá trị mặc định của tham số hàm <b>BẮT BUỘC</b> phải là compile-time <code>const</code>!</li>\n  <li><b>Lexical Closures:</b> Một closure ghi nhớ các biến trong phạm vi từ vựng nơi nó được sinh ra, ngay cả khi hàm bao ngoài đã kết thúc.</li>\n</ul>\n\n<h3>2. Xử lý ngoại lệ chuẩn (Slide P67-80)</h3>\n<ul>\n  <li><b>Các ngoại lệ phổ biến:</b> <code>FormatException</code> (sai định dạng), <code>RangeError</code> (vượt chỉ số), <code>TypeError</code> (sai kiểu), <code>StateError</code> (trạng thái không hợp lệ), <code>UnsupportedError</code> (thao tác không hỗ trợ như sửa const list).</li>\n  <li><b>Cấu trúc bắt ngoại lệ:</b>\n    <pre><code>try {\n  // Mã có thể ném ngoại lệ\n} on FormatException catch (e) {\n  // 'on' chỉ định bắt chính xác loại ngoại lệ cụ thể\n} catch (e, stackTrace) {\n  // Bắt mọi ngoại lệ còn lại kèm vết ngăn xếp\n} finally {\n  // Luôn luôn chạy dù có lỗi hay không (quản lý tài nguyên)\n}</code></pre>\n  </li>\n  <li><b><code>rethrow</code>:</b> Ném tiếp ngoại lệ vừa bắt được lên tầng gọi hàm phía trên mà vẫn bảo toàn nguyên vẹn stack trace.</li>\n</ul>\n\n<h3>3. Quản lý Thư viện & Import (Slide P93)</h3>\n<ul>\n  <li><code>import 'dart:math' as math;</code>: Đặt bí danh (alias) để tránh xung đột tên.</li>\n  <li><code>import 'dart:math' show pi, max;</code>: <b><code>show</code></b> chỉ nạp các thành viên được chỉ định.</li>\n  <li><code>import 'dart:math' hide sin, cos;</code>: <b><code>hide</code></b> nạp toàn bộ thư viện ngoại trừ các thành viên bị ẩn.</li>\n</ul>\n"
    },
    "c6": {
      "title": "Chương 6: Collections (List, Set, Map) & Generics",
      "objectives": [
        "Kiểu tổng quát (Generics): List<T>, Set<T>, Map<K, V>",
        "List: Danh sách có thứ tự, fixed-length vs growable, List.generate, List.unmodifiable",
        "Set: Tập hợp các phần tử duy nhất, phép toán tập hợp: union, intersection, difference",
        "Map: Ánh xạ khóa-giá trị, entries, keys, values, putIfAbsent, update",
        "Collection Literals nâng cao: Spread (...), Null-aware Spread (...?), Collection-if, Collection-for",
        "Functional Programming với Collections: where, map, fold, reduce (ném StateError nếu list rỗng), every, any, take, skip, whereType<T>()"
      ],
      "content": "\n<h3>1. List, Set, Map cơ bản (Slide Chương 2 P42-51)</h3>\n<ul>\n  <li><b>List:</b> Mảng có thứ tự truy cập qua index từ 0. <code>List.generate(4, (i) => i * i)</code> &rarr; <code>[0, 1, 4, 9]</code>. <code>List.unmodifiable()</code> tạo danh sách chỉ đọc (ném <code>UnsupportedError</code> nếu sửa).</li>\n  <li><b>Set:</b> Tập hợp không chứa phần tử trùng lặp. Cặp ngoặc <code>{1, 2, 3}</code>.\n    <ul>\n      <li><code>setA.intersection(setB)</code>: Phép giao (phần tử chung).</li>\n      <li><code>setA.union(setB)</code>: Phép hợp (tất cả phần tử không trùng).</li>\n      <li><code>setA.difference(setB)</code>: Phép hiệu (có trong A nhưng không có trong B).</li>\n    </ul>\n  </li>\n  <li><b>Map:</b> Ánh xạ key &rarr; value. Cặp ngoặc rỗng <code>{}</code> mặc định là <code>Map<dynamic, dynamic></code>. Truy cập key không tồn tại trả về <code>null</code>. <code>putIfAbsent('k', () => v)</code> chỉ gán nếu key chưa tồn tại.</li>\n</ul>\n\n<h3>2. Collection Literals nâng cao & Functional Methods (Slide P52-55, P89-90)</h3>\n<ul>\n  <li><b>Spread Operator:</b> <code>[0, ...a, 3]</code> trải các phần tử của <code>a</code>. <code>[0, ...?a, 3]</code> bỏ qua nếu <code>a == null</code>.</li>\n  <li><b>Collection-if & Collection-for:</b> Nhúng trực tiếp điều kiện và vòng lặp vào khai báo danh sách: <code>[for (var x in list) if (x.isEven) x]</code>.</li>\n  <li><b><code>fold(initial, combine)</code>:</b> Khởi tạo an toàn từ giá trị ban đầu.</li>\n  <li><b><code>reduce(combine)</code>:</b> Lấy phần tử đầu tiên làm mốc. <b>Lưu ý bẫy thi:</b> gọi <code>reduce</code> trên danh sách rỗng <code>[]</code> sẽ ném ngoại lệ <b>StateError</b>!</li>\n  <li><b><code>whereType<T>()</code>:</b> Lọc ra chính xác các phần tử thuộc kiểu cụ thể <code>T</code>.</li>\n</ul>\n"
    },
    "c7": {
      "title": "Chương 7: Lập trình hướng đối tượng trong Dart (OOP)",
      "objectives": [
        "Đóng gói (Encapsulation): Tiền tố dấu gạch dưới _ (Library-private theo file), Getter & Setter (get gọi như thuộc tính không ngoặc)",
        "Constructors đa dạng: Shorthand (this.field), Named (Point.origin()), Redirecting (: this(...)), Factory (cache/singleton/subtype), Const (immutable class, mọi trường là final)",
        "Initializer List (: field = value, assert(...)): chạy trước constructor cha và thân hàm",
        "Kế thừa (extends, super, super parameters) & Đa hình (@override)",
        "Lớp trừu tượng (abstract class) & Lớp giao diện (implements 100%)",
        "Mixin: từ khóa mixin, nhúng bằng with, ràng buộc on, không có constructor, không extends",
        "Thành phần nâng cao: Utility class (private constructor), Enhanced Enums (có fields & methods), Singleton pattern, Extension methods, Operator overloading"
      ],
      "content": "\n<h3>1. Constructor & Khởi tạo đối tượng (Slide Chương 3 P34-54)</h3>\n<ul>\n  <li><b>Shorthand:</b> <code>Point(this.x, this.y);</code>.</li>\n  <li><b>Named Constructor:</b> <code>Point.origin() : x = 0, y = 0;</code>.</li>\n  <li><b>Redirecting Constructor:</b> <code>Point.origin() : this(0, 0);</code>.</li>\n  <li><b>Initializer List:</b> Chạy <i>trước</i> super constructor và thân constructor. Dùng để khởi tạo trường final hoặc chạy kiểm tra <code>assert()</code>:\n    <code>Student(this.score) : assert(score >= 0);</code>.</li>\n  <li><b>Super Parameters:</b> <code>Car(super.brand, this.doors);</code> (truyền thẳng lên lớp cha).</li>\n  <li><b>Constant Constructor:</b> Yêu cầu tất cả các trường phải là <code>final</code> để tạo Immutable Class.</li>\n  <li><b>Factory Constructor:</b> Dùng từ khóa <code>factory</code> khi constructor không tạo mới instance mà lấy từ cache hoặc trả về thể hiện của lớp con (dùng cho <b>Singleton</b>).</li>\n</ul>\n\n<h3>2. Kế thừa, Interface & Mixin (Slide P55-74)</h3>\n<ul>\n  <li><b>Kế thừa (<code>extends</code>):</b> Thừa hưởng toàn bộ mã nguồn của lớp cha. Ghi đè bằng <code>@override</code> và gọi lại cha qua <code>super.method()</code>.</li>\n  <li><b>Interface (<code>implements</code>):</b> Mọi class trong Dart đều ngầm định là Interface. Khi <code>implements A</code>, lớp con bắt buộc phải ghi đè lại 100% thuộc tính và phương thức. Dart KHÔNG CÓ từ khóa <code>interface</code>.</li>\n  <li><b>Mixin (<code>with</code>):</b> Tái sử dụng mã nguồn trên nhiều cây phân cấp. Mixin KHÔNG ĐƯỢC có constructor và KHÔNG ĐƯỢC <code>extends</code>. Ràng buộc bằng <code>mixin M on BaseClass</code>.</li>\n</ul>\n\n<h3>3. Thành phần OOP nâng cao (Slide P75-87)</h3>\n<ul>\n  <li><b>Utility Class:</b> Lớp tiện ích chứa toàn bộ hàm static, dùng constructor private <code>ClassName._();</code> để ngăn việc tạo instance từ ngoài.</li>\n  <li><b>Enhanced Enums (Dart 2.17+):</b> Enum có thể có thuộc tính final, constructor hằng const, và methods/getters.</li>\n  <li><b>Singleton:</b> Trường <code>static final _instance = Class._internal();</code>, constructor private <code>Class._internal();</code>, và <code>factory Class() => _instance;</code>.</li>\n  <li><b>Operator Overloading:</b> Ghi đè <code>operator ==</code> và getter <code>hashCode</code> để so sánh nội dung hai đối tượng.</li>\n</ul>\n"
    },
    "c8": {
      "title": "Chương 8: Lập trình bất đồng bộ trong Dart (Async & Streams)",
      "objectives": [
        "Khái niệm Event Loop: Call Stack (Mã đồng bộ) -> Microtask Queue (ưu tiên cao) -> Event Queue (Future, Timer)",
        "Future và async / await: Hàm async bắt buộc trả về Future, await tạm dừng non-blocking",
        "Xử lý lỗi & Timeout: try-catch bọc await, .catchError(), future.timeout(Duration) ném TimeoutException",
        "Thao tác với Future: Future.delayed, Future.value, Future.sync (chạy đồng bộ ngay), Future.wait (chạy song song), Future.any, Completer",
        "Luồng Stream: Stream.fromIterable, Stream.periodic, stream.listen, StreamSubscription (pause, resume, cancel)",
        "StreamController: add, addError, close, Broadcast Stream (.asBroadcastStream())",
        "Stream Generator: async* và từ khóa yield, yield* (ủy quyền luồng), vòng lặp await for"
      ],
      "content": "\n<h3>1. Event Loop & Future (Slide Chương 4 P4-11)</h3>\n<ul>\n  <li><b>Thứ tự thực thi của Event Loop:</b>\n    <ol>\n      <li>Mã đồng bộ (Synchronous code trên Call Stack) luôn chạy trước tiên.</li>\n      <li><b>Microtask Queue</b>: Các tác vụ nội bộ khẩn cấp (vd: <code>scheduleMicrotask()</code>) được ưu tiên xử lý sạch sẽ trước.</li>\n      <li><b>Event Queue</b>: Các tác vụ I/O, Timer, và callback của <code>Future</code> được xử lý sau cùng.</li>\n    </ol>\n  </li>\n  <li><b><code>async</code> & <code>await</code>:</b> Hàm <code>async</code> luôn trả về <code>Future<T></code>. <code>await</code> tạm dừng hàm hiện tại chờ kết quả mà không làm block UI.</li>\n  <li><b><code>Future.sync(...)</code>:</b> Thực thi callback ngay lập tức một cách ĐỒNG BỘ trong cùng luồng.</li>\n  <li><b><code>Future.wait([...])</code>:</b> Kích hoạt nhiều Future chạy song song và chờ tất cả hoàn thành.</li>\n  <li><b><code>Future.timeout(Duration)</code>:</b> Ném ngoại lệ <b>TimeoutException</b> nếu vượt quá thời hạn.</li>\n  <li><b><code>Completer<T></code>:</b> Cho phép tự tạo và hoàn thành một Future thủ công qua <code>completer.complete(value)</code>.</li>\n</ul>\n\n<h3>2. Luồng dữ liệu Stream (Slide P12-26)</h3>\n<ul>\n  <li><b><code>Stream<T></code>:</b> Chuỗi các sự kiện bất đồng bộ phát ra theo thời gian.</li>\n  <li><b>Khởi tạo Stream:</b> <code>Stream.fromIterable([1, 2, 3])</code> hoặc định kỳ theo chu kỳ <code>Stream.periodic(Duration(seconds: 1), (count) => count)</code>.</li>\n  <li><b>Lắng nghe:</b> <code>stream.listen(...)</code> trả về <b><code>StreamSubscription</code></b> có các phương thức điều khiển: <code>pause()</code>, <code>resume()</code>, <code>cancel()</code>.</li>\n  <li><b><code>StreamController</code>:</b> Quản lý luồng bằng <code>controller.add(item)</code>, <code>controller.addError(e)</code>, và <code>controller.close()</code>.</li>\n  <li><b>Broadcast Stream:</b> Chuyển Single-subscription thành Broadcast bằng <code>stream.asBroadcastStream()</code> để cho phép nhiều listener cùng đăng ký lắng nghe.</li>\n  <li><b><code>async*</code> & <code>yield</code> / <code>yield*</code>:</b> Hàm generator phát sự kiện vào Stream bằng <code>yield</code>; và ủy quyền toàn bộ luồng khác bằng <code>yield*</code>. Duyệt tuần tự qua Stream bằng <code>await for</code>.</li>\n</ul>\n"
    },
    "c9": {
      "title": "Chương 9: Tổng quan Đa nền tảng & Kiến trúc Flutter",
      "objectives": [
        "Các phương pháp phát triển ứng dụng di động: Native, Hybrid (WebView), và Cross-platform",
        "So sánh kiến trúc công nghệ: Flutter (Dart, Skia/Impeller Canvas), React Native (JS Bridge), Kotlin Multiplatform (KMP - Logic Sharing), .NET MAUI (C#)",
        "Kiến trúc 3 tầng cốt lõi của Flutter: Framework (Dart) → Engine (C/C++) → Embedder (Platform-specific)",
        "Cơ chế giao tiếp phần cứng qua Platform Channels (MethodChannel, EventChannel)",
        "Cơ chế biên dịch JIT (Debug: Stateful Hot Reload vs Hot Restart) & AOT (Release: Native Machine Code) và kỹ thuật Tree Shaking"
      ],
      "content": "\n<h3>1. So sánh các mô hình phát triển Đa nền tảng</h3>\n<table style=\"width: 100%; border-collapse: collapse; margin-top: 10px;\">\n  <thead>\n    <tr style=\"border-bottom: 2px solid var(--border-color); text-align: left;\">\n      <th style=\"padding: 8px;\">Tiêu chí</th>\n      <th style=\"padding: 8px;\">Native</th>\n      <th style=\"padding: 8px;\">Hybrid (Cordova, Ionic)</th>\n      <th style=\"padding: 8px;\">Cross-platform (Flutter, RN)</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td style=\"padding: 8px;\"><b>Công nghệ</b></td>\n      <td style=\"padding: 8px;\">Java/Kotlin (Android), Swift/Obj-C (iOS)</td>\n      <td style=\"padding: 8px;\">HTML/CSS/JS (chạy qua WebView)</td>\n      <td style=\"padding: 8px;\">Flutter (Dart), React Native (JS), KMP (Kotlin)</td>\n    </tr>\n    <tr>\n      <td style=\"padding: 8px;\"><b>Hiệu năng</b></td>\n      <td style=\"padding: 8px;\">Tối ưu, mượt mà nhất</td>\n      <td style=\"padding: 8px;\">Thấp, dễ giật lag do chạy trong WebView</td>\n      <td style=\"padding: 8px;\">Gần Native (rất cao, 60–120 FPS)</td>\n    </tr>\n    <tr>\n      <td style=\"padding: 8px;\"><b>Codebase</b></td>\n      <td style=\"padding: 8px;\">Riêng biệt từng hệ điều hành</td>\n      <td style=\"padding: 8px;\">Một codebase duy nhất</td>\n      <td style=\"padding: 8px;\">Một codebase duy nhất (Native-like)</td>\n    </tr>\n  </tbody>\n</table>\n\n<h3>2. So sánh Kiến trúc các Công nghệ Đa nền tảng</h3>\n<ul>\n  <li><b>Flutter (Google):</b> Ngôn ngữ <b>Dart</b>. Tự vẽ giao diện trực tiếp từng điểm ảnh lên Canvas bằng engine đồ họa riêng (<b>Skia / Impeller</b>) mà không qua Native Bridge. Hiệu năng cao (60/120 FPS), giao diện đồng nhất 100%.</li>\n  <li><b>React Native (Meta):</b> Ngôn ngữ <b>JavaScript</b>. Sử dụng cầu nối bất đồng bộ (<b>JS Bridge</b> / JSI) để ánh xạ và điều khiển các thành phần UI Native của hệ điều hành.</li>\n  <li><b>Kotlin Multiplatform (JetBrains):</b> Triết lý <i>'Share logic, not UI'</i> — dùng chung tầng nghiệp vụ Kotlin, giao diện vẫn viết Native (SwiftUI, Jetpack Compose).</li>\n  <li><b>.NET MAUI (Microsoft):</b> Tiến hóa từ <b>Xamarin</b>, sử dụng ngôn ngữ <b>C#</b> và <b>XAML</b>.</li>\n</ul>\n\n<h3>3. Kiến trúc 3 Tầng Flutter, Platform Channels & Biên dịch JIT / AOT</h3>\n<ul>\n  <li><b>Tầng 1 — Framework (Dart):</b> Chứa toàn bộ thư viện giao diện Material Design, Cupertino (iOS), Widgets, Rendering, Animation và Gestures.</li>\n  <li><b>Tầng 2 — Engine (C/C++):</b> Chứa bộ máy đồ họa <b>Skia / Impeller</b>, Dart VM Runtime, xử lý text layout và kiến trúc I/O cấp thấp.</li>\n  <li><b>Tầng 3 — Embedder (Platform-specific):</b> Lớp nhúng riêng của từng hệ điều hành (Android, iOS, Windows, macOS, Linux, Web) để cấp Canvas, vòng lặp sự kiện và điều phối luồng.</li>\n  <li><b>Platform Channels (<code>MethodChannel</code>, <code>EventChannel</code>):</b> Cơ chế truyền thông điệp bất đồng bộ hai chiều giữa mã Dart và mã Native (Kotlin/Swift) để truy cập phần cứng hoặc SDK gốc của thiết bị.</li>\n  <li><b>JIT vs AOT & Tree Shaking:</b>\n    <ul>\n      <li><b>Debug Mode (JIT):</b> Biên dịch tức thời hỗ trợ <b>Stateful Hot Reload</b> (giữ nguyên State hiện tại) và <b>Hot Restart</b> (chạy lại từ <code>main()</code>, mất State).</li>\n      <li><b>Release Mode (AOT):</b> Biên dịch trước thành mã máy nhị phân gốc (ARM64/x86_64) cho tốc độ khởi động cực nhanh, kết hợp <b>Tree Shaking</b> loại bỏ mã dư thừa.</li>\n    </ul>\n  </li>\n</ul>\n"
    },
    "c10": {
      "title": "Chương 10: Nền tảng Bố cục, Giao diện & Kiến trúc Flutter (Phần III - 12 Chủ đề)",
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
    "c11": {
      "title": "Chương 11: Quản lý Trạng thái & Kiến trúc Flutter Nâng cao (Phần IV - 4 Chuyên đề Đồ án)",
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
      "id": "c1_36",
      "cat": "c1",
      "question": "Trong quá trình phát triển (Debug / Development), cơ chế biên dịch JIT (Just-In-Time) trên máy ảo Dart VM mang lại tính năng độc đáo nào cho lập trình viên Flutter?",
      "options": [
        "Tự động xuất ứng dụng thành file APK đóng gói hoàn chỉnh ngay lập tức",
        "Tính năng Stateful Hot Reload: cập nhật mã nguồn và hiển thị thay đổi lên màn hình trong chưa đầy 1 giây mà vẫn giữ nguyên trạng thái ứng dụng",
        "Mã hóa toàn bộ mã nguồn ứng dụng sang dạng nhị phân native không thể đảo ngược",
        "Giảm dung lượng file cài đặt xuống dưới 1MB"
      ],
      "answer": 1,
      "explain": "Theo Slide Chương 2 (trang 5 & 11): Dart VM với cơ chế biên dịch JIT (Just-In-Time) cho phép tải mã mới trực tiếp vào bộ nhớ máy ảo đang chạy, tạo nên tính năng Stateful Hot Reload trứ danh giúp sửa UI/logic cực nhanh trong môi trường debug.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c1_37",
      "cat": "c1",
      "question": "Khi biên dịch ứng dụng để phát hành ra môi trường thực tế (Release / Production), Dart sử dụng cơ chế biên dịch AOT (Ahead-Of-Time) nhằm mục đích chính là gì?",
      "options": [
        "Để có thể tiếp tục kích hoạt Hot Reload khi người dùng cuối đang sử dụng app",
        "Biên dịch mã Dart trực tiếp sang mã máy native (ARM/x64 nhị phân) trước khi chạy, giúp ứng dụng khởi động tức thì và tối ưu hiệu suất tối đa",
        "Dịch toàn bộ mã nguồn sang ngôn ngữ Java để chạy trên máy ảo Dalvik",
        "Cho phép nhúng mã nguồn thô vào gói cài đặt để chạy trên trình duyệt web"
      ],
      "answer": 1,
      "explain": "Theo Slide Chương 2 (trang 5 & 11): Chế độ AOT (Ahead-Of-Time) biên dịch trực tiếp mã Dart sang mã máy native (nhị phân ARM cho mobile, x64 cho desktop) trước khi chạy. Điều này giúp ứng dụng không cần máy ảo JIT cồng kềnh, khởi động nhanh và hiệu năng mượt mà 60-120fps.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c1_40",
      "cat": "c1",
      "question": "Khẳng định nào sau đây là ĐÚNG NHẤT về mô hình kiểu dữ liệu và hướng đối tượng trong ngôn ngữ Dart?",
      "options": [
        "Dart có các kiểu dữ liệu nguyên thủy (primitive types) độc lập giống như int, boolean trong Java/C++",
        "Trong Dart, mọi thứ đều là đối tượng (Everything is an object); mọi giá trị kể cả số (int, double), boolean hay hàm (Function) đều là các instance kế thừa từ lớp Object",
        "Dart không hỗ trợ tính kế thừa mà chỉ dùng con trỏ cấu trúc",
        "Các số nguyên int trong Dart không có phương thức nào đi kèm"
      ],
      "answer": 1,
      "explain": "Trong Dart, triết lý thiết kế cốt lõi là 'Everything is an object'. Không hề có kiểu primitive riêng biệt; các số nguyên int, chuỗi String, thậm chí giá trị null (trong null-safe) hay chính các hàm (First-class functions) đều là các Object.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c1_m2",
      "cat": "c1",
      "question": "Những nhận định nào sau đây ĐÚNG về vùng nhớ chuẩn tắc (Canonicalized memory) của hằng số `const` trong Dart?",
      "options": [
        "Mọi biểu thức hằng const có cùng cấu trúc và giá trị được tái sử dụng cùng một ô nhớ duy nhất",
        "Toán tử so sánh đồng nhất identical(a, b) giữa hai đối tượng const tương đương sẽ luôn trả về true",
        "Hằng số const được cấp phát động lại trong bộ nhớ heap mỗi khi hàm chứa nó được gọi",
        "Sử dụng const giúp giảm tải đáng kể cho bộ thu gom rác (Garbage Collector) và tiết kiệm RAM"
      ],
      "answer": [
        0,
        1,
        3
      ],
      "explain": "Dart chuẩn tắc hóa (canonicalize) các hằng số `const` tại thời điểm biên dịch (compile-time). Các đối tượng `const` có cùng nội dung sẽ cùng trỏ về một vùng nhớ duy nhất, do đó `identical()` luôn trả về `true` và bộ thu gom rác (GC) không phải dọn dẹp các instance trùng lặp. Đáp án C sai vì `const` không bị cấp phát động lại mỗi lần gọi hàm.",
      "trap": false,
      "difficulty": "hard",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c1_k1",
      "cat": "c1",
      "question": "Sự khác biệt kỹ thuật cốt lõi giữa hai từ khóa `final` và `const` trong ngôn ngữ Dart là gì?",
      "options": [
        "`final` chỉ có thể gán giá trị một lần tại thời điểm chạy (Runtime); `const` là hằng số bắt buộc phải xác định giá trị ngay tại thời điểm biên dịch (Compile-time)",
        "`const` có thể thay đổi giá trị bên trong List hoặc Map, còn `final` thì không",
        "`final` chỉ dùng được cho số nguyên, `const` chỉ dùng được cho chuỗi",
        "Không có sự khác biệt nào về bộ nhớ hay thời điểm khởi tạo"
      ],
      "answer": 0,
      "explain": "`final` là Runtime constant (mỗi lần chạy khởi tạo một đối tượng mới nếu không phải literal const); còn `const` là Compile-time constant và bất biến sâu toàn bộ cấu trúc dữ liệu bên trong.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c1_k2",
      "cat": "c1",
      "question": "Sự khác biệt kỹ thuật giữa kiểu dữ liệu `Object` (hoặc `Object?`) và `dynamic` trong Dart là gì?",
      "options": [
        "`Object` tắt hoàn toàn kiểm tra kiểu, còn `dynamic` luôn kiểm tra kiểu lúc biên dịch",
        "`Object` vẫn được trình biên dịch kiểm tra kiểu tĩnh an toàn (chỉ cho phép gọi các phương thức chung như `toString`, `hashCode` trừ khi ép kiểu); còn `dynamic` tắt kiểm tra kiểu lúc biên dịch và trì hoãn sang lúc chạy (Runtime)",
        "`dynamic` nhanh hơn `Object` gấp nhiều lần vì không cần cấp phát bộ nhớ",
        "`Object` không thể lưu trữ được các giá trị kiểu số hoặc chuỗi"
      ],
      "answer": 1,
      "explain": "Trong Dart, `Object` là lớp gốc của hệ thống kiểu tĩnh nên trình biên dịch vẫn kiểm soát được an toàn kiểu. Ngược lại, `dynamic` cho phép gọi bất kỳ tên hàm nào lúc viết code và chỉ phát hiện lỗi (nếu sai) tại Runtime (`NoSuchMethodError`).",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c1_k3",
      "cat": "c1",
      "question": "Từ khóa `late` trong Dart giải quyết hai bài toán kỹ thuật chính nào đối với biến Non-nullable?",
      "options": [
        "Cho phép khai báo biến Non-nullable mà chưa cần gán giá trị ngay lúc khởi tạo (sẽ gán trước khi đọc) và hỗ trợ khởi tạo lười (Lazy initialization) cho các tác vụ tốn tài nguyên",
        "Biến một biến thông thường thành hằng số toàn cục dùng chung trên mọi luồng",
        "Cho phép biến Non-nullable tự động nhận giá trị `null` khi đọc nếu chưa gán",
        "Tự động giải phóng biến khỏi bộ nhớ ngay sau khi đọc xong"
      ],
      "answer": 0,
      "explain": "`late` giúp trì hoãn việc cấp phát/gán giá trị cho biến Non-nullable đến tận lúc biến thực sự được đọc (Lazy initialization), rất hữu ích cho controller trong Flutter hay biến phụ thuộc `this`.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c1_k4",
      "cat": "c1",
      "question": "Khi khai báo một biến bằng từ khóa `var` kèm giá trị khởi tạo ban đầu (suy luận kiểu), điều gì xảy ra nếu sau đó gán giá trị thuộc kiểu dữ liệu khác cho biến đó?",
      "options": [
        "Trình biên dịch tự động chuyển kiểu biến sang kiểu mới giống JavaScript",
        "Trình biên dịch báo lỗi ngay tại Compile-time vì `var` đã khóa cố định kiểu tĩnh suy luận được lúc khởi tạo",
        "Chương trình vẫn biên dịch bình thường và bỏ qua phép gán thứ hai",
        "Biến tự động chuyển thành kiểu `dynamic`"
      ],
      "answer": 1,
      "explain": "Dart là ngôn ngữ định kiểu tĩnh (Statically typed). `var` chỉ là cơ chế suy luận kiểu tại lúc viết code (Type Inference); một khi kiểu đã được xác định thì biến không thể đổi sang kiểu khác.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c1_k5",
      "cat": "c1",
      "question": "Kỹ thuật **Tree Shaking** (Dead Code Elimination) được bộ biên dịch Dart AOT áp dụng khi đóng gói bản Release mang lại lợi ích gì?",
      "options": [
        "Tự động định dạng lại cấu trúc cây thư mục dự án",
        "Phân tích đồ thị gọi hàm để tự động loại bỏ các lớp, hàm và mã thư viện không bao giờ được gọi tới, giúp giảm mạnh dung lượng file cài đặt và tăng tốc khởi động",
        "Tạo thêm các luồng CPU dự phòng khi ứng dụng bị quá tải",
        "Tự động nén độ phân giải toàn bộ hình ảnh trong ứng dụng"
      ],
      "answer": 1,
      "explain": "Nhờ hệ thống kiểu tĩnh chặt chẽ (Sound Type System), trình biên dịch AOT xác định chính xác phần code nào không bao giờ được thực thi để loại bỏ sạch sẽ khỏi mã nhị phân phát hành.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c1_k6",
      "cat": "c1",
      "question": "Khái niệm **Sound Type System** (Hệ thống kiểu an toàn tuyệt đối) trong ngôn ngữ Dart đảm bảo điều gì?",
      "options": [
        "Một biểu thức đã có kiểu tĩnh xác định sẽ KHÔNG BAO GIỜ chứa một giá trị thuộc kiểu không tương thích tại thời điểm chạy (Runtime)",
        "Mọi biến trong chương trình đều có thể tự động đổi kiểu giữa số và chuỗi",
        "Chương trình không cần dùng bất kỳ cơ chế xử lý ngoại lệ nào",
        "Toàn bộ dữ liệu đều được lưu dưới dạng chuỗi JSON"
      ],
      "answer": 0,
      "explain": "Tính chất 'Soundness' đảm bảo kết hợp giữa phân tích tĩnh lúc biên dịch và kiểm tra lúc chạy khiến không bao giờ xảy ra sai lệch kiểu ngầm, tạo tiền đề cho tối ưu hiệu năng AOT và Sound Null Safety.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c1_k7",
      "cat": "c1",
      "question": "Sự khác biệt giữa hai hàm xuất dữ liệu ra console `print()` và `stdout.write()` trong Dart là gì?",
      "options": [
        "`print()` tự động xuống dòng sau khi in; còn `stdout.write()` (thuộc thư viện `dart:io`) in trực tiếp ra luồng chuẩn mà KHÔNG tự động xuống dòng",
        "`stdout.write()` chỉ in được số nguyên, không in được chuỗi",
        "`print()` chỉ chạy ở chế độ Release",
        "Không có sự khác biệt nào giữa hai hàm"
      ],
      "answer": 0,
      "explain": "`print()` tiện dụng và luôn thêm ký tự xuống dòng `\\n`, còn `stdout.write()` hữu ích khi muốn người dùng nhập liệu trên cùng một dòng với câu nhắc.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c1_k8",
      "cat": "c1",
      "question": "Những đặc tính kỹ thuật cốt lõi nào sau đây mô tả ĐÚNG về ngôn ngữ lập trình Dart?",
      "options": [
        "Hỗ trợ biên dịch kép: cả JIT (phục vụ Hot Reload khi phát triển) và AOT (ra mã máy gốc hiệu năng cao khi phát hành)",
        "Thuần hướng đối tượng (Everything is an object — mọi giá trị kể cả số và hàm đều là đối tượng)",
        "Hệ thống kiểu tĩnh chặt chẽ (Sound Type System) kèm Sound Null Safety ngăn lỗi null tại runtime",
        "Chạy mặc định trên mô hình đa luồng chia sẻ chung toàn bộ vùng nhớ heap giữa các luồng"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Dart biên dịch kép JIT/AOT, thuần hướng đối tượng và có Sound Null Safety. Phát biểu thứ 4 sai vì Dart chạy đơn luồng với Event Loop, và khi xử lý song song sẽ dùng Isolate với vùng nhớ độc lập hoàn toàn (Shared-nothing), không chia sẻ heap.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c1_k9",
      "cat": "c1",
      "question": "Những khẳng định nào sau đây ĐÚNG về hành vi của biến `final`, `const` và `late` trong quản lý bộ nhớ và vòng đời biến?",
      "options": [
        "Biến `final` đối với kiểu Collection (như List/Map) vẫn cho phép thêm hoặc sửa các phần tử bên trong nếu bản thân Collection đó không phải `const`",
        "Biến `const` luôn bất biến hoàn toàn ở mọi cấp độ và được chuẩn tắc hóa (Canonicalized) để tái sử dụng chung ô nhớ",
        "Đọc một biến `late` khi chưa từng được gán giá trị sẽ ném ngoại lệ `LateInitializationError` tại Runtime",
        "Biến `const` được phép nhận giá trị trả về từ các hàm chỉ tính toán được lúc chạy như `DateTime.now()`"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`final` chỉ khóa tham chiếu biến không cho trỏ sang đối tượng khác; `const` bất biến sâu và canonicalized; đọc biến `late` chưa gán gây `LateInitializationError`. `const` không thể gán giá trị chỉ có ở Runtime như `DateTime.now()`.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c1_s1",
      "cat": "c1",
      "question": "Trong Dart, kiểu dữ liệu nào đại diện cho số thực dấu phẩy động (ví dụ 3.14, 2.0)?",
      "options": [
        "float",
        "double",
        "decimal",
        "real"
      ],
      "answer": 1,
      "explain": "Trong hệ thống kiểu số của Dart chỉ có `int` (số nguyên), `double` (số thực 64-bit) và lớp cha `num`. Dart không có kiểu `float` hay `decimal`.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c1_s2",
      "cat": "c1",
      "question": "Lớp cha chung của cả hai kiểu số nguyên (`int`) và số thực (`double`) trong Dart là kiểu nào?",
      "options": [
        "number",
        "num",
        "ObjectNum",
        "var"
      ],
      "answer": 1,
      "explain": "`num` là lớp trừu tượng cha của cả `int` và `double`, cho phép một biến kiểu `num` có thể chứa giá trị nguyên hoặc thực.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c1_s3",
      "cat": "c1",
      "question": "Điểm bắt đầu thực thi mặc định của mọi chương trình Dart/Flutter là hàm nào?",
      "options": [
        "start()",
        "run()",
        "main()",
        "init()"
      ],
      "answer": 2,
      "explain": "Mọi ứng dụng Dart và Flutter đều bắt đầu thực thi từ hàm top-level `main()`.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c1_b1",
      "cat": "c1",
      "question": "Xét về họ cú pháp (Syntax family), ngôn ngữ lập trình Dart có cấu trúc cú pháp cơ bản (dấu chấm phẩy `;`, cặp ngoặc nhọn `{ }`, vòng lặp `for`/`while`, rẽ nhánh `if`/`switch`, hàm `main()`) gần giống nhất với họ ngôn ngữ nào?",
      "options": [
        "Họ ngôn ngữ C-style (như C, Java, C#)",
        "Ngôn ngữ dựa trên thụt lề như Python",
        "Ngôn ngữ đánh dấu thẻ như HTML/XML",
        "Ngôn ngữ truy vấn cơ sở dữ liệu SQL"
      ],
      "answer": 0,
      "explain": "Dart thuộc họ ngôn ngữ C-style (C, C++, Java, C#, JavaScript), sử dụng dấu `;` kết thúc câu lệnh, `{ }` phân khối lệnh và khởi chạy từ `main()`, giúp người đã biết C/Java tiếp cận rất nhanh.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c1_b2",
      "cat": "c1",
      "question": "So với ngôn ngữ C truyền thống, ngôn ngữ Dart có những điểm khác biệt nền tảng quan trọng nào sau đây?",
      "options": [
        "Dart là ngôn ngữ thuần hướng đối tượng (mọi giá trị đều là đối tượng), còn C là ngôn ngữ hướng thủ tục",
        "Dart quản lý bộ nhớ tự động bằng Garbage Collector (bộ thu gom rác), không phải cấp phát/giải phóng thủ công như `malloc`/`free` trong C",
        "Dart có hệ thống Sound Null Safety bảo vệ chống lỗi truy cập null, còn C có thể truy cập con trỏ null gây lỗi phân đoạn",
        "Dart bắt buộc lập trình viên phải tự quản lý địa chỉ con trỏ bộ nhớ trực tiếp bằng toán tử `&` và `*`"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Dù mang cú pháp C-style quen thuộc, Dart khác C về bản chất: thuần OOP, có Garbage Collector tự động thu hồi bộ nhớ và có Sound Null Safety, đồng thời không dùng con trỏ bộ nhớ thủ công trực tiếp như C.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c1_b3",
      "cat": "c1",
      "question": "Theo bài giảng Dart cơ bản, hai kiểu số cơ bản `int` và `double` trên nền tảng Dart VM có kích thước biểu diễn tiêu chuẩn là bao nhiêu bit?",
      "options": [
        "16-bit",
        "32-bit",
        "64-bit (`int` là số nguyên có dấu 64-bit, `double` là số thực dấu chấm động 64-bit chuẩn IEEE 754)",
        "8-bit"
      ],
      "answer": 2,
      "explain": "Trên Dart VM (Mobile/Desktop), `int` biểu diễn số nguyên có dấu tối đa 64-bit và `double` là số thực dấu chấm động 64-bit theo chuẩn IEEE 754.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c1_b4",
      "cat": "c1",
      "question": "Theo bài giảng về phạm vi và tham chiếu biến trong Dart, khi gán một biến kiểu danh sách hoặc đối tượng (ví dụ `b = a`) rồi sửa phần tử thông qua `b`, điều gì xảy ra với `a`?",
      "options": [
        "Cả `a` và `b` đều thay đổi giống nhau vì cả hai cùng trỏ (tham chiếu) tới CÙNG một vùng nhớ đối tượng, không tự động sao chép sang vùng nhớ mới",
        "`a` hoàn toàn không bị ảnh hưởng vì phép gán luôn tự động nhân bản (deep copy) toàn bộ vùng nhớ",
        "Chương trình ném ngoại lệ vì hai biến không thể trỏ chung vùng nhớ",
        "Biến `a` tự động bị xóa sau khi gán sang `b`"
      ],
      "answer": 0,
      "explain": "Trong Dart, mọi biến đều giữ tham chiếu (reference) tới đối tượng trên Heap. Khi gán `b = a`, hai biến cùng trỏ về một đối tượng duy nhất trừ khi bạn chủ động tạo bản sao mới (như `List.from(a)` hoặc `[...a]`).",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c1_b5",
      "cat": "c1",
      "question": "Phân biệt đúng hai khái niệm **Phạm vi Toàn cục (Global / Top-level Scope)** và **Phạm vi Cục bộ (Local Scope)** của biến trong Dart?",
      "options": [
        "Biến toàn cục khai báo bên ngoài mọi hàm/lớp và có thể truy cập trong phạm vi toàn file/chương trình; biến cục bộ khai báo bên trong hàm hoặc khối lệnh `{ }` và chỉ tồn tại trong khối đó",
        "Biến cục bộ có thể truy cập từ bất kỳ hàm nào khác trong chương trình",
        "Biến toàn cục chỉ tồn tại trong vòng lặp `for`",
        "Dart không cho phép khai báo biến bên ngoài hàm `main()`"
      ],
      "answer": 0,
      "explain": "Biến khai báo ở cấp cao nhất (ngoài hàm/lớp) thuộc phạm vi toàn cục của thư viện; biến khai báo trong hàm hay cặp ngoặc `{ }` chỉ có hiệu lực bên trong khối lệnh bao quanh nó.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c1_b6",
      "cat": "c1",
      "question": "Theo quy ước đặt tên chuẩn (Naming Conventions) của Dart, cách viết tên nào tương ứng đúng với từng thành phần?",
      "options": [
        "`UpperCamelCase` (PascalCase, viết hoa chữ cái đầu mỗi từ) cho tên Class, Enum, Mixin, Extension",
        "`lowerCamelCase` (viết thường từ đầu, viết hoa các từ sau) cho tên biến, tham số và tên hàm",
        "`lowercase_with_underscores` (chữ thường nối bằng gạch dưới) cho tên file `.dart` và tên thư mục/package",
        "Bắt buộc dùng chữ IN HOA TOÀN BỘ cho tất cả tên biến thông thường"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Chuẩn Dart style guide quy định: Class/Enum dùng `UpperCamelCase` (`StudentModel`), biến/hàm/hằng dùng `lowerCamelCase` (`userName`, `fetchData`), còn file/package dùng `snake_case` (`user_profile.dart`).",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c1_b7",
      "cat": "c1",
      "question": "Trong ngôn ngữ Dart, cơ chế quản lý bộ nhớ của các đối tượng được tạo ra trong quá trình chạy (Runtime) do thành phần nào đảm nhiệm?",
      "options": [
        "Lập trình viên phải tự gọi hàm `free()` và `delete()` cho mọi đối tượng",
        "Bộ thu gom rác tự động (Garbage Collector - GC) của Dart VM tự động phát hiện và thu hồi các đối tượng trên vùng nhớ Heap không còn biến nào tham chiếu tới",
        "Hệ điều hành khởi động lại ứng dụng mỗi 5 phút để xóa RAM",
        "Lưu toàn bộ đối tượng xuống ổ cứng thay vì RAM"
      ],
      "answer": 1,
      "explain": "Giống Java/C#, Dart VM tích hợp Garbage Collector (GC) thế hệ mới giúp giải phóng tự động các đối tượng không còn được tham chiếu, tránh rò rỉ bộ nhớ thủ công như C/C++.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "cat": "c1",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int a = 5, b = 10;\n  print('Tổng là ${a + b}');\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "Tổng là 5 + 10",
        "Tổng là 15",
        "Tổng là ${a + b}",
        "Tổng là ${15}"
      ],
      "answer": 1,
      "explain": "Cú pháp nội suy chuỗi `${biểu_thức}` tính toán giá trị biểu thức bên trong ngoặc nhọn ($5 + 10 = 15$) và nhúng vào chuỗi &rarr; in ra 'Tổng là 15'.",
      "id": "c1_1",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c1",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  var lang = 'Dart';\n  var s = r'Học $lang \\n rất vui';\n  print(s);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "Học Dart \\n rất vui",
        "Học $lang \\n rất vui (in nguyên văn không nội suy và không xuống dòng)",
        "Học Dart (xuống dòng) rất vui",
        "Báo lỗi cú pháp"
      ],
      "answer": 1,
      "explain": "Tiền tố `r` tạo chuỗi thô (raw string), các ký tự `$lang` và `\\n` được giữ nguyên bản dưới dạng text, không bị nội suy biến và không bị chuyển thành ký tự xuống dòng.",
      "id": "c1_2",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c1",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  const a = 'Dart';\n  const b = 'Dart';\n  print(identical(a, b));\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "false",
        "true",
        "null",
        "Lỗi compile"
      ],
      "answer": 1,
      "explain": "Cơ chế Canonicalization: trong Dart, các hằng số compile-time `const` có cùng nội dung chuỗi sẽ được tái sử dụng chung một đối tượng trong bộ nhớ &rarr; `identical(a, b)` trả về `true`.",
      "id": "c1_3",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c1",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  var text = 'Hello ' 'Dart ' 'Language';\n  print(text);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "Hello Dart Language",
        "['Hello ', 'Dart ', 'Language']",
        "Lỗi biên dịch",
        "Hello"
      ],
      "answer": 0,
      "explain": "Dart cho phép ghép các chuỗi hằng số đặt liền kề nhau mà không cần toán tử `+` &rarr; kết quả là `'Hello Dart Language'`.",
      "id": "c1_4",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c1",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int x = 10;\n  {\n    int x = 20;\n    print(x);\n  }\n  print(x);\n}\n```\nKết quả in ra màn hình lần lượt là:",
      "options": [
        "20 rồi 20",
        "20 rồi 10",
        "10 rồi 20",
        "Lỗi biên dịch do trùng tên biến"
      ],
      "answer": 1,
      "explain": "Phạm vi biến theo khối (Block scope): biến `x` trong khối con che khuất biến ngoài và in `20`. Khi ra khỏi khối con, biến ngoài vẫn giữ nguyên giá trị `10`.",
      "id": "c1_5",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c1",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  var result = 5 / 2;\n  print(result.runtimeType);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "int",
        "double",
        "num",
        "float"
      ],
      "answer": 1,
      "explain": "Toán tử chia `/` trong Dart luôn luôn trả về kiểu `double`, do đó biến `result` được suy luận là `double`.",
      "id": "c1_6",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c1",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int? a;\n  print(a);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "0",
        "null",
        "undefined",
        "Lỗi runtime"
      ],
      "answer": 1,
      "explain": "Trong Sound Null Safety, mọi biến có kiểu Nullable (`Type?`) nếu không được gán giá trị khởi tạo sẽ mặc định mang giá trị `null`.",
      "id": "c1_7",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c1",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  print(int.tryParse('  42  '));\n  print(int.tryParse('42'));\n}\n```\nKết quả in ra màn hình lần lượt là:",
      "options": [
        "42 và 42",
        "null và 42",
        "null và null",
        "0 và 42"
      ],
      "answer": 1,
      "explain": "`int.tryParse()` không tự động cắt khoảng trắng thừa ở hai đầu, do đó `'  42  '` parse thất bại và trả về `null`. Chuỗi `'42'` parse thành công ra `42`.",
      "id": "c1_8",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c1",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  Object a = 'Dart';\n  dynamic b = 'Dart';\n  print(b.length);\n  print(a.length);\n}\n```\nĐiều gì sẽ xảy ra khi biên dịch và chạy đoạn code trên?",
      "options": [
        "Cả hai dòng print đều in ra 4",
        "Dòng print(b.length) in ra 4, dòng print(a.length) bị LỖI COMPILE",
        "Cả hai dòng đều lỗi compile",
        "Lỗi NoSuchMethodError lúc runtime"
      ],
      "answer": 1,
      "explain": "`dynamic` bỏ qua kiểm tra kiểu tại compile time nên `b.length` hợp lệ. `Object` kiểm tra kiểu tĩnh và lớp Object không định nghĩa thuộc tính `.length`, do đó `a.length` báo lỗi biên dịch.",
      "id": "c1_9",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c1",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  final list = const [1, 2, 3];\n  list.add(4);\n  print(list);\n}\n```\nĐiều gì sẽ xảy ra khi chạy đoạn code trên?",
      "options": [
        "In ra [1, 2, 3, 4]",
        "Lỗi biên dịch tại dòng list.add(4)",
        "Ném ngoại lệ UnsupportedError lúc runtime",
        "In ra [1, 2, 3]"
      ],
      "answer": 2,
      "explain": "List được tạo bởi `const` là bất biến (unmodifiable). Gọi phương thức `list.add(4)` sẽ ném ngoại lệ `UnsupportedError: Cannot add to an unmodifiable list` lúc runtime.",
      "id": "c1_10",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c1",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  late final int score;\n  score = 100;\n  score = 200;\n  print(score);\n}\n```\nĐiều gì sẽ xảy ra khi chạy đoạn code trên?",
      "options": [
        "In ra 200",
        "In ra 100",
        "Ném ngoại lệ LateInitializationError lúc runtime",
        "Lỗi biên dịch tại dòng score = 200"
      ],
      "answer": 2,
      "explain": "Biến `late final` chỉ được phép gán đúng 1 lần tại runtime. Cố tình gán lần thứ hai (`score = 200`) sẽ ném ngoại lệ `LateInitializationError`.",
      "id": "c1_11",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c1",
      "question": "Cho đoạn code sau:\n\n```dart\nlate String description;\nvoid main() {\n  print(description);\n}\n```\nĐiều gì sẽ xảy ra khi thực thi chương trình?",
      "options": [
        "In ra null",
        "In ra chuỗi rỗng ''",
        "Ném ngoại lệ LateInitializationError lúc runtime",
        "Lỗi compile tại dòng khai báo"
      ],
      "answer": 2,
      "explain": "Biến `late` non-nullable bắt buộc phải được gán giá trị trước khi đọc. Đọc khi chưa gán sẽ ném ngoại lệ `LateInitializationError` lúc runtime.",
      "id": "c1_12",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c1",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  var score = 10;\n  score = 20;\n  score = 'point';\n}\n```\nĐiều gì xảy ra khi biên dịch chương trình trên?",
      "options": [
        "Biên dịch thành công, score nhận giá trị 'point'",
        "Lỗi biên dịch tại dòng 4 vì score đã được suy luận cố định là kiểu int",
        "Lỗi biên dịch tại dòng 3",
        "Chỉ có cảnh báo warning"
      ],
      "answer": 1,
      "explain": "Khi khai báo `var score = 10;`, Dart suy luận cố định `score` là `int`. Không thể gán chuỗi String cho biến kiểu int.",
      "id": "c1_13",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c1",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  var height = 1.75;\n  print('Chiều cao: $heightm');\n}\n```\nĐiều gì xảy ra khi chạy đoạn code trên?",
      "options": [
        "In ra Chiều cao: 1.75m",
        "In ra Chiều cao: $heightm",
        "Lỗi biên dịch vì compiler tìm biến heightm không tồn tại",
        "In ra Chiều cao: 1.75"
      ],
      "answer": 2,
      "explain": "Ký tự 'm' viết dính liền với `$height` khiến Dart tìm kiếm biến tên `heightm`. Để viết dính liền đúng phải dùng `${height}m`.",
      "id": "c1_14",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c1",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  final int x = 10;\n  x = 20;\n  print(x);\n}\n```\nKết quả khi biên dịch là gì?",
      "options": [
        "Biên dịch thành công và in ra 20",
        "Lỗi biên dịch vì biến final không thể gán lại",
        "In ra 10",
        "Lỗi runtime"
      ],
      "answer": 1,
      "explain": "Biến `final` chỉ được gán giá trị duy nhất một lần. Gán lại `x = 20` gây lỗi biên dịch ngay lập tức.",
      "id": "c1_15",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c1",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  // Cần khai báo apiUrl là một hằng số bất biến tại thời điểm biên dịch (compile-time constant):\n  ___\n  print(apiUrl);\n}\n```\nCần điền câu lệnh nào trong 4 trường hợp dưới đây vào chỗ trống `___`?",
      "options": [
        "const String apiUrl = 'https://api.example.com';",
        "final String apiUrl = DateTime.now().toString();",
        "late const String apiUrl = 'https://api.example.com';",
        "static String apiUrl = 'https://api.example.com';"
      ],
      "answer": 0,
      "explain": "Từ khóa `const` dùng để khai báo hằng số bất biến tại compile-time. `DateTime.now()` là runtime nên không dùng const được; `late const` là cú pháp không hợp lệ; `static` chỉ dùng bên trong class.",
      "id": "c1_16",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c1",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  // Cần ghi nhận thời điểm khởi chạy ứng dụng (chỉ gán 1 lần tại runtime và không thể sửa đổi sau đó):\n  ___\n  print('Khởi chạy lúc: $startTime');\n}\n```\nCần điền câu lệnh nào trong 4 trường hợp dưới đây vào chỗ trống `___`?",
      "options": [
        "final DateTime startTime = DateTime.now();",
        "const DateTime startTime = DateTime.now();",
        "var DateTime startTime = DateTime.now();",
        "static final startTime = DateTime.now();"
      ],
      "answer": 0,
      "explain": "`DateTime.now()` lấy giá trị thời gian thực thi (runtime). Để biến chỉ được gán một lần duy nhất lúc runtime, bắt buộc phải dùng `final`. Dùng `const` sẽ bị lỗi biên dịch.",
      "id": "c1_17",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c1",
      "question": "Cho đoạn code sau:\n\n```dart\nclass ProfileService {\n  // Cần khai báo biến cấu hình non-nullable sẽ được khởi tạo trễ trước khi sử dụng:\n  ___\n  void init() {\n    config = 'Server Config Loaded';\n  }\n}\n```\nCần điền câu lệnh khai báo nào vào chỗ trống `___`?",
      "options": [
        "late String config;",
        "String? config = late;",
        "lazy String config;",
        "const String config;"
      ],
      "answer": 0,
      "explain": "Từ khóa `late` cho phép trì hoãn việc gán giá trị cho một biến non-nullable, cam kết rằng biến sẽ được gán trước khi bị truy xuất.",
      "id": "c1_18",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c1",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  double length = 12.5;\n  double width = 8.0;\n  // Muốn in ra màn hình chính xác: 'Diện tích: 100.0m2'\n  print(___);\n}\n```\nCần điền biểu thức nào vào chỗ trống `___`?",
      "options": [
        "'Diện tích: ${length * width}m2'",
        "'Diện tích: $length * width m2'",
        "'Diện tích: ' + length * width + 'm2'",
        "'Diện tích: ${length * width m2}'"
      ],
      "answer": 0,
      "explain": "Để tính toán biểu thức và gắn liền đơn vị đo `m2` ngay sau kết quả, bắt buộc phải bọc biểu thức trong cặp ngoặc nhọn `${length * width}` &rarr; `'Diện tích: ${length * width}m2'`.",
      "id": "c1_19",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c1",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  String userInput = '  abc  ';\n  // Chuyển chuỗi thành số nguyên an toàn, nếu chuỗi rác/lỗi thì nhận giá trị mặc định là 0:\n  int quantity = ___\n  print(quantity); // In ra: 0\n}\n```\nCần điền biểu thức nào vào chỗ trống `___`?",
      "options": [
        "int.tryParse(userInput.trim()) ?? 0;",
        "int.parse(userInput.trim()) ?? 0;",
        "int.tryParse(userInput) == null ? userInput : 0;",
        "(userInput as int?) ?? 0;"
      ],
      "answer": 0,
      "explain": "`int.tryParse()` trả về `null` nếu chuỗi không hợp lệ thay vì ném ngoại lệ như `int.parse()`. Kết hợp với toán tử `?? 0` sẽ gán giá trị mặc định là 0 một cách an toàn tuyệt đối.",
      "id": "c1_20",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "id": "c2_m1",
      "cat": "c2",
      "question": "Những toán tử nào sau đây thuộc nhóm toán tử Null-aware (an toàn khi xử lý giá trị null) trong Dart?",
      "options": [
        "?.",
        "??",
        "??=",
        "~/"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Các toán tử Null-aware trong Dart bao gồm: `?.` (Null-aware access / method invocation), `??` (If-null / Null-coalescing fallback), `??=` (Null-aware assignment). Còn toán tử `~/` là phép chia lấy phần nguyên (Truncating division) thuộc nhóm toán tử số học.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c2_m2",
      "cat": "c2",
      "question": "Những biểu thức kiểm tra hoặc toán tử nào sau đây luôn trả về giá trị kiểu `bool` trong Dart?",
      "options": [
        "x is int",
        "obj is! String",
        "identical(a, b)",
        "s as String"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`is` và `is!` là toán tử kiểm tra kiểu trả về `bool`. `identical(a, b)` là hàm kiểm tra xem 2 biến có trỏ tới cùng một địa chỉ bộ nhớ hay không, trả về `bool`. Trong khi đó, `as` là toán tử ép kiểu (Type cast), nó trả về đối tượng với kiểu dữ liệu mới hoặc ném ngoại lệ `TypeError` nếu không ép được, chứ không trả về giá trị kiểu `bool`.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c2_t1",
      "cat": "c2",
      "question": "Trong ngôn ngữ Dart, phép chia thông thường bằng toán tử `/` giữa hai số nguyên (ví dụ `5 / 2`) luôn trả về kiểu dữ liệu nào?",
      "options": [
        "int (làm tròn xuống)",
        "double (số thực)",
        "num (tự động đổi giữa int và double)",
        "String"
      ],
      "answer": 1,
      "explain": "Trong Dart, toán tử `/` luôn trả về kết quả kiểu `double` (ví dụ `4 / 2` cho `2.0`). Để chia lấy phần nguyên kiểu `int`, Dart cung cấp toán tử riêng là `~/`.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c2_t2",
      "cat": "c2",
      "question": "Toán tử nào sau đây trong Dart dùng để thực hiện phép chia lấy phần nguyên (Truncating division)?",
      "options": [
        "//",
        "div",
        "~/",
        "%"
      ],
      "answer": 2,
      "explain": "Dart sử dụng toán tử `~/` để chia lấy phần nguyên (ví dụ `7 ~/ 2` cho kết quả `3`). Ký hiệu `//` trong Dart dùng để viết chú thích (comment) một dòng.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c2_t3",
      "cat": "c2",
      "question": "Cơ chế đánh giá đoản mạch (Short-circuit evaluation) của hai toán tử logic `&&` và `||` hoạt động như thế nào?",
      "options": [
        "Luôn tính toán cả hai vế rồi mới kết luận kết quả",
        "Nếu vế trái đã đủ quyết định kết quả (false với &&, hoặc true với ||) thì vế phải sẽ KHÔNG được thực thi",
        "Chỉ áp dụng cho kiểu số nguyên, không áp dụng cho biểu thức điều kiện",
        "Tự động bỏ qua lỗi cú pháp ở vế phải"
      ],
      "answer": 1,
      "explain": "Short-circuit evaluation giúp tối ưu hiệu năng và tránh lỗi (như kiểm tra `obj != null && obj.isValid`): nếu vế trái của `&&` là `false` hoặc vế trái của `||` là `true`, Dart dừng lại và không đánh giá vế phải nữa.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c2_t4",
      "cat": "c2",
      "question": "Sự khác biệt cơ bản giữa toán tử tăng tiền tố (`++x`) và hậu tố (`x++`) khi nằm trong một biểu thức gán hoặc in là gì?",
      "options": [
        "Không có sự khác biệt nào",
        "`++x` tăng giá trị trước rồi mới trả về giá trị mới; `x++` trả về giá trị cũ trước rồi mới tăng lên 1",
        "`++x` chỉ dùng trong vòng lặp for, `x++` chỉ dùng trong while",
        "`x++` tăng lên 2 đơn vị còn `++x` tăng lên 1 đơn vị"
      ],
      "answer": 1,
      "explain": "Tiền tố (`++x`): cộng 1 vào `x` trước, sau đó biểu thức nhận giá trị mới. Hậu tố (`x++`): biểu thức nhận giá trị hiện tại của `x` trước, sau đó `x` mới được cộng thêm 1.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c2_t5",
      "cat": "c2",
      "question": "Toán tử ép kiểu `as` (ví dụ `obj as String`) sẽ gây ra điều gì tại thời điểm chạy (Runtime) nếu đối tượng `obj` không thuộc kiểu đích?",
      "options": [
        "Tự động trả về giá trị null",
        "Tự động chuyển đổi đối tượng sang chuỗi bằng toString()",
        "Ném ra ngoại lệ TypeError (lỗi ép kiểu)",
        "Bỏ qua câu lệnh hiện tại"
      ],
      "answer": 2,
      "explain": "Khác với kiểm tra kiểu an toàn `is` (trả về `bool`), toán tử `as` khẳng định ép kiểu trực tiếp; nếu đối tượng không tương thích kiểu sẽ ném ngoại lệ `TypeError` (CastError) tại Runtime.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c2_t6",
      "cat": "c2",
      "question": "Công dụng chính của toán tử Cascade (`..` và `?..`) trong ngôn ngữ Dart là gì?",
      "options": [
        "So sánh hai đối tượng có cùng địa chỉ bộ nhớ hay không",
        "Cho phép gọi nối tiếp nhiều phương thức hoặc gán nhiều thuộc tính trên CÙNG một đối tượng nguồn",
        "Gộp hai danh sách List lại với nhau",
        "Khai báo tham số tùy chọn trong hàm"
      ],
      "answer": 1,
      "explain": "Cascade notation (`..`) cho phép thực hiện chuỗi thao tác trên cùng một đối tượng (Builder pattern gọn nhẹ) mà không cần lặp lại tên biến nhiều lần, đồng thời trả về chính đối tượng gốc đó.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c2_t7",
      "cat": "c2",
      "question": "Trong Dart, toán tử gán `a ??= value;` có ý nghĩa gì?",
      "options": [
        "Luôn ghi đè giá trị của `a` bằng `value`",
        "Chỉ gán `value` cho `a` nếu hiện tại `a` đang có giá trị là `null`",
        "Gán `value` cho `a` nếu `a` khác `null`",
        "Kiểm tra xem `a` có bằng `value` hay không"
      ],
      "answer": 1,
      "explain": "`??=` là toán tử Null-aware assignment: nếu biến bên trái đang là `null` thì gán giá trị bên phải vào; nếu biến đã có giá trị khác `null` thì giữ nguyên giá trị cũ.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c2_t8",
      "cat": "c2",
      "question": "Những phát biểu nào sau đây ĐÚNG về sự khác biệt giữa toán tử `==` và hàm `identical(a, b)` trong Dart?",
      "options": [
        "Toán tử `==` dùng để kiểm tra sự tương đương về nội dung/giá trị (có thể được override trong class)",
        "Hàm `identical(a, b)` kiểm tra xem hai biến có cùng trỏ tới một thực thể/địa chỉ bộ nhớ duy nhất hay không",
        "Với hai hằng số `const` giống hệt nhau, cả `a == b` và `identical(a, b)` đều trả về `true`",
        "Hàm `identical(a, b)` có thể được lập trình viên override lại bên trong class"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`==` kiểm tra equality (có thể override), còn `identical()` là hàm top-level của Dart kiểm tra reference identity (không thể override). Hai đối tượng `const` giống nhau được canonicalized về cùng 1 ô nhớ nên `identical()` là `true`.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c2_b1",
      "cat": "c2",
      "question": "Khác biệt đáng chú ý nhất giữa phép chia `/` trên hai số nguyên trong Dart so với ngôn ngữ C là gì?",
      "options": [
        "Trong C, `5 / 2` trả về số nguyên `2`; còn trong Dart, `5 / 2` luôn trả về số thực `double` (`2.5`), muốn chia lấy nguyên phải dùng `~/`",
        "Cả Dart và C đều trả về số nguyên `2`",
        "Trong Dart không có phép chia hai số nguyên",
        "Trong Dart, `/` dùng để nối hai chuỗi"
      ],
      "answer": 0,
      "explain": "Đây là điểm rất hay nhầm khi chuyển từ C/Java sang Dart: toán tử `/` của Dart luôn trả về `double`, còn toán tử chia lấy phần nguyên là `~/`.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "cat": "c2",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  print(10 / 5);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "2",
        "2.0",
        "2.5",
        "Lỗi biên dịch"
      ],
      "answer": 1,
      "explain": "Toán tử chia `/` trong Dart luôn luôn trả về kiểu `double`, kể cả khi chia hết &rarr; in ra `2.0`.",
      "id": "c2_1",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c2",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  print(7 ~/ 2);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "3.5",
        "3",
        "3.0",
        "4"
      ],
      "answer": 1,
      "explain": "Toán tử `~/` thực hiện phép chia lấy phần nguyên và trả về kiểu `int` &rarr; 7 ~/ 2 cho kết quả là `3`.",
      "id": "c2_2",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c2",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int a = 14;\n  int b = 3;\n  print('${a ~/ b} dư ${a % b}');\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "4.66 dư 2",
        "4 dư 2",
        "4 dư 0",
        "4.0 dư 2"
      ],
      "answer": 1,
      "explain": "$14 ~/ 3 = 4$ và $14 % 3 = 2$ &rarr; in ra chuỗi `'4 dư 2'`.",
      "id": "c2_3",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c2",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int count = 5;\n  print(count++);\n  print(count);\n}\n```\nKết quả in ra màn hình lần lượt là:",
      "options": [
        "5 rồi 6",
        "6 rồi 6",
        "5 rồi 5",
        "6 rồi 7"
      ],
      "answer": 0,
      "explain": "`count++` (hậu tố) trả về giá trị trước khi tăng (5), sau đó biến count mới tăng lên 6. Dòng sau in ra 6.",
      "id": "c2_4",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c2",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int count = 5;\n  print(++count);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "5",
        "6",
        "7",
        "4"
      ],
      "answer": 1,
      "explain": "`++count` (tiền tố) tăng biến count lên 6 trước, sau đó mới trả về giá trị 6 để in.",
      "id": "c2_5",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c2",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int a = 3, b = 2;\n  int c = ++a * b++ - a--;\n  print('$a $b $c');\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "3 3 5",
        "3 3 4",
        "4 3 5",
        "4 2 4"
      ],
      "answer": 1,
      "explain": "`++a` tăng a lên 4 trả về 4; `b++` trả về 2 (sau đó b=3); tích $4 * 2 = 8$; `a--` trả về 4 (sau đó a=3); $c = 8 - 4 = 4$. Cuối cùng: a=3, b=3, c=4 &rarr; in '3 3 4'.",
      "id": "c2_6",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c2",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int? x;\n  x ??= 5;\n  x ??= 10;\n  print(x);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "null",
        "5",
        "10",
        "15"
      ],
      "answer": 1,
      "explain": "Ban đầu `x` là null nên `x ??= 5` gán x = 5. Dòng sau `x` đã có giá trị nên `x ??= 10` bị bỏ qua &rarr; in ra `5`.",
      "id": "c2_7",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c2",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int val = 0;\n  val ??= 10;\n  print(val);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "0",
        "10",
        "null",
        "Lỗi cú pháp"
      ],
      "answer": 0,
      "explain": "Vì biến `val = 0` (khác null), toán tử `??=` không gán 10 &rarr; in ra `0`.",
      "id": "c2_8",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c2",
      "question": "Cho đoạn code sau:\n\n```dart\nint count = 0;\nbool check() { count++; return true; }\nvoid main() {\n  if (false && check()) {}\n  print(count);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "1",
        "0",
        "true",
        "false"
      ],
      "answer": 1,
      "explain": "Đánh giá lười (Short-circuit): vế trái của `&&` là `false` nên Dart không gọi hàm `check()` ở vế phải &rarr; `count` vẫn là `0`.",
      "id": "c2_9",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c2",
      "question": "Cho đoạn code sau:\n\n```dart\nint count = 0;\nbool check() { count++; return true; }\nvoid main() {\n  if (true || check()) {}\n  print(count);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "1",
        "0",
        "true",
        "false"
      ],
      "answer": 1,
      "explain": "Short-circuit trong `||`: vế trái là `true` nên biểu thức chắc chắn đúng, Dart bỏ qua vế phải &rarr; `count` giữ nguyên là `0`.",
      "id": "c2_10",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c2",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  print(true || false && false);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "false",
        "true",
        "null",
        "Lỗi biên dịch"
      ],
      "answer": 1,
      "explain": "`&&` có độ ưu tiên cao hơn `||`: `false && false` ra `false`. Sau đó `true || false` ra `true`.",
      "id": "c2_11",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c2",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int score = 75;\n  String res = score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : 'F';\n  print(res);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "A",
        "B",
        "C",
        "F"
      ],
      "answer": 2,
      "explain": "Toán tử 3 ngôi đánh giá từ trái sang: $75 < 90$, $75 < 80$, $75 \\ge 70$ là true &rarr; in `'C'`.",
      "id": "c2_12",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c2",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int a = 5, b = 3;\n  print('${a & b} ${a | b}');\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "1 7",
        "2 8",
        "0 7",
        "1 8"
      ],
      "answer": 0,
      "explain": "$101_2 & 011_2 = 001_2 = 1$; $101_2 | 011_2 = 111_2 = 7$ &rarr; in `'1 7'`.",
      "id": "c2_13",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c2",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int a = 10;\n  a ~/= 3;\n  print(a);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "3.33",
        "3",
        "3.0",
        "1"
      ],
      "answer": 1,
      "explain": "`a ~/= 3` tương đương `a = a ~/ 3` &rarr; $10 ~/ 3 = 3$.",
      "id": "c2_14",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c2",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  print(10.0 == 10);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "false vì khác kiểu dữ liệu",
        "true vì so sánh theo giá trị số học",
        "Lỗi compile",
        "null"
      ],
      "answer": 1,
      "explain": "Trong Dart, toán tử `==` giữa các số so sánh theo giá trị số học, do đó `10.0 == 10` trả về `true`.",
      "id": "c2_15",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c2",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int totalItems = 25;\n  int pageSize = 10;\n  // Tính tổng số trang cần thiết (làm tròn lên số nguyên):\n  int totalPages = ___\n  print('Số trang: $totalPages'); // In ra: 3\n}\n```\nCần điền biểu thức nào trong 4 trường hợp dưới đây vào chỗ trống `___`?",
      "options": [
        "(totalItems + pageSize - 1) ~/ pageSize;",
        "(totalItems + pageSize - 1) / pageSize;",
        "(totalItems / pageSize).toInt();",
        "totalItems ~/ pageSize + 1;"
      ],
      "answer": 0,
      "explain": "Toán tử `~/` chia lấy phần nguyên (trả về `int`). Công thức `(totalItems + pageSize - 1) ~/ pageSize` tính đúng số trang làm tròn lên cho mọi trường hợp ($25 + 10 - 1 = 34 \\rightarrow 34 \\ \\sim/\\ 10 = 3$).",
      "id": "c2_16",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c2",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid printWelcome(String? username) {\n  // Gán 'Khách' nếu username là null hoặc rỗng, ngược lại giữ nguyên username:\n  String displayName = ___\n  print('Xin chào $displayName');\n}\n```\nCần điền biểu thức nào vào chỗ trống `___`?",
      "options": [
        "(username != null && username.isNotEmpty) ? username : 'Khách';",
        "username ?? 'Khách';",
        "username.isNotEmpty ? username : 'Khách';",
        "username == null ? username : 'Khách';"
      ],
      "answer": 0,
      "explain": "Toán tử `??` chỉ kiểm tra nếu null nhưng không kiểm tra được chuỗi rỗng `''`. Để bắt cả null lẫn rỗng, phải dùng biểu thức điều kiện 3 ngôi `(username != null && username.isNotEmpty) ? username : 'Khách'`.",
      "id": "c2_17",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c2",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  Map<String, String> cache = {};\n  String key = 'user_01';\n  // Chỉ nạp dữ liệu từ database vào cache nếu key đó chưa có trong cache:\n  ___\n  print(cache[key]);\n}\n```\nCần điền câu lệnh nào vào chỗ trống `___`?",
      "options": [
        "cache[key] ??= 'Dữ liệu từ DB';",
        "cache[key] = cache[key] ?? 'Dữ liệu từ DB';",
        "cache[key] == null ? 'Dữ liệu từ DB' : cache[key];",
        "cache[key] ?= 'Dữ liệu từ DB';"
      ],
      "answer": 0,
      "explain": "Toán tử gán điều kiện `??=` thực hiện phép gán giá trị mới vào `cache[key]` nếu và chỉ nếu giá trị hiện tại của nó là `null`.",
      "id": "c2_18",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c2",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid processEmployee(Object person) {\n  // Kiểm tra nếu person là Employee thì tính lương (tận dụng Type Promotion):\n  ___\n}\n```\nCần điền đoạn code nào vào chỗ trống `___`?",
      "options": [
        "if (person is Employee) person.calculateSalary();",
        "if (person as Employee) person.calculateSalary();",
        "if (person is! Employee) person.calculateSalary();",
        "if (person.runtimeType == Employee) (person as Employee).calculateSalary();"
      ],
      "answer": 0,
      "explain": "Toán tử kiểm tra kiểu `is` tự động thăng hạng kiểu (Type Promotion) của `person` thành `Employee` trong thân hàm if, cho phép gọi ngay `person.calculateSalary()`.",
      "id": "c2_19",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c2",
      "question": "Cho đoạn code sau:\n\n```dart\nclass Paint {\n  String color = '';\n  double strokeWidth = 1.0;\n}\nvoid main() {\n  // Sử dụng toán tử cascade để thiết lập nhiều thuộc tính trên cùng một đối tượng Paint mới tạo:\n  var p = ___\n  print('${p.color} - ${p.strokeWidth}');\n}\n```\nCần điền đoạn mã nào vào chỗ trống `___`?",
      "options": [
        "Paint()..color = 'Xanh'..strokeWidth = 2.5;",
        "Paint().color = 'Xanh'.strokeWidth = 2.5;",
        "Paint()->color = 'Xanh'->strokeWidth = 2.5;",
        "Paint() : color = 'Xanh', strokeWidth = 2.5;"
      ],
      "answer": 0,
      "explain": "Toán tử xếp tầng (cascade) `..` cho phép thực hiện chuỗi các phép gán hoặc gọi phương thức trên cùng một đối tượng và luôn trả về chính thể hiện đó.",
      "id": "c2_20",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "id": "c3_m2",
      "cat": "c3",
      "question": "Những câu lệnh điều khiển luồng nào sau đây có thể dùng để thay đổi hoặc thoát khỏi vòng lặp trong Dart?",
      "options": [
        "break;",
        "continue;",
        "return;",
        "pass;"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Trong Dart: `break` thoát khỏi vòng lặp ngay lập tức; `continue` bỏ qua phần còn lại của vòng lặp hiện tại để chuyển sang bước lặp kế tiếp; `return` thoát khỏi hàm chứa vòng lặp. Dart không có từ khóa `pass` (đây là từ khóa của Python).",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c3_t1",
      "cat": "c3",
      "question": "Điểm khác biệt cốt lõi nhất giữa vòng lặp `while` và vòng lặp `do-while` trong Dart là gì?",
      "options": [
        "`while` chạy nhanh hơn `do-while`",
        "`do-while` kiểm tra điều kiện ở cuối nên thân vòng lặp LUÔN được thực thi ít nhất 1 lần",
        "`do-while` không hỗ trợ từ khóa `break`",
        "`while` chỉ dùng được với biến đếm kiểu int"
      ],
      "answer": 1,
      "explain": "`while` kiểm tra điều kiện trước khi vào thân lặp (có thể chạy 0 lần). Ngược lại, `do-while` thực thi khối lệnh trước rồi mới kiểm tra điều kiện ở cuối, đảm bảo chạy tối thiểu 1 lần.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c3_t2",
      "cat": "c3",
      "question": "Khi duyệt qua từng phần tử của một `List` hoặc `Set` mà không cần quan tâm đến chỉ số vị trí (index), vòng lặp nào được khuyến nghị sử dụng vì cú pháp ngắn gọn và an toàn nhất?",
      "options": [
        "while",
        "do-while",
        "for-in (for (var item in items))",
        "switch-case"
      ],
      "answer": 2,
      "explain": "Vòng lặp `for-in` được thiết kế riêng cho các đối tượng `Iterable` (List, Set...), giúp duyệt trực tiếp từng phần tử mà không lo lỗi lệch chỉ số `RangeError`.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c3_t3",
      "cat": "c3",
      "question": "Phân biệt đúng chức năng của hai từ khóa `break` và `continue` bên trong vòng lặp?",
      "options": [
        "`break` kết thúc toàn bộ vòng lặp ngay lập tức; `continue` chỉ bỏ qua phần còn lại của lượt lặp hiện tại và sang lượt kế tiếp",
        "`continue` kết thúc toàn bộ vòng lặp; `break` chuyển sang lượt lặp tiếp theo",
        "Cả hai đều thoát khỏi toàn bộ hàm hiện tại",
        "`continue` chỉ dùng trong `switch`, không dùng trong vòng lặp"
      ],
      "answer": 0,
      "explain": "`break` thoát hẳn ra khỏi vòng lặp chứa nó. `continue` nhảy ngay lên bước kiểm tra/cập nhật cho lần lặp tiếp theo.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c3_t4",
      "cat": "c3",
      "question": "Câu lệnh `assert(condition, message);` trong Dart có đặc điểm hoạt động như thế nào?",
      "options": [
        "Chạy trên cả bản Debug và bản Release (Production)",
        "Chỉ được kích hoạt trong môi trường phát triển (Debug/Development mode) và bị loại bỏ hoàn toàn khi build Release",
        "Thay thế hoàn toàn cho khối try-catch",
        "Dùng để tự động sửa lỗi dữ liệu người dùng nhập vào"
      ],
      "answer": 1,
      "explain": "`assert` dùng để kiểm tra điều kiện bất biến trong quá trình lập trình & kiểm thử (Debug mode). Khi biên dịch bản Release cho Flutter/Dart, mọi câu lệnh `assert` đều bị bỏ qua để không tốn tài nguyên.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c3_t5",
      "cat": "c3",
      "question": "Trong câu lệnh `switch-case` truyền thống của Dart, quy tắc fall-through (trôi xuống case kế tiếp) hoạt động như thế nào?",
      "options": [
        "Mặc định các nhánh `case` có thân lệnh trong Dart KHÔNG tự động fall-through; chỉ có thể gộp các `case` rỗng liên tiếp hoặc dùng `continue label;`",
        "Tự động chạy xuyên qua tất cả các case bên dưới giống ngôn ngữ C nếu quên `break`",
        "Bắt buộc mỗi `case` phải có 2 lệnh `break`",
        "Không cho phép gộp nhiều giá trị `case` cho cùng một khối xử lý"
      ],
      "answer": 0,
      "explain": "Trong Dart (đặc biệt từ Dart 3.0), nhánh `case` có lệnh xử lý không tự động trôi xuống nhánh dưới. Bạn có thể gộp các `case` rỗng cạnh nhau hoặc dùng nhãn (`continue myLabel;`) nếu muốn nhảy tới một `case` cụ thể.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c3_t6",
      "cat": "c3",
      "question": "Toán tử điều kiện ba ngôi `condition ? expr1 : expr2` khác với câu lệnh `if-else` ở điểm nào?",
      "options": [
        "Toán tử ba ngôi là một biểu thức (Expression) trả về giá trị nên có thể dùng trực tiếp bên trong cây Widget hoặc phép gán biến",
        "Toán tử ba ngôi chậm hơn if-else gấp đôi",
        "Toán tử ba ngôi không thể lồng nhau được",
        "Không có điểm khác biệt nào"
      ],
      "answer": 0,
      "explain": "Vì `condition ? expr1 : expr2` là một biểu thức trả về giá trị (Expression) chứ không phải câu lệnh (Statement), nó cực kỳ phổ biến khi viết UI khai báo (Declarative UI) trong Flutter hoặc gán biến ngắn gọn.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c3_t7",
      "cat": "c3",
      "question": "Trong Switch Expression của Dart 3 (`var label = switch (grade) { ... };`), ký tự đại diện nào đóng vai trò tương đương với nhánh `default` để bắt mọi trường hợp còn lại?",
      "options": [
        "*",
        "default",
        "_",
        "else"
      ],
      "answer": 2,
      "explain": "Dart 3 sử dụng wildcard pattern `_` (dấu gạch dưới) ở cuối Switch Expression để khớp với mọi giá trị còn lại nhằm đảm bảo tính vét cạn (Exhaustiveness).",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c3_t8",
      "cat": "c3",
      "question": "Những câu lệnh/cấu trúc nào sau đây thuộc nhóm Cấu trúc điều khiển luồng (Control Flow) cơ bản trong Dart?",
      "options": [
        "Câu lệnh rẽ nhánh `if / else if / else` và `switch`",
        "Các vòng lặp `for`, `for-in`, `while`, `do-while`",
        "Câu lệnh nhảy `break`, `continue`, `return`",
        "Khai báo hằng số `const`"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Control flow statements bao gồm cấu trúc rẽ nhánh (`if`, `switch`), vòng lặp (`for`, `while`, `do-while`) và điều khiển nhảy (`break`, `continue`, `return`). `const` là từ khóa khai báo hằng số.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c3_m1_tech",
      "cat": "c3",
      "question": "Những đặc điểm kỹ thuật nào sau đây ĐÚNG về cấu trúc điều khiển luồng (`switch`, vòng lặp, `assert`) trong Dart?",
      "options": [
        "Nhánh `case` có thân lệnh trong `switch` của Dart không tự động trôi xuống (fall-through) nhánh kế tiếp",
        "Switch Expression yêu cầu tính vét cạn (Exhaustiveness) và thường dùng ký tự đại diện `_` để bắt mọi trường hợp còn lại",
        "Vòng lặp `do-while` luôn đảm bảo thực thi thân vòng lặp ít nhất một lần trước khi kiểm tra điều kiện",
        "Câu lệnh `assert()` vẫn tiếp tục chạy và làm dừng app trên thiết bị người dùng cuối ở bản Release"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Dart không fall-through mặc định ở case có lệnh; Switch Expression dùng `_` để vét cạn; `do-while` chạy tối thiểu 1 lần. Câu lệnh `assert()` tự động bị loại bỏ hoàn toàn khi biên dịch bản Release.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "cat": "c3",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int count = 0;\n  for (int i = 0; i < 5; i++) {\n    if (i % 2 == 0) continue;\n    count += i;\n  }\n  print(count);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "4",
        "6",
        "10",
        "0"
      ],
      "answer": 0,
      "explain": "Vòng lặp chạy $i = 0, 1, 2, 3, 4$. Khi $i$ chẵn (0, 2, 4), lệnh `continue` bỏ qua. Chỉ có $i = 1$ và $i = 3$ được cộng vào `count`: $1 + 3 = 4$.",
      "id": "c3_1",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c3",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int i = 0;\n  do {\n    i++;\n  } while (i < 0);\n  print(i);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "0",
        "1",
        "-1",
        "Vòng lặp vô hạn"
      ],
      "answer": 1,
      "explain": "Vòng lặp `do-while` luôn luôn thực thi khối lệnh bên trong ít nhất 1 lần trước khi kiểm tra điều kiện. Khi thực thi $i++$, $i$ thành 1. Điều kiện $1 < 0$ là sai nên vòng lặp kết thúc ngay &rarr; in ra 1.",
      "id": "c3_2",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c3",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int a = 0;\n  for (int i = 0; i < 3; i++) {\n    for (int j = 0; j < 3; j++) {\n      if (j == 1) break;\n      a++;\n    }\n  }\n  print(a);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "3",
        "6",
        "9",
        "1"
      ],
      "answer": 0,
      "explain": "Lệnh `break` không nhãn chỉ ngắt vòng lặp trong cùng (`j`). Với mỗi vòng $i$, khi $j = 0$, $a++$ ($a$ tăng 1). Khi $j = 1$, gặp `break` nên thoát vòng $j$. Vòng lặp $i$ lặp 3 lần &rarr; $a = 1 \\times 3 = 3$.",
      "id": "c3_3",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c3",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int count = 0;\n  int j = 5;\n  do {\n    count++;\n    j++;\n  } while (j < 5);\n  print(count);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "1",
        "0",
        "5",
        "Lỗi biên dịch"
      ],
      "answer": 0,
      "explain": "Vòng lặp `do-while` luôn thực thi khối mã ít nhất một lần trước khi kiểm tra điều kiện `j < 5`. Ban đầu `count` tăng lên 1, `j` thành 6 &rarr; điều kiện `6 < 5` là `false` nên vòng lặp dừng ngay &rarr; in ra 1.",
      "id": "c3_4",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c3",
      "question": "Cho đoạn code sau (trích từ slide bài giảng):\n\n```dart\nvoid main() {\n  List<int> result = [];\n  for (int i = 0; i < 10; i++) {\n    if (i == 5) break;\n    if (i % 2 != 0) continue;\n    result.add(i);\n  }\n  print(result);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "[0, 2, 4]",
        "[0, 1, 2, 3, 4]",
        "[0, 2, 4, 6, 8]",
        "[1, 3, 5]"
      ],
      "answer": 0,
      "explain": "Khi $i$ là số lẻ (`i % 2 != 0`), `continue` bỏ qua lần lặp hiện tại. Khi $i = 5$, `break` lập tức dừng toàn bộ vòng lặp. Do đó chỉ các số chẵn 0, 2, 4 được thêm vào danh sách &rarr; in ra `[0, 2, 4]`.",
      "id": "c3_5",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c3",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  var grade = 'B';\n  var message = '';\n  switch (grade) {\n    case 'A':\n    case 'B':\n      message = 'Giỏi/Khá';\n      break;\n    case 'C':\n      message = 'Trung bình';\n      break;\n    default:\n      message = 'Yếu';\n  }\n  print(message);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "Giỏi/Khá",
        "Trung bình",
        "Yếu",
        "Báo lỗi biên dịch vì case 'A' rỗng"
      ],
      "answer": 0,
      "explain": "Dart cho phép gộp các `case` rỗng lại với nhau (empty case grouping). Cả 'A' và 'B' đều cùng chia sẻ đoạn mã `message = 'Giỏi/Khá'; break;` &rarr; in ra 'Giỏi/Khá'.",
      "id": "c3_6",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c3",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  var status = 'closed';\n  var code = switch (status) {\n    'open' => 1,\n    'pending' => 2,\n    'closed' => 3,\n    _ => 0,\n  };\n  print(code);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "1",
        "2",
        "3",
        "0"
      ],
      "answer": 2,
      "explain": "Đây là cú pháp Switch Expression trong Dart 3. Biến `status` có giá trị `'closed'` khớp với nhánh `'closed' => 3` &rarr; gán `code = 3` và in ra 3.",
      "id": "c3_7",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c3",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int x = 1;\n  switch (x) {\n    case 1:\n      print('One');\n      continue targetCase;\n    targetCase:\n    case 2:\n      print('Two');\n      break;\n  }\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "One",
        "One rồi Two",
        "Two",
        "Lỗi biên dịch"
      ],
      "answer": 1,
      "explain": "Trong Dart, để thực hiện fall-through giữa các case có thân lệnh, bắt buộc phải dùng nhãn (label) và từ khóa `continue <label>;`. Ở đây case 1 in 'One', sau đó nhảy sang `targetCase:` và tiếp tục in 'Two'.",
      "id": "c3_8",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c3",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int sum = 0;\n  for (int i = 0, j = 4; i < j; i++, j--) {\n    sum += (i + j);\n  }\n  print(sum);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "4",
        "8",
        "12",
        "16"
      ],
      "answer": 1,
      "explain": "Lần 1: $i = 0, j = 4$ ($0 < 4$), $sum += 0 + 4 = 4$. Cập nhật $i = 1, j = 3$.\nLần 2: $i = 1, j = 3$ ($1 < 3$), $sum += 1 + 3 = 4$ &rarr; $sum = 8$. Cập nhật $i = 2, j = 2$.\nLần 3: $i = 2, j = 2$ ($2 < 2$ là sai) &rarr; dừng vòng lặp. In ra 8.",
      "id": "c3_9",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c3",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int x = 5;\n  int y = (x > 3) ? (x < 10 ? 1 : 2) : 3;\n  print(y);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "1",
        "2",
        "3",
        "5"
      ],
      "answer": 0,
      "explain": "Toán tử 3 ngôi lồng nhau: $x = 5 > 3$ đúng &rarr; xét biểu thức nhánh true: $(x < 10 ? 1 : 2)$. Vì $5 < 10$ đúng &rarr; trả về 1.",
      "id": "c3_10",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c3",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  var list = [10, 20, 30];\n  int s = 0;\n  for (var n in list) {\n    if (n == 20) break;\n    s += n;\n  }\n  print(s);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "10",
        "30",
        "60",
        "0"
      ],
      "answer": 0,
      "explain": "Vòng lặp `for-in` duyệt qua các phần tử. Khi $n = 10$, $s += 10$ ($s = 10$). Đến $n = 20$, gặp lệnh `break` thoát khỏi vòng lặp ngay &rarr; in ra 10.",
      "id": "c3_11",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c3",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int i = 0;\n  while (i < 3) {\n    i++;\n  }\n  print(i);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "2",
        "3",
        "4",
        "Vòng lặp vô hạn"
      ],
      "answer": 1,
      "explain": "$i = 0 < 3 \\rightarrow i = 1$; $i = 1 < 3 \\rightarrow i = 2$; $i = 2 < 3 \\rightarrow i = 3$; $i = 3 < 3$ sai &rarr; dừng. In ra 3.",
      "id": "c3_12",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c3",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int sum = 0;\n  int i = 1;\n  while (i <= 5) {\n    if (i == 3) {\n      i++;\n      continue;\n    }\n    sum += i;\n    i++;\n  }\n  print(sum);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "15",
        "12",
        "10",
        "13"
      ],
      "answer": 1,
      "explain": "Tổng từ 1 đến 5 là $1 + 2 + 3 + 4 + 5 = 15$. Khi $i = 3$, $i++$ thành 4 rồi `continue`, bỏ qua phép cộng $sum += 3$ &rarr; tổng là $1 + 2 + 4 + 5 = 12$.",
      "id": "c3_13",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c3",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  var pairs = <String>[];\n  for (var i = 1; i <= 2; i++)\n    for (var j = 1; j <= 2; j++)\n      pairs.add('$i$j');\n  print(pairs.join(','));\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "11,12,21,22",
        "11,22",
        "1,2,1,2",
        "12,21"
      ],
      "answer": 0,
      "explain": "Vòng lặp lồng nhau không có dấu ngoặc nhọn: $i = 1$ ghép với $j = 1, 2$ được '11', '12'; $i = 2$ ghép với $j = 1, 2$ được '21', '22'. Nối bằng dấu phẩy ra '11,12,21,22'.",
      "id": "c3_14",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c3",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int x = 2;\n  String res = '';\n  switch (x) {\n    case 1:\n      res = 'A';\n      break;\n    case 2:\n      res = 'B';\n    case 3:\n      res = 'C';\n      break;\n  }\n  print(res);\n}\n```\nTrong Dart 3.0+, điều gì xảy ra khi chạy đoạn code trên?",
      "options": [
        "In ra 'B'",
        "In ra 'C'",
        "Lỗi biên dịch vì case 2 không có break",
        "Lỗi runtime"
      ],
      "answer": 0,
      "explain": "Từ Dart 3.0, các case trong switch không còn tự động fall-through kể cả khi không có `break`, lệnh switch tự động kết thúc ở cuối mỗi mệnh đề case &rarr; `res` giữ giá trị 'B' và in ra 'B'.",
      "id": "c3_15",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c3",
      "question": "Cho đoạn code sau (trích từ slide bài giảng về switch-case):\n\n```dart\nvoid main() {\n  var x = 1;\n  switch (x) {\n    case 1:\n      print('One');\n      ___ // Nhảy đến case có nhãn two\n    two: // label\n    case 2:\n      print('Two');\n      break;\n    default:\n      print('Other');\n  }\n}\n```\nCần điền câu lệnh nào vào chỗ trống `___`?",
      "options": [
        "continue two;",
        "goto two;",
        "jump two;",
        "break two;"
      ],
      "answer": 0,
      "explain": "Trong Dart, câu lệnh switch-case không cho phép rơi tự do (fall-through). Để nhảy có chủ đích sang một case khác có nhãn, Dart sử dụng cú pháp `continue <label>;` (cụ thể ở đây là `continue two;`).",
      "id": "c3_16",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c3",
      "question": "Cho đoạn code sau (trích từ slide về pattern matching trong switch):\n\n```dart\nvoid main() {\n  var x = 15;\n  switch (x) {\n    case < 10:\n      print('Small number');\n    ___:\n      print('Medium number');\n    default:\n      print('Large number');\n  }\n}\n```\nCần điền điều kiện nào vào chỗ trống `___` để bắt các giá trị từ 10 đến dưới 20?",
      "options": [
        "case >= 10 && < 20",
        "case 10..20",
        "case in 10...19",
        "case x >= 10 && x < 20"
      ],
      "answer": 0,
      "explain": "Dart hỗ trợ pattern matching quan hệ trực tiếp trong switch: `case >= 10 && < 20:` cho phép kiểm tra khoảng giá trị một cách ngắn gọn mà không cần lặp lại tên biến.",
      "id": "c3_17",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c3",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  String role = 'editor';\n  // Sử dụng Switch Expression của Dart 3 để gán quyền tương ứng:\n  String permission = ___\n  print(permission); // In ra: Chỉnh sửa bài viết\n}\n```\nCần điền biểu thức nào vào chỗ trống `___`?",
      "options": [
        "switch (role) { 'admin' => 'Toàn quyền', 'editor' => 'Chỉnh sửa bài viết', _ => 'Chỉ xem' };",
        "switch (role) { case 'admin': 'Toàn quyền'; case 'editor': 'Chỉnh sửa bài viết'; default: 'Chỉ xem'; };",
        "match (role) { 'admin' => 'Toàn quyền', 'editor' => 'Chỉnh sửa bài viết', _ => 'Chỉ xem' };",
        "role.switch({ 'admin': 'Toàn quyền', 'editor': 'Chỉnh sửa bài viết', _: 'Chỉ xem' });"
      ],
      "answer": 0,
      "explain": "Cú pháp Switch Expression của Dart 3 cho phép tính toán và gán giá trị trực tiếp: `var res = switch(val) { pattern => expr, ... };`. Ký tự `_` đại diện cho trường hợp mặc định.",
      "id": "c3_18",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c3",
      "question": "Cho đoạn code sau:\n\n```dart\nString classify(int score) {\n  // Sử dụng Switch Expression với Relational Pattern của Dart 3 để phân loại điểm:\n  return ___\n}\n```\nCần điền đoạn code nào vào chỗ trống `___`?",
      "options": [
        "switch (score) { >= 90 => 'Xuất sắc', >= 80 => 'Giỏi', >= 50 => 'Đạt', _ => 'Trượt' };",
        "switch (score) { case >= 90: return 'Xuất sắc'; case >= 80: return 'Giỏi'; default: return 'Trượt'; };",
        "switch (score) { (score >= 90) => 'Xuất sắc', (score >= 80) => 'Giỏi', _ => 'Trượt' };",
        "match (score) { >= 90: 'Xuất sắc', >= 80: 'Giỏi', _: 'Trượt' };"
      ],
      "answer": 0,
      "explain": "Dart 3 hỗ trợ Relational Patterns (toán tử quan hệ `>= 90`, `< 50`) trực tiếp trong biểu thức Switch Expression mà không cần viết lại tên biến.",
      "id": "c3_19",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c3",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid registerUser(int age) {\n  // Khẳng định tuổi phải từ 18 trở lên trong môi trường Debug, ném lỗi kèm thông điệp nếu vi phạm:\n  ___\n  print('Đăng ký thành công');\n}\n```\nCần điền câu lệnh nào vào chỗ trống `___`?",
      "options": [
        "assert(age >= 18, 'Tuổi đăng ký phải từ 18 trở lên');",
        "require(age >= 18, 'Tuổi đăng ký phải từ 18 trở lên');",
        "check(age >= 18, message: 'Tuổi đăng ký phải từ 18 trở lên');",
        "if (age < 18) debugPrint('Tuổi đăng ký phải từ 18 trở lên');"
      ],
      "answer": 0,
      "explain": "Cú pháp `assert(condition, [message])` trong Dart được dùng để khẳng định điều kiện tiên quyết trong môi trường phát triển (Debug mode) và tự động bị bỏ qua trong môi trường Release.",
      "id": "c3_20",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "id": "c4_m1",
      "cat": "c4",
      "question": "Những phát biểu nào sau đây ĐÚNG về đối tượng kiểu `String` trong ngôn ngữ Dart?",
      "options": [
        "Chuỗi trong Dart là bất biến (Immutable), không thể sửa đổi từng ký tự bằng chỉ số index",
        "Cú pháp nội suy chuỗi phức tạp yêu cầu sử dụng cặp ngoặc nhọn: ${object.property}",
        "Chuỗi Raw string khai báo với tiền tố r'...' sẽ không xử lý ký tự thoát escape như \\n hay \\t",
        "Phương thức int.parse('abc') sẽ tự động trả về null khi chuỗi không hợp lệ"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Chuỗi trong Dart là immutable; nội suy thuộc tính/biểu thức cần `${...}`; raw string `r'...'` bỏ qua escape sequences. Phương thức `int.parse('abc')` sẽ ném ngoại lệ `FormatException`, muốn trả về `null` an toàn thì bắt buộc phải dùng `int.tryParse('abc')`.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c4_m2",
      "cat": "c4",
      "question": "Những phát biểu nào sau đây ĐÚNG về cơ chế xử lý ngoại lệ (Exception Handling) trong Dart?",
      "options": [
        "Khối on SpecificException catch (e, s) cho phép bắt đích danh kiểu ngoại lệ kèm dấu vết ngăn xếp (stack trace)",
        "Từ khóa rethrow cho phép ném lại chính ngoại lệ hiện tại mà không làm mất dấu vết ngăn xếp gốc",
        "Khối finally luôn luôn được thực thi dù trong khối try có phát sinh lỗi hay không",
        "Trong Dart, lệnh throw bắt buộc chỉ được ném các đối tượng kế thừa từ class Exception"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Dart cho phép bắt đích danh exception bằng `on`, ném lại bằng `rethrow`, và `finally` luôn thực thi để dọn dẹp tài nguyên. Tuy nhiên, Dart là ngôn ngữ cho phép ném (throw) bất kỳ đối tượng non-null nào (ví dụ: `throw 'Error String';` hoặc `throw 404;`), không bắt buộc phải kế thừa từ `Exception`.",
      "trap": false,
      "difficulty": "hard",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c4_t1",
      "cat": "c4",
      "question": "Tính chất bất biến (Immutability) của kiểu dữ liệu `String` trong Dart có nghĩa là gì?",
      "options": [
        "Không thể gán biến đó sang một chuỗi khác dù dùng từ khóa `var`",
        "Nội dung của một đối tượng chuỗi sau khi tạo không thể bị sửa đổi tại chỗ; mọi hàm biến đổi như `toUpperCase()`, `trim()` đều tạo và trả về một đối tượng String MỚI",
        "Chuỗi không thể nối với chuỗi khác bằng toán tử `+`",
        "Chuỗi chỉ chứa được chữ cái tiếng Anh không dấu"
      ],
      "answer": 1,
      "explain": "String là immutable: bạn không thể sửa `s[0] = 'X'`. Khi gọi `s.trim()` hay `s.replaceAll(...)`, chuỗi gốc vẫn giữ nguyên không đổi và một đối tượng chuỗi mới được trả về.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c4_t2",
      "cat": "c4",
      "question": "Trong hệ thống kiểu số của Dart, những kiểu dữ liệu số cơ bản nào được hỗ trợ chính thức?",
      "options": [
        "Chỉ có `int` (số nguyên) và `double` (số thực dấu phẩy động 64-bit), cùng lớp cha chung là `num`",
        "Gồm 4 kiểu: `short`, `int`, `long`, `float` giống Java/C",
        "Chỉ có duy nhất kiểu `number` giống JavaScript",
        "Chỉ có kiểu `int` và `decimal`"
      ],
      "answer": 0,
      "explain": "Dart chỉ có hai kiểu số cụ thể là `int` và `double`, cả hai đều kế thừa từ lớp cha trừu tượng `num`. Dart KHÔNG có các kiểu `float`, `long`, hay `short`.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c4_t3",
      "cat": "c4",
      "question": "Sự khác biệt quan trọng giữa `int.parse(str)` và `int.tryParse(str)` khi chuyển đổi một chuỗi không hợp lệ (ví dụ `'abc'`) sang số nguyên là gì?",
      "options": [
        "Cả hai đều trả về 0",
        "`int.parse` ném ra ngoại lệ `FormatException`; còn `int.tryParse` trả về `null` một cách an toàn",
        "`int.tryParse` ném ra `FormatException`; còn `int.parse` trả về `-1`",
        "Cả hai đều tự động trích xuất chữ số đầu tiên"
      ],
      "answer": 1,
      "explain": "`int.parse()` ném `FormatException` nếu chuỗi không phải định dạng số hợp lệ. Khi xử lý input từ người dùng, nên dùng `int.tryParse()` (trả về `int?`, bằng `null` nếu thất bại) để tránh sập app.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c4_t4",
      "cat": "c4",
      "question": "Cú pháp Raw String (`r'...'` hoặc `r\"...\"`) trong Dart có tác dụng gì?",
      "options": [
        "Tự động viết hoa toàn bộ chữ cái trong chuỗi",
        "Vô hiệu hóa mọi ký tự thoát (escape sequences như `\\n`, `\\t`) và nội suy chuỗi `$`, giữ nguyên văn mọi ký tự bên trong",
        "Mã hóa chuỗi thành hệ thập lục phân",
        "Nén dung lượng chuỗi xuống một nửa"
      ],
      "answer": 1,
      "explain": "Raw string đặt chữ `r` trước dấu nháy chuỗi, cực kỳ hữu ích khi viết biểu thức chính quy (RegExp) hoặc đường dẫn Windows (`r'C:\\Users\\Docs'`) vì không cần phải escape dấu `\\` hay `$`.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c4_t5",
      "cat": "c4",
      "question": "Để định dạng một số thực `double` thành chuỗi với chính xác `n` chữ số sau dấu thập phân (ví dụ `3.14159` thành `'3.14'`), ta sử dụng phương thức nào?",
      "options": [
        "toFixedString(2)",
        "toStringAsFixed(2)",
        "formatDecimal(2)",
        "roundTo(2)"
      ],
      "answer": 1,
      "explain": "`number.toStringAsFixed(n)` chuyển số thành chuỗi với `n` chữ số phần thập phân (có làm tròn).",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c4_t6",
      "cat": "c4",
      "question": "So sánh sự khác nhau giữa ba phương thức làm tròn số thực trên `double`: `round()`, `floor()`, và `ceil()`?",
      "options": [
        "`round()` làm tròn đến số nguyên gần nhất; `floor()` làm tròn xuống số nguyên nhỏ hơn hoặc bằng; `ceil()` làm tròn lên số nguyên lớn hơn hoặc bằng",
        "`floor()` làm tròn lên; `ceil()` làm tròn xuống",
        "Cả ba phương thức đều trả về kiểu `double`",
        "`round()` luôn cắt bỏ phần thập phân về 0"
      ],
      "answer": 0,
      "explain": "Cả `round()`, `floor()`, `ceil()` và `truncate()` trong Dart đều trả về `int`. Trong đó `floor` (sàn) hướng xuống âm vô cực, `ceil` (trần) hướng lên dương vô cực, còn `round` làm tròn theo quy tắc gần nhất.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c4_t7",
      "cat": "c4",
      "question": "Trong Dart, khái niệm `Runes` dùng để biểu diễn điều gì trên chuỗi?",
      "options": [
        "Danh sách các dòng văn bản sau khi gọi split('\\n')",
        "Chuỗi các điểm mã Unicode (UTF-32 code points) để xử lý chính xác ký tự đặc biệt hoặc Emoji (vốn có thể chiếm 2 đơn vị UTF-16)",
        "Độ dài tính theo Byte của file văn bản",
        "Các chuỗi chỉ chứa ký tự số"
      ],
      "answer": 1,
      "explain": "Chuỗi Dart sử dụng mã hóa UTF-16. Các ký tự ngoài BMP như Emoji (`💙`) cần cặp surrogate (2 code units UTF-16 nên `.length` bằng 2), còn `s.runes` biểu diễn chính xác 1 mã Unicode UTF-32 duy nhất.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c4_t8",
      "cat": "c4",
      "question": "Những phương thức nào sau đây của `String` trong Dart trả về giá trị kiểu `bool` để kiểm tra điều kiện chuỗi?",
      "options": [
        "`contains(pattern)`",
        "`startsWith(prefix)`",
        "`endsWith(suffix)`",
        "`substring(start, end)`"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`contains`, `startsWith`, `endsWith` (cũng như thuộc tính `isEmpty`, `isNotEmpty`) đều trả về `bool`. Còn `substring` trả về một chuỗi con kiểu `String`.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c4_s1",
      "cat": "c4",
      "question": "Những kiểu dữ liệu nào sau đây thuộc nhóm các kiểu dữ liệu cơ bản (Built-in basic types) trong bài giảng Dart cơ bản?",
      "options": [
        "Số nguyên (`int`) và Số thực (`double`)",
        "Chuỗi ký tự (`String`)",
        "Giá trị luận lý (`bool`: `true`/`false`)",
        "Tập hợp dữ liệu (`List`, `Set`, `Map`)"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explain": "Tất cả các kiểu trên (`int`, `double`, `String`, `bool`, `List`, `Set`, `Map`) đều là các kiểu dữ liệu dựng sẵn (Built-in types) nền tảng trong Dart.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "cat": "c4",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  String s = 'DartProgramming';\n  print(s.substring(4, 11));\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "Program",
        "Programm",
        "DartPro",
        "Programmin"
      ],
      "answer": 0,
      "explain": "`substring(start, end)` lấy chuỗi con từ chỉ số `start` (bao gồm) đến `end` (không bao gồm). Chỉ số từ 4 đến 11 của 'DartProgramming' là 'Program' (độ dài $11 - 4 = 7$ ký tự).",
      "id": "c4_1",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c4",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  String text = 'apple,banana,cherry';\n  var list = text.split(',');\n  print(list.join('-'));\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "apple-banana-cherry",
        "apple,banana,cherry",
        "['apple', 'banana', 'cherry']",
        "apple banana cherry"
      ],
      "answer": 0,
      "explain": "`split(',')` tách chuỗi thành danh sách `['apple', 'banana', 'cherry']`. Phương thức `join('-')` ghép các phần tử lại với dấu gạch ngang ở giữa &rarr; 'apple-banana-cherry'.",
      "id": "c4_2",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c4",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  String id = '7';\n  print(id.padLeft(3, '0'));\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "700",
        "007",
        "07",
        "0007"
      ],
      "answer": 1,
      "explain": "`padLeft(width, padding)` đệm thêm chuỗi `padding` vào bên trái sao cho tổng độ dài đạt ít nhất là `width`. Vì '7' có độ dài 1, nó được thêm 2 số '0' vào trước &rarr; '007'.",
      "id": "c4_3",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c4",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  double num = 12.3456;\n  print(num.toStringAsFixed(2));\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "12.34",
        "12.35",
        "12.3",
        "12.345"
      ],
      "answer": 1,
      "explain": "`toStringAsFixed(fractionDigits)` làm tròn và định dạng số thập phân với số chữ số sau dấu phẩy được chỉ định. Chữ số thứ 3 là 5 nên làm tròn lên &rarr; '12.35'.",
      "id": "c4_4",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c4",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int score = 45;\n  print(score.clamp(10, 30));\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "45",
        "30",
        "10",
        "20"
      ],
      "answer": 1,
      "explain": "`clamp(lowerLimit, upperLimit)` giới hạn giá trị trong đoạn `[lowerLimit, upperLimit]`. Vì 45 vượt quá cận trên 30, kết quả trả về là 30.",
      "id": "c4_5",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c4",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  String s = 'flutter';\n  print(s.indexOf('t'));\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "3",
        "4",
        "2",
        "-1"
      ],
      "answer": 0,
      "explain": "`indexOf()` trả về vị trí xuất hiện ĐẦU TIÊN của chuỗi con (bắt đầu từ chỉ số 0). Trong 'flutter': f(0), l(1), u(2), t(3) &rarr; in ra 3.",
      "id": "c4_6",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c4",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  String s = 'banana';\n  print(s.replaceAll('a', 'o'));\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "bonana",
        "bonono",
        "banana",
        "bonan"
      ],
      "answer": 1,
      "explain": "`replaceAll(from, replace)` thay thế TẤT CẢ các ký tự khớp trong chuỗi. Tất cả các ký tự 'a' trong 'banana' được thay bằng 'o' &rarr; 'bonono'.",
      "id": "c4_7",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c4",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int val = int.parse('1011', radix: 2);\n  print(val);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "1011",
        "11",
        "3",
        "7"
      ],
      "answer": 1,
      "explain": "`int.parse('1011', radix: 2)` chuyển đổi chuỗi nhị phân sang số nguyên hệ thập phân: $1 \\times 2^3 + 0 \\times 2^2 + 1 \\times 2^1 + 1 \\times 2^0 = 8 + 0 + 2 + 1 = 11$.",
      "id": "c4_8",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c4",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int number = 255;\n  print(number.toRadixString(16));\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "ff",
        "FF",
        "255",
        "16"
      ],
      "answer": 0,
      "explain": "`toRadixString(16)` chuyển số nguyên sang chuỗi biểu diễn trong hệ cơ số 16 (hexadecimal). Giá trị 255 trong hệ 16 là 'ff' (chữ thường).",
      "id": "c4_9",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c4",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  String text = '  Dart  ';\n  print(text.trim().length);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "8",
        "4",
        "6",
        "5"
      ],
      "answer": 1,
      "explain": "`trim()` loại bỏ khoảng trắng ở cả hai đầu của chuỗi. '  Dart  ' sau khi trim trở thành 'Dart' với độ dài là 4 ký tự.",
      "id": "c4_10",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c4",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  String s = 'ABC';\n  print(s.codeUnitAt(0));\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "65",
        "97",
        "0",
        "'A'"
      ],
      "answer": 0,
      "explain": "`codeUnitAt(index)` trả về mã UTF-16 code unit của ký tự tại vị trí chỉ định. Ký tự 'A' có mã ASCII/UTF-16 là 65.",
      "id": "c4_11",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c4",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  double x = -3.7;\n  print(x.floor());\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "-3",
        "-4",
        "-3.0",
        "-4.0"
      ],
      "answer": 1,
      "explain": "`floor()` làm tròn xuống số nguyên lớn nhất không vượt quá $x$. Vì $-4 \\le -3.7 < -3$, số nguyên làm tròn xuống của $-3.7$ là $-4$ (kiểu int).",
      "id": "c4_12",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c4",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  double x = -3.7;\n  print(x.truncate());\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "-3",
        "-4",
        "3",
        "-3.7"
      ],
      "answer": 0,
      "explain": "`truncate()` loại bỏ hoàn toàn phần thập phân, giữ lại phần nguyên hướng về số 0. Đối với $-3.7$, cắt phần thập phân còn lại $-3$.",
      "id": "c4_13",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c4",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  String s = '123a';\n  int result = int.tryParse(s) ?? -1;\n  print(result);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "123",
        "0",
        "-1",
        "Ném ngoại lệ FormatException"
      ],
      "answer": 2,
      "explain": "`int.tryParse('123a')` thất bại vì chứa chữ cái 'a', do đó trả về `null`. Nhờ toán tử gán mặc định `?? -1`, biến `result` nhận giá trị $-1$.",
      "id": "c4_14",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c4",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  String text = 'Hello Dart';\n  print(text.startsWith('hello'));\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "true",
        "false",
        "null",
        "Lỗi biên dịch"
      ],
      "answer": 1,
      "explain": "Các phương thức so sánh chuỗi trong Dart có phân biệt chữ hoa chữ thường (case-sensitive). 'Hello Dart' bắt đầu bằng 'Hello' chứ không phải 'hello' &rarr; `false`.",
      "id": "c4_15",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c4",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  String filename = 'photo_vacation.final.png';\n  // Trích xuất phần mở rộng của tệp (sau dấu chấm cuối cùng):\n  String extension = ___\n  print(extension); // In ra: png\n}\n```\nCần điền biểu thức nào vào chỗ trống `___`?",
      "options": [
        "filename.substring(filename.lastIndexOf('.') + 1);",
        "filename.substring(filename.indexOf('.') + 1);",
        "filename.split('.').first;",
        "filename.slice(-3);"
      ],
      "answer": 0,
      "explain": "`filename.lastIndexOf('.')` tìm vị trí của dấu chấm cuối cùng trong tên file (chỉ số trước 'png'). Cắt chuỗi từ vị trí đó cộng thêm 1 bằng `substring()` sẽ thu được chính xác phần mở rộng `'png'`.",
      "id": "c4_16",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c4",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  String rawName = '   nguyen van a   ';\n  // Cắt khoảng trắng 2 đầu và viết hoa chữ cái đầu tiên:\n  String formatted = ___\n  print(formatted); // In ra: Nguyen van a\n}\n```\nCần điền biểu thức nào vào chỗ trống `___`?",
      "options": [
        "rawName.trim().isEmpty ? '' : '${rawName.trim()[0].toUpperCase()}${rawName.trim().substring(1)}';",
        "rawName.capitalize();",
        "rawName.trim().replaceRange(0, 1, rawName[0].toUpperCase());",
        "rawName.trim().toUpperCase();"
      ],
      "answer": 0,
      "explain": "Dart không có sẵn phương thức `.capitalize()`. Cách chuẩn là cắt khoảng trắng `rawName.trim()`, lấy ký tự đầu viết hoa `${...[0].toUpperCase()}` và ghép với phần còn lại `${...substring(1)}`.",
      "id": "c4_17",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c4",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  String csvLine = 'Dart, Flutter , , Mobile , Dart ';\n  // Tách các thẻ theo dấu phẩy, cắt khoảng trắng và loại bỏ các thẻ rỗng:\n  List<String> tags = ___\n  print(tags); // In ra: [Dart, Flutter, Mobile, Dart]\n}\n```\nCần điền chuỗi phương thức nào vào chỗ trống `___`?",
      "options": [
        "csvLine.split(',').map((s) => s.trim()).where((s) => s.isNotEmpty).toList();",
        "csvLine.split(',').where((s) => s != '').map((s) => s.trim()).toList();",
        "csvLine.trim().split(',').removeWhere((s) => s.isEmpty);",
        "csvLine.tokenize(',').clean();"
      ],
      "answer": 0,
      "explain": "`split(',')` tách thành danh sách, `.map((s) => s.trim())` cắt khoảng trắng từng phần tử, và `.where((s) => s.isNotEmpty)` lọc bỏ các phần tử rỗng.",
      "id": "c4_18",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c4",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  var skills = ['Dart', 'Flutter', 'Firebase'];\n  // Ghép các kỹ năng thành chuỗi phân cách bởi dấu phẩy và khoảng trắng:\n  String skillStr = ___\n  print(skillStr); // In ra: Dart, Flutter, Firebase\n}\n```\nCần điền biểu thức nào vào chỗ trống `___`?",
      "options": [
        "skills.join(', ');",
        "skills.toString(', ');",
        "skills.concat(', ');",
        "String.join(', ', skills);"
      ],
      "answer": 0,
      "explain": "Phương thức `join([separator])` trên `Iterable` ghép tất cả phần tử thành chuỗi với chuỗi phân cách được chỉ định.",
      "id": "c4_19",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c4",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  String cardNumber = '9704123456789999';\n  // Che 8 chữ số ở giữa thành '********' (giữ lại 4 số đầu và 4 số cuối):\n  String masked = ___\n  print(masked); // In ra: 9704********9999\n}\n```\nCần điền phương thức nào vào chỗ trống `___`?",
      "options": [
        "cardNumber.replaceRange(4, 12, '********');",
        "cardNumber.replaceAll(4, 12, '********');",
        "cardNumber.substring(0, 4) + '********';",
        "cardNumber.mask(4, 12, '*');"
      ],
      "answer": 0,
      "explain": "Phương thức `replaceRange(start, end, replacement)` thay thế đoạn ký tự từ chỉ số `start` đến `end` bằng một chuỗi thay thế mới.",
      "id": "c4_20",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "id": "c5_m1",
      "cat": "c5",
      "question": "Những khẳng định nào sau đây ĐÚNG về hệ thống Sound Null Safety trong Dart?",
      "options": [
        "Mặc định mọi kiểu dữ liệu đều là Non-nullable (không chấp nhận giá trị null)",
        "Trình biên dịch có khả năng tự động thăng kiểu (Type Promotion) từ nullable sang non-nullable sau câu lệnh if (x != null)",
        "Toán tử khẳng định non-null x! sẽ ném ngoại lệ TypeError tại Runtime nếu biến x có giá trị null",
        "Kiểu nullable (ví dụ int?) là lớp cha (supertype) của kiểu non-nullable tương ứng (int)"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explain": "Tất cả 4 nhận định trên đều hoàn toàn chính xác theo đặc tả Sound Null Safety của Dart. Mặc định là non-nullable; `if (x != null)` kích hoạt Type Promotion; `x!` ném runtime exception nếu `x` là `null`; và về mặt hệ thống kiểu, `int` là subtype của `int?` (nghĩa là `int?` là supertype của `int`).",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c5_t1",
      "cat": "c5",
      "question": "Khái niệm \"Functions are first-class objects\" (Hàm là đối tượng hạng nhất) trong Dart có ý nghĩa gì?",
      "options": [
        "Mọi hàm đều phải được đặt trong một Class mới chạy được",
        "Hàm có thể được gán cho biến, truyền làm tham số cho hàm khác và được trả về như kết quả của một hàm",
        "Mỗi chương trình chỉ được phép viết tối đa một hàm `main()`",
        "Hàm không cần khai báo kiểu trả về và không nhận tham số"
      ],
      "answer": 1,
      "explain": "Vì hàm là đối tượng thuộc lớp `Function`, ta có thể truyền callback (`onPressed: () { ... }`), gán hàm vào biến, hoặc lưu vào List/Map.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c5_t2",
      "cat": "c5",
      "question": "Quy tắc sử dụng cú pháp Arrow Function (`=> expr`) trong Dart là gì?",
      "options": [
        "Có thể chứa nhiều câu lệnh if/for phức tạp miễn sao nằm trên 1 dòng",
        "Chỉ được phép chứa một biểu thức duy nhất (Single expression) và tự động trả về giá trị của biểu thức đó",
        "Chỉ áp dụng cho hàm trả về `void`",
        "Bắt buộc phải có từ khóa `return` phía sau dấu `=>`"
      ],
      "answer": 1,
      "explain": "`=> expr;` là cách viết rút gọn của `{ return expr; }`. Do đó sau `=>` chỉ được đặt một biểu thức (Expression) chứ không được đặt khối lệnh `{ ... }` hay câu lệnh `if`/`for`.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c5_t3",
      "cat": "c5",
      "question": "Trong khai báo hàm Dart, cặp dấu ngoặc nhọn `{ ... }` trong danh sách tham số (ví dụ `void greet({required String name, int age = 18})`) biểu thị loại tham số nào?",
      "options": [
        "Tham số vị trí bắt buộc (Required positional parameters)",
        "Tham số vị trí tùy chọn (Optional positional parameters)",
        "Tham số có tên (Named parameters)",
        "Tham số bất định (Variadic arguments)"
      ],
      "answer": 2,
      "explain": "Dấu `{ }` dùng cho Named parameters (truyền theo tên `name: '...'`), rất phổ biến trong các Widget của Flutter. Dấu `[ ]` dùng cho Optional positional parameters.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c5_t4",
      "cat": "c5",
      "question": "Khái niệm Lexical Closure trong Dart mô tả hiện tượng gì?",
      "options": [
        "Hàm tự động bị xóa khỏi bộ nhớ ngay sau khi biên dịch",
        "Một đối tượng hàm có khả năng ghi nhớ và truy cập các biến trong phạm vi từ vựng (scope) bên ngoài nơi nó được định nghĩa, ngay cả khi hàm ngoài đã thực thi xong",
        "Việc đóng toàn bộ thư viện bằng từ khóa `hide`",
        "Cơ chế khóa không cho hàm khác ghi đè"
      ],
      "answer": 1,
      "explain": "Lexical Closure cho phép hàm con đóng gói (capture) và lưu giữ trạng thái các biến ở ngữ cảnh bao bọc nó, là nền tảng cho callback và state factories.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c5_t5",
      "cat": "c5",
      "question": "Trong Sound Null Safety, khả năng \"Type Promotion\" (tự động thăng kiểu) của trình phân tích tĩnh Dart hoạt động khi nào?",
      "options": [
        "Khi ép kiểu từ `int` sang `double`",
        "Khi kiểm tra một biến cục bộ nullable khác null (ví dụ `if (name != null)`), trình biên dịch tự động coi biến đó là non-nullable bên trong khối lệnh tương ứng",
        "Khi gắn từ khóa `dynamic` cho biến",
        "Khi dùng toán tử `??` ngoài lớp cha"
      ],
      "answer": 1,
      "explain": "Nếu `String? name` (biến cục bộ) đã được kiểm tra `if (name != null)` hoặc `if (name == null) return;`, trình biên dịch tự động nâng kiểu `name` thành `String` non-nullable ở các dòng tiếp theo nên không cần dùng `?.` hay `!`.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c5_t6",
      "cat": "c5",
      "question": "Khi xử lý ngoại lệ với `try - on - catch - finally`, sự khác biệt giữa `on` và `catch` là gì?",
      "options": [
        "`on` dùng để chỉ định đích danh kiểu ngoại lệ muốn bắt; `catch` dùng để lấy đối tượng lỗi (`e`) và dấu vết ngăn xếp (`stackTrace`)",
        "`on` dùng cho lỗi phần cứng, `catch` dùng cho lỗi phần mềm",
        "`finally` chỉ chạy khi có lỗi xảy ra trong `try`",
        "Không thể kết hợp `on` và `catch` cùng lúc"
      ],
      "answer": 0,
      "explain": "Dùng `on FormatException` khi chỉ cần bắt đúng loại lỗi; dùng `catch (e, s)` khi cần thông tin chi tiết của lỗi; có thể viết kết hợp `on FormatException catch (e)`.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c5_t7",
      "cat": "c5",
      "question": "Từ khóa `rethrow` trong khối `catch` khác gì so với việc viết lại lệnh `throw e;`?",
      "options": [
        "`rethrow` ném lại ngoại lệ hiện tại nhưng GIỮ NGUYÊN toàn bộ dấu vết ngăn xếp (StackTrace) gốc nơi lỗi ban đầu phát sinh",
        "`rethrow` tự động chuyển mọi lỗi thành `Exception` mới",
        "`rethrow` bỏ qua khối `finally` phía sau",
        "Hoàn toàn giống hệt nhau"
      ],
      "answer": 0,
      "explain": "Viết `throw e;` sẽ làm reset StackTrace về vị trí dòng `throw e;`, gây khó khăn khi debug. Dùng `rethrow;` giữ nguyên toàn bộ StackTrace gốc từ nơi phát sinh lỗi.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c5_t8",
      "cat": "c5",
      "question": "Trong quản lý thư viện (Package Management) của Dart, hai từ khóa `show` và `hide` đứng sau lệnh `import` có tác dụng gì?",
      "options": [
        "Ẩn/hiện giao diện Widget trên màn hình",
        "`show` chỉ nạp các thành phần được liệt kê; `hide` nạp toàn bộ thư viện TRỪ các thành phần được liệt kê (giúp tránh xung đột tên)",
        "`show` dùng để in log ra console",
        "Mã hóa và bảo vệ thư viện khi build release"
      ],
      "answer": 1,
      "explain": "Ví dụ `import 'package:lib/lib.dart' show Foo;` chỉ import đúng lớp `Foo`; còn `hide Bar` sẽ import tất cả ngoại trừ `Bar`. Ngoài ra từ khóa `as` dùng để đặt tên định danh (prefix/alias) cho thư viện.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c5_m2_tech",
      "cat": "c5",
      "question": "Những quy tắc kỹ thuật nào sau đây ĐÚNG về hệ thống tham số hàm trong ngôn ngữ Dart?",
      "options": [
        "Named Parameters (tham số có tên đặt trong cặp ngoặc nhọn) cho phép truyền đối số không phụ thuộc thứ tự và có thể gắn từ khóa `required`",
        "Optional Positional Parameters (tham số vị trí tùy chọn đặt trong cặp ngoặc vuông) luôn phải nằm sau các tham số bắt buộc",
        "Tham số tùy chọn không đánh dấu `required` trong hệ thống Null Safety cần phải là kiểu Nullable hoặc được gán giá trị mặc định",
        "Một hàm trong Dart có thể kết hợp sử dụng đồng thời cả tham số vị trí tùy chọn `[...]` và tham số có tên `{...}`"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Dart hỗ trợ Named Parameters (`required` hoặc giá trị mặc định), Optional Positional đặt sau tham số bắt buộc. Tuy nhiên Dart cấm kết hợp cả `[...]` và `{...}` trong cùng một chữ ký hàm.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c5_s1",
      "cat": "c5",
      "question": "Trong lập trình hàm sử dụng kỹ thuật Đệ quy (Recursion), thành phần nào là BẮT BUỘC phải có để hàm không chạy vô tận gây tràn bộ nhớ ngăn xếp (Stack Overflow)?",
      "options": [
        "Điều kiện dừng (Base case)",
        "Từ khóa `async`",
        "Biến toàn cục `static`",
        "Vòng lặp `do-while`"
      ],
      "answer": 0,
      "explain": "Mỗi hàm đệ quy bắt buộc phải có ít nhất một điều kiện dừng (Base case) trả về giá trị trực tiếp mà không gọi lại chính nó nữa.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c5_s2",
      "cat": "c5",
      "question": "Trong Dart, từ khóa `await` chỉ được phép sử dụng bên trong hàm có khai báo từ khóa nào đi kèm?",
      "options": [
        "late",
        "sync",
        "async",
        "future"
      ],
      "answer": 2,
      "explain": "`await` chỉ hợp lệ bên trong một hàm được đánh dấu `async` (hoặc `async*` đối với Stream generator).",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c5_b1",
      "cat": "c5",
      "question": "Khi truyền một đối tượng (như `List`, `Map` hoặc instance của một `Class`) làm tham số vào một hàm trong Dart, cơ chế truyền tham số hoạt động theo nguyên tắc nào?",
      "options": [
        "Truyền tham chiếu đối tượng theo giá trị (Pass-by-object-reference): hàm nhận được bản sao của tham chiếu trỏ tới cùng đối tượng gốc trên Heap, nên có thể sửa đổi nội dung bên trong đối tượng đó",
        "Luôn sao chép toàn bộ đối tượng sang vùng nhớ mới nên không bao giờ sửa được dữ liệu bên trong",
        "Hàm không thể nhận tham số là `List` hoặc `Map`",
        "Chỉ truyền được kiểu `int` và `double`"
      ],
      "answer": 0,
      "explain": "Giống Java, trong Dart hàm nhận bản sao của tham chiếu đối tượng (nên chỉnh sửa thuộc tính hay phần tử bên trong List/Object sẽ ảnh hưởng trực tiếp tới đối tượng gốc, nhưng gán lại cả biến tham số sang object mới thì không ảnh hưởng biến ngoài).",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "cat": "c5",
      "question": "Cho đoạn code sau:\n\n```dart\nint calc({int a = 1, int b = 2}) => a * 10 + b;\n\nvoid main() {\n  print(calc(b: 5));\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "15",
        "52",
        "25",
        "Lỗi vì thiếu tham số a"
      ],
      "answer": 0,
      "explain": "Hàm sử dụng Named parameters có giá trị mặc định. Khi gọi `calc(b: 5)`, tham số `a` giữ giá trị mặc định là 1 &rarr; $1 \\times 10 + 5 = 15$.",
      "id": "c5_1",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c5",
      "question": "Cho đoạn code sau:\n\n```dart\nString greet(String name, [String prefix = 'Mr.']) => '$prefix $name';\n\nvoid main() {\n  print(greet('Smith'));\n  print(greet('Alice', 'Ms.'));\n}\n```\nKết quả in ra màn hình lần lượt là:",
      "options": [
        "Mr. Smith rồi Ms. Alice",
        "Smith rồi Ms. Alice",
        "Mr. Smith rồi Mr. Alice",
        "Lỗi biên dịch"
      ],
      "answer": 0,
      "explain": "Tham số trong cặp ngoặc vuông `[String prefix = 'Mr.']` là optional positional parameter. Lần 1 không truyền tham số thứ 2 nên nhận mặc định 'Mr.', lần 2 nhận giá trị truyền vào 'Ms.'.",
      "id": "c5_2",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c5",
      "question": "Cho đoạn code sau:\n\n```dart\nFunction makeAdder(int n) {\n  return (int i) => n + i;\n}\n\nvoid main() {\n  var add5 = makeAdder(5);\n  print(add5(3));\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "8",
        "5",
        "3",
        "Closure"
      ],
      "answer": 0,
      "explain": "Hàm trả về một Closure (bao đóng), closure này lưu giữ biến môi trường `n = 5`. Khi gọi `add5(3)`, biểu thức tính $5 + 3 = 8$.",
      "id": "c5_3",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c5",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int? x;\n  x ??= 10;\n  x ??= 20;\n  print(x);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "10",
        "20",
        "null",
        "30"
      ],
      "answer": 0,
      "explain": "Toán tử `??=` chỉ gán giá trị nếu biến đang mang giá trị `null`. Ban đầu `x` là null nên được gán bằng 10. Ở dòng tiếp theo vì `x` đã có giá trị 10 (khác null) nên phép gán `x ??= 20` bị bỏ qua &rarr; in ra 10.",
      "id": "c5_4",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c5",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  String? text;\n  print(text?.length ?? 0);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "0",
        "null",
        "Ném NullThrownError",
        "Lỗi compile"
      ],
      "answer": 0,
      "explain": "`text?.length` truy cập an toàn, vì `text` là null nên trả về `null`. Sau đó toán tử `?? 0` thay thế `null` bằng giá trị mặc định là 0 &rarr; in ra 0.",
      "id": "c5_5",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c5",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int? a = 5;\n  int b = a! + 10;\n  print(b);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "15",
        "5",
        "null",
        "Lỗi biên dịch"
      ],
      "answer": 0,
      "explain": "Toán tử `!` (null assertion operator) khẳng định biểu thức chắc chắn khác null, chuyển `int?` thành `int`. $5 + 10 = 15$.",
      "id": "c5_6",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c5",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  try {\n    int.parse('abc');\n  } on FormatException {\n    print('Format error');\n  } catch (e) {\n    print('Other error');\n  } finally {\n    print('Done');\n  }\n}\n```\nThứ tự các dòng in ra màn hình là:",
      "options": [
        "Format error rồi Done",
        "Other error rồi Done",
        "Chỉ in Format error",
        "Chỉ in Done"
      ],
      "answer": 0,
      "explain": "`int.parse('abc')` ném ra ngoại lệ kiểu `FormatException`. Mệnh đề `on FormatException` khớp loại lỗi này nên in 'Format error'. Khối `finally` luôn luôn chạy sau cùng &rarr; in tiếp 'Done'.",
      "id": "c5_7",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c5",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid test() {\n  try {\n    throw 'Lỗi hệ thống';\n  } catch (e) {\n    print('Bắt được: $e');\n    rethrow;\n  }\n}\n\nvoid main() {\n  try {\n    test();\n  } catch (e) {\n    print('Bắt ở main: $e');\n  }\n}\n```\nKết quả in ra màn hình lần lượt là:",
      "options": [
        "Bắt được: Lỗi hệ thống rồi Bắt ở main: Lỗi hệ thống",
        "Chỉ in Bắt được: Lỗi hệ thống",
        "Chỉ in Bắt ở main: Lỗi hệ thống",
        "Lỗi biên dịch do không thể throw String"
      ],
      "answer": 0,
      "explain": "Dart cho phép throw bất kỳ đối tượng nào (kể cả String). Từ khóa `rethrow` ném tiếp chính ngoại lệ đó lên tầng gọi phía trên (hàm `main`) để tiếp tục xử lý &rarr; in cả 2 dòng.",
      "id": "c5_8",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c5",
      "question": "Cho đoạn code sau:\n\n```dart\nint check() {\n  try {\n    return 1;\n  } finally {\n    print('Finally executed');\n  }\n}\n\nvoid main() {\n  int val = check();\n  print('Val = $val');\n}\n```\nThứ tự các dòng in ra màn hình là:",
      "options": [
        "Finally executed rồi Val = 1",
        "Val = 1 rồi Finally executed",
        "Chỉ in Val = 1",
        "Lỗi biên dịch"
      ],
      "answer": 0,
      "explain": "Khối `finally` được cam kết luôn chạy trước khi hàm thoát ra trả về giá trị. Do đó 'Finally executed' được in trước, sau đó `main()` mới nhận giá trị 1 và in 'Val = 1'.",
      "id": "c5_9",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c5",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  Object obj = 'Dart Language';\n  if (obj is String) {\n    print(obj.length);\n  }\n}\n```\nĐiều gì xảy ra khi chạy đoạn mã trên?",
      "options": [
        "In ra 13",
        "Báo lỗi biên dịch vì Object không có thuộc tính length",
        "In ra null",
        "Lỗi runtime"
      ],
      "answer": 0,
      "explain": "Cơ chế Type Promotion (thăng hạng kiểu tự động): Bên trong khối `if (obj is String)`, trình biên dịch Dart tự động ép kiểu `obj` thành `String`, cho phép truy cập trực tiếp thuộc tính `length` &rarr; in ra 13.",
      "id": "c5_10",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c5",
      "question": "Cho đoạn code sau:\n\n```dart\nString? getName() => null;\n\nvoid main() {\n  String name = getName() ?? 'Default';\n  print(name);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "Default",
        "null",
        "Lỗi biên dịch do gán kiểu String? cho String",
        "Lỗi runtime"
      ],
      "answer": 0,
      "explain": "Hàm `getName()` trả về `null`. Toán tử `??` trả về vế phải `'Default'` khi vế trái là `null`, biến `name` kiểu non-nullable `String` nhận giá trị hợp lệ &rarr; in ra 'Default'.",
      "id": "c5_11",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c5",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  List<int>? numbers;\n  print(numbers?[0]);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "null",
        "0",
        "Ném ngoại lệ RangeError",
        "Lỗi compile"
      ],
      "answer": 0,
      "explain": "Toán tử `?[]` (null-aware index operator) kiểm tra nếu đối tượng danh sách là `null` thì trả về ngay `null` mà không truy cập chỉ số &rarr; an toàn, không văng lỗi, in ra `null`.",
      "id": "c5_12",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c5",
      "question": "Cho đoạn code sau:\n\n```dart\nlate String message = _init();\nString _init() {\n  print('Khởi tạo');\n  return 'Xin chào';\n}\n\nvoid main() {\n  print('Bắt đầu');\n  print(message);\n}\n```\nThứ tự các dòng in ra màn hình là:",
      "options": [
        "Bắt đầu rồi Khởi tạo rồi Xin chào",
        "Khởi tạo rồi Bắt đầu rồi Xin chào",
        "Bắt đầu rồi Xin chào",
        "Lỗi runtime"
      ],
      "answer": 0,
      "explain": "Từ khóa `late` áp dụng cơ chế Lazy Evaluation (khởi tạo trễ). Hàm `_init()` chỉ được gọi khi biến `message` thực sự được đọc lần đầu tiên ở dòng `print(message)` &rarr; 'Bắt đầu' in trước.",
      "id": "c5_13",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c5",
      "question": "Cho đoạn code sau:\n\n```dart\nint operate(int a, int b, int Function(int, int) func) {\n  return func(a, b);\n}\n\nvoid main() {\n  print(operate(10, 4, (x, y) => x - y));\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "6",
        "14",
        "40",
        "Lỗi biên dịch"
      ],
      "answer": 0,
      "explain": "Hàm bậc cao (Higher-order function) nhận một hàm vô danh `(x, y) => x - y` làm đối số và thực thi phép tính $10 - 4 = 6$.",
      "id": "c5_14",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c5",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  int? a;\n  int b = a ??= 10;\n  print('$a $b');\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "10 10",
        "null 10",
        "10 null",
        "Lỗi biên dịch"
      ],
      "answer": 0,
      "explain": "Biểu thức `a ??= 10` vừa gán 10 cho biến `a`, vừa trả về giá trị 10 đó để gán cho `b` &rarr; cả $a$ và $b$ đều bằng 10.",
      "id": "c5_15",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c5",
      "question": "Cho đoạn code sau:\n\n```dart\n// Cần định nghĩa hàm createUser nhận tham số có tên (named parameters):\n// username là bắt buộc, role có giá trị mặc định là 'guest', age là tùy chọn có thể null:\n___\nvoid main() {\n  createUser(username: 'admin');\n}\n```\nCần điền khai báo hàm nào vào chỗ trống `___`?",
      "options": [
        "void createUser({required String username, String role = 'guest', int? age}) { print('$username - $role - $age'); }",
        "void createUser(required String username, [String role = 'guest', int? age]) { print('$username - $role - $age'); }",
        "void createUser({String username, String role: 'guest', int age?}) { print('$username - $role - $age'); }",
        "void createUser({final String username, String role = 'guest', int? age}) { print('$username - $role - $age'); }"
      ],
      "answer": 0,
      "explain": "Trong danh sách tham số có tên `{...}`, từ khóa `required` bắt buộc người gọi phải truyền giá trị, tham số có giá trị mặc định dùng cú pháp `= 'default'`, và tham số có thể null dùng kiểu `Type?`.",
      "id": "c5_16",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c5",
      "question": "Cho đoạn code sau:\n\n```dart\n// Khai báo hàm greet với tham số vị trí tùy chọn greeting có giá trị mặc định là 'Xin chào':\n___\nvoid main() {\n  print(greet('Lan')); // In ra: Xin chào Lan\n}\n```\nCần điền khai báo hàm nào vào chỗ trống `___`?",
      "options": [
        "String greet(String name, [String greeting = 'Xin chào']) => '$greeting $name';",
        "String greet(String name, {String greeting = 'Xin chào'}) => '$greeting $name';",
        "String greet(String name, [String? greeting = 'Xin chào' : default]) => '$greeting $name';",
        "String greet(String name, (String greeting = 'Xin chào')) => '$greeting $name';"
      ],
      "answer": 0,
      "explain": "Tham số vị trí tùy chọn (optional positional parameters) trong Dart được đặt trong cặp ngoặc vuông `[Type param = defaultValue]`.",
      "id": "c5_17",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c5",
      "question": "Cho đoạn code sau:\n\n```dart\n// Cần khai báo hàm tính diện tích hình tròn rút gọn bằng cú pháp Arrow Syntax (fat arrow):\n___\nvoid main() {\n  print(calculateArea(3.0));\n}\n```\nCần điền định nghĩa hàm nào vào chỗ trống `___`?",
      "options": [
        "double calculateArea(double r) => 3.14159 * r * r;",
        "double calculateArea(double r) -> 3.14159 * r * r;",
        "double calculateArea(double r) => { return 3.14159 * r * r; };",
        "double calculateArea(double r) := 3.14159 * r * r;"
      ],
      "answer": 0,
      "explain": "Cú pháp Arrow Syntax `=> expr;` là dạng rút gọn cho các hàm chỉ trả về một biểu thức đơn lẻ. Không được bọc trong cặp ngoặc nhọn `{ return ...; }` khi dùng `=>`.",
      "id": "c5_18",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c5",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid parseUserData(String rawJson) {\n  try {\n    int age = int.parse(rawJson);\n    print('Tuổi: $age');\n  // Chỉ bắt chính xác ngoại lệ FormatException và lấy vết ngăn xếp stackTrace:\n  ___\n    print('Lỗi định dạng: $e\\nVết: $stackTrace');\n  }\n}\n```\nCần điền mệnh đề bắt lỗi nào vào chỗ trống `___`?",
      "options": [
        "on FormatException catch (e, stackTrace) {",
        "catch (FormatException e, stackTrace) {",
        "except FormatException (e, stackTrace) {",
        "when FormatException catch (e, stackTrace) {"
      ],
      "answer": 0,
      "explain": "Cú pháp bắt một loại ngoại lệ cụ thể kèm đối tượng lỗi và dấu vết ngăn xếp (stack trace) là: `on <ExceptionType> catch (e, stackTrace) { ... }`.",
      "id": "c5_19",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c5",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid executePayment() {\n  try {\n    throw NetworkException('Mất kết nối máy chủ');\n  } catch (e) {\n    print('Ghi nhận log lỗi: $e');\n    // Ném lại chính ngoại lệ hiện tại lên hàm cấp cao hơn để xử lý tiếp mà vẫn giữ nguyên StackTrace:\n    ___\n  }\n}\n```\nCần điền từ khóa nào vào chỗ trống `___`?",
      "options": [
        "rethrow;",
        "throw e;",
        "throw again;",
        "return e;"
      ],
      "answer": 0,
      "explain": "Từ khóa `rethrow` ném tiếp chính xác ngoại lệ vừa bắt được lên hàm gọi phía trên mà không làm mất hay đặt lại thông tin vết ngăn xếp ban đầu.",
      "id": "c5_20",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "id": "c6_m1",
      "cat": "c6",
      "question": "Những phát biểu nào sau đây ĐÚNG về các cấu trúc Collection (List, Set, Map) trong Dart?",
      "options": [
        "Set là tập hợp các phần tử duy nhất, không trùng lặp theo hàm băm hashCode và toán tử ==",
        "Cú pháp literal {} nếu không chỉ định kiểu generic sẽ mặc định tạo ra một Map rỗng, không phải Set",
        "Danh sách tạo bởi List.unmodifiable([1, 2]) sẽ văng ngoại lệ UnsupportedError nếu gọi phương thức .add()",
        "Toán tử Spread (...) chỉ áp dụng được cho List, không dùng được cho Set và Map"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`Set` lưu các phần tử duy nhất; literal `{}` không type arguments là `Map<dynamic, dynamic>`; `List.unmodifiable` ném `UnsupportedError` khi bị mutate. Toán tử Spread `...` và null-aware spread `...?` áp dụng được cho cả ba cấu trúc: List `[...a]`, Set `{...b}`, và Map `{...c}`.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c6_m2",
      "cat": "c6",
      "question": "Những phương thức Collection nào sau đây của Dart trả về một `Iterable` dạng Lazy (chỉ tính toán khi được duyệt) mà KHÔNG làm thay đổi Collection ban đầu?",
      "options": [
        "list.where((element) => element.isEven)",
        "list.map((element) => element.toString())",
        "list.take(3)",
        "list.sort()"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Các phương thức bậc cao `where()`, `map()`, `take()`, `skip()` đều trả về một `Iterable` lười (Lazy Evaluation) mà không làm biến đổi (mutate) danh sách ban đầu. Ngược lại, phương thức `sort()` là mutating method, nó sắp xếp trực tiếp trên chính danh sách gốc và trả về `void`.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c6_t1",
      "cat": "c6",
      "question": "Lợi ích cốt lõi của việc sử dụng Kiểu tổng quát (Generics, ví dụ `List<String>`, `Map<String, int>`) trong Dart là gì?",
      "options": [
        "Giảm dung lượng file ảnh trong ứng dụng",
        "Đảm bảo an toàn kiểu ngay tại thời điểm biên dịch (Compile-time type safety) và tái sử dụng mã nguồn cho nhiều kiểu dữ liệu khác nhau",
        "Bỏ qua kiểm tra kiểu dữ liệu khi chạy",
        "Tự động sắp xếp các phần tử theo bảng chữ cái"
      ],
      "answer": 1,
      "explain": "Generics giúp phát hiện ngay lỗi đưa nhầm kiểu phần tử (ví dụ thêm `int` vào `List<String>`) ngay lúc viết code thay vì đợi đến khi app bị crash lúc chạy, đồng thời giúp giảm lặp code.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c6_t2",
      "cat": "c6",
      "question": "Sự khác biệt cơ bản giữa 3 cấu trúc dữ liệu `List`, `Set` và `Map` trong Dart là gì?",
      "options": [
        "`List` là danh sách có thứ tự theo chỉ số và cho phép trùng lặp; `Set` là tập hợp các phần tử không trùng lặp; `Map` lưu trữ các cặp Key-Value với Key duy nhất",
        "`Set` cho phép truy cập phần tử qua chỉ số `set[0]` giống hệt `List`",
        "`Map` cho phép nhiều Key trùng tên nhau",
        "`List` không thể thay đổi kích thước sau khi tạo"
      ],
      "answer": 0,
      "explain": "`List` đánh số từ `0..n-1` và cho phép giá trị trùng. `Set` đảm bảo tính duy nhất của phần tử (không truy cập theo `set[0]`, phải dùng `.elementAt(0)`). `Map` ánh xạ mỗi `Key` duy nhất tới một `Value`.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c6_t3",
      "cat": "c6",
      "question": "Làm thế nào để khởi tạo một `Set` rỗng đúng chuẩn trong Dart?",
      "options": [
        "var s = {};",
        "var s = <String>{}; hoặc Set<String> s = {};",
        "var s = [];",
        "var s = Set.emptyList();"
      ],
      "answer": 1,
      "explain": "Do Map và Set đều dùng cặp ngoặc nhọn `{}`, Dart mặc định `{}` không có type argument là một `Map<dynamic, dynamic>`. Muốn tạo `Set` rỗng bắt buộc phải ghi rõ kiểu như `<int>{}` hoặc `Set<int> s = {}`.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c6_t4",
      "cat": "c6",
      "question": "Ba phương thức đại số tập hợp tiêu biểu trên `Set` trong Dart (`union`, `intersection`, `difference`) tương ứng thực hiện phép toán nào?",
      "options": [
        "Hợp (Union), Giao (Intersection), Hiệu (Difference)",
        "Thêm, Sửa, Xóa phần tử",
        "Sắp xếp tăng, Sắp xếp giảm, Đảo ngược",
        "Lọc, Ánh xạ, Thu gọn"
      ],
      "answer": 0,
      "explain": "`s1.union(s2)` lấy tất cả phần tử thuộc s1 hoặc s2; `s1.intersection(s2)` lấy phần tử chung của cả hai; `s1.difference(s2)` lấy các phần tử có trong s1 nhưng không có trong s2.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c6_t5",
      "cat": "c6",
      "question": "Sự khác biệt giữa hai phương thức gộp/tính tổng `reduce()` và `fold()` trên một `Iterable` / `List` là gì?",
      "options": [
        "Hoàn toàn giống nhau về cách dùng",
        "`fold()` nhận thêm một giá trị khởi tạo ban đầu (`initialValue`) và làm việc an toàn trên List rỗng; còn `reduce()` lấy phần tử đầu tiên làm khởi tạo nên sẽ ném `StateError` nếu List rỗng",
        "`reduce()` trả về một List mới, còn `fold()` trả về Set",
        "`fold()` chỉ dùng được cho kiểu `String`"
      ],
      "answer": 1,
      "explain": "`fold<T>(initialValue, (prev, element) => ...)` linh hoạt hơn vì có giá trị khởi đầu (có thể khác kiểu phần tử của List) và trả về `initialValue` nếu List rỗng. `reduce` ném `StateError: No element` khi List rỗng.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c6_t6",
      "cat": "c6",
      "question": "Phân biệt hai phương thức kiểm tra điều kiện `any()` và `every()` trên một Collection trong Dart?",
      "options": [
        "`any()` trả về `true` nếu CÓ ÍT NHẤT MỘT phần tử thỏa điều kiện; `every()` chỉ trả về `true` nếu TẤT CẢ phần tử đều thỏa điều kiện",
        "`any()` luôn kiểm tra tất cả phần tử kể cả khi đã thấy phần tử đúng",
        "`every()` trả về một List các phần tử thỏa điều kiện",
        "Cả hai đều trả về số lượng phần tử thỏa điều kiện"
      ],
      "answer": 0,
      "explain": "`any()` tương đương phép OR logic trên tập phần tử; `every()` tương đương phép AND logic trên tập phần tử. Cả hai đều trả về `bool` và dừng sớm ngay khi xác định được kết quả.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c6_t7",
      "cat": "c6",
      "question": "Trong khai báo List/Set/Map của Dart, tính năng `Collection-if` và `Collection-for` dùng để làm gì?",
      "options": [
        "Để thay thế hoàn toàn câu lệnh `switch`",
        "Cho phép chèn điều kiện `if` hoặc vòng lặp `for` trực tiếp bên trong dấu `[ ]` hoặc `{ }` khi khởi tạo Collection (rất hay dùng khi dựng danh sách Widget Flutter)",
        "Để biên dịch Collection thành file JSON",
        "Để khóa không cho phép thêm phần tử vào Collection"
      ],
      "answer": 1,
      "explain": "Ví dụ `children: [Header(), if (isLoggedIn) ProfileButton(), for (var item in items) ItemTile(item)]` giúp viết giao diện điều kiện và danh sách cực kỳ sạch sẽ trong Flutter.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c6_t8",
      "cat": "c6",
      "question": "Những phát biểu nào sau đây ĐÚNG về toán tử Spread (`...`) và Null-aware Spread (`...?`) trong Dart?",
      "options": [
        "Toán tử `...list` dùng để trải phẳng và chèn toàn bộ phần tử của `list` vào một Collection khác",
        "Toán tử `...?nullableList` kiểm tra an toàn: nếu `nullableList` là `null` thì bỏ qua mà không gây lỗi",
        "Có thể sử dụng toán tử Spread cho cả `List`, `Set` và `Map`",
        "Toán tử `...` làm thay đổi nội dung của Collection nguồn bị trải ra"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Spread (`...`) và Null-aware spread (`...?`) giải nén các phần tử vào Collection mới mà KHÔNG làm biến đổi (mutate) Collection gốc, hỗ trợ đồng nhất cho cả List, Set và Map.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c6_s1",
      "cat": "c6",
      "question": "Trong 3 cấu trúc dữ liệu `List`, `Set` và `Map` của Dart, cấu trúc nào cho phép truy cập trực tiếp phần tử thông qua chỉ số nguyên (index) bắt đầu từ 0?",
      "options": [
        "Chỉ có List",
        "Chỉ có Set",
        "Chỉ có Map",
        "Cả List, Set và Map đều dùng index số nguyên"
      ],
      "answer": 0,
      "explain": "`List` là danh sách có thứ tự theo chỉ số index (`0, 1, 2...`). `Set` là tập hợp không truy cập bằng `[index]` (muốn lấy theo vị trí phải dùng `.elementAt()`), còn `Map` truy cập giá trị thông qua `Key`.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c6_s2",
      "cat": "c6",
      "question": "Trong 3 cấu trúc Collection cơ bản (`List`, `Set`, `Map`), cấu trúc nào chỉ lưu trữ các phần tử ĐỘC NHẤT và tự động loại bỏ phần tử trùng lặp?",
      "options": [
        "List",
        "Set",
        "Map",
        "Cả List và Set"
      ],
      "answer": 1,
      "explain": "`Set` là tập hợp các phần tử duy nhất (không trùng lặp). Nếu thêm phần tử đã tồn tại vào `Set`, nó sẽ tự động bỏ qua.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c6_s3",
      "cat": "c6",
      "question": "Cấu trúc dữ liệu Collection nào trong Dart lưu trữ dữ liệu theo từng cặp Khóa - Giá trị (Key - Value), trong đó mỗi Khóa là duy nhất?",
      "options": [
        "List",
        "Set",
        "Map",
        "Iterable"
      ],
      "answer": 2,
      "explain": "`Map<K, V>` ánh xạ mỗi Khóa (`Key`) duy nhất tới một Giá trị (`Value`) tương ứng.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "cat": "c6",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  var numbers = [1, 2, 3, 4];\n  var result = numbers.fold(10, (prev, element) => prev + element);\n  print(result);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "10",
        "20",
        "24",
        "14"
      ],
      "answer": 1,
      "explain": "`fold(initialValue, combine)` bắt đầu với giá trị khởi tạo là 10. Sau đó lần lượt cộng dồn từng phần tử: $10 + 1 + 2 + 3 + 4 = 20$.",
      "id": "c6_1",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c6",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  var numbers = [1, 2, 3, 4];\n  var result = numbers.reduce((value, element) => value * element);\n  print(result);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "10",
        "24",
        "0",
        "Lỗi runtime"
      ],
      "answer": 1,
      "explain": "`reduce()` kết hợp các phần tử liên tiếp mà không cần giá trị khởi tạo ban đầu: $1 \\times 2 \\times 3 \\times 4 = 24$.",
      "id": "c6_2",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c6",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  var s1 = {1, 2, 3};\n  var s2 = {2, 3, 4};\n  print(s1.intersection(s2));\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "{2, 3}",
        "{1, 4}",
        "{1, 2, 3, 4}",
        "{1}"
      ],
      "answer": 0,
      "explain": "`intersection()` tìm giao của hai tập hợp (những phần tử cùng xuất hiện ở cả hai tập). Các phần tử chung là 2 và 3 &rarr; `{2, 3}`.",
      "id": "c6_3",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c6",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  var s1 = {1, 2, 3};\n  var s2 = {2, 3, 4};\n  print(s1.difference(s2));\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "{1}",
        "{4}",
        "{1, 4}",
        "{2, 3}"
      ],
      "answer": 0,
      "explain": "`difference()` trả về tập hợp gồm các phần tử có trong `s1` nhưng KHÔNG có trong `s2`. Chỉ có phần tử 1 thỏa mãn &rarr; `{1}`.",
      "id": "c6_4",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c6",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  var a = [1, 2];\n  var b = [0, ...a, 3];\n  print(b);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "[0, 1, 2, 3]",
        "[0, [1, 2], 3]",
        "[0, 3]",
        "Lỗi biên dịch"
      ],
      "answer": 0,
      "explain": "Toán tử trải `...` (spread operator) giải nén các phần tử của danh sách `a` trực tiếp vào danh sách `b` &rarr; `[0, 1, 2, 3]`.",
      "id": "c6_5",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c6",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  List<int>? extra;\n  var list = [1, ...?extra, 2];\n  print(list);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "[1, 2]",
        "[1, null, 2]",
        "Ném ngoại lệ NullPointerException",
        "Lỗi compile"
      ],
      "answer": 0,
      "explain": "Toán tử null-aware spread `...?` kiểm tra nếu danh sách cần trải là `null` thì tự động bỏ qua không gây lỗi &rarr; chỉ còn `[1, 2]`.",
      "id": "c6_6",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c6",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  bool isVip = false;\n  var nav = [\n    'Home',\n    if (isVip) 'VIP Lounge',\n    'Profile'\n  ];\n  print(nav.length);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "2",
        "3",
        "1",
        "Lỗi cú pháp if trong list"
      ],
      "answer": 0,
      "explain": "Cú pháp Collection-if cho phép thêm phần tử dựa trên điều kiện. Vì `isVip = false` nên phần tử 'VIP Lounge' không được thêm vào &rarr; danh sách có độ dài 2 ('Home', 'Profile').",
      "id": "c6_7",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c6",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  var squares = [for (var i = 1; i <= 3; i++) i * i];\n  print(squares);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "[1, 4, 9]",
        "[1, 2, 3]",
        "[2, 4, 6]",
        "Lỗi cú pháp for trong list"
      ],
      "answer": 0,
      "explain": "Cú pháp Collection-for sinh ra các phần tử bằng cách lặp: $1^2 = 1, 2^2 = 4, 3^2 = 9$ &rarr; danh sách `[1, 4, 9]`.",
      "id": "c6_8",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c6",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  var map = {'a': 1};\n  map.putIfAbsent('a', () => 100);\n  map.putIfAbsent('b', () => 200);\n  print('${map['a']} ${map['b']}');\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "1 200",
        "100 200",
        "1 null",
        "100 null"
      ],
      "answer": 0,
      "explain": "`putIfAbsent(key, ifAbsent)` chỉ thêm giá trị mới nếu `key` CHƯA TỒN TẠI trong Map. Vì key 'a' đã tồn tại với giá trị 1 nên giữ nguyên 1; key 'b' chưa tồn tại nên được thêm vào với giá trị 200.",
      "id": "c6_9",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c6",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  var mixed = [1, 'Dart', 2, 'Flutter', 3];\n  var numbers = mixed.whereType<int>().toList();\n  print(numbers);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "[1, 2, 3]",
        "['Dart', 'Flutter']",
        "[1, 'Dart', 2, 'Flutter', 3]",
        "Lỗi biên dịch"
      ],
      "answer": 0,
      "explain": "Phương thức `whereType<T>()` lọc và chỉ giữ lại những phần tử có kiểu tương thích với `T`. Ở đây lọc kiểu `int` &rarr; `[1, 2, 3]`.",
      "id": "c6_10",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c6",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  var list = [10, 20, 30, 40, 50];\n  var sub = list.skip(2).take(2).toList();\n  print(sub);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "[30, 40]",
        "[20, 30]",
        "[40, 50]",
        "[10, 20]"
      ],
      "answer": 0,
      "explain": "`skip(2)` bỏ qua 2 phần tử đầu (10, 20) còn lại [30, 40, 50]. Tiếp tục `take(2)` lấy 2 phần tử đầu của phần còn lại &rarr; `[30, 40]`.",
      "id": "c6_11",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c6",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  var empty = {};\n  print(empty is Map);\n  print(empty is Set);\n}\n```\nKết quả in ra màn hình lần lượt là:",
      "options": [
        "true rồi false",
        "false rồi true",
        "true rồi true",
        "false rồi false"
      ],
      "answer": 0,
      "explain": "Bẫy cú pháp kinh điển trong Dart: `{}` mặc định được Dart suy luận là một `Map<dynamic, dynamic>` rỗng chứ KHÔNG PHẢI Set. Muốn khai báo Set rỗng phải dùng `<Type>{}` hoặc `Set<Type>()`.",
      "id": "c6_12",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c6",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  var list = List<int>.generate(4, (index) => index * 3);\n  print(list);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "[0, 3, 6, 9]",
        "[3, 6, 9, 12]",
        "[0, 1, 2, 3]",
        "[1, 3, 6, 9]"
      ],
      "answer": 0,
      "explain": "`List.generate(4, generator)` tạo mảng 4 phần tử với `index` chạy từ 0 đến 3: $0 \\times 3 = 0, 1 \\times 3 = 3, 2 \\times 3 = 6, 3 \\times 3 = 9$ &rarr; `[0, 3, 6, 9]`.",
      "id": "c6_13",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c6",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  var fixed = List<int>.filled(3, 0);\n  fixed[0] = 9;\n  print(fixed);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "[9, 0, 0]",
        "Lỗi UnsupportedOperation",
        "[0, 0, 0]",
        "Lỗi compile"
      ],
      "answer": 0,
      "explain": "`List.filled(3, 0)` mặc định tạo danh sách có độ dài cố định (`growable: false`). Ta KHÔNG thể thêm/xóa phần tử (`add`, `remove`), nhưng HOÀN TOÀN có thể gán thay đổi giá trị của phần tử tại chỉ số có sẵn &rarr; `[9, 0, 0]`.",
      "id": "c6_14",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c6",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  List<int> emptyList = [];\n  try {\n    emptyList.reduce((a, b) => a + b);\n  } catch (e) {\n    print(e.runtimeType);\n  }\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "StateError",
        "RangeError",
        "ArgumentError",
        "In ra 0"
      ],
      "answer": 0,
      "explain": "Gọi phương thức `reduce()` trên một Iterable rỗng sẽ ném ra ngoại lệ `StateError: Bad state: No element` vì nó không có phần tử đầu tiên để làm giá trị tích lũy.",
      "id": "c6_15",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c6",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  List<int> numbers = [1, 2, 3, 4, 5, 6];\n  // Lọc các số chẵn, sau đó bình phương từng số và chuyển thành List:\n  List<int> result = ___\n  print(result); // In ra: [4, 16, 36]\n}\n```\nCần điền chuỗi phương thức nào vào chỗ trống `___`?",
      "options": [
        "numbers.where((n) => n.isEven).map((n) => n * n).toList();",
        "numbers.filter((n) => n.isEven).map((n) => n * n).toList();",
        "numbers.map((n) => n * n).where((n) => n.isEven).toList();",
        "numbers.where((n) => n % 2 != 0).map((n) => n * 2).toList();"
      ],
      "answer": 0,
      "explain": "Phương thức lọc của Dart là `where(predicate)`. Tiếp theo dùng `.map((n) => n * n)` để tính bình phương, và `.toList()` để chuyển đổi Iterable thành List.",
      "id": "c6_16",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c6",
      "question": "Cho đoạn code sau:\n\n```dart\nclass Item { double price; Item(this.price); }\nvoid main() {\n  var cart = [Item(10.5), Item(20.0), Item(4.5)];\n  // Tính tổng giá trị giỏ hàng với giá trị khởi tạo ban đầu là 0.0 bằng phương thức fold:\n  double total = ___\n  print(total); // In ra: 35.0\n}\n```\nCần điền biểu thức nào vào chỗ trống `___`?",
      "options": [
        "cart.fold(0.0, (sum, item) => sum + item.price);",
        "cart.reduce((sum, item) => sum + item.price);",
        "cart.fold((sum, item) => sum + item.price, 0.0);",
        "cart.map((i) => i.price).sum();"
      ],
      "answer": 0,
      "explain": "`fold(initialValue, combine)` nhận giá trị khởi tạo `0.0` làm đối số thứ nhất, và hàm tích lũy `(sum, item) => sum + item.price` làm đối số thứ hai.",
      "id": "c6_17",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c6",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  List<String> defaultHeaders = ['Accept', 'Content-Type'];\n  List<String>? authHeaders = ['Authorization'];\n  // Gộp danh sách defaultHeaders và authHeaders (an toàn nếu authHeaders là null) bằng toán tử trải:\n  var allHeaders = ___\n  print(allHeaders);\n}\n```\nCần điền biểu thức nào vào chỗ trống `___`?",
      "options": [
        "[...defaultHeaders, ...?authHeaders];",
        "[...defaultHeaders, ...authHeaders];",
        "[defaultHeaders, authHeaders].flatten();",
        "[...defaultHeaders + ...?authHeaders];"
      ],
      "answer": 0,
      "explain": "Toán tử trải an toàn với null `...?` bỏ qua danh sách nếu nó là `null` mà không gây lỗi runtime.",
      "id": "c6_18",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c6",
      "question": "Cho đoạn code sau:\n\n```dart\nclass Product { String name; bool inStock; Product(this.name, this.inStock); }\nvoid main() {\n  var products = [Product('A', true), Product('B', false), Product('C', true)];\n  // Sử dụng Collection-for và Collection-if để tạo danh sách tên các sản phẩm còn hàng:\n  var inStockNames = ___\n  print(inStockNames); // In ra: [A, C]\n}\n```\nCần điền biểu thức khai báo danh sách nào vào chỗ trống `___`?",
      "options": [
        "[for (var p in products) if (p.inStock) p.name];",
        "[for (var p in products) p.inStock ? p.name : null];",
        "[for (var p in products) while (p.inStock) p.name];",
        "[products.forEach((p) => if (p.inStock) p.name)];"
      ],
      "answer": 0,
      "explain": "Dart cho phép kết hợp Collection-for và Collection-if trực tiếp bên trong cặp ngoặc vuông `[for (var p in products) if (p.inStock) p.name]`.",
      "id": "c6_19",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c6",
      "question": "Cho đoạn code sau:\n\n```dart\nvoid main() {\n  var requiredRoles = {'admin', 'manager'};\n  var userRoles = {'user', 'admin'};\n  // Kiểm tra xem user có ít nhất một quyền hạn hợp lệ hay không (giao của 2 tập hợp không rỗng):\n  bool hasPermission = ___\n  print(hasPermission); // In ra: true\n}\n```\nCần điền biểu thức nào vào chỗ trống `___`?",
      "options": [
        "requiredRoles.intersection(userRoles).isNotEmpty;",
        "requiredRoles.union(userRoles).isNotEmpty;",
        "requiredRoles.difference(userRoles).isEmpty;",
        "requiredRoles.containsAll(userRoles);"
      ],
      "answer": 0,
      "explain": "Phương thức `intersection()` lấy giao của hai tập hợp. Nếu giao không rỗng (`.isNotEmpty`), nghĩa là có ít nhất 1 phần tử chung.",
      "id": "c6_20",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "id": "c7_m1",
      "cat": "c7",
      "question": "Những phát biểu nào sau đây ĐÚNG về Constructor trong hướng đối tượng Dart?",
      "options": [
        "Factory constructor (factory ClassName()) có thể trả về một instance đã tồn tại trong Cache hoặc instance của một subclass",
        "Constant constructor (const ClassName()) yêu cầu tất cả các trường dữ liệu của class bắt buộc phải là final",
        "Danh sách khởi tạo Initializer list được thực thi TRƯỚC thân hàm của constructor lớp cha",
        "Named constructor cho phép một class có thể định nghĩa nhiều constructor khác nhau với cú pháp ClassName.identifier()"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explain": "Tất cả 4 phát biểu trên đều là đặc trưng cốt lõi của Dart OOP. Factory constructor không tạo instance mới nếu có thể dùng lại instance có sẵn; Const constructor yêu cầu mọi field phải là `final`; Initializer list chạy trước superclass constructor body; và Named constructor giải quyết hạn chế không có method overloading của Dart.",
      "trap": false,
      "difficulty": "hard",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c7_m2",
      "cat": "c7",
      "question": "Những khẳng định nào sau đây ĐÚNG về `mixin` trong ngôn ngữ Dart?",
      "options": [
        "Mixin cho phép tái sử dụng mã nguồn dạng đa kế thừa mà không gặp phải bài toán xung đột Diamond Problem",
        "Một class có thể sử dụng nhiều mixin cùng lúc bằng từ khóa with (ví dụ: class Dog extends Animal with Walkable, Swimmer)",
        "Từ khóa on (ví dụ: mixin Flyable on Bird) giới hạn chỉ các class kế thừa hoặc implement Bird mới được phép dùng mixin này",
        "Mixin có thể định nghĩa generative constructor có tham số để khởi tạo đối tượng trực tiếp"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Mixin là giải pháp tái sử dụng logic đa kế thừa an toàn trong Dart thông qua cơ chế tuyến tính hóa (Linearization). Class áp dụng mixin bằng `with`, giới hạn phạm vi áp dụng bằng `on`. Tuy nhiên, Mixin TUYỆT ĐỐI KHÔNG ĐƯỢC có generative constructor (không thể `new` hay khởi tạo trực tiếp instance của mixin).",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c7_t1",
      "cat": "c7",
      "question": "Trong ngôn ngữ Dart, phạm vi đóng gói (Encapsulation / Private) được quy định bằng cách nào?",
      "options": [
        "Dùng từ khóa `private`, `protected`, `public` trước tên biến/hàm giống Java",
        "Dart KHÔNG có từ khóa `private`/`public`; thay vào đó đặt dấu gạch dưới `_` ở đầu tên định danh để biến thành Library-private (riêng tư trong phạm vi 1 file thư viện)",
        "Mọi biến trong class mặc định đều là private",
        "Dùng từ khóa `secret` trước tên thuộc tính"
      ],
      "answer": 1,
      "explain": "Khác với Java/C# private theo Class, quy ước gạch dưới `_name` trong Dart mang tính **Library-private** (mọi code nằm trong cùng một file `.dart` đều có thể truy cập được biến `_` của nhau).",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c7_t2",
      "cat": "c7",
      "question": "Khái niệm `Getter` (`get`) và `Setter` (`set`) trong Dart có điểm gì đặc biệt so với hàm thông thường?",
      "options": [
        "Được định nghĩa với logic tính toán như hàm nhưng khi gọi lại truy cập tự nhiên như thuộc tính (không có cặp dấu ngoặc tròn `()`)",
        "Bắt buộc phải trả về kiểu `void`",
        "Chỉ có thể dùng trong `abstract class`",
        "Mỗi class chỉ được phép có tối đa 1 getter"
      ],
      "answer": 0,
      "explain": "Ví dụ `double get area => width * height;` được gọi là `rect.area` (không có `()`). Tương tự, `set age(int val)` được gán bằng `person.age = 20;`.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c7_t3",
      "cat": "c7",
      "question": "Tại sao ngôn ngữ Dart lại thiết kế **Named Constructor** (ví dụ `Point.origin()`, `User.fromJson(...)`)?",
      "options": [
        "Vì Dart không hỗ trợ nạp chồng phương thức/hàm tạo (Method/Constructor Overloading) cùng tên với danh sách tham số khác nhau",
        "Vì constructor mặc định không thể nhận tham số",
        "Để tăng tốc độ biên dịch gấp 10 lần",
        "Vì Dart không cho phép tạo nhiều hơn 1 object cho mỗi class"
      ],
      "answer": 0,
      "explain": "Dart không hỗ trợ Constructor Overloading như Java/C++. Thay vào đó, Named Constructor (`ClassName.name(...)`) cho phép một class có nhiều hàm khởi tạo với tên gọi rõ ràng, tường minh mục đích.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c7_t4",
      "cat": "c7",
      "question": "Thứ tự thực thi chuẩn xác khi khởi tạo một đối tượng lớp con có sử dụng Initializer List và gọi `super(...)` trong Dart là gì?",
      "options": [
        "Thân hàm constructor con -> Constructor lớp cha -> Initializer List lớp con",
        "Initializer List lớp con -> Constructor lớp cha (super) -> Thân hàm constructor lớp con",
        "Constructor lớp cha -> Thân hàm constructor con -> Initializer List lớp con",
        "Chạy ngẫu nhiên không theo thứ tự"
      ],
      "answer": 1,
      "explain": "Trong Dart, danh sách khởi tạo (Initializer List nằm sau dấu `:`) của lớp con chạy ĐẦU TIÊN (để gán các biến `final` hoặc kiểm tra `assert` trước khi gọi `super`), sau đó tới constructor lớp cha, và cuối cùng là phần thân `{ ... }` của constructor lớp con.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c7_t5",
      "cat": "c7",
      "question": "So sánh đúng nhất sự khác biệt giữa hai từ khóa `extends` và `implements` trong Dart OOP?",
      "options": [
        "`extends` là kế thừa đơn từ một lớp cha (tái sử dụng code có sẵn); `implements` coi lớp/interface đích là Implicit Interface và BẮT BUỘC lớp con phải `@override` lại 100% các thuộc tính và phương thức",
        "Một class có thể `extends` nhiều lớp cha cùng lúc",
        "`implements` tự động thừa hưởng toàn bộ phần thân hàm đã viết sẵn của lớp đích",
        "Dart có từ khóa `interface class` bắt buộc phải dùng thì mới implement được"
      ],
      "answer": 0,
      "explain": "Mỗi class trong Dart đều ngầm định tạo ra một Implicit Interface. `extends` chỉ được chọn 1 lớp cha và kế thừa lại code cài đặt; `implements` cho phép cài đặt nhiều interface cùng lúc nhưng bắt buộc phải viết lại toàn bộ thành phần.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c7_t6",
      "cat": "c7",
      "question": "Đặc điểm của một lớp trừu tượng (`abstract class`) trong ngôn ngữ Dart là gì?",
      "options": [
        "Không thể khởi tạo trực tiếp đối tượng bằng constructor thông thường của chính nó, và có thể chứa cả phương thức trừu tượng (không có thân) lẫn phương thức đã cài đặt sẵn",
        "Bắt buộc tất cả phương thức bên trong đều không được có thân hàm",
        "Không thể có thuộc tính (fields) hay constructor",
        "Không thể được kế thừa bởi class khác"
      ],
      "answer": 0,
      "explain": "`abstract class` dùng để làm lớp cơ sở chung hoặc định nghĩa khuôn mẫu: không thể tạo instance trực tiếp (trừ khi có factory constructor trả về lớp con), nhưng vẫn có thể chứa thuộc tính, constructor cho lớp con gọi `super`, và các hàm cài đặt sẵn.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c7_t7",
      "cat": "c7",
      "question": "Từ khóa `factory` khi đứng trước một constructor (`factory MyClass()`) cho phép làm điều gì mà constructor thông thường không làm được?",
      "options": [
        "Không nhất thiết phải tạo ra một instance mới mỗi lần gọi: có thể trả về một instance tái sử dụng từ Cache (Singleton) hoặc trả về instance của một lớp con (Subclass)",
        "Cho phép truy cập trực tiếp biến toàn cục mà không cần import",
        "Biến tất cả thuộc tính trong class thành `const`",
        "Bắt buộc gọi tự động hàm `dispose()`"
      ],
      "answer": 0,
      "explain": "Generative constructor luôn tạo đối tượng mới của chính lớp đó. Còn `factory` constructor hoạt động như một hàm trả về đối tượng, thường dùng cho **Singleton pattern**, **Object caching**, hoặc **Factory Method** (`fromJson` trả về subclass).",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c7_t8",
      "cat": "c7",
      "question": "Công dụng của **Extension Methods** (`extension MyExt on String { ... }`) trong Dart là gì?",
      "options": [
        "Bổ sung các phương thức hoặc getter mới cho một thư viện/kiểu dữ liệu có sẵn (kể cả `String`, `int`, `BuildContext`) mà không cần sửa mã nguồn gốc hay tạo class kế thừa",
        "Dùng để kế thừa đa cấp giống `extends`",
        "Dùng để kết nối phần cứng Android/iOS",
        "Tạo ra một Isolate mới"
      ],
      "answer": 0,
      "explain": "Extension methods giúp mở rộng API cho các kiểu có sẵn (ví dụ `context.theme`, `'123'.toInt()`) một cách sạch sẽ ngay cả với các class hệ thống hay thư viện bên thứ ba.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c7_t9",
      "cat": "c7",
      "question": "Tính năng **Enhanced Enums** (Enum nâng cao từ Dart 2.17+) khác gì so với Enum cổ điển?",
      "options": [
        "Cho phép Enum khai báo thêm thuộc tính `final`, `const` constructor, phương thức và implement interface giống như một class",
        "Cho phép thay đổi động danh sách các phần tử của Enum lúc đang chạy app",
        "Chỉ dùng được với kiểu số nguyên",
        "Loại bỏ hoàn toàn thuộc tính `.index` và `.name`"
      ],
      "answer": 0,
      "explain": "Enhanced Enums giúp mỗi giá trị enum mang theo dữ liệu và hành vi riêng (ví dụ `enum Status { ok(200), notFound(404); final int code; const Status(this.code); }`).",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c7_t10",
      "cat": "c7",
      "question": "Những thành phần nào sau đây tạo nên mẫu thiết kế **Singleton Pattern** chuẩn trong Dart (đảm bảo toàn ứng dụng chỉ có duy nhất 1 thực thể)?",
      "options": [
        "Một Named Constructor riêng tư (ví dụ `AppConfig._internal();`) để ngăn bên ngoài tự ý khởi tạo",
        "Một biến `static final` lưu giữ thực thể duy nhất đó trong bộ nhớ",
        "Một `factory` constructor (hoặc getter `static`) trả về chính biến thực thể duy nhất đã lưu",
        "Sử dụng từ khóa `abstract` cho class Singleton"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Singleton chuẩn trong Dart gồm: (1) private named constructor `._internal()` khóa tạo mới từ bên ngoài, (2) `static final _instance = Class._internal()`, (3) `factory Class() => _instance;`.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c7_s1",
      "cat": "c7",
      "question": "Trong lớp (Class) của Dart, từ khóa `static` dùng để khai báo thành viên có đặc điểm gì?",
      "options": [
        "Thuộc về riêng từng đối tượng (instance) được khởi tạo",
        "Thuộc về chính Class đó và dùng chung cho mọi đối tượng; có thể gọi trực tiếp qua tên Class mà không cần tạo đối tượng mới",
        "Không thể gọi từ bên ngoài file hiện tại",
        "Chỉ tồn tại bên trong `abstract class`"
      ],
      "answer": 1,
      "explain": "Biến hoặc phương thức `static` gắn với bản thân lớp (Class-level), dùng chung một bản thể duy nhất và truy xuất trực tiếp qua `TenClass.thanhVien`.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c7_s2",
      "cat": "c7",
      "question": "Theo bài giảng OOP Dart, đặc điểm phân biệt **Utility Class** (Lớp tiện ích) với các lớp thông thường khác là gì?",
      "options": [
        "Chỉ chứa các hàm và hằng số `static` dùng chung, đồng thời thường đặt constructor ở chế độ riêng tư (`._()`) để ngăn việc khởi tạo đối tượng",
        "Luôn bắt buộc phải kế thừa từ ít nhất 2 lớp cha",
        "Chỉ dùng được để tạo giao diện người dùng (Widget)",
        "Không thể chứa các phương thức có tham số"
      ],
      "answer": 0,
      "explain": "Utility Class (như lớp chứa các hàm toán học, định dạng tiền tệ/ngày tháng dùng chung) tập hợp các thành viên `static` và dùng private constructor `ClassName._();` để tránh tạo instance thừa.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c7_s3",
      "cat": "c7",
      "question": "Bốn nguyên lý nền tảng của Lập trình Hướng đối tượng (OOP) trong Dart bao gồm những nguyên lý nào?",
      "options": [
        "Đóng gói (Encapsulation)",
        "Kế thừa (Inheritance)",
        "Đa hình (Polymorphism)",
        "Trừu tượng (Abstraction)"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explain": "Bốn trụ cột của OOP là: Đóng gói (Encapsulation), Kế thừa (Inheritance), Đa hình (Polymorphism) và Trừu tượng (Abstraction).",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "cat": "c7",
      "question": "Cho đoạn code sau:\n\n```dart\nclass Point {\n  final int x, y;\n  const Point(this.x, this.y);\n}\n\nvoid main() {\n  var p1 = const Point(1, 2);\n  var p2 = const Point(1, 2);\n  print(identical(p1, p2));\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "true",
        "false",
        "null",
        "Lỗi biên dịch"
      ],
      "answer": 0,
      "explain": "Các đối tượng được khởi tạo từ `const constructor` với cùng các đối số compile-time sẽ được Dart chuẩn hóa (canonicalized) và dùng chung một thể hiện duy nhất trong bộ nhớ &rarr; `identical(p1, p2)` trả về `true`.",
      "id": "c7_1",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c7",
      "question": "Cho đoạn code sau:\n\n```dart\nclass Rectangle {\n  double width, height;\n  Rectangle(this.width, this.height);\n  double get area => width * height;\n}\n\nvoid main() {\n  var rect = Rectangle(4, 5);\n  print(rect.area);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "20.0",
        "20",
        "Lỗi vì gọi area không có dấu ngoặc tròn ()",
        "null"
      ],
      "answer": 0,
      "explain": "Trong Dart, getter được định nghĩa bằng từ khóa `get` và được truy cập như một thuộc tính bình thường (KHÔNG dùng dấu ngoặc đơn `()`) &rarr; `rect.area` trả về $4 \\times 5 = 20.0$.",
      "id": "c7_2",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c7",
      "question": "Cho đoạn code sau:\n\n```dart\nclass Animal {\n  String name;\n  Animal(this.name);\n}\n\nclass Dog extends Animal {\n  Dog(super.name);\n}\n\nvoid main() {\n  var dog = Dog('Ki');\n  print(dog.name);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "Ki",
        "null",
        "Lỗi vì Dog chưa gọi super(name)",
        "Animal"
      ],
      "answer": 0,
      "explain": "Cú pháp Super Parameters (`Dog(super.name);`) trong Dart 2.17+ tự động chuyển giá trị đối số lên constructor của lớp cha `Animal(this.name)` &rarr; `dog.name` có giá trị 'Ki'.",
      "id": "c7_3",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c7",
      "question": "Cho đoạn code sau:\n\n```dart\nclass Car {\n  String brand;\n  int seats;\n  Car(this.brand, this.seats);\n  Car.standard(String brand) : this(brand, 4);\n}\n\nvoid main() {\n  var c = Car.standard('Toyota');\n  print('${c.brand}: ${c.seats} chỗ');\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "Toyota: 4 chỗ",
        "Toyota: null chỗ",
        "Toyota: 0 chỗ",
        "Lỗi biên dịch"
      ],
      "answer": 0,
      "explain": "Đây là Redirecting Constructor (`: this(brand, 4);`). Khi gọi `Car.standard('Toyota')`, nó chuyển tiếp lời gọi đến constructor chính với `seats = 4` &rarr; in ra 'Toyota: 4 chỗ'.",
      "id": "c7_4",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c7",
      "question": "Cho đoạn code sau:\n\n```dart\nmixin A { void show() => print('A'); }\nmixin B { void show() => print('B'); }\nclass C with A, B {}\n\nvoid main() {\n  var c = C();\n  c.show();\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "B",
        "A",
        "A rồi B",
        "Lỗi xung đột phương thức show()"
      ],
      "answer": 0,
      "explain": "Quy tắc Mixin Linearization: Khi một lớp áp dụng nhiều mixin (`with A, B`), mixin đứng sau cùng (`B`) sẽ ghi đè lên các phương thức trùng tên của mixin đứng trước &rarr; in ra 'B'.",
      "id": "c7_5",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c7",
      "question": "Cho đoạn code sau:\n\n```dart\nclass Logger {\n  static final Logger _instance = Logger._internal();\n  factory Logger() => _instance;\n  Logger._internal();\n}\n\nvoid main() {\n  var l1 = Logger();\n  var l2 = Logger();\n  print(identical(l1, l2));\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "true",
        "false",
        "Lỗi biên dịch",
        "null"
      ],
      "answer": 0,
      "explain": "Mô hình Singleton kinh điển bằng `factory constructor`. Mỗi lần gọi `Logger()`, hàm khởi tạo factory luôn trả về cùng thể hiện tĩnh `_instance` &rarr; `identical(l1, l2)` là `true`.",
      "id": "c7_6",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c7",
      "question": "Cho đoạn code sau:\n\n```dart\nclass Vector {\n  final int x, y;\n  Vector(this.x, this.y);\n  Vector operator +(Vector other) => Vector(x + other.x, y + other.y);\n}\n\nvoid main() {\n  var v1 = Vector(1, 2);\n  var v2 = Vector(3, 4);\n  var v3 = v1 + v2;\n  print('${v3.x}, ${v3.y}');\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "4, 6",
        "1, 2",
        "3, 4",
        "Lỗi cú pháp nạp chồng toán tử"
      ],
      "answer": 0,
      "explain": "Dart hỗ trợ nạp chồng toán tử (operator overloading) qua cú pháp `operator +`. $v3 = (1 + 3, 2 + 4) = (4, 6)$ &rarr; in ra '4, 6'.",
      "id": "c7_7",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c7",
      "question": "Cho đoạn code sau:\n\n```dart\nenum Priority {\n  low(1), medium(2), high(3);\n  final int level;\n  const Priority(this.level);\n}\n\nvoid main() {\n  print(Priority.high.level);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "3",
        "high",
        "2",
        "Lỗi biên dịch"
      ],
      "answer": 0,
      "explain": "Tính năng Enhanced Enums (Dart 2.17+) cho phép enum có trường dữ liệu, hàm khởi tạo const và phương thức. `Priority.high.level` trả về giá trị 3.",
      "id": "c7_8",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c7",
      "question": "Cho đoạn code sau:\n\n```dart\nclass Person {\n  String name = '';\n  int age = 0;\n}\n\nvoid main() {\n  var p = Person()\n    ..name = 'Nam'\n    ..age = 20;\n  print('${p.name} - ${p.age}');\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "Nam - 20",
        "null - 0",
        "Lỗi biên dịch vì thiếu dấu chấm phẩy",
        " - 0"
      ],
      "answer": 0,
      "explain": "Toán tử xếp tầng (cascade operator) `..` cho phép thực hiện chuỗi các phép gán hoặc gọi phương thức trên cùng một đối tượng và luôn trả về chính đối tượng đó &rarr; in ra 'Nam - 20'.",
      "id": "c7_9",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c7",
      "question": "Cho đoạn code sau:\n\n```dart\nclass Student {\n  int score;\n  Student(int s) : score = s * 2 {\n    print('Constructor body: $score');\n  }\n}\n\nvoid main() {\n  var st = Student(5);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "Constructor body: 10",
        "Constructor body: 5",
        "Constructor body: 0",
        "Lỗi biên dịch"
      ],
      "answer": 0,
      "explain": "Danh sách khởi tạo (Initializer list `: score = s * 2`) luôn luôn được thực thi trước khi thân hàm constructor `{ ... }` chạy &rarr; `score` đã được tính bằng 10, in ra 'Constructor body: 10'.",
      "id": "c7_10",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c7",
      "question": "Cho đoạn code sau:\n\n```dart\nabstract class Printer {\n  void printData();\n}\n\nclass LaserPrinter implements Printer {\n  void printData() => print('In laser');\n}\n\nvoid main() {\n  Printer p = LaserPrinter();\n  p.printData();\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "In laser",
        "Lỗi vì Printer là abstract class không thể khai báo biến kiểu Printer",
        "null",
        "Lỗi biên dịch"
      ],
      "answer": 0,
      "explain": "Đa hình (Polymorphism): Biến kiểu cha/giao diện trừu tượng `Printer` hoàn toàn có thể trỏ tới thể hiện của lớp con `LaserPrinter` &rarr; gọi đúng phương thức của lớp con, in ra 'In laser'.",
      "id": "c7_11",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c7",
      "question": "Cho đoạn code sau:\n\n```dart\nclass MathConstants {\n  MathConstants._();\n  static const double pi = 3.14159;\n}\n\nvoid main() {\n  print(MathConstants.pi);\n}\n```\nĐặc điểm của lớp `MathConstants` trên là gì?",
      "options": [
        "In ra 3.14159 và không thể tạo instance từ bên ngoài thư viện (Utility class)",
        "Lỗi biên dịch do constructor không có thân hàm",
        "Lỗi runtime khi truy cập pi",
        "In ra 3.14159 và cho phép khởi tạo đối tượng tự do"
      ],
      "answer": 0,
      "explain": "Hàm khởi tạo riêng tư `MathConstants._()` ngăn chặn việc khởi tạo thể hiện (instance) của lớp từ bên ngoài, biến lớp thành một Utility class chứa các hằng số hoặc hàm static.",
      "id": "c7_12",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c7",
      "question": "Cho đoạn code sau:\n\n```dart\nclass A {\n  int x = 10;\n}\nclass B implements A {\n  @override\n  int x = 20;\n}\nvoid main() {\n  A obj = B();\n  print(obj.x);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "20",
        "10",
        "Lỗi vì implements không thể kế thừa thuộc tính",
        "null"
      ],
      "answer": 0,
      "explain": "Trong Dart, mọi lớp đều đóng vai trò là một Interface ngầm định (Implicit Interface). Khi `implements A`, lớp `B` phải cài đặt lại tất cả các trường/phương thức của `A` &rarr; `obj.x` in ra 20.",
      "id": "c7_13",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c7",
      "question": "Cho đoạn code sau:\n\n```dart\nclass Parent {\n  Parent() { print('Parent'); }\n}\nclass Child extends Parent {\n  Child() { print('Child'); }\n}\nvoid main() {\n  var c = Child();\n}\n```\nThứ tự các dòng in ra màn hình là:",
      "options": [
        "Parent rồi Child",
        "Child rồi Parent",
        "Chỉ in Child",
        "Chỉ in Parent"
      ],
      "answer": 0,
      "explain": "Constructor của lớp cha mặc định luôn được gọi trước khi thân hàm constructor của lớp con được thực thi &rarr; 'Parent' in trước, 'Child' in sau.",
      "id": "c7_14",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c7",
      "question": "Cho đoạn code sau:\n\n```dart\nclass Box {\n  int width;\n  Box(this.width);\n}\nvoid main() {\n  var b = Box(10);\n  print(b.runtimeType);\n}\n```\nKết quả in ra màn hình là gì?",
      "options": [
        "Box",
        "Object",
        "Type",
        "Instance of 'Box'"
      ],
      "answer": 0,
      "explain": "Thuộc tính `runtimeType` trả về một đối tượng `Type` đại diện cho kiểu thời gian chạy của đối tượng. Khi in ra màn hình, nó hiển thị tên lớp `Box`.",
      "id": "c7_15",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c7",
      "question": "Cho đoạn code sau:\n\n```dart\nclass Point {\n  final double x, y;\n  Point(this.x, this.y);\n  // Cần định nghĩa Named Constructor 'origin' khởi tạo tọa độ (0, 0) bằng cách chuyển hướng (redirecting) về constructor chính:\n  ___\n}\n```\nCần điền khai báo constructor nào vào chỗ trống `___`?",
      "options": [
        "Point.origin() : this(0, 0);",
        "Point.origin() { this(0, 0); }",
        "Point.origin() : super(0, 0);",
        "Point.origin() = this(0, 0);"
      ],
      "answer": 0,
      "explain": "Cú pháp chuyển hướng hàm khởi tạo trong cùng một lớp (Redirecting Constructor) sử dụng `: this(...)` ngay sau khai báo tên hàm khởi tạo và không có thân hàm.",
      "id": "c7_16",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c7",
      "question": "Cho đoạn code sau:\n\n```dart\nclass Employee {\n  String name;\n  double salary;\n  Employee(this.name, this.salary);\n}\nclass Manager extends Employee {\n  String department;\n  // Sử dụng cú pháp Super Parameters của Dart 2.17+ để chuyển tiếp tham số lên constructor của lớp cha:\n  ___\n}\n```\nCần điền constructor của Manager vào chỗ trống `___`?",
      "options": [
        "Manager(super.name, super.salary, this.department);",
        "Manager(String name, double salary, this.department) : super(name, salary);",
        "Manager(this.name, this.salary, this.department) : super();",
        "Manager(parent.name, parent.salary, this.department);"
      ],
      "answer": 0,
      "explain": "Tính năng Super Parameters (`super.paramName`) tự động chuyển đối số lên hàm khởi tạo của lớp cha mà không cần viết mệnh đề `: super(name, salary)` lặp lại.",
      "id": "c7_17",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c7",
      "question": "Cho đoạn code sau:\n\n```dart\nclass User {\n  final String username;\n  final int age;\n  // Khởi tạo thuộc tính và kiểm tra điều kiện age >= 18 ngay trong Initializer List bằng assert:\n  ___\n}\n```\nCần điền constructor nào vào chỗ trống `___`?",
      "options": [
        "User(this.username, this.age) : assert(age >= 18, 'Tuổi phải >= 18');",
        "User(this.username, this.age) { assert(age >= 18, 'Tuổi phải >= 18'); }",
        "User(this.username, this.age) : check(age >= 18);",
        "User(this.username, this.age) where age >= 18;"
      ],
      "answer": 0,
      "explain": "Lệnh `assert()` có thể được đặt trực tiếp trong Initializer List của constructor: `User(...) : assert(condition);`. Nó sẽ được kiểm tra trước khi thân hàm constructor chạy.",
      "id": "c7_18",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c7",
      "question": "Cho đoạn code sau:\n\n```dart\nclass Circle {\n  double radius;\n  Circle(this.radius);\n  // Định nghĩa thuộc tính getter 'area' tính diện tích hình tròn:\n  ___\n}\n```\nCần điền cú pháp getter nào vào chỗ trống `___`?",
      "options": [
        "double get area => 3.14159 * radius * radius;",
        "double get area() => 3.14159 * radius * radius;",
        "double area() => 3.14159 * radius * radius;",
        "getter double area => 3.14159 * radius * radius;"
      ],
      "answer": 0,
      "explain": "Getter trong Dart được định nghĩa bằng từ khóa `get` và KHÔNG có cặp dấu ngoặc đơn `()` sau tên thuộc tính: `Type get propName => ...;`.",
      "id": "c7_19",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "cat": "c7",
      "question": "Cho đoạn code sau:\n\n```dart\nclass Temperature {\n  double _celsius = 0;\n  // Định nghĩa hàm setter 'celsius' kiểm tra giá trị không được thấp hơn -273.15 độ C:\n  ___\n}\n```\nCần điền cú pháp setter nào vào chỗ trống `___`?",
      "options": [
        "set celsius(double value) { if (value >= -273.15) _celsius = value; }",
        "void set celsius(double value) { if (value >= -273.15) _celsius = value; }",
        "setter celsius(double value) { if (value >= -273.15) _celsius = value; }",
        "set celsius => (double value) { _celsius = value; };"
      ],
      "answer": 0,
      "explain": "Setter trong Dart bắt đầu bằng từ khóa `set`, theo sau bởi tên thuộc tính và một tham số duy nhất, không khai báo kiểu trả về (vì setter luôn ngầm định là void).",
      "id": "c7_20",
      "theory": false,
      "trap": false,
      "syntax": true,
      "difficulty": "easy"
    },
    {
      "id": "c8_31",
      "cat": "c8",
      "question": "Mô hình thực thi mã nguồn và xử lý bất đồng bộ của Dart về bản chất dựa trên kiến trúc nào sau đây?",
      "options": [
        "Kiến trúc đa luồng đồng thời chia sẻ bộ nhớ chung (Multi-threaded Shared Memory)",
        "Kiến trúc đơn luồng (Single-threaded) kết hợp với vòng lặp sự kiện (Event Loop)",
        "Kiến trúc xử lý song song dựa trên tiến trình con đa luồng của hệ điều hành (Fork/Join)",
        "Kiến trúc tuần tự đồng bộ hoàn toàn, không hỗ trợ bất đồng bộ"
      ],
      "answer": 1,
      "explain": "Theo Slide Chương 4: Dart là ngôn ngữ đơn luồng (Single-threaded). Mã lệnh chính chạy trên một Call Stack duy nhất, và việc xử lý bất đồng bộ được điều phối thông qua vòng lặp sự kiện (Event Loop) với các hàng đợi tác vụ.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c8_32",
      "cat": "c8",
      "question": "Trong kiến trúc Event Loop của Dart, thứ tự ưu tiên thực thi giữa các tác vụ diễn ra như thế nào?",
      "options": [
        "Event Queue &rarr; Microtask Queue &rarr; Synchronous code",
        "Mã đồng bộ trên Call Stack &rarr; Microtask Queue &rarr; Event Queue",
        "Microtask Queue &rarr; Event Queue &rarr; Mã đồng bộ trên Call Stack",
        "Event Loop chọn ngẫu nhiên tác vụ từ Microtask Queue hoặc Event Queue"
      ],
      "answer": 1,
      "explain": "Theo cơ chế Event Loop của Dart: (1) Mã đồng bộ chạy hết trên Call Stack trước. (2) Khi Call Stack rỗng, Event Loop sẽ ưu tiên xử lý toàn bộ các tác vụ trong Microtask Queue cho tới khi sạch sẽ. (3) Cuối cùng mới lấy từng tác vụ trong Event Queue ra xử lý.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c8_33",
      "cat": "c8",
      "question": "Hàm hoặc tác vụ nào sau đây được đưa vào Microtask Queue thay vì Event Queue?",
      "options": [
        "Future.delayed(Duration(seconds: 1), ...)",
        "scheduleMicrotask(() => print('Khẩn cấp'))",
        "Timer.periodic(Duration(seconds: 2), ...)",
        "Các sự kiện nhấp chuột (onClick) hoặc I/O đọc ghi file"
      ],
      "answer": 1,
      "explain": "Hàm `scheduleMicrotask()` (thuộc thư viện `dart:async`) được thiết kế chuyên biệt để đẩy một tác vụ nội bộ khẩn cấp vào Microtask Queue để được thực thi ngay trước mọi sự kiện trong Event Queue.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c8_34",
      "cat": "c8",
      "question": "Tác vụ nào sau đây được Event Loop xếp vào hàng đợi sự kiện (Event Queue)?",
      "options": [
        "Mã lệnh gán biến đồng bộ int a = 10",
        "Các tác vụ I/O, sự kiện vẽ lại màn hình, Timer, và callback của Future (Future.delayed)",
        "scheduleMicrotask()",
        "Các phép toán số học nằm trong thân hàm main()"
      ],
      "answer": 1,
      "explain": "Event Queue chứa các tác vụ bên ngoài như: I/O (đọc ghi tệp, mạng), cử chỉ chạm/click chuột, các Timer và các callback kết quả của Future.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c8_35",
      "cat": "c8",
      "question": "Khi cần xử lý các tác vụ tính toán toán học cực nặng ngốn CPU (CPU-intensive task) mà không muốn làm đơ/lag giao diện (UI Thread), giải pháp chuẩn mực trong Dart là gì?",
      "options": [
        "Dùng vòng lặp for vô tận trong hàm main()",
        "Khởi tạo một Isolate mới để chạy tác vụ tính toán độc lập ở luồng riêng biệt",
        "Dùng từ khóa await trước phép tính số học",
        "Gọi hàm scheduleMicrotask() liên tục"
      ],
      "answer": 1,
      "explain": "Vì Dart là single-threaded, `await` chỉ giải phóng luồng khi chờ I/O hoặc Timer. Nếu chạy vòng lặp tính toán nặng CPU trên luồng chính, UI sẽ bị giật/lag. Để tận dụng đa nhân CPU, ta phải khởi tạo một `Isolate` mới (hoặc dùng `compute()` trong Flutter).",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c8_36",
      "cat": "c8",
      "question": "Đặc điểm khác biệt BẢN CHẤT và quan trọng nhất giữa Isolate trong Dart so với Thread (luồng) truyền thống trong Java hay C++ là gì?",
      "options": [
        "Isolate không thể chạy trên chip đa nhân (multi-core)",
        "Các Isolate KHÔNG chia sẻ vùng nhớ chung (No shared memory); mỗi Isolate sở hữu vùng nhớ heap và Event Loop hoàn toàn tách biệt",
        "Isolate chỉ chạy được trên hệ điều hành Linux",
        "Isolate không thể gửi hay nhận dữ liệu"
      ],
      "answer": 1,
      "explain": "Khác với Thread truyền thống (các thread dùng chung bộ nhớ và dễ gây tranh chấp Race Condition, Deadlock), các Isolate trong Dart hoàn toàn cô lập bộ nhớ ('shared-nothing architecture'). Mỗi Isolate có vùng nhớ riêng, không thể truy cập trực tiếp biến của nhau.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c8_37",
      "cat": "c8",
      "question": "Hai Isolate trong Dart giao tiếp và trao đổi dữ liệu với nhau thông qua cơ chế nào?",
      "options": [
        "Truy cập trực tiếp vào cùng một biến toàn cục (Global variable)",
        "Truyền thông điệp (Message passing) thông qua cặp đối tượng SendPort và ReceivePort",
        "Ghi và đọc dữ liệu tạm qua file text trên ổ cứng",
        "Sử dụng khóa đồng bộ Mutex lock trên biến dùng chung"
      ],
      "answer": 1,
      "explain": "Vì không chia sẻ bộ nhớ, các Isolate chỉ có thể giao tiếp với nhau qua cơ chế truyền thông điệp (Message passing): Isolate gửi dùng `SendPort.send(message)`, và Isolate nhận lắng nghe thông qua `ReceivePort`.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c8_38",
      "cat": "c8",
      "question": "Để hoàn thành một đối tượng Future một cách thủ công từ một callback hoặc sự kiện bên ngoài, Dart cung cấp lớp tiện ích nào?",
      "options": [
        "Completer<T>",
        "FutureProvider<T>",
        "IsolateRunner<T>",
        "StreamSubscription<T>"
      ],
      "answer": 0,
      "explain": "Lớp `Completer<T>` cho phép tạo ra một `Future` và sau đó chủ động hoàn thành nó bằng phương thức `completer.complete(value)` hoặc báo lỗi bằng `completer.completeError(e)`.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c8_m1",
      "cat": "c8",
      "question": "Những phát biểu nào sau đây ĐÚNG về mô hình Event Loop đơn luồng của Dart?",
      "options": [
        "Event Loop quản lý hai hàng đợi: Microtask Queue (ưu tiên cao hơn) và Event Queue (ưu tiên thông thường)",
        "Tất cả các tác vụ trong Microtask Queue phải được thực thi sạch sẽ thì Event Loop mới lấy tác vụ từ Event Queue",
        "Hàm Future.wait([f1, f2, f3]) giúp thực thi đồng thời nhiều Future và chỉ hoàn thành khi toàn bộ Future kết thúc",
        "Các tác vụ tính toán CPU nặng (như giải mã ảnh 4K) chạy trên main thread sẽ tự động được Dart chia luồng chạy ngầm"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Event Loop của Dart gồm Microtask Queue (ưu tiên cao) và Event Queue. Microtask Queue luôn được ưu tiên xử lý cạn kiệt trước. `Future.wait` chạy song song các Future. Phát biểu D hoàn toàn sai: Dart chạy đơn luồng, các tác vụ nặng chạy trên Main Thread sẽ chặn đứng Event Loop làm ứng dụng bị treo (Jank/Freeze), bắt buộc lập trình viên phải chủ động đẩy sang Isolate.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c8_m2",
      "cat": "c8",
      "question": "Những đặc điểm nào sau đây ĐÚNG về cơ chế hoạt động của `Isolate` trong Dart?",
      "options": [
        "Mỗi Isolate sở hữu một vùng nhớ độc lập (Shared-nothing memory), không chia sẻ vùng nhớ heap với Isolate khác",
        "Các Isolate giao tiếp với nhau duy nhất thông qua cơ chế gửi nhận thông điệp (Message Passing qua ReceivePort / SendPort)",
        "Hàm compute() của Flutter tự động tạo một Isolate mới, thực thi hàm xử lý nặng và tự hủy sau khi hoàn thành để giải phóng tài nguyên",
        "Một Isolate phụ có thể truy cập trực tiếp vào BuildContext của Widget trên luồng giao diện UI"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Isolate hoạt động theo mô hình Shared-nothing: bộ nhớ riêng biệt, giao tiếp qua Port. Hàm `compute()` là wrapper tiện lợi cho Isolate dùng một lần. Isolate phụ hoàn toàn không thể truy cập vào cây Widget, `BuildContext` hay Main UI Thread.",
      "trap": false,
      "difficulty": "hard",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c8_m3",
      "cat": "c8",
      "question": "Những phát biểu nào sau đây ĐÚNG về `Stream` trong Dart?",
      "options": [
        "Single-subscription Stream chỉ cho phép tối đa một hàm lắng nghe (listen) trong suốt vòng đời của nó",
        "Broadcast Stream cho phép nhiều người nghe cùng lúc và có thể tạo thông qua phương thức .asBroadcastStream()",
        "Hàm sinh Stream bất đồng bộ sử dụng cú pháp async* kết hợp với từ khóa yield để phát ra từng phần tử",
        "Việc quên hủy subscription (subscription.cancel()) hoặc quên đóng StreamController (controller.close()) sẽ gây rò rỉ bộ nhớ (Memory Leak)"
      ],
      "answer": [
        0,
        1,
        2,
        3
      ],
      "explain": "Tất cả 4 phát biểu trên đều chính xác về Stream trong Dart: có 2 loại (Single-subscription và Broadcast); generator dùng `async*` và `yield`; luôn cần dọn dẹp trong `dispose()` bằng `cancel()` và `close()` để tránh Memory Leak.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c8_t1",
      "cat": "c8",
      "question": "Một đối tượng `Future<T>` trong Dart có thể nằm ở những trạng thái nào trong vòng đời của nó?",
      "options": [
        "Uncompleted (Chưa hoàn thành - đang chờ tác vụ bất đồng bộ xử lý)",
        "Completed with a value (Hoàn thành và trả về giá trị kiểu `T`)",
        "Completed with an error (Hoàn thành nhưng phát sinh lỗi/ngoại lệ)",
        "Suspended forever (Tạm dừng vĩnh viễn không trạng thái)"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Theo đặc tả chính thức của Dart, một `Future` bắt đầu ở trạng thái **Uncompleted**, sau đó chuyển sang một trong hai trạng thái kết thúc: **Completed with a value** hoặc **Completed with an error**.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c8_t2",
      "cat": "c8",
      "question": "Trong Event Loop đơn luồng của Dart, thứ tự ưu tiên thực thi giữa Call Stack (Mã đồng bộ), Microtask Queue và Event Queue diễn ra như thế nào?",
      "options": [
        "Event Queue -> Microtask Queue -> Call Stack",
        "Call Stack (Mã đồng bộ) -> Dọn sạch Microtask Queue -> Lấy từng tác vụ từ Event Queue",
        "Microtask Queue và Event Queue chạy xen kẽ ngẫu nhiên",
        "Event Queue luôn được ưu tiên chạy trước mọi câu lệnh đồng bộ"
      ],
      "answer": 1,
      "explain": "Dart luôn chạy hết code đồng bộ trên Call Stack trước, sau đó chạy cạn toàn bộ Microtask Queue (những callback từ `scheduleMicrotask` hoặc chuỗi `.then` đồng bộ), rồi mới lấy từng sự kiện từ Event Queue (`Future`, `Timer`, I/O).",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c8_t3",
      "cat": "c8",
      "question": "Khi đánh dấu một hàm bằng từ khóa `async` và sử dụng `await` bên trong, cơ chế hoạt động đúng là gì?",
      "options": [
        "Hàm `async` luôn tự động trả về một `Future`, và `await` tạm dừng phần còn lại của hàm đó mà KHÔNG làm treo (non-blocking) luồng chính hay giao diện UI",
        "`await` sẽ chặn đứng toàn bộ CPU và đóng băng màn hình cho đến khi tải xong dữ liệu",
        "Có thể dùng từ khóa `await` ở bất kỳ hàm bình thường nào không cần `async`",
        "`async` tự động mở một luồng CPU (Thread) mới cho hàm đó"
      ],
      "answer": 0,
      "explain": "Từ khóa `await` giải phóng luồng Event Loop để UI tiếp tục vẽ ở 60/120 FPS trong lúc chờ tác vụ I/O/mạng; khi `Future` hoàn tất, phần code sau `await` được lên lịch chạy tiếp.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c8_t4",
      "cat": "c8",
      "question": "Sự khác biệt cơ bản nhất giữa `Future<T>` và `Stream<T>` trong lập trình bất đồng bộ Dart là gì?",
      "options": [
        "`Future` đại diện cho một giá trị (hoặc lỗi) duy nhất nhận được trong tương lai; còn `Stream` đại diện cho một luồng phát ra nhiều sự kiện/dữ liệu liên tiếp theo thời gian",
        "`Stream` chỉ chạy một lần duy nhất rồi tự hủy giống `Future`",
        "`Future` có thể hủy ngang giữa chừng bằng `.cancel()`, còn `Stream` thì không",
        "`Stream` chỉ dùng để đọc file ảnh"
      ],
      "answer": 0,
      "explain": "Ví dụ: Gọi 1 API lấy thông tin User -> dùng `Future`. Lắng nghe tin nhắn chat realtime, vị trí GPS liên tục, đồng hồ đếm ngược -> dùng `Stream`.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c8_t5",
      "cat": "c8",
      "question": "Phân biệt hai loại Stream trong Dart: **Single-subscription Stream** và **Broadcast Stream**?",
      "options": [
        "Single-subscription Stream chỉ cho phép duy nhất 1 người nghe (`listen`) trong suốt vòng đời; Broadcast Stream cho phép nhiều Widget/hàm lắng nghe cùng lúc",
        "Broadcast Stream giữ lại toàn bộ dữ liệu cũ cho người nghe đến sau dù chưa từng phát",
        "Single-subscription Stream cho phép gọi `.listen()` nhiều lần tùy thích",
        "Không có sự khác biệt nào ngoài tên gọi"
      ],
      "answer": 0,
      "explain": "Single-subscription (mặc định của `StreamController()`) chỉ cho 1 listener (phù hợp tải file, đọc HTTP stream). Muốn nhiều nơi cùng lắng nghe (sự kiện hệ thống, state realtime) phải dùng `StreamController.broadcast()` hoặc `.asBroadcastStream()`.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c8_t6",
      "cat": "c8",
      "question": "So sánh hai phương thức kết hợp nhiều bất đồng bộ: `Future.wait([...])` và `Future.any([...])`?",
      "options": [
        "`Future.wait` đợi TẤT CẢ các Future cùng hoàn thành rồi trả về danh sách kết quả; `Future.any` hoàn thành ngay lập tức khi có BẤT KỲ Future đầu tiên nào xong",
        "`Future.wait` chạy tuần tự từng Future một cái sau cái trước",
        "`Future.any` chỉ nhận tối đa 2 Future",
        "Cả hai đều chỉ trả về kết quả của Future đầu tiên"
      ],
      "answer": 0,
      "explain": "`Future.wait([f1, f2, f3])` kích hoạt chạy đồng thời và gom kết quả thành `List` theo đúng thứ tự; còn `Future.any` trả về kết quả của Future nào về đích sớm nhất.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c8_s1",
      "cat": "c8",
      "question": "Trong lập trình bất đồng bộ với `Stream` của Dart, lớp nào đóng vai trò điều khiển việc phát dữ liệu (`add`), phát lỗi (`addError`) và đóng luồng (`close`)?",
      "options": [
        "StreamBuilder",
        "StreamController",
        "FutureBuilder",
        "Completer"
      ],
      "answer": 1,
      "explain": "`StreamController` tạo và quản lý một `Stream`, cung cấp đầu vào `sink` / `add()` / `addError()` / `close()` và đầu ra `stream` để các nơi khác `listen()`.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c8_b1",
      "cat": "c8",
      "question": "Theo bài giảng Lập trình Bất đồng bộ, tại sao việc xử lý các tác vụ tốn thời gian (như gọi API mạng, đọc ghi tệp) theo kiểu đồng bộ (Synchronous) trên luồng chính lại gây hại cho ứng dụng?",
      "options": [
        "Vì mô hình đồng bộ bắt luồng chính phải đứng chờ (blocking) cho đến khi tác vụ xong mới làm tiếp, khiến giao diện bị treo/đơ cứng (freeze) và không phản hồi thao tác người dùng",
        "Vì tác vụ đồng bộ làm tiêu tốn gấp 10 lần dung lượng ổ cứng",
        "Vì ngôn ngữ Dart không hỗ trợ viết câu lệnh tuần tự",
        "Vì tác vụ đồng bộ tự động tắt kết nối Wi-Fi"
      ],
      "answer": 0,
      "explain": "Luồng chính (Main Thread / UI Thread) chịu trách nhiệm vẽ khung hình 60–120 lần/giây và nhận thao tác chạm. Nếu bị chặn bởi I/O đồng bộ, app sẽ đơ cứng cho tới khi tác vụ kết thúc.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c8_b2",
      "cat": "c8",
      "question": "Trong mô hình xử lý bất đồng bộ, những lợi ích cốt lõi nào đạt được khi áp dụng `Future` và `async/await` so với cách viết callback lồng nhau truyền thống (Callback Hell)?",
      "options": [
        "Giữ cho luồng giao diện mượt mà, không bị đóng băng trong lúc chờ dữ liệu mạng/I/O",
        "Mã nguồn bất đồng bộ đọc tuần tự từ trên xuống dưới dễ hiểu và dễ bảo trì như mã đồng bộ",
        "Có thể sử dụng cấu trúc `try - catch - finally` quen thuộc để bắt lỗi bất đồng bộ tập trung",
        "Tự động bỏ qua mọi lỗi mất kết nối mạng mà không cần xử lý"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`async/await` giải quyết vấn đề Callback Hell, cho phép viết code bất đồng bộ sáng sủa, xử lý lỗi gọn gàng bằng `try-catch` mà vẫn giữ cơ chế non-blocking mượt mà cho UI.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c8_fl_m1",
      "cat": "c8",
      "question": "Cơ chế `Isolate` trong Dart/Flutter có những đặc điểm kỹ thuật cốt lõi nào sau đây?",
      "options": [
        "Mỗi Isolate sở hữu vùng nhớ Heap và Event Loop riêng biệt hoàn toàn (Shared-nothing memory)",
        "Các Isolate giao tiếp và trao đổi dữ liệu thông qua cơ chế truyền thông điệp bất đồng bộ (`SendPort` và `ReceivePort`)",
        "Chạy song song trên nhân CPU độc lập giúp giải quyết triệt để hiện tượng đơ/giật giao diện (UI Freeze/Jank) khi xử lý tác vụ nặng",
        "Dùng chung trực tiếp toàn bộ biến toàn cục và vùng nhớ Heap với Main UI Thread để tăng tốc độ"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Isolate hoạt động theo mô hình bộ nhớ riêng biệt (Shared-nothing), giao tiếp bằng Port và chạy độc lập tránh nghẽn luồng giao diện chính. Isolate KHÔNG chia sẻ bộ nhớ Heap hay biến toàn cục với Main Thread.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c8_fl_m2",
      "cat": "c8",
      "question": "Khi sử dụng hàm tiện ích `compute(callback, message)` trong Flutter để chạy tác vụ nặng trên Isolate phụ, những phát biểu nào sau đây ĐÚNG?",
      "options": [
        "Tự động khởi tạo một Isolate phụ, thực thi hàm nặng, trả kết quả về luồng chính rồi tự động giải phóng Isolate đó",
        "Hàm `callback` truyền vào bắt buộc phải là hàm toàn cục (Top-level function) hoặc phương thức tĩnh (`static`)",
        "Giữ cho luồng giao diện chính tiếp tục vẽ mượt mà ở 60/120 FPS trong khi đang tính toán nặng",
        "Cho phép hàm `callback` bên trong gọi trực tiếp `setState()` hoặc truy cập `BuildContext`"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`compute()` tạo và tự hủy worker Isolate, yêu cầu hàm callback là top-level hoặc static (không đóng gói `this`/UI state), giúp giữ mượt 60/120 FPS. Bên trong Isolate phụ không thể chạm tới `BuildContext` hay `setState()`.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c8_fl_m3",
      "cat": "c8",
      "question": "Những phát biểu nào sau đây ĐÚNG về `Future` và cơ chế `async/await` trong Dart?",
      "options": [
        "Một `Future` đại diện cho một giá trị (hoặc lỗi) duy nhất sẽ nhận được trong tương lai",
        "Hàm có từ khóa `async` luôn tự động trả về một `Future`",
        "Từ khóa `await` tạm dừng phần còn lại của hàm hiện tại mà không làm đóng băng (non-blocking) luồng giao diện",
        "Mỗi lệnh `await` đều bắt buộc mở một OS Thread mới trên CPU"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "`Future` trả về 1 kết quả duy nhất; hàm `async` bọc giá trị trong `Future`; `await` chạy bất đồng bộ non-blocking trên Event Loop đơn luồng chứ không mở OS Thread mới.",
      "trap": false,
      "difficulty": "easy",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c9_31",
      "cat": "c9",
      "question": "Theo giáo trình Lập trình Đa nền tảng của TS. Nguyễn Duy Nhật Viễn, 'Nền tảng' (Platform) được định nghĩa là sự kết hợp của hai thành phần cốt lõi nào?",
      "options": [
        "Ngôn ngữ lập trình và Trình biên dịch (Compiler)",
        "Phần cứng (Kiến trúc máy tính như x86, ARM) và Phần mềm (Hệ điều hành như Windows, Linux, Android, iOS)",
        "Màn hình cảm ứng và Bàn phím vật lý",
        "Trình duyệt web và Máy chủ cơ sở dữ liệu"
      ],
      "answer": 1,
      "explain": "Theo Slide Chương 1 (trang 3): 'Nền tảng (Platform) là sự kết hợp của phần cứng (kiến trúc máy tính) và phần mềm (hệ điều hành) dùng để chạy ứng dụng. Ví dụ: CPU x86/x64 + Windows/Linux/macOS; Mobile + Android/iOS'.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c9_32",
      "cat": "c9",
      "question": "Đặc trưng cốt lõi và lợi ích lớn nhất của phương pháp Lập trình Đa nền tảng (Cross-platform programming) là gì?",
      "options": [
        "Mỗi hệ điều hành phải viết một dự án mã nguồn hoàn toàn riêng biệt bằng ngôn ngữ độc quyền của HĐH đó",
        "Phát triển ứng dụng cho nhiều hệ điều hành khác nhau chỉ từ MỘT CODEBASE DUY NHẤT, giúp tiết kiệm thời gian, chi phí và đảm bảo tính nhất quán trải nghiệm",
        "Loại bỏ hoàn toàn sự phụ thuộc vào chip xử lý phần cứng",
        "Bắt buộc ứng dụng phải chạy bên trong trình duyệt Google Chrome"
      ],
      "answer": 1,
      "explain": "Theo Slide Chương 1 (trang 3): Lập trình Đa nền tảng là phát triển ứng dụng cho nhiều hệ điều hành từ một codebase duy nhất. Lợi ích: Tiết kiệm thời gian, chi phí và đảm bảo tính nhất quán trải nghiệm người dùng.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c9_33",
      "cat": "c9",
      "question": "Đặc điểm kiến trúc kỹ thuật chính của phương pháp phát triển ứng dụng dạng Hybrid (tiêu biểu như Apache Cordova, PhoneGap, Ionic) là gì?",
      "options": [
        "Biên dịch mã C++ trực tiếp sang mã nhị phân native không cần hệ điều hành",
        "Xây dựng ứng dụng bằng công nghệ Web (HTML/CSS/JavaScript) và đóng gói chạy bên trong một thành phần WebView của ứng dụng native",
        "Tự xây dựng một engine đồ họa Skia độc lập",
        "Chỉ có thể kết nối với mạng nội bộ LAN"
      ],
      "answer": 1,
      "explain": "Theo Slide Chương 1 (trang 4 & 5): Ứng dụng Hybrid sử dụng công nghệ web (HTML, CSS, JS) được tải và chạy bên trong thành phần WebView của hệ điều hành. Do phải thông qua tầng trung gian WebView nên hiệu năng thấp, dễ giật lag so với Native và Cross-platform.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c9_35",
      "cat": "c9",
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
      "id": "c9_36",
      "cat": "c9",
      "question": "Framework nào do JetBrains phát triển cho phép chia sẻ phần mã logic nghiệp vụ (Business logic) chung giữa Android, iOS, Desktop và Backend, nhưng giao diện người dùng (UI) vẫn có thể viết riêng biệt bằng mã Native của từng nền tảng?",
      "options": [
        "Kotlin Multiplatform (KMP)",
        "Apache Cordova",
        "Ionic Framework",
        "Flutter"
      ],
      "answer": 0,
      "explain": "Theo Slide Chương 1 (trang 6 & 7): Kotlin Multiplatform (KMP) định vị độc đáo: chia sẻ code logic (mạng, database, xử lý dữ liệu) giữa các nền tảng, trong khi UI có thể giữ nguyên 100% Native (Jetpack Compose cho Android, SwiftUI cho iOS).",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c9_37",
      "cat": "c9",
      "question": "Nền tảng phát triển ứng dụng .NET MAUI của Microsoft được xây dựng kế thừa và phát triển trực tiếp từ công nghệ nào trước đó?",
      "options": [
        "Silverlight Mobile",
        "Xamarin / Xamarin.Forms",
        "PhoneGap Mobile",
        "Adobe Flash Player"
      ],
      "answer": 1,
      "explain": "Theo Slide Chương 1 (trang 6 & 7): .NET MAUI (Multi-platform App UI) của Microsoft là sự tiến hóa, kế thừa và nâng cấp từ nền tảng Xamarin.Forms, sử dụng ngôn ngữ C# và .NET.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c9_38",
      "cat": "c9",
      "question": "Hiện nay, Flutter hỗ trợ chính thức phát triển ứng dụng cho những nền tảng (platforms) nào?",
      "options": [
        "Chỉ duy nhất hai hệ điều hành Android và iOS",
        "Android, iOS, Web, và Desktop (Windows, macOS, Linux), mở rộng sang cả IoT/Nhúng",
        "Chỉ chạy trên hệ điều hành Android của Google",
        "Chỉ chạy trên trình duyệt web Google Chrome"
      ],
      "answer": 1,
      "explain": "Theo Slide Chương 1 (trang 5, 8): Flutter là framework đa nền tảng toàn diện, hỗ trợ chính thức 6 nền tảng: Android, iOS, Web, Windows, macOS, Linux, và đang tiếp tục mở rộng mạnh mẽ sang các thiết bị nhúng và IoT.",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c9_40",
      "cat": "c9",
      "question": "Trong các phương pháp phát triển phần mềm di động, phương pháp nào mang lại khả năng truy cập phần cứng và API hệ thống (Camera, GPS, Bluetooth, Cảm biến) toàn diện và nhanh nhất?",
      "options": [
        "Hybrid App (Cordova, PhoneGap)",
        "Native App (Java/Kotlin trên Android, Swift trên iOS)",
        "Web App chạy trên trình duyệt di động",
        "Mọi phương pháp đều có tốc độ truy cập phần cứng giống nhau tuyệt đối"
      ],
      "answer": 1,
      "explain": "Theo bảng so sánh Slide Chương 1 (trang 4): Ứng dụng Native có khả năng truy cập phần cứng và API hệ thống toàn diện và trực tiếp nhất (Toàn diện, không cần qua plugin hoặc cầu nối bridge trung gian).",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c9_41",
      "cat": "c9",
      "question": "Mô hình triết lý xây dựng giao diện của Flutter dựa trên khái niệm cốt lõi nào?",
      "options": [
        "Document Object Model (DOM)",
        "Widget-based ('Everything is a Widget')",
        "Model-View-Controller thuần túy bằng XML",
        "Storyboard kéo thả"
      ],
      "answer": 1,
      "explain": "Trong Flutter, triết lý thiết kế giao diện là 'Widget-based' (Mọi thành phần giao diện từ nút bấm, văn bản, khoảng cách Padding, đến căn lề Align hay chính toàn bộ màn hình đều là một Widget).",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c9_m1",
      "cat": "c9",
      "question": "Trong lịch sử phát triển ứng dụng di động đa nền tảng, những đặc trưng nào sau đây thuộc về thế hệ Native Bridge (như React Native)?",
      "options": [
        "Mã logic ứng dụng viết bằng JavaScript chạy trên một luồng JS thread độc lập",
        "Giao tiếp giữa JavaScript thread và Native thread bắt buộc phải đi qua một cầu nối (Bridge) tuần tự hóa dạng JSON",
        "Cầu nối Bridge có thể trở thành nút thắt cổ chai (bottleneck) gây tụt khung hình khi người dùng cuộn nhanh hoặc có animation phức tạp",
        "Ứng dụng tự vẽ trực tiếp từng pixel lên màn hình bằng thư viện đồ họa riêng mà không sử dụng các UI widget native của OS"
      ],
      "answer": [
        0,
        1,
        2
      ],
      "explain": "Thế hệ Native Bridge (React Native, Xamarin ban đầu) sử dụng cầu nối Bridge tuần tự hóa JSON giữa JS và Native UI thread, tạo ra nút thắt cổ chai khi dữ liệu lớn. Phát biểu D là đặc trưng của thế hệ thứ 3 Direct Rendering Canvas (Flutter sử dụng Skia/Impeller tự vẽ trực tiếp từng pixel).",
      "trap": false,
      "difficulty": "medium",
      "theory": true,
      "syntax": false
    },
    {
      "id": "c9_m2",
      "cat": "c9",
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
      "cat": "c9",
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
      "cat": "c9",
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
      "cat": "c9",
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
      "cat": "c9",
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
      "cat": "c9",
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
      "cat": "c9",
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
      "cat": "c9",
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
      "cat": "c9",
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
      "cat": "c9",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c10",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
      "cat": "c11",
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
