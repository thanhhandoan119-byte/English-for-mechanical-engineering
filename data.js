// Dữ liệu đầy đủ cho MechEng Studio — Đã rà soát chéo với Giáo trình Anh văn Chuyên ngành Cơ khí (PGS.TS Lê Chí Cương)

window.PHASES = [
  { id: 0, name: "Vá gốc tiếng Anh", range: "Tuần 1–3 • Ngày 1–21", start: 1, end: 21, desc: "IPA, từ loại, 3 thì cốt lõi, danh từ ghép, bị động, which, If/Unless." },
  { id: 1, name: "Cơ khí nền tảng (U1–U4)", range: "Tuần 4–7 • Ngày 22–49", start: 22, end: 49, desc: "Phân nhánh kỹ thuật, vật liệu, cơ cấu chuyển động, lực & thử nghiệm." },
  { id: 2, name: "Điều khiển & Quy trình (U5–U7)", range: "Tuần 8–10 • Ngày 50–70", start: 50, end: 70, desc: "Hệ thống vòng kín, máy giặt, lắp ráp ô tô, robotics, laser." },
  { id: 3, name: "Chế tạo & Gia công (U8–U12)", range: "Tuần 11–14 • Ngày 71–98", start: 71, end: 98, desc: "Ăn mòn, ép phun nhựa, hàn, CIM/CAD/CAM, cắt tia nước & EDM." },
  { id: 4, name: "Nghề nghiệp & Thực chiến (U13)", range: "Tuần 15–16 • Ngày 99–112", start: 99, end: 112, desc: "Đọc JD kỹ sư, viết CV/Cover Letter, tổng ôn & đọc datasheet thật." }
];

window.WEEK_TITLES = {
  1: "Tuần 1 — Phát âm IPA, Đại từ & Câu với to be",
  2: "Tuần 2 — 3 thì cốt lõi, Từ loại & Danh từ ghép",
  3: "Tuần 3 — Bị động, which, If/Unless & Chặt câu dài",
  4: "Tuần 4 — Unit 1: Engineering - What's it all about?",
  5: "Tuần 5 — Unit 2: Engineering Materials",
  6: "Tuần 6 — Unit 3: Mechanisms",
  7: "Tuần 7 — Unit 4: Forces in Engineering",
  8: "Tuần 8 — Unit 5: Washing Machine & Car Assembly",
  9: "Tuần 9 — Unit 6: Robotics",
  10: "Tuần 10 — Unit 7: Lasers & Mô tả quy trình",
  11: "Tuần 11 — Unit 8: Corrosion & Stainless Steel",
  12: "Tuần 12 — Unit 9: Plastic Injection Molding",
  13: "Tuần 13 — Unit 10: Welding Technology",
  14: "Tuần 14 — Unit 11: CIM & Unit 12: Special Machining",
  15: "Tuần 15 — Unit 13: Applying for a Job",
  16: "Tuần 16 — Tổng ôn toàn diện & Thực chiến"
};

const WD = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

function makeDay(day, phase, unit, title, pages, task, vocab, output, checks) {
  const week = Math.ceil(day / 7);
  const wd = WD[(day - 1) % 7];
  return {
    day, week, weekday: wd, phase, unit, title, pages, task,
    vocab: vocab || [],
    output,
    checks: checks && checks.length ? checks : [
      "Ôn lại từ vựng ngày hôm trước (10 phút)",
      task,
      "Đọc to và ghi chép từ vựng mục tiêu vào sổ tay",
      output
    ]
  };
}

