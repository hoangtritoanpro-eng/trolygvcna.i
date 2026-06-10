export const SECTIONS = [
  { 
    id: 'plan', 
    label: 'Kế hoạch chủ nhiệm',
    prompt: `Dựa vào thông tin lớp học đã cung cấp, hãy lập một "Kế hoạch chủ nhiệm đầu năm" mang tính chiến lược nhưng cực kỳ thực tế. Yêu cầu chi tiết:
- Đề ra 3-5 Mục tiêu trọng tâm của cả năm học (về học tập, nề nếp, kỹ năng).
- Đề ra Mục tiêu cụ thể cho Học kỳ 1.
- Thiết lập Mục tiêu ngắn hạn và chi tiết cho Tháng đầu tiên nhận lớp.
- Liệt kê 3 Hoạt động trọng tâm cần triển khai ngay để tạo đà cho lớp.
Trình bày dưới dạng danh sách rõ ràng, ngôn từ mạnh mẽ, dứt khoát.`
  },
  { 
    id: 'first_meeting', 
    label: 'Gặp mặt đầu tiên',
    prompt: `Hãy soạn kịch bản chi tiết cho buổi sinh hoạt lớp đầu tiên (Gặp mặt đầu năm). Yêu cầu:
- Viết lời giới thiệu bản thân của GVCN: Thân thiện, uy quyền nhưng gần gũi, tạo sự an tâm.
- Gợi ý 2 Trò chơi làm quen (Ice-breaker) ngắn gọn (5-10 phút), dễ tổ chức trong không gian phòng học để phá băng.
- Đưa ra 3 bí quyết giúp GVCN tạo ấn tượng sâu sắc ngay ngày đầu.
- Viết một thông điệp/câu chuyện ngắn gọn cuối buổi để truyền động lực cho học sinh trong cả năm học.`
  },
  { 
    id: 'rules', 
    label: 'Nội quy lớp học',
    prompt: `Hãy thiết kế một bản "Nội quy lớp học" theo phương pháp kỷ luật tích cực (Positive Discipline). Yêu cầu:
- Nội dung: Ngắn gọn, dễ nhớ (tối đa 5-7 điều), sử dụng ngôn ngữ khẳng định (VD: "Chúng ta tôn trọng..." thay vì "Cấm...").
- Tiêu chí: Đảm bảo tính văn minh, thúc đẩy sự tự giác.
- Gợi ý hình thức Thưởng & Động viên khi học sinh làm tốt (vượt ra ngoài điểm số).
- Cung cấp một kịch bản ngắn (3 bước) hướng dẫn GVCN cách tổ chức để chính học sinh cùng tham gia xây dựng và ký cam kết nội quy này.`
  },
  { 
    id: 'student_profiles', 
    label: 'Hồ sơ học sinh',
    prompt: `Hãy thiết kế hệ thống biểu mẫu để thu thập "Hồ sơ học sinh" đầu năm. Yêu cầu tạo cấu trúc cho 4 loại phiếu khảo sát (trình bày rõ các câu hỏi cần có trong phiếu):
1. Phiếu thông tin cá nhân cơ bản và hoàn cảnh gia đình (tinh tế, không gây gượng ép).
2. Phiếu khảo sát sở thích, đam mê và năng lực đặc thù.
3. Phiếu xác định phong cách học tập.
4. Phiếu thiết lập mục tiêu cá nhân của học sinh trong năm học này.
Đảm bảo các câu hỏi mang tính tâm lý học, giúp giáo viên đọc vị được học sinh.`
  },
  { 
    id: 'student_analysis', 
    label: 'Phân tích học sinh',
    prompt: `Với tư cách là chuyên gia tâm lý học đường, hãy đưa ra một khung (framework) hướng dẫn GVCN cách phân tích hồ sơ học sinh. Yêu cầu:
- Đưa ra 4 nhóm phân loại học sinh cơ bản trong lớp (VD: Nhóm thủ lĩnh, Nhóm trầm mặc, Nhóm cần hỗ trợ học thuật, Nhóm năng khiếu).
- Nêu các dấu hiệu dự đoán học sinh có nguy cơ mất động lực hoặc cần hỗ trợ tâm lý.
- Đề xuất 3 biện pháp giáo dục/can thiệp sớm tương ứng cho các nhóm học sinh yếu thế hoặc cá biệt.`
  },
  { 
    id: 'parent_meeting', 
    label: 'Họp phụ huynh',
    prompt: `Hãy soạn thảo kịch bản buổi "Họp phụ huynh đầu năm". RÀNG BUỘC QUAN TRỌNG: Buổi họp phải được tổ chức theo hình thức THẢO LUẬN NHÓM TẬP THỂ (Group Discussions) giữa các phụ huynh, tránh lối đọc báo cáo một chiều. Yêu cầu:
- Kịch bản chi tiết từng phần (Phá băng, Thảo luận nhóm, Báo cáo, Đúc kết).
- Khung sườn (Outline) cho Slide trình chiếu.
- Dàn ý Bài phát biểu khai mạc của GVCN (Truyền cảm hứng, nhấn mạnh sự đồng hành).
- Liệt kê 5 câu hỏi/tình huống Q&A thường gặp từ phụ huynh và cách GVCN đáp lời khéo léo.`
  },
  { 
    id: 'class_culture', 
    label: 'Văn hóa lớp học',
    prompt: `Hãy lên ý tưởng xây dựng "Văn hóa lớp học" đặc trưng để tạo khối gắn kết. Yêu cầu:
- Gợi ý 5 câu Khẩu hiệu (Slogan) lớp học ngắn gọn, hiện đại.
- Thiết kế ý tưởng cho "Góc vinh danh" trên bảng tin lớp.
- Đề xuất quy trình tổ chức Sinh nhật hàng tháng và 1 "Thử thách tích cực" cho mỗi tuần (Weekly Challenge).
- Xây dựng cơ chế "Bảng điểm tích cực/Ngân hàng điểm" để thi đua nhẹ nhàng, không áp lực.`
  },
  { 
    id: 'ai_assistant', 
    label: 'AI hỗ trợ GVCN',
    prompt: `Hãy đóng vai AI trợ lý và cung cấp các bộ khung (Template) công việc hành chính giúp GVCN tiết kiệm thời gian:
1. 3 mẫu Lời nhận xét học sinh (Cho nhóm xuất sắc, nhóm tiến bộ, và nhóm cần cố gắng - dùng ngôn từ khích lệ).
2. 2 mẫu Thông báo gửi nhóm Zalo phụ huynh (Thông báo đóng học phí/kế hoạch sự kiện).
3. 3 nội dung vinh danh sáng tạo để in lên Giấy khen (VD: "Đại sứ thân thiện", "Ngôi sao nỗ lực").
4. Mẫu bảng Checklist theo dõi tiến độ công việc hàng tuần của GVCN.`
  },
  { 
    id: 'parent_meeting_review', 
    label: 'Họp phụ huynh Sơ kết / Tổng kết',
    prompt: `Hãy soạn thảo kịch bản buổi "Họp phụ huynh Sơ kết Học kỳ 1 / Tổng kết cuối năm". RÀNG BUỘC QUAN TRỌNG: Phải đổi mới hình thức họp, xóa bỏ kiểu đọc báo cáo điểm số khô khan, chuyển sang định hướng "Tôn vinh sự tiến bộ và Gắn kết gia đình". Yêu cầu:
- Gợi ý 2 hình thức tổ chức sáng tạo (VD: Học sinh làm MC/chủ trì báo cáo - Student-led conference; hoặc Mô hình "Trạm tự hào" trưng bày sản phẩm của học sinh).
- Kịch bản 4 phần chi tiết: 
  1. Nhìn lại hành trình (Khơi gợi cảm xúc).
  2. Ghi nhận & Tự hào (Cách vinh danh MỌI học sinh dựa trên thế mạnh riêng/trí thông minh đa giá trị, không chỉ vinh danh điểm số).
  3. Trao đổi chuyên môn (Áp dụng nguyên tắc "Bánh mì kẹp thịt" / Sandwich Feedback để nói về các điểm cần khắc phục).
  4. Định hướng chặng đường tiếp theo.
- Soạn dàn ý bài phát biểu của GVCN: Ngắn gọn, chạm đến cảm xúc, nhấn mạnh sự đồng hành của cha mẹ.
- Cung cấp 3 kịch bản/mẫu câu khéo léo dành riêng cho GVCN khi phải trao đổi riêng với phụ huynh về những học sinh có kết quả học tập đi xuống hoặc vi phạm kỷ luật, đảm bảo phụ huynh không tức giận và học sinh không bị bạo hành tinh thần khi về nhà.`
  }
];

