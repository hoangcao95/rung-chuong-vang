/*
 * BỘ CÂU HỎI ĐÚNG / SAI CHO BÉ 4 - 5 TUỔI
 * ---------------------------------------------------------------
 * Mỗi câu hỏi là một nhận định để bé chọn ĐÚNG hay SAI.
 *
 *   level   : độ khó: 1 = dễ, 2 = vừa, 3 = khó.
 *             Không ghi thì tính là 2 (vừa).
 *   topic   : chủ đề (hiện ở góc thẻ câu hỏi)
 *   emoji   : hình minh họa. Nhiều hình thì cách nhau bằng dấu cách,
 *             ví dụ "🍎 🍎 🍎" (hữu ích cho câu hỏi đếm số).
 *   image   : (không bắt buộc) đường dẫn ảnh, dùng thay cho emoji,
 *             ví dụ "images/co-viet-nam.svg". Có thể đặt ảnh riêng
 *             của cô vào thư mục images/.
 *   text    : nội dung câu hỏi.
 *   answer  : true  = nhận định ĐÚNG
 *             false = nhận định SAI
 *   explain : lời giải thích ngắn, hiện ra sau khi bé trả lời.
 *
 * Muốn thêm câu hỏi: chép một dòng có sẵn, sửa nội dung, lưu file
 * rồi tải lại trang.
 *
 * Mỗi lượt chơi, trang chọn ngẫu nhiên các câu hỏi rồi xếp từ dễ đến
 * khó: khoảng 40% câu dễ, 40% câu vừa, 20% câu khó. Trong mỗi mức,
 * số câu ĐÚNG và SAI gần bằng nhau.
 *
 * Cách chia độ khó:
 *   1 (dễ)  : điều bé gặp hằng ngày, nhìn hình là đoán được.
 *   2 (vừa) : cần nhớ kiến thức, quy tắc, hoặc câu có điều kiện "Khi...".
 *   3 (khó) : cần suy luận, phân biệt hai thứ dễ nhầm, hoặc kiến thức mới.
 */
