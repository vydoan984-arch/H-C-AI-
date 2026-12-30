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

    return { learningPaths, getTrackLessons };
}));