window.DAYS = [
  // ===== GIAI ĐOẠN 0: TUẦN 1–3 =====
  makeDay(1, 0, "GĐ 0", "Bảng phiên âm IPA: 20 nguyên âm", "Nền tảng", "Học nguyên âm đơn ngắn/dài (/ɪ/–/iː/, /ʊ/–/uː/, /e/, /æ/, /ə/, /ɜː/). Phân biệt hit/heat, full/fool.", ["machine", "engine", "tool", "metal", "gear"], "Đọc đúng 5 từ theo phiên âm không nhìn mặt chữ."),
  makeDay(2, 0, "GĐ 0", "Bảng phiên âm IPA: 24 phụ âm & âm cuối", "Nền tảng", "Luyện phát âm âm cuối hay bị bỏ sót: /s/, /z/, /ʃ/, /tʃ/, /θ/, /ð/, /k/, /t/, /d/.", ["shaft", "bolt", "steel", "force", "switch"], "Ghi âm và nghe lại rõ âm cuối cả 5 từ."),
  makeDay(3, 0, "GĐ 0", "Đại từ nhân xưng & Tính từ sở hữu", "Nền tảng", "Phân biệt I/you/we/they/he/she/it và my/your/its/their. Thay thế danh từ máy móc bằng it (số ít) / they (số nhiều).", ["motor", "spring", "engineer"], "Viết 5 câu ngắn chỉ sở hữu (vd: Its speed is high.)."),
  makeDay(4, 0, "GĐ 0", "Động từ to be (am / is / are)", "Nền tảng", "Luyện câu khẳng định, phủ định, nghi vấn với to be để mô tả tính chất vật liệu.", ["aluminium", "iron", "plastic", "glass", "light"], "Viết 6 câu mô tả 3 vật liệu (2+, 2-, 2?)."),
  makeDay(5, 0, "GĐ 0", "Số ít / số nhiều & Mạo từ a / an / the", "Nền tảng", "Quy tắc -s/-es (machine → machines, process → processes, axis → axes). Phân biệt a/an/the.", ["screw", "nut", "bearing", "valve", "pump"], "Chuyển 10 danh từ cơ khí sang số nhiều và ghép a/an."),
  makeDay(6, 0, "GĐ 0", "Câu hỏi Wh- cơ bản", "Nền tảng", "Đặt câu hỏi với What, Where, When, Why, How áp dụng vào thiết bị xưởng.", ["lever", "sensor", "strong", "speed"], "Tự đặt và trả lời 5 câu hỏi Wh- bằng tiếng Anh."),
  makeDay(7, 0, "GĐ 0", "Ôn tập Tuần 1 (30 phút)", "Ôn nhẹ", "Ôn lại 26 từ vựng Tuần 1, nghe lại ghi âm Ngày 2 và đọc lại câu mẫu Ngày 4.", [], "Đọc trôi chảy tối thiểu 20/26 từ đã học."),

  makeDay(8, 0, "GĐ 0", "Thì Hiện tại đơn (Present Simple)", "Nền tảng", "Thì dùng nhiều nhất trong sách kỹ thuật (nguyên lý, sự thật). Luyện S + V(s/es) & do/does not.", ["rotate", "move", "convert", "contain", "include", "measure"], "Viết 6 câu chia đúng -s/-es (vd: A crankshaft converts motion.)."),
  makeDay(9, 0, "GĐ 0", "Thì Quá khứ đơn & 10 động từ bất quy tắc", "Nền tảng", "Học 3 cột V1–V2–V3: make, build, cut, bend, break, find, put, take, run, wear.", ["made", "built", "bent", "broken", "worn"], "Thuộc cột 3 của cả 10 động từ (dùng cho bị động)."),
  makeDay(10, 0, "GĐ 0", "Động từ khuyết thiếu (can/must/should/may/will)", "Nền tảng", "Nhớ quy tắc sau modal verb luôn là V0. Áp dụng vào câu quy định an toàn.", ["safety", "melt", "check", "stop"], "Viết 5 câu quy tắc xưởng dùng must / cannot / should."),
  makeDay(11, 0, "GĐ 0", "4 từ loại chính (N / V / Adj / Adv)", "Nền tảng", "Nắm vị trí: Adj trước N / sau to be; Adv (-ly) bổ nghĩa cho V/Adj.", ["accurate", "accurately", "safe", "safely", "easy", "easily"], "Phân biệt đúng 10 cặp Adj/Adv đơn giản."),
  makeDay(12, 0, "GĐ 0", "Danh từ ghép (Noun + Noun) kỹ thuật", "Nền tảng", "Quy tắc vàng: dịch từ phải sang trái (water pump = bơm nước, temperature sensor = cảm biến nhiệt độ).", ["cutting tool", "speed sensor", "steel rod", "power supply", "oil filter", "brake system"], "Dịch ngược chính xác 8 cụm danh từ ghép."),
  makeDay(13, 0, "GĐ 0", "Giới từ kỹ thuật cốt lõi", "Nền tảng", "Phân biệt in, on, at, by, with, for, from... to..., into trong ngữ cảnh máy móc.", ["convert into", "made of", "measured in"], "Điền đúng giới từ vào 8 câu ngắn tự tạo."),
  makeDay(14, 0, "GĐ 0", "Ôn tập Tuần 2 (30 phút)", "Ôn nhẹ", "Ôn 10 động từ bất quy tắc cột 3 và tự test dịch ngược 8 danh từ ghép.", [], "Nhớ ≥ 8/10 động từ bất quy tắc cột 3."),

  makeDay(15, 0, "GĐ 0", "Câu bị động (Passive Voice): be + V3/ed", "Nền tảng", "Cấu trúc xương sống của văn kỹ thuật (am/is/are + V3; modal + be + V3).", ["design", "produce", "compress", "polish"], "Chuyển 6 câu chủ động sang bị động."),
  makeDay(16, 0, "GĐ 0", "Mệnh đề quan hệ (which / that / who)", "Nền tảng", "Dùng để định nghĩa thiết bị: dịch which/that là 'mà nó / cái mà'.", ["amplify", "device", "component"], "Nối 5 cặp câu đơn thành 1 câu có which."),
  makeDay(17, 0, "GĐ 0", "Câu điều kiện If và Unless", "Nền tảng", "If + S + V(hiện tại), S + V/can/will + V0. Nhớ Unless = If ... not.", ["unless", "open", "closed", "operate"], "Viết lại 4 câu từ If... not sang Unless."),
  makeDay(18, 0, "GĐ 0", "Từ nối Nguyên nhân – Kết quả – Tương phản", "Nền tảng", "because/since vs due to/because of (+N); so/therefore; but/however.", ["therefore", "however", "due to", "because of"], "Nối 6 cặp câu ngắn về máy móc bằng từ nối đúng."),
  makeDay(19, 0, "GĐ 0", "Kỹ thuật 'Chặt câu dài' (S – V – O)", "Nền tảng + tr. 5", "Tìm Động từ chính trước, tạm bỏ phần phụ trong ngoặc/sau dấu phẩy.", ["civil", "mechanical", "electrical"], "Tách đúng S–V–O cho 3 câu ở Unit 1 (tr. 5)."),
  makeDay(20, 0, "GĐ 0", "Kiểm tra cuối Giai đoạn 0", "Tự kiểm tra", "Test không nhìn vở: 10 V3, 3 câu bị động, 2 câu which, 2 câu If/Unless, đọc to 10 từ.", [], "Đạt ≥ 70% để tự tin vào Unit 1."),
  makeDay(21, 0, "GĐ 0", "Nghỉ nhẹ & chuẩn bị sổ tay (20 phút)", "tr. 4", "Xem lướt Mục lục tr. 4 (13 Unit). Lập sổ 3 cột: Từ (loại) | Phiên âm | Cụm ví dụ & nghĩa.", [], "Sẵn sàng vào Unit 1."),

  // ===== GIAI ĐOẠN 1: UNIT 1–4 =====
  makeDay(22, 1, "Unit 1", "Khởi động & Phân nhánh kỹ thuật", "tr. 5", "Làm Task 1, đọc kỹ 2 đoạn văn Task 2 và điền sơ đồ Task 3.", ["civil engineering", "mechanical engineering", "electrical engineering", "electronic engineering", "branch", "design", "manufacture"], "Hoàn thành sơ đồ Task 3 và dịch miệng Task 2."),
  makeDay(23, 1, "Unit 1", "Lĩnh vực làm việc của kỹ sư", "tr. 6–7", "Xem Figure 1 (Task 4), đọc 5 đoạn Task 5 (Transport, Food processing, Medical, Building services, Energy). Làm Task 6.", ["equipment", "harvest", "preserve", "ventilation", "refrigeration", "maintenance", "distribution"], "Trả lời đủ 5 câu hỏi Task 6."),
  makeDay(24, 1, "Unit 1", "Ngữ pháp deal with / be concerned with", "tr. 7–8", "Học 5 cách nối cột A–B (tr. 7). Làm Task 7 nối 9 cặp và viết thành câu hoàn chỉnh.", ["deal with", "be concerned with", "marine", "aeronautical", "switchgear"], "Viết đủ 9 câu hoàn chỉnh Task 7."),
  makeDay(25, 1, "Unit 1", "Xây dựng họ từ & Điền từ", "tr. 8–9", "Hoàn thành bảng họ từ Task 8 (N/V/Adj) và điền 15 chỗ trống Task 9.", ["machinery", "electric", "electrical", "practice", "industry", "installation"], "Thuộc ≥ 6 họ từ trong Task 8."),
  makeDay(26, 1, "Unit 1", "Trắc nghiệm Review Unit 1", "tr. 9–13", "Làm 11 câu Review (tr. 11–13). Ôn bảng VOCABULARY (lưu ý: to compute là (v) ở tr. 10).", ["the former", "the latter", "generation", "component"], "Giải thích đúng cả 11 câu Review."),
  makeDay(27, 1, "Unit 1", "Luyện dịch Anh–Việt (6 đoạn)", "tr. 13", "Dịch Mechanics, Structural analysis, Thermodynamics, Drafting, Acoustical, Mechatronics.", ["deformation", "failure", "thermodynamics", "technical drawing", "interdisciplinary"], "Bản dịch viết tay tự nhiên, đúng thuật ngữ."),
  makeDay(28, 1, "Unit 1", "Ôn tập Unit 1 (30 phút)", "tr. 5–13", "Nhìn sơ đồ Task 3 (tr. 5), tự nói 3–4 câu tiếng Anh giới thiệu ngành học.", [], "Tự tin giới thiệu ngành cơ khí bằng tiếng Anh."),

  makeDay(29, 1, "Unit 2", "Nhận diện vật liệu & Quét bảng (Scanning)", "tr. 15–17", "Đoán 9 vật liệu Task 2. Luyện kỹ năng Scanning tables làm Task 3 (10 câu).", ["aluminium", "copper", "brass", "mild steel", "ductile", "malleable", "corrosion-resistant"], "Hoàn thành Task 3 trong dưới 5 phút."),
  makeDay(30, 1, "Unit 2", "Nhựa nhiệt dẻo & Nhựa nhiệt rắn", "tr. 16–17", "Đọc nửa sau bảng: Thermoplastics (ABS, Acrylic, Nylon) vs Thermosetting plastics (Epoxy, Polyester, Urea).", ["brittle", "stiff", "tough", "durable", "wear-resistant", "self-lubricating", "insulator"], "Phân biệt rõ nhựa nhiệt dẻo và nhiệt rắn."),
  makeDay(31, 1, "Unit 2", "Định nghĩa vật liệu với which / made of", "tr. 18–19", "Học be used to + V0, be made of, be used for + V-ing/N. Làm Task 4, Task 5, Task 6.", ["alloy", "conductor", "thermoplastic", "thermosetting plastic", "valve", "wiring"], "Hoàn thành Task 4, 5, 6."),
  makeDay(32, 1, "Unit 2", "Thêm thông tin & Hậu tố danh từ", "tr. 19–21", "Học cách dùng dấu phẩy, which, for example, such as. Làm Task 7 (2–3 đoạn) và Task 8 (-ness, -ity, -ility).", ["hardness", "stiffness", "toughness", "ductility", "elasticity", "flexibility"], "Điền đủ 15 hàng bảng Task 8."),
  makeDay(33, 1, "Unit 2", "Tính chất cơ học & 3 phép thử phá hủy", "tr. 21–22", "Làm Task 9, Task 10 (9 định nghĩa) và Task 11 (điền Fig. 1/2/3 cho kéo, va đập, nén).", ["tensile strength", "impact resistance", "compressive strength", "yield point", "rigid", "flexible"], "Thuộc tên 3 phép thử phá hủy."),
  makeDay(34, 1, "Unit 2", "Review & Luyện dịch Unit 2", "tr. 25–27", "Làm 10 câu Review (tr. 25–26). Dịch PLASTICS và ALUMINIUM hoặc COPPER. (Lưu ý lỗi tubing = ống dẫn).", ["synthetic", "molded", "non-ferrous", "conductivity"], "Review ≥ 8/10 và dịch xong 2 đoạn."),
  makeDay(35, 1, "Unit 2", "Ôn tập Unit 2 & Dịch bổ sung", "tr. 23–28", "Đọc COMPOSITES & CUTTING TOOL MATERIALS (tr. 27–28). Dịch Việt–Anh 'Khoa học vật liệu...' (tr. 28). Ôn động từ gia công (to turn, to mill, to drill...).", ["carbide", "ceramic", "to turn", "to mill", "to quench", "to anneal"], "Dịch xong đoạn tr. 28 và nhớ 6 động từ gia công."),

  makeDay(36, 1, "Unit 3", "4 dạng chuyển động cơ bản", "tr. 29–31", "Làm Task 1, 2. Đọc bài Mechanisms (tr. 30). Làm Task 3 (4 hình) & Task 4 (8 câu hỏi).", ["mechanism", "rotary", "oscillating", "linear", "reciprocating", "crankshaft", "cam"], "Vẽ mũi tên và gọi tên tiếng Anh 4 chuyển động."),
  makeDay(37, 1, "Unit 3", "Câu bị động trong cơ khí", "tr. 31–32", "Ôn lại be + V3/ed. Làm Task 5 (6 câu bị động).", ["convert", "deliver", "press", "lift", "die", "combustion engine"], "Viết đúng 6 câu bị động Task 5."),
  makeDay(38, 1, "Unit 3", "Từ nối liên kết ý (Cause/Effect/Contrast)", "tr. 32–34", "Học 3 bảng từ nối (because/due to, therefore/hence, but/however). Làm Task 6 (8 câu).", ["hindrance", "friction", "nuisance", "fulcrum", "tension", "compression"], "Hoàn thành Task 6 đúng ngữ pháp."),
  makeDay(39, 1, "Unit 3", "Giải thích thuật ngữ bằng từ đơn giản", "tr. 34–35", "Làm Task 7 (ghép A–B). Đọc Task 8 (cam & follower) và điền loại chuyển động.", ["follower", "shaft", "spring", "rotates", "reciprocates"], "Thuộc 8 cặp giải thích Task 7."),
  makeDay(40, 1, "Unit 3", "Từ vựng & Review Unit 3", "tr. 36–39", "Đọc bảng VOCABULARY (tr. 36–38). Làm 10 câu trắc nghiệm Review (tr. 38–39).", ["escalator", "pendulum", "piston", "roller", "wrench"], "Review ≥ 8/10."),
  makeDay(41, 1, "Unit 3", "Luyện dịch Anh–Việt & Việt–Anh", "tr. 39", "Dịch đoạn MECHANISMS sang tiếng Việt và đoạn 'Cơ cấu là một hoặc một số bộ phận...' sang tiếng Anh.", ["modularize", "device", "means"], "Hoàn thành cả 2 bài dịch tr. 39."),
  makeDay(42, 1, "Unit 3", "Ôn tập Unit 3 (30 phút)", "tr. 35", "Nhìn hình cam Task 8 và tự nói 2–3 câu tiếng Anh mô tả chuyển đổi chuyển động.", [], "Nói rõ: A cam converts rotary motion into..."),

  makeDay(43, 1, "Unit 4", "Các lực tác dụng lên vật thể", "tr. 41–44", "Làm Task 1, 2, 3. Đọc bài Forces in engineering (tr. 42–44).", ["buoyancy", "gravity", "elasticity", "equilibrium", "resultant", "friction", "reaction force", "magnitude"], "Giải thích được tại sao tàu không chìm (B = W)."),
  makeDay(44, 1, "Unit 4", "Liên kết ngữ pháp & Hiện tại bị động", "tr. 44–45", "Học Reading 2 (Grammar links). Làm Task 5 (7 chỗ trống) và Task 6 (chỉ từ thay thế).", ["gradually", "steady speed", "lubricate", "ball bearing"], "Hoàn thành chính xác Task 5 & 6."),
  makeDay(45, 1, "Unit 4", "3 cấu trúc với 'It is...'", "tr. 45–47", "Học It is + Adj, It is + N that/who, It is + V3 that... Dịch các câu ngắn tr. 46–47.", ["exert", "oppose", "calibrate", "safety regulations"], "Tự đặt 3 câu cơ khí theo 3 mẫu It is..."),
  makeDay(46, 1, "Unit 4", "Mở rộng từ vựng lực & Động từ đuôi -en", "tr. 47–48", "Làm Task 7 (10 lực), Review 1 (5 hình) và Review 2 (động từ đuôi -en).", ["bending", "shear", "torsion", "torque", "centrifugal", "strengthen", "tighten", "sharpen"], "Thuộc 5 lực chính & 8 động từ đuôi -en."),
  makeDay(47, 1, "Unit 4", "Thí nghiệm độ cứng & Test ô tô", "tr. 48–49", "Làm Review 3 (10 chỗ trống rigidity test). Xem hình 3 bài test ô tô (Frame/Drop/Roll test).", ["clamp", "rigidity", "roof", "steel cable"], "Trả lời ngắn 2 câu hỏi đầu Review 4."),
  makeDay(48, 1, "Unit 4", "Luyện dịch Unit 4", "tr. 52", "Dịch FORCES sang tiếng Việt và đoạn Việt–Anh (chú ý fatigue stress, creep).", ["acceleration", "deceleration", "stationary", "vector", "fatigue"], "Hoàn thành 2 bài dịch tr. 52."),
  makeDay(49, 1, "Unit 4", "Tổng ôn Giai đoạn 1 (U1–U4)", "tr. 5–52", "Ôn lại 20 từ hay quên nhất của Unit 1–4 và ghi chú điểm ngữ pháp còn yếu.", [], "Sẵn sàng sang Giai đoạn 2."),

  // ===== GIAI ĐOẠN 2: UNIT 5–7 =====
  makeDay(50, 2, "Unit 5", "Sơ đồ máy giặt & Chức năng linh kiện", "tr. 53–54", "Xem Figure 5.1, học đọc sơ đồ. Làm Task 3 (nối 9 bộ phận máy giặt với chức năng).", ["drum", "shock absorber", "solenoid valve", "sensor", "heater", "control unit", "feedback"], "Thuộc chức năng của cả 9 bộ phận Task 3."),
  makeDay(51, 2, "Unit 5", "Hệ thống điều khiển vòng kín (Closed loop)", "tr. 54–56", "Đọc Control systems in the home. Xem Fig 5.2 & 5.3. Làm Task 5 (lưu ý Q3 in nhầm Fig 6.3 → đúng là 5.3).", ["closed loop", "input", "output", "thermostat", "diagnose"], "Tự vẽ sơ đồ khối vòng kín đơn giản."),
  makeDay(52, 2, "Unit 5", "5 yếu tố điều khiển máy giặt", "tr. 56–57", "Đọc Text 1–5 (Door position, Water level, Water temp, Clock, Drum speed). Điền bảng Task 6.", ["water level", "tachogenerator", "rpm", "pellet"], "Điền đủ 5 hàng bảng Task 6."),
  makeDay(53, 2, "Unit 5", "Ngữ pháp If / Unless & Nối đoạn", "tr. 58–60", "Làm Task 7, 8 (viết câu If), Task 9 (8 câu Unless), Task 10 (nối câu thành đoạn).", ["unless", "ignition", "radiator", "transformer", "earthed"], "Chuyển đổi thành thạo giữa If... not và Unless."),
  makeDay(54, 2, "Unit 5", "Khả năng/Cấm đoán & have/keep sth done", "tr. 60–62", "Học enable/allow/permit, prevent/stop/prohibit, be capable of. Làm tr. 60–61, Task 11, đọc Task 12.", ["enable", "permit", "prohibit", "capable of", "unauthorized"], "Dịch 5 câu tiếng Việt mục have/keep sth done (tr. 61)."),
  makeDay(55, 2, "Unit 5", "Review: Lắp ráp ô tô & Từ loại", "tr. 63–67", "Xem Review Task 1. Đọc ASSEMBLING A CAR (sắp xếp Task 3). Làm Task 4 (hậu tố Adj), Task 5 & Task 6 (adj/adv).", ["chassis", "conveyor belt", "weld", "automatically", "efficiently"], "Xếp đúng A–F quy trình lắp ráp ô tô & làm Task 4–6."),
  makeDay(56, 2, "Unit 5", "Ôn tập Unit 5 & Dịch Anh–Việt / Việt–Anh", "tr. 64, 68", "Dịch cả 2 đoạn ở tr. 68 (máy giặt). Ôn 8 động từ thao tác Task 2 (tr. 64: lift up, pick up, pull out...).", ["detergent", "ultrasonic", "agitator", "pulley"], "Hoàn thành 2 bài dịch tr. 68."),

  makeDay(57, 2, "Unit 6", "3 bộ phận robot công nghiệp", "tr. 71–72", "Xem Figure 6.2. Đọc Task 3 (manipulator, power supply, computer).", ["manipulator", "anthropomorphic", "hydraulic", "pneumatic", "stepper motor", "interface"], "Nêu chức năng của 3 bộ phận chính."),
  makeDay(58, 2, "Unit 6", "Không gian làm việc & Bậc tự do", "tr. 72–73", "Đọc Work volume & Degrees of freedom. Trả lời 3 câu hỏi Task 5.", ["work volume", "degrees of freedom", "cylinder", "cube", "sphere", "flexible"], "Giải thích ngắn gọn work volume & degrees of freedom."),
  makeDay(59, 2, "Unit 6", "4 dạng tay máy công nghiệp", "tr. 73–75", "Đọc Task 6 (Cartesian) và Task 7 Text 1–3 (Cylindrical, Spherical, Anthropomorphic). Điền bảng.", ["Cartesian", "rectilinear", "cylindrical", "spherical", "joint"], "Điền đủ bảng 4 loại tay máy (6.3a–6.3d)."),
  makeDay(60, 2, "Unit 6", "Cấu trúc In order to & Cổ tay cơ khí", "tr. 76–77", "Học to / in order to + V0 vs for + V-ing/N (7 câu). Đọc Task 8 (Mechanical wrist: yaw, pitch, roll).", ["in order to", "mechanical wrist", "yaw", "pitch", "roll"], "Tự đặt 3 câu về robot dùng in order to."),
  makeDay(61, 2, "Unit 6", "Động cơ bước & Sơ đồ tư duy", "tr. 77–79", "Đọc Task 9 (Stepper motors, 2 nhóm lớn). Hoàn thiện Mind Map Task 10 (tr. 79).", ["pulse", "rotor", "stator", "polarity", "permanent magnet", "reluctance"], "Hoàn thiện ≥ 80% ô trống trong Mind Map."),
  makeDay(62, 2, "Unit 6", "Review & Dịch đầy đủ Unit 6", "tr. 82–83", "Làm 10 câu Review (tr. 82–83). Dịch cả 3 đoạn bài Robotics (II) và đoạn Việt–Anh (III, tr. 83).", ["autonomously", "sensory feedback", "hazardous", "accuracy"], "Review ≥ 8/10 và dịch xong mục II–III."),
  makeDay(63, 2, "Unit 6", "Ôn tập Unit 6 (30 phút)", "tr. 73–75", "Nhìn hình 4 loại tay máy, đọc to tên và hình dạng không gian làm việc.", [], "Nhớ chính xác 4 cặp tay máy – work volume."),

  makeDay(64, 2, "Unit 7", "LASER là gì & Ứng dụng", "tr. 85–87", "Nhớ từ viết tắt LASER. Đọc Task 3, nối 5 tiêu đề và điền bảng ứng dụng 1 từ (tr. 87).", ["amplify", "beam of light", "intense", "directional", "vaporize", "align", "turbine blade"], "Hoàn thành bảng ứng dụng tr. 87."),
  makeDay(65, 2, "Unit 7", "Ánh sáng thường vs Tia laser", "tr. 87–88", "Xem hình Task 4 và điền bảng so sánh (disorganized/organized, monochrome, wavelength...).", ["monochrome", "polychrome", "wavelength", "concentrated"], "Thuộc 4 điểm khác nhau chính."),
  makeDay(66, 2, "Unit 7", "Cấu tạo & Nguyên lý Laser hồng ngọc", "tr. 88, 90–91", "Dán nhãn 8 bộ phận Task 5A, xếp thứ tự Task 5B, điền 8 chỗ trống Task 9 (tr. 90–91).", ["ruby crystal", "atom", "photon", "partial mirror", "emit", "absorb"], "Kể lại 4 bước tạo tia laser."),
  makeDay(67, 2, "Unit 7", "Viết mô tả quy trình (Process & Sequence)", "tr. 89–90", "Học First, Second, Then, Next, After that, Finally. Làm Task 6 (-y), xem Task 7 & xếp Task 8 (extruder).", ["extruder", "hopper", "granule", "rotating screw", "noisy"], "Viết đoạn hoàn chỉnh cho Task 8 có từ nối trình tự."),
  makeDay(68, 2, "Unit 7", "Review & 2 bài dịch Unit 7", "tr. 91–92", "Làm 5 câu Review (tr. 91). Dịch bài Anh–Việt và bài Việt–Anh (YAG, Ruby, He-Ne, Argon, CO2, tr. 92).", ["fiber-optic", "peak pulse power", "semiconductor"], "Hoàn thành Review và cả 2 bài dịch tr. 92."),
  makeDay(69, 2, "Unit 7", "Tổng ôn Giai đoạn 2 (U5–U7)", "tr. 53–94", "Chọn 3 sơ đồ (vòng kín U5, tay máy U6, extruder U7), viết 3 câu tiếng Anh cho mỗi sơ đồ.", [], "Tự mô tả được quy trình bằng tiếng Anh đơn giản."),
  makeDay(70, 2, "Unit 7", "Nghỉ nhẹ (20 phút)", "Ôn nhẹ", "Xem lại sổ từ vựng Tuần 8–10, đánh dấu sao các từ hay quên.", [], "Sẵn sàng sang Giai đoạn 3."),

  // ===== GIAI ĐOẠN 3: UNIT 8–12 =====
  makeDay(71, 3, "Unit 8", "Từ vựng Ăn mòn & Đọc lướt (Skimming)", "tr. 95–96", "Làm Task 1 (15 cặp từ; lưu ý b & n in lặp 'hợp chất'). Đọc lướt Task 2 tìm ý chính a–e.", ["corrosion", "rusting", "deterioration", "impurity", "humidity", "adherent film"], "Đúng ≥ 12/15 câu Task 1."),
  makeDay(72, 3, "Unit 8", "Đọc hiểu sâu bài Corrosion", "tr. 96", "Đọc kỹ 5 đoạn và trả lời 7 câu hỏi Task 3 (cơ chế tự bảo vệ của màng oxit nhôm).", ["damp", "oxide", "cross-section", "intervene", "restrain"], "Trả lời đủ 7 câu Task 3."),
  makeDay(73, 3, "Unit 8", "Ngữ pháp Nguyên nhân – Kết quả", "tr. 96–99", "Phân biệt result in (gây ra) vs result from (bắt nguồn từ). Làm 5 câu tr. 97, Task 4 & Task 5 (10 câu).", ["result in", "result from", "bring about", "give rise to", "stem from", "attributable to"], "Đúng ≥ 8/10 câu Task 5."),
  makeDay(74, 3, "Unit 8", "Thép không gỉ (Stainless steel)", "tr. 99–100", "Đọc và dịch bài Stainless steel & 4 nhóm: Austenitic, Ferritic, Martensitic, Duplex.", ["chromium", "crystalline structure", "face-centered cubic", "body-centered cubic", "quenched"], "Lập bảng so sánh 4 loại inox."),
  makeDay(75, 3, "Unit 8", "Review & Dịch Việt–Anh Unit 8", "tr. 100–102", "Làm 11 câu Review (tr. 101–102). Dịch đoạn 'Thép không rỉ không có nghĩa là...' (tr. 100).", ["cutlery", "twice", "oxidize", "halt"], "Review ≥ 9/11."),
  makeDay(76, 3, "Unit 8", "Luyện viết Cause–Effect", "Ôn tập", "Tự viết 5 câu hỏng hóc cơ khí dùng 5 cụm khác nhau (result in, result from, due to, bring about, stem from).", [], "Không nhầm chiều nguyên nhân – kết quả."),
  makeDay(77, 3, "Unit 8", "Nghỉ nhẹ (20 phút)", "tr. 102", "Đọc to bảng VOCABULARY tr. 102.", [], "Thuộc cụm từ khóa về ăn mòn."),

  makeDay(78, 3, "Unit 9", "Tổng quan ép phun nhựa & 5 chức năng", "tr. 103–104", "Đọc Text 1 & 5 bước: Plasticizing → Injection → Afterfilling → Cooling → Molded-part release.", ["injection molding", "molten plastic", "mold", "cavity", "clamping system", "solidification", "eject"], "Sơ đồ hóa 5 bước vào sổ tay."),
  makeDay(79, 3, "Unit 9", "Phân từ quá khứ & 18 bộ phận máy ép", "tr. 105", "Học (Adv) + V3 + N & N + V3 phrase (sửa Broken grass → glass). Xem Figure 9.3, nối 18 bộ phận.", ["barrel", "nozzle", "feed hopper", "tie bar", "ejector", "heater band"], "Nhớ 10 bộ phận chính máy ép nhựa."),
  makeDay(80, 3, "Unit 9", "Cấu tạo 3 cụm chính & Khuôn ép", "tr. 106–107", "Làm Task 3, xếp Task 4 (b→a→d→c). Đọc Clamping/Injection/Mold và xem Figure 9.5.", ["sprue", "runner", "mold core", "mold cavity", "ejector pin"], "Đọc đúng 6 bộ phận khuôn trên hình 9.5."),
  makeDay(81, 3, "Unit 9", "Các phương pháp tạo hình nhựa khác", "tr. 108", "Làm Task 5 (4 câu) và Task 6 (14 động từ bị động về Blow molding, Laminating, Extrusion).", ["blow molding", "laminating", "extrusion", "mass production"], "Điền đúng ≥ 11/14 chỗ trống Task 6."),
  makeDay(82, 3, "Unit 9", "Review & Từ vựng Unit 9", "tr. 109–111", "Làm 10 câu trắc nghiệm Review. Ôn bảng VOCABULARY tr. 109–110.", ["disassemble", "assemble", "sufficiently", "toggle"], "Review ≥ 8/10."),
  makeDay(83, 3, "Unit 9", "Luyện dịch Unit 9", "tr. 111", "Dịch bài Crude oil ('black diamond') sang tiếng Việt và bài nhựa tổng hợp sang tiếng Anh.", ["crude oil", "renewable energy", "relay"], "Hoàn thành cả 2 bài dịch tr. 111."),
  makeDay(84, 3, "Unit 9", "Nghỉ nhẹ (20 phút)", "tr. 106", "Nhìn Figure 9.4 nhắc lại 4 bước: Clamping → Injection → Cooling → Ejection.", [], "Thuộc chu trình ép phun cơ bản."),

  makeDay(85, 3, "Unit 10", "Hàn hồ quang: SMAW/MMA & TIG", "tr. 113–114", "Đọc Arc welding, MMA/SMAW, TIG/GTAW. So sánh hình 10.2 & 10.3.", ["arc welding", "electrode", "consumable", "nonconsumable", "shielding gas", "filler rod", "weld pool", "inert gas"], "Phân biệt điện cực SMAW và TIG."),
  makeDay(86, 3, "Unit 10", "Hàn MIG/MAG & Hàn hiện đại", "tr. 114–115", "Đọc MIG/MAG (semi-automatic), hàn ma sát, hàn siêu âm. Làm Task 3 (3 câu).", ["constant voltage", "semi-automatic", "friction welding", "ultrasonic welding"], "Tóm tắt nguyên lý SMAW, TIG, MIG/MAG."),
  makeDay(87, 3, "Unit 10", "So sánh tính từ & Danh từ ghép", "tr. 115–116", "Học quy tắc -er/-est và more/the most; ôn danh từ ghép N + N (butt joint, lap joint...).", ["butt joint", "lap joint", "cleaner", "more difficult"], "Viết 4 câu so sánh 3 phương pháp hàn."),
  makeDay(88, 3, "Unit 10", "Tư thế hàn, Liên kết & Mối hàn", "tr. 116–117", "Đọc Task 5, học qua hình 10.5 & 10.6 (flat/vertical/horizontal/overhead; butt/tee/corner/lap/edge; fillet...).", ["flat", "vertical", "overhead", "horizontal", "fillet weld", "groove weld"], "Che chữ, gọi đúng ≥ 8 loại mối/liên kết."),
  makeDay(89, 3, "Unit 10", "Kỹ thuật hàn tiên tiến (Dịch Anh–Việt)", "tr. 118–119", "Đọc và dịch ADVANCED WELDING TECHNIQUES (friction-stir, laser, plasma, electron-beam, ultrasonic).", ["friction-stir", "electron-beam", "keyhole", "fusion area"], "Hoàn thành bản dịch tr. 118–119."),
  makeDay(90, 3, "Unit 10", "Review & Dịch Việt–Anh Unit 10", "tr. 119, 121", "Làm 10 câu Review (tr. 121). Dịch đoạn Việt–Anh tr. 119.", ["unstable", "adjoining", "rectifier"], "Review ≥ 8/10."),
  makeDay(91, 3, "Unit 10", "Nghỉ nhẹ (20 phút)", "tr. 119–120", "Ôn lại 15 từ vựng hàn thông dụng nhất.", [], "Thuộc cụm thuật ngữ hàn chính."),

  makeDay(92, 3, "Unit 11", "Tổng quan CIM & 3 mức tích hợp", "tr. 123–124", "Đọc Task 2 (lưu ý Task 1 in nhầm Fig 8.1 → Fig 11.1), làm Task 3. Đọc 3 mức Integration.", ["integration", "interchange", "real-time", "error-prone", "enterprise", "efficiency"], "Nêu được CIM là gì và 3 mức tích hợp."),
  makeDay(93, 3, "Unit 11", "CAD/CAPP/CAM, FMS, Task 5 & Dịch", "tr. 124–128", "Đọc phân biệt CAD/CAPP/CAM/FMS. Làm Task 4, xem sơ đồ Task 5 (tr. 126), dịch Việt–Anh (tr. 126), làm 9 câu Review.", ["CAD", "CAPP", "CAM", "FMS", "product flexibility"], "Đúng 7/7 Task 4, dịch tr. 126, Review ≥ 7/9."),
  makeDay(94, 3, "Unit 12", "Gia công truyền thống vs Đặc biệt", "tr. 129", "Đọc Task 2 (4 nhóm: Mechanical, Electrical, Thermal, Chemical). Làm Task 3 (4 câu).", ["workpiece", "shearing stress", "erosion", "abrasive", "ultrasonic machining", "EDM"], "Phân biệt cắt bằng ứng suất trượt vs xói mòn."),
  makeDay(95, 3, "Unit 12", "Cắt bằng tia nước (Water jet cutter)", "tr. 130–131", "Đọc Water jet cutter và trả lời 4 câu Task 4. Ghi nhớ từ khóa HAZ (heat-affected zone).", ["water jet cutter", "HAZ", "grit", "garnet", "tempered glass", "reaming"], "Giải thích được vì sao không sinh HAZ."),
  makeDay(96, 3, "Unit 12", "Gia công tia lửa điện EDM", "tr. 131–132", "Đọc EDM & 4 loại (Die-sinking, Wire EDM, Milling EDM, EDG). Làm Task 5 (ghép A–B).", ["die-sinking", "wire EDM", "spark discharge", "micro-hole", "conductive"], "Đúng 6/6 Task 5."),
  makeDay(97, 3, "Unit 12", "Mòn điện cực, Dịch & Review Unit 12", "tr. 132–136", "Đọc Electrode wear (end wear vs corner wear), điền Task 6. Dịch Việt–Anh (tr. 133). Làm 10 câu Review.", ["electrode wear", "end wear", "corner wear", "roughness", "tolerance"], "Dịch xong tr. 133 & Review ≥ 8/10."),
  makeDay(98, 3, "Unit 12", "Nghỉ nhẹ & Ôn Giai đoạn 3", "tr. 95–136", "Ôn từ khóa 5 Unit (8–12): ăn mòn, ép phun, hàn, CIM/CAD/CAM, EDM/tia nước.", [], "Sẵn sàng sang Giai đoạn 4."),

  // ===== GIAI ĐOẠN 4: UNIT 13 & TỔNG ÔN =====
  makeDay(99, 4, "Unit 13", "Đọc hiểu JD Kỹ sư cơ khí", "tr. 137–139", "Đọc JD Mechanical Engineer (SolidWorks, CAD, FEA, plastic design, PDM). Làm Task 2 (5 câu).", ["requirement", "assembly", "prototyping", "vendor", "experience", "communication", "independently"], "Gạch chân 5 yêu cầu kỹ thuật + 2 kỹ năng mềm."),
  makeDay(100, 4, "Unit 13", "Phân tích CV mẫu (Fiona Weaver)", "tr. 139–140", "Đọc CV mẫu. Làm Task 3, Task 4 và Task 5 (Beginning – Middle – Ending).", ["curriculum vitae", "qualification", "reference", "referee", "objective"], "Nắm quy tắc thứ tự thời gian ngược trong CV."),
  makeDay(101, 4, "Unit 13", "Tự viết CV tiếng Anh bản nháp", "tr. 141", "Làm Task 6 theo 6 lưu ý ở tr. 141 (tối đa 2 trang, bỏ thông tin không liên quan).", ["reverse chronological", "relevant", "achievement"], "Có 1 bản CV tiếng Anh dạng nháp."),
  makeDay(102, 4, "Unit 13", "Phân tích Cover Letter mẫu", "tr. 141–142", "Đọc thư xin việc Fiona Weaver. Làm Task 7.1 (gắn nhãn a–j cho 10 phần).", ["enclose", "recipient", "Yours sincerely", "Yours faithfully"], "Thuộc quy tắc xưng hô trang trọng."),
  makeDay(103, 4, "Unit 13", "Viết Cover Letter theo JD Vina Kraft", "tr. 142–144", "Đọc tin tuyển dụng Vina Kraft (TPM, ISO, Kaizen, supervise contractors). Viết thư 150–200 chữ.", ["modify", "implement", "supervise", "contractor", "negotiable"], "Hoàn thành 1 Cover Letter chuẩn bố cục."),
  makeDay(104, 4, "Unit 13", "Từ vựng tuyển dụng & Rà soát lỗi", "tr. 145–146", "Đọc VOCABULARY tr. 145–146. Kiểm tra lại chính tả, thì động từ trong CV & Cover Letter.", ["applicant", "apprentice", "evaluation", "inspection", "outcome"], "Bản CV + Cover Letter sạch lỗi cơ bản."),
  makeDay(105, 4, "Unit 13", "Luyện nói giới thiệu bản thân (20 phút)", "Ôn nhẹ", "Tập đọc to phần giới thiệu bản thân trong CV trong 1 phút.", [], "Đọc trôi chảy không vấp."),

  makeDay(106, 4, "Tổng ôn", "Tổng ôn Review Unit 1–4", "tr. 11–49", "Làm lại nhanh các câu sai/khó ở phần Review Unit 1, 2, 3, 4.", [], "Nắm vững toàn bộ câu hỏi nền tảng."),
  makeDay(107, 4, "Tổng ôn", "Tổng ôn Review Unit 5–8", "tr. 63–102", "Ôn lại bài lắp ráp ô tô, câu If/Unless, mind map robot, laser và cause–effect.", [], "Phân biệt rõ cause vs effect."),
  makeDay(108, 4, "Tổng ôn", "Tổng ôn Review Unit 9–12", "tr. 110–136", "Làm lại câu Review ép phun nhựa, hàn, CIM/CAD/CAM và EDM/tia nước.", [], "Điểm tự test ≥ 85%."),
  makeDay(109, 4, "Thực chiến", "Đọc 1 Catalog / Datasheet PDF thật", "Bên ngoài", "Tìm 1 datasheet tiếng Anh (máy CNC, robot, ép nhựa hoặc inox) 1–2 trang và đọc bằng cách tìm S–V–O + danh từ ghép.", [], "Đọc hiểu ý chính không cần dịch hết từng từ."),
  makeDay(110, 4, "Thực chiến", "Xem 1–2 video kỹ thuật có phụ đề EN", "YouTube", "Xem 'How injection molding works' hoặc 'TIG vs MIG welding' (5–10p). Ghi lại 5 từ nghe ra được.", [], "Bắt được ≥ 5 từ khóa bằng tai."),
  makeDay(111, 4, "Thực chiến", "Luyện 3 câu phỏng vấn kinh điển", "Phỏng vấn", "Soạn câu trả lời 3–4 câu cho: (1) Tell me about yourself; (2) Software/machines you know; (3) Why our company?", [], "Tự tin trả lời ngắn gọn cả 3 câu."),
  makeDay(112, 4, "Tổng kết", "Nhìn lại hành trình 112 ngày 🎉", "Tổng kết", "Mở lại sổ từ vựng từ Ngày 1 để thấy sự tiến bộ. Đặt mục tiêu tiếp theo (TOEIC / đọc paper / giao tiếp).", [], "Hoàn thành trọn vẹn lộ trình mất gốc!")
];

