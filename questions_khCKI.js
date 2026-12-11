// Cấu hình đề thi Khoa học lớp 5 - Cuối HK1 (2026-2027)
const EXAM_CONFIG_KH = {
    C1: 7,
    N: 3
};

var highlightAnswer = function(text) { return text; };

const questionBank_KH = [
    // --- CÂU HỎI TRẮC NGHIỆM (C1) ---
    {
        id: 'kh26_01',
        type: 'C1',
        text: 'Chất khoáng và mùn trong đất cung cấp gì cho cây?',
        options: [
            'Ánh sáng mặt trời.',
            highlightAnswer('Chất dinh dưỡng.'),
            'Nhiệt độ thích hợp.',
            'Gió và mưa.'
        ],
        correctAnswer: 'Chất dinh dưỡng.'
    },
    {
        id: 'kh26_02',
        type: 'C1',
        text: 'Đất cung cấp những gì cho cây trồng?',
        options: [
            'Ánh sáng, nhiệt độ, gió.',
            highlightAnswer('Nước, chất khoáng, không khí.'),
            'Ánh sáng, chất khoáng, nhiệt.',
            'Nhiệt độ, nước, ánh sáng.'
        ],
        correctAnswer: 'Nước, chất khoáng, không khí.'
    },
    {
        id: 'kh26_03',
        type: 'C1',
        text: 'Đất gồm những thành phần nào?',
        options: [
            'Cát, sỏi, đá, nước.',
            'Cát, sỏi, mùn, gió.',
            'Nước, ánh sáng, mùn, đá.',
            highlightAnswer('Chất khoáng, mùn, nước, không khí.')
        ],
        correctAnswer: 'Chất khoáng, mùn, nước, không khí.'
    },
    {
        id: 'kh26_04',
        type: 'C1',
        text: 'Hỗn hợp nào sau đây là dung dịch?',
        options: [
            'Cát với nước.',
            'Dầu với nước.',
            highlightAnswer('Giấm với nước.'),
            'Sỏi với nước.'
        ],
        correctAnswer: 'Giấm với nước.'
    },
    {
        id: 'kh26_05',
        type: 'C1',
        text: 'Trường hợp nào sau đây là dung dịch?',
        options: [
            'Cát trộn với nước.',
            'Dầu ăn trộn nước.',
            'Gạo trộn đỗ xanh.',
            highlightAnswer('Đường tan trong nước.')
        ],
        correctAnswer: 'Đường tan trong nước.'
    },
    {
        id: 'kh26_06',
        type: 'C1',
        text: 'Chất nào sau đây hoà tan trong nước tạo thành dung dịch?',
        options: [
            highlightAnswer('Muối ăn.'),
            'Cát mịn.',
            'Sỏi nhỏ.',
            'Dầu ăn.'
        ],
        correctAnswer: 'Muối ăn.'
    },
    {
        id: 'kh26_07',
        type: 'C1',
        text: 'Nước đun sôi bay hơi chuyển từ thể nào sang thể nào?',
        options: [
            highlightAnswer('Lỏng sang khí.'),
            'Rắn sang lỏng.',
            'Khí sang rắn.',
            'Rắn sang khí.'
        ],
        correctAnswer: 'Lỏng sang khí.'
    },
    {
        id: 'kh26_08',
        type: 'C1',
        text: 'Rót nước từ cốc sang bình khác, nước thay đổi thế nào?',
        options: [
            highlightAnswer('Đổi hình dạng, giữ nguyên thể tích.'),
            'Giữ nguyên hình dạng, đổi thể tích.',
            'Đổi cả hình dạng lẫn thể tích.',
            'Giữ nguyên hình dạng và thể tích.'
        ],
        correctAnswer: 'Đổi hình dạng, giữ nguyên thể tích.'
    },
    {
        id: 'kh26_09',
        type: 'C1',
        text: 'Viên nước đá để ngoài nắng chuyển từ thể nào sang thể nào?',
        options: [
            'Rắn sang khí.',
            'Khí sang lỏng.',
            highlightAnswer('Rắn sang lỏng.'),
            'Lỏng sang rắn.'
        ],
        correctAnswer: 'Rắn sang lỏng.'
    },
    {
        id: 'kh26_10',
        type: 'C1',
        text: 'Hiện tượng nào sau đây là biến đổi hoá học?',
        options: [
            'Đá lạnh tan chảy.',
            highlightAnswer('Đường đun chuyển nâu.'),
            'Nước đun bay hơi.',
            'Muối tan trong nước.'
        ],
        correctAnswer: 'Đường đun chuyển nâu.'
    },
    {
        id: 'kh26_11',
        type: 'C1',
        text: 'Hiện tượng nào sau đây là biến đổi hoá học?',
        options: [
            'Nước đá tan chảy.',
            'Muối tan trong nước.',
            highlightAnswer('Đinh sắt bị gỉ.'),
            'Nước lỏng bay hơi.'
        ],
        correctAnswer: 'Đinh sắt bị gỉ.'
    },
    {
        id: 'kh26_12',
        type: 'C1',
        text: 'Hiện tượng nào sau đây là biến đổi hoá học?',
        options: [
            'Giấy bị xé nhỏ.',
            highlightAnswer('Củi cháy thành than.'),
            'Đường tan trong nước.',
            'Nước đông thành đá.'
        ],
        correctAnswer: 'Củi cháy thành than.'
    },
    {
        id: 'kh26_13',
        type: 'C1',
        text: 'Vật nào sau đây là vật dẫn điện?',
        options: [
            'Thước nhựa.',
            'Que gỗ.',
            'Cốc sứ.',
            highlightAnswer('Dây đồng.')
        ],
        correctAnswer: 'Dây đồng.'
    },
    {
        id: 'kh26_14',
        type: 'C1',
        text: 'Bộ phận nào của mạch điện dùng để đóng, ngắt mạch?',
        options: [
            'Pin.',
            'Bóng đèn.',
            'Dây dẫn.',
            highlightAnswer('Công tắc.')
        ],
        correctAnswer: 'Công tắc.'
    },
    {
        id: 'kh26_15',
        type: 'C1',
        text: 'Bộ phận nào là nguồn điện của mạch điện thắp sáng?',
        options: [
            highlightAnswer('Pin điện.'),
            'Bóng đèn.',
            'Công tắc.',
            'Dây dẫn.'
        ],
        correctAnswer: 'Pin điện.'
    },
    {
        id: 'kh26_16',
        type: 'C1',
        text: 'Khi thấy dây điện bị hở, em nên làm gì?',
        options: [
            highlightAnswer('Báo người lớn xử lí.'),
            'Tự chạm tay vào sửa.',
            'Dùng tay kéo dây ra.',
            'Mặc kệ rồi đi chơi.'
        ],
        correctAnswer: 'Báo người lớn xử lí.'
    },
    {
        id: 'kh26_17',
        type: 'C1',
        text: 'Việc làm nào sau đây an toàn khi dùng điện?',
        options: [
            'Dùng tay ướt cắm phích điện.',
            highlightAnswer('Rút phích điện trước khi sửa.'),
            'Thả diều gần đường dây điện.',
            'Cắm nhiều thiết bị một ổ.'
        ],
        correctAnswer: 'Rút phích điện trước khi sửa.'
    },
    {
        id: 'kh26_18',
        type: 'C1',
        text: 'Việc làm nào sau đây tiết kiệm điện?',
        options: [
            'Bật đèn khi ra khỏi phòng.',
            highlightAnswer('Tắt quạt khi ra khỏi phòng.'),
            'Mở cửa tủ lạnh thật lâu.',
            'Để tivi chạy suốt cả ngày.'
        ],
        correctAnswer: 'Tắt quạt khi ra khỏi phòng.'
    },
    {
        id: 'kh26_19',
        type: 'C1',
        text: 'Sau thụ tinh, bộ phận nào của hoa phát triển thành quả?',
        options: [
            'Cánh hoa.',
            'Đài hoa.',
            'Bao phấn.',
            highlightAnswer('Bầu nhuỵ.')
        ],
        correctAnswer: 'Bầu nhuỵ.'
    },
    {
        id: 'kh26_20',
        type: 'C1',
        text: 'Cơ quan sinh sản cái của hoa là gì?',
        options: [
            highlightAnswer('Nhuỵ hoa.'),
            'Nhị hoa.',
            'Cánh hoa.',
            'Đài hoa.'
        ],
        correctAnswer: 'Nhuỵ hoa.'
    },
    {
        id: 'kh26_21',
        type: 'C1',
        text: 'Bộ phận nào của hoa là cơ quan sinh sản đực?',
        options: [
            'Nhuỵ hoa.',
            'Cánh hoa.',
            'Đài hoa.',
            highlightAnswer('Nhị hoa.')
        ],
        correctAnswer: 'Nhị hoa.'
    },
    {
        id: 'kh26_22',
        type: 'C1',
        text: 'Cây nào sau đây có thể mọc lên từ lá?',
        options: [
            'Cây đậu xanh.',
            'Cây lúa nước.',
            highlightAnswer('Cây lá bỏng.'),
            'Cây ngô nếp.'
        ],
        correctAnswer: 'Cây lá bỏng.'
    },
    {
        id: 'kh26_23',
        type: 'C1',
        text: 'Bộ phận nào của hạt phát triển thành cây con?',
        options: [
            'Vỏ hạt.',
            'Vỏ quả.',
            highlightAnswer('Phôi hạt.'),
            'Cuống quả.'
        ],
        correctAnswer: 'Phôi hạt.'
    },
    {
        id: 'kh26_24',
        type: 'C1',
        text: 'Giai đoạn nào xảy ra đầu tiên khi trồng cây bằng hạt?',
        options: [
            'Cây trưởng thành.',
            'Cây ra hoa.',
            highlightAnswer('Hạt nảy mầm.'),
            'Cây ra quả.'
        ],
        correctAnswer: 'Hạt nảy mầm.'
    },

    // --- CÂU HỎI ĐIỀN TỪ / ĐÚNG SAI / NỐI CẶP (N) ---
    {
        id: 'kh26_n01',
        type: 'N',
        text: 'Chọn từ trong ngoặc đơn (gió; tua-bin; nước chảy; pin mặt trời) điền vào chỗ trống:',
        pairs: [
           {
                left: '1. Nơi nhiều nắng, người ta lắp ... để tạo ra điện.',
                right: highlightAnswer('pin mặt trời')
            },
            {
                left: '2. Cánh quạt tua-bin gió quay nhờ ...',
                right: highlightAnswer('gió')
            },
            {
                left: '3. Năng lượng ... của thác nước làm quay tua-bin ở nhà máy thuỷ điện.',
                right: highlightAnswer('nước chảy')
            },
            {
                left: '4. Bộ phận được làm quay nhờ sức nước ở nhà máy thuỷ điện là ...',
                right: highlightAnswer('tua-bin')
            }
        ]
    },
    {
        id: 'kh26_n02',
        type: 'N',
        text: 'Chọn từ ngữ thích hợp trong ngoặc đơn (mặt trời; thuỷ điện; gió; nước chảy) điền vào chỗ trống:',
        pairs: [
            {
                left: '1. Năng lượng ... được dùng để phơi khô nông sản, làm muối và sản xuất điện nhờ pin mặt trời.',
                right: highlightAnswer('mặt trời')
            },
            {
                left: '2. Năng lượng ... làm quay tua-bin gió để phát điện.',
                right: highlightAnswer('gió')
            },
            {
                left: '3. Năng lượng ... của sông, suối làm quay tua-bin ở nhà máy thuỷ điện để sản xuất ra điện.',
                right: highlightAnswer('nước chảy')
            },
            {
                left: '4. Nhà máy ... dùng sức nước để phát điện.',
                right: highlightAnswer('thuỷ điện')
            }
        ]
    },
    {
        id: 'kh26_n03',
        type: 'N',
        text: 'Chọn từ ngữ thích hợp trong ngoặc đơn (nước chảy; mặt trời; thuỷ điện; gió) điền vào chỗ trống:',
        pairs: [
            {
                left: 'Thuyền buồm đi được nhờ năng lượng ...',
                right: highlightAnswer('gió')
            },
            {
                left: 'Người dân làm muối, phơi lúa nhờ năng lượng ...',
                right: highlightAnswer('mặt trời')
            },
            {
                left: 'Guồng nước quay được nhờ năng lượng ... của dòng suối.',
                right: highlightAnswer('nước chảy')
            },
            {
                left: 'Nhà máy ... dùng sức nước để phát điện.',
                right: highlightAnswer('thuỷ điện')
            }
        ]
    },
    {
        id: 'kh26_n04',
        type: 'N',
        text: 'Ghi Đ (đúng) hoặc S (sai) cho các nhận định sau:',
        pairs: [
            {
                left: 'Bóng đèn chỉ sáng khi mạch điện kín.',
                right: highlightAnswer('Đ')
            },
            {
                left: 'Khí tự nhiên được dùng làm chất đốt.',
                right: highlightAnswer('Đ')
            },
            {
                left: 'Các vật làm bằng kim loại là vật cách điện.',
                right: highlightAnswer('S')
            },
            {
                left: 'Có thể để bình ga cạnh bếp lửa đang cháy.',
                right: highlightAnswer('S')
            }
        ]
    },
    {
        id: 'kh26_n05',
        type: 'N',
        text: 'Ghi Đ (đúng) hoặc S (sai) cho các nhận định sau:',
        pairs: [
            {
                left: 'Các vật làm bằng kim loại như sắt, đồng, nhôm là vật dẫn điện.',
                right: highlightAnswer('Đ')
            },
            {
                left: 'Khi công tắc ở vị trí mở, bóng đèn trong mạch điện đơn giản vẫn sáng.',
                right: highlightAnswer('S')
            },
            {
                left: 'Than đá, dầu mỏ, khí tự nhiên là các nguồn năng lượng chất đốt.',
                right: highlightAnswer('Đ')
            },
            {
                left: 'Các vật làm bằng nhựa, cao su là vật dẫn điện.',
                right: highlightAnswer('S')
            }
        ]
    },
    {
        id: 'kh26_n06',
        type: 'N',
        text: 'Ghi Đ (đúng) hoặc S (sai) cho các nhận định sau:',
        pairs: [
            {
                left: 'Bóng đèn là nguồn điện của mạch điện thắp sáng đơn giản.',
                right: highlightAnswer('S')
            },
            {
                left: 'Vỏ dây điện làm bằng nhựa vì nhựa cách điện.',
                right: highlightAnswer('Đ')
            },
            {
                left: 'Củi, than đá, dầu mỏ là các nguồn năng lượng chất đốt.',
                right: highlightAnswer('Đ')
            },
            {
                left: 'Gió, nước chảy là các nguồn năng lượng chất đốt.',
                right: highlightAnswer('S')
            }
        ]
    },
    {
        id: 'kh26_n07',
        type: 'N',
        text: 'Nối vòng đời của chó (cột A) với đặc điểm (cột B):',
        pairs: [
            {
                left: '1. Thai',
                right: highlightAnswer('b. Phát triển trong cơ thể chó mẹ.')
            },
            {
                left: '2. Chó con mới sinh',
                right: highlightAnswer('d. Được chó mẹ nuôi bằng sữa.')
            },
            {
                left: '3. Chó con',
                right: highlightAnswer('a. Lớn dần, tự kiếm ăn được.')
            },
            {
                left: '4. Chó trưởng thành',
                right: highlightAnswer('c. Có thể mang thai và sinh con.')
            }
        ]
    },
    {
        id: 'kh26_n08',
        type: 'N',
        text: 'Nối mỗi giai đoạn trong vòng đời của muỗi (cột A) với đặc điểm phù hợp (cột B):',
        pairs: [
            {
                left: '1. Trứng',
                right: highlightAnswer('b. Muỗi cái đẻ vào trong nước.')
            },
            {
                left: '2. Ấu trùng',
                right: highlightAnswer('d. Sống trong nước, sau năm ngày thành nhộng.')
            },
            {
                left: '3. Nhộng',
                right: highlightAnswer('c. Sống trong nước, sau hai ngày thành muỗi.')
            },
            {
                left: '4. Muỗi trưởng thành',
                right: highlightAnswer('a. Có cánh, bay được, muỗi cái hút máu.')
            }
        ]
    },
    {
        id: 'kh26_n09',
        type: 'N',
        text: 'Nối mỗi giai đoạn trong vòng đời của bướm (cột A) với đặc điểm phù hợp (cột B):',
        pairs: [
            {
                left: '1. Trứng',
                right: highlightAnswer('b. Nhỏ, tròn, được bướm cái đẻ trên lá cây.')
            },
            {
                left: '2. Ấu trùng (sâu bướm)',
                right: highlightAnswer('c. Thân dài có nhiều đốt, bò trên lá cây và ăn lá.')
            },
            {
                left: '3. Nhộng',
                right: highlightAnswer('d. Bám vào cành lá, thân hình thon dài, nằm yên.')
            },
            {
                left: '4. Bướm trưởng thành',
                right: highlightAnswer('a. Có đôi cánh lớn, bay được.')
            }
        ]
    }
];
var BANK_KH_CKI = questionBank_KH;