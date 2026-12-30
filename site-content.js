(function attachSiteContent(root, factory) {
    const content = factory();
    if (typeof module === "object" && module.exports) {
        module.exports = content;
    } else {
        root.AiLearningContent = content;
    }
}(typeof globalThis === "object" ? globalThis : this, function createSiteContent() {
    const learningPaths = {
        office: {
            title: "Công việc văn phòng",
            lessonIds: ["bai2", "bai3", "bai4"],
        },
        study: {
            title: "Học tập",
            lessonIds: ["bai1", "bai2", "bai3", "bai5"],
        },
        business: {
            title: "Kinh doanh",
            lessonIds: ["bai2", "bai3", "bai4"],
        },
    };

    function getTrackLessons(trackId) {
        return learningPaths[trackId] ? [...learningPaths[trackId].lessonIds] : [];
    }

    const terms = {
        ai: {
            name: "AI (trí tuệ nhân tạo)",
            definition: "Tên gọi chung cho các hệ thống máy tính được thiết kế để làm những việc như nhận diện, dự đoán, gợi ý hoặc tạo nội dung.",
            example: "Nhận diện giọng nói, gợi ý phim và chatbot đều là những ứng dụng AI khác nhau.",
        },
        model: {
            name: "Mô hình AI",
            definition: "Thành phần được tạo ra qua quá trình học từ dữ liệu mẫu; nó xử lý đầu vào và đưa ra dự đoán hoặc nội dung đầu ra.",
            example: "Một mô hình ngôn ngữ có thể tạo bản nháp email từ yêu cầu của bạn.",
        },
        application: {
            name: "Ứng dụng AI",
            definition: "Sản phẩm hoặc dịch vụ bạn mở để làm việc; bên trong có thể dùng một hay nhiều mô hình và tính năng khác nhau.",
            example: "Ứng dụng chatbot là nơi bạn nhập yêu cầu, xem trả lời và có thể dùng thêm tìm kiếm hoặc nhận diện ảnh.",
        },
        capability: {
            name: "Nhóm năng lực",
            definition: "Cách phân loại AI theo việc nó có thể hỗ trợ, chẳng hạn xử lý văn bản, hình ảnh, âm thanh, tìm kiếm hoặc tự động hóa.",
            example: "Một sản phẩm có thể vừa trò chuyện bằng văn bản vừa phân tích hình ảnh.",
        },
    };

    const lessons = {
        aiMechanics: {
            title: "AI tạo câu trả lời như thế nào?",
            steps: [
                "Trong quá trình huấn luyện, mô hình học những mẫu thường gặp từ dữ liệu mẫu; nó không đọc internet như một người và cũng không lưu sẵn mọi câu trả lời.",
                "Khi bạn gửi yêu cầu, mô hình dùng nội dung được cung cấp và những mẫu đã học để tạo ra một đầu ra có vẻ phù hợp.",
                "Một số ứng dụng kết nối thêm công cụ tìm kiếm hoặc xử lý ảnh; khả năng cụ thể tùy sản phẩm và phiên bản.",
            ],
            whyWrong: "Mô hình tạo nội dung có khả năng nghe hợp lý, chứ không bảo đảm mọi chi tiết đều đúng. Nó có thể nhầm, bịa nguồn hoặc thiếu thông tin.",
            notHumanThinking: "Mô hình không suy nghĩ hay hiểu như người; phép so sánh với trợ lý chỉ giúp hình dung cách dùng, không mô tả ý thức hay trách nhiệm.",
        },
    };

    return { learningPaths, getTrackLessons, terms, lessons };
}));