// Curated vocabulary flashcards pulled accurately from the PDF
window.VOCAB = [
  // Giai đoạn 0
  { id: "v01", unit: "GĐ 0", word: "machine", pos: "n", ipa: "/məˈʃiːn/", vi: "máy, cỗ máy", ex: "Mechanical engineering deals with machines." },
  { id: "v02", unit: "GĐ 0", word: "engine", pos: "n", ipa: "/ˈendʒɪn/", vi: "động cơ", ex: "Automotive engines convert chemical energy into heat." },
  { id: "v03", unit: "GĐ 0", word: "tool", pos: "n", ipa: "/tuːl/", vi: "công cụ, dụng cụ", ex: "High carbon steel is used for cutting tools." },
  { id: "v04", unit: "GĐ 0", word: "bearing", pos: "n", ipa: "/ˈbeərɪŋ/", vi: "ổ đỡ, vòng bi", ex: "Bearings and gears can be made of nylon." },
  { id: "v05", unit: "GĐ 0", word: "shaft", pos: "n", ipa: "/ʃɑːft/", vi: "trục", ex: "Cams are fixed to a rotating shaft." },
  { id: "v06", unit: "GĐ 0", word: "valve", pos: "n", ipa: "/vælv/", vi: "van", ex: "The cam operates the engine valves." },
  { id: "v07", unit: "GĐ 0", word: "spring", pos: "n", ipa: "/sprɪŋ/", vi: "lò xo", ex: "Springs exert more force the more they are stretched." },

  // Unit 1
  { id: "u1_1", unit: "Unit 1", word: "branch", pos: "n", ipa: "/brɑːntʃ/", vi: "nhánh, ngành", ex: "The main branches of engineering are civil, mechanical, electrical and electronic." },
  { id: "u1_2", unit: "Unit 1", word: "deal with", pos: "v phrase", ipa: "/diːl wɪð/", vi: "đề cập đến, xử lý", ex: "Mechanical engineering deals with tools and machines." },
  { id: "u1_3", unit: "Unit 1", word: "be concerned with", pos: "v phrase", ipa: "/kənˈsɜːnd wɪð/", vi: "liên quan đến", ex: "Civil engineering is concerned with bridges and roads." },
  { id: "u1_4", unit: "Unit 1", word: "manufacture", pos: "v, n", ipa: "/ˌmænjuˈfæktʃə(r)/", vi: "sản xuất, chế tạo", ex: "Design and manufacture of tools and machines." },
  { id: "u1_5", unit: "Unit 1", word: "equipment", pos: "n", ipa: "/ɪˈkwɪpmənt/", vi: "trang thiết bị", ex: "High-tech hospital equipment." },
  { id: "u1_6", unit: "Unit 1", word: "maintenance", pos: "n", ipa: "/ˈmeɪntənəns/", vi: "bảo dưỡng, bảo trì", ex: "Installation and maintenance of the equipment." },
  { id: "u1_7", unit: "Unit 1", word: "to compute", pos: "v", ipa: "/kəmˈpjuːt/", vi: "tính toán", ex: "Computers compute complex loads.", note: "Sách tr. 10 ghi nhầm loại từ (n) — đúng là động từ (v)." },
  { id: "u1_8", unit: "Unit 1", word: "distribution", pos: "n", ipa: "/ˌdɪstrɪˈbjuːʃn/", vi: "sự phân phối", ex: "Generation and distribution of electricity." },

  // Unit 2
  { id: "u2_1", unit: "Unit 2", word: "ductile", pos: "adj", ipa: "/ˈdʌktaɪl/", vi: "dẻo, dễ kéo sợi", ex: "Aluminium is light, soft and ductile." },
  { id: "u2_2", unit: "Unit 2", word: "malleable", pos: "adj", ipa: "/ˈmæliəbl/", vi: "dễ dát mỏng, dễ uốn", ex: "Copper is very malleable and highly conductive." },
  { id: "u2_3", unit: "Unit 2", word: "brittle", pos: "adj", ipa: "/ˈbrɪtl/", vi: "giòn, dễ gãy", ex: "Ceramic tools are harder, but more brittle." },
  { id: "u2_4", unit: "Unit 2", word: "stiff", pos: "adj", ipa: "/stɪf/", vi: "cứng vững (khó uốn)", ex: "Acrylic is stiff, hard and clear." },
  { id: "u2_5", unit: "Unit 2", word: "tough", pos: "adj", ipa: "/tʌf/", vi: "dai, bền va đập", ex: "Nylon is hard, tough and wear-resistant." },
  { id: "u2_6", unit: "Unit 2", word: "brass", pos: "n", ipa: "/brɑːs/", vi: "đồng thau (65% Cu, 35% Zn)", ex: "Brass is used for valves and taps." },
  { id: "u2_7", unit: "Unit 2", word: "mild steel", pos: "n", ipa: "/maɪld stiːl/", vi: "thép ít cacbon (0.15–0.3% C)", ex: "Mild steel has low cost and poor corrosion resistance." },
  { id: "u2_8", unit: "Unit 2", word: "thermoplastic", pos: "n", ipa: "/ˌθɜːməʊˈplæstɪk/", vi: "nhựa nhiệt dẻo", ex: "Thermoplastics soften when heated many times." },
  { id: "u2_9", unit: "Unit 2", word: "insulator", pos: "n", ipa: "/ˈɪnsjuleɪtə(r)/", vi: "vật cách điện / nhiệt", ex: "Urea formaldehyde is a good electrical insulator." },
  { id: "u2_10", unit: "Unit 2", word: "tubing", pos: "n", ipa: "/ˈtjuːbɪŋ/", vi: "ống dẫn, hệ thống ống", ex: "Copper is used for electric wiring, PCBs and tubing.", note: "Sách tr. 25 dịch nhầm là 'tuốc-bin' — đúng là 'ống dẫn'!" },
  { id: "u2_11", unit: "Unit 2", word: "to turn", pos: "v", ipa: "/tɜːn/", vi: "tiện (gia công)", ex: "Shafts are turned on a lathe.", note: "Sách ghi 'to lathe' — thực tế dùng 'to turn'." },
  { id: "u2_12", unit: "Unit 2", word: "to quench", pos: "v", ipa: "/kwentʃ/", vi: "tôi (thép)", ex: "Martensitic stainless steels can be quenched." },

  // Unit 3
  { id: "u3_1", unit: "Unit 3", word: "mechanism", pos: "n", ipa: "/ˈmekənɪzəm/", vi: "cơ cấu, máy móc", ex: "Mechanisms deliver the power to do work." },
  { id: "u3_2", unit: "Unit 3", word: "rotary", pos: "adj", ipa: "/ˈrəʊtəri/", vi: "quay", ex: "Wheels and gears involve rotary movement." },
  { id: "u3_3", unit: "Unit 3", word: "oscillate", pos: "v", ipa: "/ˈɒsɪleɪt/", vi: "dao động (qua lại cung)", ex: "The pendulum of a clock oscillates." },
  { id: "u3_4", unit: "Unit 3", word: "linear", pos: "adj", ipa: "/ˈlɪniə(r)/", vi: "thẳng, tịnh tiến", ex: "The linear movement of a paper trimmer." },
  { id: "u3_5", unit: "Unit 3", word: "reciprocate", pos: "v", ipa: "/rɪˈsɪprəkeɪt/", vi: "chuyển động tịnh tiến qua lại", ex: "The piston in a combustion engine reciprocates." },
  { id: "u3_6", unit: "Unit 3", word: "crankshaft", pos: "n", ipa: "/ˈkræŋkʃɑːft/", vi: "trục khuỷu", ex: "A crankshaft converts reciprocating motion into rotary motion." },
  { id: "u3_7", unit: "Unit 3", word: "hindrance", pos: "n", ipa: "/ˈhɪndrəns/", vi: "sự cản trở", ex: "Friction is sometimes a help, but often a hindrance." },
  { id: "u3_8", unit: "Unit 3", word: "convert", pos: "v", ipa: "/kənˈvɜːt/", vi: "chuyển đổi, biến đổi", ex: "A cam converts rotary motion into reciprocating motion." },

  // Unit 4
  { id: "u4_1", unit: "Unit 4", word: "buoyancy", pos: "n", ipa: "/ˈbɔɪənsi/", vi: "lực đẩy nổi, sự nổi", ex: "The buoyancy force acts upwards." },
  { id: "u4_2", unit: "Unit 4", word: "equilibrium", pos: "n", ipa: "/ˌiːkwɪˈlɪbriəm/", vi: "trạng thái cân bằng", ex: "Since the ship is in equilibrium, B equals W." },
  { id: "u4_3", unit: "Unit 4", word: "resultant", pos: "adj, n", ipa: "/rɪˈzʌltənt/", vi: "hợp lực", ex: "The resultant force is zero." },
  { id: "u4_4", unit: "Unit 4", word: "friction", pos: "n", ipa: "/ˈfrɪkʃn/", vi: "lực ma sát", ex: "Friction stops the box sliding down." },
  { id: "u4_5", unit: "Unit 4", word: "magnitude", pos: "n", ipa: "/ˈmæɡnɪtjuːd/", vi: "độ lớn", ex: "Vectors have origins, directions and magnitudes." },
  { id: "u4_6", unit: "Unit 4", word: "torque", pos: "n", ipa: "/tɔːk/", vi: "mô-men xoắn", ex: "Torsion / torque causes twisting." },
  { id: "u4_7", unit: "Unit 4", word: "shear", pos: "n", ipa: "/ʃɪə(r)/", vi: "lực cắt / trượt", ex: "Shearing causes sliding in opposite directions." },
  { id: "u4_8", unit: "Unit 4", word: "calibrate", pos: "v", ipa: "/ˈkælɪbreɪt/", vi: "hiệu chuẩn, chia vạch", ex: "A spring balance is calibrated in newtons." },

  // Unit 5
  { id: "u5_1", unit: "Unit 5", word: "closed loop", pos: "n", ipa: "/kləʊzd luːp/", vi: "hệ thống vòng kín", ex: "Most control systems are closed loops with feedback." },
  { id: "u5_2", unit: "Unit 5", word: "sensor", pos: "n", ipa: "/ˈsensə(r)/", vi: "cảm biến", ex: "The temperature sensor measures water temperature." },
  { id: "u5_3", unit: "Unit 5", word: "solenoid valve", pos: "n", ipa: "/ˈsəʊlənɔɪd vælv/", vi: "van điện từ", ex: "Solenoid valves are opened and closed electrically." },
  { id: "u5_4", unit: "Unit 5", word: "shock absorber", pos: "n", ipa: "/ʃɒk əbˈzɔːbə/", vi: "bộ giảm chấn", ex: "Absorbs the shock of the spinning drum." },
  { id: "u5_5", unit: "Unit 5", word: "tachogenerator", pos: "n", ipa: "/ˌtækəʊˈdʒenəreɪtə/", vi: "máy phát tốc / bộ phát xung", ex: "Monitors the drum speed continuously." },
  { id: "u5_6", unit: "Unit 5", word: "chassis", pos: "n", ipa: "/ˈtʃæsi/", vi: "khung gầm ô tô", ex: "The engine is lowered into the chassis." },
  { id: "u5_7", unit: "Unit 5", word: "diagnose", pos: "v", ipa: "/ˈdaɪəɡnəʊz/", vi: "chẩn đoán (lỗi)", ex: "The control unit is capable of diagnosing faults." },

  // Unit 6
  { id: "u6_1", unit: "Unit 6", word: "manipulator", pos: "n", ipa: "/məˈnɪpjuleɪtə/", vi: "tay máy (robot)", ex: "The manipulator actually does the mechanical work." },
  { id: "u6_2", unit: "Unit 6", word: "anthropomorphic", pos: "adj", ipa: "/ˌænθrəpəˈmɔːfɪk/", vi: "giống hình người", ex: "An anthropomorphic robot arm." },
  { id: "u6_3", unit: "Unit 6", word: "work volume", pos: "n", ipa: "/wɜːk ˈvɒljuːm/", vi: "không gian làm việc", ex: "The work volume of a Cartesian robot is a cube." },
  { id: "u6_4", unit: "Unit 6", word: "degrees of freedom", pos: "n", ipa: "/dɪˈɡriːz əv ˈfriːdəm/", vi: "bậc tự do (DOF)", ex: "Needs at least three degrees of freedom." },
  { id: "u6_5", unit: "Unit 6", word: "hydraulic", pos: "adj", ipa: "/haɪˈdrɔːlɪk/", vi: "thủy lực", ex: "Heavy-duty hydraulic machines use a compressor." },
  { id: "u6_6", unit: "Unit 6", word: "pneumatic", pos: "adj", ipa: "/njuːˈmætɪk/", vi: "khí nén", ex: "Pneumatic actuators run on compressed air." },
  { id: "u6_7", unit: "Unit 6", word: "stepper motor", pos: "n", ipa: "/ˈstepə ˈməʊtə/", vi: "động cơ bước", ex: "Triggered by pulses from a computer." },
  { id: "u6_8", unit: "Unit 6", word: "accuracy", pos: "n", ipa: "/ˈækjʊrəsi/", vi: "độ chính xác", ex: "Accuracy is within 3% to 5% of the last step." },

  // Unit 7
  { id: "u7_1", unit: "Unit 7", word: "amplify", pos: "v", ipa: "/ˈæmplɪfaɪ/", vi: "khuếch đại", ex: "Lasers amplify light and produce intense beams." },
  { id: "u7_2", unit: "Unit 7", word: "vaporize", pos: "v", ipa: "/ˈveɪpəraɪz/", vi: "làm bốc hơi", ex: "Laser beams can heat, melt or vaporize material." },
  { id: "u7_3", unit: "Unit 7", word: "align", pos: "v", ipa: "/əˈlaɪn/", vi: "căn chỉnh, định hướng", ex: "Used to measure and align structures." },
  { id: "u7_4", unit: "Unit 7", word: "photon", pos: "n", ipa: "/ˈfəʊtɒn/", vi: "quang tử (hạt ánh sáng)", ex: "Photons travel at the speed of light inside the crystal." },
  { id: "u7_5", unit: "Unit 7", word: "emit", pos: "v", ipa: "/ɪˈmɪt/", vi: "phát ra", ex: "The atom returns to its original state and emits new photons." },
  { id: "u7_6", unit: "Unit 7", word: "extruder", pos: "n", ipa: "/ɪkˈstruːdə/", vi: "máy ép đùn", ex: "An extruder forms continuous plastic pipes." },

  // Unit 8
  { id: "u8_1", unit: "Unit 8", word: "corrosion", pos: "n", ipa: "/kəˈrəʊʒn/", vi: "sự ăn mòn", ex: "Corrosion is a common cause of failure." },
  { id: "u8_2", unit: "Unit 8", word: "deterioration", pos: "n", ipa: "/dɪˌtɪəriəˈreɪʃn/", vi: "sự suy giảm, xuống cấp", ex: "Deterioration in physical properties." },
  { id: "u8_3", unit: "Unit 8", word: "impurity", pos: "n", ipa: "/ɪmˈpjʊərəti/", vi: "tạp chất", ex: "Corrosion becomes worse when impurities are present." },
  { id: "u8_4", unit: "Unit 8", word: "humidity", pos: "n", ipa: "/hjuːˈmɪdəti/", vi: "độ ẩm", ex: "High humidity accelerates rusting." },
  { id: "u8_5", unit: "Unit 8", word: "adherent film", pos: "n", ipa: "/ədˈhɪərənt fɪlm/", vi: "lớp màng bám dính", ex: "A tough adherent film of oxide protects aluminium." },
  { id: "u8_6", unit: "Unit 8", word: "result in", pos: "v phrase", ipa: "/rɪˈzʌlt ɪn/", vi: "gây ra, dẫn đến", ex: "Rusting results in a decrease in cross-section." },
  { id: "u8_7", unit: "Unit 8", word: "result from", pos: "v phrase", ipa: "/rɪˈzʌlt frɒm/", vi: "bắt nguồn từ, do", ex: "Loss of strength results from corrosion." },

  // Unit 9
  { id: "u9_1", unit: "Unit 9", word: "injection molding", pos: "n", ipa: "/ɪnˈdʒekʃn ˈməʊldɪŋ/", vi: "ép phun nhựa", ex: "The most common method of producing plastic parts." },
  { id: "u9_2", unit: "Unit 9", word: "cavity", pos: "n", ipa: "/ˈkævəti/", vi: "lòng khuôn", ex: "A mold cavity is the space where plastic forms the part." },
  { id: "u9_3", unit: "Unit 9", word: "solidification", pos: "n", ipa: "/səˌlɪdɪfɪˈkeɪʃn/", vi: "sự đông đặc, hóa rắn", ex: "Solidification begins on the mold's cavity wall." },
  { id: "u9_4", unit: "Unit 9", word: "sprue", pos: "n", ipa: "/spruː/", vi: "cuống phun", ex: "Molten plastic enters through the sprue bushing." },
  { id: "u9_5", unit: "Unit 9", word: "nozzle", pos: "n", ipa: "/ˈnɒzl/", vi: "vòi phun, miệng phun", ex: "Connects the barrel to the mold sprue." },
  { id: "u9_6", unit: "Unit 9", word: "clamping system", pos: "n", ipa: "/ˈklæmpɪŋ ˈsɪstəm/", vi: "cụm kẹp khuôn", ex: "Holds the mold closed under full pressure." },
  { id: "u9_7", unit: "Unit 9", word: "broken glass", pos: "n", ipa: "/ˈbrəʊkən ɡlɑːs/", vi: "kính vỡ", ex: "Past participle example.", note: "Sách tr. 105 in nhầm thành 'Broken grass'." },

  // Unit 10
  { id: "u10_1", unit: "Unit 10", word: "arc welding", pos: "n", ipa: "/ɑːk ˈweldɪŋ/", vi: "hàn hồ quang", ex: "Joining two metallic pieces using an electric arc." },
  { id: "u10_2", unit: "Unit 10", word: "electrode", pos: "n", ipa: "/ɪˈlektrəʊd/", vi: "điện cực", ex: "TIG uses a nonconsumable tungsten electrode." },
  { id: "u10_3", unit: "Unit 10", word: "inert", pos: "adj", ipa: "/ɪˈnɜːt/", vi: "trơ (khí trơ)", ex: "Tungsten Inert Gas (TIG) welding." },
  { id: "u10_4", unit: "Unit 10", word: "butt joint", pos: "n", ipa: "/bʌt dʒɔɪnt/", vi: "liên kết giáp mối", ex: "Butt, tee, corner, lap and edge joints." },
  { id: "u10_5", unit: "Unit 10", word: "fillet weld", pos: "n", ipa: "/ˈfɪlɪt weld/", vi: "mối hàn góc", ex: "A T-connection can be made with a double fillet weld." },
  { id: "u10_6", unit: "Unit 10", word: "weld pool", pos: "n", ipa: "/weld puːl/", vi: "vũng hàn nóng chảy", ex: "Molten metal transfers into the weld pool." },

  // Unit 11
  { id: "u11_1", unit: "Unit 11", word: "integration", pos: "n", ipa: "/ˌɪntɪˈɡreɪʃn/", vi: "sự tích hợp", ex: "Integration is the key technology of CIM." },
  { id: "u11_2", unit: "Unit 11", word: "error-prone", pos: "adj", ipa: "/ˈerə prəʊn/", vi: "dễ xảy ra lỗi", ex: "Computer integration makes manufacturing less error-prone." },
  { id: "u11_3", unit: "Unit 11", word: "CAPP", pos: "abbr", ipa: "Computer Aided Process Planning", vi: "Lập quy trình công nghệ nhờ máy tính", ex: "CAPP acts as a bridge between design (CAD) and manufacturing (CAM)." },
  { id: "u11_4", unit: "Unit 11", word: "FMS", pos: "abbr", ipa: "Flexible Manufacturing System", vi: "Hệ thống sản xuất linh hoạt", ex: "Parts move automatically from machine to machine." },

  // Unit 12
  { id: "u12_1", unit: "Unit 12", word: "workpiece", pos: "n", ipa: "/ˈwɜːkpiːs/", vi: "phôi, chi tiết gia công", ex: "Remove material from the workpiece." },
  { id: "u12_2", unit: "Unit 12", word: "erosion", pos: "n", ipa: "/ɪˈrəʊʒn/", vi: "sự xói mòn", ex: "Abrasive water jet removes material by erosion." },
  { id: "u12_3", unit: "Unit 12", word: "HAZ", pos: "abbr", ipa: "Heat-Affected Zone", vi: "Vùng ảnh hưởng nhiệt", ex: "Water jet cutting produces no heat-affected zone." },
  { id: "u12_4", unit: "Unit 12", word: "electrode wear", pos: "n", ipa: "/ɪˈlektrəʊd weə/", vi: "mòn điện cực", ex: "Corner wear is usually greater than end wear." },
  { id: "u12_5", unit: "Unit 12", word: "roughness", pos: "n", ipa: "/ˈrʌfnəs/", vi: "độ nhám bề mặt", ex: "Special machining improves surface roughness." },

  // Unit 13
  { id: "u13_1", unit: "Unit 13", word: "requirement", pos: "n", ipa: "/rɪˈkwaɪəmənt/", vi: "yêu cầu tuyển dụng", ex: "Strong SolidWorks experience is a key requirement." },
  { id: "u13_2", unit: "Unit 13", word: "prototyping", pos: "n", ipa: "/ˈprəʊtətaɪpɪŋ/", vi: "tạo nguyên mẫu", ex: "Utilization of in-house prototyping methods." },
  { id: "u13_3", unit: "Unit 13", word: "enclose", pos: "v", ipa: "/ɪnˈkləʊz/", vi: "đính kèm (thư/CV)", ex: "I enclose my CV with the names of two referees." },
  { id: "u13_4", unit: "Unit 13", word: "vendor", pos: "n", ipa: "/ˈvendə(r)/", vi: "nhà cung cấp, đối tác bán", ex: "Experience meeting with vendors and suppliers." },
  { id: "u13_5", unit: "Unit 13", word: "qualification", pos: "n", ipa: "/ˌkwɒlɪfɪˈkeɪʃn/", vi: "bằng cấp, năng lực chuyên môn", ex: "What is her highest educational qualification?" }
];

