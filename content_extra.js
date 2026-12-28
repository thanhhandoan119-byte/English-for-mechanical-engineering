// Bổ sung câu Nghe–Nói (LS_LESSONS) và Quiz (QUIZ_BANK) cho các phần còn thiếu
// Bám sát nội dung Giáo trình Anh văn Chuyên ngành Cơ khí (PGS.TS Lê Chí Cương)
(function () {
  const extraLS = [
    // ===== GĐ 0: +11 câu (tổng 14 câu cho 21 ngày mất gốc) =====
    { id: "ls_g04", unit: "GĐ 0", en: "Steel is strong, and plastic is light.", vi: "Thép thì bền chắc, còn nhựa thì nhẹ.", tip: "Bật rõ âm cuối /ɡ/ ở strong và /t/ ở light." },
    { id: "ls_g05", unit: "GĐ 0", en: "This is my motor. Its speed is very high.", vi: "Đây là mô-tơ của tôi. Tốc độ của nó rất cao.", tip: "Phân biệt 'its' (của nó) và 'is' (là)." },
    { id: "ls_g06", unit: "GĐ 0", en: "A bolt and a nut join two metal plates together.", vi: "Một bu-lông và một đai ốc nối hai tấm kim loại với nhau.", tip: "Đọc liền 'a bolt and a nut'." },
    { id: "ls_g07", unit: "GĐ 0", en: "What is a lever? It is a simple mechanism.", vi: "Đòn bẩy là gì? Nó là một cơ cấu đơn giản.", tip: "Xuống giọng nhẹ ở cuối câu hỏi Wh-." },
    { id: "ls_g08", unit: "GĐ 0", en: "The pump pushes water through the valve.", vi: "Máy bơm đẩy nước đi qua van.", tip: "pushes (/ˈpʊʃɪz/) đọc 2 âm tiết; through (/θruː/)." },
    { id: "ls_g09", unit: "GĐ 0", en: "A temperature sensor checks the heat inside the machine.", vi: "Cảm biến nhiệt độ kiểm tra nhiệt bên trong máy.", tip: "Danh từ ghép: temperature sensor." },
    { id: "ls_g10", unit: "GĐ 0", en: "Engineers must follow safety rules in the workshop.", vi: "Kỹ sư phải tuân thủ quy tắc an toàn trong xưởng.", tip: "Sau 'must' luôn là động từ nguyên mẫu 'follow'." },
    { id: "ls_g11", unit: "GĐ 0", en: "Operate the machine safely and measure each part accurately.", vi: "Vận hành máy an toàn và đo từng chi tiết chính xác.", tip: "Trạng từ -ly bổ nghĩa cho động từ: safely, accurately." },
    { id: "ls_g12", unit: "GĐ 0", en: "If the switch is open, the motor cannot run.", vi: "Nếu công tắc mở, mô-tơ không thể chạy.", tip: "Câu điều kiện loại 1/0 với 'If'." },
    { id: "ls_g13", unit: "GĐ 0", en: "The broken gear was replaced with a new steel gear.", vi: "Bánh răng bị gãy đã được thay bằng bánh răng thép mới.", tip: "Câu bị động quá khứ: was replaced." },
    { id: "ls_g14", unit: "GĐ 0", en: "Copper is used for wiring because it conducts electricity well.", vi: "Đồng được dùng làm dây điện vì nó dẫn điện tốt.", tip: "Nhấn vào cụm 'used for' và 'conducts'." },

    // ===== Unit 7, 8, 9, 10: +1 câu mỗi bài =====
    { id: "ls_u07c", unit: "Unit 7", en: "In a ruby laser, a partial mirror lets about one percent of the photons escape.", vi: "Trong laser hồng ngọc, gương bán mạ cho khoảng 1% photon thoát ra.", tip: "escape (/ɪˈskeɪp/), partial (/ˈpɑːʃl/)." },
    { id: "ls_u08c", unit: "Unit 8", en: "Aluminium forms a tough oxide film that protects the metal from further corrosion.", vi: "Nhôm tạo ra lớp màng oxit bền bảo vệ kim loại khỏi ăn mòn tiếp theo.", tip: "protects (/prəˈtekts/), oxide (/ˈɒksaɪd/)." },
    { id: "ls_u09c", unit: "Unit 9", en: "The clamping unit holds the mold closed under full molding pressure.", vi: "Cụm kẹp giữ khuôn đóng kín dưới áp suất ép tối đa.", tip: "clamping (/ˈklæmpɪŋ/), pressure (/ˈpreʃə/)." },
    { id: "ls_u10c", unit: "Unit 10", en: "Manual metal arc welding uses a consumable electrode to join two metal pieces.", vi: "Hàn hồ quang tay dùng điện cực nóng chảy để nối hai mảnh kim loại.", tip: "consumable (/kənˈsjuːməbl/)." },

    // ===== Unit 11: +3 câu (tổng 4 câu) =====
    { id: "ls_u11b", unit: "Unit 11", en: "Integration is the key technology of computer-integrated manufacturing.", vi: "Tích hợp là công nghệ then chốt của sản xuất tích hợp máy tính.", tip: "integration (/ˌɪntɪˈɡreɪʃn/)." },
    { id: "ls_u11c", unit: "Unit 11", en: "CAPP acts as a bridge between design and manufacturing.", vi: "CAPP đóng vai trò cầu nối giữa thiết kế và chế tạo.", tip: "bridge (/brɪdʒ/)." },
    { id: "ls_u11d", unit: "Unit 11", en: "A flexible manufacturing system transports parts automatically under computer control.", vi: "Hệ thống sản xuất linh hoạt tự động vận chuyển chi tiết dưới sự điều khiển của máy tính.", tip: "automatically (/ˌɔːtəˈmætɪkli/)." },

    // ===== Unit 12: +3 câu (tổng 4 câu) =====
    { id: "ls_u12b", unit: "Unit 12", en: "Traditional metal cutting uses shearing stresses as the primary method of material removal.", vi: "Cắt gọt kim loại truyền thống dùng ứng suất cắt làm phương pháp chính để bóc tách vật liệu.", tip: "shearing stresses (/ˈʃɪərɪŋ ˈstresɪz/)." },
    { id: "ls_u12c", unit: "Unit 12", en: "EDM removes metal by means of rapid spark discharges across a small gap.", vi: "EDM bóc tách kim loại bằng phóng tia lửa điện liên tục qua khe hở nhỏ.", tip: "discharges (/dɪsˈtʃɑːdʒɪz/)." },
    { id: "ls_u12d", unit: "Unit 12", en: "Corner wear is usually greater than end wear in electric discharge machining.", vi: "Mòn góc thường lớn hơn mòn đáy trong gia công tia lửa điện.", tip: "greater than (/ˈɡreɪtə ðæn/)." },

    // ===== Unit 13: +3 câu (tổng 4 câu) =====
    { id: "ls_u13b", unit: "Unit 13", en: "Please find enclosed my CV with the names of two referees.", vi: "Tôi xin gửi kèm CV cùng tên hai người tham chiếu.", tip: "enclosed (/ɪnˈkləʊzd/), referees (/ˌrefəˈriːz/)." },
    { id: "ls_u13c", unit: "Unit 13", en: "Education and work experience are normally listed in reverse chronological order.", vi: "Học vấn và kinh nghiệm làm việc thường xếp theo thứ tự thời gian ngược.", tip: "chronological (/ˌkrɒnəˈlɒdʒɪkl/)." },
    { id: "ls_u13d", unit: "Unit 13", en: "I look forward to hearing from you. Yours sincerely.", vi: "Tôi mong sớm nhận được phản hồi từ quý vị. Trân trọng.", tip: "Câu kết thư chuẩn khi biết tên người nhận." }
  ];

  const extraQuiz = [
    // ===== GĐ 0 (4 câu) =====
    { unit: "GĐ 0", q: "Chọn câu bị động đúng: 'Engineers design machines.'", opts: ["Machines design by engineers.", "Machines are designed by engineers.", "Machines is designed by engineers.", "Machines designed by engineers."], ans: 1, exp: "Chủ ngữ số nhiều 'Machines' → dùng 'are + V3' (are designed)." },
    { unit: "GĐ 0", q: "Cụm danh từ ghép 'temperature sensor' nghĩa đúng là gì?", opts: ["nhiệt độ cảm biến", "cảm biến nhiệt độ", "bộ nhiệt độ", "cảm biến áp suất"], ans: 1, exp: "Dịch từ phải sang trái: sensor (cảm biến) + temperature (nhiệt độ)." },
    { unit: "GĐ 0", q: "'Unless the door is closed, the machine cannot start.' tương đương câu nào?", opts: ["If the door is closed, the machine cannot start.", "If the door is not closed, the machine cannot start.", "If the door is open, the machine starts.", "Because the door is closed, it stops."], ans: 1, exp: "Unless = If ... not." },
    { unit: "GĐ 0", q: "Sau động từ khuyết thiếu (can, must, should, will) ta dùng dạng nào?", opts: ["V-ing", "V-ed", "to + V", "V nguyên mẫu (V0)"], ans: 3, exp: "Ví dụ: must follow, cannot start, will stop." },

    // ===== Unit 4 (4 câu — tr. 42–49) =====
    { unit: "Unit 4", q: "Mass is measured in kilograms, whereas weight, being a force, is measured in ______.", opts: ["meters", "watts", "newtons", "joules"], ans: 2, exp: "Unit 4, tr. 43: Đơn vị đo lực (và trọng lượng) là newton." },
    { unit: "Unit 4", q: "A ship floats in equilibrium because the upward ______ force equals its downward weight.", opts: ["friction", "buoyancy", "torsion", "centrifugal"], ans: 1, exp: "Unit 4, tr. 42: Lực đẩy nổi (B) hướng lên bằng trọng lượng (W) hướng xuống." },
    { unit: "Unit 4", q: "Which force is described as 'sliding in opposite directions'?", opts: ["compression", "tension", "shear", "torsion"], ans: 2, exp: "Unit 4, tr. 47 (Review 1): Shear = trượt ngược chiều nhau." },
    { unit: "Unit 4", q: "The purpose of adding carbon to steel is to ______ it.", opts: ["weaken", "shorten", "strengthen", "loosen"], ans: 2, exp: "Unit 4, tr. 48 (Review 2): strengthen = make stronger (hậu tố -en)." },

    // ===== Unit 5 (4 câu — tr. 54–67) =====
    { unit: "Unit 5", q: "What is the main feature of a closed-loop control system?", opts: ["It has no power supply", "It incorporates feedback to check output", "It runs only manually", "It never stops"], ans: 1, exp: "Unit 5, tr. 55: Hệ vòng kín luôn có tín hiệu phản hồi (feedback)." },
    { unit: "Unit 5", q: "Which device checks the water level in a washing machine?", opts: ["Heater", "Pressure sensor", "Shock absorber", "Door lock"], ans: 1, exp: "Unit 5, tr. 57 (Text 2): Cảm biến áp suất (pressure sensor) đo mực nước." },
    { unit: "Unit 5", q: "The system will shut down ______.", opts: ["automatic", "automatically", "automation", "automate"], ans: 1, exp: "Unit 5, tr. 66 (Task 5): Bổ nghĩa cho động từ 'shut down' cần trạng từ (-ly)." },
    { unit: "Unit 5", q: "Regulations prohibit unauthorized personnel ______ entering this area.", opts: ["to", "of", "from", "with"], ans: 2, exp: "Unit 5, tr. 60: Cấu trúc prohibit / prevent / stop + sb + FROM + V-ing." },

    // ===== Unit 7 (+3 câu, tổng 4 câu — tr. 86–91) =====
    { unit: "Unit 7", q: "What does the letter 'A' stand for in LASER?", opts: ["Acceleration", "Amplification", "Alignment", "Automation"], ans: 1, exp: "Light Amplification by Stimulated Emission of Radiation (tr. 86)." },
    { unit: "Unit 7", q: "Compared to ordinary light, a laser beam is ______.", opts: ["disorganized and polychrome", "in all directions", "monochrome and single wavelength", "short-distance"], ans: 2, exp: "Unit 7, tr. 88 (Task 4): Tia laser đơn sắc (monochrome) và có 1 bước sóng." },
    { unit: "Unit 7", q: "In a ruby laser, about ______ of the photons are reflected back by the partial mirror.", opts: ["1%", "50%", "99%", "100%"], ans: 2, exp: "Unit 7, tr. 91 (Task 9): Gương bán mạ phản xạ 99%, cho 1% thoát ra tạo tia laser." },

    // ===== Unit 11 (+3 câu, tổng 4 câu — tr. 124–128) =====
    { unit: "Unit 11", q: "Which subsystem acts as a bridge between design (CAD) and manufacturing (CAM)?", opts: ["FMS", "CAPP", "CNC", "PLC"], ans: 1, exp: "Unit 11, tr. 124: CAPP (Computer Aided Process Planning)." },
    { unit: "Unit 11", q: "CIM is also known as ______ design and manufacture.", opts: ["rigid", "flexible", "manual", "linear"], ans: 1, exp: "Unit 11, tr. 123 & 127 (Review 2): flexible design and manufacture." },
    { unit: "Unit 11", q: "Which level is concerned with the interconnection between all devices of a CIM system?", opts: ["Business integration", "Application integration", "Physical systems integration", "Manual integration"], ans: 2, exp: "Unit 11, tr. 124 & 128 (Review 4): Physical systems integration." },

    // ===== Unit 13 (4 câu — tr. 137–144) =====
    { unit: "Unit 13", q: "When writing a formal letter to 'Dear Sir/Madam', how should you end it?", opts: ["Yours sincerely,", "Yours faithfully,", "Best buddy,", "See you,"], ans: 1, exp: "Unit 13, tr. 143: Không biết tên người nhận → Yours faithfully." },
    { unit: "Unit 13", q: "How are education and work experience normally ordered in a CV?", opts: ["Oldest first", "Randomly", "Reverse chronological order (most recent first)", "Alphabetically"], ans: 2, exp: "Unit 13, tr. 141: Thứ tự thời gian ngược (mới nhất lên đầu)." },
    { unit: "Unit 13", q: "In Fiona Weaver's CV, what does 'I enclose my CV with the names of two referees' mean?", opts: ["I delete my CV", "I attach my CV with 2 contact persons for reference", "I forgot my CV", "I am hiring 2 engineers"], ans: 1, exp: "Unit 13, tr. 141: enclose = đính kèm; referee = người tham chiếu." },
    { unit: "Unit 13", q: "In the Vina Kraft job ad (p. 143), what does 'Salary: Negotiable' mean?", opts: ["Unpaid", "Fixed salary", "Can be discussed and agreed", "Part-time only"], ans: 2, exp: "negotiable = có thể thương lượng." }
  ];

  window.LS_LESSONS = (window.LS_LESSONS || []).concat(extraLS);
  window.QUIZ_BANK = (window.QUIZ_BANK || []).concat(extraQuiz);

  // ===== BÀI TẬP NGỮ PHÁP CHO 10 CẤU TRÚC CỐT LÕI (Bám sát giáo trình) =====
  window.GRAMMAR_EXERCISES = [
    // 1. S - V - O
    { id: "ge_01", topic: "1. S–V–O", unit: "GĐ 0", type: "mcq", q: "Trong câu 'A crankshaft converts reciprocating motion into rotary motion.', đâu là Động từ chính (V)?", opts: ["crankshaft", "converts", "reciprocating", "motion"], ans: 1, exp: "Đáp án đúng: converts (biến đổi). Công thức S–V–O: Chủ ngữ = 'A crankshaft' (trục khuỷu, số ít) → Động từ chính chia thêm -s là 'converts' → Tân ngữ = 'reciprocating motion'. 'reciprocating' chỉ là tính từ bổ nghĩa cho 'motion', không phải động từ chính." },
    { id: "ge_02", topic: "1. S–V–O", unit: "GĐ 0", type: "mcq", q: "Trong câu dài 'The sensor, which fits inside the drum, measures water temperature.', cụm nào là Tân ngữ (O)?", opts: ["The sensor", "inside the drum", "water temperature", "which fits"], ans: 2, exp: "Đáp án đúng: water temperature (nhiệt độ nước). Mẹo chặt câu dài: tạm che phần giữa 2 dấu phẩy ', which fits inside the drum,' (mệnh đề phụ giải thích cho sensor). Câu lõi còn lại: The sensor (S) measures (V) water temperature (O)." },

    // 2. Danh từ ghép (Noun + Noun)
    { id: "ge_03", topic: "2. Danh từ ghép", unit: "GĐ 0 & U10", type: "mcq", q: "Cụm 'car body panel' (Unit 3, tr. 30) có nghĩa đúng là:", opts: ["xe hơi thân tấm", "tấm thân xe ô tô", "thân tấm của xe", "bộ phận động cơ"], ans: 1, exp: "Đáp án đúng: tấm thân xe ô tô. Quy tắc dịch danh từ ghép (N1 + N2 + N3): luôn dịch TỪ PHẢI SANG TRÁI. 'panel' (tấm) là danh từ chính → 'body' (thân) bổ nghĩa → 'car' (xe ô tô) bổ nghĩa tiếp." },
    { id: "ge_04", topic: "2. Danh từ ghép", unit: "GĐ 0 & U10", type: "type", q: "Dịch sang cụm danh từ ghép tiếng Anh: 'mối hàn giáp mối' (Unit 10, tr. 116)", answer: "butt joint", hint: "b___ j____", exp: "Đáp án đúng: butt joint. Trong tiếng Anh kỹ thuật hàn (Unit 10, tr. 116–117): 'joint' (liên kết / mối nối) đứng sau làm danh từ chính, 'butt' (giáp mối / đối đầu) đứng trước bổ nghĩa. Tương tự: lap joint (mối chồng), corner joint (mối góc)." },

    // 3. deal with / be concerned with
    { id: "ge_05", topic: "3. deal with / concerned with", unit: "Unit 1", type: "mcq", q: "Electrical engineering ______ concerned with electricity from generation to use.", opts: ["deal", "deals", "is", "are"], ans: 2, exp: "Đáp án đúng: is. Vì sau chỗ trống có sẵn tính từ 'concerned with', ta phải dùng động từ 'to be' (không dùng deal/deals). 'Electrical engineering' là tên một ngành học (danh từ không đếm được/số ít) nên chia 'is'." },
    { id: "ge_06", topic: "3. deal with / concerned with", unit: "Unit 1", type: "type", q: "Điền 2 từ đúng (Unit 1, tr. 7): Mechanical engineers ______ ______ machines.", answer: "deal with", hint: "d___ w___", exp: "Đáp án đúng: deal with. Ở đây chủ ngữ là 'Mechanical engineers' (số nhiều, có -s) nên động từ giữ nguyên mẫu 'deal with' (không thêm -s). Nếu chủ ngữ là 'Mechanical engineering' (số ít) thì mới viết 'deals with'." },

    // 4. Định nghĩa vật liệu (which / made of / used for)
    { id: "ge_07", topic: "4. Định nghĩa vật liệu", unit: "Unit 2", type: "mcq", q: "Aluminium is used for ______ aircraft components.", opts: ["make", "makes", "making", "made"], ans: 2, exp: "Đáp án đúng: making. Phân biệt 2 mẫu dễ nhầm ở Unit 2 (tr. 18): (1) 'be used FOR + V-ing / Danh từ' → dùng 'making'; (2) 'be used TO + V0' → dùng 'make'. Vì trước chỗ trống là giới từ 'for' nên bắt buộc chọn 'making'." },
    { id: "ge_08", topic: "4. Định nghĩa vật liệu", unit: "Unit 2", type: "mcq", q: "Safety helmets ______ ABS, which has high impact strength.", opts: ["is made of", "are made of", "used to make", "makes of"], ans: 1, exp: "Đáp án đúng: are made of (được làm bằng). 'Safety helmets' là danh từ số nhiều (có -s) nên dùng 'are' (loại 'is made of'). Nghĩa là mũ bảo hiểm được chế tạo từ vật liệu ABS." },

    // 5. Câu bị động (Passive Voice)
    { id: "ge_09", topic: "5. Câu bị động", unit: "Unit 3 & U4", type: "mcq", q: "A block of wood ______ on a flat surface. (Unit 4, tr. 45, Task 5)", opts: ["places", "is placed", "is placing", "placed"], ans: 1, exp: "Đáp án đúng: is placed (được đặt). Khối gỗ (a block of wood) là vật vô tri nên không tự thực hiện hành động 'place' (đặt). Phải dùng câu bị động hiện tại đơn: 'is/are + V3/ed' → 'is placed'." },
    { id: "ge_10", topic: "5. Câu bị động", unit: "Unit 3 & U4", type: "type", q: "Điền dạng bị động đúng (Unit 3, tr. 31): Weight is ______ in newtons. (measure)", answer: "measured", hint: "m_______", exp: "Đáp án đúng: measured. 'measure' là động từ có quy tắc nên cột 3 (V3/ed) thêm -d → 'measured'. Công thức: S + is/are + V3/ed + in + đơn vị (vd: Mass is measured in kilograms)." },

    // 6. Liên kết ý (Cause/Effect/Contrast)
    { id: "ge_11", topic: "6. Liên kết ý", unit: "Unit 3", type: "mcq", q: "Copper is highly conductive; ______, it is used for electric wiring.", opts: ["however", "because", "therefore", "although"], ans: 2, exp: "Đáp án đúng: therefore (vì vậy / do đó). Mối quan hệ: Đồng dẫn điện cao (Nguyên nhân) → được dùng làm dây điện (Hệ quả). 'therefore' nối câu chỉ hệ quả và thường đứng sau dấu chấm phẩy (;) hoặc đầu câu kèm dấu phẩy." },
    { id: "ge_12", topic: "6. Liên kết ý", unit: "Unit 3", type: "mcq", q: "The machine stopped ______ poor maintenance. (tr. 32 & tr. 97)", opts: ["because", "since", "due to", "therefore"], ans: 2, exp: "Đáp án đúng: due to (do / bởi vì). Mẹo nhìn nhanh: 'because / since' phải đi với MỆNH ĐỀ (có S + V); còn 'due to / because of / owing to' đi với CỤM DANH TỪ. 'poor maintenance' là cụm danh từ nên chỉ dùng 'due to'." },

    // 7. 3 cấu trúc It is...
    { id: "ge_13", topic: "7. Cấu trúc It is...", unit: "Unit 4", type: "mcq", q: "It is ______ to follow safety regulations in the workshop.", opts: ["vital", "vitally", "vitality", "vitals"], ans: 0, exp: "Đáp án đúng: vital (thiết yếu). Mẫu câu khách quan ở Unit 4 (tr. 45–46): 'It is + Tính từ (Adj) + to V0'. Trong 4 lựa chọn: vital (adj), vitally (adv), vitality (n) → chọn tính từ 'vital'." },
    { id: "ge_14", topic: "7. Cấu trúc It is...", unit: "Unit 4", type: "mcq", q: "It is friction force ______ stops the box sliding down.", opts: ["which", "that", "what", "when"], ans: 1, exp: "Đáp án đúng: that. Đây là câu chẻ nhấn mạnh (cleft sentence, Unit 4 tr. 46): 'It is + N/cụm N + that/who + V...'. Khi nhấn mạnh vật/lực ('friction force'), dùng 'that' (nghĩa: chính lực ma sát là thứ ngăn cái hộp trượt xuống)." },

    // 8. If / Unless & Khả năng/Cấm đoán
    { id: "ge_15", topic: "8. If / Unless & Khả năng", unit: "Unit 5", type: "mcq", q: "______ the door is closed, the washing machine cannot start.", opts: ["If", "Unless", "Because", "So"], ans: 1, exp: "Đáp án đúng: Unless (= If ... not / Trừ khi). Kiểm tra nghĩa: 'Nếu cửa ĐÓNG, máy không thể chạy' là vô lý. 'Trừ khi cửa ĐÓNG (tức nếu cửa KHÔNG đóng), máy không thể chạy' → đúng logic an toàn!" },
    { id: "ge_16", topic: "8. If / Unless & Khả năng", unit: "Unit 5", type: "type", q: "Điền 1 giới từ đúng (Unit 5, tr. 60): Old copper cables are incapable ______ carrying today's data volume.", answer: "of", hint: "o_", exp: "Đáp án đúng: of. Cụm cố định ở Unit 5 (tr. 60): 'be capable / incapable OF + V-ing' (có/không có khả năng làm gì). Nhớ phân biệt với 'be able/unable TO + V0'." },

    // 9. Nguyên nhân - Kết quả (2 chiều)
    { id: "ge_17", topic: "9. Nguyên nhân – Kết quả", unit: "Unit 8", type: "mcq", q: "Loss of strength ______ reduction in cross-section. (Unit 8, tr. 98)", opts: ["results in", "results from", "brings about", "gives rise to"], ans: 1, exp: "Đáp án đúng: results from (bắt nguồn từ). Xác định chiều: 'Loss of strength' (mất độ bền) là HỆ QUẢ, 'reduction in cross-section' (giảm tiết diện) là NGUYÊN NHÂN. Chiều [Hệ quả ← Nguyên nhân] bắt buộc dùng 'results from / stems from / arises from'." },
    { id: "ge_18", topic: "9. Nguyên nhân – Kết quả", unit: "Unit 8", type: "mcq", q: "Just-in-time manufacturing methods ______ a saving on storage costs. (tr. 98)", opts: ["result from", "arise from", "result in", "stem from"], ans: 2, exp: "Đáp án đúng: result in (dẫn đến / gây ra). Chiều: 'Just-in-time methods' (phương pháp JIT) là NGUYÊN NHÂN → 'saving on storage costs' (tiết kiệm chi phí lưu kho) là HỆ QUẢ. Chiều [Nguyên nhân → Hệ quả] dùng 'result in'." },

    // 10. Phân từ quá khứ & Trình tự
    { id: "ge_19", topic: "10. Phân từ quá khứ & Trình tự", unit: "Unit 7 & U9", type: "mcq", q: "Cụm 'parts ______ of plastic' (Unit 9, tr. 105) là dạng rút gọn của 'parts which are made of plastic'.", opts: ["make", "making", "made", "makes"], ans: 2, exp: "Đáp án đúng: made. Khi rút gọn mệnh đề quan hệ mang nghĩa BỊ ĐỘNG ('which are made of plastic'), ta bỏ 'which are' và giữ lại phân từ quá khứ (V3) 'made' → 'parts made of plastic' (các chi tiết được làm bằng nhựa)." },
    { id: "ge_20", topic: "10. Phân từ quá khứ & Trình tự", unit: "Unit 7 & U9", type: "type", q: "Điền từ nối trình tự ở bước cuối cùng (Unit 7, tr. 89): ______, the clean clothes are removed.", answer: "Finally", hint: "F______", exp: "Đáp án đúng: Finally (cuối cùng). Khi mô tả quy trình kỹ thuật (Unit 7, tr. 89), dùng chuỗi từ nối trình tự: First (đầu tiên) → Second (thứ hai) → Then (sau đó) → Next (tiếp theo) → After that (sau nữa) → Finally (cuối cùng)." }
  ];
})();
