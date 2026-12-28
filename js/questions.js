/*
 * BỘ CÂU HỎI CHO BÉ 4 - 5 TUỔI – MỖI CÂU CÓ 3 ĐÁP ÁN A, B, C
 * ---------------------------------------------------------------
 *   level   : độ khó: 1 = dễ, 2 = vừa, 3 = khó (không ghi thì tính là 2).
 *   topic   : chủ đề, hiện ở góc thẻ câu hỏi. Chủ đề bắt đầu bằng chữ
 *             "Toán" được tính là câu toán tư duy.
 *   emoji   : hình minh họa, nhiều hình thì cách nhau bằng dấu cách.
 *   image   : (không bắt buộc) đường dẫn ảnh dùng thay cho emoji,
 *             ví dụ "images/co-viet-nam.svg".
 *   text    : câu hỏi.
 *   choices : đúng 3 đáp án. Đáp án có thể là chữ, số, hình emoji,
 *             hoặc emoji kèm chữ như "🐭 Con chuột".
 *   answer  : đáp án đúng, viết giống hệt một đáp án trong choices.
 *   explain : lời giải thích ngắn, hiện ra sau khi bé trả lời.
 *
 * Khi chơi, thứ tự A, B, C được đảo ngẫu nhiên, nên đáp án đúng có thể
 * viết ở vị trí nào cũng được.
 *
 * Mỗi lượt chơi, trang chọn ngẫu nhiên các câu hỏi rồi xếp từ dễ đến khó
 * (khoảng 40% câu dễ, 40% câu vừa, 20% câu khó). Một nửa số câu là toán
 * tư duy.
 *
 * Muốn thêm câu hỏi: chép một dòng có sẵn, sửa nội dung, lưu file rồi
 * tải lại trang.
 */