window.GRAMMAR_CARDS = [
  { title: "1. Trật tự câu cơ bản (S – V – O)", unit: "GĐ 0", formula: "S (Chủ ngữ) + V (Động từ) + O (Tân ngữ)", ex: "A crankshaft converts reciprocating motion.", tip: "Gặp câu dài 25 chữ: gạch dưới V chính trước, sau đó mới đọc cụm phụ." },
  { title: "2. Danh từ ghép (Noun + Noun)", unit: "GĐ 0 & U10", formula: "N1 (bổ nghĩa) + N2 (chính) → dịch N2 trước", ex: "temperature sensor = cảm biến nhiệt độ | butt joint = mối hàn giáp mối", tip: "Đọc từ phải sang trái để không bị ngược nghĩa." },
  { title: "3. Mô tả lĩnh vực kỹ thuật", unit: "Unit 1", formula: "deal with / be concerned with + N", ex: "Mechanical engineering deals with machines.", tip: "Còn có thể đảo: Machines are the concern of mechanical engineers." },
  { title: "4. Định nghĩa vật liệu & Công dụng", unit: "Unit 2", formula: "be made of | be used to + V0 | be used for + V-ing", ex: "Aluminium is a light metal which is used to make aircraft.", tip: "Dùng which để nối 2 câu mô tả cùng 1 vật liệu." },
  { title: "5. Câu bị động (Passive Voice)", unit: "Unit 3 & U4", formula: "am/is/are + V3/ed  |  can/must + be + V3/ed", ex: "The rotary motion is converted into reciprocating motion by a cam.", tip: "Chiếm >50% câu mô tả quy trình trong giáo trình cơ khí." },
  { title: "6. Liên kết ý (Cause/Effect/Contrast)", unit: "Unit 3", formula: "because/since + mệnh đề | due to/because of + N | therefore | however", ex: "ABS is tough; therefore, it is used for safety helmets.", tip: "Phân biệt rõ từ theo sau bởi Mệnh đề (S+V) vs Cụm danh từ." },
  { title: "7. 3 cấu trúc với 'It is...'", unit: "Unit 4", formula: "It is + Adj + to V | It is + N + that | It is + V3 + that", ex: "It is vital to follow safety regulations.", tip: "Dùng để giữ văn phong khách quan, khoa học." },
  { title: "8. Điều kiện & Khả năng (If/Unless)", unit: "Unit 5", formula: "Unless = If ... not | prevent X from V-ing | enable X to V0", ex: "Unless the door is closed, the machine cannot start.", tip: "Chú ý giới từ đi kèm: capable OF, prevent FROM, allow TO." },
  { title: "9. Nguyên nhân – Kết quả (2 chiều)", unit: "Unit 8", formula: "Cause → result in / bring about → Effect\nEffect ← result from / stem from ← Cause", ex: "Rusting results in a decrease in cross-section.", tip: "Không bao giờ nhầm 'result in' (gây ra) với 'result from' (do bởi)!" },
  { title: "10. Cụm Phân từ quá khứ & Trình tự", unit: "Unit 7 & U9", formula: "(Adv) + V3 + N  |  First → Then → Next → Finally", ex: "newly developed equipment | parts made of plastic", tip: "'parts made of plastic' = dạng rút gọn của 'parts which are made of plastic'." }
];

