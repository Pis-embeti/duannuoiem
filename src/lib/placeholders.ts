import type { SiteContent } from "./types";

export const PLACEHOLDER_CONTENT: SiteContent = {
  project: {
    id: 1,
    projectName: "BA CHANG LINH NGU LAM",
    heroImageUrl: "/images/hero.jpg",
    heroDescription:
      "Tập thể sáng tạo kết hợp thiết kế tối giản, công nghệ hiện đại và các dự án hướng về cộng đồng.",
    projectImageUrl: "/images/project1.jpg",
    projectTitle: "DỰ ÁN NUÔI EM",
    projectDescription:
      "Hành trình kết nối yêu thương và mang đến những bữa cơm trưa đầy đủ dinh dưỡng cho trẻ em vùng cao, tiếp thêm động lực để các em vững bước đến trường mỗi ngày.",
    year: "2026",
    category: "Cộng Đồng & Giáo Dục",
    teamAuthor: "Ba Chàng Lính Ngự Lâm",
  },
  projects: [
    {
      id: 1,
      slug: "du-an-nuoi-em",
      sortOrder: 1,
      imageUrl: "/images/project1.jpg",
      imagePosition: "center 20%",
      title: "DỰ ÁN NUÔI EM",
      subtitle: "Kết nối bữa cơm trưa trọn vẹn cho trẻ em vùng cao",
      description:
        "Hành trình kết nối yêu thương và mang đến những bữa cơm trưa đầy đủ dinh dưỡng cho trẻ em vùng cao, tiếp thêm động lực để các em vững bước đến trường mỗi ngày.",
      overview:
        "Dự Án Nuôi Em được nhóm Ba Chàng Lính Ngự Lâm xây dựng nhằm tạo cầu nối minh bạch giữa các nhà hảo tâm và những điểm trường vùng cao còn nhiều thiếu thốn. Thay vì những chiến dịch ngắn hạn, dự án hướng đến mô hình đồng hành bền vững suốt năm học để mỗi em nhỏ đều có bữa trưa ấm nóng ngay tại lớp.",
      challenge:
        "Thách thức lớn nhất khi triển khai các hoạt động thiện nguyện quy mô cộng đồng là giữ được sự minh bạch dữ liệu theo thời gian thực, đồng thời truyền tải câu chuyện chân thực, trang trọng mà không gây cảm giác dàn trải hay khó theo dõi.",
      solution:
        "Chúng tôi thiết kế nền tảng trình bày theo phong cách Minimal Luxury tập trung tối đa vào hình ảnh nhân vật và số liệu rõ ràng, kết hợp cơ sở dữ liệu PostgreSQL để lưu trữ thông tin dự án, phản hồi kết nối và tiến độ hỗ trợ một cách hệ thống.",
      highlights: [
        { label: "MỤC TIÊU BỮA ĂN", value: "1,200+ bữa cơm / tháng" },
        { label: "ĐIỂM TRƯỜNG KẾT NỐI", value: "06 điểm trường vùng cao" },
        { label: "TỶ LỆ DUY TRÌ LỚP", value: "98% chuyên cần học kỳ" },
      ],
      deliverables: [
        "Định hướng thương hiệu cộng đồng",
        "Thiết kế giao diện Web Editorial",
        "Hệ thống lưu trữ PostgreSQL",
        "Kênh kết nối nhà tài trợ",
      ],
      year: "2026",
      category: "Cộng Đồng & Giáo Dục",
      teamAuthor: "Ba Chàng Lính Ngự Lâm",
    },
    {
      id: 2,
      slug: "nocturne-nghe-thuat-pha-che",
      sortOrder: 2,
      imageUrl: "/images/project2.jpg",
      imagePosition: "center center",
      title: "NOCTURNE — NGHỆ THUẬT PHA CHẾ",
      subtitle: "Trải nghiệm cocktail thủ công trong không gian ánh sáng trầm lắng",
      description:
        "Dự án xây dựng trải nghiệm thưởng thức cocktail thủ công tối giản, kết hợp tinh chất thảo mộc tự nhiên, hương hoa hồng khô và nghệ thuật pha chế đương đại trong không gian ánh sáng trầm lắng.",
      overview:
        "NOCTURNE là dự án định hình ngôn ngữ thị giác và trải nghiệm dịch vụ cho mô hình quầy bar thủ công cao cấp. Lấy cảm hứng từ sự tĩnh lặng về đêm, từng thức uống được chắt lọc từ thảo mộc bản địa, hoa hồng khô và kỹ thuật xử lý nguyên liệu chuẩn xác.",
      challenge:
        "Làm sao để truyền tải được chiều sâu hương vị, ánh sáng pha lê và sự tỉ mỉ của người pha chế lên môi trường số mà vẫn giữ đúng tinh thần tối giản, sang trọng, không phô trương.",
      solution:
        "Nhóm xây dựng hệ thống nhận diện đơn sắc tương phản cao, kết hợp nhiếp ảnh cận cảnh giàu chiều sâu và giao diện trình bày mạch lạc, giúp thực khách cảm nhận trọn vẹn tinh thần của bộ sưu tập đồ uống trước khi bước vào không gian thật.",
      highlights: [
        { label: "BỘ SƯU TẬP", value: "08 Signature Cocktails" },
        { label: "NGUYÊN LIỆU", value: "100% Thảo mộc & Hoa tự nhiên" },
        { label: "PHONG CÁCH", value: "Minimalist Craft Bar" },
      ],
      deliverables: [
        "Art Direction & Photography",
        "Menu & Brand System",
        "Web Showcase Trực Tuyến",
        "Trải nghiệm đặt bàn & liên hệ",
      ],
      year: "2026",
      category: "F&B & Trải Nghiệm Thương Hiệu",
      teamAuthor: "Ba Chàng Lính Ngự Lâm",
    },
  ],
  members: [
    {
      id: 1,
      sortOrder: 1,
      photoLabel: "[MEMBER 01 PHOTO]",
      photoUrl: "/images/member1.jpg",
      name: "LÊ NGUYÊN THIỆN",
      role: "Project Lead & Creative Director",
      description:
        "Người khởi xướng ý tưởng và định hướng hình ảnh cho nhóm Ba Chàng Lính Ngự Lâm. Tập trung xây dựng trải nghiệm tinh giản, rõ ràng để câu chuyện của Dự Án Nuôi Em chạm tới nhiều người hơn.",
      skills: "Quản lý dự án · Định hướng sáng tạo · Chiến lược nội dung",
    },
    {
      id: 2,
      sortOrder: 2,
      photoLabel: "[MEMBER 02 PHOTO]",
      photoUrl: "/images/member2.jpg",
      name: "LƯƠNG VĂN THỪNG",
      role: "Full-Stack & Database Engineer",
      description:
        "Phụ trách kiến trúc hệ thống, xây dựng nền tảng web và quản trị cơ sở dữ liệu PostgreSQL, đảm bảo website vận hành mượt mà, minh bạch và sẵn sàng mở rộng lâu dài.",
      skills: "Next.js · PostgreSQL · Backend Architecture & Deployment",
    },
    {
      id: 3,
      sortOrder: 3,
      photoLabel: "[MEMBER 03 PHOTO]",
      photoUrl: "/images/member3.png",
      name: "BÙI QUỐC VINH",
      role: "UI/UX Designer & Community Coordinator",
      description:
        "Chịu trách nhiệm thiết kế giao diện Minimal Luxury và kết nối trực tiếp với cộng đồng, đối tác thiện nguyện để lan tỏa những giá trị thiết thực tới các em nhỏ vùng cao.",
      skills: "UI/UX Design · Truyền thông cộng đồng · Đối ngoại dự án",
    },
  ],
  contact: {
    id: 1,
    description:
      "Kết nối trực tiếp với nhóm Ba Chàng Lính Ngự Lâm để đồng hành cùng Dự Án Nuôi Em, hợp tác sáng tạo hoặc trao đổi chi tiết về dự án.",
    email: "contact@bachanglinhngulam.vn",
    phone: "+84 900 000 000",
    location: "TP. Hồ Chí Minh, Việt Nam",
  },
  source: "placeholder",
};
