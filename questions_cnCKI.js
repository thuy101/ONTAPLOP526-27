// Cấu hình đề thi Công nghệ lớp 5 - Cuối HK1 (2026-2027)
const EXAM_CONFIG_CN = {
    C1: 7,
    N: 3
};

var highlightAnswer = function(text) { return text; };

const questionBank_CN = [
    // --- CÂU HỎI TRẮC NGHIỆM (C1) ---
    {
        id: 'cn26_01',
        type: 'C1',
        text: 'Sản phẩm nào sau đây đáp ứng nhu cầu đi lại?',
        options: [
            'Máy cày',
            highlightAnswer('Xe đạp'),
            'Tủ lạnh',
            'Máy tính'
        ],
        correctAnswer: 'Xe đạp'
    },
    {
        id: 'cn26_02',
        type: 'C1',
        text: 'Sản phẩm công nghệ nào sau đây giúp tăng năng suất lao động?',
        options: [
            'Xe đạp',
            'Tủ lạnh',
            highlightAnswer('Máy cày'),
            'Ti vi'
        ],
        correctAnswer: 'Máy cày'
    },
    {
        id: 'cn26_03',
        type: 'C1',
        text: 'Dùng điện thoại quá lâu mỗi tối dễ dẫn đến mặt trái nào?',
        options: [
            highlightAnswer('Hạn chế giao tiếp trực tiếp.'),
            'Tiết kiệm điện năng.',
            'Tăng năng suất lao động.',
            'Bảo vệ môi trường.'
        ],
        correctAnswer: 'Hạn chế giao tiếp trực tiếp.'
    },
    {
        id: 'cn26_04',
        type: 'C1',
        text: 'Buổi tối, cả nhà bạn An ngồi cạnh nhau nhưng mỗi người cầm một chiếc điện thoại, không ai nói chuyện với ai. Việc này thể hiện mặt trái nào của công nghệ?',
        options: [
            'Mất an toàn thông tin.',
            highlightAnswer('Hạn chế giao tiếp trực tiếp.'),
            'Làm hỏng điện thoại.',
            'Gây ô nhiễm môi trường.'
        ],
        correctAnswer: 'Hạn chế giao tiếp trực tiếp.'
    },
    {
        id: 'cn26_05',
        type: 'C1',
        text: 'Sáng chế có vai trò nào trong phát triển công nghệ?',
        options: [
            'Làm công nghệ chững lại.',
            highlightAnswer('Cải tiến, tạo sản phẩm mới.'),
            'Giảm sự tiện nghi.',
            'Thay thế mọi lao động.'
        ],
        correctAnswer: 'Cải tiến, tạo sản phẩm mới.'
    },
    {
        id: 'cn26_06',
        type: 'C1',
        text: 'Sáng chế có vai trò nào sau đây trong sự phát triển của công nghệ?',
        options: [
            'Làm đời sống khó khăn hơn.',
            highlightAnswer('Góp phần tạo ra sản phẩm mới.'),
            'Làm công nghệ chậm phát triển.',
            'Làm giảm năng suất lao động.'
        ],
        correctAnswer: 'Góp phần tạo ra sản phẩm mới.'
    },
    {
        id: 'cn26_07',
        type: 'C1',
        text: 'Đức tính nào KHÔNG cần có ở nhà sáng chế?',
        options: [
            'Tò mò khoa học.',
            'Kiên trì.',
            highlightAnswer('Nóng vội, dễ bỏ cuộc.'),
            'Chịu khó quan sát.'
        ],
        correctAnswer: 'Nóng vội, dễ bỏ cuộc.'
    },
    {
        id: 'cn26_08',
        type: 'C1',
        text: 'Đức tính nào sau đây không phù hợp với một nhà sáng chế?',
        options: [
            'Kiên trì.',
            'Tò mò khoa học.',
            highlightAnswer('Sợ thất bại, dễ bỏ cuộc.'),
            'Chịu khó quan sát.'
        ],
        correctAnswer: 'Sợ thất bại, dễ bỏ cuộc.'
    },
    {
        id: 'cn26_09',
        type: 'C1',
        text: 'Để tạo sản phẩm công nghệ, bước đầu tiên cần làm là gì?',
        options: [
            'Vận hành sản phẩm.',
            highlightAnswer('Thiết kế sản phẩm.'),
            'Sửa chữa sản phẩm.',
            'Đóng gói sản phẩm.'
        ],
        correctAnswer: 'Thiết kế sản phẩm.'
    },
    {
        id: 'cn26_10',
        type: 'C1',
        text: 'Muốn tạo ra một sản phẩm công nghệ, em cần bắt đầu từ việc nào?',
        options: [
            'Sản xuất sản phẩm.',
            highlightAnswer('Thiết kế sản phẩm.'),
            'Vận hành, sử dụng sản phẩm.',
            'Bảo dưỡng, sửa chữa sản phẩm.'
        ],
        correctAnswer: 'Thiết kế sản phẩm.'
    },
    {
        id: 'cn26_11',
        type: 'C1',
        text: 'Lan làm đồng hồ đồ chơi có màu sắc hài hòa, đẹp mắt. Lan đánh giá theo tiêu chí nào?',
        options: [
            highlightAnswer('Thẩm mĩ'),
            'Chắc chắn',
            'Đúng hình dạng',
            'Giá rẻ nhất'
        ],
        correctAnswer: 'Thẩm mĩ'
    },
    {
        id: 'cn26_12',
        type: 'C1',
        text: 'Bạn Mai làm xong đồng hồ đồ chơi, cầm lên thấy các bộ phận được gắn chặt, không bị bung ra. Bạn Mai đã đánh giá sản phẩm theo tiêu chí nào?',
        options: [
            'Đúng hình dạng',
            highlightAnswer('Chắc chắn'),
            'Thẩm mĩ',
            'Giá thành rẻ'
        ],
        correctAnswer: 'Chắc chắn'
    },
    {
        id: 'cn26_13',
        type: 'C1',
        text: 'Điện thoại cố định gồm hai bộ phận cơ bản nào?',
        options: [
            'Màn hình, camera.',
            highlightAnswer('Ống nghe và nói, bàn phím.'),
            'Đèn pin, cổng sạc.',
            'Loa ngoài, thẻ nhớ.'
        ],
        correctAnswer: 'Ống nghe và nói, bàn phím.'
    },
    {
        id: 'cn26_14',
        type: 'C1',
        text: 'Điện thoại cố định thường gồm hai bộ phận cơ bản nào?',
        options: [
            highlightAnswer('Ống nghe và nói, bàn phím.'),
            'Màn hình và camera.',
            'Loa và cổng cắm nguồn.',
            'Micro và đèn pin.'
        ],
        correctAnswer: 'Ống nghe và nói, bàn phím.'
    },
    {
        id: 'cn26_15',
        type: 'C1',
        text: 'Khi gọi cho cô giáo, cách nói nào đúng quy tắc giao tiếp?',
        options: [
            '“Cô đang ở đâu đấy?”',
            highlightAnswer('“Em chào cô ạ! Em là Minh, lớp 5/6...”'),
            '“Cô nghe máy mau lên!”',
            '“Alo, ai đấy ạ?”'
        ],
        correctAnswer: '“Em chào cô ạ! Em là Minh, lớp 5/6...”'
    },
    {
        id: 'cn26_16',
        type: 'C1',
        text: 'Nam gọi điện thoại hỏi thăm sức khoẻ ông bà. Lời nói nào của Nam phù hợp nhất với quy tắc giao tiếp khi gọi điện thoại?',
        options: [
            '“A lô! Ông có nhà không?”',
            highlightAnswer('“Cháu chào ông ạ! Cháu là Nam ạ. Cháu gọi điện hỏi thăm sức khoẻ ông bà.”'),
            '“Này, gọi ông nghe máy nhanh lên!”',
            '“Ông ơi, hôm nay ông nấu gì đấy?”'
        ],
        correctAnswer: '“Cháu chào ông ạ! Cháu là Nam ạ. Cháu gọi điện hỏi thăm sức khoẻ ông bà.”'
    },

    // --- CÂU HỎI ĐÚNG/SAI & NỐI CẶP / THỨ TỰ (N) ---
    {
        id: 'cn26_n01',
        type: 'N',
        text: 'Đọc các nhận định sau và chọn Đ (đúng) hoặc S (sai):',
        pairs: [
            {
                left: 'a) Số 115 là số gọi cấp cứu y tế.',
                right: highlightAnswer('Đ')
            },
            {
                left: 'b) Vừa sạc pin vừa dùng điện thoại là an toàn.',
                right: highlightAnswer('S')
            }
        ]
    },
    {
        id: 'cn26_n02',
        type: 'N',
        text: 'Đọc các nhận định sau và chọn Đ (đúng) hoặc S (sai):',
        pairs: [
            {
                left: 'Số điện thoại 114 là số dịch vụ gọi cứu hoả.',
                right: highlightAnswer('Đ')
            },
            {
                left: 'Em có thể vừa sạc pin vừa gọi điện thoại.',
                right: highlightAnswer('S')
            },
            {
                left: 'Khi gọi điện thoại, em cần chào hỏi, xưng danh và nêu mục đích cuộc gọi.',
                right: highlightAnswer('Đ')
            },
            {
                left: 'Em có thể gọi các số điện thoại khẩn cấp để trêu đùa bạn bè.',
                right: highlightAnswer('S')
            }
        ]
    },
    {
        id: 'cn26_n03',
        type: 'N',
        text: 'Nối tên nhà sáng chế ở cột A với sáng chế tiêu biểu của họ ở cột B cho phù hợp:',
        pairs: [
            {
                left: '1. Giêm Oát',
                right: highlightAnswer('b. Động cơ hơi nước')
            },
            {
                left: '2. Tô-mát Ê-đi-xơn',
                right: highlightAnswer('d. Bóng đèn sợi đốt')
            },
            {
                left: '3. A-lếch-xan-đơ Gra-ham Beo',
                right: highlightAnswer('a. Điện thoại')
            },
            {
                left: '4. Các Ben',
                right: highlightAnswer('c. Ô tô')
            }
        ]
    },
    {
        id: 'cn26_n04',
        type: 'N',
        text: 'Nối nhà sáng chế ở cột A với sáng chế ở cột B cho phù hợp:',
        pairs: [
            {
                left: 'a) Tô-mát Ê-đi-xơn',
                right: highlightAnswer('2. Bóng đèn sợi đốt')
            },
            {
                left: 'b) Gra-ham Beo',
                right: highlightAnswer('1. Điện thoại')
            }
        ]
    },
    {
        id: 'cn26_n05',
        type: 'N',
        text: 'Chọn thứ tự 1, 2, 3, 4 để sắp xếp các bước làm sản phẩm mẫu đồng hồ đồ chơi theo đúng thứ tự:',
        pairs: [
            {
                left: 'Làm bộ kim đồng hồ.',
                right: highlightAnswer('3')
            },
            {
                left: 'Gắn các bộ phận để hoàn thiện đồng hồ đồ chơi.',
                right: highlightAnswer('4')
            },
            {
                left: 'Làm mặt số.',
                right: highlightAnswer('1')
            },
            {
                left: 'Làm quai đeo và núm vặn.',
                right: highlightAnswer('2')
            }
        ]
    }
];
var BANK_CN_CKI = questionBank_CN;