window.AUDIT_FIXES = [
  { title: "Unit 2 (Ngày 35) — Bổ sung bài dịch tr. 28", desc: "Thêm đoạn CUTTING TOOL MATERIALS (SME) và bài dịch Việt–Anh 'Khoa học vật liệu...' bị sót trong bản nháp đầu." },
  { title: "Unit 5 (Ngày 55–56) — Bổ sung Task 4, 6 & dịch Việt–Anh", desc: "Bổ sung Task 4 (hậu tố tính từ, tr. 66), Task 6 (adj/adv dệt may, tr. 67) và bài dịch Việt–Anh máy giặt tr. 68." },
  { title: "Unit 6 (Ngày 62) — Bổ sung đoạn 3 & dịch Việt–Anh", desc: "Bổ sung đầy đủ 3 đoạn bài Robotics (II) và phần III/ Translate into English tr. 83." },
  { title: "Unit 7 (Ngày 68) — Bổ sung dịch Việt–Anh Laser", desc: "Thêm đoạn dịch thông số laser rắn/khí (YAG, Ruby, He-Ne, Argon, CO2) ở tr. 92." },
  { title: "Unit 11 (Ngày 93) — Bổ sung Task 5 & dịch CIM", desc: "Thêm Task 5 (sơ đồ CIM concept) và đoạn dịch Việt–Anh ở tr. 126." },
  { title: "Unit 12 (Ngày 97) — Bổ sung dịch Việt–Anh EDM", desc: "Thêm bài dịch Việt–Anh 'Các phương pháp gia công đặc biệt như EDM...' ở tr. 133." }
];

