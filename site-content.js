(function attachSiteContent(root, factory) {
    const content = factory();
    if (typeof module === "object" && module.exports) {
        module.exports = content;
    } else {
        root.AiLearningContent = content;
    }
}(typeof globalThis === "object" ? globalThis : this, function createSiteContent() {
    const chapters = [
        { id: "ai-basics", number: 1, title: "AI là gì và hoạt động ra sao?", summary: "Phân biệt AI, mô hình và ứng dụng; hiểu vì sao câu trả lời có thể sai.", tabId: "bai1", targetId: "ai-mechanics" },
        { id: "ai-types", number: 2, title: "Các loại AI và cách chọn công cụ", summary: "Nhận diện AI văn bản, hình ảnh, âm thanh, tìm kiếm và tự động hóa.", tabId: "bai1", targetId: "ai-groups-title" },
        { id: "prompting", number: 3, title: "Cách giao việc cho AI", summary: "Nêu bối cảnh, yêu cầu và định dạng để nhận câu trả lời hữu ích hơn.", tabId: "bai2", targetId: "prompt-formula-title" },
        { id: "office", number: 4, title: "AI trong công việc văn phòng", summary: "Thử soạn email, tóm tắt và sắp xếp việc với dữ liệu giả lập.", tabId: "bai3", targetId: "practice-scenario-office-email" },
        { id: "study", number: 5, title: "AI để học tập", summary: "Nhờ giải thích và luyện tập, rồi tự trả lời và đối chiếu tài liệu.", tabId: "bai3", targetId: "practice-scenario-study-explanation" },
        { id: "business", number: 6, title: "AI trong kinh doanh", summary: "Lên bản nháp nội dung và kiểm tra thông tin trước khi công bố.", tabId: "bai3", targetId: "practice-scenario-business-product-copy" },
        { id: "verification", number: 7, title: "Kiểm chứng kết quả và hiểu giới hạn", summary: "Kiểm tra dữ kiện, nguồn và những phần AI có thể bỏ sót.", tabId: "bai3", targetId: "verification-checklist" },
        { id: "safety", number: 8, title: "Quyền riêng tư và nội dung giả", summary: "Bảo vệ dữ liệu, xác minh yêu cầu khẩn và nhận diện rủi ro deepfake.", tabId: "bai4", targetId: "tab-bai4" },
        { id: "checkpoint", number: 9, title: "Tự đánh giá và chọn bước tiếp theo", summary: "Ôn bằng tình huống rồi chọn một việc thật để thử có kiểm tra.", tabId: "bai5", targetId: "tab-bai5" },
    ];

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

    const practiceScenarios = [
        {
            id: "office-email",
            trackId: "office",
            title: "Viết email xin nghỉ phép",
            context: "Bạn cần xin nghỉ một ngày và muốn email ngắn gọn, lịch sự. Dùng tình huống giả lập, không nhập thông tin công ty thật.",
            initialPrompt: "Viết email xin nghỉ.",
            examplePrompt: "Tôi là nhân viên văn phòng, cần xin nghỉ một ngày vào ngày mai. Hãy viết email ngắn gọn, lịch sự; dùng chỗ trống cho tên người nhận và không thêm lý do sức khỏe nếu tôi chưa cung cấp.",
            sampleAnswer: "Ví dụ trả lời có thể ghi nhầm ngày hoặc tự thêm lý do riêng tư.",
            checks: ["Kiểm tra ngày nghỉ và người nhận trước khi gửi.", "Bỏ chi tiết cá nhân mà bạn không muốn chia sẻ.", "Đọc lại giọng điệu và ý chính của email."],
        },
        {
            id: "study-explanation",
            trackId: "study",
            title: "Học một khái niệm theo từng bước",
            context: "Bạn đang ôn quang hợp và muốn hiểu bài thay vì chỉ chép đáp án.",
            initialPrompt: "Giải thích quang hợp.",
            examplePrompt: "Hãy giải thích quang hợp cho học sinh lớp 6 bằng ba bước ngắn và một ví dụ. Đừng đưa bài làm thay tôi; cuối cùng hỏi một câu để tôi tự kiểm tra.",
            sampleAnswer: "Một câu trả lời có thể nói cây lấy phần lớn khối lượng từ đất; hãy đối chiếu kiến thức này với sách học đáng tin cậy.",
            checks: ["Đối chiếu định nghĩa với sách hoặc giáo viên.", "Tự giải thích lại bằng lời của mình.", "Yêu cầu AI nêu điều chưa chắc nếu câu trả lời mơ hồ."],
        },
        {
            id: "business-product-copy",
            trackId: "business",
            title: "Lên bản nháp giới thiệu sản phẩm",
            context: "Một cửa hàng giả lập muốn giới thiệu trà sen đóng gói cho khách địa phương.",
            initialPrompt: "Viết quảng cáo trà sen.",
            examplePrompt: "Hãy viết bản nháp bài đăng giới thiệu trà sen đóng gói cho khách địa phương, giọng thân thiện, dưới 80 từ. Chỉ dùng thông tin sản phẩm tôi cung cấp; đánh dấu chỗ cần bổ sung giá hoặc chứng nhận.",
            sampleAnswer: "AI có thể tự viết “100% an toàn” hoặc “được khách hàng yêu thích nhất” dù chưa có bằng chứng.",
            checks: ["Xác minh giá, thành phần và chứng nhận trước khi đăng.", "Bỏ tuyên bố sức khỏe hoặc tuyệt đối nếu không có bằng chứng.", "Nhờ người phụ trách duyệt nội dung cuối."],
        },
    ];

    function filterPrompts(category, items) {
        const prompts = Array.isArray(items) ? items : [];
        if (!category || category === "all") return [...prompts];
        return prompts.filter((item) => item.category === category);
    }

    const aiGroups = {
        text: {
            name: "Văn bản và ngôn ngữ",
            tasks: ["Soạn thảo, tóm tắt, dịch và giải thích nội dung."],
            limitation: "Có thể bịa chi tiết hoặc bỏ sót ý; đối chiếu với tài liệu gốc trước khi dùng.",
        },
        image: {
            name: "Hình ảnh",
            tasks: ["Mô tả ảnh, nhận diện vật thể hoặc tạo/chỉnh sửa hình minh họa."],
            limitation: "Có thể nhận nhầm vật thể hoặc đọc sai chữ nhỏ; không dùng nhận diện ảnh làm căn cứ duy nhất cho việc quan trọng.",
        },
        audio: {
            name: "Âm thanh và giọng nói",
            tasks: ["Chuyển lời nói thành chữ, dịch giọng nói hoặc tạo giọng đọc."],
            limitation: "Tiếng ồn, giọng vùng miền và người nói chồng nhau có thể làm bản chép sai; giọng giả có thể bị lợi dụng.",
        },
        video: {
            name: "Video",
            tasks: ["Tóm tắt, tìm nội dung hoặc tạo/chỉnh sửa video."],
            limitation: "Bản tóm tắt có thể bỏ mất bối cảnh; video tạo bằng AI có thể trông thật nhưng không phải bằng chứng.",
        },
        search: {
            name: "Tìm kiếm và tra cứu",
            tasks: ["Tìm trang liên quan, gom nguồn và tóm tắt kết quả."],
            limitation: "Nguồn được dẫn vẫn có thể yếu, cũ hoặc không nói đúng điều câu trả lời khẳng định; mở và đọc nguồn gốc.",
        },
        coding: {
            name: "Lập trình",
            tasks: ["Giải thích mã, gợi ý sửa lỗi hoặc viết bản nháp đoạn mã."],
            limitation: "Mã có thể chạy sai hoặc tạo lỗ hổng; đọc hiểu và thử trong môi trường an toàn trước khi dùng.",
        },
        automation: {
            name: "Tự động hóa và agent",
            tasks: ["Lập kế hoạch nhiều bước hoặc thao tác công cụ theo yêu cầu."],
            limitation: "Có thể hiểu sai yêu cầu hoặc tạo tác động thật; giới hạn quyền và kiểm tra trước khi xác nhận thao tác.",
        },
    };

    const toolChecklist = [
        { id: "purpose", question: "Công cụ này giúp hoàn thành việc cụ thể nào?" },
        { id: "data", question: "Nó cần dữ liệu gì, và mình có quyền chia sẻ dữ liệu đó không?" },
        { id: "verification", question: "Mình sẽ kiểm tra câu trả lời hoặc kết quả bằng nguồn nào?" },
        { id: "limits", question: "Giới hạn, điều kiện sử dụng và chi phí hiện tại là gì?" },
        { id: "alternative", question: "Có cách đơn giản hơn, đáng tin hơn hoặc phù hợp hơn không?" },
    ];

    const toolExamples = [
        {
            name: "ChatGPT",
            type: "Trợ lý AI / chatbot",
            taskTypes: ["viết", "học", "lập kế hoạch", "hình ảnh và tệp (tùy tính năng)"],
            note: "Một ứng dụng có thể cung cấp nhiều công cụ; tính năng và hạn mức tùy gói, khu vực và thời điểm.",
            url: "https://help.openai.com/en/articles/12677804-what-is-chatgpt-faq",
            reviewedAt: "2026-12-30",
        },
        {
            name: "Gemini",
            type: "Trợ lý AI / chatbot",
            taskTypes: ["học", "lập kế hoạch", "viết"],
            note: "Tính năng và khả năng truy cập có thể khác theo thiết bị, ngôn ngữ, khu vực và gói; luôn kiểm tra câu trả lời.",
            url: "https://gemini.google.com/app",
            reviewedAt: "2026-12-30",
        },
        {
            name: "Google Lens",
            type: "Tìm kiếm bằng hình ảnh",
            taskTypes: ["tìm thông tin qua ảnh", "tìm sản phẩm", "đọc hoặc sao chép chữ trong ảnh"],
            note: "Kết quả là manh mối để tra cứu thêm; tính năng khả dụng tùy thiết bị và khu vực.",
            url: "https://blog.google/products-and-platforms/products/search/google-lens-tips-2025/",
            reviewedAt: "2026-12-30",
        },
    ];

    return { chapters, learningPaths, getTrackLessons, terms, lessons, practiceScenarios, filterPrompts, aiGroups, toolChecklist, toolExamples };
}));
