// Cấu hình đề thi Lịch sử & Địa lí lớp 5 - Cuối HK1 (2026-2027)
const EXAM_CONFIG_LS_DL = {
    C1: 7,
    N: 3
};

var highlightAnswer = function(text) { return text; };

const questionBank_LS_DL = [
    // --- CÂU HỎI TRẮC NGHIỆM (C1) ---
    {
        id: 'lsdl26_01',
        type: 'C1',
        text: 'Lãnh thổ Việt Nam bao gồm những bộ phận nào?',
        options: [
            highlightAnswer('Vùng đất, vùng biển và vùng trời.'),
            'Chỉ có vùng đất và sông ngòi.',
            'Chỉ có các hải đảo.',
            'Chỉ có vùng đồng bằng.'
        ],
        correctAnswer: 'Vùng đất, vùng biển và vùng trời.'
    },
    {
        id: 'lsdl26_02',
        type: 'C1',
        text: 'Trên đất liền, nước ta giáp với những nước nào?',
        options: [
            highlightAnswer('Trung Quốc, Lào, Cam-pu-chia.'),
            'Trung Quốc, Thái Lan, Lào.',
            'Lào, Cam-pu-chia, Thái Lan.',
            'Trung Quốc, Mi-an-ma, Lào.'
        ],
        correctAnswer: 'Trung Quốc, Lào, Cam-pu-chia.'
    },
    {
        id: 'lsdl26_03',
        type: 'C1',
        text: 'Quốc kì của nước Cộng hòa xã hội chủ nghĩa Việt Nam có đặc điểm nào sau đây?',
        options: [
            highlightAnswer('Nền đỏ, ở giữa có ngôi sao vàng năm cánh.'),
            'Nền xanh, ở giữa có ngôi sao vàng năm cánh.',
            'Nền đỏ, ở giữa có bông lúa vàng.',
            'Nền vàng, ở giữa có ngôi sao đỏ.'
        ],
        correctAnswer: 'Nền đỏ, ở giữa có ngôi sao vàng năm cánh.'
    },
    {
        id: 'lsdl26_04',
        type: 'C1',
        text: 'Đơn vị hành chính cấp tỉnh của nước ta gồm những loại nào?',
        options: [
            highlightAnswer('Tỉnh và thành phố trực thuộc trung ương.'),
            'Xã và phường.',
            'Huyện và quận.',
            'Thôn và bản.'
        ],
        correctAnswer: 'Tỉnh và thành phố trực thuộc trung ương.'
    },
    {
        id: 'lsdl26_05',
        type: 'C1',
        text: 'Vị trí địa lí của Việt Nam nằm ở khu vực nào?',
        options: [
            'Tây Nam Á.',
            highlightAnswer('Đông Nam Á.'),
            'Trung Á.',
            'Nam Á.'
        ],
        correctAnswer: 'Đông Nam Á.'
    },
    {
        id: 'lsdl26_06',
        type: 'C1',
        text: 'Đặc điểm nổi bật của địa hình đồi núi nước ta là gì?',
        options: [
            highlightAnswer('Chiếm phần lớn diện tích, chủ yếu là đồi núi thấp.'),
            'Toàn bộ là núi cao băng tuyết quanh năm.',
            'Chỉ gồm các đồng bằng châu thổ rộng lớn.',
            'Không có thung lũng hay cao nguyên.'
        ],
        correctAnswer: 'Chiếm phần lớn diện tích, chủ yếu là đồi núi thấp.'
    },
    {
        id: 'lsdl26_07',
        type: 'C1',
        text: 'Vùng biển nước ta là một bộ phận của biển nào?',
        options: [
            highlightAnswer('Biển Đông.'),
            'Biển Đỏ.',
            'Biển Địa Trung Hải.',
            'Biển Đen.'
        ],
        correctAnswer: 'Biển Đông.'
    },
    {
        id: 'lsdl26_08',
        type: 'C1',
        text: 'Khí hậu phần lớn lãnh thổ nước ta mang tính chất gì?',
        options: [
            highlightAnswer('Nhiệt đới ẩm gió mùa.'),
            'Hàn đới khô hạn.',
            'Ôn đới hải dương.',
            'Hoang mạc nhiệt đới.'
        ],
        correctAnswer: 'Nhiệt đới ẩm gió mùa.'
    },
    {
        id: 'lsdl26_09',
        type: 'C1',
        text: 'Đất feralit ở nước ta thường phân bố chủ yếu ở đâu?',
        options: [
            highlightAnswer('Khu vực đồi núi.'),
            'Đồng bằng châu thổ ven biển.',
            'Đáy biển sâu.',
            'Vùng cực Bắc.'
        ],
        correctAnswer: 'Khu vực đồi núi.'
    },
    {
        id: 'lsdl26_10',
        type: 'C1',
        text: 'Đất phù sa ở nước ta thuận lợi nhất cho hoạt động nào?',
        options: [
            highlightAnswer('Trồng lúa nước và hoa màu.'),
            'Khai thác mỏ than.',
            'Đánh bắt cá xa bờ.',
            'Trồng rừng thông trên núi cao.'
        ],
        correctAnswer: 'Trồng lúa nước và hoa màu.'
    },
    {
        id: 'lsdl26_11',
        type: 'C1',
        text: 'Bông lúa vàng và bánh xe răng trên Quốc huy tượng trưng cho:',
        options: [
            'Nhân dân và quân đội.',
            'Thương nghiệp và du lịch.',
            highlightAnswer('Nông nghiệp và công nghiệp.'),
            'Cách mạng và hoà bình.'
        ],
        correctAnswer: 'Nông nghiệp và công nghiệp.'
    },
    {
        id: 'lsdl26_12',
        type: 'C1',
        text: 'Nhóm đất phù sa phân bố chủ yếu ở đâu, thích hợp trồng cây gì?',
        options: [
            'Đồi núi; cây công nghiệp.',
            highlightAnswer('Đồng bằng; lúa nước, rau đậu.'),
            'Đồi núi; trồng rừng.',
            'Ven biển; nuôi thuỷ sản.'
        ],
        correctAnswer: 'Đồng bằng; lúa nước, rau đậu.'
    },
    {
        id: 'lsdl26_17',
        type: 'C1',
        text: 'Dân số tăng nhanh ở các đô thị lớn dễ dẫn đến vấn đề nào?',
        options: [
            highlightAnswer('Thiếu đất ở, ùn tắc giao thông, ô nhiễm môi trường.'),
            'Dư thừa nhà ở và đường sá rộng thoáng.',
            'Không có nhu cầu đi học, khám bệnh.',
            'Giảm lượng nước sinh hoạt sử dụng.'
        ],
        correctAnswer: 'Thiếu đất ở, ùn tắc giao thông, ô nhiễm môi trường.'
    },
    {
        id: 'lsdl26_18',
        type: 'C1',
        text: 'Dân số đông và tăng nhanh gây ra khó khăn nào?',
        options: [
            'Thiếu lao động.',
            'Thị trường thu hẹp.',
            'Tài nguyên dư thừa.',
            highlightAnswer('Thiếu việc làm, nhà ở.')
        ],
        correctAnswer: 'Thiếu việc làm, nhà ở.'
    },
    {
        id: 'lsdl26_19',
        type: 'C1',
        text: 'Dân số tăng nhanh gây tác động nào đến môi trường và đời sống?',
        options: [
            'Giảm nhu cầu sử dụng nước sạch.',
            'Không ảnh hưởng đến rừng và đất đai.',
            highlightAnswer('Tăng áp lực lên nhà ở, trường học, bệnh viện và môi trường.'),
            'Làm giảm lượng rác thải sinh hoạt.'
        ],
        correctAnswer: 'Tăng áp lực lên nhà ở, trường học, bệnh viện và môi trường.'
    },
    {
        id: 'lsdl26_20a',
        type: 'C1',
        text: 'Nhà nước Âu Lạc đặt kinh đô ở đâu?',
        options: [
            'Phong Châu.',
            highlightAnswer('Cổ Loa.'),
            'Hoa Lư.',
            'Thăng Long.'
        ],
        correctAnswer: 'Cổ Loa.'
    },
    {
        id: 'lsdl26_20b',
        type: 'C1',
        text: 'Truyền thuyết nào gắn với sự ra đời của Vương quốc Phù Nam?',
        options: [
            'Con Rồng cháu Tiên.',
            'Sơn Tinh, Thuỷ Tinh.',
            highlightAnswer('Hỗn Điền – Liễu Diệp.'),
            'Thánh Gióng.'
        ],
        correctAnswer: 'Hỗn Điền – Liễu Diệp.'
    },
    {
        id: 'lsdl26_21',
        type: 'C1',
        text: 'Nhà nước Văn Lang ra đời gắn với truyền thuyết nào?',
        options: [
            highlightAnswer('Sơn Tinh, Thủy Tinh.'),
            'Sự tích Hồ Gươm.',
            'An Dương Vương xây thành.',
            'Sự tích Trầu cau.'
        ],
        correctAnswer: 'Sơn Tinh, Thủy Tinh.'
    },
    {
        id: 'lsdl26_22',
        type: 'C1',
        text: 'Vương quốc Phù Nam phát triển mạnh mẽ nhất về hoạt động kinh tế nào?',
        options: [
            'Khai thác vàng bạc ở vùng cực Bắc.',
            highlightAnswer('Buôn bán đường biển và thủ công nghiệp.'),
            'Chăn nuôi tuần lộc trên cao nguyên.',
            'Trồng lúa mì ôn đới.'
        ],
        correctAnswer: 'Buôn bán đường biển và thủ công nghiệp.'
    },
    {
        id: 'lsdl26_23',
        type: 'C1',
        text: 'Kinh đô của Nhà nước Âu Lạc là ở đâu?',
        options: [
            highlightAnswer('Cổ Loa.'),
            'Phong Châu.',
            'Thăng Long.',
            'Huế.'
        ],
        correctAnswer: 'Cổ Loa.'
    },
    {
        id: 'lsdl26_24',
        type: 'C1',
        text: 'Truyền thuyết nào gắn với sự ra đời của Vương quốc Phù Nam?',
        options: [
            highlightAnswer('Hỗn Điền – Liễu Diệp.'),
            'Bánh chưng, bánh giầy.',
            'Cây tre trăm đốt.',
            'Sơn Tinh, Thủy Tinh.'
        ],
        correctAnswer: 'Hỗn Điền – Liễu Diệp.'
    },
    {
        id: 'lsdl26_25',
        type: 'C1',
        text: 'Đền tháp Chăm nào nằm ở tỉnh Khánh Hòa?',
        options: [
            highlightAnswer('Tháp Chăm Po Nagar.'),
            'Khu đền tháp Mỹ Sơn.',
            'Tháp Dương Long.',
            'Tháp Bằng An'
        ],
        correctAnswer: 'Tháp Chăm Po Nagar.'
    },
    {
        id: 'lsdl26_26',
        type: 'C1',
        text: 'Cặp đền tháp Chăm và địa phương nào dưới đây là đúng?',
        options: [
            highlightAnswer('Tháp Bánh Ít – Gia Lai.'),
            'Mỹ Sơn – An Giang.',
            'Tháp Po Nagar – Đà Nẵng.',
            'Tháp Chăm – Hải Phòng.'
        ],
        correctAnswer: 'Tháp Bánh Ít – Gia Lai.'
    },
    {
        id: 'lsdl26_27',
        type: 'C1',
        text: 'Nhân vật lịch sử nào chỉ huy kháng chiến chống quân Tống (1075 – 1077)?',
        options: [
            highlightAnswer('Lý Thường Kiệt.'),
            'Ngô Quyền.',
            'Quang Trung.',
            'Trần Hưng Đạo.'
        ],
        correctAnswer: 'Lý Thường Kiệt.'
    },
    {
        id: 'lsdl26_29',
        type: 'C1',
        text: 'Ai chỉ huy kháng chiến chống quân Tống (1075 – 1077)?',
        options: [
            'Ngô Quyền.',
            'Trần Quốc Tuấn.',
            highlightAnswer('Lý Thường Kiệt.'),
            'Lê Lợi.'
        ],
        correctAnswer: 'Lý Thường Kiệt.'
    },
    {
        id: 'lsdl26_30',
        type: 'C1',
        text: 'Ai là người lãnh đạo cuộc khởi nghĩa Lam Sơn chống quân Minh?',
        options: [
            'Ngô Quyền.',
            highlightAnswer('Lê Lợi.'),
            'Lý Bí.',
            'Phùng Hưng.'
        ],
        correctAnswer: 'Lê Lợi.'
    },
    {
        id: 'lsdl26_32',
        type: 'C1',
        text: 'Dãy nào sắp xếp đúng theo thứ tự thời gian diễn ra các cuộc khởi nghĩa?',
        options: [
            highlightAnswer('Hai Bà Trưng → Lý Bí → Mai Thúc Loan → Ngô Quyền.'),
            'Ngô Quyền → Lý Bí → Hai Bà Trưng → Mai Thúc Loan.',
            'Mai Thúc Loan → Hai Bà Trưng → Lý Bí → Ngô Quyền.',
            'Lý Bí → Mai Thúc Loan → Hai Bà Trưng → Ngô Quyền.'
        ],
        correctAnswer: 'Hai Bà Trưng → Lý Bí → Mai Thúc Loan → Ngô Quyền.'
    },
    {
        id: 'lsdl26_33',
        type: 'C1',
        text: 'Nguyễn Công Trứ được gọi là “Ông Tổ mở đất” vì:',
        options: [
            highlightAnswer('Có công khẩn hoang, lập ấp, mở rộng đất đai và làng xã.'),
            'Lãnh đạo khởi nghĩa chống quân Thanh.',
            'Ban bố Chiếu dời đô năm 1010.',
            'Lập ra Nhà nước Âu Lạc.'
        ],
        correctAnswer: 'Có công khẩn hoang, lập ấp, mở rộng đất đai và làng xã.'
    },
    {
        id: 'lsdl26_34',
        type: 'C1',
        text: 'Nguyễn Công Trứ được gọi là “Ông Tổ mở đất” vì đã:',
        options: [
            'Chỉ huy khởi nghĩa Hương Khê.',
            highlightAnswer('Chiêu tập dân khai hoang lấn biển.'),
            'Dâng điều trần xin canh tân.',
            'Ban bố Dụ Cần vương.'
        ],
        correctAnswer: 'Chiêu tập dân khai hoang lấn biển.'
    },
    {
        id: 'lsdl26_35',
        type: 'C1',
        text: 'Chính sách khai hoang, lập ấp của triều Nguyễn có ý nghĩa gì?',
        options: [
            'Thu hẹp diện tích canh tác.',
            highlightAnswer('Mở rộng đất sản xuất, ổn định dân cư và giữ gìn lãnh thổ.'),
            'Làm giảm số lượng làng xã.',
            'Ngừng giao lưu giữa các vùng.'
        ],
        correctAnswer: 'Mở rộng đất sản xuất, ổn định dân cư và giữ gìn lãnh thổ.'
    },
    {
        id: 'lsdl26_36',
        type: 'C1',
        text: 'Địa điểm chiến thắng Đồng Xoài nay thuộc phường nào của thành phố Đồng Nai?',
        options: [
            'Phường Trấn Biên.',
            'Phường Lộc Ninh.',
            'Phường Phước Long.',
            highlightAnswer('Phường Bình Phước.')
        ],
        correctAnswer: 'Phường Bình Phước.'
    },
    {
        id: 'lsdl26_37',
        type: 'C1',
        text: 'Di tích lịch sử Chiến thắng Đồng Xoài gắn với truyền thống đấu tranh của địa phương nào thuộc tỉnh Đồng Nai?',
        options: [
            'Phường Trấn Biên.',
            'Phường Long Khánh.',
            'Phường Phước Long.',
            highlightAnswer('Phường Bình Phước')
        ],
        correctAnswer: 'Phường Bình Phước'
    },

    // --- CÂU HỎI NỐI CẶP / ĐÚNG SAI / ĐIỀN TỪ (N) ---
    {
        id: 'lsdl26_n01',
        type: 'N',
        text: 'Nối cột A với cột B cho phù hợp (Câu 13):',
        pairs: [
            {
                left: '1. Quần đảo Trường Sa',
                right: highlightAnswer('a. Tỉnh Khánh Hoà')
            },
            {
                left: '2. Côn Đảo',
                right: highlightAnswer('b. Thành phố Hồ Chí Minh')
            }
        ]
    },
    {
        id: 'lsdl26_n02',
        type: 'N',
        text: 'Nối cột A với cột B cho phù hợp (Câu 14):',
        pairs: [
            {
                left: '1. Đảo Phú Quốc',
                right: highlightAnswer('a. Tỉnh An Giang')
            },
            {
                left: '2. Quần đảo Hoàng Sa',
                right: highlightAnswer('b. Thành phố Đà Nẵng')
            }
        ]
    },
    {
        id: 'lsdl26_n03',
        type: 'N',
        text: 'Ghi Đ (đúng) hoặc S (sai) vào ô trống phù hợp (Câu 15):',
        pairs: [
            {
                left: 'a) Việt Nam có 54 dân tộc, dân tộc Kinh đông nhất.',
                right: highlightAnswer('Đ')
            },
            {
                left: 'b) Dân cư nước ta phân bố đều ở mọi vùng miền.',
                right: highlightAnswer('S')
            }
        ]
    },
    {
        id: 'lsdl26_n04',
        type: 'N',
        text: 'Ghi Đ (đúng) hoặc S (sai) vào ô trống phù hợp (Câu 16):',
        pairs: [
            {
                left: 'a) Dân tộc Kinh chiếm tỉ lệ dân số lớn nhất ở nước ta.',
                right: highlightAnswer('Đ')
            },
            {
                left: 'b) Mật độ dân số ở vùng núi cao luôn đông hơn đồng bằng.',
                right: highlightAnswer('S')
            }
        ]
    },
    {
        id: 'lsdl26_n05',
        type: 'N',
        text: 'Chọn từ ngữ trong ngoặc đơn (Lê Lai – Lê Lợi – hi sinh thân mình – giành chiến thắng) điền vào chỗ chấm (Câu 28):',
        pairs: [
            {
                left: '(1) Nhân dân tổ chức giỗ ... trước giỗ Lê Lợi một ngày.',
                right: highlightAnswer('Lê Lai')
            },
            {
                left: '(2) Tưởng nhớ công ơn Lê Lai đã ... cứu Lê Lợi.',
                right: highlightAnswer('hi sinh thân mình')
            }
        ]
    },
    {
        id: 'lsdl26_n06',
        type: 'N',
        text: 'Chọn từ ngữ trong ngoặc đơn (Thăng Long – Hoa Lư – 1010 – 968) điền vào chỗ chấm (Câu 31):',
        pairs: [
            {
                left: '(1) Năm ... vua Lý Thái Tổ dời đô từ Hoa Lư ra Đại La.',
                right: highlightAnswer('1010')
            },
            {
                left: '(2) Vua đổi tên kinh đô là ...',
                right: highlightAnswer('Thăng Long')
            }
        ]
    }
];
var BANK_LSDL_CKI = questionBank_LS_DL;