export const generateHomeroomDocs = async (apiKey, model, classInfo, selectedModules) => {
  const selectedSectionsData = SECTIONS.filter(s => selectedModules.includes(s.id));
  
  const systemPrompt = `Bạn là một Giáo viên chủ nhiệm xuất sắc với 20 năm kinh nghiệm, đồng thời là chuyên gia tâm lý học đường. Văn phong của bạn chuyên nghiệp, thấu cảm, truyền cảm hứng và mang tính thực tiễn cao, phù hợp với môi trường giáo dục Việt Nam. Dưới đây là thông tin lớp học:

- Khối lớp: ${classInfo.grade}
- Sĩ số: ${classInfo.size}
- Đặc điểm: ${classInfo.school} - ${classInfo.characteristics || 'Không có'}
- Mục tiêu/Lưu ý thêm: ${classInfo.goals || 'Không có'}`;

  const prompts = selectedSectionsData.map((section, index) => {
    return `### ${index + 1}. ${section.label}\n${section.prompt}`;
  }).join('\n\n');

  const finalPrompt = `Vui lòng sinh ra các mục tài liệu sau đây dựa trên thông tin lớp học đã cung cấp và sử dụng định dạng Markdown chuẩn có tiêu đề phân cấp rõ ràng (dùng #, ##, ###) để dễ đọc. KHÔNG tạo những phần tôi không yêu cầu, chỉ tập trung vào các nội dung sau:\n\n${prompts}`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
  
  const payload = {
    systemInstruction: {
      parts: [{ text: systemPrompt }]
    },
    contents: [
      { parts: [{ text: finalPrompt }] }
    ]
  };

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    const err = await response.json();
    throw new Error(err.error?.message || "Lỗi khi gọi Gemini API");
  }

  const result = await response.json();
  const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
  
  if (!text) throw new Error("API return empty text");
  return text;
};
