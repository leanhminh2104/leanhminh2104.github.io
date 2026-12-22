/**
 * ============================================================
 * BLOG DATA STORE — CƠ SỞ DỮ LIỆU ĐIỀU HƯỚNG & BÀI VIẾT
 * ============================================================
 * File này quản lý tập trung:
 * - Thông tin blog (site, tác giả, mạng xã hội)
 * - Toàn bộ danh mục (categories)
 * - Toàn bộ bài viết (posts) kèm đường dẫn, ngày, tags, lượt đọc
 * - Cấu hình quảng cáo & nhà tài trợ (AdSense & Sponsor Banners)
 * 
 * Bất cứ khi nào thêm bài viết mới hoặc chuyên mục mới,
 * chỉ cần khai báo vào đây, toàn bộ Header, Menu, Drawer, Dock,
 * Bộ tìm kiếm và Footer sẽ TỰ ĐỘNG CẬP NHẬT 100%!
 */

window.BLOG_DATA = {
    // 1. Cấu hình trang & tác giả
    site: {
        name: "leanhminh2104",
        title: "leanhminh2104 — Blog",
        tagline: "Chia sẻ về Lập trình, Công nghệ & Cuộc sống",
        author: "Lê Anh Minh",
        github: "https://github.com/leanhminh2104",
        facebook: "https://facebook.com/leanhminh2104",
        email: "contact@leanhminh.dev",
        logo: "assets/images/logo/logo.svg",
        year: 2026
    },

    // 1.1 Cấu hình thông tin tác giả tập trung (Dùng chung cho toàn bộ bài viết)
    author: {
        name: "Lê Anh Minh",
        role: "Full-Stack & System Lead",
        bio: "Chia sẻ kiến thức lập trình Laravel, tối ưu hóa hệ thống và các thủ thuật công nghệ thực chiến hữu ích.",
        avatar: "assets/images/avatar.gif",
        verified: true,
        online: true,
        techChips: ["Laravel", "Vue/React", "DevOps"],
        github: "https://github.com/leanhminh2104",
        facebook: "https://facebook.com/leanhminh2104",
        email: "contact@leanhminh.dev"
    },

    // 2. Danh mục chuyên mục (Tự động sinh menu PC, Mobile & Filter)
    categories: [
        {
            id: "all",
            name: "Tất cả",
            slug: "",
            path: "",
            icon: "fa-border-all",
            color: "var(--primary)",
            desc: "Toàn bộ bài viết mới nhất trên blog"
        },
        {
            id: "tech",
            name: "Công nghệ",
            slug: "tech",
            path: "tech/",
            icon: "fa-code",
            color: "#38bdf8",
            desc: "Laravel, PHP, JavaScript, DevOps & Kiến trúc hệ thống"
        },
        {
            id: "life",
            name: "Cuộc sống",
            slug: "life",
            path: "life/",
            icon: "fa-heart",
            color: "#34d399",
            desc: "Tâm sự nghề Dev, quản lý năng lượng & cân bằng cuộc sống"
        }
    ],

    // 3. Cơ sở dữ liệu bài viết (Tự động cấp dữ liệu cho Search, Menu, Danh sách, Gợi ý)
    posts: [
        {
            id: "nang-locket-gold-shadowrocket",
            title: "Nâng Locket Gold Bằng Shadowrocket Miễn Phí: Hướng Dẫn 7 Bước Kèm DNS Chống Thu Hồi 💛",
            slug: "nang-locket-gold-shadowrocket",
            category: "tech",
            categoryName: "Công nghệ",
            path: "tech/nang-locket-gold-shadowrocket/",
            date: "2026-11-01",
            formattedDate: "Hôm nay",
            excerpt: "Hướng dẫn mở khóa Locket Gold bằng Shadowrocket: cài 1-click, bật giải mã HTTPS, tin cậy chứng chỉ và giữ Gold vĩnh viễn với DNS chống thu hồi.",
            tags: ["Locket Gold", "Shadowrocket", "iOS", "Thủ thuật", "Miễn phí"],
            isNew: true,
            icon: "fa-rocket",
            cover: "tech/nang-locket-gold-shadowrocket/images/banner-cover.jpg"
        },
        {
            id: "nang-locket-gold-dns",
            title: "Nâng Cấp Locket Gold Qua DNS Giá Rẻ: Đổi Theme, Icon, Up Video & Full Chú Thích 💛",
            slug: "nang-locket-gold-dns",
            category: "tech",
            categoryName: "Công nghệ",
            path: "tech/nang-locket-gold-dns/",
            date: "2026-10-13",
            formattedDate: "Vừa xong",
            excerpt: "Sở hữu Locket Gold VIP qua DNS Profile chỉ từ 99k/năm hoặc 199k vĩnh viễn. Đổi theme, icon, quay video 30s âm thanh, up từ thư viện và mở full kho chú thích Wordsmith.",
            tags: ["Locket Gold", "DNS Profile", "iOS Mod", "Thủ thuật", "Giá rẻ"],
            isNew: false,
            icon: "fa-heart",
            cover: "tech/nang-locket-gold-dns/images/banner-cover.jpg"
        },
        {
            id: "huong-dan-roi-nhom-gia-dinh-google-family",
            title: "Hướng Dẫn Rời Nhóm Gia Đình & Xóa Nhóm Google Family Chi Tiết 👨‍👩‍👧‍👦",
            slug: "huong-dan-roi-nhom-gia-dinh-google-family",
            category: "tech",
            categoryName: "Công nghệ",
            path: "tech/huong-dan-roi-nhom-gia-dinh-google-family/",
            date: "2026-10-13",
            formattedDate: "Hôm nay",
            excerpt: "Hướng dẫn chi tiết cách rời nhóm gia đình hoặc xóa nhóm Google Family hoàn toàn qua link myaccount.google.com/family/details. Đầy đủ cho thành viên và chủ nhóm.",
            tags: ["Google Family", "YouTube Premium", "Google Account", "Thủ thuật"],
            isNew: false,
            icon: "fa-users",
            cover: "tech/huong-dan-roi-nhom-gia-dinh-google-family/images/banner-cover.jpg"
        },
        {
            id: "viettel-yt150-yt200-youtube-premium",
            title: "Gói Cước Viettel YT150 & YT200: Tặng YouTube Premium Chính Chủ Kèm 120GB Data 5G 🚀",
            slug: "viettel-yt150-yt200-youtube-premium",
            category: "tech",
            categoryName: "Công nghệ",
            path: "tech/viettel-yt150-yt200-youtube-premium/",
            date: "2026-10-12",
            formattedDate: "Hôm qua",
            readTime: "6 phút",
            excerpt: "Viettel bắt tay Google ra mắt bộ đôi gói cước 5G YT150 và YT200 tích hợp YouTube Premium chính chủ cùng 120GB data tốc độ cao. Cú pháp đăng ký 191 và mẹo share cước cực đỉnh.",
            tags: ["Viettel 5G", "YouTube Premium", "YT150 & YT200", "Gói cước", "Thủ thuật"],
            isNew: false,
            icon: "fa-brands fa-youtube",
            cover: "tech/viettel-yt150-yt200-youtube-premium/images/banner-cover.jpg"
        },
        {
            id: "gemini-pro-18-thang-jio",
            title: "Gemini Pro 18 Tháng Giá Sốc 45K — Trọn Bộ Đặc Quyền Google One Pro 🤖",
            slug: "gemini-pro-18-thang-jio",
            category: "tech",
            categoryName: "Công nghệ",
            path: "tech/gemini-pro-18-thang-jio/",
            date: "2026-09-29",
            formattedDate: "2 tuần trước",
            readTime: "5 phút",
            excerpt: "Sở hữu trọn bộ Google One AI Pro 18 tháng chỉ 45.000₫. Nhận ngay Gemini Advanced, bộ nhớ đám mây, Google Photos Magic Editor và tặng kèm YouTube Premium Lite.",
            tags: ["Google One Pro", "Gemini Advanced", "YouTube Premium Lite", "Giá rẻ", "Deal hot"],
            isNew: false,
            icon: "fa-robot",
            cover: "tech/gemini-pro-18-thang-jio/images/banner-cover.jpg"
        },
        {
            id: "co-che-duy-tri-youtube-premium-va-fix-loi-family",
            title: "Cơ Chế Duy Trì Gói YouTube Premium & Hướng Dẫn Sửa Lỗi Gia Đình Google Family",
            slug: "co-che-duy-tri-youtube-premium-va-fix-loi-family",
            category: "tech",
            categoryName: "Công nghệ",
            path: "tech/co-che-duy-tri-youtube-premium-va-fix-loi-family/",
            date: "2026-09-28",
            formattedDate: "2 tuần trước",
            readTime: "6 phút",
            excerpt: "Nắm rõ cơ chế luân chuyển nhóm YouTube Premium tránh quét Household và cách fix triệt để lỗi không cùng quốc gia, không nhận được lời mời Family.",
            tags: ["YouTube Premium", "Google Family", "Thủ thuật", "Fix lỗi", "Google Payments"],
            isNew: false,
            icon: "fa-brands fa-youtube",
            cover: "tech/co-che-duy-tri-youtube-premium-va-fix-loi-family/images/banner-cover.jpg"
        },
        {
            id: "cau-hinh-thong-bao-acb-email",
            title: "Hướng Dẫn Cấu Hình Thông Báo Biến Động Số Dư ACB Về Email & API Ngân Hàng",
            slug: "cau-hinh-thong-bao-acb-email",
            category: "tech",
            categoryName: "Công nghệ",
            path: "tech/cau-hinh-thong-bao-acb-email/",
            date: "2026-03-26",
            formattedDate: "6 tháng trước",
            readTime: "7 phút",
            excerpt: "Từng bước thiết lập nhận thông báo biến động số dư ACB ONE về Gmail và kết nối webhook xử lý nạp tiền tự động 24/7.",
            tags: ["ACB", "Banking API", "Gmail", "Webhook", "Automation"],
            isNew: false,
            icon: "fa-mobile-screen-button",
            cover: "tech/cau-hinh-thong-bao-acb-email/images/banner-cover.jpg"
        },
        {
            id: "lay-app-password-google",
            title: "Hướng Dẫn Lấy App Password (Mật Khẩu Ứng Dụng) Google Cho Developer",
            slug: "lay-app-password-google",
            category: "tech",
            categoryName: "Công nghệ",
            path: "tech/lay-app-password-google/",
            date: "2026-03-25",
            formattedDate: "6 tháng trước",
            readTime: "5 phút",
            excerpt: "Cách tạo App Password 16 ký tự của Gmail để gửi nhận email qua SMTP/IMAP trong Laravel, WordPress, NodeJS.",
            tags: ["Google", "App Password", "SMTP", "Security", "Gmail"],
            isNew: false,
            icon: "fa-key",
            cover: "tech/lay-app-password-google/images/banner-cover.jpg"
        },
        {
            id: "laravel-tips",
            title: "10 Laravel Tips & Tricks Giúp Tối Ưu Code Của Bạn",
            slug: "laravel-tips",
            category: "tech",
            categoryName: "Công nghệ",
            path: "tech/laravel-tips/",
            date: "2026-03-24",
            formattedDate: "6 tháng trước",
            readTime: "5 phút",
            excerpt: "Tổng hợp 10 mẹo hữu ích trong Laravel giúp code gọn gàng hơn, tối ưu query database và tăng hiệu suất ứng dụng PHP trong thực tế.",
            tags: ["Laravel", "PHP", "Performance", "Tips"],
            isNew: false,
            icon: "fa-bolt",
            cover: "tech/laravel-tips/images/banner-cover.jpg"
        },
        {
            id: "cuoc-song-dev",
            title: "Một Ngày Của Developer: Cân Bằng Giữa Code Và Cuộc Sống",
            slug: "cuoc-song-dev",
            category: "life",
            categoryName: "Cuộc sống",
            path: "life/cuoc-song-dev/",
            date: "2026-03-20",
            formattedDate: "6 tháng trước",
            readTime: "4 phút",
            excerpt: "Chia sẻ chân thực về hành trình làm dev, cách quản lý năng lượng, phòng tránh burnout và nuôi dưỡng niềm vui lập trình dài hạn.",
            tags: ["Life", "Developer", "Mindset", "Health"],
            isNew: false,
            icon: "fa-coffee",
            cover: "life/cuoc-song-dev/images/banner-cover.jpg"
        }
    ],

    // 4. TRUNG TÂM QUẢN LÝ QUẢNG CÁO & AFFILIATE TẬP TRUNG (ALL-IN-ONE ADS ENGINE)
    // Chỉ cần khai báo tại đây, toàn bộ bài viết, chuyên mục & trang chủ TỰ ĐỘNG nhận diện 100%!
    ads: {
        enabled: true,                  // Công tắc tổng: tắt là tắt toàn bộ quảng cáo/popup/banner bên
        autoInjectInArticles: true,     // Tự động chèn quảng cáo vào mọi bài viết (cuối bài & sidebar) nếu bài chưa gắn thẻ

        // ============================================================
        // BẬT/TẮT THEO NỀN TẢNG: bật nền tảng nào thì chỉ nền tảng đó
        // được hiện ở popup, sidebar, giữa/cuối bài và feed.
        // Hiện tại chỉ TikTok affiliate có link thật nên chỉ bật TikTok.
        // Shopee: điền link affiliate thật vào banner shopee-* rồi mới bật.
        // Google Ads: điền publisherId + adSlot vào banner adsense-* rồi mới bật.
        // Sponsor: các dịch vụ của chính admin (Locket, YouTube Premium...).
        // ============================================================
        platforms: {
            tiktok:  { enabled: true },
            shopee:  { enabled: false },
            adsense: { enabled: false, publisherId: "" }, // ví dụ: "ca-pub-1234567890123456"
            sponsor: { enabled: true }
        },
        
        // Cấu hình Popup Quảng Cáo Nổi (Floating Popup Ad)
        popup: {
            enabled: true,              // Bật/Tắt hiển thị popup nổi (true / false)
            intervalMinutes: 30,        // 30 phút hiển thị 1 lần (lưu trữ theo LocalStorage)
            delaySeconds: 8,            // Xuất hiện sau khi người dùng vào trang 8 giây, tránh che nội dung ngay khi vừa mở
            bannerId: null, // null = popup xoay vòng ngẫu nhiên các sản phẩm affiliate có slot "popup" (nhiều link càng tốt)
            forceRedirect: false,       // Nút đóng/bỏ qua/backdrop chỉ đóng popup; chỉ CTA mới mở link affiliate
            redirectUrl: ""             // Để trống: CTA dùng link của banner tiktok-ao-khoac-gio
        },

        // ============================================================
        // CẤU HÌNH BANNER DỌC 2 BÊN HÔNG (SKYSCRAPER SIDE ADS)
        // Admin tự làm ảnh rồi khai báo danh sách tại đây:
        // - Tự động random ảnh khi vào trang
        // - Tự động đổi ảnh (xoay tua) sau số giây định sẵn (rotateSeconds)
        // - Dễ dàng thêm, sửa, xoá ảnh & đường dẫn tuỳ ý
        // ============================================================
        sideBanners: {
            enabled: true,               // Bật/Tắt banner 2 bên (true / false)
            rotateSeconds: 8,            // Số giây tự động đổi banner (vd: 5s, 8s, 10s...)
            randomizeOnLoad: true,        // Random ảnh ngẫu nhiên ngay khi vừa load trang
            allowDismiss: true,           // Cho phép người dùng bấm [x] để đóng
            reappearSeconds: 45,          // Khi bấm [x], ẩn tạm thời rồi tự hiện lại sau 45s (F5 tải lại trang là hiện ngay lập tức)
            pauseOnHover: true,           // Rê chuột vào sẽ tạm dừng đổi để người xem kịp đọc/bấm
            items: [
                {
                    id: "side-viettel-yt",
                    title: "Gói Cước Viettel YT150 & YT200 Tặng YouTube Premium",
                    badge: "Viettel 5G",
                    imageUrl: "assets/images/banners/side/side-viettel-yt.jpg",
                    link: "tech/viettel-yt150-yt200-youtube-premium/",
                    alt: "Gói Viettel YT150 YT200 YouTube Premium"
                },
                {
                    id: "side-gemini-ai",
                    title: "Google One AI Pro 18 Tháng Giá 45K",
                    badge: "AI Pro 45K",
                    imageUrl: "assets/images/banners/side/side-gemini-ai.jpg",
                    link: "tech/gemini-pro-18-thang-jio/",
                    alt: "Google One AI Pro 18 Tháng"
                },
                {
                    id: "side-yt-family",
                    title: "YouTube Premium & Fix Lỗi Family 24/7",
                    badge: "Family VIP",
                    imageUrl: "assets/images/banners/side/side-yt-family.jpg",
                    link: "tech/co-che-duy-tri-youtube-premium-va-fix-loi-family/",
                    alt: "YouTube Premium Fix Lỗi Family"
                }
            ]
        },
        
        // Danh sách ưu đãi & đề xuất dịch vụ chuẩn xác theo hệ sinh thái công nghệ
        banners: [
            // -1. DỊCH VỤ NÂNG CẤP LOCKET GOLD QUA DNS PROFILE
            {
                id: "service-locket-gold-dns",
                platform: "sponsor",
                slot: ["article-mid", "article-bottom", "sidebar", "feed"],
                badge: "Hot Deal 💛",
                title: "Nâng Cấp Locket Gold Qua DNS VIP",
                desc: "Đổi theme, icon độc quyền, quay video 30s âm thanh, up video thư viện và mở khóa full kho chú thích Wordsmith.",
                price: "Chỉ từ 99.000₫",
                ctaText: "Khám Phá Ngay",
                link: "tech/nang-locket-gold-dns/",
                icon: "fa-heart",
                accentColor: "#f59e0b",
                tags: ["locket", "locket gold", "ios", "dns", "tech", "entertainment"]
            },
            // 0. DỊCH VỤ THU MUA LINK & NÂNG CẤP YOUTUBE PREMIUM CHÍNH CHỦ VIETTEL (Admin trực tiếp hỗ trợ)
            {
                id: "service-viettel-youtube-premium",
                platform: "sponsor",
                slot: ["article-mid", "article-bottom", "sidebar", "feed"],
                badge: "Admin Hỗ Trợ 24/7",
                title: "Thu Mua Link & Nâng Cấp YouTube Premium Chính Chủ Viettel",
                desc: "Admin nhận thu mua lại link kích hoạt gói YT150/YT200 giá tốt. Hỗ trợ trung gian uy tín, nâng YouTube Premium chính chủ 100% không vào nhóm Family.",
                price: "Chiết khấu cao · Hỗ trợ 24/7",
                ctaText: "Nhắn Tin Cho Admin Ngay",
                link: "https://facebook.com/leanhminh2104", // Admin có thể đổi link Zalo/Telegram/Facebook tại đây
                icon: "fa-brands fa-youtube",
                accentColor: "#ef4444",
                tags: ["viettel", "youtube", "premium", "5g", "yt150", "yt200"]
            },
            // 1. DỊCH VỤ YOUTUBE PREMIUM & GOOGLE FAMILY (Rất liên quan đến các bài viết Google & giải trí)
            {
                id: "service-youtube-family",
                platform: "sponsor",
                slot: ["article-mid", "article-bottom", "sidebar"],
                badge: "Ưu Đãi Hot",
                title: "Gói YouTube Premium Chính Chủ & Hỗ Trợ Nhóm Gia Đình",
                desc: "Xem video không quảng cáo, nghe nhạc tắt màn hình, xử lý triệt để lỗi không cùng quốc gia và bảo hành 24/7.",
                price: "Từ 25.000₫/tháng",
                ctaText: "Xem Chi Tiết & Hỗ Trợ",
                link: "tech/co-che-duy-tri-youtube-premium-va-fix-loi-family/",
                icon: "fa-brands fa-youtube",
                accentColor: "#ef4444",
                tags: ["youtube", "google", "tech", "entertainment"]
            },
            // 2. DỊCH VỤ CAPCUT PRO & CANVA PRO (Công cụ đồ họa & video AI hot nhất)
            {
                id: "service-capcut-canva",
                active: false, // Tắt tạm: link liên hệ đang là zalo.me trang chủ, chưa phải link thật
                platform: "sponsor",
                slot: ["article-mid", "sidebar", "article-bottom"],
                badge: "Công Cụ AI Hot",
                title: "Tài Khoản CapCut Pro & Canva Pro Bản Quyền",
                desc: "Mở khóa toàn bộ template VIP, hiệu ứng AI thông minh, xóa phông 1 chạm và xuất video 4K 60fps siêu nét.",
                price: "Chỉ từ 45.000₫",
                ctaText: "Nhận Ưu Đãi Ngay",
                link: "https://zalo.me/", // Hoặc kênh liên hệ của Admin
                icon: "fa-wand-magic-sparkles",
                accentColor: "#c084fc",
                tags: ["ai", "video", "design", "tech"]
            },
            // 3. ĐẶC QUYỀN GEMINI ADVANCED & GOOGLE ONE 18 THÁNG
            {
                id: "service-gemini-pro",
                platform: "sponsor",
                slot: ["feed", "sidebar", "article-bottom"],
                badge: "Deal Độc Quyền",
                title: "Gemini Advanced 18 Tháng — Trọn Bộ Đặc Quyền Google One Pro",
                desc: "Bộ nhớ đám mây 2TB, context 1.000.000 tokens, tạo ảnh Imagen 3 không giới hạn và tặng kèm YouTube Premium Lite.",
                price: "45.000₫ / 18 tháng",
                ctaText: "Khám Phá Ngay",
                link: "tech/gemini-pro-18-thang-jio/",
                icon: "fa-robot",
                accentColor: "#a855f7",
                tags: ["google", "ai", "gemini", "tech"]
            },
            // 4. TIẾP THỊ LIÊN KẾT TIKTOK SHOP (link affiliate đang hoạt động)
            {
                id: "tiktok-ao-khoac-gio",
                platform: "tiktok",
                slot: ["popup", "sidebar", "article-bottom", "feed"],
                badge: "Quảng cáo · TikTok Shop",
                title: "Áo Khoác Gió Nam Nữ 2 Mặt Chống Nước MANU GOLD",
                desc: "Áo khoác dù 2 mặt, chất liệu gió tráng bạc chống nước, túi có khóa kéo. Bấm để xem giá và ưu đãi hiện tại trên TikTok Shop.",
                ctaText: "Mua Trên TikTok Shop",
                link: "https://vt.tiktok.com/ZS9fX5HY5rc6E-xGQkf/",
                icon: "fa-tiktok",
                accentColor: "#c084fc",
                tags: ["tiktok", "ao khoac", "thoi trang", "shopping"]
            },
            {
                id: "tiktok-gia-do-man-hinh",
                platform: "tiktok",
                slot: ["popup", "sidebar", "article-bottom", "feed"],
                badge: "Quảng cáo · TikTok Shop",
                title: "Giá Đỡ Màn Hình & Laptop Gắn Bàn NB F80 + FP2 (17–30 Inch)",
                desc: "Arm màn hình gắn bàn cho màn 17–30 inch kèm khay laptop FP2, shop Bảo Minh Hà Nội. Bấm để xem giá hiện tại trên TikTok Shop.",
                price: "549.050₫",
                originalPrice: "800.000₫",
                discount: "-31%",
                ctaText: "Mua Trên TikTok Shop",
                link: "https://vt.tiktok.com/ZS9askgattDoK-HrGr7/",
                icon: "fa-tiktok",
                accentColor: "#c084fc",
                tags: ["tiktok", "gia do man hinh", "laptop", "setup", "shopping"]
            },
            // 5. TIẾP THỊ LIÊN KẾT SHOPEE (mẫu: điền link affiliate thật + giá thật,
            //    rồi bật platforms.shopee.enabled ở trên thì mới hiện)
            {
                id: "shopee-keychron",
                platform: "shopee",
                slot: ["popup", "sidebar", "article-bottom", "feed"],
                badge: "Quảng cáo · Shopee",
                title: "Bàn Phím Cơ Không Dây Keychron K2 Pro QMK/VIA",
                desc: "Layout 75%, Switch Gateron Pro hot-swap, gõ êm mượt tối ưu cho Developer & Content Creator.",
                ctaText: "Săn Deal Trên Shopee",
                link: "https://shopee.vn/", // TODO: thay bằng link affiliate Shopee thật
                icon: "fa-bag-shopping",
                accentColor: "#ee4d2d"
            },
            // 6. GOOGLE ADSENSE (mẫu: điền publisherId ở platforms.adsense
            //    và adSlot ở đây, rồi bật platforms.adsense.enabled thì mới hiện)
            {
                id: "adsense-main",
                platform: "adsense",
                slot: ["sidebar", "article-bottom"],
                badge: "Quảng cáo Google",
                adSlot: "" // TODO: điền mã slot quảng cáo AdSense
            }
        ]
    },

    // 5. Cấu hình Bình luận Giscus (GitHub Discussions)
    comments: {
        enabled: true,
        repo: "leanhminh2104/leanhminh2104.github.io",
        repoId: "R_kgDOPJsGaQ",
        category: "General",
        categoryId: "", // Tự động nhận diện sau khi cài Giscus App
        mapping: "pathname",
        theme: "dark_dimmed",
        lang: "vi"
    }
};