window.ERRATA = [
  { loc: "Unit 1, tr. 10", wrong: "to compute (n)", right: "to compute là động từ (v) — tính toán." },
  { loc: "Unit 2, tr. 23", wrong: "to lathe (to turn)", right: "Tiếng Anh kỹ thuật thực tế dùng động từ to turn (tiện)." },
  { loc: "Unit 2, tr. 25", wrong: "tubing = tuốc-bin", right: "tubing = ống dẫn / hệ thống ống (turbine mới là tuốc-bin)." },
  { loc: "Unit 5, tr. 56 (Task 5 Q3)", wrong: "Fig 6.3", right: "Lỗi đánh số hình — đúng là Fig 5.3." },
  { loc: "Unit 5, tr. 62 (Task 12)", wrong: "Đề bảo tìm và sửa lỗi sai", right: "Phần lớn 8 câu đều đã đúng ngữ pháp; nên đọc để ghi nhớ cấu trúc." },
  { loc: "Unit 8, tr. 95 (Task 1)", wrong: "b và n đều ghi 'hợp chất'", right: "In lặp nghĩa — impurity phải là 'tạp chất'." },
  { loc: "Unit 9, tr. 105", wrong: "Broken grass", right: "Lỗi đánh máy — đúng là Broken glass (kính vỡ)." },
  { loc: "Unit 11, tr. 123 (Task 1)", wrong: "Fig. 8.1", right: "Lỗi đánh số hình — đúng là Figure 11.1." }
];

