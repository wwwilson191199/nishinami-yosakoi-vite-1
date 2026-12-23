export const BOOKING_TIERS = [
  {
    id: 'festival',
    eventValue: 'Festival / Cultural Event',
    badge: { en: 'Flagship Scale', vi: 'Quy mô Lễ hội' },
    title: { en: 'Festival & Main Stage', vi: 'Lễ hội & Sân khấu lớn' },
    items: {
      en: [
        '24–50+ dancers in full era attire',
        '1–2 giant Ōbata flags & live MC',
        'Choice of Hạc trên lưng rùa or Japanese repertoire'
      ],
      vi: [
        '24–50+ thành viên trang phục diễn đầy đủ',
        '1–2 đại kỳ Ōbata & MC khuấy động trực tiếp',
        'Lựa chọn Hạc trên lưng rùa hoặc bài bản quyền Nhật'
      ]
    }
  },
  {
    id: 'parade',
    eventValue: 'Street Parade / Outdoor Matsuri',
    badge: { en: 'Outdoor Avenue', vi: 'Ngoài trời' },
    title: { en: 'Parade & Matsuri', vi: 'Diễu hành & Matsuri' },
    items: {
      en: [
        'Dynamic advancing street columns',
        'High-energy crowd chants & photo moments',
        'Ideal for pedestrian zones & cultural fairs'
      ],
      vi: [
        'Đội hình diễu hành tiến bước sôi động',
        'Khuấy động không khí lễ hội & chụp ảnh giao lưu',
        'Phù hợp phố đi bộ, lễ hội văn hóa ngoài trời'
      ]
    }
  },
  {
    id: 'corporate',
    eventValue: 'Corporate Gala / Brand Launch',
    badge: { en: 'Indoor / VIP', vi: 'Sự kiện & Gala' },
    title: { en: 'Corporate & Diplomatic', vi: 'Doanh nghiệp & Ngoại giao' },
    items: {
      en: [
        '8–20 dancers tailored to ballroom stage',
        'Ceiling-safe fan & naruko choreography',
        'Punctual soundcheck & bilingual coordination'
      ],
      vi: [
        '8–20 vũ công tối ưu diện tích sân khấu khách sạn',
        'Đạo cụ quạt & Naruko an toàn với trần khán phòng',
        'Tổng duyệt đúng giờ, làm việc chuyên nghiệp'
      ]
    }
  },
  {
    id: 'workshop',
    eventValue: 'School Exchange / Yosakoi Workshop',
    badge: { en: 'Interactive', vi: 'Tương tác' },
    title: { en: 'Campus & Workshop', vi: 'Trường học & Workshop' },
    items: {
      en: [
        'Showcase + hands-on Yosakoi intro',
        'Loaner naruko clappers for participants',
        'Group finale dance with students/guests'
      ],
      vi: [
        'Biểu diễn mở màn + hướng dẫn nhảy Yosakoi',
        'Hỗ trợ mượn Naruko cho người tham dự',
        'Nhảy giao lưu tập thể sôi nổi cuối chương trình'
      ]
    }
  }
];

export const EVENT_TYPES = [
  {
    value: 'Festival / Cultural Event',
    label: { en: 'Festival / Cultural Event', vi: 'Lễ hội / Sự kiện Văn hóa' }
  },
  {
    value: 'Street Parade / Outdoor Matsuri',
    label: { en: 'Street Parade / Outdoor Matsuri', vi: 'Diễu hành / Matsuri ngoài trời' }
  },
  {
    value: 'Corporate Gala / Brand Launch',
    label: { en: 'Corporate Gala / Brand Launch', vi: 'Gala Doanh nghiệp / Khai trương' }
  },
  {
    value: 'School Exchange / Yosakoi Workshop',
    label: { en: 'School Exchange / Yosakoi Workshop', vi: 'Giao lưu Trường học / Workshop' }
  }
];

export const ORGANIZER_FAQ = [
  {
    id: 'lead_time',
    q: {
      en: 'How far in advance should we book Nishinami?',
      vi: 'Ban tổ chức nên liên hệ đặt lịch trước bao lâu?'
    },
    a: {
      en: 'For 20+ dancer festival formations or out-of-province travel, 3–6 weeks notice is ideal. For 8–16 dancer Hanoi corporate galas, we can often accommodate 1–2 weeks ahead depending on weekend schedules.',
      vi: 'Với đội hình lớn trên 20 người hoặc diễn ngoại tỉnh, bạn nên liên hệ trước 3–6 tuần. Với sự kiện Gala 8–16 vũ công tại nội thành Hà Nội, đội có thể sắp xếp trước 1–2 tuần tùy lịch cuối tuần.'
    }
  },
  {
    id: 'copyright',
    q: {
      en: 'Are music and choreography cleared for public or commercial events?',
      vi: 'Vấn đề bản quyền âm nhạc và bài diễn cho sự kiện thương mại được xử lý thế nào?'
    },
    a: {
      en: 'Yes—Nishinami strictly respects Yosakoi copyright etiquette. For commercial or televised events, we perform our own original works (such as Hạc trên lưng rùa), open-use Yosakoi standards, or routines explicitly cleared with their Japanese copyright holders.',
      vi: 'Nishinami tuân thủ nghiêm ngặt văn hóa bản quyền Yosakoi. Với sự kiện thương mại hoặc ghi hình công cộng, đội sử dụng bài diễn tự biên (như Hạc trên lưng rùa), các bài giao lưu chung hoặc tiết mục đã được sự cho phép từ đội giữ bản quyền Nhật Bản.'
    }
  },
  {
    id: 'tech_rider',
    q: {
      en: 'What technical & backstage setup do you require?',
      vi: 'Đội cần hỗ trợ kỹ thuật âm thanh và hậu cần như thế nào?'
    },
    a: {
      en: 'We provide high-bitrate WAV/MP3 audio via USB or laptop line-in, and need 1–2 handheld wireless microphones for live kakegoe chants, drinking water, and a secure changing room near the stage 90 minutes prior to call time.',
      vi: 'Đội chuẩn bị sẵn file nhạc chất lượng cao WAV/MP3, cần hệ thống loa công suất phù hợp, 1–2 micro không dây cho MC hô hoạt náo (kakegoe), nước uống và phòng thay đồ/chờ an toàn trước giờ diễn khoảng 90 phút.'
    }
  },
  {
    id: 'join_team',
    q: {
      en: 'Can students or working adults in Hanoi audition to join Nishinami?',
      vi: 'Học sinh, sinh viên hoặc người đi làm tại Hà Nội muốn gia nhập đội thì đăng ký ở đâu?'
    },
    a: {
      en: 'We open annual recruitment waves in Hanoi (typically July–September) with no prior dance background required—follow our Facebook page /Nishinamiyosakoi for audition dates!',
      vi: 'Nishinami mở đợt tuyển thành viên thường niên tại Hà Nội (thường vào khoảng tháng 7–9) và không yêu cầu kinh nghiệm nhảy từ trước. Hãy theo dõi fanpage /Nishinamiyosakoi để cập nhật đơn tuyển mới nhất!'
    }
  }
];
