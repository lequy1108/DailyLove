/* ĐỪNG ĐỌC TIẾP nếu bạn còn muốn tự phá án. File này chứa toàn bộ lời giải. */
import type { Case } from "./types";

export const nuHon: Case = {
  id: "nu-hon", title: "Nụ hôn của Bà Chúa Tuyết",
  intro: `Trong tất cả những vụ án mà tôi và người cộng sự từng theo đuổi, không vụ nào khiến tôi ngại cầm bút như câu chuyện ở làng Bạch Tùng, mùa đông năm 1891.

Nó bắt đầu bằng một lá thư đề ngày mười sáu tháng Mười Hai, nét chữ nhỏ và đều như răng cưa đồng hồ:

“Thưa hai vị. Mười hai năm trước, vào Đêm Dài, làng tôi mất một cô gái. Người ta nói Bà Chúa Tuyết đã hôn lên trán cô rồi dắt cô đi qua hồ. Tôi đã tin như vậy, cho tới mười ba ngày trước, khi một món đồ của người đã khuất được đặt lên bàn sửa chữa của tôi. Xin hai vị đến trước Đêm Dài năm nay. Anton Veltz, thợ đồng hồ.”

Chúng tôi lên đường ngay, nhưng đèo tắc tuyết giữ chân xe đúng một ngày. Khi cỗ xe trượt thả chúng tôi xuống đầu làng thì đã chạng vạng ngày hai mươi hai. Đêm Dài vừa qua.

Ông thợ đồng hồ đã biến mất từ đêm hôm trước, khỏi một căn phòng khóa trái từ bên trong. Lò sưởi còn ấm. Tách trà đã đóng băng.

“Bà ấy đến đón ông ta rồi,” bà chủ quán trọ thì thầm. “Ai được bà ấy hôn lên trán thì không còn thấy lạnh nữa.”

{D!} không đáp, chỉ cúi xuống bậc cửa sau của xưởng. Trên nền tuyết là một hàng dấu chân trần, đi thẳng ra giữa hồ băng, rồi dừng lại.

“Có thấy điều kỳ lạ không?”

“Dấu chân biến mất ư?”

“Không. Điều kỳ lạ là chúng không hề lún.”

Chúng tôi chia việc như mọi khi. {D!} lo những thứ không biết nói dối: đồ vật, dấu vết, giấy tờ. {L!} lo những thứ biết nói dối: con người.`,

  places: [
    { id: "xuong", name: "Xưởng đồng hồ",
      D: `Xưởng đồng hồ chỉ có một gian, vừa là nơi làm việc vừa là chỗ ngủ, một mặt nhìn ra đường làng, một mặt quay ra hồ. Bốn mươi chiếc đồng hồ vẫn chạy, và chúng không hẳn chạy cùng nhau, nên căn phòng như có một đàn côn trùng đang gặm nhấm bóng tối. Cửa trước đã bị phá sáng nay và bỏ ngỏ cả ngày. Hơi lạnh nằm trên sàn như một con vật.`,
      L: `Bác sĩ Konrad Weiss đứng đợi tôi giữa xưởng, tay cầm đèn, áo khoác cài kín tới cổ. Ông trạc bốn mươi, giọng êm, bàn tay trắng và rất sạch. Ở một ngôi làng như Bạch Tùng, người có học duy nhất nghiễm nhiên thành người giữ trật tự. “Xin cứ hỏi,” ông nói. “Tôi e rằng mình là người cuối cùng ở đây còn tin vào khoa học.”` },
    { id: "ho", name: "Hồ Gương",
      D: `Hồ Gương dài và hẹp, nằm lọt giữa hai sườn thông đen. Từ bậc cửa sau của xưởng, hàng dấu chân trần đi thẳng ra phía giữa hồ. Dân làng đứng trên bờ nhìn theo ngọn đèn của tôi, không một ai chịu bước xuống. Nhờ nỗi sợ của họ mà mặt tuyết còn nguyên vẹn như một trang giấy.`,
      L: `Rolf Eisner, chủ hầm băng, đang chằng lại dây trên bến. Đó là một người to lớn, râu đóng sương trắng. Mỗi mùa đông ông cắt băng hồ bán xuống tỉnh, và người ta bảo ông thuộc mặt hồ hơn lòng bàn tay mình. Ông trả lời tôi mà mắt cứ nhìn ra chỗ khác.` },
    { id: "nha-nguyen", name: "Nhà nguyện",
      D: `Nhà nguyện nhỏ, lạnh và thơm mùi sáp. Dưới chân tháp đồng hồ có một hốc tường mới xây, cao bằng đầu người, còn để trống. Mục sư cho phép tôi xem mọi thứ trong phòng áo lễ, với vẻ mặt của người mong tôi đừng xem gì cả.`,
      L: `Mục sư Elias Brandt mời tôi ngồi ở hàng ghế cuối, nơi ánh nến không với tới mặt ông. Tóc ông đã bạc, hai bàn tay đan vào nhau, chặt tới mức các khớp ngón trắng bệch. “Tôi đã nhận người thợ đồng hồ này vào làng,” ông nói, “và tôi đã không giữ được ông ấy.”` },
    { id: "quan-tro", name: "Quán Con Quạ Trắng",
      D: `Quán trọ Con Quạ Trắng có gian chung ở tầng dưới và ba phòng trên gác. Trong khi mọi người dưới nhà bận nhìn người cộng sự của tôi, tôi có đủ thì giờ để xem những chỗ mà không ai nghĩ là đáng xem.`,
      L: `Bà Marta Holm, chủ quán, rót cho tôi một cốc rượu nóng mà tôi không gọi. Bà nói nhanh, nói nhiều, và hễ nhắc tới Bà Chúa Tuyết thì lại đưa tay sờ lên trán, như để chắc rằng ở đó chưa có gì.` },
    { id: "nha-thuyen", name: "Nhà Thuyền", need: "loi-di",
      D: `Nhà Thuyền bỏ hoang đã mười hai năm. Mái võng xuống, cửa chỉ khép hờ. Khi {L} quỳ bên người đàn ông trong ghế bành, tôi giơ đèn soi quanh căn phòng. Hơi thở của tôi đông lại ngay trước mặt.`,
      L: `Ông Veltz ngồi trong chiếc ghế bành cạnh lò sưởi chết, đầu ngả sang một bên. Tôi nắm lấy cổ tay ông và chờ. Một nhịp. Rồi một nhịp nữa, xa như tiếng gõ từ đáy hồ. Ông còn sống. Môi ông mấp máy, và tôi ghé sát tai để nghe.` },
  ],

  clues: [
    // ---------- XƯỞNG: dấu vết ----------
    { id: "vung-bang", role: "D", at: "xuong", ask: "Cửa trước và chiếc then", name: "Vũng băng dưới chốt then",
      text: `Cửa trước không có ổ khóa, chỉ có một thanh then gỗ sồi. Một đầu then bắt vào chốt sắt trên khung cửa, đầu kia nâng lên hạ xuống như cánh tay, sập vào cái móc ở phía đối diện. Sáng nay người ta đã phải bẩy bung cái móc ấy mới vào được. Vậy là khi cửa bị phá, then đúng là đang cài.

Nhưng ngay dưới chốt then, sát chân tường, có một vũng băng mỏng bằng đồng xu, to bằng cái đĩa. Tôi cạo thử. Trong băng lẫn những vụn mạt cưa gỗ thông li ti. Tôi nhìn quanh: ông Veltz làm việc với đồng và thép. Cả xưởng không có lấy một chiếc cưa gỗ.` },
    { id: "cua-sau", role: "D", at: "xuong", ask: "Cửa sau trông ra hồ", name: "Cửa sau dán kín từ đầu đông",
      text: `Hàng dấu chân bắt đầu từ bậc cửa này, nên ai cũng cho rằng ông Veltz đã đi ra từ đây. Tôi soi đèn dọc theo khe cửa. Khe được nhét nỉ và dán giấy kín cả bốn cạnh để chắn gió, đúng như mọi cửa quay ra hồ trong làng khi vào đông. Giấy đã ngả vàng vì khói lò. Không có một vết rách nào.

Cánh cửa này đã không được mở ra ít nhất một tháng nay. Bên ngoài, cạnh bậc cửa, có một lối đi men theo tường, qua đống củi, vòng ra đường làng. Sáng nay cả làng đã kéo tới đây xem dấu chân, nên lối ấy bị giẫm nát, chẳng còn đọc được gì.` },
    { id: "lo-su", role: "D", at: "xuong", ask: "Lò sứ và giỏ củi", name: "Mẻ củi khác thường trong lò",
      text: `Đó là loại lò sứ lớn xây liền tường, đốt một mẻ thật đầy thì có thể âm ấm tới gần trọn ngày hôm sau. Bây giờ là chiều tối, và mặt gạch vẫn còn ấm trong lòng bàn tay tôi.

Trên tường, ông Veltz ghi số củi đã đốt bằng những vạch phấn: mỗi tối ba thanh, không tối nào hơn, suốt từ tháng Mười. Vậy mà lòng lò đầy tro tới tận cửa, còn giỏ củi thì rỗng không. Đêm qua có người đã đốt cả giỏ. Vạch phấn của đêm qua vẫn là ba.

Đôi ủng của ông Veltz đặt ngay ngắn bên cạnh lò.` },
    { id: "tach-tra", role: "D", at: "xuong", ask: "Bàn trà bên cửa sổ", name: "Hai tách trà, một mùi lạ",
      text: `Một tách trà uống dở trên bậu cửa sổ, đã đông thành đá. Không có gì huyền bí: cửa trước mở toang từ sáng, và ngoài trời là âm mười tám độ. Tôi hơ cục đá trên ngọn đèn. Trong hơi nước bốc lên có mùi hăng hăng, gần giống mùi dưa chín nẫu. Tôi đã gặp mùi ấy ở những căn phòng bệnh. Đó là chloral, một thứ thuốc ngủ.

Trên giá treo sáu tách khác, năm chiếc phủ bụi. Chiếc thứ sáu sạch bóng, và ở vành còn đọng một giọt nước đã đóng băng. Đêm qua ông Veltz có khách, và người khách đã rửa tách của mình rất cẩn thận.` },
    { id: "hinh-nom", role: "D", at: "xuong", ask: "Vật cao phủ vải trắng", name: "Hình nộm không có bàn chân",
      text: `Tôi kéo tấm vải xuống và phải lùi lại một bước. Trước mặt tôi là một người đàn bà áo trắng, cao hơn tôi nửa cái đầu, mặt gỗ sơn nhợt, đôi mắt thủy tinh nhìn qua vai tôi. Đó là một hình nộm chạy bằng máy đồng hồ, gần như đã hoàn thành. Trước ngực có một cánh cửa nhỏ khóa kín.

Tà áo dài chấm sàn. Tôi vén gấu áo lên. Hai cổ chân kết thúc bằng hai chiếc chốt thép trần trụi. Bà Chúa Tuyết của ông Veltz không có bàn chân.` },
    { id: "so-sua", role: "D", at: "xuong", ask: "Quyển sổ sửa đồng hồ", name: "Trang sổ viết ngược",
      text: `Sổ của ông Veltz thoạt nhìn như viết bằng thứ tiếng không ai biết. Tôi đưa nó ra trước tấm gương treo cạnh bàn. Ông viết ngược toàn bộ, thói quen của một người thợ không muốn ai dòm ngó công việc của mình. Người lật vội sẽ không hiểu mình vừa cầm cái gì.

Trong gương, dòng ngày mùng ba tháng Mười Hai hiện ra: “Đồng hồ nữ vỏ bạc, số 79-4. Gãy trục cân bằng. Người gửi: bà M. Holm, nói là nhặt được. Nắp trong khắc: Gửi I., để em luôn về kịp. A.” Bên dưới là một dòng ấn mạnh tới rách giấy: “Do tay tôi làm. KHÔNG TRẢ LẠI. Cất vào nơi chỉ bà ấy giữ.”` },
    // ---------- XƯỞNG: lời khai của Weiss ----------
    { id: "w-dem-qua", role: "L", at: "xuong", ask: "Đêm qua ông ở đâu?", name: "Weiss đi thăm bà cụ Agna",
      text: `“Tôi rời quán trọ lúc chín giờ rưỡi,” ông đáp ngay, như người đã quen trình bày bệnh án. “Bà cụ Agna Lindqvist lên cơn sốt. Tám mươi tư tuổi thì không thể coi thường. Tôi ngồi bên giường bà cụ cho tới khi hạ sốt, hơn mười một giờ mới ra về. Sau đó tôi chơi bài ở quán tới một giờ sáng. Có cả tá người làm chứng.”

“Ông rất chính xác.”

“Trong nghề của tôi, sai một chút là chết người.”` },
    { id: "w-gia-thuyet", role: "L", at: "xuong", ask: "Theo ông, chuyện gì đã xảy ra?", name: "Weiss: Veltz mê sảng vì lạnh",
      text: `“Không có Bà Chúa Tuyết nào cả,” ông mỉm cười. “Người sắp chết cóng thường có một cơn nóng giả. Họ cởi giày, cởi áo, rồi đi. Y văn đã ghi lại nhiều ca như thế. Ông Veltz sống một mình, u uất nhiều năm. Ông ấy tháo ủng, mở cửa sau, bước ra hồ. Tôi rất tiếc.”

Đó là một lời giải thích hay. Tôi nhận thấy nó hay tới mức ông không hỏi lại tôi nghĩ gì.` },
    { id: "w-nha-thuyen", role: "L", at: "xuong", ask: "Ông có biết cô Ilse Lindahl không?", name: "Weiss chưa từng vào Nhà Thuyền",
      text: `“Cô gái năm 1879? Tôi chỉ nghe kể lại.” Ông chỉnh ngọn đèn cho bớt khói. “Khi ấy tôi về làng mới được một năm. Gia đình Lindahl sống bên kia hồ, ở Nhà Thuyền, và họ không mời thầy thuốc. Họ tin vào lá cây và lời cầu nguyện. Tôi chưa từng đặt chân vào ngôi nhà đó.”

“Chưa một lần nào?”

“Chưa một lần nào.”` },
    { id: "w-pha-cua", role: "L", at: "xuong", ask: "Sáng nay ai phá cửa?", name: "Lúc phá cửa, phòng nóng hầm hập",
      text: `“Eisner dùng đòn bẩy, tôi và mục sư đẩy. Khoảng tám giờ. Tôi vào trước, phòng khi có người cần cứu. Trong phòng nóng hầm hập, sàn chỗ cửa thì ướt, chắc là tuyết từ ủng của chúng tôi.” Ông ngừng một nhịp. “Then đã cài từ bên trong, cả ba chúng tôi đều thấy. Không ai có thể ra khỏi phòng rồi cài then lại sau lưng mình được.”` },

    // ---------- HỒ: dấu vết ----------
    { id: "dau-chan", role: "D", at: "ho", ask: "Hàng dấu chân trần", name: "Dấu chân nông, gót có nốt tròn",
      text: `Tám mươi bảy dấu. Khoảng cách giữa hai dấu luôn là sáu mươi hai phân, không hơn không kém. Người đi trên tuyết trong đêm không bước đều như vậy, người mê sảng lại càng không.

Đêm qua tuyết mới dày tám phân, phủ trên lớp vỏ băng cũ. Tôi đặt chân mình xuống bên cạnh: lún tới tận lớp vỏ. Dấu chân trần chỉ sâu bằng nửa đốt ngón tay, gót và mũi nông như nhau. Không ai đã dồn sức nặng của mình lên chúng.

Và ở giữa mỗi gót chân, dấu nào cũng vậy, tuyết nhô lên thành một nốt tròn bằng đầu ngón tay cái. Như thể gót chân ấy có một cái lỗ.` },
    { id: "dai-phang", role: "D", at: "ho", ask: "Mặt tuyết hai bên dấu chân", name: "Dải tuyết bị quét phẳng",
      text: `Tôi hạ đèn sát mặt tuyết. Khắp hồ, tuyết mới tơi xốp, lấp lánh từng cánh hoa. Riêng dọc theo hàng dấu chân là một dải rộng chừng một sải tay, phẳng lì và câm lặng, không một ánh lấp lánh nào. Nó chạy từ bậc cửa, vượt quá cả dấu chân cuối cùng, tới tận mép đường băng. Có người đã dùng chổi vuốt qua.

Tôi thọc gậy xuống dải tuyết ấy. Cứ cách một quãng, đầu gậy lại hụt vào một chỗ mềm, sâu tới lớp vỏ băng. Dưới lớp tuyết được vuốt phẳng là những dấu ủng đã bị lấp.` },
    { id: "duong-bang", role: "D", at: "ho", ask: "Con đường chạy dọc giữa hồ", name: "Đường băng vừa được quét",
      text: `Dấu chân cuối cùng dừng lại giữa mặt tuyết. Hai mét phía trước là mép đường băng, con đường mà người của ông Eisner dùng để kéo băng, chạy từ bến ở đầu làng dọc theo giữa hồ. Hai mét, tức là vừa đúng tầm với của một cánh tay nối với một cán chổi.

Đêm qua tuyết phủ kín cả làng, vậy mà mặt đường băng trơ ra, nhẵn bóng. Dọc hai bên, tuyết bị gạt thành hai gờ nằm đè lên trên lớp tuyết mới. Vậy là đường được quét sau khi tuyết đã ngừng, nghĩa là trong đêm hoặc sáng nay.` },
    // ---------- HỒ: lời khai của Eisner ----------
    { id: "e-sang-nay", role: "L", at: "ho", ask: "Sáng nay ông có xuống hồ không?", name: "Eisner: sáng nay không ai xuống hồ",
      text: `“Không.” Ông đáp trước khi tôi nói hết câu. “Sáng sau Đêm Dài, không ai được cầm chổi xuống hồ. Quét là xóa mất lối về của Bà Chúa. Đường băng cứ để nguyên từ chiều qua, chưa ai đụng tới. Tôi ở nhà cho tới khi mục sư sang gọi phá cửa.”

Ông siết lại sợi dây vốn đã rất chặt.` },
    { id: "e-giao-bang", role: "L", at: "ho", ask: "Hôm qua ông bán băng cho ai?", name: "Hai khối băng ủ mạt cưa",
      text: `Câu này làm ông nhẹ nhõm hẳn. Ông rút quyển sổ trong ngực áo. “Ngày hai mốt chỉ giao trong làng hai khối. Một cho bếp nhà bà Marta, để ướp cá. Một cho bác sĩ, ông ấy bảo để chườm cho người sốt. Băng của tôi ủ mạt cưa thông, để tới tháng Sáu cũng chưa tan. Nhà ai mua về cũng phải kêu ca vì mạt cưa dính đầy sàn.”` },
    { id: "e-lanh", role: "L", at: "ho", ask: "Đêm qua lạnh tới mức nào?", name: "Bốn giờ là chết cóng",
      text: `“Âm mười tám độ, từ lúc trời quang tới giờ chưa lên được độ nào. Tuyết ngừng khoảng mười một rưỡi, rồi có trăng. Người khỏe mạnh mà ngồi yên không lửa trong cái lạnh ấy thì được bốn giờ. Năm giờ là phép lạ.” Ông nhìn ra bóng tối trên mặt hồ. “Tôi vớt người từ hồ này ba lần rồi. Tôi biết mình nói gì.”` },
    { id: "e-nha-thuyen", role: "L", at: "ho", ask: "Bên kia hồ có gì?", name: "Nhà Thuyền không ai dám tới",
      text: `Phải một lúc lâu ông mới trả lời. “Bãi cắt băng của tôi. Rồi cách đó chừng trăm bước là Nhà Thuyền, nhà của Lindahl, cha cô Ilse. Đêm Dài năm 1879, ông ấy chở băng xuống tỉnh cho cha tôi. Khi về thì nhà không còn ai. Ông ấy bỏ làng đi, chết ở đâu đó. Từ bấy tới nay không ai bén mảng tới. Người của tôi cắt băng ngay gần đấy mà cũng quay lưng lại.”` },

    // ---------- NHÀ NGUYỆN: dấu vết ----------
    { id: "nhat-ky", role: "D", at: "nha-nguyen", ask: "Nhật ký mục vụ năm 1879", name: "Mục sư vắng mặt Đêm Dài 1879",
      text: `Mục sư ghi chép đều đặn suốt hai mươi năm. Tôi tìm tới tháng Mười Hai năm 1879. “Thứ Bảy, ngày 20. Lên đường sang Hạ Lâm làm lễ Chúa nhật thay cho cha xứ ốm.” Rồi: “Thứ Hai, ngày 22. Đèo tắc tuyết, còn phải ở lại Hạ Lâm.” Rồi: “Thứ Ba, ngày 23. Về tới nhà. Được tin về Ilse. Lạy Chúa, con đã không có mặt.”

Đêm Dài năm ấy là đêm hai mươi mốt.` },
    { id: "canh-thuc", role: "D", at: "nha-nguyen", ask: "Sổ lễ canh thức đêm qua", name: "Chữ ký trong sổ canh thức",
      text: `Mỗi Đêm Dài, làng thức cùng nhau trong nhà nguyện từ chín giờ tối tới nửa đêm. Ai tới thì ký tên, ghi giờ đến và giờ về, một tập tục từ thời người ta còn phải đếm xem có ai lạc trong bão tuyết.

Đêm qua có mười chín người. Mục sư có mặt từ đầu tới cuối. Ở dòng thứ hai là một nét chữ run nhưng rất rõ: “Agna Lindqvist. Đến chín giờ. Về mười hai giờ.” Cạnh tên bà, người giữ sổ ghi thêm: “Hát bè chính.”` },
    { id: "dong-ho-thap", role: "D", at: "nha-nguyen", ask: "Đồng hồ tháp", name: "Đồng hồ tháp chết lúc 9 giờ 10",
      text: `Kim đồng hồ tháp đứng ở chín giờ mười. Tấm thẻ treo cạnh máy ghi: “Lên dây mỗi sáng bảy giờ. Đủ chạy hai mươi sáu tiếng.” Bên dưới là chữ ký tắt của ông Veltz cho từng ngày. Chữ ký cuối cùng là sáng hôm qua, ngày hai mươi mốt.

Cái tháp đã thực hiện đúng lời hứa của nó: đợi người thợ thêm hai tiếng rồi mới chịu dừng.` },
    // ---------- NHÀ NGUYỆN: lời khai của Brandt ----------
    { id: "b-tieng-then", role: "L", at: "nha-nguyen", ask: "Đêm qua ông có thấy gì lạ?", name: "Tiếng then sập lúc 12 giờ 15",
      text: `“Lễ canh thức xong lúc nửa đêm. Tôi tắt nến, khóa cửa rồi đi về, ngang qua xưởng của ông Veltz. Chuông tháp vừa điểm một khắc, tức là mười hai giờ mười lăm. Đúng lúc ấy tôi nghe trong xưởng có tiếng gỗ nện, khô và nặng. Tiếng then cài cửa, ở làng này ai cũng nhận ra.”

Ông nhắm mắt lại. “Tôi đã mừng. Tôi nghĩ: ông ấy vẫn còn thức, và ông ấy cẩn thận cài cửa. Giá mà tôi gõ cửa.”` },
    { id: "b-hinh-nom", role: "L", at: "nha-nguyen", ask: "Hốc tường kia để làm gì?", name: "Hình nộm có đôi chân gỗ rời",
      text: `“Cho Bà Chúa Tuyết.” Ông thở dài. “Dân làng sợ bà, nên tôi nghĩ nếu bà ra chào mỗi khi đồng hồ điểm giờ thì lũ trẻ sẽ hết sợ. Ông Veltz làm hình nộm ấy suốt mùa thu. Đôi bàn chân ông tạc riêng, bằng gỗ bồ đề, chân trần, đẹp tới từng ngón. Gót mỗi bàn có khoan một lỗ vừa đầu ngón tay cái, để lắp vào chốt ở cổ chân. Ông ấy cho tôi cầm thử, nhẹ như hai con chim.”` },
    { id: "b-ilse", role: "L", at: "nha-nguyen", ask: "Chuyện cô Ilse năm 1879?", name: "Brandt nhìn thấy Ilse trên hồ",
      text: `“Ilse Lindahl hai mươi hai tuổi, đã đính hôn với Anton Veltz. Đêm Dài năm ấy cô ấy ra đi.” Giọng ông trở nên đều đều như đọc kinh. “Chính mắt tôi trông thấy. Từ bậc nhà nguyện này. Cô ấy đi trên hồ một mình, áo trắng, chân trần, bình thản như người đi về nhà. Rồi tuyết xóa cô ấy đi. Tôi đã kể với cha cô ấy và với Anton như thế, và họ được an ủi đôi chút.”` },
    { id: "b-loi-veltz", role: "L", at: "nha-nguyen", ask: "Lần cuối ông nói chuyện với ông Veltz?", name: "Veltz hỏi bác sĩ về chiếc đồng hồ",
      text: `“Hôm kia, Chúa nhật, sau lễ. Ông ấy bảo tôi: ‘Thưa mục sư, người chết vừa gửi cho tôi một món để sửa.’ Ông ấy nói đã viết thư mời hai vị, và hai vị sẽ tới trước Đêm Dài. Tôi khuyên ông ấy nên hỏi xem món đồ ấy từ đâu ra. Ông ấy đáp: ‘Bà Marta cứ một mực là nhặt ngoài đường, mà tôi không tin. Trưa nay tôi sẽ hỏi bác sĩ, ông ấy trọ ở quán đã lâu, biết đâu từng thấy nó.’”` },

    // ---------- QUÁN TRỌ: dấu vết ----------
    { id: "xo-tro", role: "D", at: "quan-tro", ask: "Xô tro cạnh cầu thang gác", name: "Hai vòng thép trong xô tro",
      text: `Ở xứ này, tro lò được giữ lại để rắc lên bậc thềm cho khỏi trượt. Xô tro dưới bếp to như cái thùng. Còn chiếc xô nhỏ này đặt ngay đầu cầu thang, đựng tro lò của các phòng trên gác. Tro trong xô vẫn còn mới.

Tôi rây tro qua kẽ tay và chạm phải hai vật cứng: hai chiếc vòng thép nhỏ, vừa lọt đầu ngón tay cái, khắc chữ V cùng số 1 và số 2. Đó là loại vòng lót mà người thợ đồng hồ đóng vào lỗ khoan trên gỗ để chốt không làm gỗ bị toét. Gỗ đã cháy hết. Thép thì ở lại.` },
    { id: "so-tro", role: "D", at: "quan-tro", ask: "Sổ khách trọ", name: "Một người khách ở mười ba năm",
      text: `Quán có ba phòng. Theo sổ, phòng một và phòng ba bỏ trống suốt từ tháng Mười Một, tối nay mới dọn cho chúng tôi. Phòng hai chỉ có một dòng, viết từ tháng Mười năm 1878 và chưa bao giờ gạch đi: “Bác sĩ K. Weiss, thuê dài hạn.”

Mười ba năm, một người khách. Cạnh quyển sổ còn ghim một đơn thuốc cảm bà chủ quán giữ lại cho khách dùng, nét chữ nghiêng, dứt khoát, ký K. W.` },
    { id: "xe-truot", role: "D", at: "quan-tro", ask: "Nhà xe sau quán", name: "Xe trượt mắc sợi len xám",
      text: `Chiếc xe trượt chở hành lý của quán dựng ngược vào tường. Nó hẹp, hai đòn trượt cách nhau chừng ba gang tay, và nhẹ, một người kéo được trên băng. Dây kéo còn cứng vì ướt rồi đông lại. Có người vừa dùng nó, mà đêm qua quán không có khách nào mang hành lý tới.

Giữa hai thanh gỗ mặt xe vướng một nhúm len xám, loại len đan tất.` },
    // ---------- QUÁN TRỌ: lời khai của Marta ----------
    { id: "m-dem-qua", role: "L", at: "quan-tro", ask: "Đêm qua ở quán có những ai?", name: "Ai ở quán, ai ra ngoài",
      text: `“Ba chục người, tôi đứng quầy từ bảy giờ tối tới một giờ sáng, không ngồi xuống được lấy một lần, cả quán làm chứng cho tôi! Ông Eisner ngồi ngay cạnh lò từ tám giờ, thua bài không rời được ghế. Bác sĩ thì ra ngoài lúc chín rưỡi đi thăm bệnh, mười một giờ hai mươi mới về, vai áo trắng xóa. Rồi ông ấy cầm bài với ông Eisner tới lúc đóng quán. Tôi nhớ giờ vì cứ một khắc tháp lại điểm chuông.”

“Còn sau một giờ?”

“Sau một giờ thì ai chẳng ngủ.”` },
    { id: "m-tuyet", role: "L", at: "quan-tro", ask: "Tuyết ngừng rơi lúc nào?", name: "Tuyết ngừng lúc 11 giờ rưỡi",
      text: `“Mười một rưỡi, vừa vặn. Tôi ra treo lại cái đèn trước cửa thì hết tuyết, trời quang ra, trăng khuyết treo ngay trên hồ. Lúc ấy bác sĩ mới về được mười phút. Từ đó tới sáng không rơi thêm bông nào, gió cũng không. Lặng như thể cả thế gian nín thở.” Bà lại đưa tay lên trán. “Tôi đã biết là bà ấy sắp tới.”` },
    { id: "m-tro", role: "L", at: "quan-tro", ask: "Sáng nay bà làm những việc gì?", name: "Chỉ hốt tro một lò trên gác",
      text: `“Thì việc sáng nào chẳng thế. Nhóm bếp, quét gian chung, lên gác hốt tro. Được cái chỉ phải hốt một lò, hai lò kia lạnh ngắt từ tháng Mười Một, tới chiều nay tôi mới nhóm cho hai vị. Cái xô ở đầu cầu thang ấy, tôi còn chưa kịp đem rắc thềm.” Bà nhăn mũi. “Mà lò gì cháy tới sáng vẫn còn than hồng.”` },
    { id: "m-van-san", role: "L", at: "quan-tro", ask: "Dạo này quán có sửa sang gì không?", name: "Thay ván sàn phòng số hai",
      text: `“Cuối tháng Mười Một có thay mấy tấm ván sàn ở phòng số hai, bước lên cứ kêu cót két. Tôi cho làm vào hôm khách trọ xuống tỉnh, khỏi phiền ông ấy.”

“Dưới sàn có gì không?”

“Bụi,” bà nói. “Bụi với một cái đinh cong.” Nhưng bà nói câu ấy với cái cốc trong tay chứ không phải với tôi, và cái cốc đã được lau khô từ lâu.` },

    // ---------- NHÀ THUYỀN ----------
    { id: "lo-thuoc", role: "D", at: "nha-thuyen", ask: "Chiếc giường cũ trong góc", name: "Lọ thuốc năm 1879",
      text: `Chăn đệm trên giường đã mục, nhưng nếp trũng ở giữa vẫn còn. Có người từng nằm bệnh ở đây. Tôi kéo giường ra. Trong khe giữa đầu giường và vách, nơi không ai nhìn tới suốt mười hai năm, là một lọ thủy tinh rỗng.

Nhãn viết tay, nét chữ nghiêng, dứt khoát, đúng nét chữ trên đơn thuốc treo ở quầy quán trọ: “I. Lindahl. Chloral. Hai thìa canh, uống một lần trước khi ngủ. K. W., 21.12.79.”

Tôi đọc lại lần nữa. Hai thìa cà phê thì một người lớn ngủ say. Hai thìa canh là gấp ba chừng ấy, và một cô gái đang ốm kiệt sức thì sẽ không thức dậy.` },
    { id: "can-phong", role: "D", at: "nha-thuyen", ask: "Lò sưởi và sàn nhà", name: "Không lửa, không ủng, có tất len",
      text: `Lò sưởi không có tro mới, thậm chí không có củi. Nước trong chiếc ấm quên trên bếp đã nứt toác vì đông. Trong nhà cũng lạnh như ngoài trời.

Ông Veltz mặc áo gi lê và sơ mi, không áo khoác, không ủng. Nhưng ông không đi chân trần. Trên chân ông là đôi tất len xám, gót bên trái bị xước mất một nhúm. Hàng dấu chân trên hồ có đủ mười ngón.` },
    { id: "v-trai-tim", role: "L", at: "nha-thuyen", ask: "“Chiếc đồng hồ ở đâu, ông Veltz?”", name: "“Trong tim bà ấy”",
      text: `Mí mắt ông run lên. “Hắn không tìm thấy,” ông thều thào, và tôi thề rằng ông mỉm cười. “Hắn hỏi tôi, rồi hắn lục túi tôi. Tôi cất nó… trong tim bà ấy.”

Rồi ông lại chìm xuống, và tôi không moi thêm được một cái tên nào.` },
    { id: "v-loi-noi", role: "L", at: "nha-thuyen", ask: "Ông ấy còn nói gì nữa?", name: "“Cô ấy bảo tôi đừng ngủ”",
      text: `“Cô ấy ngồi với tôi,” ông nói, rất khẽ. “Suốt đêm. Cô ấy bảo tôi đừng ngủ. Cô ấy bảo hai người đang tới, đi bằng lối hồ.”

Tôi nhìn sang chiếc ghế đối diện. Nó trống không. Người bị thuốc ngủ và cái lạnh giày vò có thể thấy nhiều thứ, và tôi đã ghi điều đó vào sổ, bằng nét chữ không được vững lắm.` },
  ],

  questions: [
    { id: "then-cua", ask: "Nếu trong phòng không còn ai, thì cái gì đã cài then cửa trước?", D: ["vung-bang"], L: ["b-tieng-then"],
      hint: "Một thứ còn nằm trên sàn, và một âm thanh có giờ giấc rõ ràng.",
      title: "Chiếc then tự sập",
      text: `“Không ai cài then cả,” {D} nói. “Nó tự rơi.”

Người ấy dựng thanh then lên, rồi chèn một mẩu gỗ vào khe giữa then và tường để giữ nó đứng yên. “Bây giờ hãy hình dung mẩu gỗ này là một cục băng, băng của ông Eisner, còn dính mạt cưa. Đốt lò thật nóng, bước ra ngoài, khép cửa lại. Băng tan dần. Khi nó không đỡ nổi nữa…” Mẩu gỗ được rút ra. Then sập xuống, khô và nặng.

{L!} giật mình. Đó chính là âm thanh mà mục sư đã tả.

“Lúc mười hai giờ mười lăm, mục sư nghe thấy một cục băng tan hết, chứ không phải ông Veltz cài cửa. Nước còn lại trên sàn thì đông cứng khi cửa bị phá và bỏ ngỏ. Kẻ kia tính rằng nước sẽ khô. Hắn quên tính tới mùa đông.”

Điều đó làm đảo lộn mọi thứ. Cả làng tin rằng ông Veltz còn ở trong phòng lúc quá nửa đêm. Thật ra ông có thể đã bị đưa đi từ trước đó rất lâu.` },
    { id: "dau-chan-ai", ask: "Bàn chân nào để lại dấu trên hồ mà không mang theo sức nặng?", D: ["dau-chan", "hinh-nom"], L: ["b-hinh-nom"],
      hint: "Hãy hỏi nhau về gót chân.",
      title: "Người đi giật lùi",
      text: `“Gỗ bồ đề,” {L} nói. “Mỗi gót có một cái lỗ.”

“Và mỗi dấu gót trên hồ có một nốt tuyết nhô lên đúng chỗ ấy,” {D} tiếp lời.

Không có Bà Chúa Tuyết nào bước ra hồ. Chỉ có đôi chân của bà, tháo ra khỏi hình nộm và cầm trong tay một người. Kẻ đó đi theo đường băng ra giữa hồ, dừng ở chỗ ngang với xưởng, rồi quay lưng về phía bờ mà đi giật lùi. Mỗi bước, hắn quét phẳng dấu ủng của mình ở phía trước rồi ấn đôi chân gỗ xuống, mũi hướng ra hồ. Tám mươi bảy lần. Tới bậc cửa sau thì hắn theo lối đi bên đống củi mà ra đường làng, và sáng ra chính những người tới xem sẽ giẫm nát dấu ủng của hắn.

Người nhìn thấy sẽ đọc câu chuyện theo chiều ngược lại, như người ta đọc chữ của ông Veltz mà không có gương.

Tuyết ngừng lúc mười một rưỡi và không phủ lên những dấu chân ấy. Vậy chúng được làm sau đó, trong những giờ cả làng đã ngủ.` },
    { id: "loi-di", after: ["then-cua"], ask: "Người ta đã đưa ông Veltz đi đâu, bằng lối nào?", D: ["duong-bang"], L: ["e-sang-nay"],
      hint: "Có một người nói mặt hồ còn nguyên. Mặt hồ thì nói khác.",
      title: "Lời thú nhận trên bến",
      text: `Chúng tôi quay lại bến. “Ông Eisner,” {L} nói, “ông bảo sáng nay không ai quét đường băng.”

“Phải.”

“Vậy ai đã gạt tuyết mới sang hai bên?” {D} hỏi.

Người đàn ông to lớn ấy ngồi phịch xuống một khối băng. “Năm giờ sáng,” ông nói. “Có chuyến hàng phải giao trước lễ. Tôi cầm đèn ra quét như mọi hôm, biết là phạm điều kiêng. Trên đường băng có vết xe trượt, vết hẹp, một đi một về, tuyết đã lấp gần hết. Lại có dấu ủng một người còn mới nguyên, từ bến ra tới ngang xưởng thì thôi. Rồi tôi giơ đèn lên và thấy những bàn chân trần kia.” Ông ôm lấy đầu. “Tôi quét hết. Ai mà tin đó không phải ủng của tôi?”

“Vết xe trượt đi về hướng nào?”

“Đi hết đường băng. Sang bên kia hồ.”

Bên kia hồ chỉ có một mái nhà. Chúng tôi đã chạy trước khi ông nói dứt lời.

Lúc ấy là bảy giờ rưỡi tối. Nếu ông Veltz bị bỏ lại đó từ đêm qua thì ông đã ngồi trong cái lạnh ấy hơn hai mươi giờ.` },
    { id: "nam-1879", after: ["then-cua"], ask: "Ai đã nói dối về Đêm Dài năm 1879?", D: ["nhat-ky"], L: ["b-ilse"],
      hint: "Không ai có thể ở hai nơi trong cùng một đêm.",
      title: "Lời an ủi",
      text: `{D!} đặt quyển nhật ký mở sẵn lên băng ghế. Mục sư nhìn nét chữ của chính mình rất lâu.

“Đêm hai mươi mốt tháng Mười Hai năm ấy ông ở Hạ Lâm,” {L} nói. “Ông không thể thấy cô Ilse trên hồ.”

“Không,” ông nói. “Tôi không thấy gì cả. Tôi về tới nơi thì mọi sự đã xong. Có người bảo tôi rằng anh ta đã trông thấy, rằng cô ấy đi thanh thản lắm. Anh ta nói mình là người mới đến, dân làng sẽ không tin, còn lời của mục sư thì họ tin. Tôi nghĩ… cha cô ấy cần một điều gì đó để bấu víu.”

“Ai đã bảo ông?”

“Anh ta về làng được một năm. Một người có học, đáng kính.” Ông ngẩng lên, và tôi thấy ông vừa hiểu ra điều mà mười hai năm qua ông không cho phép mình hiểu. “Bác sĩ Weiss.”` },
    { id: "dong-ho-ilse", after: ["then-cua"], ask: "Chiếc đồng hồ của cô Ilse đã nằm ở đâu suốt mười hai năm?", D: ["so-sua", "so-tro"], L: ["m-van-san"],
      hint: "Một món đồ “nhặt được”, và một chỗ vừa bị cạy lên.",
      title: "Dưới sàn phòng số hai",
      text: `Bà Marta khóc trước cả khi chúng tôi hỏi xong.

“Tôi không ăn cắp! Người thợ cạy ván lên, nó nằm ở dưới, bọc trong khăn tay. Tôi tưởng của khách trọ đời nào bỏ quên. Vỏ bạc, chỉ hỏng thôi. Tôi định sửa rồi bán lấy tiền mua than.” Bà quệt nước mắt. “Ông Veltz mở nắp ra xem, rồi mặt ông ấy trắng như tuyết. Ông ấy hỏi tôi lấy ở đâu. Tôi sợ, tôi bảo nhặt ngoài đường. Ông ấy không trả lại, tôi cũng không dám đòi.”

“Phòng số hai,” {D} nói. “Bà nhớ xem, trước người khách bây giờ, ai đã ở phòng ấy?”

“Có ai đâu. Phòng ấy mới xây năm bảy tám. Từ đầu tới giờ chỉ có một mình ông ấy ở.”` },
    { id: "doi-chan-go", after: ["dau-chan-ai"], ask: "Đôi chân gỗ bây giờ ở đâu?", D: ["xo-tro"], L: ["m-tro"],
      hint: "Gỗ thì cháy. Còn thứ không cháy thì nằm lại.",
      title: "Lò sưởi cháy tới sáng",
      text: `{D!} đặt hai chiếc vòng thép lên mặt bàn, cạnh nhau, số một và số hai.

“Gỗ bồ đề cháy nhanh và sạch,” người ấy nói. “Kẻ kia đã về tới giường ấm, và hắn cần đôi chân ấy biến mất trước khi trời sáng. Hắn làm điều mà ai cũng sẽ làm: bỏ vào lò. Hắn không biết trong gót chân có vòng lót thép.”

“Trên gác có ba lò,” {L} nói. “Sáng nay bà Marta chỉ phải hốt tro một lò, vì hai phòng kia không có người ở.”

Không ai trong chúng tôi nói ra câu kế tiếp. Trên gác có tiếng bước chân đi ngang qua, rồi dừng lại.` },
    { id: "nguoi-benh", after: ["then-cua"], ask: "Trước nửa đêm, ai không ở nơi mà mình đã khai?", D: ["canh-thuc"], L: ["w-dem-qua"],
      hint: "Hãy đọc cho nhau nghe tên những người thức cùng nhau đêm qua.",
      title: "Người bệnh biết hát",
      text: `“Bà cụ Agna Lindqvist sốt cao,” {L} đọc lại trong sổ tay. “Ông ta ngồi bên giường bà cụ từ chín rưỡi tới hơn mười một giờ.”

{D!} bật cười, tiếng cười ngắn và không vui. “Vậy thì đó là một ca bệnh đáng ghi vào y văn. Từ chín giờ tới nửa đêm, bà cụ hát bè chính trong nhà nguyện, trước mặt mười tám người.”

Chúng tôi tới gõ cửa nhà bà cụ. Bà ra mở, tay cầm con dao gọt khoai, khỏe như một cây sồi. Không, bà không ốm. Không, từ mùa xuân tới giờ chưa có thầy thuốc nào bước qua ngưỡng cửa nhà bà.

Như vậy có một người đã rời quán lúc chín rưỡi, trở về lúc mười một giờ hai mươi, và gần hai giờ ở giữa thì ông ta không ở nơi mình nói. Đó cũng là khoảng thời gian duy nhất mà cả bà Marta, ông Eisner lẫn mục sư đều ở giữa đám đông.` },
    { id: "nguyen-do", after: ["loi-di"], ask: "Điều gì đã xảy ra với cô Ilse ở Nhà Thuyền?", D: ["lo-thuoc"], L: ["w-nha-thuyen"],
      hint: "Có người nói mình chưa từng bước vào căn nhà này. Nhưng chữ viết của người ấy thì đã ở đây.",
      title: "Hai thìa canh",
      text: `“Chưa một lần nào,” {L} nhắc lại. “Ông ta nói thế, hai lần.”

{D!} xoay chiếc lọ dưới ánh đèn cho dòng chữ hiện rõ: K. W., ngày hai mươi mốt tháng Mười Hai năm 1879. Đúng ngày có Đêm Dài.

Cô Ilse không tự mình đi ra hồ. Cô bị ốm, cha đi vắng, và người thầy thuốc trẻ đã viết “thìa canh” ở chỗ đáng lẽ phải là “thìa cà phê”. Tối hôm ấy cô uống đúng như lời dặn. Khi ông ta trở lại xem bệnh, cầm chiếc đồng hồ bên gối cô để đếm mạch, thì chẳng còn mạch nào để đếm nữa.

Một thầy thuốc mới về làng mà để chết người vì một chữ viết nhầm thì sẽ không ai gọi tới lần thứ hai. Nhưng hôm ấy là Đêm Dài, tuyết đang rơi, ngoài kia có bãi cắt băng để ngỏ mặt nước, và làng này có sẵn một truyền thuyết.

Chỉ tới khi về phòng, ông ta mới thấy chiếc đồng hồ còn nằm trong túi áo mình.` },
  ],

  verdict: {
    intro: `Tám câu hỏi đã có lời đáp. Chúng tôi mời tất cả xuống gian chung của quán Con Quạ Trắng. Trước khi mở cửa, chúng tôi đứng lại ngoài hành lang, vì có một nguyên tắc chưa từng phá: chỉ nói khi cả hai cùng đi tới một kết luận.`,
    asks: [
      { id: "ai", ask: "Ai đã đưa ông Veltz đi?", ok: 1, opts: ["Marta Holm, chủ quán trọ", "Bác sĩ Konrad Weiss", "Mục sư Elias Brandt", "Rolf Eisner, chủ hầm băng"] },
      { id: "cua", ask: "Vì sao cửa cài từ bên trong?", ok: 2, opts: ["Ông Veltz tự cài rồi ra bằng cửa sau", "Có người nấp trong phòng tới sáng", "Then được chống bằng một cục băng, băng tan thì then sập", "Then được kéo bằng sợi dây luồn qua khe cửa"] },
      { id: "dau", ask: "Hàng dấu chân trần từ đâu mà có?", ok: 0, opts: ["Đôi chân gỗ của hình nộm, do một người đi giật lùi ấn xuống", "Ông Veltz mê sảng, đi chân trần ra hồ", "Ông Eisner làm khi quét đường băng", "Hung thủ cởi ủng đi chân trần"] },
      { id: "vi-sao", ask: "Vì sao phải làm như vậy?", ok: 3, opts: ["Để cướp số bạc trong xưởng", "Để phá hình nộm báng bổ Bà Chúa Tuyết", "Để giữ mối bán băng", "Để che giấu cái chết của cô Ilse năm 1879"] },
    ],
    wrong: "Chúng tôi nói cho nhau nghe toàn bộ câu chuyện, từ đầu tới cuối, và ở một chỗ nào đó nó không đứng vững. Chúng tôi chưa mở cửa.",
    differ: "Hai chúng tôi nhìn nhau. Hai câu chuyện không giống nhau. Chừng nào còn khác thì cánh cửa kia còn đóng.",
  },

  ending: [
    { title: "Gian chung quán Con Quạ Trắng", text: `“Đêm hai mươi mốt,” {L} bắt đầu, “có một người khách tới uống trà với ông Veltz. Ông Veltz tin người ấy, vì chính ông đã tới hỏi ý kiến người ấy về một chiếc đồng hồ, và còn cho biết hai chúng tôi sắp tới.”

“Trà có thuốc ngủ,” {D} nói tiếp. “Đường làng vắng tanh, vì người thì ở nhà nguyện, người thì ở quán. Chiếc xe trượt chở hành lý đủ để kéo một người đàn ông gầy đi hết đường băng, tới Nhà Thuyền. Tuyết đang rơi sẽ lo phần dấu vết.”

“Sao không bỏ ông ấy xuống bãi băng cho xong?” ông Eisner hỏi, giọng khản đặc.

“Vì ngày nào ông cũng cắt băng ở đó. Còn như thế này, tới mùa xuân người ta sẽ tìm thấy ông Veltz trong ngôi nhà của người yêu cũ, chết cóng, không một vết thương. Ai cũng sẽ hiểu, và chẳng ai hỏi gì. Cái lạnh không để lại dấu tay.”

“Còn chiếc then và hàng dấu chân,” {L} nói, “là để cả làng nhìn ra hồ, đừng ai nhìn sang bên kia hồ. Và để ông Veltz vẫn còn ‘ở trong phòng’ khi vị khách của ông ngồi đánh bài giữa ba mươi nhân chứng.”

“Tất cả chỉ vì một chiếc đồng hồ thôi ư?” bà Marta thốt lên.

“Vì nó là của cô Ilse Lindahl,” {D} đáp, “và nó đã nằm mười hai năm dưới sàn phòng số hai.”

Không ai quay sang nhìn bác sĩ Weiss. Có lẽ vì vậy mà ông ta lên tiếng trước.` },
    { title: "Sai một chút là chết người", text: `“Một câu chuyện hay,” ông ta nói, vẫn cái giọng êm ấy. “Nhưng hai vị cần ông Veltz để kể nốt. Mà ông ấy thì, tôi e rằng…”

“Ông ấy đang ở nhà bà cụ Agna,” {L} đáp. “Bà cụ vốn không ốm, nên rảnh tay chăm người ốm. Ông Eisner đã giúp chúng tôi đưa ông ấy về, và rất biết giữ miệng. Ông ấy còn sống, thưa bác sĩ.”

Lần đầu tiên trong buổi tối, tôi thấy đôi tay trắng ấy không biết phải đặt vào đâu.

“Không thể được,” bác sĩ Weiss nói. “Âm mười tám độ. Không lửa, không áo khoác. Ngồi trong chiếc ghế bành ấy suốt một đêm thì không thể nào…”

Ông ta ngừng lại. Trong gian phòng im phăng phắc, chỉ có tiếng củi nổ.

“Chúng tôi chưa hề nói với ai về chiếc ghế bành,” {D} nói khẽ. “Và ông thì chưa từng đặt chân vào Nhà Thuyền. Chưa một lần nào.”

Khi người ta dẫn ông ta đi ngang qua, ông ta dừng trước mặt mục sư. “Khi ấy tôi hai mươi tám tuổi,” ông ta nói. “Tôi chỉ viết nhầm một chữ. Ông có biết suốt mười hai năm qua tôi đã chữa khỏi cho bao nhiêu người ở cái làng này không?”

“Có,” mục sư đáp. “Vì vậy mà tôi đã tin anh.”` },
    { title: "Trái tim của Bà Chúa Tuyết", text: `Trước nửa đêm, chúng tôi trở lại xưởng. {L!} nhắc lại lời ông Veltz: “Trong tim bà ấy.” Trong chùm chìa lên dây của ông, {D} tìm được chiếc vừa với cánh cửa nhỏ trên ngực hình nộm.

Ở đó, giữa những bánh răng, nơi đáng lẽ là một trái tim, có một chiếc đồng hồ nữ vỏ bạc.

Đêm Dài, bác sĩ Weiss đã quỳ ngay dưới chân hình nộm để tháo đôi bàn chân gỗ. Thứ mà ông ta tìm kiếm chỉ cách đầu ông ta một cánh tay. Có lẽ ông ta cũng đã lật quyển sổ ghi chỗ giấu, rồi bỏ xuống, vì không nghĩ tới việc đưa nó ra trước gương.

Đèo đã thông, và sáng hôm sau người của ông Eisner đón được thầy thuốc trên tỉnh về. Ông bảo rằng trường hợp của ông Veltz rất hiếm, nhưng không phải là chưa từng có: thuốc ngủ làm tim đập chậm lại, và cái lạnh đôi khi giữ được người mà nó định giết. Chúng tôi biết ơn lời giải thích ấy. Tôi chép nó vào sổ, ngay ngắn, bên dưới mọi lời giải thích khác.

Vụ án tới đây là kết thúc. Tôi có thể đặt bút xuống, nếu như sáng hôm đó chúng tôi không quay lại Nhà Thuyền để lấy chiếc lọ.` },
    { title: "Điều không giải thích được", text: `Trời quang và lặng gió. Tuyết quanh Nhà Thuyền vẫn y như khi nó ngừng rơi lúc mười một rưỡi Đêm Dài, trừ những chỗ chúng tôi và ông Eisner đã giẫm lên trong lúc vội vã. Vết xe trượt của bác sĩ Weiss chỉ còn là hai đường lõm mờ dưới lớp tuyết mới.

Nằm trên lớp tuyết ấy, rõ nét, không bị một bông tuyết nào phủ lên, là một hàng dấu chân nữa.

Đêm trước, trong ánh đèn chao đảo, chúng tôi đã trông thấy nó, và cả hai cùng nghĩ là của ông Veltz. Nhưng ông Veltz được đưa tới trên xe trượt, khi tuyết còn đang rơi, và ông đi tất len.

Đó là dấu chân trần. Nhỏ. Bước dài bước ngắn, như bước của người đi trong giá lạnh. Chúng tôi lần ngược theo nó, một trăm bước, tới tận bãi cắt băng. Nó bắt đầu ở đó, ngay mép hố, nơi lớp băng non vừa khép miệng, đen và nhẵn như gương, không một vết nứt.

Từ mép hố, nó đi thẳng lên thềm Nhà Thuyền và bước qua cửa. Không có dấu nào đi ra.

Chúng tôi đứng rất lâu, không ai nói gì. Rồi {D} cúi xuống, như đã cúi xuống bên bậc cửa xưởng chiều hôm trước, đặt một ngón tay vào dấu chân gần nhất, và rút tay lại.

“Có thấy điều kỳ lạ không?”

Cả hai chúng tôi đều thấy. Tôi vẫn còn thấy, mỗi khi tuyết rơi.

Lần này, chúng lún xuống tới tận lớp vỏ băng.` },
  ],
};