// Quiz questions pulled directly from the textbook's Review sections (Units 1–12)
window.QUIZ_BANK = [
  { unit: "Unit 1", q: "Engineering, which is about putting ______ into action, is largely a practical activity.", opts: ["generation", "distributions", "ideas", "equipment"], ans: 2, exp: "Unit 1, tr. 5 & 11: 'It is about putting ideas into action.'" },
  { unit: "Unit 1", q: "______ is concerned with making bridges, roads, airports, etc.", opts: ["Mechanical engineering", "Electrical engineering", "Electronic engineering", "Civil engineering"], ans: 3, exp: "Civil engineering = Kỹ thuật xây dựng dân dụng/cầu đường." },
  { unit: "Unit 1", q: "Mechanical engineering ______ with design and manufacture of tools and machines.", opts: ["concerned", "is", "is concern", "deals"], ans: 3, exp: "Cấu trúc đúng: deal with (số ít → deals with) hoặc be concerned with." },
  { unit: "Unit 1", q: "Two branches including both mechanical and electrical engineers are mining and medical engineering. ______ deals with mines, ______ with hospital equipment.", opts: ["The former / the latter", "A former / a latter", "The latter / the former", "A latter / a former"], ans: 0, exp: "The former = cái nhắc trước (mining); the latter = cái nhắc sau (medical)." },

  { unit: "Unit 2", q: "Aluminium, which is a light, ______ and ductile metal, is used to make aircraft and foil.", opts: ["tough", "soft", "clear", "hard"], ans: 1, exp: "Bảng vật liệu tr. 16: Aluminium is light, soft, ductile, highly conductive." },
  { unit: "Unit 2", q: "Epoxy, polyester resin and urea formaldehyde are called ______.", opts: ["thermosetting plastics", "thermoplastics", "carbon steel", "power tools"], ans: 0, exp: "Unit 2, tr. 17: Đây là 3 loại nhựa nhiệt rắn (thermosetting plastics)." },
  { unit: "Unit 2", q: "Mild steel is a metal which contains iron and ______ carbon.", opts: ["0.3% to 4.5%", "0.7% to 1.4%", "0.15% to 0.3%", "0.15% to 0.35%"], ans: 2, exp: "Thép ít cacbon (mild steel) có 0.15% – 0.3% C; thép cacbon cao có 0.7% – 1.4% C." },
  { unit: "Unit 2", q: "Aluminium ______ to make aircraft is light, soft, and ductile.", opts: ["is used", "uses", "which used", "used"], ans: 3, exp: "Rút gọn mệnh đề quan hệ bị động: 'which is used' → 'used' (động từ chính của câu là 'is')." },

  { unit: "Unit 3", q: "A ______ converts the reciprocating motion of a piston into rotary motion.", opts: ["cam", "crankshaft", "driveshaft", "piston"], ans: 1, exp: "Trục khuỷu (crankshaft) đổi chuyển động tịnh tiến qua lại của pít-tông thành chuyển động quay." },
  { unit: "Unit 3", q: "Oscillating means ______.", opts: ["swing backwards and forwards", "moving up and down", "going around and around", "going in a line"], ans: 0, exp: "Unit 3, tr. 30 & 39: Con lắc đồng hồ dao động qua lại (oscillates)." },
  { unit: "Unit 3", q: "Friction is sometimes a help but it is often a ______.", opts: ["force", "gravity", "buoyancy", "hindrance"], ans: 3, exp: "hindrance = sự cản trở (trái nghĩa với help)." },
  { unit: "Unit 3", q: "The foot pump is a class 2 lever since the load is between the effort and the ______.", opts: ["fulcrum", "cam", "crankshaft", "lever"], ans: 0, exp: "fulcrum = điểm tựa của đòn bẩy." },

  { unit: "Unit 6", q: "The ______ does the mechanical work. It can be anthropomorphic.", opts: ["manipulator", "power supply", "degrees of freedom", "controller"], ans: 0, exp: "Unit 6, tr. 72: Tay máy (manipulator) trực tiếp thực hiện công cơ học." },
  { unit: "Unit 6", q: "______ is the simplest type of manipulator. Its three degrees of freedom are all linear.", opts: ["Cylindrical manipulator", "Spherical manipulator", "Cartesian manipulator", "Joint manipulator"], ans: 2, exp: "Cartesian (hoặc rectilinear) có 3 bậc tự do tịnh tiến vuông góc, work volume hình lập phương." },
  { unit: "Unit 6", q: "______ has one rotational and two linear degrees of freedom.", opts: ["Cylindrical manipulator", "Spherical manipulator", "Cartesian manipulator", "Joint manipulator"], ans: 0, exp: "Unit 6, tr. 74: Tay máy trụ (Cylindrical) có 1 quay + 2 tịnh tiến." },

  { unit: "Unit 7", q: "Laser light can carry ______ information channels than microwaves because of its high frequency.", opts: ["less", "more", "little", "small"], ans: 1, exp: "So sánh hơn với 'than': more information channels than microwaves." },

  { unit: "Unit 8", q: "Which one does NOT have the meaning of 'corrode'?", opts: ["oxidize", "rust", "stain", "wear"], ans: 3, exp: "wear là mài mòn cơ học; corrode liên quan đến ăn mòn hóa học/điện hóa." },
  { unit: "Unit 8", q: "Austenitic stainless steels have ______ crystalline structure.", opts: ["face-centered cubic", "body-centered cubic", "hexagon", "tetragonal"], ans: 0, exp: "Unit 8, tr. 100: Austenitic có cấu trúc lập phương tâm mặt (FCC)." },
  { unit: "Unit 8", q: "The strength of duplex stainless steels is roughly twice the strength of austenitic stainless steels. 'twice' means:", opts: ["the same as", "150%", "two times", "three times"], ans: 2, exp: "twice = two times (gấp đôi)." },

  { unit: "Unit 9", q: "______ is the space inside a mold where the plastic forms the product.", opts: ["cavity", "clamping unit", "mold", "heat exchanger"], ans: 0, exp: "cavity = lòng khuôn." },
  { unit: "Unit 9", q: "Bottles are made by ______, where air is blown into molten plastic inside a hollow mold.", opts: ["injection molding", "blow molding", "extrusion", "production"], ans: 1, exp: "blow molding = ép thổi (dùng chế tạo chai lọ rỗng)." },

  { unit: "Unit 10", q: "______ welding is a flat arc process (constant voltage process).", opts: ["SMAW", "Arc", "MIG", "All are correct"], ans: 2, exp: "Unit 10, tr. 114: MIG/MAG là quá trình hồ quang bằng (điện áp không đổi)." },
  { unit: "Unit 10", q: "Four basic welding positions are ______, vertical (V), overhead (OH), and horizontal (H).", opts: ["flat", "upper", "under", "All are incorrect"], ans: 0, exp: "flat = hàn bằng (dễ và nhanh nhất)." },

  { unit: "Unit 11", q: "______ is a process that uses computers to assist in the creation, modification, analysis, or optimization of a product design.", opts: ["CAPP", "CAM", "FMS", "CAD"], ans: 3, exp: "CAD = Computer Aided Design (thiết kế nhờ máy tính)." },

  { unit: "Unit 12", q: "EDM cannot machine ______ materials.", opts: ["plastic", "nylon", "acrylic", "All are correct"], ans: 3, exp: "EDM bắt buộc phôi phải dẫn điện (conductive), nên không gia công được nhựa/nylon/acrylic." },
  { unit: "Unit 12", q: "Electrode wear ratio changes ______ 'the combination of electrode and workpiece material' and 'the duration of the spark'.", opts: ["result", "because", "thus", "due to"], ans: 3, exp: "Sau chỗ trống là cụm danh từ nên phải dùng 'due to'." }
];

// ===== DỮ LIỆU LUYỆN NGHE (DICTATION) & NÓI (SHADOWING) THEO GIÁO TRÌNH =====
window.LS_LESSONS = [
  { id: "ls_01", unit: "GĐ 0", en: "Mechanical engineering deals with tools and machines.", vi: "Kỹ thuật cơ khí liên quan đến dụng cụ và máy móc.", tip: "Nhấn mạnh 'deals with' (/diːlz wɪð/), bật âm cuối /z/ ở tools và machines." },
  { id: "ls_02", unit: "GĐ 0", en: "Aluminium is a light metal which is used to make aircraft.", vi: "Nhôm là một kim loại nhẹ được dùng để chế tạo máy bay.", tip: "Nối âm 'light metal', đọc rõ âm /t/ ở aircraft." },
  { id: "ls_03", unit: "GĐ 0", en: "Machines are designed and manufactured by engineers.", vi: "Máy móc được thiết kế và chế tạo bởi các kỹ sư.", tip: "Câu bị động: chú ý đuôi -ed (/d/) ở designed và manufactured." },

  { id: "ls_04", unit: "Unit 1", en: "Engineering is largely a practical activity about putting ideas into action.", vi: "Kỹ thuật phần lớn là hoạt động thực tiễn nhằm đưa ý tưởng vào hành động.", tip: "Cụm 'putting ideas into action' đọc liền mạch." },
  { id: "ls_05", unit: "Unit 1", en: "Civil engineering is concerned with making bridges, roads, and airports.", vi: "Kỹ thuật xây dựng liên quan đến việc làm cầu, đường và sân bay.", tip: "Chú ý số nhiều bridges (/ˈbrɪdʒɪz/), roads, airports." },
  { id: "ls_06", unit: "Unit 1", en: "Electrical engineers are concerned with the production and distribution of electricity.", vi: "Kỹ sư điện quan tâm đến việc sản xuất và phân phối điện năng.", tip: "Trọng âm: pro-DUC-tion, dis-tri-BU-tion, e-lec-TRI-ci-ty." },

  { id: "ls_07", unit: "Unit 2", en: "Copper is very malleable, tough, ductile, and highly conductive.", vi: "Đồng đỏ rất dễ dát mỏng, dai, dẻo và dẫn điện cao.", tip: "Đọc tách rõ từng tính từ liệt kê: malleable, tough, ductile." },
  { id: "ls_08", unit: "Unit 2", en: "Thermoplastics soften when heated many times, while thermosetting plastics set hard.", vi: "Nhựa nhiệt dẻo mềm ra khi nung nhiều lần, còn nhựa nhiệt rắn đóng cứng lại.", tip: "Phân biệt rõ 'thermoplastics' và 'thermosetting plastics'." },
  { id: "ls_09", unit: "Unit 2", en: "Ceramic cutting tools are harder and more heat-resistant than carbides, but more brittle.", vi: "Dụng cụ cắt bằng gốm cứng hơn và chịu nhiệt tốt hơn hợp kim cứng, nhưng giòn hơn.", tip: "Nhấn vào các cặp so sánh: harder, more heat-resistant, more brittle." },

  { id: "ls_10", unit: "Unit 3", en: "The piston in a combustion engine reciprocates inside the cylinder.", vi: "Pít-tông trong động cơ đốt trong chuyển động tịnh tiến qua lại bên trong xi-lanh.", tip: "Trọng âm: re-CI-pro-cates (/rɪˈsɪprəkeɪts/)." },
  { id: "ls_11", unit: "Unit 3", en: "A crankshaft converts the reciprocating motion of a piston into rotary motion.", vi: "Trục khuỷu biến đổi chuyển động tịnh tiến của pít-tông thành chuyển động quay.", tip: "Chú ý cụm 'converts A into B'." },
  { id: "ls_12", unit: "Unit 3", en: "Friction is sometimes a help, but it is often a hindrance in an engine.", vi: "Ma sát đôi khi có ích, nhưng thường là một sự cản trở trong động cơ.", tip: "hindrance (/ˈhɪndrəns/) đọc 2 âm tiết." },

  { id: "ls_13", unit: "Unit 4", en: "Mass is measured in kilograms, whereas weight, being a force, is measured in newtons.", vi: "Khối lượng đo bằng kilôgam, trong khi trọng lượng là một lực nên đo bằng niutơn.", tip: "Ngắt nhịp nhẹ ở dấu phẩy quanh 'being a force'." },
  { id: "ls_14", unit: "Unit 4", en: "Springs exert more force the more they are stretched.", vi: "Lò xo tác dụng lực càng lớn khi chúng càng bị kéo giãn.", tip: "exert (/ɪɡˈzɜːt/) có âm /ɡz/ ở giữa." },
  { id: "ls_15", unit: "Unit 4", en: "It is vital to follow safety regulations when operating this machine.", vi: "Việc tuân thủ các quy định an toàn khi vận hành máy này là thiết yếu.", tip: "Cấu trúc nhấn mạnh: It is vital to..." },

  { id: "ls_16", unit: "Unit 5", en: "Most control systems are closed loops because they have constant feedback.", vi: "Hầu hết hệ thống điều khiển là vòng kín vì chúng có phản hồi liên tục.", tip: "closed loops (/kləʊzd luːps/)." },
  { id: "ls_17", unit: "Unit 5", en: "Unless the door is fully closed and locked, the washing machine cannot start.", vi: "Trừ khi cửa được đóng chặt và khóa, máy giặt sẽ không thể khởi động.", tip: "Nhấn mạnh 'Unless' (= If not)." },
  { id: "ls_18", unit: "Unit 5", en: "The pressure sensor keeps the control unit informed of the rising water level.", vi: "Cảm biến áp suất luôn thông báo cho bộ điều khiển về mực nước đang dâng.", tip: "Cấu trúc: keep + O + informed." },

  { id: "ls_19", unit: "Unit 6", en: "The manipulator actually does the mechanical work and resembles a human arm.", vi: "Tay máy trực tiếp thực hiện công cơ học và giống với cánh tay người.", tip: "manipulator (/məˈnɪpjuleɪtə/), resembles (/rɪˈzemblz/)." },
  { id: "ls_20", unit: "Unit 6", en: "In order to achieve flexibility, a robot needs at least three degrees of freedom.", vi: "Để đạt được sự linh hoạt, robot cần ít nhất ba bậc tự do.", tip: "flexibility (/ˌfleksəˈbɪləti/)." },
  { id: "ls_21", unit: "Unit 6", en: "Stepper motors run in a series of measured steps triggered by computer pulses.", vi: "Động cơ bước chạy theo chuỗi bước xác định được kích bởi xung máy tính.", tip: "pulses (/ˈpʌlsɪz/) kết thúc bằng âm /ɪz/." },

  { id: "ls_22", unit: "Unit 7", en: "Lasers produce beams of light which are very intense, directional, and pure in color.", vi: "Laser tạo ra các chùm sáng rất mạnh, định hướng cao và thuần sắc.", tip: "directional (/daɪˈrekʃənl/)." },
  { id: "ls_23", unit: "Unit 7", en: "First, the plastic granules are mixed and placed in the hopper.", vi: "Đầu tiên, các hạt nhựa được trộn và đưa vào phễu cấp liệu.", tip: "Từ chỉ trình tự: First, ..." },

  { id: "ls_24", unit: "Unit 8", en: "Corrosion becomes much worse when impurities are present in damp conditions.", vi: "Sự ăn mòn trở nên tệ hơn nhiều khi có tạp chất trong điều kiện ẩm ướt.", tip: "impurities (/ɪmˈpjʊərətiz/)." },
  { id: "ls_25", unit: "Unit 8", en: "Rusting not only changes the appearance of steel but also reduces its cross-section.", vi: "Gỉ sét không chỉ làm thay đổi bề ngoài thép mà còn làm giảm tiết diện của nó.", tip: "Cặp từ nối: not only ... but also ..." },

  { id: "ls_26", unit: "Unit 9", en: "An injection molding machine has three basic components: the injection unit, the mold, and the clamping system.", vi: "Máy ép phun nhựa có ba cụm cơ bản: cụm phun, khuôn và cụm kẹp.", tip: "Ngắt nhịp rõ ở dấu hai chấm và các dấu phẩy." },
  { id: "ls_27", unit: "Unit 9", en: "Upon cooling and solidification, the molded part is ejected from the cavity.", vi: "Sau khi làm nguội và đông đặc, chi tiết đúc được đẩy ra khỏi lòng khuôn.", tip: "solidification (/səˌlɪdɪfɪˈkeɪʃn/)." },

  { id: "ls_28", unit: "Unit 10", en: "In tungsten inert gas welding, the electrode is not consumed during the process.", vi: "Trong hàn TIG, điện cực không bị tiêu hao trong suốt quá trình hàn.", tip: "tungsten (/ˈtʌŋstən/), consumed (/kənˈsjuːmd/)." },
  { id: "ls_29", unit: "Unit 10", en: "Welding in the flat position is much faster and easier than any other position.", vi: "Hàn ở tư thế bằng nhanh hơn và dễ hơn nhiều so với các tư thế khác.", tip: "Nhấn vào so sánh: much faster and easier." },

  { id: "ls_30", unit: "Unit 11", en: "Computer-integrated manufacturing uses computers to control the entire production process.", vi: "Sản xuất tích hợp máy tính sử dụng máy tính để điều khiển toàn bộ quá trình sản xuất.", tip: "entire (/ɪnˈtaɪə/)." },
  { id: "ls_31", unit: "Unit 12", en: "The main benefit of water jet cutting is that there is no heat-affected zone.", vi: "Lợi ích chính của cắt tia nước là không tạo ra vùng ảnh hưởng nhiệt.", tip: "heat-affected zone (HAZ)." },
  { id: "ls_32", unit: "Unit 13", en: "I am writing to apply for the position of Mechanical Engineer with strong SolidWorks experience.", vi: "Tôi viết thư này để ứng tuyển vị trí Kỹ sư Cơ khí với kinh nghiệm vững về SolidWorks.", tip: "Câu mở đầu chuẩn cho Cover Letter xin việc." }
];