window.QUESTIONS = [
  // ---------- ĐỘNG VẬT ----------
  { level: 1, topic: "Động vật", emoji: "🐱", text: "Con mèo kêu “gâu gâu”.", answer: false, explain: "Con mèo kêu “meo meo”. Con chó mới kêu “gâu gâu”." },
  { level: 1, topic: "Động vật", emoji: "🐟", text: "Con cá sống ở dưới nước.", answer: true, explain: "Con cá sống ở dưới nước, bơi bằng vây và đuôi." },
  { level: 1, topic: "Động vật", emoji: "🐔", text: "Con gà có 4 chân.", answer: false, explain: "Con gà chỉ có 2 chân thôi. Con chó, con mèo mới có 4 chân." },
  { level: 1, topic: "Động vật", emoji: "🐘", text: "Con voi có cái vòi rất dài.", answer: true, explain: "Con voi dùng cái vòi dài để lấy thức ăn và uống nước." },
  { level: 1, topic: "Động vật", emoji: "🦆", text: "Con vịt kêu “cạp cạp”.", answer: true, explain: "Con vịt kêu “cạp cạp” và bơi rất giỏi." },
  { level: 1, topic: "Động vật", emoji: "🐰", text: "Con thỏ thích ăn cà rốt.", answer: true, explain: "Con thỏ rất thích ăn cà rốt và rau xanh." },
  { level: 1, topic: "Động vật", emoji: "🐓", text: "Gà trống gáy “ò ó o” vào buổi sáng.", answer: true, explain: "Gà trống gáy “ò ó o” để đánh thức mọi người dậy." },
  { level: 1, topic: "Động vật", emoji: "🐒", text: "Con khỉ rất thích ăn chuối.", answer: true, explain: "Con khỉ thích ăn chuối và leo trèo rất giỏi." },
  { level: 1, topic: "Động vật", emoji: "🐜 🐘", text: "Con kiến to hơn con voi.", answer: false, explain: "Con kiến bé xíu. Con voi to hơn con kiến rất nhiều." },
  { level: 1, topic: "Động vật", emoji: "🦒", text: "Con hươu cao cổ có cái cổ rất ngắn.", answer: false, explain: "Hươu cao cổ có cái cổ rất dài để ăn lá trên cây cao." },
  { level: 1, topic: "Động vật", emoji: "🐱 🚗", text: "Con mèo biết lái ô tô.", answer: false, explain: "Mèo chỉ biết chạy nhảy, leo trèo thôi. Bác tài xế mới lái ô tô." },
  { level: 1, topic: "Động vật", emoji: "🐠", text: "Con cá có 2 chân.", answer: false, explain: "Con cá không có chân. Cá bơi bằng vây và đuôi." },
  { level: 2, topic: "Động vật", emoji: "🐄", text: "Bò sữa cho chúng ta sữa để uống.", answer: true, explain: "Sữa bò thơm ngon giúp bé cao lớn, khỏe mạnh." },
  { level: 2, topic: "Động vật", emoji: "🐯", text: "Con hổ sống ở trong rừng.", answer: true, explain: "Con hổ là con vật sống trong rừng, rất to và khỏe." },
  { level: 2, topic: "Động vật", emoji: "🐝", text: "Con ong làm ra mật ong.", answer: true, explain: "Những chú ong chăm chỉ hút mật hoa để làm ra mật ong." },
  { level: 2, topic: "Động vật", emoji: "🐔 🥚", text: "Con gà mái đẻ trứng.", answer: true, explain: "Gà mái đẻ trứng, rồi ấp trứng để nở ra gà con." },
  { level: 2, topic: "Động vật", emoji: "🐌", text: "Con ốc sên bò rất nhanh.", answer: false, explain: "Con ốc sên bò rất chậm, chậm ơi là chậm." },
  { level: 3, topic: "Động vật", emoji: "🐄 🥚", text: "Con bò đẻ trứng.", answer: false, explain: "Gà, vịt mới đẻ trứng. Bò mẹ sinh ra bê con." },
  { level: 3, topic: "Động vật", emoji: "🐛 🦋", text: "Con sâu lớn lên sẽ hóa thành con bướm.", answer: true, explain: "Sâu ăn lá lớn dần, rồi thành con nhộng, sau đó hóa thành con bướm xinh đẹp." },
  { level: 3, topic: "Động vật", emoji: "🐸", text: "Con nòng nọc lớn lên sẽ thành con ếch.", answer: true, explain: "Nòng nọc sống dưới nước, lớn lên mọc chân, rụng đuôi rồi thành con ếch." },

  // ---------- RAU QUẢ, DINH DƯỠNG ----------
  { level: 1, topic: "Rau quả", emoji: "🍌", text: "Quả chuối chín có màu tím.", answer: false, explain: "Quả chuối chín có màu vàng." },
  { level: 1, topic: "Rau quả", emoji: "🍅", text: "Quả cà chua chín có màu đỏ.", answer: true, explain: "Quả cà chua chín có màu đỏ tươi." },
  { level: 1, topic: "Rau quả", emoji: "🥕", text: "Củ cà rốt có màu xanh dương.", answer: false, explain: "Củ cà rốt có màu cam." },
  { level: 2, topic: "Rau quả", emoji: "🍋", text: "Quả chanh có vị ngọt như kẹo.", answer: false, explain: "Quả chanh có vị chua." },
  { level: 2, topic: "Dinh dưỡng", emoji: "🥦", text: "Ăn nhiều rau xanh giúp bé khỏe mạnh.", answer: true, explain: "Rau xanh có nhiều chất tốt giúp bé khỏe mạnh." },
  { level: 2, topic: "Dinh dưỡng", emoji: "🍬", text: "Ăn thật nhiều kẹo thì răng sẽ chắc khỏe.", answer: false, explain: "Ăn nhiều kẹo dễ bị sâu răng. Bé nhớ ăn ít kẹo thôi nhé." },

  // ---------- BẢN THÂN, VỆ SINH ----------
  { level: 1, topic: "Bản thân", emoji: "👀", text: "Chúng ta nhìn mọi vật bằng đôi mắt.", answer: true, explain: "Đôi mắt giúp chúng ta nhìn thấy mọi vật xung quanh." },
  { level: 1, topic: "Bản thân", emoji: "👂", text: "Chúng ta dùng mũi để nghe.", answer: false, explain: "Chúng ta nghe bằng tai. Mũi dùng để ngửi." },
  { level: 1, topic: "Bản thân", emoji: "🖐️", text: "Một bàn tay có 5 ngón tay.", answer: true, explain: "Bé đếm thử nhé: 1, 2, 3, 4, 5. Một bàn tay có 5 ngón." },
  { level: 1, topic: "Bản thân", emoji: "👦", text: "Mỗi bạn nhỏ có 3 cái tai.", answer: false, explain: "Mỗi bạn nhỏ có 2 cái tai ở hai bên đầu." },
  { level: 1, topic: "Vệ sinh", emoji: "🦷", text: "Bé cần đánh răng mỗi ngày.", answer: true, explain: "Bé đánh răng buổi sáng và buổi tối để răng trắng, chắc khỏe." },
  { level: 1, topic: "Vệ sinh", emoji: "🧼", text: "Bé rửa tay sạch sẽ trước khi ăn.", answer: true, explain: "Rửa tay bằng xà phòng giúp đuổi vi khuẩn đi, bé sẽ không bị ốm." },
  { level: 2, topic: "Bản thân", emoji: "🥵 🧥", text: "Trời nóng, bé mặc áo ấm thật dày.", answer: false, explain: "Trời nóng bé mặc quần áo mỏng cho mát. Trời lạnh mới mặc áo ấm." },
  { level: 3, topic: "Vệ sinh", emoji: "📺", text: "Xem ti vi thật gần thì tốt cho mắt.", answer: false, explain: "Xem ti vi quá gần, quá lâu sẽ làm đau mắt. Bé ngồi xa ti vi nhé." },

  // ---------- AN TOÀN ----------
  { level: 1, topic: "An toàn", emoji: "🔥", text: "Bé được chơi với lửa.", answer: false, explain: "Lửa rất nóng, có thể làm bé bị bỏng. Bé tránh xa lửa nhé." },
  { level: 2, topic: "An toàn", emoji: "🔌", text: "Bé được cho tay vào ổ điện.", answer: false, explain: "Ổ điện rất nguy hiểm. Bé không bao giờ chạm vào ổ điện." },
  { level: 2, topic: "An toàn", emoji: "🍭", text: "Bé đi theo người lạ khi được cho kẹo.", answer: false, explain: "Bé không đi theo người lạ, dù được cho kẹo hay đồ chơi." },
  { level: 2, topic: "An toàn", emoji: "🌊", text: "Bé được chơi một mình ở gần ao, hồ.", answer: false, explain: "Chơi gần ao, hồ rất nguy hiểm. Bé chỉ đến gần khi có người lớn đi cùng." },
  { level: 3, topic: "An toàn", emoji: "☎️ 🔥", text: "Khi có đám cháy, người lớn gọi số 114.", answer: true, explain: "114 là số điện thoại gọi chú lính cứu hỏa. Thấy cháy, bé chạy ra xa và báo ngay cho người lớn nhé." },

  // ---------- GIAO THÔNG ----------
  { level: 1, topic: "Giao thông", emoji: "✈️", text: "Máy bay bay trên bầu trời.", answer: true, explain: "Máy bay bay trên bầu trời, chở mọi người đi thật xa." },
  { level: 1, topic: "Giao thông", emoji: "🚢", text: "Tàu thủy đi trên bầu trời.", answer: false, explain: "Tàu thủy đi trên sông, trên biển. Máy bay mới bay trên trời." },
  { level: 2, topic: "Giao thông", emoji: "🚗", text: "Bé được chạy chơi dưới lòng đường.", answer: false, explain: "Lòng đường có nhiều xe cộ qua lại. Bé chơi ở nơi an toàn nhé." },
  { level: 2, topic: "Giao thông", emoji: "🛵", text: "Khi ngồi trên xe máy, bé phải đội mũ bảo hiểm.", answer: true, explain: "Mũ bảo hiểm giúp bảo vệ đầu của bé." },
  { level: 2, topic: "Giao thông", emoji: "🚦", text: "Khi đèn đỏ bật sáng, xe cộ phải dừng lại.", answer: true, explain: "Đèn đỏ thì dừng lại, đèn xanh thì được đi." },
  { level: 2, topic: "Giao thông", emoji: "🚑", text: "Xe cứu thương chở người bệnh đến bệnh viện.", answer: true, explain: "Xe cứu thương kêu “bíu bo” để đưa người bệnh đến bệnh viện thật nhanh." },
  { level: 3, topic: "Giao thông", emoji: "🟢", text: "Khi đèn xanh bật sáng, xe cộ phải dừng lại.", answer: false, explain: "Đèn xanh thì xe cộ được đi. Đèn đỏ mới phải dừng lại." },
  { level: 3, topic: "Giao thông", emoji: "🚒", text: "Xe cứu hỏa dùng để chở người bệnh.", answer: false, explain: "Xe cứu hỏa dùng để chữa cháy. Xe cứu thương mới chở người bệnh." },

  // ---------- NGHỀ NGHIỆP ----------
  { level: 1, topic: "Nghề nghiệp", emoji: "👩‍⚕️", text: "Bác sĩ khám bệnh và chữa bệnh cho mọi người.", answer: true, explain: "Bác sĩ chữa bệnh giúp mọi người mau khỏe." },
  { level: 2, topic: "Nghề nghiệp", emoji: "👨‍🚒", text: "Chú lính cứu hỏa dùng nước để dập lửa.", answer: true, explain: "Chú lính cứu hỏa rất dũng cảm, dùng vòi nước để dập tắt đám cháy." },
  { level: 2, topic: "Nghề nghiệp", emoji: "👨‍🍳", text: "Chú đầu bếp là người lái máy bay.", answer: false, explain: "Chú đầu bếp nấu những món ăn ngon. Chú phi công mới lái máy bay." },
  { level: 3, topic: "Nghề nghiệp", emoji: "🌾", text: "Bác nông dân trồng lúa để có hạt gạo.", answer: true, explain: "Nhờ bác nông dân trồng lúa mà chúng ta có cơm để ăn." },

  // ---------- ĐỒ DÙNG ----------
  { level: 1, topic: "Đồ dùng", emoji: "✂️", text: "Cái kéo dùng để cắt giấy.", answer: true, explain: "Kéo dùng để cắt. Bé dùng kéo thật cẩn thận nhé." },
  { level: 1, topic: "Đồ dùng", emoji: "🧹", text: "Cái chổi dùng để chải tóc.", answer: false, explain: "Cái chổi dùng để quét nhà. Cái lược mới dùng để chải tóc." },
  { level: 1, topic: "Đồ dùng", emoji: "👟", text: "Bé đi giày vào tay.", answer: false, explain: "Giày để đi ở chân, không đi ở tay." },

  // ---------- TOÁN: ĐẾM SỐ, HÌNH ----------
  { level: 1, topic: "Toán", emoji: "🍎 🍎 🍎", text: "Ở đây có 3 quả táo.", answer: true, explain: "Bé đếm nhé: 1, 2, 3. Có 3 quả táo." },
  { level: 1, topic: "Toán", emoji: "⭐ ⭐", text: "Ở đây có 3 ngôi sao.", answer: false, explain: "Bé đếm nhé: 1, 2. Chỉ có 2 ngôi sao thôi." },
  { level: 2, topic: "Toán", emoji: "🎈 🎈 🎈 🎈 🎈", text: "Ở đây có 5 quả bóng bay.", answer: true, explain: "Bé đếm nhé: 1, 2, 3, 4, 5. Có 5 quả bóng bay." },
  { level: 2, topic: "Toán", emoji: "🐥 🐥 🐥", text: "Ở đây có 4 chú gà con.", answer: false, explain: "Bé đếm nhé: 1, 2, 3. Chỉ có 3 chú gà con thôi." },
  { level: 3, topic: "Toán", emoji: "🔺", text: "Hình tam giác có 3 cạnh.", answer: true, explain: "Hình tam giác có 3 cạnh và 3 góc." },
  { level: 3, topic: "Toán", emoji: "🔵", text: "Hình tròn có 4 góc.", answer: false, explain: "Hình tròn không có góc nào cả." },
  { level: 3, topic: "Toán", emoji: "🟦", text: "Hình vuông có 4 cạnh dài bằng nhau.", answer: true, explain: "Hình vuông có 4 cạnh dài bằng nhau và 4 góc." },
  { level: 3, topic: "Toán", emoji: "5️⃣ 3️⃣", text: "Số 5 lớn hơn số 3.", answer: true, explain: "5 quả táo nhiều hơn 3 quả táo, nên số 5 lớn hơn số 3." },

  // ---------- THIÊN NHIÊN ----------
  { level: 1, topic: "Thiên nhiên", emoji: "🌧️ ☂️", text: "Khi trời mưa, bé mặc áo mưa hoặc che ô.", answer: true, explain: "Mặc áo mưa, che ô giúp bé không bị ướt, không bị ốm." },
  { level: 1, topic: "Thiên nhiên", emoji: "🧊", text: "Nước đá sờ vào thấy rất nóng.", answer: false, explain: "Nước đá sờ vào thấy rất lạnh." },
  { level: 2, topic: "Thiên nhiên", emoji: "🌱", text: "Cây cần nước để lớn lên.", answer: true, explain: "Cây cần nước, ánh nắng và không khí để lớn lên." },
  { level: 2, topic: "Thiên nhiên", emoji: "🌈", text: "Cầu vồng có nhiều màu sắc.", answer: true, explain: "Cầu vồng có nhiều màu: đỏ, cam, vàng, lục, lam, chàm, tím." },
  { level: 2, topic: "Thiên nhiên", emoji: "🌅", text: "Mặt trời mọc vào ban đêm.", answer: false, explain: "Mặt trời mọc vào buổi sáng. Ban đêm có mặt trăng và các ngôi sao." },
  { level: 3, topic: "Thiên nhiên", emoji: "🏖️", text: "Mùa hè trời rất lạnh.", answer: false, explain: "Mùa hè trời nắng và nóng. Mùa đông mới lạnh." },
  { level: 3, topic: "Thiên nhiên", emoji: "💧 🧊", text: "Nước cho vào ngăn đá tủ lạnh sẽ đông lại thành đá.", answer: true, explain: "Ngăn đá rất lạnh nên nước đông lại thành nước đá." },

  // ---------- LỄ HỘI, QUÊ HƯƠNG ----------
  { level: 2, topic: "Lễ hội", emoji: "🏮 🌕", text: "Vào Tết Trung thu, các bé được rước đèn ông sao.", answer: true, explain: "Tết Trung thu có trăng tròn, bánh nướng, bánh dẻo và đèn ông sao." },
  { level: 2, topic: "Lễ hội", emoji: "🧧", text: "Bánh chưng là món bánh của ngày Tết.", answer: true, explain: "Ngày Tết, mọi người gói bánh chưng, bánh tét để đón năm mới." },
  { level: 2, topic: "Quê hương", image: "images/co-viet-nam.svg", text: "Lá cờ Việt Nam màu đỏ, có ngôi sao vàng ở giữa.", answer: true, explain: "Lá cờ đỏ sao vàng là lá cờ của đất nước Việt Nam." },
  { level: 3, topic: "Lễ hội", emoji: "🎅", text: "Ông già Noel đến vào dịp Tết Trung thu.", answer: false, explain: "Ông già Noel đến vào dịp lễ Giáng sinh." },
  { level: 3, topic: "Lễ hội", emoji: "🎈 🧒", text: "Ngày 1 tháng 6 là Tết Thiếu nhi.", answer: true, explain: "Ngày 1 tháng 6 là ngày Quốc tế Thiếu nhi, ngày hội vui của các bé." },

  // ---------- BÉ NGOAN ----------
  { level: 1, topic: "Bé ngoan", emoji: "🎁", text: "Khi được cho quà, bé nói lời cảm ơn.", answer: true, explain: "Được cho quà, bé khoanh tay và nói: “Con cảm ơn ạ!”." },
  { level: 1, topic: "Bé ngoan", emoji: "🧸 📦", text: "Chơi xong, bé cất đồ chơi gọn gàng.", answer: true, explain: "Cất đồ chơi gọn gàng giúp lớp học và nhà cửa luôn sạch đẹp." },
  { level: 2, topic: "Bé ngoan", emoji: "🤝", text: "Khi bạn bị ngã, bé đến đỡ bạn dậy.", answer: true, explain: "Bé biết giúp đỡ bạn bè là bé ngoan." },
  { level: 2, topic: "Bé ngoan", emoji: "🪀", text: "Bé giật đồ chơi của bạn.", answer: false, explain: "Bé hỏi mượn và cùng chơi chung với bạn nhé." },
  { level: 2, topic: "Bé ngoan", emoji: "🗑️", text: "Bé vứt rác bừa bãi ra sân trường.", answer: false, explain: "Bé bỏ rác vào thùng rác để trường lớp luôn sạch đẹp." }
];
