/* ĐỪNG ĐỌC TIẾP nếu bạn còn muốn tự phá án. File này chứa toàn bộ lời giải. */
import type { Case } from "./types";

export const nuHon: Case = {
  id: "nu-hon", title: "Nụ hôn của Bà Chúa Tuyết",
  intro: `N@lang: Mùa đông năm 1891. Làng Bạch Tùng nằm sau một con đèo mà tuyết thường đóng lại như người ta đóng một cánh cửa.
V[thu]: “Thưa hai vị. Mười hai năm trước, vào Đêm Dài, làng tôi mất một cô gái. Người ta nói Bà Chúa Tuyết đã hôn lên trán cô rồi dắt cô đi qua hồ.”
V: “Tôi đã tin như vậy, cho tới mười ba ngày trước, khi một món đồ của người đã khuất được đặt lên bàn sửa chữa của tôi.”
V: “Xin hai vị đến trước Đêm Dài năm nay. Anton Veltz, thợ đồng hồ. Ngày mười sáu tháng Mười Hai.”
N[-]: Hai vị thám tử lên đường ngay. Nhưng đèo tắc tuyết, giữ chân xe đúng một ngày. Khi họ tới nơi thì đã chạng vạng ngày hai mươi hai.
N: Đêm Dài vừa qua.
M: Hai vị là khách của ông Veltz phải không? Muộn mất rồi. Bà ấy đến đón ông ta rồi.
L: Bà ấy là ai?
M: Bà Chúa Tuyết. Phòng ông ấy khóa trái từ bên trong. Lò sưởi còn ấm, tách trà thì đã đóng băng. Còn người thì không thấy đâu.
M: Ai được bà ấy hôn lên trán thì không còn thấy lạnh nữa…
N@ho: Sau xưởng đồng hồ là mặt hồ. Trên nền tuyết, một hàng dấu chân trần đi thẳng từ bậc cửa ra giữa hồ băng, rồi dừng lại.
D[dau-chan-xa]: {L} có thấy điều kỳ lạ không?
L: Dấu chân biến mất ư?
D: Không. Điều kỳ lạ là chúng không hề lún.
L[-]: Vậy thì chia việc như mọi khi. {D} lo những thứ không biết nói dối: đồ vật, dấu vết, giấy tờ.
D: Còn {L} lo những thứ biết nói dối.
L: Con người.`,

  places: [
    { id: "xuong", name: "Xưởng đồng hồ", host: "W",
      D: `N: Xưởng chỉ có một gian, một mặt nhìn ra đường làng, một mặt quay ra hồ. Bốn mươi chiếc đồng hồ vẫn chạy, và chúng không hẳn chạy cùng nhau.
D: Nghe như có một đàn côn trùng đang gặm nhấm bóng tối.
N: Cửa trước đã bị phá sáng nay và bỏ ngỏ cả ngày. Hơi lạnh nằm trên sàn như một con vật.`,
      L: `N: Người đứng đợi trong xưởng là bác sĩ Konrad Weiss. Ông trạc bốn mươi, áo khoác cài kín tới cổ, bàn tay trắng và rất sạch.
W: Xin cứ hỏi, thưa cô. Tôi e rằng mình là người cuối cùng ở đây còn tin vào khoa học.
L: Vậy thì ta sẽ nói chuyện dễ dàng, thưa bác sĩ.` },
    { id: "ho", name: "Hồ Gương", host: "E",
      D: `N: Hồ Gương dài và hẹp, nằm lọt giữa hai sườn thông đen. Dân làng đứng trên bờ nhìn theo ngọn đèn, không một ai chịu bước xuống.
D: Nhờ nỗi sợ của họ mà mặt tuyết còn nguyên vẹn như một trang giấy.`,
      L: `N: Rolf Eisner, chủ hầm băng, đang chằng lại dây trên bến. Người ta bảo ông thuộc mặt hồ này hơn lòng bàn tay mình.
E: Hỏi gì thì hỏi nhanh lên. Trời tối rồi, không ai nên đứng gần hồ.
N: Ông nói mà mắt cứ nhìn ra chỗ khác.` },
    { id: "nha-nguyen", name: "Nhà nguyện", host: "B",
      D: `N: Nhà nguyện nhỏ, lạnh và thơm mùi sáp. Dưới chân tháp đồng hồ có một hốc tường mới xây, cao bằng đầu người, còn để trống.
D: Mục sư cho xem mọi thứ, với vẻ mặt của người mong mình đừng xem gì cả.`,
      L: `N: Mục sư Elias Brandt ngồi ở hàng ghế cuối, nơi ánh nến không với tới mặt ông. Hai bàn tay ông đan vào nhau, chặt tới trắng bệch.
B: Tôi đã nhận người thợ đồng hồ ấy vào làng này. Và tôi đã không giữ được ông ấy.` },
    { id: "quan-tro", name: "Quán Con Quạ Trắng", host: "M",
      D: `N: Quán trọ có gian chung ở tầng dưới và ba phòng trên gác.
D: Trong lúc mọi người bận nhìn {L}, mình có đủ thì giờ xem những chỗ mà không ai nghĩ là đáng xem.`,
      L: `N: Bà Marta Holm, chủ quán, rót một cốc rượu nóng mà không ai gọi.
M: Uống đi cô, uống cho ấm. Tội nghiệp, tới đúng cái đêm này. Tôi nói thật, tôi không dám ngủ!
N: Hễ nhắc tới Bà Chúa Tuyết, bà lại đưa tay sờ lên trán, như để chắc rằng ở đó chưa có gì.` },
    { id: "nha-thuyen", name: "Nhà Thuyền", need: "loi-di", host: "V",
      D: `N: Nhà Thuyền bỏ hoang đã mười hai năm. Mái võng xuống, cửa chỉ khép hờ.
D: {L} lo cho ông ấy đi. Để xem căn phòng này còn nhớ được những gì.`,
      L: `N: Trong chiếc ghế bành cạnh lò sưởi chết, có một người đàn ông ngồi ngả đầu sang bên.
L: Ông Veltz? Ông Veltz!
N: {L} nắm lấy cổ tay ông và chờ. Một nhịp. Rồi một nhịp nữa, xa như tiếng gõ từ đáy hồ.
L~: Còn sống. {D} ơi, ông ấy còn sống!` },
  ],

  clues: [
    // ---------- XƯỞNG: dấu vết ----------
    { id: "vung-bang", role: "D", at: "xuong", ask: "Cửa trước và chiếc then", name: "Vũng băng dưới chốt then", spot: [16, 58],
      note: "Cửa trước không có ổ khóa, chỉ có then gỗ: một đầu bắt vào chốt, đầu kia sập xuống móc. Lúc phá cửa thì then đang cài. Ngay dưới chốt then có một vũng băng mỏng lẫn mạt cưa gỗ thông, mà xưởng này chỉ làm đồng và thép.",
      play: `D[vung-bang]: Không có ổ khóa, chỉ một thanh then gỗ sồi. Một đầu bắt vào chốt trên khung cửa, đầu kia nâng lên hạ xuống như cánh tay, sập vào cái móc phía đối diện.
D: Sáng nay người ta phải bẩy bung cái móc mới vào được. Vậy là lúc phá cửa, then đúng là đang cài.
N: Ngay dưới chốt then, sát chân tường, có một vũng băng mỏng bằng đồng xu, to bằng cái đĩa. {D} cạo thử.
D: Lẫn mạt cưa. Gỗ thông.
D: Lạ thật. Ông Veltz làm với đồng và thép. Cả xưởng không có lấy một chiếc cưa gỗ.` },
    { id: "cua-sau", role: "D", at: "xuong", ask: "Cửa sau trông ra hồ", name: "Cửa sau dán kín từ đầu đông", spot: [84, 46],
      note: "Khe cửa sau được nhét nỉ và dán giấy kín cả bốn cạnh, giấy ngả vàng, không một vết rách. Cửa này ít nhất một tháng nay chưa mở. Bên ngoài có lối đi vòng ra đường làng, sáng nay đã bị dân làng giẫm nát.",
      play: `D: Hàng dấu chân bắt đầu từ bậc cửa này. Ai cũng cho rằng ông Veltz đã đi ra từ đây.
D[cua-sau]: Khe cửa nhét nỉ, dán giấy kín cả bốn cạnh để chắn gió. Giấy đã ngả vàng vì khói lò. Không có một vết rách nào.
D: Cánh cửa này đã không mở ra ít nhất một tháng nay.
N[-]: Bên ngoài, cạnh bậc cửa, có một lối đi men theo tường, qua đống củi, vòng ra đường làng.
D: Sáng nay cả làng kéo tới đây xem dấu chân. Lối ấy bị giẫm nát, chẳng còn đọc được gì.` },
    { id: "lo-su", role: "D", at: "xuong", ask: "Lò sứ và giỏ củi", name: "Mẻ củi khác thường trong lò", spot: [36, 52],
      note: "Ông Veltz mỗi tối chỉ đốt ba thanh củi, có vạch phấn ghi lại. Đêm qua có người đốt hết cả giỏ, nhưng vạch phấn vẫn là ba. Lò sứ loại này đốt đầy thì ấm tới gần trọn ngày hôm sau. Đôi ủng của ông vẫn đặt cạnh lò.",
      play: `D[lo-su]: Loại lò sứ xây liền tường này, đốt một mẻ thật đầy thì có thể âm ấm tới gần trọn ngày hôm sau. Chiều tối rồi mà mặt gạch vẫn còn ấm.
D: Trên tường có vạch phấn. Mỗi tối ba thanh củi, không tối nào hơn, suốt từ tháng Mười. Ông Veltz là người tằn tiện.
N: Vậy mà lòng lò đầy tro tới tận cửa, còn giỏ củi thì rỗng không.
D: Đêm qua có người đã đốt cả giỏ. Vạch phấn của đêm qua thì vẫn là ba.
N: Đôi ủng của ông Veltz đặt ngay ngắn bên cạnh lò.` },
    { id: "tach-tra", role: "D", at: "xuong", ask: "Bàn trà bên cửa sổ", name: "Hai tách trà, một mùi lạ", spot: [62, 44],
      note: "Tách trà đóng băng chỉ vì cửa bị bỏ ngỏ cả ngày. Trong trà có mùi chloral, một thứ thuốc ngủ. Trên giá có năm tách phủ bụi và một tách vừa rửa sạch: đêm qua ông Veltz có khách.",
      play: `D[tach-tra]: Tách trà uống dở, đông thành đá. Chẳng có gì huyền bí: cửa mở toang từ sáng, ngoài trời là âm mười tám độ.
N: {D} hơ cục đá trên ngọn đèn. Một làn hơi mỏng bốc lên.
D: Mùi hăng hăng, gần giống dưa chín nẫu. Mình đã gặp mùi này ở những căn phòng bệnh. Chloral. Thuốc ngủ.
D: Trên giá còn sáu tách. Năm chiếc phủ bụi. Chiếc thứ sáu sạch bóng, ở vành còn đọng một giọt nước đã đóng băng.
D: Đêm qua ông Veltz có khách. Và người khách ấy rửa tách của mình rất cẩn thận.` },
    { id: "hinh-nom", role: "D", at: "xuong", ask: "Vật cao phủ vải trắng", name: "Hình nộm không có bàn chân", spot: [50, 38],
      note: "Dưới tấm vải là hình nộm Bà Chúa Tuyết chạy bằng máy đồng hồ, gần hoàn thành. Trước ngực có một cánh cửa nhỏ khóa kín. Dưới tà áo, hai cổ chân chỉ còn hai chốt thép: không có bàn chân.",
      play: `N: Giữa xưởng có một vật cao phủ vải trắng. {D} kéo tấm vải xuống.
D~[hinh-nom]: …!
N: Một người đàn bà áo trắng, cao hơn {D} nửa cái đầu, mặt gỗ sơn nhợt, đôi mắt thủy tinh nhìn qua vai người đối diện.
D: Hình nộm. Chạy bằng máy đồng hồ, gần như đã xong. Trước ngực có một cánh cửa nhỏ, khóa kín.
N: Tà áo dài chấm sàn. {D} vén gấu áo lên.
D: Hai chiếc chốt thép trần trụi. Bà Chúa Tuyết của ông Veltz không có bàn chân.` },
    { id: "so-sua", role: "D", at: "xuong", ask: "Quyển sổ sửa đồng hồ", name: "Trang sổ viết ngược", spot: [70, 66],
      note: "Ông Veltz viết sổ ngược, phải soi gương mới đọc được. Ngày 3/12: đồng hồ nữ vỏ bạc số 79-4, người gửi bà M. Holm, nói là nhặt được. Nắp khắc “Gửi I., để em luôn về kịp. A.” Do chính tay ông làm. Không trả lại, “cất vào nơi chỉ bà ấy giữ”.",
      play: `D[so-sua]: Sổ sửa đồng hồ. Nhưng đây là thứ chữ gì vậy?
N: {D} nghĩ một lát, rồi đưa quyển sổ ra trước tấm gương treo cạnh bàn.
D[so-sua-guong]: Viết ngược. Thói quen của một người thợ không muốn ai dòm ngó công việc của mình. Ai lật vội sẽ không biết mình vừa cầm cái gì.
D: “Ngày mùng ba tháng Mười Hai. Đồng hồ nữ vỏ bạc, số 79-4. Gãy trục cân bằng. Người gửi: bà M. Holm, nói là nhặt được.”
D: “Nắp trong khắc: Gửi I., để em luôn về kịp. A.”
D: Bên dưới có một dòng ấn mạnh tới rách giấy. “Do tay tôi làm. Không trả lại. Cất vào nơi chỉ bà ấy giữ.”` },
    // ---------- XƯỞNG: Weiss ----------
    { id: "w-dem-qua", role: "L", at: "xuong", ask: "Đêm qua ông ở đâu?", name: "Weiss đi thăm bà cụ Agna",
      note: "Bác sĩ Weiss khai: rời quán lúc chín giờ rưỡi để thăm bà cụ Agna Lindqvist lên cơn sốt, ngồi bên giường tới hơn mười một giờ. Sau đó chơi bài ở quán tới một giờ sáng.",
      play: `L: Đêm qua ông ở đâu, thưa bác sĩ?
W: Tôi rời quán trọ lúc chín giờ rưỡi. Bà cụ Agna Lindqvist lên cơn sốt. Tám mươi tư tuổi thì không thể coi thường.
W: Tôi ngồi bên giường bà cụ cho tới khi hạ sốt, hơn mười một giờ mới ra về. Sau đó tôi chơi bài ở quán tới một giờ sáng. Có cả tá người làm chứng.
L: Ông rất chính xác.
W: Trong nghề của tôi, sai một chút là chết người.` },
    { id: "w-gia-thuyet", role: "L", at: "xuong", ask: "Theo ông, chuyện gì đã xảy ra?", name: "Weiss: Veltz mê sảng vì lạnh",
      note: "Weiss cho rằng ông Veltz chết cóng: người sắp chết cóng thường có cơn nóng giả, cởi ủng, mở cửa sau, đi ra hồ.",
      play: `W: Không có Bà Chúa Tuyết nào cả. Người sắp chết cóng thường có một cơn nóng giả. Họ cởi giày, cởi áo, rồi đi. Y văn đã ghi lại nhiều ca như thế.
W: Ông Veltz sống một mình, u uất nhiều năm. Ông ấy tháo ủng, mở cửa sau, bước ra hồ. Tôi rất tiếc.
L: Một lời giải thích hay.
N: Nó hay tới mức ông không hỏi lại {L} nghĩ gì.` },
    { id: "w-nha-thuyen", role: "L", at: "xuong", ask: "Ông có biết cô Ilse Lindahl không?", name: "Weiss chưa từng vào Nhà Thuyền",
      note: "Weiss về làng năm 1878. Ông nói gia đình cô Ilse ở Nhà Thuyền không mời thầy thuốc, và ông chưa từng đặt chân vào ngôi nhà đó. Nhấn mạnh: chưa một lần nào.",
      play: `W: Cô gái năm 1879? Tôi chỉ nghe kể lại. Khi ấy tôi về làng mới được một năm.
W: Gia đình Lindahl sống bên kia hồ, ở Nhà Thuyền, và họ không mời thầy thuốc. Họ tin vào lá cây và lời cầu nguyện.
W: Tôi chưa từng đặt chân vào ngôi nhà đó.
L: Chưa một lần nào?
W: Chưa một lần nào.` },
    { id: "w-pha-cua", role: "L", at: "xuong", ask: "Sáng nay ai phá cửa?", name: "Lúc phá cửa, phòng nóng hầm hập",
      note: "Khoảng tám giờ sáng, Eisner bẩy cửa, Weiss và mục sư đẩy. Weiss vào trước. Phòng nóng hầm hập, sàn chỗ cửa thì ướt. Cả ba đều thấy then đã cài từ bên trong.",
      play: `W: Eisner dùng đòn bẩy, tôi và mục sư đẩy. Khoảng tám giờ. Tôi vào trước, phòng khi có người cần cứu.
W: Trong phòng nóng hầm hập, sàn chỗ cửa thì ướt. Chắc là tuyết từ ủng của chúng tôi.
L: Còn chiếc then?
W: Cài từ bên trong, cả ba chúng tôi đều thấy. Không ai có thể ra khỏi phòng rồi cài then lại sau lưng mình được, thưa cô.` },

    // ---------- HỒ: dấu vết ----------
    { id: "dau-chan", role: "D", at: "ho", ask: "Hàng dấu chân trần", name: "Dấu chân nông, gót có nốt tròn", spot: [46, 66],
      note: "Tám mươi bảy dấu, cách đều nhau đúng 62 phân. Tuyết mới dày tám phân nhưng dấu chỉ sâu nửa đốt ngón tay, không có sức nặng. Giữa mỗi gót chân có một nốt tuyết tròn nhô lên, bằng đầu ngón tay cái, như thể gót có lỗ.",
      play: `D[dau-chan]: Tám mươi bảy dấu. Khoảng cách luôn là sáu mươi hai phân, không hơn không kém.
D: Người đi trên tuyết trong đêm không bước đều như vậy. Người mê sảng lại càng không.
N: {D} đặt chân mình xuống bên cạnh. Tuyết mới dày tám phân, ủng lún tới tận lớp vỏ băng cũ.
D: Còn dấu chân trần thì chỉ sâu bằng nửa đốt ngón tay. Không ai đã dồn sức nặng của mình lên chúng.
D: Khoan đã. Giữa mỗi gót chân, tuyết nhô lên thành một nốt tròn, bằng đầu ngón tay cái. Dấu nào cũng vậy.
D: Như thể gót chân ấy có một cái lỗ.` },
    { id: "dai-phang", role: "D", at: "ho", ask: "Mặt tuyết hai bên dấu chân", name: "Dải tuyết bị quét phẳng", spot: [28, 80],
      note: "Dọc hàng dấu chân là một dải rộng một sải tay bị chổi vuốt phẳng, kéo từ bậc cửa tới tận mép đường băng. Bên dưới lớp vuốt phẳng là những dấu ủng đã bị lấp.",
      play: `N: {D} hạ đèn sát mặt tuyết.
D[dai-phang]: Khắp hồ, tuyết mới lấp lánh từng cánh hoa. Riêng dọc hàng dấu chân là một dải rộng chừng một sải tay, phẳng lì, không một ánh lấp lánh.
D: Nó chạy từ bậc cửa, vượt quá cả dấu chân cuối cùng, tới tận mép đường băng. Có người đã dùng chổi vuốt qua.
N: {D} thọc gậy xuống. Cứ cách một quãng, đầu gậy lại hụt vào một chỗ mềm, sâu tới lớp vỏ băng.
D: Dưới lớp phẳng này là dấu ủng. Đã bị lấp.` },
    { id: "duong-bang", role: "D", at: "ho", ask: "Con đường chạy dọc giữa hồ", name: "Đường băng vừa được quét", spot: [70, 52],
      note: "Dấu chân cuối cách đường băng hai mét, vừa tầm với của một cánh tay cầm chổi. Đường băng chạy từ bến ở đầu làng dọc theo giữa hồ. Mặt đường nhẵn bóng, tuyết mới bị gạt sang hai bên: có người quét sau khi tuyết ngừng.",
      play: `D[duong-bang]: Dấu chân cuối dừng ở đây. Hai mét phía trước là đường băng, con đường mà ông Eisner dùng để kéo băng từ bến dọc theo giữa hồ.
D: Hai mét. Vừa đúng tầm với của một cánh tay nối với một cán chổi.
N: Đêm qua tuyết phủ kín cả làng, vậy mà mặt đường băng trơ ra, nhẵn bóng.
D: Tuyết bị gạt thành hai gờ, nằm đè lên trên lớp tuyết mới. Vậy đường được quét sau khi tuyết đã ngừng. Trong đêm, hoặc sáng nay.` },
    // ---------- HỒ: Eisner ----------
    { id: "e-sang-nay", role: "L", at: "ho", ask: "Sáng nay ông có xuống hồ không?", name: "Eisner: sáng nay không ai xuống hồ",
      note: "Eisner khẳng định sáng nay không ai xuống hồ hay quét đường băng, vì sau Đêm Dài kiêng cầm chổi. Ông nói mình ở nhà tới khi mục sư sang gọi phá cửa.",
      play: `E: Không.
L: Tôi còn chưa hỏi hết câu.
E: Sáng sau Đêm Dài, không ai được cầm chổi xuống hồ. Quét là xóa mất lối về của Bà Chúa. Đường băng cứ để nguyên từ chiều qua, chưa ai đụng tới.
E: Tôi ở nhà cho tới khi mục sư sang gọi phá cửa.
N: Ông siết lại sợi dây vốn đã rất chặt.` },
    { id: "e-giao-bang", role: "L", at: "ho", ask: "Hôm qua ông bán băng cho ai?", name: "Hai khối băng ủ mạt cưa",
      note: "Ngày 21 Eisner giao trong làng hai khối băng: một cho bếp bà Marta ướp cá, một cho bác sĩ Weiss chườm người sốt. Băng nào cũng ủ mạt cưa gỗ thông.",
      play: `N: Câu hỏi này làm ông nhẹ nhõm hẳn. Ông rút quyển sổ trong ngực áo.
E: Ngày hai mốt chỉ giao trong làng hai khối. Một cho bếp bà Marta, để ướp cá. Một cho bác sĩ, ông ấy bảo để chườm cho người sốt.
E: Băng của tôi ủ mạt cưa thông, để tới tháng Sáu cũng chưa tan. Nhà ai mua về cũng kêu ca vì mạt cưa dính đầy sàn.` },
    { id: "e-lanh", role: "L", at: "ho", ask: "Đêm qua lạnh tới mức nào?", name: "Bốn giờ là chết cóng",
      note: "Tuyết ngừng khoảng mười một rưỡi, trời quang, có trăng, âm mười tám độ. Người khỏe mạnh ngồi yên không lửa thì được bốn giờ, năm giờ là phép lạ.",
      play: `E: Âm mười tám độ, từ lúc trời quang tới giờ chưa lên được độ nào. Tuyết ngừng khoảng mười một rưỡi, rồi có trăng.
E: Người khỏe mạnh mà ngồi yên không lửa trong cái lạnh ấy thì được bốn giờ. Năm giờ là phép lạ.
E: Tôi vớt người từ hồ này ba lần rồi. Tôi biết mình nói gì.` },
    { id: "e-nha-thuyen", role: "L", at: "ho", ask: "Bên kia hồ có gì?", name: "Nhà Thuyền không ai dám tới",
      note: "Bên kia hồ là bãi cắt băng, cách đó trăm bước là Nhà Thuyền của gia đình cô Ilse. Đêm Dài năm 1879 cha cô đi vắng. Mười hai năm nay không ai bén mảng tới.",
      play: `N: Phải một lúc lâu ông mới trả lời.
E: Bãi cắt băng của tôi. Rồi cách đó chừng trăm bước là Nhà Thuyền, nhà của ông Lindahl, cha cô Ilse.
E: Đêm Dài năm 1879, ông ấy chở băng xuống tỉnh cho cha tôi. Khi về thì nhà không còn ai. Ông ấy bỏ làng đi, chết ở đâu đó.
E: Từ bấy tới nay không ai bén mảng tới. Người của tôi cắt băng ngay gần đấy mà cũng quay lưng lại.` },

    // ---------- NHÀ NGUYỆN: dấu vết ----------
    { id: "nhat-ky", role: "D", at: "nha-nguyen", ask: "Nhật ký mục vụ năm 1879", name: "Mục sư vắng mặt Đêm Dài 1879", spot: [22, 66],
      note: "Nhật ký của mục sư: ngày 20/12/1879 sang Hạ Lâm làm lễ thay, ngày 22 còn kẹt tuyết ở đó, ngày 23 mới về và nghe tin về Ilse. Đêm Dài năm ấy là đêm 21.",
      play: `N: Mục sư ghi chép đều đặn suốt hai mươi năm. {D} tìm tới tháng Mười Hai năm 1879.
D[nhat-ky]: “Thứ Bảy, ngày 20. Lên đường sang Hạ Lâm làm lễ Chúa nhật thay cho cha xứ ốm.”
D: “Thứ Hai, ngày 22. Đèo tắc tuyết, còn phải ở lại Hạ Lâm.”
D: “Thứ Ba, ngày 23. Về tới nhà. Được tin về Ilse. Lạy Chúa, con đã không có mặt.”
D: Mà Đêm Dài năm ấy là đêm hai mươi mốt.` },
    { id: "canh-thuc", role: "D", at: "nha-nguyen", ask: "Sổ lễ canh thức đêm qua", name: "Chữ ký trong sổ canh thức", spot: [54, 70],
      note: "Đêm qua mười chín người thức ở nhà nguyện từ chín giờ tới nửa đêm, ai tới cũng ký tên. Mục sư có mặt từ đầu tới cuối. Bà cụ Agna Lindqvist: đến chín giờ, về mười hai giờ, hát bè chính.",
      play: `D: Mỗi Đêm Dài, làng thức cùng nhau trong nhà nguyện từ chín giờ tối tới nửa đêm. Ai tới thì ký tên, ghi giờ đến và giờ về.
D[canh-thuc]: Đêm qua có mười chín người. Mục sư có mặt từ đầu tới cuối.
D: Dòng thứ hai, chữ run nhưng rất rõ. “Agna Lindqvist. Đến chín giờ. Về mười hai giờ.” Người giữ sổ ghi thêm: “Hát bè chính.”` },
    { id: "dong-ho-thap", role: "D", at: "nha-nguyen", ask: "Đồng hồ tháp", name: "Đồng hồ tháp chết lúc 9 giờ 10", spot: [80, 28],
      note: "Đồng hồ tháp được ông Veltz lên dây mỗi sáng bảy giờ, đủ chạy 26 tiếng. Lần cuối là sáng 21. Nó dừng lúc chín giờ mười sáng nay.",
      play: `D[dong-ho-thap]: Kim đứng ở chín giờ mười. Tấm thẻ cạnh máy ghi: “Lên dây mỗi sáng bảy giờ. Đủ chạy hai mươi sáu tiếng.”
D: Chữ ký tắt cuối cùng của ông Veltz là sáng hôm qua, ngày hai mươi mốt.
N: Cái tháp đã giữ đúng lời hứa của nó: đợi người thợ thêm hai tiếng rồi mới chịu dừng.` },
    // ---------- NHÀ NGUYỆN: Brandt ----------
    { id: "b-tieng-then", role: "L", at: "nha-nguyen", ask: "Đêm qua ông có thấy gì lạ?", name: "Tiếng then sập lúc 12 giờ 15",
      note: "Lễ xong lúc nửa đêm. Khi mục sư đi ngang xưởng, tháp vừa điểm mười hai giờ mười lăm, ông nghe trong xưởng có tiếng then cài cửa, khô và nặng. Ông tưởng Veltz còn thức.",
      play: `B: Lễ canh thức xong lúc nửa đêm. Tôi tắt nến, khóa cửa rồi đi về, ngang qua xưởng của ông Veltz.
B: Chuông tháp vừa điểm một khắc, tức là mười hai giờ mười lăm. Đúng lúc ấy tôi nghe trong xưởng có tiếng gỗ nện, khô và nặng.
L: Tiếng then cài cửa?
B: Ở làng này ai cũng nhận ra tiếng ấy. Tôi đã mừng. Tôi nghĩ: ông ấy vẫn còn thức, và ông ấy cẩn thận cài cửa.
B: Giá mà tôi gõ cửa.` },
    { id: "b-hinh-nom", role: "L", at: "nha-nguyen", ask: "Hốc tường kia để làm gì?", name: "Hình nộm có đôi chân gỗ rời",
      note: "Hốc tường dành cho hình nộm Bà Chúa Tuyết, sẽ ra chào khi đồng hồ điểm giờ. Đôi bàn chân trần tạc riêng bằng gỗ bồ đề, mỗi gót khoan một lỗ vừa đầu ngón tay cái để lắp vào chốt cổ chân.",
      play: `B: Cho Bà Chúa Tuyết. Dân làng sợ bà, nên tôi nghĩ nếu bà ra chào mỗi khi đồng hồ điểm giờ thì lũ trẻ sẽ hết sợ.
B: Ông Veltz làm hình nộm ấy suốt mùa thu. Đôi bàn chân ông tạc riêng, bằng gỗ bồ đề, chân trần, đẹp tới từng ngón.
B: Gót mỗi bàn có khoan một lỗ, vừa đầu ngón tay cái, để lắp vào chốt ở cổ chân. Ông ấy cho tôi cầm thử. Nhẹ như hai con chim.` },
    { id: "b-ilse", role: "L", at: "nha-nguyen", ask: "Chuyện cô Ilse năm 1879?", name: "Brandt nhìn thấy Ilse trên hồ",
      note: "Ilse Lindahl, 22 tuổi, đã đính hôn với Anton Veltz. Mục sư nói chính mắt mình, từ bậc nhà nguyện, trông thấy cô đi chân trần một mình trên hồ trong Đêm Dài năm 1879.",
      play: `B: Ilse Lindahl hai mươi hai tuổi, đã đính hôn với Anton Veltz. Đêm Dài năm ấy cô ấy ra đi.
N: Giọng ông trở nên đều đều, như đọc kinh.
B: Chính mắt tôi trông thấy, từ bậc nhà nguyện này. Cô ấy đi trên hồ một mình, áo trắng, chân trần, bình thản như người đi về nhà. Rồi tuyết xóa cô ấy đi.
B: Tôi đã kể với cha cô ấy và với Anton như thế. Họ được an ủi đôi chút.` },
    { id: "b-loi-veltz", role: "L", at: "nha-nguyen", ask: "Lần cuối ông nói chuyện với ông Veltz?", name: "Veltz hỏi bác sĩ về món đồ",
      note: "Chúa nhật 20/12, ông Veltz nói “người chết vừa gửi cho tôi một món để sửa”. Bà Marta bảo nhặt được ngoài đường, ông không tin. Trưa hôm đó ông định hỏi bác sĩ Weiss, và ông có kể đã mời hai thám tử.",
      play: `B: Hôm kia, Chúa nhật, sau lễ. Ông ấy bảo tôi: “Thưa mục sư, người chết vừa gửi cho tôi một món để sửa.”
L: Ông ấy có nói đó là món gì không?
B: Không. Chỉ nói đã viết thư mời hai vị, và hai vị sẽ tới trước Đêm Dài. Tôi khuyên ông ấy nên hỏi xem món đồ từ đâu ra.
B: Ông ấy đáp: “Bà Marta cứ một mực là nhặt ngoài đường, mà tôi không tin. Trưa nay tôi sẽ hỏi bác sĩ, ông ấy trọ ở quán đã lâu, biết đâu từng thấy nó.”` },

    // ---------- QUÁN TRỌ: dấu vết ----------
    { id: "xo-tro", role: "D", at: "quan-tro", ask: "Xô tro cạnh cầu thang gác", name: "Hai vòng thép trong xô tro", spot: [84, 74],
      note: "Trong xô tro của các phòng trên gác có hai vòng thép nhỏ, vừa đầu ngón tay cái, khắc chữ V cùng số 1 và số 2. Loại vòng lót thợ đồng hồ đóng vào lỗ khoan trên gỗ. Gỗ đã cháy hết.",
      play: `D: Ở xứ này, tro lò được giữ lại để rắc lên bậc thềm cho khỏi trượt. Chiếc xô nhỏ ở đầu cầu thang đựng tro của các phòng trên gác. Tro còn mới.
N: {D} rây tro qua kẽ tay, và chạm phải hai vật cứng.
D[xo-tro]: Hai chiếc vòng thép nhỏ, vừa lọt đầu ngón tay cái. Khắc chữ V, số 1 và số 2.
D: Loại vòng lót mà thợ đồng hồ đóng vào lỗ khoan trên gỗ, để chốt không làm gỗ bị toét. Gỗ đã cháy hết. Thép thì ở lại.` },
    { id: "so-tro", role: "D", at: "quan-tro", ask: "Sổ khách trọ", name: "Một người khách ở mười ba năm", spot: [58, 58],
      note: "Phòng một và phòng ba bỏ trống từ tháng Mười Một, tối nay mới dọn cho hai thám tử. Phòng hai do bác sĩ K. Weiss thuê dài hạn từ tháng Mười năm 1878. Cạnh sổ có đơn thuốc nét chữ nghiêng, ký K. W.",
      play: `D[so-tro]: Quán có ba phòng. Phòng một và phòng ba bỏ trống suốt từ tháng Mười Một, tối nay mới dọn cho mình và {L}.
D: Phòng hai chỉ có một dòng, viết từ tháng Mười năm 1878 và chưa bao giờ gạch đi. “Bác sĩ K. Weiss, thuê dài hạn.”
D: Mười ba năm, một người khách.
N: Cạnh quyển sổ còn ghim một đơn thuốc cảm bà chủ quán giữ lại cho khách dùng. Nét chữ nghiêng, dứt khoát, ký K. W.` },
    { id: "xe-truot", role: "D", at: "quan-tro", ask: "Nhà xe sau quán", name: "Xe trượt mắc sợi len xám", spot: [14, 62],
      note: "Xe trượt chở hành lý của quán hẹp, hai đòn cách nhau ba gang tay, một người kéo được. Dây kéo ướt rồi đông cứng: đêm qua có người dùng. Mặt xe vướng một nhúm len xám đan tất.",
      play: `D[xe-truot]: Xe trượt chở hành lý của quán. Hẹp, hai đòn cách nhau chừng ba gang tay. Nhẹ, một người kéo được trên băng.
D: Dây kéo cứng vì ướt rồi đông lại. Có người vừa dùng nó, mà đêm qua quán không có khách nào mang hành lý tới.
D: Giữa hai thanh gỗ vướng một nhúm len xám. Loại len đan tất.` },
    // ---------- QUÁN TRỌ: Marta ----------
    { id: "m-dem-qua", role: "L", at: "quan-tro", ask: "Đêm qua ở quán có những ai?", name: "Ai ở quán, ai ra ngoài",
      note: "Marta đứng quầy từ bảy giờ tối tới một giờ sáng trước ba chục khách. Eisner ngồi cạnh lò từ tám giờ. Weiss ra ngoài lúc chín rưỡi, mười một giờ hai mươi về, vai áo trắng xóa, rồi chơi bài tới lúc đóng quán lúc một giờ.",
      play: `M: Ba chục người! Tôi đứng quầy từ bảy giờ tối tới một giờ sáng, không ngồi xuống được lấy một lần, cả quán làm chứng cho tôi!
M: Ông Eisner ngồi ngay cạnh lò từ tám giờ, thua bài không rời được ghế.
M: Bác sĩ thì ra ngoài lúc chín rưỡi đi thăm bệnh, mười một giờ hai mươi mới về, vai áo trắng xóa. Rồi ông ấy cầm bài với ông Eisner tới lúc đóng quán.
L: Bà nhớ giờ giỏi thật.
M: Cứ một khắc tháp lại điểm chuông mà cô.
L: Còn sau một giờ?
M: Sau một giờ thì ai chẳng ngủ.` },
    { id: "m-tuyet", role: "L", at: "quan-tro", ask: "Tuyết ngừng rơi lúc nào?", name: "Tuyết ngừng lúc 11 giờ rưỡi",
      note: "Tuyết ngừng đúng mười một rưỡi, sau khi Weiss về được mười phút. Từ đó tới sáng không rơi thêm bông nào, cũng không có gió.",
      play: `M: Mười một rưỡi, vừa vặn. Tôi ra treo lại cái đèn trước cửa thì hết tuyết, trời quang ra, trăng khuyết treo ngay trên hồ. Lúc ấy bác sĩ mới về được mười phút.
M: Từ đó tới sáng không rơi thêm bông nào, gió cũng không. Lặng như thể cả thế gian nín thở.
N: Bà lại đưa tay lên trán.
M: Tôi đã biết là bà ấy sắp tới.` },
    { id: "m-tro", role: "L", at: "quan-tro", ask: "Sáng nay bà làm những việc gì?", name: "Chỉ hốt tro một lò trên gác",
      note: "Sáng nay Marta chỉ hốt tro một lò trên gác. Hai lò kia lạnh từ tháng Mười Một, chiều nay mới nhóm. Xô tro ở đầu cầu thang bà chưa đem rắc. Lò ấy cháy tới sáng vẫn còn than hồng.",
      play: `M: Thì việc sáng nào chẳng thế. Nhóm bếp, quét gian chung, lên gác hốt tro.
M: Được cái chỉ phải hốt một lò. Hai lò kia lạnh ngắt từ tháng Mười Một, tới chiều nay tôi mới nhóm cho hai vị.
M: Cái xô ở đầu cầu thang ấy, tôi còn chưa kịp đem rắc thềm. Mà lò gì cháy tới sáng vẫn còn than hồng!` },
    { id: "m-van-san", role: "L", at: "quan-tro", ask: "Dạo này quán có sửa sang gì không?", name: "Thay ván sàn phòng số hai",
      note: "Cuối tháng Mười Một, Marta thay mấy tấm ván sàn phòng số hai lúc khách trọ đi vắng. Bà nói dưới sàn chỉ có bụi với một cái đinh cong, nhưng nói không tự nhiên.",
      play: `M: Cuối tháng Mười Một có thay mấy tấm ván sàn ở phòng số hai, bước lên cứ kêu cót két. Tôi cho làm vào hôm khách trọ xuống tỉnh, khỏi phiền ông ấy.
L: Dưới sàn có gì không?
M: Bụi. Bụi với một cái đinh cong.
N: Nhưng bà nói câu ấy với cái cốc trong tay chứ không phải với {L}. Và cái cốc đã được lau khô từ lâu.` },

    // ---------- NHÀ THUYỀN ----------
    { id: "lo-thuoc", role: "D", at: "nha-thuyen", ask: "Chiếc giường cũ trong góc", name: "Lọ thuốc năm 1879", spot: [24, 66],
      note: "Sau đầu giường có lọ thuốc rỗng, nhãn viết tay nét nghiêng dứt khoát như đơn thuốc ở quán: “I. Lindahl. Chloral. Hai thìa canh, uống một lần trước khi ngủ. K. W., 21.12.79.” Liều đúng là thìa cà phê, thìa canh thì gấp ba.",
      play: `D: Chăn đệm đã mục, nhưng nếp trũng ở giữa vẫn còn. Có người từng nằm bệnh ở đây.
N: {D} kéo giường ra. Trong khe giữa đầu giường và vách, nơi không ai nhìn tới suốt mười hai năm, có một lọ thủy tinh rỗng.
D[lo-thuoc]: Nhãn viết tay, nét chữ nghiêng, dứt khoát. Giống hệt đơn thuốc ghim ở quầy quán trọ.
D: “I. Lindahl. Chloral. Hai thìa canh, uống một lần trước khi ngủ. K. W., 21.12.79.”
D: Hai thìa cà phê thì một người lớn ngủ say. Hai thìa canh là gấp ba chừng ấy.
D: Một cô gái đang ốm kiệt sức thì sẽ không thức dậy.` },
    { id: "can-phong", role: "D", at: "nha-thuyen", ask: "Lò sưởi và sàn nhà", name: "Không lửa, không ủng, có tất len", spot: [74, 72],
      note: "Nhà Thuyền không có lửa, lạnh như ngoài trời. Ông Veltz không áo khoác, không ủng, nhưng có đi tất len xám, gót trái xước mất một nhúm. Còn dấu chân trên hồ thì đủ mười ngón.",
      play: `D: Lò sưởi không có tro mới, thậm chí không có củi. Nước trong ấm đã nứt toác vì đông. Trong nhà cũng lạnh như ngoài trời.
D[can-phong]: Ông Veltz mặc áo gi lê và sơ mi, không áo khoác, không ủng. Nhưng ông không đi chân trần.
D: Tất len xám, gót bên trái bị xước mất một nhúm.
D: Mà hàng dấu chân trên hồ thì có đủ mười ngón.` },
    { id: "v-trai-tim", role: "L", at: "nha-thuyen", ask: "“Chiếc đồng hồ ở đâu, ông Veltz?”", name: "“Trong tim bà ấy”",
      note: "Ông Veltz thều thào: hắn hỏi rồi lục túi ông nhưng không tìm thấy, vì ông cất chiếc đồng hồ “trong tim bà ấy”. Ông không nói được tên ai.",
      play: `N: Mí mắt ông run lên.
V: Hắn không tìm thấy… Hắn hỏi tôi, rồi hắn lục túi tôi…
V: Tôi cất nó… trong tim bà ấy.
N: {L} thề rằng ông đã mỉm cười. Rồi ông lại chìm xuống, và không ai moi thêm được một cái tên nào.` },
    { id: "v-loi-noi", role: "L", at: "nha-thuyen", ask: "Ông ấy còn nói gì nữa?", name: "“Cô ấy bảo tôi đừng ngủ”",
      note: "Ông Veltz nói có một cô gái ngồi với mình suốt đêm, bảo ông đừng ngủ, bảo hai người đang tới bằng lối hồ. Có thể là mê sảng vì thuốc và lạnh.",
      play: `V: Cô ấy ngồi với tôi… Suốt đêm. Cô ấy bảo tôi đừng ngủ.
V: Cô ấy bảo hai người đang tới… đi bằng lối hồ.
N: {L} nhìn sang chiếc ghế đối diện. Nó trống không.
L: Người bị thuốc ngủ và cái lạnh giày vò có thể thấy nhiều thứ.
N: {L} ghi điều đó vào sổ, bằng nét chữ không được vững lắm.` },
  ],

  questions: [
    { id: "then-cua", at: "xuong", ask: "Nếu trong phòng không còn ai, thì cái gì đã cài then cửa trước?", D: ["vung-bang"], L: ["b-tieng-then"],
      hint: "Một thứ còn nằm trên sàn, và một âm thanh có giờ giấc rõ ràng.", title: "Chiếc then tự sập",
      play: `D: Không ai cài then cả. Nó tự rơi.
L: Tự rơi?
N: {D} dựng thanh then lên, rồi chèn một mẩu gỗ vào khe giữa then và tường để giữ nó đứng yên.
D[then-sap]: Hãy hình dung mẩu gỗ này là một cục băng. Băng của ông Eisner, còn dính mạt cưa. Đốt lò thật nóng, bước ra ngoài, khép cửa lại.
D: Băng tan dần. Khi nó không đỡ nổi nữa…
N~: Mẩu gỗ được rút ra. Then sập xuống, khô và nặng.
L: Đúng âm thanh mà mục sư đã tả!
D: Lúc mười hai giờ mười lăm, mục sư nghe thấy một cục băng tan hết, chứ không phải ông Veltz cài cửa.
D: Nước còn lại trên sàn thì đông cứng khi cửa bị phá và bỏ ngỏ. Kẻ kia tính rằng nước sẽ khô. Hắn quên tính tới mùa đông.
L[-]: Vậy cả làng tin ông Veltz còn trong phòng lúc quá nửa đêm. Thật ra ông ấy có thể đã bị đưa đi từ trước đó rất lâu.
D: Câu hỏi đúng không phải là ai ở đâu sau nửa đêm. Mà là trước nửa đêm.` },
    { id: "dau-chan-ai", at: "ho", ask: "Bàn chân nào để lại dấu trên hồ mà không mang theo sức nặng?", D: ["dau-chan", "hinh-nom"], L: ["b-hinh-nom"],
      hint: "Hãy hỏi nhau về gót chân.", title: "Người đi giật lùi",
      play: `L: Gỗ bồ đề. Mỗi gót có một cái lỗ.
D[dau-chan]: Và mỗi dấu gót trên hồ có một nốt tuyết nhô lên đúng chỗ ấy.
L: Vậy là không có Bà Chúa Tuyết nào bước ra hồ. Chỉ có đôi chân của bà, tháo ra khỏi hình nộm và cầm trong tay một người.
D[di-lui]: Kẻ đó đi theo đường băng ra giữa hồ, dừng ở chỗ ngang với xưởng, rồi quay lưng về phía bờ mà đi giật lùi.
D: Mỗi bước, hắn quét phẳng dấu ủng của mình ở phía trước, rồi ấn đôi chân gỗ xuống, mũi hướng ra hồ. Tám mươi bảy lần.
L: Tới bậc cửa sau thì hắn theo lối bên đống củi mà ra đường làng. Sáng ra, chính những người tới xem sẽ giẫm nát dấu ủng của hắn.
D: Ai nhìn thấy cũng đọc câu chuyện theo chiều ngược lại. Như đọc chữ của ông Veltz mà không có gương.
L[-]: Tuyết ngừng lúc mười một rưỡi, và không phủ lên những dấu chân ấy. Vậy chúng được làm sau đó, khi cả làng đã ngủ.` },
    { id: "loi-di", at: "ho", after: ["then-cua"], ask: "Người ta đã đưa ông Veltz đi đâu, bằng lối nào?", D: ["duong-bang"], L: ["e-sang-nay"],
      hint: "Có một người nói mặt hồ còn nguyên. Mặt hồ thì nói khác.", title: "Lời thú nhận trên bến",
      play: `L: Ông Eisner, ông bảo sáng nay không ai quét đường băng.
E: Phải.
D: Vậy ai đã gạt tuyết mới sang hai bên?
N: Người đàn ông to lớn ấy ngồi phịch xuống một khối băng.
E: Năm giờ sáng. Có chuyến hàng phải giao trước lễ. Tôi cầm đèn ra quét như mọi hôm, biết là phạm điều kiêng.
E: Trên đường băng có vết xe trượt, vết hẹp, một đi một về, tuyết đã lấp gần hết. Lại có dấu ủng một người còn mới nguyên, từ bến ra tới ngang xưởng thì thôi.
E: Rồi tôi giơ đèn lên, và thấy những bàn chân trần kia.
E: Tôi quét hết. Ai mà tin đó không phải ủng của tôi?
L: Vết xe trượt đi về hướng nào?
E: Đi hết đường băng. Sang bên kia hồ.
D~: Bên kia hồ chỉ có một mái nhà.
N: Họ đã chạy trước khi ông nói dứt lời.
N: Lúc ấy là bảy giờ rưỡi tối. Nếu ông Veltz bị bỏ lại đó từ đêm qua, thì ông đã ngồi trong cái lạnh ấy hơn hai mươi giờ.` },
    { id: "nam-1879", at: "nha-nguyen", after: ["then-cua"], ask: "Ai đã nói dối về Đêm Dài năm 1879?", D: ["nhat-ky"], L: ["b-ilse"],
      hint: "Không ai có thể ở hai nơi trong cùng một đêm.", title: "Lời an ủi",
      play: `N: {D} đặt quyển nhật ký mở sẵn lên băng ghế. Mục sư nhìn nét chữ của chính mình rất lâu.
L[nhat-ky]: Đêm hai mươi mốt tháng Mười Hai năm ấy ông ở Hạ Lâm. Ông không thể thấy cô Ilse trên hồ.
B[-]: Không. Tôi không thấy gì cả. Tôi về tới nơi thì mọi sự đã xong.
B: Có người bảo tôi rằng anh ta đã trông thấy, rằng cô ấy đi thanh thản lắm. Anh ta nói mình là người mới đến, dân làng sẽ không tin. Còn lời của mục sư thì họ tin.
B: Tôi nghĩ… cha cô ấy cần một điều gì đó để bấu víu.
D: Ai đã bảo ông?
B: Anh ta về làng được một năm. Một người có học, đáng kính.
N: Ông ngẩng lên. Ông vừa hiểu ra điều mà mười hai năm qua ông không cho phép mình hiểu.
B~: Bác sĩ Weiss.` },
    { id: "dong-ho-ilse", at: "quan-tro", after: ["then-cua"], ask: "Chiếc đồng hồ khắc chữ “Gửi I.” đã nằm ở đâu suốt mười hai năm?", D: ["so-sua", "so-tro"], L: ["m-van-san"],
      hint: "Một món đồ “nhặt được”, và một chỗ vừa bị cạy lên.", title: "Dưới sàn phòng số hai",
      play: `M~: Tôi không ăn cắp! Người thợ cạy ván lên, nó nằm ở dưới, bọc trong khăn tay. Tôi tưởng của khách trọ đời nào bỏ quên.
M: Vỏ bạc, chỉ hỏng thôi. Tôi định sửa rồi bán lấy tiền mua than.
L: Rồi bà đem nó tới cho ông Veltz.
M: Ông ấy mở nắp ra xem, rồi mặt ông ấy trắng như tuyết. Ông ấy hỏi tôi lấy ở đâu. Tôi sợ, tôi bảo nhặt ngoài đường. Ông ấy không trả lại, tôi cũng không dám đòi.
D: Chữ I. trên nắp là Ilse. Chữ A. là Anton. Chính ông ấy đã làm nó cho cô.
D: Phòng số hai. Bà nhớ xem, trước người khách bây giờ, ai đã ở phòng ấy?
M: Có ai đâu. Phòng ấy mới xây năm bảy tám. Từ đầu tới giờ chỉ có một mình ông ấy ở.` },
    { id: "doi-chan-go", at: "quan-tro", after: ["dau-chan-ai"], ask: "Đôi chân gỗ bây giờ ở đâu?", D: ["xo-tro"], L: ["m-tro"],
      hint: "Gỗ thì cháy. Còn thứ không cháy thì nằm lại.", title: "Lò sưởi cháy tới sáng",
      play: `N: {D} đặt hai chiếc vòng thép lên mặt bàn, cạnh nhau, số một và số hai.
D[xo-tro]: Gỗ bồ đề cháy nhanh và sạch. Kẻ kia đã về tới giường ấm, và hắn cần đôi chân ấy biến mất trước khi trời sáng.
D: Hắn làm điều mà ai cũng sẽ làm: bỏ vào lò. Hắn không biết trong gót chân có vòng lót thép.
L: Trên gác có ba lò. Sáng nay bà Marta chỉ phải hốt tro một lò, vì hai phòng kia không có người ở.
N[-]: Không ai nói ra câu kế tiếp.
N: Trên gác có tiếng bước chân đi ngang qua, rồi dừng lại.` },
    { id: "nguoi-benh", at: "nha-nguyen", after: ["then-cua"], ask: "Trước nửa đêm, ai không ở nơi mà mình đã khai?", D: ["canh-thuc"], L: ["w-dem-qua"],
      hint: "Hãy đọc cho nhau nghe tên những người thức cùng nhau đêm qua.", title: "Người bệnh biết hát",
      play: `L: Bà cụ Agna Lindqvist sốt cao. Ông ta ngồi bên giường bà cụ từ chín rưỡi tới hơn mười một giờ.
D[canh-thuc]: Vậy thì đó là một ca bệnh đáng ghi vào y văn. Từ chín giờ tới nửa đêm, bà cụ hát bè chính trong nhà nguyện, trước mặt mười tám người.
N[-]@lang: Họ tới gõ cửa nhà bà cụ. Bà ra mở, tay cầm con dao gọt khoai, khỏe như một cây sồi.
A: Ốm? Ai ốm? Từ mùa xuân tới giờ chưa có thầy thuốc nào bước qua ngưỡng cửa nhà tôi!
L: Như vậy có một người đã rời quán lúc chín rưỡi, trở về lúc mười một giờ hai mươi, và gần hai giờ ở giữa thì không ở nơi mình nói.
D: Trong đúng gần hai giờ ấy, cả bà Marta, ông Eisner lẫn mục sư đều ở giữa đám đông.` },
    { id: "nguyen-do", at: "nha-thuyen", after: ["loi-di"], ask: "Điều gì đã xảy ra với cô Ilse ở Nhà Thuyền?", D: ["lo-thuoc"], L: ["w-nha-thuyen"],
      hint: "Có người nói mình chưa từng bước vào căn nhà này. Nhưng chữ viết của người ấy thì đã ở đây.", title: "Hai thìa canh",
      play: `L: “Chưa một lần nào.” Ông ta nói thế, và nói rất chắc.
D[lo-thuoc]: K. W., ngày hai mươi mốt tháng Mười Hai năm 1879. Đúng ngày có Đêm Dài.
D: Cô Ilse không tự mình đi ra hồ. Cô bị ốm, cha đi vắng, và người thầy thuốc trẻ đã viết “thìa canh” ở chỗ đáng lẽ phải là “thìa cà phê”.
N: Tối hôm ấy cô uống đúng như lời dặn. Khi ông ta trở lại xem bệnh, cầm chiếc đồng hồ bên gối cô để đếm mạch, thì chẳng còn mạch nào để đếm nữa.
L[-]: Một thầy thuốc mới về làng mà để chết người vì một chữ viết nhầm, thì sẽ không ai gọi tới lần thứ hai.
D: Nhưng hôm ấy là Đêm Dài. Tuyết đang rơi, ngoài kia có bãi cắt băng để ngỏ mặt nước, và làng này có sẵn một truyền thuyết.
N[dong-ho]: Chỉ tới khi về phòng, ông ta mới thấy chiếc đồng hồ còn nằm trong túi áo mình.` },
  ],

  verdict: {
    play: `N: Tám câu hỏi đã có lời đáp. Hai vị thám tử mời tất cả xuống gian chung của quán Con Quạ Trắng.
L: Trước khi mở cánh cửa này, {D} nhớ nguyên tắc chứ?
D: Chỉ nói khi cả hai cùng đi tới một kết luận.`,
    asks: [
      { id: "ai", ask: "Ai đã đưa ông Veltz đi?", ok: 1, opts: ["Marta Holm, chủ quán trọ", "Bác sĩ Konrad Weiss", "Mục sư Elias Brandt", "Rolf Eisner, chủ hầm băng"] },
      { id: "cua", ask: "Vì sao cửa cài từ bên trong?", ok: 2, opts: ["Ông Veltz tự cài rồi ra bằng cửa sau", "Có người nấp trong phòng tới sáng", "Then được chống bằng một cục băng, băng tan thì then sập", "Then được kéo bằng sợi dây luồn qua khe cửa"] },
      { id: "dau", ask: "Hàng dấu chân trần từ đâu mà có?", ok: 0, opts: ["Đôi chân gỗ của hình nộm, do một người đi giật lùi ấn xuống", "Ông Veltz mê sảng, đi chân trần ra hồ", "Ông Eisner làm khi quét đường băng", "Hung thủ cởi ủng đi chân trần"] },
      { id: "vi-sao", ask: "Vì sao phải làm như vậy?", ok: 3, opts: ["Để cướp số bạc trong xưởng", "Để phá hình nộm báng bổ Bà Chúa Tuyết", "Để giữ mối bán băng", "Để che giấu cái chết của cô Ilse năm 1879"] },
    ],
    wrong: "Hai người kể cho nhau nghe toàn bộ câu chuyện, từ đầu tới cuối, và ở một chỗ nào đó nó không đứng vững. Chưa ai mở cửa.",
    differ: "Hai người nhìn nhau. Hai câu chuyện không giống nhau. Chừng nào còn khác thì cánh cửa kia còn đóng.",
  },

  ending: [
    { title: "Gian chung quán Con Quạ Trắng", at: "quan-tro", play: `L: Đêm hai mươi mốt, có một người khách tới uống trà với ông Veltz. Ông Veltz tin người ấy, vì chính ông đã tới hỏi ý kiến người ấy về một chiếc đồng hồ.
L: Và ông còn cho người ấy biết hai chúng tôi sắp tới.
D: Trong trà có thuốc ngủ. Đường làng vắng tanh, vì người thì ở nhà nguyện, người thì ở quán. Chiếc xe trượt chở hành lý đủ để kéo một người đàn ông gầy đi hết đường băng, tới Nhà Thuyền.
D: Tuyết đang rơi sẽ lo phần dấu vết.
E: Sao không bỏ ông ấy xuống bãi băng cho xong?
D: Vì ngày nào ông cũng cắt băng ở đó. Còn như thế này, tới mùa xuân người ta sẽ tìm thấy ông Veltz trong ngôi nhà của người yêu cũ, chết cóng, không một vết thương.
D: Ai cũng sẽ hiểu, và chẳng ai hỏi gì. Cái lạnh không để lại dấu tay.
L: Còn chiếc then và hàng dấu chân là để cả làng nhìn ra hồ, đừng ai nhìn sang bên kia hồ.
L: Và để ông Veltz vẫn còn “ở trong phòng” khi vị khách của ông ngồi đánh bài giữa ba mươi nhân chứng.
M: Tất cả chỉ vì một chiếc đồng hồ thôi ư?
D: Vì nó là của cô Ilse Lindahl. Và nó đã nằm mười hai năm dưới sàn phòng số hai.
N: Không ai quay sang nhìn bác sĩ Weiss. Có lẽ vì vậy mà ông ta lên tiếng trước.` },
    { title: "Sai một chút là chết người", at: "quan-tro", play: `W: Một câu chuyện hay. Nhưng hai vị cần ông Veltz để kể nốt. Mà ông ấy thì, tôi e rằng…
L: Ông ấy đang ở nhà bà cụ Agna. Bà cụ vốn không ốm, nên rảnh tay chăm người ốm.
L: Ông Eisner đã giúp chúng tôi đưa ông ấy về, và rất biết giữ miệng. Ông ấy còn sống, thưa bác sĩ.
N: Lần đầu tiên trong buổi tối, đôi tay trắng ấy không biết phải đặt vào đâu.
W~: Không thể được! Âm mười tám độ. Không lửa, không áo khoác. Ngồi trong chiếc ghế bành ấy suốt một đêm thì không thể nào…
N: Ông ta ngừng lại. Gian phòng im phăng phắc, chỉ có tiếng củi nổ.
D: Chúng tôi chưa hề nói với ai về chiếc ghế bành.
D: Và ông thì chưa từng đặt chân vào Nhà Thuyền.
L: Chưa một lần nào.
N: Khi người ta dẫn ông ta đi ngang qua, ông ta dừng trước mặt mục sư.
W: Khi ấy tôi hai mươi tám tuổi. Tôi chỉ viết nhầm một chữ. Ông có biết suốt mười hai năm qua tôi đã chữa khỏi cho bao nhiêu người ở cái làng này không?
B: Có. Vì vậy mà tôi đã tin anh.` },
    { title: "Trái tim của Bà Chúa Tuyết", at: "xuong", play: `N: Trước nửa đêm, hai vị thám tử trở lại xưởng.
L: “Trong tim bà ấy.”
N[hinh-nom]: Trong chùm chìa lên dây của ông Veltz, {D} tìm được chiếc vừa với cánh cửa nhỏ trên ngực hình nộm.
N[dong-ho]: Ở đó, giữa những bánh răng, nơi đáng lẽ là một trái tim, có một chiếc đồng hồ nữ vỏ bạc.
D: Đêm Dài, ông ta đã quỳ ngay dưới chân hình nộm để tháo đôi bàn chân gỗ. Thứ mà ông ta tìm kiếm chỉ cách đầu ông ta một cánh tay.
L: Có lẽ ông ta cũng đã lật quyển sổ ghi chỗ giấu, rồi bỏ xuống. Không nghĩ tới việc đưa nó ra trước gương.
N[-]@lang-sang: Đèo đã thông. Sáng hôm sau, người của ông Eisner đón được thầy thuốc trên tỉnh về.
N: Thầy thuốc bảo rằng trường hợp của ông Veltz rất hiếm, nhưng không phải là chưa từng có. Thuốc ngủ làm tim đập chậm lại, và cái lạnh đôi khi giữ được người mà nó định giết.
L: Vậy là mọi thứ đều đã có lời giải thích.
D: Phải. Chỉ còn phải quay lại Nhà Thuyền lấy chiếc lọ.` },
    { title: "Điều không giải thích được", at: "nha-thuyen-ngoai", play: `N: Trời quang và lặng gió. Tuyết quanh Nhà Thuyền vẫn y như khi nó ngừng rơi lúc mười một rưỡi Đêm Dài, trừ những chỗ hai thám tử và ông Eisner đã giẫm lên trong lúc vội vã.
N: Vết xe trượt của bác sĩ Weiss chỉ còn là hai đường lõm mờ dưới lớp tuyết mới.
L: {D} ơi. Nhìn kìa.
N[dau-that]: Nằm trên lớp tuyết ấy, rõ nét, không bị một bông tuyết nào phủ lên, là một hàng dấu chân nữa.
D: Đêm qua, trong ánh đèn, mình đã trông thấy nó. Mình tưởng là của ông Veltz.
L: Mình cũng vậy. Nhưng ông Veltz được đưa tới trên xe trượt, khi tuyết còn đang rơi. Và ông ấy đi tất len.
N: Đó là dấu chân trần. Nhỏ. Bước dài bước ngắn, như bước của người đi trong giá lạnh.
N: Hai người lần ngược theo nó, một trăm bước, tới tận bãi cắt băng. Nó bắt đầu ở đó, ngay mép hố, nơi lớp băng non vừa khép miệng, đen và nhẵn như gương, không một vết nứt.
N: Từ mép hố, nó đi thẳng lên thềm Nhà Thuyền và bước qua cửa.
N: Không có dấu nào đi ra.
N: Hai người đứng rất lâu, không ai nói gì. Rồi {D} cúi xuống, đặt một ngón tay vào dấu chân gần nhất, và rút tay lại.
D: {L} có thấy điều kỳ lạ không?
L: Có.
N: Lần này, chúng lún xuống tới tận lớp vỏ băng.` },
  ],
};