// ===== DỮ LIỆU LUYỆN ĐỌC HIỂU & VIẾT / DỊCH KỸ THUẬT =====
window.RW_LABS = [
  {
    id: "rw_01",
    unit: "Unit 1",
    title: "Đọc hiểu & Dịch: Các nhánh Kỹ thuật",
    readingEn: "Mechanical engineering deals with the design and manufacture of tools and machines. It includes marine, automobile, aeronautical, heating and ventilating, and others. Mining and medical engineering belong partly to mechanical and partly to electrical.",
    readingVi: "Kỹ thuật cơ khí liên quan đến việc thiết kế và chế tạo dụng cụ, máy móc. Ngành này bao gồm hàng hải, ô tô, hàng không, nhiệt-thông gió và các lĩnh vực khác. Kỹ thuật khai mỏ và kỹ thuật y sinh vừa thuộc một phần cơ khí, vừa thuộc một phần điện.",
    writingPrompt: "Dịch sang tiếng Anh: \"Cơ điện tử là sự kết hợp giữa cơ khí và điện tử.\"",
    writingHint: "Gợi ý: Mechatronics | combination of | mechanics and electronics.",
    writingModel: "Mechatronics is the combination of mechanics and electronics.",
    writingNote: "Đây là câu định nghĩa trích từ bài đọc tr. 13. Chú ý 'Mechatronics' luôn có 's' nhưng chia động từ số ít 'is'."
  },
  {
    id: "rw_02",
    unit: "Unit 2",
    title: "Đọc hiểu & Viết: Định nghĩa vật liệu",
    readingEn: "There are two types of plastics: Thermoplastic, which softens when heated many times, and thermosetting plastic, which sets hard and does not alter if heated again. Nylon, which is self-lubricating, is used where silent, friction-free operation is required.",
    readingVi: "Có hai loại nhựa: Nhựa nhiệt dẻo mềm ra khi được gia nhiệt nhiều lần, và nhựa nhiệt rắn đóng cứng lại và không biến đổi nếu gia nhiệt lại. Nhựa Nylon có tính tự bôi trơn được dùng ở nơi cần vận hành êm, không ma sát.",
    writingPrompt: "Dịch sang tiếng Anh: \"Nhôm là một kim loại nhẹ được dùng để chế tạo các bộ phận máy bay.\"",
    writingHint: "Gợi ý: Aluminium | light metal | which is used to make | aircraft components.",
    writingModel: "Aluminium is a light metal which is used to make aircraft components.",
    writingNote: "Dùng mẫu câu định nghĩa ở tr. 18: 'S + is + N + which is used to + V0'."
  },
  {
    id: "rw_03",
    unit: "Unit 3",
    title: "Đọc hiểu & Viết: Cơ cấu & Chuyển động",
    readingEn: "While many industrial processes have electronic control systems, it is still mechanisms that deliver the power to do the work. For example, the reciprocating motion of a piston is changed into a rotary motion by the crankshaft.",
    readingVi: "Dù nhiều quy trình công nghiệp có hệ thống điều khiển điện tử, chính các cơ cấu mới là bộ phận truyền lực để thực hiện công. Ví dụ, chuyển động tịnh tiến qua lại của pít-tông được trục khuỷu đổi thành chuyển động quay.",
    writingPrompt: "Viết lại sang câu bị động: \"A cam converts rotary motion into reciprocating motion.\"",
    writingHint: "Gợi ý: Đưa 'Rotary motion' lên làm chủ ngữ + is converted...",
    writingModel: "Rotary motion is converted into reciprocating motion by a cam.",
    writingNote: "Ôn lại công thức bị động Unit 3 (tr. 31): S + is/are + V3/ed + ... + by + tác nhân."
  },
  {
    id: "rw_04",
    unit: "Unit 4",
    title: "Đọc hiểu & Dịch: Lực & Trạng thái cân bằng",
    readingEn: "To solve the ship problem, we must look at the forces on the ship. The weight, W, acts downwards. The buoyancy force, B, acts upwards. Since the ship is in equilibrium, the resultant force is zero, so the magnitudes of B and W must be the same.",
    readingVi: "Để giải bài toán con tàu, ta phải xét các lực tác dụng lên tàu. Trọng lượng W hướng xuống. Lực đẩy nổi B hướng lên. Vì tàu ở trạng thái cân bằng nên hợp lực bằng không, do đó độ lớn của B và W phải bằng nhau.",
    writingPrompt: "Dịch sang tiếng Anh: \"Lực ma sát là lực cản trở chuyển động trượt của vật.\"",
    writingHint: "Gợi ý: Friction force | the force that opposes / stops | sliding motion.",
    writingModel: "Friction force is the force that opposes the sliding motion of an object.",
    writingNote: "Có thể dùng 'opposes' (chống lại) hoặc 'resists' (cản trở)."
  },
  {
    id: "rw_05",
    unit: "Unit 5",
    title: "Đọc hiểu & Viết: Điều kiện If / Unless",
    readingEn: "The control unit is the heart of the system. It receives and sends out signals which control all the activities of the machine. It is also capable of diagnosing faults which may occur, stopping the program, and informing the service engineer what is wrong.",
    readingVi: "Bộ điều khiển là trái tim của hệ thống. Nó nhận và phát tín hiệu điều khiển mọi hoạt động của máy. Nó cũng có khả năng chẩn đoán lỗi có thể xảy ra, dừng chương trình và báo cho kỹ sư bảo trì biết sự cố.",
    writingPrompt: "Viết lại câu dùng Unless: \"If the water temperature is not high enough, the heater stays on.\"",
    writingHint: "Gợi ý: Thay 'If ... not' bằng 'Unless' và chia khẳng định cho mệnh đề đầu.",
    writingModel: "Unless the water temperature is high enough, the heater stays on.",
    writingNote: "Nhớ kỹ: sau Unless dùng động từ khẳng định (bỏ 'not')."
  },
  {
    id: "rw_06",
    unit: "Unit 6",
    title: "Đọc hiểu & Dịch: Robotics",
    readingEn: "Robotics is the branch of mechanical engineering, electrical engineering and computer science that deals with the design, construction, operation, and application of robots, as well as computer systems for their control and sensory feedback.",
    readingVi: "Kỹ thuật robot là nhánh của cơ khí, điện và khoa học máy tính, chuyên về thiết kế, chế tạo, vận hành và ứng dụng robot, cũng như hệ thống máy tính để điều khiển và phản hồi cảm biến cho chúng.",
    writingPrompt: "Dịch sang tiếng Anh (tr. 83): \"Robot có thể được lập trình lại nhằm tăng mức độ linh hoạt của nó.\"",
    writingHint: "Gợi ý: Robots can be reprogrammed | in order to increase | their flexibility.",
    writingModel: "Robots can be reprogrammed in order to increase their flexibility.",
    writingNote: "Kết hợp bị động với modal verb (can be + V3) và cấu trúc mục đích (in order to + V0)."
  },
  {
    id: "rw_07",
    unit: "Unit 8",
    title: "Đọc hiểu & Viết: Nguyên nhân – Kết quả",
    readingEn: "Stainless steel, also known as inox steel, is a steel alloy with a minimum of 10.5% chromium content by mass. Stainless steel does not readily corrode, rust or stain with water as ordinary steel does.",
    readingVi: "Thép không gỉ, còn gọi là thép inox, là hợp kim thép có hàm lượng crôm tối thiểu 10,5% theo khối lượng. Thép không gỉ không dễ bị ăn mòn, gỉ sét hay ố màu với nước như thép thường.",
    writingPrompt: "Nối câu dùng 'result in' và 'result from': Nguyên nhân = 'lack of lubrication'; Hệ quả = 'bearing failure'.",
    writingHint: "Gợi ý: Viết 2 câu ngược chiều nhau từ cặp A–B (tr. 98).",
    writingModel: "Lack of lubrication results in bearing failure. / Bearing failure results from lack of lubrication.",
    writingNote: "Cause + results in + Effect | Effect + results from + Cause."
  },
  {
    id: "rw_08",
    unit: "Unit 9–12",
    title: "Đọc hiểu & Dịch: Gia công hiện đại (EDM & Ép phun)",
    readingEn: "Electrical Discharge Machining (EDM) has proved value in machining super tough, hard, high strength and temperature resistant conductive materials. These metals would be difficult to machine by conventional methods.",
    readingVi: "Gia công tia lửa điện (EDM) đã chứng tỏ giá trị trong việc gia công các vật liệu dẫn điện siêu dai, cứng, bền cao và chịu nhiệt. Những kim loại này sẽ rất khó gia công bằng các phương pháp truyền thống.",
    writingPrompt: "Dịch sang tiếng Anh (tr. 133): \"Các phương pháp gia công đặc biệt tập trung vào việc cải thiện chất lượng bề mặt.\"",
    writingHint: "Gợi ý: Special machining methods | focus on improving | surface quality.",
    writingModel: "Special machining methods focus on improving surface quality.",
    writingNote: "Sau giới từ 'on' luôn dùng động từ đuôi -ing (improving)."
  },
  {
    id: "rw_09",
    unit: "Unit 13",
    title: "Viết thực chiến: Thư xin việc (Cover Letter)",
    readingEn: "I enjoy my work at S&T but would like now to broaden my experience, especially in the area of maintenance. I feel that I can bring considerable skills to the post together with the ability to work well in a team.",
    readingVi: "Tôi thích công việc hiện tại ở S&T nhưng nay muốn mở rộng kinh nghiệm, đặc biệt trong mảng bảo trì. Tôi tin mình có thể mang lại kỹ năng đáng kể cho vị trí này cùng khả năng làm việc nhóm tốt.",
    writingPrompt: "Viết 1 câu kết thư trang trọng khi bạn KHÔNG biết tên người nhận (Dear Sir/Madam).",
    writingHint: "Gợi ý: Mong sớm nhận được phản hồi + Trân trọng (Yours ...).",
    writingModel: "I look forward to hearing from you. Yours faithfully,",
    writingNote: "Nhớ quy tắc Unit 13 (tr. 143): Dear Sir/Madam → Yours faithfully | Dear Mr./Ms. X → Yours sincerely."
  }
];