window.QUESTIONS = [
  // ================= TOÁN TƯ DUY – DỄ =================
  { level: 1, topic: "Toán tư duy", emoji: "🍓 🍓 🍓", text: "Có mấy quả dâu tây?", choices: ["2", "3", "4"], answer: "3", explain: "Bé đếm nhé: 1, 2, 3. Có 3 quả dâu tây." },
  { level: 1, topic: "Toán tư duy", emoji: "🐟 🐟", text: "Có mấy con cá?", choices: ["1", "2", "3"], answer: "2", explain: "Bé đếm nhé: 1, 2. Có 2 con cá." },
  { level: 1, topic: "Toán tư duy", emoji: "🌸 🌸 🌸 🌸", text: "Có mấy bông hoa?", choices: ["3", "4", "5"], answer: "4", explain: "Bé đếm nhé: 1, 2, 3, 4. Có 4 bông hoa." },
  { level: 1, topic: "Toán tư duy", emoji: "👀", text: "Chúng ta có mấy con mắt?", choices: ["1", "2", "3"], answer: "2", explain: "Chúng ta có 2 con mắt để nhìn mọi vật." },
  { level: 1, topic: "Toán tư duy", emoji: "🖐️", text: "Một bàn tay có mấy ngón tay?", choices: ["4", "5", "6"], answer: "5", explain: "Bé đếm thử nhé: 1, 2, 3, 4, 5. Một bàn tay có 5 ngón." },
  { level: 1, topic: "Toán tư duy", emoji: "🐶", text: "Con chó có mấy cái chân?", choices: ["2", "4", "6"], answer: "4", explain: "Con chó có 4 chân: 2 chân trước và 2 chân sau." },
  { level: 1, topic: "Toán tư duy", emoji: "🐔", text: "Con gà có mấy cái chân?", choices: ["2", "3", "4"], answer: "2", explain: "Con gà chỉ có 2 chân thôi." },
  { level: 1, topic: "Toán tư duy", emoji: "🔍", text: "Hình nào là hình tròn?", choices: ["🔺", "🔵", "🟦"], answer: "🔵", explain: "Hình tròn tròn xoe, không có góc nào." },
  { level: 1, topic: "Toán tư duy", emoji: "🔍", text: "Hình nào là hình tam giác?", choices: ["🔵", "🟨", "🔺"], answer: "🔺", explain: "Hình tam giác có 3 cạnh và 3 góc." },
  { level: 1, topic: "Toán tư duy", emoji: "🐘 🐶 🐭", text: "Con vật nào to nhất?", choices: ["Con voi", "Con chó", "Con chuột"], answer: "Con voi", explain: "Con voi to nhất, con chuột nhỏ nhất." },
  { level: 1, topic: "Toán tư duy", emoji: "🐘 🐶 🐜", text: "Con vật nào nhỏ nhất?", choices: ["Con voi", "Con chó", "Con kiến"], answer: "Con kiến", explain: "Con kiến bé xíu, nhỏ nhất trong ba con vật." },
  { level: 1, topic: "Toán tư duy", emoji: "🦒 🐱 🐔", text: "Con vật nào cao nhất?", choices: ["Hươu cao cổ", "Con mèo", "Con gà"], answer: "Hươu cao cổ", explain: "Hươu cao cổ có cái cổ rất dài nên cao nhất." },
  { level: 1, topic: "Toán tư duy", emoji: "🍎 🍎 🍎 🍌", text: "Quả nào nhiều hơn?", choices: ["Quả táo", "Quả chuối", "Bằng nhau"], answer: "Quả táo", explain: "Có 3 quả táo và chỉ có 1 quả chuối, nên táo nhiều hơn." },
  { level: 1, topic: "Toán tư duy", emoji: "🔢", text: "Đâu là số 3?", choices: ["5", "3", "1"], answer: "3", explain: "Đây là số 3. Bé giơ 3 ngón tay nào!" },
  { level: 1, topic: "Toán tư duy", emoji: "🔴 🔵 🔴 🔵 ❓", text: "Tiếp theo là hình nào?", choices: ["🔴", "🔵", "🟢"], answer: "🔴", explain: "Đỏ, xanh, đỏ, xanh... Tiếp theo là hình màu đỏ." },
  { level: 1, topic: "Toán tư duy", emoji: "🐶 🐱 🐶 🐱 ❓", text: "Tiếp theo là con vật nào?", choices: ["🐶", "🐱", "🐰"], answer: "🐶", explain: "Chó, mèo, chó, mèo... Tiếp theo là con chó." },
  { level: 1, topic: "Toán tư duy", emoji: "🍎 🍌 🍇 🚗", text: "Cái nào không phải là quả?", choices: ["🍌 Quả chuối", "🚗 Ô tô", "🍇 Quả nho"], answer: "🚗 Ô tô", explain: "Chuối, nho, táo là quả. Ô tô là xe, không phải quả." },
  { level: 1, topic: "Toán tư duy", emoji: "🐶 🐱 🐰 ✈️", text: "Cái nào không phải là con vật?", choices: ["🐱 Con mèo", "✈️ Máy bay", "🐰 Con thỏ"], answer: "✈️ Máy bay", explain: "Chó, mèo, thỏ là con vật. Máy bay là phương tiện giao thông." },
  { level: 1, topic: "Toán tư duy", emoji: "🧢", text: "Bé đội mũ ở đâu?", choices: ["Trên đầu", "Dưới chân", "Trong túi áo"], answer: "Trên đầu", explain: "Mũ đội ở trên đầu, giày đi ở dưới chân." },
  { level: 1, topic: "Toán tư duy", emoji: "🔍", text: "Nhóm nào có nhiều táo nhất?", choices: ["🍎", "🍎 🍎 🍎", "🍎 🍎"], answer: "🍎 🍎 🍎", explain: "Nhóm có 3 quả táo là nhiều nhất." },
  // ================= TOÁN TƯ DUY – VỪA =================
  { level: 2, topic: "Toán tư duy", emoji: "🍎 🍎 ➕ 🍎", text: "Có 2 quả táo, thêm 1 quả nữa. Có tất cả mấy quả táo?", choices: ["2", "3", "4"], answer: "3", explain: "2 quả thêm 1 quả là 3 quả táo." },
  { level: 2, topic: "Toán tư duy", emoji: "🎈 🎈 🎈", text: "Có 3 quả bóng bay, bay mất 1 quả. Còn lại mấy quả?", choices: ["1", "2", "3"], answer: "2", explain: "3 quả bớt đi 1 quả, còn lại 2 quả bóng bay." },
  { level: 2, topic: "Toán tư duy", emoji: "🔺 🔵 🔺 🟦 🔺", text: "Có mấy hình tam giác?", choices: ["2", "3", "4"], answer: "3", explain: "Bé đếm các hình tam giác: 1, 2, 3. Có 3 hình tam giác." },
  { level: 2, topic: "Toán tư duy", emoji: "🟦 🔵 🟦 🔺", text: "Có mấy hình vuông?", choices: ["1", "2", "3"], answer: "2", explain: "Bé đếm các hình vuông: 1, 2. Có 2 hình vuông." },
  { level: 2, topic: "Toán tư duy", emoji: "1️⃣ 2️⃣ 3️⃣ ❓", text: "Số nào đứng ngay sau số 3?", choices: ["2", "4", "5"], answer: "4", explain: "Bé đếm: 1, 2, 3, 4. Sau số 3 là số 4." },
  { level: 2, topic: "Toán tư duy", emoji: "🔺 🔵 🟦 🔺 🔵 ❓", text: "Tiếp theo là hình nào?", choices: ["🔺", "🔵", "🟦"], answer: "🟦", explain: "Tam giác, tròn, vuông, rồi lại tam giác, tròn... Tiếp theo là hình vuông." },
  { level: 2, topic: "Toán tư duy", emoji: "🍎 🍌 🍇 🍎 🍌 ❓", text: "Tiếp theo là quả gì?", choices: ["🍎", "🍌", "🍇"], answer: "🍇", explain: "Táo, chuối, nho, rồi lại táo, chuối... Tiếp theo là quả nho." },
  { level: 2, topic: "Toán tư duy", emoji: "🚲", text: "Chiếc xe đạp thường có mấy bánh xe?", choices: ["1", "2", "4"], answer: "2", explain: "Xe đạp thường có 2 bánh: bánh trước và bánh sau." },
  { level: 2, topic: "Toán tư duy", emoji: "🚗", text: "Chiếc ô tô con có mấy bánh xe?", choices: ["2", "3", "4"], answer: "4", explain: "Ô tô con có 4 bánh xe." },
  { level: 2, topic: "Toán tư duy", emoji: "👟 👟", text: "Một đôi giày có mấy chiếc?", choices: ["1", "2", "3"], answer: "2", explain: "Một đôi giày có 2 chiếc, mỗi chân đi 1 chiếc." },
  { level: 2, topic: "Toán tư duy", image: "images/co-viet-nam.svg", text: "Ngôi sao trên lá cờ Việt Nam có mấy cánh?", choices: ["3", "5", "6"], answer: "5", explain: "Ngôi sao vàng trên lá cờ Việt Nam có 5 cánh." },
  { level: 2, topic: "Toán tư duy", emoji: "🐥 🐥 🐥 🐥 🦆 🦆", text: "Con nào ít hơn?", choices: ["🐥 Gà con", "🦆 Vịt", "Bằng nhau"], answer: "🦆 Vịt", explain: "Có 4 chú gà con và 2 con vịt. Vịt ít hơn." },
  { level: 2, topic: "Toán tư duy", emoji: "🐶 🐶 🐱 🐱 🐱", text: "Con nào nhiều hơn?", choices: ["🐶 Chó", "🐱 Mèo", "Bằng nhau"], answer: "🐱 Mèo", explain: "Có 3 con mèo và 2 con chó. Mèo nhiều hơn." },
  { level: 2, topic: "Toán tư duy", emoji: "🍎 🍎 🍌 🍌", text: "Số táo và số chuối thế nào?", choices: ["Táo nhiều hơn", "Chuối nhiều hơn", "Bằng nhau"], answer: "Bằng nhau", explain: "Có 2 quả táo và 2 quả chuối. Hai nhóm bằng nhau." },
  { level: 2, topic: "Toán tư duy", emoji: "⭐ ⭐ ⭐ ⭐ ⭐", text: "Có mấy ngôi sao?", choices: ["4", "5", "6"], answer: "5", explain: "Bé đếm nhé: 1, 2, 3, 4, 5. Có 5 ngôi sao." },
  { level: 2, topic: "Toán tư duy", emoji: "🐥 🐥 🐥 🐥", text: "Số nào chỉ đúng số gà con?", choices: ["3", "4", "5"], answer: "4", explain: "Bé đếm nhé: 1, 2, 3, 4. Có 4 chú gà con." },
  { level: 2, topic: "Toán tư duy", emoji: "🦶", text: "Một bàn chân có mấy ngón chân?", choices: ["3", "5", "10"], answer: "5", explain: "Bé đếm ngón chân nhé: 1, 2, 3, 4, 5." },
  { level: 2, topic: "Toán tư duy", emoji: "🍎 🍓 🍌 🍒", text: "Quả nào không có màu đỏ?", choices: ["🍓", "🍌", "🍒"], answer: "🍌", explain: "Táo, dâu tây, anh đào màu đỏ. Quả chuối màu vàng." },
  { level: 2, topic: "Toán tư duy", emoji: "🔍", text: "Hình nào có 3 góc?", choices: ["🔵", "🔺", "🟦"], answer: "🔺", explain: "Hình tam giác có 3 góc. Hình vuông có 4 góc. Hình tròn không có góc." },
  { level: 2, topic: "Toán tư duy", emoji: "🔍", text: "Hình nào không có góc nào?", choices: ["🔺", "🟦", "🔵"], answer: "🔵", explain: "Hình tròn không có góc nào cả." },
  { level: 2, topic: "Toán tư duy", emoji: "🚲", text: "Bánh xe đạp có dạng hình gì?", choices: ["Hình tròn", "Hình vuông", "Hình tam giác"], answer: "Hình tròn", explain: "Bánh xe hình tròn nên lăn được." },
  { level: 2, topic: "Toán tư duy", emoji: "📕", text: "Quyển sách thường có dạng hình gì?", choices: ["Hình tròn", "Hình chữ nhật", "Hình tam giác"], answer: "Hình chữ nhật", explain: "Quyển sách thường có dạng hình chữ nhật, có 4 góc." },
  { level: 2, topic: "Toán tư duy", emoji: "3️⃣", text: "Nhóm nào có 3 con vật?", choices: ["🐶 🐶", "🐱 🐱 🐱", "🐰 🐰 🐰 🐰"], answer: "🐱 🐱 🐱", explain: "Nhóm mèo có 3 con: 1, 2, 3." },
  // ================= TOÁN TƯ DUY – KHÓ =================
  { level: 3, topic: "Toán tư duy", emoji: "🐰 🐰 🐰 🥕 🥕", text: "Mỗi chú thỏ cần 1 củ cà rốt. Còn thiếu mấy củ?", choices: ["1", "2", "3"], answer: "1", explain: "Có 3 chú thỏ mà chỉ có 2 củ cà rốt, nên còn thiếu 1 củ." },
  { level: 3, topic: "Toán tư duy", emoji: "🍬 🍬 🍬 ➕ 🍬 🍬", text: "Bé có 3 cái kẹo, mẹ cho thêm 2 cái. Bé có tất cả mấy cái kẹo?", choices: ["4", "5", "6"], answer: "5", explain: "3 cái thêm 2 cái là 5 cái kẹo. Bé đếm nhé: 1, 2, 3, 4, 5." },
  { level: 3, topic: "Toán tư duy", emoji: "🍪 🍪 🍪 🍪", text: "Có 4 cái bánh, bé ăn mất 2 cái. Còn lại mấy cái bánh?", choices: ["1", "2", "3"], answer: "2", explain: "4 cái bánh bớt đi 2 cái, còn lại 2 cái." },
  { level: 3, topic: "Toán tư duy", emoji: "🐞 🐞 🐞 🐞 🐞 🐞", text: "Có mấy con bọ rùa?", choices: ["5", "6", "7"], answer: "6", explain: "Bé đếm nhé: 1, 2, 3, 4, 5, 6. Có 6 con bọ rùa." },
  { level: 3, topic: "Toán tư duy", emoji: "🔢", text: "Số nào lớn nhất?", choices: ["2", "5", "3"], answer: "5", explain: "Bé đếm: 1, 2, 3, 4, 5. Số 5 đứng sau cùng nên lớn nhất." },
  { level: 3, topic: "Toán tư duy", emoji: "🔢", text: "Số nào bé nhất?", choices: ["4", "1", "3"], answer: "1", explain: "Bé đếm: 1, 2, 3, 4. Số 1 đứng đầu tiên nên bé nhất." },
  { level: 3, topic: "Toán tư duy", emoji: "❓ 5️⃣", text: "Số nào đứng ngay trước số 5?", choices: ["3", "4", "6"], answer: "4", explain: "Bé đếm: 1, 2, 3, 4, 5. Đứng ngay trước số 5 là số 4." },
  { level: 3, topic: "Toán tư duy", emoji: "⭐ ⭐ 🌙 ⭐ ⭐ ❓", text: "Tiếp theo là hình nào?", choices: ["⭐", "🌙", "☀️"], answer: "🌙", explain: "Hai ngôi sao rồi một mặt trăng, cứ lặp lại như vậy. Tiếp theo là mặt trăng." },
  { level: 3, topic: "Toán tư duy", emoji: "🍎 🍌 🍌 🍎 🍌 🍌 ❓", text: "Tiếp theo là quả gì?", choices: ["🍎", "🍌", "🍇"], answer: "🍎", explain: "Một quả táo, hai quả chuối, rồi lặp lại. Tiếp theo là quả táo." },
  { level: 3, topic: "Toán tư duy", emoji: "🖐️ 🖐️", text: "Hai bàn tay có tất cả mấy ngón tay?", choices: ["5", "8", "10"], answer: "10", explain: "Mỗi bàn tay có 5 ngón. Hai bàn tay có 10 ngón." },
  { level: 3, topic: "Toán tư duy", emoji: "🔺", text: "Hình tam giác có mấy cạnh?", choices: ["2", "3", "4"], answer: "3", explain: "Hình tam giác có 3 cạnh và 3 góc." },
  { level: 3, topic: "Toán tư duy", emoji: "🟦", text: "Hình vuông có mấy góc?", choices: ["3", "4", "5"], answer: "4", explain: "Hình vuông có 4 góc và 4 cạnh dài bằng nhau." },
  { level: 3, topic: "Toán tư duy", emoji: "🐔 🐔", text: "Hai con gà có tất cả mấy cái chân?", choices: ["2", "4", "6"], answer: "4", explain: "Mỗi con gà có 2 chân. 2 chân với 2 chân là 4 chân." },
  { level: 3, topic: "Toán tư duy", emoji: "👨 👦", text: "Bố cao hơn bé. Vậy ai thấp hơn?", choices: ["Bố", "Bé", "Hai người cao bằng nhau"], answer: "Bé", explain: "Bố cao hơn bé, nghĩa là bé thấp hơn bố." },
  { level: 3, topic: "Toán tư duy", emoji: "👧 👦", text: "Bạn Na đứng trước bạn Bin. Vậy ai đứng sau?", choices: ["Bạn Na", "Bạn Bin", "Không có ai"], answer: "Bạn Bin", explain: "Na đứng trước thì Bin đứng sau." },
  { level: 3, topic: "Toán tư duy", emoji: "🪑", text: "Cái ghế có 4 chân, bị gãy mất 1 chân. Còn lại mấy chân?", choices: ["2", "3", "4"], answer: "3", explain: "4 chân bớt đi 1 chân, còn lại 3 chân." },
  { level: 3, topic: "Toán tư duy", emoji: "🍪 🍪 👧 👦", text: "Có 2 cái bánh chia đều cho 2 bạn. Mỗi bạn được mấy cái?", choices: ["1", "2", "3"], answer: "1", explain: "2 cái bánh chia đều cho 2 bạn thì mỗi bạn được 1 cái." },
  { level: 3, topic: "Toán tư duy", emoji: "🥇 🥈 🥉", text: "Bạn về đích đầu tiên được nhận huy chương gì?", choices: ["🥇 Huy chương vàng", "🥈 Huy chương bạc", "🥉 Huy chương đồng"], answer: "🥇 Huy chương vàng", explain: "Về nhất được huy chương vàng, về nhì được huy chương bạc, về ba được huy chương đồng." },
  { level: 3, topic: "Toán tư duy", emoji: "📅", text: "Hôm nay là thứ Hai, ngày mai là thứ mấy?", choices: ["Thứ Ba", "Chủ nhật", "Thứ Sáu"], answer: "Thứ Ba", explain: "Sau thứ Hai là thứ Ba." },
  // ================= ĐỘNG VẬT =================
  { level: 1, topic: "Động vật", emoji: "🐱", text: "Con mèo kêu thế nào?", choices: ["Meo meo", "Gâu gâu", "Cạp cạp"], answer: "Meo meo", explain: "Con mèo kêu “meo meo”. Con chó kêu “gâu gâu”." },
  { level: 1, topic: "Động vật", emoji: "🐶", text: "Con chó kêu thế nào?", choices: ["Gâu gâu", "Meo meo", "Ò ó o"], answer: "Gâu gâu", explain: "Con chó kêu “gâu gâu” và rất quý chủ." },
  { level: 1, topic: "Động vật", emoji: "🦆", text: "Con vịt kêu thế nào?", choices: ["Cạp cạp", "Meo meo", "Ò ó o"], answer: "Cạp cạp", explain: "Con vịt kêu “cạp cạp” và bơi rất giỏi." },
  { level: 1, topic: "Động vật", emoji: "🐓", text: "Gà trống gáy thế nào?", choices: ["Ò ó o", "Gâu gâu", "Ộp ộp"], answer: "Ò ó o", explain: "Gà trống gáy “ò ó o” để đánh thức mọi người dậy." },
  { level: 1, topic: "Động vật", emoji: "🐟", text: "Con cá sống ở đâu?", choices: ["Dưới nước", "Trên cây", "Trong tủ lạnh"], answer: "Dưới nước", explain: "Con cá sống ở dưới nước, bơi bằng vây và đuôi." },
  { level: 1, topic: "Động vật", emoji: "🔍", text: "Con vật nào có cái vòi rất dài?", choices: ["🐘 Con voi", "🐱 Con mèo", "🐔 Con gà"], answer: "🐘 Con voi", explain: "Con voi dùng cái vòi dài để lấy thức ăn và uống nước." },
  { level: 1, topic: "Động vật", emoji: "🐰", text: "Con thỏ thích ăn gì nhất?", choices: ["🥕 Cà rốt", "🐟 Cá", "🍬 Kẹo"], answer: "🥕 Cà rốt", explain: "Con thỏ rất thích ăn cà rốt và rau xanh." },
  { level: 1, topic: "Động vật", emoji: "🐒", text: "Con khỉ rất thích ăn quả gì?", choices: ["🍌 Quả chuối", "🌶️ Quả ớt", "🍋 Quả chanh"], answer: "🍌 Quả chuối", explain: "Con khỉ thích ăn chuối và leo trèo rất giỏi." },
  { level: 1, topic: "Động vật", emoji: "🐮", text: "Con bò thích ăn gì?", choices: ["🌿 Cỏ", "🐟 Cá", "🍬 Kẹo"], answer: "🌿 Cỏ", explain: "Con bò thích ăn cỏ non và rơm." },
  { level: 1, topic: "Động vật", emoji: "🐱", text: "Con mèo thích bắt con gì?", choices: ["🐭 Con chuột", "🐘 Con voi", "🐯 Con hổ"], answer: "🐭 Con chuột", explain: "Mèo rất giỏi bắt chuột." },
  { level: 1, topic: "Động vật", emoji: "🐶 🐦 🐟", text: "Con vật nào biết bay?", choices: ["🐶 Con chó", "🐦 Con chim", "🐟 Con cá"], answer: "🐦 Con chim", explain: "Con chim có đôi cánh nên biết bay." },
  { level: 1, topic: "Động vật", emoji: "🦒", text: "Hươu cao cổ có cái cổ thế nào?", choices: ["Rất dài", "Rất ngắn", "Không có cổ"], answer: "Rất dài", explain: "Hươu cao cổ có cái cổ rất dài để ăn lá trên cây cao." },
  { level: 2, topic: "Động vật", emoji: "🥛", text: "Con vật nào cho chúng ta sữa để uống?", choices: ["🐄 Con bò", "🐔 Con gà", "🐟 Con cá"], answer: "🐄 Con bò", explain: "Bò sữa cho chúng ta sữa thơm ngon." },
  { level: 2, topic: "Động vật", emoji: "🐯", text: "Con hổ sống ở đâu?", choices: ["Trong rừng", "Dưới biển", "Trong nhà"], answer: "Trong rừng", explain: "Con hổ là con vật sống trong rừng, rất to và khỏe." },
  { level: 2, topic: "Động vật", emoji: "🐝", text: "Con ong làm ra gì?", choices: ["🍯 Mật ong", "🥛 Sữa", "🥚 Trứng"], answer: "🍯 Mật ong", explain: "Những chú ong chăm chỉ hút mật hoa để làm ra mật ong." },
  { level: 2, topic: "Động vật", emoji: "🐔", text: "Con gà mái đẻ ra gì?", choices: ["🥚 Trứng", "🥛 Sữa", "🍯 Mật ong"], answer: "🥚 Trứng", explain: "Gà mái đẻ trứng, rồi ấp trứng để nở ra gà con." },
  { level: 2, topic: "Động vật", emoji: "🐌", text: "Con ốc sên bò thế nào?", choices: ["Rất chậm", "Rất nhanh", "Bay vèo vèo"], answer: "Rất chậm", explain: "Con ốc sên bò rất chậm, chậm ơi là chậm." },
  { level: 2, topic: "Động vật", emoji: "🐠", text: "Con cá bơi bằng gì?", choices: ["Vây và đuôi", "Hai cái chân", "Đôi cánh"], answer: "Vây và đuôi", explain: "Con cá không có chân. Cá bơi bằng vây và đuôi." },
  { level: 2, topic: "Động vật", emoji: "🌊", text: "Con vật nào sống ở dưới biển?", choices: ["🐬 Cá heo", "🐔 Con gà", "🐰 Con thỏ"], answer: "🐬 Cá heo", explain: "Cá heo sống ở biển, bơi rất giỏi và rất thông minh." },
  { level: 2, topic: "Động vật", emoji: "🔍", text: "Con vật nào có cái mai cứng trên lưng?", choices: ["🐢 Con rùa", "🐱 Con mèo", "🐔 Con gà"], answer: "🐢 Con rùa", explain: "Con rùa có cái mai cứng để bảo vệ cơ thể." },
  { level: 2, topic: "Động vật", emoji: "🐦 🌳", text: "Chim thường làm tổ ở đâu?", choices: ["Trên cây", "Dưới nước", "Trong tủ lạnh"], answer: "Trên cây", explain: "Chim làm tổ trên cành cây để đẻ trứng." },
  { level: 3, topic: "Động vật", emoji: "🥚", text: "Con vật nào đẻ trứng?", choices: ["🐔 Con gà", "🐄 Con bò", "🐶 Con chó"], answer: "🐔 Con gà", explain: "Gà, vịt, chim đẻ trứng. Bò mẹ, chó mẹ sinh ra con." },
  { level: 3, topic: "Động vật", emoji: "🐛", text: "Con sâu lớn lên sẽ hóa thành con gì?", choices: ["🦋 Con bướm", "🐦 Con chim", "🐜 Con kiến"], answer: "🦋 Con bướm", explain: "Sâu ăn lá lớn dần, thành con nhộng, rồi hóa thành con bướm xinh đẹp." },
  { level: 3, topic: "Động vật", emoji: "🔍", text: "Con nòng nọc lớn lên sẽ thành con gì?", choices: ["🐸 Con ếch", "🐟 Con cá", "🐢 Con rùa"], answer: "🐸 Con ếch", explain: "Nòng nọc sống dưới nước, lớn lên mọc chân, rụng đuôi rồi thành con ếch." },
  { level: 3, topic: "Động vật", emoji: "👑", text: "Con vật nào được gọi là “chúa sơn lâm”?", choices: ["🐯 Con hổ", "🐰 Con thỏ", "🐔 Con gà"], answer: "🐯 Con hổ", explain: "Con hổ rất khỏe, được gọi là “chúa sơn lâm”, nghĩa là vua của núi rừng." },
  { level: 3, topic: "Động vật", emoji: "🔍", text: "Con vật nào có cái túi trước bụng để đựng con?", choices: ["🦘 Chuột túi", "🐘 Con voi", "🐔 Con gà"], answer: "🦘 Chuột túi", explain: "Chuột túi mẹ đựng con trong cái túi trước bụng." },
  // ================= RAU QUẢ, DINH DƯỠNG =================
  { level: 1, topic: "Rau quả", emoji: "🍌", text: "Quả chuối chín có màu gì?", choices: ["Màu vàng", "Màu tím", "Màu xanh dương"], answer: "Màu vàng", explain: "Quả chuối chín có màu vàng." },
  { level: 1, topic: "Rau quả", emoji: "🍅", text: "Quả cà chua chín có màu gì?", choices: ["Màu đỏ", "Màu đen", "Màu tím"], answer: "Màu đỏ", explain: "Quả cà chua chín có màu đỏ tươi." },
  { level: 1, topic: "Rau quả", emoji: "🥕", text: "Củ cà rốt có màu gì?", choices: ["Màu cam", "Màu xanh dương", "Màu đen"], answer: "Màu cam", explain: "Củ cà rốt có màu cam." },
  { level: 1, topic: "Rau quả", emoji: "🍉", text: "Quả dưa hấu bổ ra, ruột có màu gì?", choices: ["Màu đỏ", "Màu xanh dương", "Màu đen"], answer: "Màu đỏ", explain: "Dưa hấu vỏ xanh, ruột đỏ, ăn rất mát." },
  { level: 2, topic: "Rau quả", emoji: "🍋", text: "Quả chanh có vị gì?", choices: ["Chua", "Ngọt như kẹo", "Mặn"], answer: "Chua", explain: "Quả chanh có vị chua." },
  { level: 2, topic: "Dinh dưỡng", emoji: "💪", text: "Ăn gì giúp bé khỏe mạnh?", choices: ["🥦 Rau xanh", "🍬 Thật nhiều kẹo", "🥤 Nước ngọt"], answer: "🥦 Rau xanh", explain: "Rau xanh có nhiều chất tốt giúp bé khỏe mạnh." },
  { level: 2, topic: "Dinh dưỡng", emoji: "🍬 🦷", text: "Ăn quá nhiều kẹo thì răng sẽ thế nào?", choices: ["Bị sâu răng", "Trắng sáng hơn", "Mọc dài ra"], answer: "Bị sâu răng", explain: "Ăn nhiều kẹo dễ bị sâu răng. Bé nhớ ăn ít kẹo thôi nhé." },
  { level: 2, topic: "Dinh dưỡng", emoji: "🧒", text: "Bé uống gì để cao lớn, xương chắc khỏe?", choices: ["🥛 Sữa", "🥤 Nước ngọt có ga", "☕ Cà phê"], answer: "🥛 Sữa", explain: "Uống sữa giúp bé cao lớn, xương chắc khỏe." },
  { level: 2, topic: "Dinh dưỡng", emoji: "🌾", text: "Hạt gạo nấu chín thành món gì?", choices: ["🍚 Cơm", "🍞 Bánh mì", "🥛 Sữa"], answer: "🍚 Cơm", explain: "Gạo nấu chín thành cơm. Bánh mì làm từ bột mì." },

  // ================= BẢN THÂN, VỆ SINH =================
  { level: 1, topic: "Bản thân", emoji: "🖼️", text: "Chúng ta nhìn mọi vật bằng gì?", choices: ["👀 Đôi mắt", "👂 Đôi tai", "👃 Cái mũi"], answer: "👀 Đôi mắt", explain: "Đôi mắt giúp chúng ta nhìn thấy mọi vật xung quanh." },
  { level: 1, topic: "Bản thân", emoji: "🎵", text: "Chúng ta nghe bằng gì?", choices: ["👂 Đôi tai", "👀 Đôi mắt", "👃 Cái mũi"], answer: "👂 Đôi tai", explain: "Chúng ta nghe bằng tai. Mũi dùng để ngửi." },
  { level: 1, topic: "Bản thân", emoji: "🌸", text: "Chúng ta ngửi mùi thơm bằng gì?", choices: ["👃 Cái mũi", "👂 Cái tai", "🦶 Bàn chân"], answer: "👃 Cái mũi", explain: "Cái mũi giúp chúng ta ngửi được mùi thơm của hoa." },
  { level: 1, topic: "Vệ sinh", emoji: "🦷", text: "Bé dùng gì để đánh răng?", choices: ["Bàn chải", "Cái lược", "Cái thìa"], answer: "Bàn chải", explain: "Bé đánh răng bằng bàn chải buổi sáng và buổi tối." },
  { level: 1, topic: "Vệ sinh", emoji: "🍽️", text: "Trước khi ăn, bé cần làm gì?", choices: ["🧼 Rửa tay sạch sẽ", "😴 Đi ngủ", "📺 Xem ti vi"], answer: "🧼 Rửa tay sạch sẽ", explain: "Rửa tay bằng xà phòng giúp đuổi vi khuẩn đi, bé sẽ không bị ốm." },
  { level: 2, topic: "Vệ sinh", emoji: "📺", text: "Xem ti vi thế nào là tốt cho mắt?", choices: ["Ngồi xa, xem một lúc thôi", "Ngồi thật gần", "Xem thật lâu cả ngày"], answer: "Ngồi xa, xem một lúc thôi", explain: "Xem ti vi quá gần, quá lâu sẽ làm đau mắt." },
  { level: 2, topic: "Bản thân", emoji: "❄️", text: "Trời lạnh, bé mặc gì?", choices: ["🧥 Áo ấm", "🩱 Đồ bơi", "🎽 Áo ba lỗ"], answer: "🧥 Áo ấm", explain: "Trời lạnh, bé mặc áo ấm, quàng khăn và đi tất." },
  { level: 2, topic: "Bản thân", emoji: "🥵", text: "Trời nóng, bé nên mặc gì?", choices: ["Quần áo mỏng, mát", "Áo ấm thật dày", "Áo mưa"], answer: "Quần áo mỏng, mát", explain: "Trời nóng bé mặc quần áo mỏng cho mát. Trời lạnh mới mặc áo ấm." },
  { level: 2, topic: "Vệ sinh", emoji: "😷", text: "Khi bị ho, bé nên làm gì?", choices: ["Che miệng bằng khăn hoặc khuỷu tay", "Ho vào mặt bạn", "Hét thật to"], answer: "Che miệng bằng khăn hoặc khuỷu tay", explain: "Che miệng khi ho để không lây bệnh cho các bạn." },
  // ================= AN TOÀN =================
  { level: 1, topic: "An toàn", emoji: "🔥", text: "Thấy lửa, bé nên làm gì?", choices: ["Tránh xa", "Lại gần nghịch", "Lấy tay sờ thử"], answer: "Tránh xa", explain: "Lửa rất nóng, có thể làm bé bị bỏng. Bé tránh xa lửa nhé." },
  { level: 2, topic: "An toàn", emoji: "🔌", text: "Thấy ổ điện, bé nên làm gì?", choices: ["Không chạm vào", "Cho tay vào thử", "Chọc que vào"], answer: "Không chạm vào", explain: "Ổ điện rất nguy hiểm. Bé không bao giờ chạm vào ổ điện." },
  { level: 2, topic: "An toàn", emoji: "🍭", text: "Người lạ cho kẹo và rủ đi chơi, bé làm gì?", choices: ["Không đi, báo ngay cho bố mẹ", "Đi theo người lạ", "Nhận kẹo rồi đi theo"], answer: "Không đi, báo ngay cho bố mẹ", explain: "Bé không đi theo người lạ, dù được cho kẹo hay đồ chơi." },
  { level: 2, topic: "An toàn", emoji: "🌊", text: "Bé muốn chơi gần ao, hồ thì phải thế nào?", choices: ["Có người lớn đi cùng", "Đi một mình", "Rủ các bạn nhỏ đi"], answer: "Có người lớn đi cùng", explain: "Chơi gần ao, hồ rất nguy hiểm. Bé chỉ đến gần khi có người lớn đi cùng." },
  { level: 3, topic: "An toàn", emoji: "☎️ 🔥", text: "Khi có đám cháy, người lớn gọi số điện thoại nào?", choices: ["114", "115", "113"], answer: "114", explain: "114 là số gọi cứu hỏa, 115 gọi cấp cứu, 113 gọi công an." },
  { level: 3, topic: "An toàn", emoji: "🏬", text: "Bị lạc bố mẹ ở siêu thị, bé nên làm gì?", choices: ["Đứng yên, nhờ cô chú bảo vệ giúp", "Đi theo người lạ", "Chạy ra ngoài đường"], answer: "Đứng yên, nhờ cô chú bảo vệ giúp", explain: "Bé đứng yên, nhờ cô chú bảo vệ hoặc nhân viên gọi bố mẹ. Bé nhớ tên và số điện thoại của bố mẹ nhé." },

  // ================= GIAO THÔNG =================
  { level: 1, topic: "Giao thông", emoji: "☁️", text: "Phương tiện nào bay trên bầu trời?", choices: ["✈️ Máy bay", "🚢 Tàu thủy", "🚲 Xe đạp"], answer: "✈️ Máy bay", explain: "Máy bay bay trên bầu trời, chở mọi người đi thật xa." },
  { level: 1, topic: "Giao thông", emoji: "🏞️", text: "Phương tiện nào đi ở dưới nước?", choices: ["⛵ Thuyền", "🚗 Ô tô", "🚲 Xe đạp"], answer: "⛵ Thuyền", explain: "Thuyền, tàu thủy đi trên sông, trên biển." },
  { level: 2, topic: "Giao thông", emoji: "🚦", text: "Đèn giao thông màu gì thì xe phải dừng lại?", choices: ["🔴 Màu đỏ", "🟢 Màu xanh", "🟣 Màu tím"], answer: "🔴 Màu đỏ", explain: "Đèn đỏ thì dừng lại, đèn xanh thì được đi." },
  { level: 2, topic: "Giao thông", emoji: "🛵", text: "Ngồi trên xe máy, bé phải đội gì?", choices: ["Mũ bảo hiểm", "Mũ sinh nhật", "Không cần đội gì"], answer: "Mũ bảo hiểm", explain: "Mũ bảo hiểm giúp bảo vệ đầu của bé." },
  { level: 2, topic: "Giao thông", emoji: "🏥", text: "Xe nào chở người bệnh đến bệnh viện?", choices: ["🚑 Xe cứu thương", "🚒 Xe cứu hỏa", "🚌 Xe buýt"], answer: "🚑 Xe cứu thương", explain: "Xe cứu thương kêu “bíu bo” để đưa người bệnh đến bệnh viện thật nhanh." },
  { level: 2, topic: "Giao thông", emoji: "🚸", text: "Khi đi qua đường, bé phải làm gì?", choices: ["Nắm tay người lớn", "Chạy thật nhanh một mình", "Vừa đi vừa chơi"], answer: "Nắm tay người lớn", explain: "Qua đường, bé luôn nắm chặt tay người lớn." },
  { level: 2, topic: "Giao thông", emoji: "🛤️", text: "Phương tiện nào chạy trên đường ray?", choices: ["🚆 Tàu hỏa", "✈️ Máy bay", "⛵ Thuyền"], answer: "🚆 Tàu hỏa", explain: "Tàu hỏa chạy trên đường ray, kêu “xình xịch”." },
  { level: 2, topic: "Giao thông", emoji: "🚗", text: "Bé nên chơi ở đâu?", choices: ["Trong sân, công viên", "Dưới lòng đường", "Giữa ngã tư"], answer: "Trong sân, công viên", explain: "Lòng đường có nhiều xe cộ qua lại. Bé chơi ở nơi an toàn nhé." },
  { level: 3, topic: "Giao thông", emoji: "🟢", text: "Đèn giao thông màu xanh bật sáng nghĩa là gì?", choices: ["Xe cộ được đi", "Xe cộ phải dừng lại", "Mọi người đi ngủ"], answer: "Xe cộ được đi", explain: "Đèn xanh thì xe cộ được đi. Đèn đỏ mới phải dừng lại." },
  { level: 3, topic: "Giao thông", emoji: "🚒", text: "Xe cứu hỏa dùng để làm gì?", choices: ["Chữa cháy", "Chở người bệnh", "Chở học sinh"], answer: "Chữa cháy", explain: "Xe cứu hỏa dùng để chữa cháy. Xe cứu thương mới chở người bệnh." },

  // ================= NGHỀ NGHIỆP =================
  { level: 1, topic: "Nghề nghiệp", emoji: "🏫", text: "Ai dạy các bé học ở trường mầm non?", choices: ["Cô giáo", "Bác sĩ", "Chú phi công"], answer: "Cô giáo", explain: "Cô giáo dạy các bé hát, múa, vẽ và kể chuyện." },
  { level: 1, topic: "Nghề nghiệp", emoji: "🤒", text: "Khi bé bị ốm, ai khám bệnh cho bé?", choices: ["👩‍⚕️ Bác sĩ", "👨‍🍳 Đầu bếp", "👷 Chú công nhân"], answer: "👩‍⚕️ Bác sĩ", explain: "Bác sĩ khám bệnh, chữa bệnh giúp mọi người mau khỏe." },
  { level: 2, topic: "Nghề nghiệp", emoji: "✈️", text: "Ai là người lái máy bay?", choices: ["Chú phi công", "Chú đầu bếp", "Cô giáo"], answer: "Chú phi công", explain: "Chú phi công lái máy bay đưa mọi người đi xa." },
  { level: 2, topic: "Nghề nghiệp", emoji: "👩‍⚕️", text: "Bác sĩ làm việc ở đâu?", choices: ["🏥 Bệnh viện", "🏫 Trường học", "🌾 Cánh đồng"], answer: "🏥 Bệnh viện", explain: "Bác sĩ làm việc ở bệnh viện để chữa bệnh cho mọi người." },
  { level: 2, topic: "Nghề nghiệp", emoji: "👷", text: "Chú công nhân xây dựng làm gì?", choices: ["Xây nhà", "Chữa bệnh", "Dạy học"], answer: "Xây nhà", explain: "Chú công nhân xây dựng xây nhà, xây trường học." },
  { level: 2, topic: "Nghề nghiệp", emoji: "👨‍🌾", text: "Bác nông dân làm việc ở đâu?", choices: ["🌾 Cánh đồng", "🏥 Bệnh viện", "🎪 Rạp xiếc"], answer: "🌾 Cánh đồng", explain: "Bác nông dân làm việc trên cánh đồng, trồng lúa, trồng rau." },
  { level: 2, topic: "Nghề nghiệp", emoji: "🔥", text: "Ai dập lửa khi có đám cháy?", choices: ["👨‍🚒 Chú lính cứu hỏa", "👨‍🍳 Chú đầu bếp", "👨‍🌾 Bác nông dân"], answer: "👨‍🚒 Chú lính cứu hỏa", explain: "Chú lính cứu hỏa rất dũng cảm, dùng vòi nước để dập tắt đám cháy." },
  { level: 2, topic: "Nghề nghiệp", emoji: "👨‍🍳", text: "Chú đầu bếp làm công việc gì?", choices: ["Nấu món ăn ngon", "Lái máy bay", "Khám bệnh"], answer: "Nấu món ăn ngon", explain: "Chú đầu bếp nấu những món ăn ngon cho mọi người." },
  { level: 3, topic: "Nghề nghiệp", emoji: "🍚", text: "Hạt gạo có từ cây gì?", choices: ["Cây lúa", "Cây chuối", "Cây dừa"], answer: "Cây lúa", explain: "Bác nông dân trồng lúa, lúa chín cho hạt thóc, xay ra thành hạt gạo." },

  // ================= ĐỒ DÙNG =================
  { level: 1, topic: "Đồ dùng", emoji: "📄", text: "Bé dùng gì để cắt giấy?", choices: ["✂️ Cái kéo", "🥄 Cái thìa", "🧹 Cái chổi"], answer: "✂️ Cái kéo", explain: "Kéo dùng để cắt. Bé dùng kéo thật cẩn thận nhé." },
  { level: 1, topic: "Đồ dùng", emoji: "👧", text: "Bé dùng gì để chải tóc?", choices: ["Cái lược", "Cái chổi", "Cái thìa"], answer: "Cái lược", explain: "Cái lược dùng để chải tóc. Cái chổi dùng để quét nhà." },
  { level: 1, topic: "Đồ dùng", emoji: "🧹", text: "Cái chổi dùng để làm gì?", choices: ["Quét nhà", "Chải tóc", "Đánh răng"], answer: "Quét nhà", explain: "Cái chổi dùng để quét nhà cho sạch." },
  { level: 1, topic: "Đồ dùng", emoji: "👟", text: "Giày dùng để đi ở đâu?", choices: ["Ở chân", "Ở tay", "Trên đầu"], answer: "Ở chân", explain: "Giày để đi ở chân, không đi ở tay." },
  { level: 1, topic: "Đồ dùng", emoji: "💧", text: "Bé dùng gì để uống nước?", choices: ["🥛 Cái cốc", "✂️ Cái kéo", "🧹 Cái chổi"], answer: "🥛 Cái cốc", explain: "Bé rót nước vào cốc để uống." },
  { level: 1, topic: "Đồ dùng", emoji: "🛏️", text: "Khi đi ngủ, bé gối đầu lên gì?", choices: ["Cái gối", "Cái nồi", "Quyển sách"], answer: "Cái gối", explain: "Bé gối đầu lên cái gối êm ái để ngủ ngon." },
  { level: 2, topic: "Đồ dùng", emoji: "🤔", text: "Đồ dùng nào giúp chúng ta biết giờ?", choices: ["⏰ Đồng hồ", "🧸 Gấu bông", "⚽ Quả bóng"], answer: "⏰ Đồng hồ", explain: "Đồng hồ cho chúng ta biết giờ để đi học, đi ngủ đúng giờ." },
  { level: 2, topic: "Đồ dùng", emoji: "🔌", text: "Đồ dùng nào cần có điện mới dùng được?", choices: ["📺 Ti vi", "🧹 Cái chổi", "🥄 Cái thìa"], answer: "📺 Ti vi", explain: "Ti vi cần có điện mới xem được. Bé không tự cắm điện nhé." },
  // ================= THIÊN NHIÊN, MÀU SẮC =================
  { level: 1, topic: "Thiên nhiên", emoji: "🌳", text: "Lá cây thường có màu gì?", choices: ["Màu xanh lá", "Màu tím", "Màu đen"], answer: "Màu xanh lá", explain: "Lá cây thường có màu xanh lá." },
  { level: 1, topic: "Thiên nhiên", emoji: "☀️", text: "Ngày nắng đẹp, bầu trời có màu gì?", choices: ["Màu xanh da trời", "Màu đen", "Màu tím"], answer: "Màu xanh da trời", explain: "Ngày nắng đẹp, bầu trời xanh trong và có mây trắng." },
  { level: 1, topic: "Thiên nhiên", emoji: "🌧️", text: "Khi trời mưa, bé dùng gì để không bị ướt?", choices: ["☂️ Cái ô", "🕶️ Kính râm", "🧢 Mũ lưỡi trai"], answer: "☂️ Cái ô", explain: "Trời mưa, bé che ô hoặc mặc áo mưa để không bị ướt." },
  { level: 1, topic: "Thiên nhiên", emoji: "🧊", text: "Nước đá sờ vào thấy thế nào?", choices: ["Rất lạnh", "Rất nóng", "Mềm như bông"], answer: "Rất lạnh", explain: "Nước đá sờ vào thấy rất lạnh." },
  { level: 2, topic: "Thiên nhiên", emoji: "🌱", text: "Cây cần gì để lớn lên?", choices: ["💧 Nước và ánh nắng", "🍬 Kẹo", "📺 Ti vi"], answer: "💧 Nước và ánh nắng", explain: "Cây cần nước, ánh nắng và không khí để lớn lên." },
  { level: 2, topic: "Thiên nhiên", emoji: "🌅", text: "Mặt trời mọc vào lúc nào?", choices: ["Buổi sáng", "Buổi tối", "Nửa đêm"], answer: "Buổi sáng", explain: "Mặt trời mọc vào buổi sáng. Ban đêm có mặt trăng và các ngôi sao." },
  { level: 2, topic: "Thiên nhiên", emoji: "🌃", text: "Bầu trời ban đêm có gì?", choices: ["🌙 Mặt trăng và ngôi sao", "🌈 Cầu vồng", "☀️ Ông mặt trời"], answer: "🌙 Mặt trăng và ngôi sao", explain: "Ban đêm, bầu trời có mặt trăng và những ngôi sao lấp lánh." },
  { level: 2, topic: "Thiên nhiên", emoji: "🌧️", text: "Mưa rơi xuống từ đâu?", choices: ["☁️ Những đám mây", "🌳 Cái cây", "⛰️ Ngọn núi"], answer: "☁️ Những đám mây", explain: "Nước mưa rơi xuống từ những đám mây trên bầu trời." },
  { level: 2, topic: "Thiên nhiên", emoji: "🌈", text: "Cầu vồng thường xuất hiện khi nào?", choices: ["Sau cơn mưa, khi có nắng", "Vào nửa đêm", "Khi trời có tuyết"], answer: "Sau cơn mưa, khi có nắng", explain: "Sau cơn mưa, khi nắng lên, bầu trời có thể xuất hiện cầu vồng nhiều màu." },
  { level: 3, topic: "Thiên nhiên", emoji: "🏖️", text: "Mùa nào trời nắng nóng nhất?", choices: ["Mùa hè", "Mùa đông", "Mùa thu"], answer: "Mùa hè", explain: "Mùa hè trời nắng và nóng. Mùa đông thì lạnh." },
  { level: 3, topic: "Thiên nhiên", emoji: "💧 🧊", text: "Nước cho vào ngăn đá tủ lạnh sẽ thế nào?", choices: ["Đông lại thành đá", "Nóng lên", "Biến mất"], answer: "Đông lại thành đá", explain: "Ngăn đá rất lạnh nên nước đông lại thành nước đá." },
  { level: 3, topic: "Thiên nhiên", emoji: "🧊 ☀️", text: "Cục nước đá để ngoài nắng sẽ thế nào?", choices: ["Tan chảy thành nước", "To lên gấp đôi", "Biến thành lửa"], answer: "Tan chảy thành nước", explain: "Trời nắng nóng làm nước đá tan chảy thành nước." },
  { level: 3, topic: "Màu sắc", emoji: "🎨", text: "Trộn màu vàng với màu xanh dương được màu gì?", choices: ["Màu xanh lá", "Màu đỏ", "Màu tím"], answer: "Màu xanh lá", explain: "Vàng trộn với xanh dương thành màu xanh lá cây. Bé thử pha màu nhé!" },
  { level: 3, topic: "Màu sắc", emoji: "🎨", text: "Trộn màu đỏ với màu vàng được màu gì?", choices: ["Màu cam", "Màu xanh lá", "Màu đen"], answer: "Màu cam", explain: "Đỏ trộn với vàng thành màu cam, giống màu củ cà rốt." },

  // ================= LỄ HỘI, QUÊ HƯƠNG =================
  { level: 1, topic: "Lễ hội", emoji: "🎂", text: "Ngày sinh nhật, bé thổi gì trên bánh kem?", choices: ["🕯️ Nến", "🎈 Bóng bay", "🍬 Kẹo"], answer: "🕯️ Nến", explain: "Bé thổi nến và ước một điều thật đẹp." },
  { level: 1, topic: "Quê hương", image: "images/co-viet-nam.svg", text: "Lá cờ Việt Nam có màu gì?", choices: ["Nền đỏ, sao vàng", "Nền xanh, sao trắng", "Nền vàng, sao đỏ"], answer: "Nền đỏ, sao vàng", explain: "Lá cờ đỏ sao vàng là lá cờ của đất nước Việt Nam." },
  { level: 2, topic: "Lễ hội", emoji: "🏮", text: "Tết Trung thu, bé được ăn bánh gì?", choices: ["🥮 Bánh nướng, bánh dẻo", "🎂 Bánh sinh nhật", "🍞 Bánh mì"], answer: "🥮 Bánh nướng, bánh dẻo", explain: "Tết Trung thu có trăng tròn, bánh nướng, bánh dẻo và mâm cỗ thật đẹp." },
  { level: 2, topic: "Lễ hội", emoji: "🌕", text: "Tết Trung thu, các bé rước đèn gì?", choices: ["⭐ Đèn ông sao", "🚦 Đèn giao thông", "🔦 Đèn pin"], answer: "⭐ Đèn ông sao", explain: "Đêm Trung thu, các bé rước đèn ông sao, đèn lồng thật vui." },
  { level: 2, topic: "Lễ hội", emoji: "🎆", text: "Ngày Tết, mọi người gói bánh gì?", choices: ["Bánh chưng", "Bánh kem", "Bánh quy"], answer: "Bánh chưng", explain: "Ngày Tết, mọi người gói bánh chưng, bánh tét để đón năm mới." },
  { level: 2, topic: "Lễ hội", emoji: "🌸", text: "Ngày Tết, bé được mừng tuổi bằng gì?", choices: ["🧧 Phong bao lì xì", "🧹 Cái chổi", "🥄 Cái thìa"], answer: "🧧 Phong bao lì xì", explain: "Ngày Tết, bé chúc ông bà, bố mẹ và được mừng tuổi bằng phong bao lì xì đỏ." },
  { level: 2, topic: "Lễ hội", emoji: "🎄", text: "Ông già Noel thường mặc áo màu gì?", choices: ["Màu đỏ", "Màu xanh lá", "Màu đen"], answer: "Màu đỏ", explain: "Ông già Noel mặc bộ áo màu đỏ và có bộ râu trắng." },
  { level: 3, topic: "Lễ hội", emoji: "🎅", text: "Ông già Noel đến vào dịp lễ nào?", choices: ["Lễ Giáng sinh", "Tết Trung thu", "Tết Thiếu nhi"], answer: "Lễ Giáng sinh", explain: "Ông già Noel đến vào dịp lễ Giáng sinh." },
  { level: 3, topic: "Lễ hội", emoji: "🎈 🧒", text: "Tết Thiếu nhi là ngày nào?", choices: ["Ngày 1 tháng 6", "Ngày 20 tháng 11", "Ngày 8 tháng 3"], answer: "Ngày 1 tháng 6", explain: "Ngày 1 tháng 6 là ngày Quốc tế Thiếu nhi. Ngày 20 tháng 11 là ngày Nhà giáo Việt Nam." },

  // ================= BÉ NGOAN =================
  { level: 1, topic: "Bé ngoan", emoji: "🎁", text: "Khi được cho quà, bé nói gì?", choices: ["Con cảm ơn ạ!", "Không thèm!", "Đưa thêm nữa!"], answer: "Con cảm ơn ạ!", explain: "Được cho quà, bé khoanh tay và nói: “Con cảm ơn ạ!”." },
  { level: 1, topic: "Bé ngoan", emoji: "🧸 📦", text: "Chơi xong, bé làm gì với đồ chơi?", choices: ["Cất gọn gàng", "Vứt lung tung", "Ném đi"], answer: "Cất gọn gàng", explain: "Cất đồ chơi gọn gàng giúp lớp học và nhà cửa luôn sạch đẹp." },
  { level: 1, topic: "Bé ngoan", emoji: "👋", text: "Sáng đến lớp gặp cô giáo, bé nói gì?", choices: ["Con chào cô ạ!", "Chúc cô ngủ ngon!", "Tạm biệt cô!"], answer: "Con chào cô ạ!", explain: "Đến lớp, bé khoanh tay chào cô: “Con chào cô ạ!”." },
  { level: 2, topic: "Bé ngoan", emoji: "🤝", text: "Khi bạn bị ngã, bé nên làm gì?", choices: ["Đỡ bạn dậy", "Cười bạn", "Chạy đi chỗ khác"], answer: "Đỡ bạn dậy", explain: "Bé biết giúp đỡ bạn bè là bé ngoan." },
  { level: 2, topic: "Bé ngoan", emoji: "🪀", text: "Bé muốn chơi đồ chơi của bạn thì làm thế nào?", choices: ["Hỏi mượn bạn", "Giật lấy", "Khóc thật to"], answer: "Hỏi mượn bạn", explain: "Bé hỏi mượn và cùng chơi chung với bạn nhé." },
  { level: 2, topic: "Bé ngoan", emoji: "🗑️", text: "Ăn xong, vỏ bánh kẹo bỏ vào đâu?", choices: ["Thùng rác", "Sân trường", "Gầm bàn"], answer: "Thùng rác", explain: "Bé bỏ rác vào thùng rác để trường lớp luôn sạch đẹp." },
  { level: 2, topic: "Bé ngoan", emoji: "😢", text: "Lỡ làm bạn buồn, bé nên nói gì?", choices: ["Mình xin lỗi bạn", "Kệ bạn", "Mình không chơi nữa"], answer: "Mình xin lỗi bạn", explain: "Biết nói lời xin lỗi là bé ngoan." }
];
