-- Idempotent placeholder seed data (no invented project names or content)

INSERT INTO site_project (
  id,
  project_name,
  hero_image_url,
  hero_description,
  project_image_url,
  project_title,
  project_description,
  year,
  category,
  team_author
)
VALUES (
  1,
  'BA CHANG LINH NGU LAM',
  '/images/hero.jpg',
  'Tập thể sáng tạo kết hợp thiết kế tối giản, công nghệ hiện đại và các dự án hướng về cộng đồng.',
  '/images/project1.jpg',
  'DỰ ÁN NUÔI EM',
  'Hành trình kết nối yêu thương và mang đến những bữa cơm trưa đầy đủ dinh dưỡng cho trẻ em vùng cao, tiếp thêm động lực để các em vững bước đến trường mỗi ngày.',
  '2026',
  'Cộng Đồng & Giáo Dục',
  'Ba Chàng Lính Ngự Lâm'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO projects (slug, sort_order, image_url, image_position, title, subtitle, description, overview, challenge, solution, highlights, deliverables, year, category, team_author)
VALUES
  (
    'du-an-nuoi-em',
    1,
    '/images/project1.jpg',
    'center 20%',
    'DỰ ÁN NUÔI EM',
    'Kết nối bữa cơm trưa trọn vẹn cho trẻ em vùng cao',
    'Hành trình kết nối yêu thương và mang đến những bữa cơm trưa đầy đủ dinh dưỡng cho trẻ em vùng cao, tiếp thêm động lực để các em vững bước đến trường mỗi ngày.',
    'Dự Án Nuôi Em được nhóm Ba Chàng Lính Ngự Lâm xây dựng nhằm tạo cầu nối minh bạch giữa các nhà hảo tâm và những điểm trường vùng cao còn nhiều thiếu thốn. Thay vì những chiến dịch ngắn hạn, dự án hướng đến mô hình đồng hành bền vững suốt năm học để mỗi em nhỏ đều có bữa trưa ấm nóng ngay tại lớp.',
    'Thách thức lớn nhất khi triển khai các hoạt động thiện nguyện quy mô cộng đồng là giữ được sự minh bạch dữ liệu theo thời gian thực, đồng thời truyền tải câu chuyện chân thực, trang trọng mà không gây cảm giác dàn trải hay khó theo dõi.',
    'Chúng tôi thiết kế nền tảng trình bày theo phong cách Minimal Luxury tập trung tối đa vào hình ảnh nhân vật và số liệu rõ ràng, kết hợp cơ sở dữ liệu PostgreSQL để lưu trữ thông tin dự án, phản hồi kết nối và tiến độ hỗ trợ một cách hệ thống.',
    '[{"label":"MỤC TIÊU BỮA ĂN","value":"1,200+ bữa cơm / tháng"},{"label":"ĐIỂM TRƯỜNG KẾT NỐI","value":"06 điểm trường vùng cao"},{"label":"TỶ LỆ DUY TRÌ LỚP","value":"98% chuyên cần học kỳ"}]'::jsonb,
    '["Định hướng thương hiệu cộng đồng","Thiết kế giao diện Web Editorial","Hệ thống lưu trữ PostgreSQL","Kênh kết nối nhà tài trợ"]'::jsonb,
    '2026',
    'Cộng Đồng & Giáo Dục',
    'Ba Chàng Lính Ngự Lâm'
  ),
  (
    'nocturne-nghe-thuat-pha-che',
    2,
    '/images/project2.jpg',
    'center center',
    'NOCTURNE — NGHỆ THUẬT PHA CHẾ',
    'Trải nghiệm cocktail thủ công trong không gian ánh sáng trầm lắng',
    'Dự án xây dựng trải nghiệm thưởng thức cocktail thủ công tối giản, kết hợp tinh chất thảo mộc tự nhiên, hương hoa hồng khô và nghệ thuật pha chế đương đại trong không gian ánh sáng trầm lắng.',
    'NOCTURNE là dự án định hình ngôn ngữ thị giác và trải nghiệm dịch vụ cho mô hình quầy bar thủ công cao cấp. Lấy cảm hứng từ sự tĩnh lặng về đêm, từng thức uống được chắt lọc từ thảo mộc bản địa, hoa hồng khô và kỹ thuật xử lý nguyên liệu chuẩn xác.',
    'Làm sao để truyền tải được chiều sâu hương vị, ánh sáng pha lê và sự tỉ mỉ của người pha chế lên môi trường số mà vẫn giữ đúng tinh thần tối giản, sang trọng, không phô trương.',
    'Nhóm xây dựng hệ thống nhận diện đơn sắc tương phản cao, kết hợp nhiếp ảnh cận cảnh giàu chiều sâu và giao diện trình bày mạch lạc, giúp thực khách cảm nhận trọn vẹn tinh thần của bộ sưu tập đồ uống trước khi bước vào không gian thật.',
    '[{"label":"BỘ SƯU TẬP","value":"08 Signature Cocktails"},{"label":"NGUYÊN LIỆU","value":"100% Thảo mộc & Hoa tự nhiên"},{"label":"PHONG CÁCH","value":"Minimalist Craft Bar"}]'::jsonb,
    '["Art Direction & Photography","Menu & Brand System","Web Showcase Trực Tuyến","Trải nghiệm đặt bàn & liên hệ"]'::jsonb,
    '2026',
    'F&B & Trải Nghiệm Thương Hiệu',
    'Ba Chàng Lính Ngự Lâm'
  )
ON CONFLICT (sort_order) DO NOTHING;

INSERT INTO team_members (sort_order, photo_label, photo_url, name, role, description, skills)
VALUES
  (1, '[MEMBER 01 PHOTO]', '/images/member1.jpg', 'LÊ NGUYÊN THIỆN', 'Project Lead & Creative Director', 'Người khởi xướng ý tưởng và định hướng hình ảnh cho nhóm Ba Chàng Lính Ngự Lâm. Tập trung xây dựng trải nghiệm tinh giản, rõ ràng để câu chuyện của Dự Án Nuôi Em chạm tới nhiều người hơn.', 'Quản lý dự án · Định hướng sáng tạo · Chiến lược nội dung'),
  (2, '[MEMBER 02 PHOTO]', '/images/member2.jpg', 'LƯƠNG VĂN THỪNG', 'Full-Stack & Database Engineer', 'Phụ trách kiến trúc hệ thống, xây dựng nền tảng web và quản trị cơ sở dữ liệu PostgreSQL, đảm bảo website vận hành mượt mà, minh bạch và sẵn sàng mở rộng lâu dài.', 'Next.js · PostgreSQL · Backend Architecture & Deployment'),
  (3, '[MEMBER 03 PHOTO]', '/images/member3.png', 'BÙI QUỐC VINH', 'UI/UX Designer & Community Coordinator', 'Chịu trách nhiệm thiết kế giao diện Minimal Luxury và kết nối trực tiếp với cộng đồng, đối tác thiện nguyện để lan tỏa những giá trị thiết thực tới các em nhỏ vùng cao.', 'UI/UX Design · Truyền thông cộng đồng · Đối ngoại dự án')
ON CONFLICT (sort_order) DO NOTHING;

INSERT INTO contact_info (id, description, email, phone, location)
VALUES (
  1,
  'Kết nối trực tiếp với nhóm Ba Chàng Lính Ngự Lâm để đồng hành cùng Dự Án Nuôi Em, hợp tác sáng tạo hoặc trao đổi chi tiết về dự án.',
  'contact@bachanglinhngulam.vn',
  '+84 900 000 000',
  'TP. Hồ Chí Minh, Việt Nam'
)
ON CONFLICT (id) DO NOTHING;
