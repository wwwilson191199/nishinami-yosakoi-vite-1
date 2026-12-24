import { ASSETS } from './assets';
import { FESTIVAL_GALLERY_ITEMS } from './festivals';

/**
 * Global Festival Priority Rule (applies across ALL Repertoire items):
 *   1. Harajuku Omotesando Genki Matsuri Super Yosakoi
 *   2. Liên hoan Yosakoi Việt Nam (Vietnam Yosakoi Festival)
 *   3. Yosakoi Summer Festival (Summer Yosakoi Festival)
 *   99. Any other festival (retains its defined/chronological order)
 */
export function getFestivalPriorityRank(festEntry) {
  if (!festEntry) return 99;
  if (typeof festEntry.priority === 'number') return festEntry.priority;

  const haystack = [
    festEntry.id || '',
    festEntry.festival?.en || '',
    festEntry.festival?.vi || ''
  ]
    .join(' ')
    .toLowerCase();

  if (
    haystack.includes('harajuku') ||
    haystack.includes('super yosakoi') ||
    haystack.includes('super_yosakoi')
  ) {
    return 1;
  }

  if (
    /(^|[^a-z])vyf([^a-z]|$)/.test(haystack) ||
    haystack.includes('vietnam yosakoi festival') ||
    haystack.includes('liên hoan yosakoi việt nam') ||
    haystack.includes('lễ hội yosakoi việt nam')
  ) {
    return 2;
  }

  if (
    haystack.includes('yosakoi_summer') ||
    haystack.includes('yosakoi summer festival') ||
    haystack.includes('summer yosakoi festival')
  ) {
    return 3;
  }

  return 99;
}

export function isMvEntry(festEntry) {
  return Boolean(festEntry?.isMv);
}

export function isPriorityFestival(festEntry) {
  if (festEntry?.isMv) return false;
  return getFestivalPriorityRank(festEntry) <= 3;
}

export function sortPerformancesByPriority(performances = []) {
  return performances
    .map((item, idx) => ({ item, idx, rank: getFestivalPriorityRank(item) }))
    .sort((a, b) => (a.rank !== b.rank ? a.rank - b.rank : a.idx - b.idx))
    .map((entry) => entry.item);
}

export const REPERTOIRE = [
  {
    id: 'hac_rua',
    year: '2026',
    eraTag: { en: 'Original', vi: 'Tự biên' },
    title: { en: 'Hạc trên lưng rùa', vi: 'Hạc trên lưng rùa' },
    subtitle: {
      en: 'Crane on the Turtle’s Back · 15th Anniversary & Tokyo Debut',
      vi: 'Kỷ niệm 15 năm thành lập & Chinh phục Super Yosakoi Tokyo'
    },
    image: ASSETS.era.hac_rua,
    description: {
      en: 'Original 2026 flagship production inspired by the sacred Vietnamese motif of the crane perched upon the longevity turtle at the Temple of Literature, dressed in Đông Sơn bronze green and Lê Trung Hưng lacquer red.',
      vi: 'Bài diễn tự biên tiêu điểm năm 2026 lấy cảm hứng từ hình tượng Hạc chầu trên lưng Rùa nơi Văn Miếu – Quốc Tử Giám, nổi bật với sắc xanh đồng Đông Sơn và đỏ son Lê Trung Hưng, đại diện Nishinami biểu diễn tại Super Yosakoi 2026 (Tokyo).'
    },
    link: 'https://www.youtube.com/watch?v=mbg4VDlXinY',
    performances: [
      {
        id: 'super_yosakoi_2026',
        festival: {
          en: 'Harajuku Omotesando Super Yosakoi 2026',
          vi: 'Harajuku Omotesando Super Yosakoi 2026'
        },
        groups: [
          {
            type: 'parade',
            turns: [
              {
                id: 'sup26_d1_nhk',
                turn: {
                  en: 'Day 1 (Aug 29) · Afternoon Turn (13:45)',
                  vi: 'Ngày 1 (29/08) · Turn chiều (13:45)'
                },
                venue: {
                  en: 'NHK Mae Street · Tokyo',
                  vi: 'Đại lộ NHK Mae Street · Tokyo'
                },
                url: 'https://www.youtube.com/watch?v=_GiLgEG6IzA'
              },
              {
                id: 'sup26_parade_recap',
                turn: {
                  en: 'Days 1–2 (Aug 29–30) · Avenue Parade & Stage Set',
                  vi: 'Ngày 1–2 (29–30/08) · Tổng hợp Diễu hành & Sân khấu'
                },
                venue: {
                  en: 'Harajuku Omotesando · Tokyo',
                  vi: 'Harajuku Omotesando · Tokyo'
                },
                url: 'https://www.youtube.com/watch?v=U_NcD1UDxNA'
              }
            ]
          },
          {
            type: 'stage',
            turns: [
              {
                id: 'sup26_d1_jingu',
                turn: {
                  en: 'Day 1 (Aug 29) · Midday Turn',
                  vi: 'Ngày 1 (29/08) · Turn trưa'
                },
                venue: {
                  en: 'Jingu Kaikan Stage · Tokyo',
                  vi: 'Sân khấu Jingu Kaikan · Tokyo'
                },
                url: 'https://www.youtube.com/watch?v=zIQI7tMgbDY'
              },
              {
                id: 'sup26_d1_yoyogi',
                turn: {
                  en: 'Day 1 (Aug 29) · Afternoon Turn',
                  vi: 'Ngày 1 (29/08) · Turn chiều'
                },
                venue: {
                  en: 'Yoyogi Park Stage · Tokyo',
                  vi: 'Sân khấu Công viên Yoyogi · Tokyo'
                },
                url: 'https://www.youtube.com/watch?v=rPhLr-T4E0s'
              },
              {
                id: 'sup26_d2_harajuku',
                turn: {
                  en: 'Day 2 (Aug 30) · Morning Turn',
                  vi: 'Ngày 2 (30/08) · Turn sáng'
                },
                venue: {
                  en: 'Harajuku Stage · Tokyo',
                  vi: 'Sân khấu Harajuku · Tokyo'
                },
                url: 'https://www.youtube.com/watch?v=mZDFQbodwdU'
              },
              {
                id: 'sup26_d2_jingu4k',
                turn: {
                  en: 'Day 2 (Aug 30) · Afternoon Turn [4K]',
                  vi: 'Ngày 2 (30/08) · Turn chiều [4K]'
                },
                venue: {
                  en: 'Jingu Kaikan Stage · Tokyo',
                  vi: 'Sân khấu Jingu Kaikan · Tokyo'
                },
                url: 'https://www.youtube.com/watch?v=DVf4527s8R0'
              }
            ]
          }
        ]
      },
      {
        id: 'vyf_2026',
        festival: {
          en: 'Vietnam Yosakoi Festival 2026',
          vi: 'Liên hoan Yosakoi Việt Nam 2026'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'vyf26_d1_aft',
                turn: {
                  en: 'Day 1 (Apr 25) · Afternoon Turn',
                  vi: 'Ngày 1 (25/04) · Turn chiều'
                },
                venue: {
                  en: 'Hoa Lư Ancient Town · Ninh Bình',
                  vi: 'Phố cổ Hoa Lư · Ninh Bình'
                },
                url: 'https://www.youtube.com/watch?v=PxE8HaLDJFQ'
              },
              {
                id: 'vyf26_d2_morn',
                turn: {
                  en: 'Day 2 (Apr 26) · Morning Turn (Set 1)',
                  vi: 'Ngày 2 (26/04) · Turn sáng (Lượt 1)'
                },
                venue: {
                  en: 'AEON Mall Hà Đông · Hanoi',
                  vi: 'AEON Mall Hà Đông · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=QrFMws9z0RI'
              },
              {
                id: 'vyf26_d2_aft',
                turn: {
                  en: 'Day 2 (Apr 26) · Afternoon Turn (Set 2)',
                  vi: 'Ngày 2 (26/04) · Turn chiều (Lượt 2)'
                },
                venue: {
                  en: 'AEON Mall Hà Đông · Hanoi',
                  vi: 'AEON Mall Hà Đông · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=4QKch2XYiBY'
              },
              {
                id: 'vyf26_d2_eve',
                turn: {
                  en: 'Day 2 (Apr 26) · Evening Turn',
                  vi: 'Ngày 2 (26/04) · Turn tối'
                },
                venue: {
                  en: 'AEON Mall Hà Đông · Hanoi',
                  vi: 'AEON Mall Hà Đông · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=mbg4VDlXinY'
              }
            ]
          }
        ]
      },
      {
        id: 'yosakoi_summer_2026',
        festival: {
          en: 'Yosakoi Summer Festival 2026',
          vi: 'Yosakoi Summer Festival 2026'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'sum26_morn',
                turn: {
                  en: 'May 10 · Morning Turn',
                  vi: 'Ngày 10/05 · Turn sáng'
                },
                venue: {
                  en: 'Pont de Long Bien Walking Street · Hanoi',
                  vi: 'Phố đi bộ Pont de Long Biên · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=-kqwa5uQwEk'
              }
            ]
          }
        ]
      },
      {
        id: 'aki_2026',
        festival: {
          en: 'Aki Matsuri — Lynn Times Thanh Thủy 2026',
          vi: 'Aki Matsuri — Lynn Times Thanh Thủy 2026'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'aki26_d1_eve',
                turn: {
                  en: 'Day 1 (Nov 21) · Evening Turn',
                  vi: 'Ngày 1 (21/11) · Turn tối'
                },
                venue: {
                  en: 'Ohayo Stage · Lynn Times Thanh Thủy',
                  vi: 'Sân khấu Ohayo · Lynn Times Thanh Thủy'
                },
                url: 'https://www.youtube.com/watch?v=yHxFcsQqIyI'
              },
              {
                id: 'aki26_d2_morn',
                turn: {
                  en: 'Day 2 (Nov 22) · Morning Turn',
                  vi: 'Ngày 2 (22/11) · Turn sáng'
                },
                venue: {
                  en: 'Lynn Times Thanh Thủy · Phú Thọ',
                  vi: 'Lynn Times Thanh Thủy · Phú Thọ'
                },
                url: 'https://www.youtube.com/watch?v=iuMcdONSXV4'
              }
            ]
          }
        ]
      },
      {
        id: 'kanagawa_2026',
        festival: {
          en: 'Kanagawa Festival in Hanoi 2026',
          vi: 'Lễ hội Kanagawa tại Hà Nội 2026'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'kana26_d1_aft',
                turn: {
                  en: 'Day 1 (Nov 14) · Afternoon Turn',
                  vi: 'Ngày 1 (14/11) · Turn chiều'
                },
                venue: {
                  en: 'Thống Nhất Park · Hanoi',
                  vi: 'Công viên Thống Nhất · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=oDyTJzfnycc'
              },
              {
                id: 'kana26_d2_morn',
                turn: {
                  en: 'Day 2 (Nov 15) · Morning Turn',
                  vi: 'Ngày 2 (15/11) · Turn sáng'
                },
                venue: {
                  en: 'Thống Nhất Park · Hanoi',
                  vi: 'Công viên Thống Nhất · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=p7j1siOOB2c'
              }
            ]
          }
        ]
      },
      {
        id: 'thai_nguyen_2026',
        festival: {
          en: 'Thái Nguyên International Tea Festival 2026',
          vi: 'Festival Trà Quốc tế Thái Nguyên 2026'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'tn26_eve',
                turn: {
                  en: 'Oct 31 · Evening Turn',
                  vi: 'Ngày 31/10 · Turn tối'
                },
                venue: {
                  en: 'Thái Nguyên Central Walking Street',
                  vi: 'Phố đi bộ Trung tâm Thái Nguyên'
                },
                url: 'https://www.youtube.com/watch?v=tbV0GS8ebgE'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'ishin',
    year: '2016 · 2025',
    eraTag: { en: 'Bakankiheitai License', vi: 'Bản quyền Bakankiheitai' },
    title: { en: 'Ishin no Kotodama', vi: 'Ishin no Kotodama' },
    subtitle: {
      en: '維新の言霊 · Spirit Words of the Restoration',
      vi: '維新の言霊 · Lời nói mang tinh thần Duy Tân'
    },
    image: ASSETS.era.ishin,
    description: {
      en: 'Licensed from sister team Bakankiheitai (Yamaguchi). First debuted at Thăng Long Imperial Citadel and earned Nishinami’s first award at Sakura Festival 2016; revived in 2025–2026 for our 10-year sister-team anniversary.',
      vi: 'Bài diễn bản quyền từ đội kết nghĩa Bakankiheitai (Yamaguchi) từng mang về giải thưởng đầu tiên tại Lễ hội Hoa Anh Đào 2016 và được tái hiện đầy tự hào năm 2025–2026 kỷ niệm 10 năm kết nghĩa.'
    },
    link: 'https://www.youtube.com/watch?v=JzFX2YRlGec',
    performances: [
      {
        id: 'vyf_2025',
        festival: {
          en: 'Vietnam Yosakoi Festival 2025',
          vi: 'Liên hoan Yosakoi Việt Nam 2025'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'ishin_vyf25_d1_aft',
                turn: {
                  en: 'Day 1 (Apr 26) · Afternoon Turn',
                  vi: 'Ngày 1 (26/04) · Turn chiều'
                },
                venue: {
                  en: 'AEON Mall Hà Đông · Hanoi',
                  vi: 'AEON Mall Hà Đông · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=ZNaDmmG0iFs'
              },
              {
                id: 'ishin_vyf25_d2_morn',
                turn: {
                  en: 'Day 2 (Apr 27) · Morning Turn (Set 1)',
                  vi: 'Ngày 2 (27/04) · Turn sáng (Lượt 1)'
                },
                venue: {
                  en: 'AEON Mall Hà Đông · Hanoi',
                  vi: 'AEON Mall Hà Đông · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=O4ajJJlONCE'
              },
              {
                id: 'ishin_vyf25_d2_aft',
                turn: {
                  en: 'Day 2 (Apr 27) · Afternoon Turn (Set 2)',
                  vi: 'Ngày 2 (27/04) · Turn chiều (Lượt 2)'
                },
                venue: {
                  en: 'AEON Mall Hà Đông · Hanoi',
                  vi: 'AEON Mall Hà Đông · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=9U0GJm6-KfI'
              },
              {
                id: 'ishin_vyf25_main',
                turn: {
                  en: 'Day 2 (Apr 27) · Evening Main Stage',
                  vi: 'Ngày 2 (27/04) · Turn tối sân khấu chính'
                },
                venue: {
                  en: 'AEON Mall Hà Đông · Hanoi',
                  vi: 'AEON Mall Hà Đông · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=JzFX2YRlGec'
              }
            ]
          }
        ]
      },
      {
        id: 'yosakoi_summer_2025',
        festival: {
          en: 'Yosakoi Summer Festival 2025',
          vi: 'Yosakoi Summer Festival 2025'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'ishin_sum25_day',
                turn: {
                  en: 'June 2025 · Daytime Stage Turn',
                  vi: 'Tháng 06/2025 · Turn ban ngày'
                },
                venue: {
                  en: 'Hanoi Summer Stage',
                  vi: 'Sân khấu mùa hè · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=OV71ZPrhIZI'
              }
            ]
          }
        ]
      },
      {
        id: 'ctech_spring_2026',
        festival: {
          en: 'CTECH Spring Festival 2026',
          vi: 'Lễ hội Mùa xuân CTECH 2026'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'ishin_ctech26',
                turn: {
                  en: 'Mar 2026 · Guest Stage Turn',
                  vi: 'Tháng 03/2026 · Turn sân khấu khách mời'
                },
                venue: {
                  en: 'CTECH Campus Stage',
                  vi: 'Sân khấu Lễ hội Mùa xuân CTECH'
                },
                url: 'https://www.youtube.com/watch?v=H-SC5qYTVRo'
              }
            ]
          }
        ]
      },
      {
        id: 'aki_2025',
        festival: {
          en: 'Aki Matsuri — Lynn Times Thanh Thủy 2025',
          vi: 'Aki Matsuri — Lynn Times Thanh Thủy 2025'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'ishin_aki25_d1',
                turn: {
                  en: 'Day 1 (Nov 29) · Afternoon Turn',
                  vi: 'Ngày 1 (29/11) · Turn chiều'
                },
                venue: {
                  en: 'Lynn Times Thanh Thủy · Phú Thọ',
                  vi: 'Lynn Times Thanh Thủy · Phú Thọ'
                },
                url: 'https://www.youtube.com/watch?v=aFYZ77JZxi0'
              },
              {
                id: 'ishin_aki25_d2',
                turn: {
                  en: 'Day 2 (Nov 30) · Morning Turn',
                  vi: 'Ngày 2 (30/11) · Turn sáng'
                },
                venue: {
                  en: 'Lynn Times Thanh Thủy · Phú Thọ',
                  vi: 'Lynn Times Thanh Thủy · Phú Thọ'
                },
                url: 'https://www.youtube.com/watch?v=3nXt4qTvyN8'
              }
            ]
          }
        ]
      },
      {
        id: 'vn_jp_exchange_2017',
        festival: {
          en: 'Vietnam–Japan Yosakoi Exchange 2017 (ft. Bakankiheitai)',
          vi: 'Giao lưu Yosakoi Việt – Nhật 2017 (ft. Bakankiheitai)'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'ishin_joint17',
                turn: {
                  en: 'Apr 16, 2017 · Joint Stage Turn',
                  vi: 'Ngày 16/04/2017 · Turn giao lưu cùng Bakankiheitai'
                },
                venue: {
                  en: 'Hanoi Cultural Exchange Stage',
                  vi: 'Sân khấu Giao lưu Văn hóa · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=xSXycgOCzBI'
              }
            ]
          }
        ]
      },
      {
        id: 'sakura_2016',
        festival: {
          en: 'Hanoi Sakura Matsuri & 2016 Debut Season',
          vi: 'Lễ hội Hoa Anh Đào & Mùa ra mắt 2016'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'ishin_sakura16',
                turn: {
                  en: 'Apr 2016 · Sakura Matsuri Main Stage',
                  vi: 'Tháng 04/2016 · Turn sân khấu Lễ hội Hoa Anh Đào'
                },
                venue: {
                  en: 'Thăng Long Imperial Citadel · Hanoi',
                  vi: 'Hoàng Thành Thăng Long · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=skDSVrLZ5IQ'
              },
              {
                id: 'ishin_cva16',
                turn: {
                  en: 'May 2016 · Chu Văn An Closing Ceremony',
                  vi: 'Tháng 05/2016 · Turn Lễ Bế giảng THPT Chu Văn An'
                },
                venue: {
                  en: 'Chu Văn An High School · Hanoi',
                  vi: 'THPT Chu Văn An (Trường Bưởi) · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=BgvKy5Qmo4A'
              },
              {
                id: 'ishin_mix16',
                turn: {
                  en: '2016 Season · Multi-Stage Compilation (Lyric)',
                  vi: 'Mùa 2016 · Tổng hợp các ca diễn (Lyric)'
                },
                venue: {
                  en: 'Nishinami Official Archive',
                  vi: 'Tư liệu chính thức Nishinami'
                },
                url: 'https://www.youtube.com/watch?v=uUAmpuPjos8'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'yamatodamashii',
    year: '2020–2022',
    eraTag: { en: 'Bakankiheitai License', vi: 'Bản quyền Bakankiheitai' },
    title: { en: 'Yamatodamashii', vi: 'Yamatodamashii' },
    subtitle: {
      en: '大和魂 · Indomitable Spirit',
      vi: '大和魂 · Tinh thần Đại Hòa bất khuất'
    },
    image: ASSETS.era.yamatodamashii,
    description: {
      en: 'A commanding, high-intensity routine licensed from sister team Bakankiheitai (music by Tagawa), performed across the 2020–2022 seasons including Vietnam Yosakoi Festival 2021 and reunited on stage with Bakankiheitai dancers in Hanoi.',
      vi: 'Bài diễn bản quyền mang khí chất mạnh mẽ của đội chị em Bakankiheitai, gắn liền với giai đoạn 2020–2022 của Nishinami tại Lễ hội Yosakoi Việt Nam 2021 và các sân khấu giao lưu cùng thành viên Bakankiheitai.'
    },
    link: 'https://www.youtube.com/watch?v=1tPsVgfNwu4',
    performances: [
      {
        id: 'yamato_mv',
        priority: 0,
        isMv: true,
        festival: {
          en: 'MV',
          vi: 'MV'
        },
        groups: [
          {
            type: 'mv',
            turns: [
              {
                id: 'yamato_onsen21_mv',
                turn: {
                  en: 'May 2021 ·「大和魂」Yamatodamashii Official MV [4K]',
                  vi: 'Tháng 05/2021 · MV Chính thức「大和魂」Yamatodamashii [4K]'
                },
                venue: {
                  en: 'Yoko Onsen Quang Hanh · Quảng Ninh',
                  vi: 'Yoko Onsen Quang Hanh · Quảng Ninh'
                },
                url: 'https://www.youtube.com/watch?v=1tPsVgfNwu4'
              }
            ]
          }
        ]
      },
      {
        id: 'vyf_2024_joint',
        festival: {
          en: 'Vietnam Yosakoi Festival 2024 (Joint Stage)',
          vi: 'Liên hoan Yosakoi Việt Nam 2024 (Sân khấu kết nghĩa)'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'yamato_vyf24_joint',
                turn: {
                  en: 'Apr 2024 · Joint Turn w/ Bakankiheitai & Mirai',
                  vi: 'Tháng 04/2024 · Turn giao lưu cùng Bakankiheitai & Mirai'
                },
                venue: {
                  en: 'AEON Mall Hà Đông · Hanoi',
                  vi: 'AEON Mall Hà Đông · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=yikclvLYVT4'
              }
            ]
          }
        ]
      },
      {
        id: 'vyf_2021',
        festival: {
          en: 'Vietnam Yosakoi Festival 2021',
          vi: 'Lễ hội Yosakoi Việt Nam 2021'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'yamato_vyf21_main',
                turn: {
                  en: 'May 2021 · Main Stage Turn [4K]',
                  vi: 'Tháng 05/2021 · Turn sân khấu chính [4K]'
                },
                venue: {
                  en: 'Hanoi Festival Stage',
                  vi: 'Sân khấu Lễ hội Yosakoi Việt Nam · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=juuZGXum3so'
              }
            ]
          }
        ]
      },
      {
        id: 'kanagawa_2022',
        festival: {
          en: 'Kanagawa Festival in Hanoi 2022',
          vi: 'Lễ hội Kanagawa tại Hà Nội 2022'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'yamato_kana22',
                turn: {
                  en: 'Nov 2022 · Daytime Stage Turn',
                  vi: 'Tháng 11/2022 · Turn sân khấu ban ngày'
                },
                venue: {
                  en: 'Hoàn Kiếm Walking Street · Hanoi',
                  vi: 'Phố đi bộ Hồ Gươm · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=hN_oBjpE0yY'
              }
            ]
          }
        ]
      },
      {
        id: 'yoko_onsen_2022',
        festival: {
          en: 'Yoko Onsen Quang Hanh New Year Showcase 2022',
          vi: 'Biểu diễn Đầu năm tại Yoko Onsen Quang Hanh 2022'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'yamato_onsen22_ny',
                turn: {
                  en: 'Jan 1, 2022 · New Year Stage Turn',
                  vi: 'Ngày 01/01/2022 · Turn biểu diễn đầu năm'
                },
                venue: {
                  en: 'Yoko Onsen Quang Hanh · Quảng Ninh',
                  vi: 'Yoko Onsen Quang Hanh · Quảng Ninh'
                },
                url: 'https://www.youtube.com/watch?v=2EiBvtt4sVk'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'genpei',
    year: '2024',
    eraTag: { en: 'Sanuki Maibito License', vi: 'Bản quyền Sanuki Maibito' },
    title: { en: 'Genpei Hanagatari', vi: 'Genpei Hanagatari' },
    subtitle: {
      en: '源平花語 · Epic Floral Chronicle',
      vi: '源平花語 · Khúc tráng ca hoa ngữ'
    },
    image: ASSETS.era.genpei,
    description: {
      en: 'Licensed from Sanuki Maibito (Kagawa Prefecture, Japan), dramatizing the epic Genpei Hanagatari (源平花語) floral chronicle with sweeping fan choreography at Vietnam Yosakoi Festival 2024 and Kanagawa Festival 2024.',
      vi: 'Thuộc bản quyền đội Sanuki Maibito (tỉnh Kagawa, Nhật Bản), tái hiện khúc tráng ca Genpei Hanagatari (源平花語) hào hùng và bi tráng tại Liên hoan Yosakoi Việt Nam 2024 và Lễ hội Kanagawa 2024.'
    },
    link: 'https://www.youtube.com/watch?v=k4g48C_7n10',
    performances: [
      {
        id: 'vyf_2024',
        festival: {
          en: 'Vietnam Yosakoi Festival 2024',
          vi: 'Liên hoan Yosakoi Việt Nam 2024'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'genpei_vyf24_main',
                turn: {
                  en: 'Apr 2024 · Main Stage Turn',
                  vi: 'Tháng 04/2024 · Turn sân khấu chính'
                },
                venue: {
                  en: 'AEON Mall Hà Đông · Hanoi',
                  vi: 'AEON Mall Hà Đông · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=k4g48C_7n10'
              }
            ]
          }
        ]
      },
      {
        id: 'yosakoi_summer_2024',
        festival: {
          en: 'Yosakoi Summer Festival 2024',
          vi: 'Yosakoi Summer Festival 2024'
        },
        groups: [
          {
            type: 'parade',
            turns: [
              {
                id: 'genpei_sum24_parade',
                turn: {
                  en: 'May 2024 · Daytime Parade Turn',
                  vi: 'Tháng 05/2024 · Turn diễu hành ban ngày'
                },
                venue: {
                  en: 'Walking Street Parade · Hanoi',
                  vi: 'Tuyến phố đi bộ · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=mKxAGFQe2Hs'
              }
            ]
          }
        ]
      },
      {
        id: 'aki_2024',
        festival: {
          en: 'Aki Matsuri — Lynn Times Thanh Thủy 2024',
          vi: 'Aki Matsuri — Lynn Times Thanh Thủy 2024'
        },
        groups: [
          {
            type: 'parade',
            turns: [
              {
                id: 'genpei_aki24_parade',
                turn: {
                  en: 'Nov 2024 · Street Parade Turn',
                  vi: 'Tháng 11/2024 · Turn diễu hành'
                },
                venue: {
                  en: 'Wyndham Lynn Times Thanh Thủy',
                  vi: 'Phố đi bộ Lynn Times Thanh Thủy'
                },
                url: 'https://www.youtube.com/watch?v=8a5iM9sDX5Q'
              }
            ]
          },
          {
            type: 'stage',
            turns: [
              {
                id: 'genpei_aki24_stage',
                turn: {
                  en: 'Nov 2024 · Main Stage Turn',
                  vi: 'Tháng 11/2024 · Turn sân khấu chính'
                },
                venue: {
                  en: 'Wyndham Lynn Times Thanh Thủy',
                  vi: 'Sân khấu Lynn Times Thanh Thủy'
                },
                url: 'https://www.youtube.com/watch?v=M7X3aFbL-zk'
              }
            ]
          }
        ]
      },
      {
        id: 'kanagawa_2024',
        festival: {
          en: 'Kanagawa Festival in Hanoi 2024',
          vi: 'Lễ hội Kanagawa tại Hà Nội 2024'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'genpei_kana24_stage',
                turn: {
                  en: 'Nov 2024 · Daytime Stage Turn',
                  vi: 'Tháng 11/2024 · Turn sân khấu ban ngày'
                },
                venue: {
                  en: 'Thống Nhất Park · Hanoi',
                  vi: 'Công viên Thống Nhất · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=XfY5Yc28fXg'
              }
            ]
          }
        ]
      },
      {
        id: 'haru_2024',
        festival: {
          en: 'Haru Matsuri — Wyndham Thanh Thủy 2024',
          vi: 'Haru Matsuri — Wyndham Thanh Thủy 2024'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'genpei_haru24_stage',
                turn: {
                  en: 'Apr–May 2024 · Festival Stage Turn',
                  vi: 'Dịp 30/04–01/05/2024 · Turn sân khấu lễ hội'
                },
                venue: {
                  en: 'Wyndham Lynn Times Thanh Thủy',
                  vi: 'Wyndham Lynn Times Thanh Thủy'
                },
                url: 'https://www.youtube.com/watch?v=TACbSYDa2CQ'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'neverland',
    year: '2023',
    eraTag: { en: 'Original', vi: 'Tự biên' },
    title: { en: 'Neverland', vi: 'Neverland' },
    subtitle: {
      en: 'NEVERLAND · Youthful Wonder & Flight',
      vi: 'NEVERLAND · Vùng đất của tuổi trẻ & ước mơ'
    },
    image: ASSETS.era.neverland,
    description: {
      en: 'Original 2023 theatrical routine by Nishinami celebrating boundless youth, adventure, and radiant smiles on the Vietnam Yosakoi Festival 2023 main stage.',
      vi: 'Bài diễn tự biên năm 2023 của Nishinami rực rỡ sắc màu cổ tích và năng lượng tuổi trẻ bùng nổ trên sân khấu Liên hoan Yosakoi Việt Nam 2023.'
    },
    link: 'https://www.youtube.com/watch?v=2WSnTO5flUc',
    performances: [
      {
        id: 'vyf_2023',
        festival: {
          en: 'Vietnam Yosakoi Festival 2023',
          vi: 'Liên hoan Yosakoi Việt Nam 2023'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'nev_vyf23_morn',
                turn: {
                  en: 'Apr 23 · Morning Turn',
                  vi: 'Ngày 23/04 · Turn sáng'
                },
                venue: {
                  en: 'AEON Mall Hà Đông · Hanoi',
                  vi: 'AEON Mall Hà Đông · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=pGGeg5QLpXg'
              },
              {
                id: 'nev_vyf23_aft',
                turn: {
                  en: 'Apr 23 · Afternoon Turn',
                  vi: 'Ngày 23/04 · Turn chiều'
                },
                venue: {
                  en: 'AEON Mall Hà Đông · Hanoi',
                  vi: 'AEON Mall Hà Đông · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=ls6lCExkxl4'
              },
              {
                id: 'nev_vyf23_4k',
                turn: {
                  en: 'Apr 2023 · Main Stage Showcase [4K]',
                  vi: 'Tháng 04/2023 · Turn sân khấu chính [4K]'
                },
                venue: {
                  en: 'AEON Mall Hà Đông · Hanoi',
                  vi: 'AEON Mall Hà Đông · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=2WSnTO5flUc'
              }
            ]
          }
        ]
      },
      {
        id: 'yosakoi_summer_2023',
        festival: {
          en: 'Yosakoi Summer Festival 2023',
          vi: 'Yosakoi Summer Festival 2023'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'nev_sum23_stage',
                turn: {
                  en: 'May 19 · Evening Stage Turn',
                  vi: 'Ngày 19/05 · Turn sân khấu chính'
                },
                venue: {
                  en: 'Hanoi Summer Festival Stage',
                  vi: 'Sân khấu Yosakoi Summer · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=j7kk8ETTW5o'
              }
            ]
          }
        ]
      },
      {
        id: 'kanagawa_2023',
        festival: {
          en: 'Kanagawa Festival in Hanoi 2023',
          vi: 'Lễ hội Kanagawa tại Hà Nội 2023'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'nev_kana23_t1',
                turn: {
                  en: 'Nov 2023 · Stage Turn 1',
                  vi: 'Tháng 11/2023 · Turn sân khấu 1'
                },
                venue: {
                  en: 'Hoàn Kiếm Walking Street · Hanoi',
                  vi: 'Phố đi bộ Hồ Gươm · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=pGcIn-mjL2I'
              },
              {
                id: 'nev_kana23_t2',
                turn: {
                  en: 'Nov 2023 · Stage Turn 2',
                  vi: 'Tháng 11/2023 · Turn sân khấu 2'
                },
                venue: {
                  en: 'Hoàn Kiếm Walking Street · Hanoi',
                  vi: 'Phố đi bộ Hồ Gươm · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=-Dsh_gvjCck'
              },
              {
                id: 'nev_kana23_t3',
                turn: {
                  en: 'Nov 2023 · Stage Turn 3',
                  vi: 'Tháng 11/2023 · Turn sân khấu 3'
                },
                venue: {
                  en: 'Hoàn Kiếm Walking Street · Hanoi',
                  vi: 'Phố đi bộ Hồ Gươm · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=vzszFYjnXM8'
              }
            ]
          }
        ]
      },
      {
        id: 'aki_longbien_2023',
        festival: {
          en: 'Aki Yosakoi Festival 2023',
          vi: 'Aki Yosakoi Festival 2023'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'nev_aki23_lb',
                turn: {
                  en: 'Sep 24 · Daytime Stage Turn',
                  vi: 'Ngày 24/09 · Turn sân khấu chính'
                },
                venue: {
                  en: 'AEON Mall Long Biên · Hanoi',
                  vi: 'AEON Mall Long Biên · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=yOEPDL1AcN4'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'hitotsu',
    year: '2019',
    eraTag: { en: 'WAN! Yosakoi License', vi: 'Bản quyền WAN! Yosakoi' },
    title: { en: 'Hitotsu', vi: 'Hitotsu' },
    subtitle: {
      en: '「ひとつ」 · As One Heart',
      vi: '「ひとつ」 · Hòa làm một nhịp đập'
    },
    image: ASSETS.era.hitotsu,
    description: {
      en: 'Licensed from WAN! Yosakoi and performed at Hanoi Cherry Blossom Festival (Sakura Matsuri) 2019, embodying solidarity as dozens of dancers move and strike naruko as a single pulse.',
      vi: 'Bài diễn bản quyền từ đội WAN! Yosakoi ghi dấu ấn rực rỡ tại Lễ hội Hoa Anh Đào Hà Nội 2019, thể hiện tinh thần gắn kết khi hàng chục vũ công cùng gõ nhịp Naruko hòa làm một.'
    },
    link: 'https://www.youtube.com/watch?v=8MTtPXcMskw',
    performances: [
      {
        id: 'sakura_2019',
        festival: {
          en: 'Hanoi Cherry Blossom Festival (Sakura Matsuri) 2019',
          vi: 'Lễ hội Hoa Anh Đào Hà Nội (Sakura Matsuri) 2019'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'hit_sak19_d1_morn',
                turn: {
                  en: 'Day 1 (Mar 30) · Morning Turn',
                  vi: 'Ngày 1 (30/03) · Turn sáng'
                },
                venue: {
                  en: 'Lý Thái Tổ Square · Hoàn Kiếm',
                  vi: 'Vườn hoa Lý Thái Tổ · Phố Đinh Tiên Hoàng'
                },
                url: 'https://www.youtube.com/watch?v=CXFMZmKHimo'
              },
              {
                id: 'hit_sak19_d1_aft',
                turn: {
                  en: 'Day 1 (Mar 30) · Afternoon Turn',
                  vi: 'Ngày 1 (30/03) · Turn chiều'
                },
                venue: {
                  en: 'Lý Thái Tổ Square · Hoàn Kiếm',
                  vi: 'Tượng đài Lý Thái Tổ · Hồ Gươm'
                },
                url: 'https://www.youtube.com/watch?v=Slok8dzJ3Fg'
              },
              {
                id: 'hit_sak19_4k',
                turn: {
                  en: 'Mar 30 · Main Stage Showcase [4K]',
                  vi: 'Ngày 30/03 · Turn sân khấu chính [4K]'
                },
                venue: {
                  en: 'Lý Thái Tổ Square · Hoàn Kiếm',
                  vi: 'Sân khấu chính Hồ Gươm · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=8MTtPXcMskw'
              },
              {
                id: 'hit_sak19_mix',
                turn: {
                  en: '2019 Season · Official Mix Stage Cut',
                  vi: 'Mùa 2019 · Bản tổng hợp Mix Stage'
                },
                venue: {
                  en: 'Hoàn Kiếm Stage Compilation',
                  vi: 'Tổng hợp các lượt diễn Lễ hội Hoa Anh Đào'
                },
                url: 'https://www.youtube.com/watch?v=vlBo0-yFHOo'
              }
            ]
          }
        ]
      },
      {
        id: 'halong_rising_sun_2019',
        festival: {
          en: 'Rising Sun Festival — Sun World Hạ Long 2019',
          vi: 'Lễ hội Mặt trời mọc — Sun World Hạ Long 2019'
        },
        groups: [
          {
            type: 'parade',
            turns: [
              {
                id: 'hit_hl19_parade',
                turn: {
                  en: 'Summer 2019 · Daytime Parade Turn',
                  vi: 'Mùa hè 2019 · Turn diễu hành ban ngày'
                },
                venue: {
                  en: 'Sun World Hạ Long · Quảng Ninh',
                  vi: 'Sun World Hạ Long · Quảng Ninh'
                },
                url: 'https://www.youtube.com/watch?v=Rh239BrA2X0'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'the_dream',
    year: '2018',
    eraTag: { en: 'Yubukai (勇舞会) License', vi: 'Bản quyền Yubukai (勇舞会)' },
    title: { en: 'The Dream', vi: 'The Dream' },
    subtitle: {
      en: 'THE DREAM 摩天楼 · Skyscraper Ambition',
      vi: 'THE DREAM 摩天楼 · Giấc mơ vươn cao'
    },
    image: ASSETS.era.the_dream,
    description: {
      en: 'Licensed from Yubukai (勇舞会), this dynamic 2018 showcase fuses modern theatrical flair and sharp synchronized formations under the banner “THE DREAM — Matenrou”.',
      vi: 'Bài diễn bản quyền từ đội Yubukai (勇舞会) trong mùa lễ hội 2018, mang phong cách hiện đại, đội hình biến hóa sắc nét cùng khát vọng vươn cao không ngừng của đại gia đình nhà Sóng.'
    },
    link: 'https://www.youtube.com/watch?v=tdmhO7bd7qk',
    performances: [
      {
        id: 'sakura_2018',
        festival: {
          en: 'Hanoi Cherry Blossom Festival (Sakura Matsuri) 2018',
          vi: 'Lễ hội Hoa Anh Đào Hà Nội (Sakura Matsuri) 2018'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'dream_sak18_main',
                turn: {
                  en: 'Spring 2018 · Yosakoi Contest Stage (3rd Prize)',
                  vi: 'Mùa xuân 2018 · Turn thi đấu Yosakoi Contest (Giải Ba)'
                },
                venue: {
                  en: 'Lý Thái Tổ Square · Hanoi',
                  vi: 'Sân khấu chính Hồ Gươm · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=tdmhO7bd7qk'
              }
            ]
          }
        ]
      },
      {
        id: 'kanagawa_2018',
        festival: {
          en: 'Kanagawa Festival in Hanoi 2018',
          vi: 'Lễ hội Kanagawa tại Hà Nội 2018'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'dream_kana18',
                turn: {
                  en: 'Nov 17, 2018 · Daytime Stage Turn',
                  vi: 'Ngày 17/11/2018 · Turn sân khấu ban ngày'
                },
                venue: {
                  en: 'Lý Thái Tổ Square · Hanoi',
                  vi: 'Phố đi bộ Hồ Gươm · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=0fBbEOP4rZ4'
              }
            ]
          }
        ]
      },
      {
        id: 'haru_2018',
        festival: {
          en: 'Haru Matsuri Hanoi 2018',
          vi: 'Lễ hội Haru Matsuri Hà Nội 2018'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'dream_haru18',
                turn: {
                  en: 'May 13, 2018 · Daytime Stage Turn',
                  vi: 'Ngày 13/05/2018 · Turn sân khấu giao lưu'
                },
                venue: {
                  en: 'Bách Việt Field · Cầu Giấy, Hanoi',
                  vi: 'Sân Bách Việt · Cầu Giấy, Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=kkSN8w3JcVQ'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'shunpuu',
    year: '2017',
    eraTag: { en: 'Bakankiheitai License', vi: 'Bản quyền Bakankiheitai' },
    title: { en: 'Shunpuu no Todoroki', vi: 'Shunpuu no Todoroki' },
    subtitle: {
      en: '瞬風の轟 · Roar of the Swift Gale',
      vi: '瞬風の轟 · Tiếng vang của ngọn gió lốc'
    },
    image: ASSETS.era.shunpuu,
    description: {
      en: 'Licensed from sister team Bakankiheitai — Shunpuu no Todoroki (瞬風の轟) was performed by Nishinami during the 2017 season, pairing surging rhythms with fierce, gale-force Yosakoi energy.',
      vi: 'Bài diễn bản quyền từ đội kết nghĩa Bakankiheitai — Shunpuu no Todoroki (瞬風の轟) được Nishinami trình diễn trong mùa lễ hội 2017 với nhịp phách dồn dập và khí thế mạnh mẽ như ngọn gió lốc.'
    },
    link: 'https://www.youtube.com/watch?v=4Zdbf66NWp0',
    performances: [
      {
        id: 'vn_jp_yosakoi_2017',
        festival: {
          en: 'Vietnam–Japan Yosakoi Exchange Festival 2017',
          vi: 'Lễ hội Giao lưu Yosakoi Việt – Nhật 2017'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'shun_gl17_main',
                turn: {
                  en: 'Apr 16, 2017 · Main Stage Turn (Vietsub)',
                  vi: 'Ngày 16/04/2017 · Turn sân khấu chính (Vietsub)'
                },
                venue: {
                  en: 'Hanoi Festival Stage',
                  vi: 'Sân khấu Giao lưu Yosakoi · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=4Zdbf66NWp0'
              },
              {
                id: 'shun_gl17_alt',
                turn: {
                  en: 'Apr 16, 2017 · Daytime Stage Cam',
                  vi: 'Ngày 16/04/2017 · Turn giao lưu ban ngày'
                },
                venue: {
                  en: 'Hanoi Festival Stage',
                  vi: 'Sân khấu Giao lưu Yosakoi · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=s7D3KE08LhU'
              }
            ]
          }
        ]
      },
      {
        id: 'cva_welcome_2017',
        festival: {
          en: 'Chu Văn An High School K110 Welcome 2017',
          vi: 'Chào 10 THPT Chu Văn An (K110) 2017'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'shun_cva17_morn',
                turn: {
                  en: 'Aug 2017 · Morning Turn',
                  vi: 'Tháng 08/2017 · Turn sáng'
                },
                venue: {
                  en: 'Chu Văn An High School · Hanoi',
                  vi: 'Sân trường THPT Chu Văn An · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=6CLaJElD1AA'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'bakan_no_kodou',
    year: '2015',
    eraTag: { en: 'Bakankiheitai License', vi: 'Bản quyền Bakankiheitai' },
    title: { en: 'Bakan no Kodou', vi: 'Bakan no Kodou' },
    subtitle: {
      en: '馬関の鼓動 · Heartbeat of Bakan',
      vi: '馬関の鼓動 · Nhịp đập xứ Bakan'
    },
    image: ASSETS.era.bakan_no_kodou,
    description: {
      en: 'Licensed from Bakankiheitai for Nishinami’s 2015 season, featuring resounding taiko percussion and bold martial Yosakoi stances celebrating Shimonoseki (Bakan) and our enduring sister-team bond.',
      vi: 'Bài diễn bản quyền từ đội kết nghĩa Bakankiheitai năm 2015 với tiếng trống hào sảng và thế đứng mạnh mẽ tôn vinh vùng đất Shimonoseki (Bakan), mở đầu cho chặng đường gắn kết giữa hai đội.'
    },
    link: 'https://www.youtube.com/watch?v=Bkmn1AxVVyo',
    performances: [
      {
        id: 'sakura_2015',
        festival: {
          en: 'Hanoi Cherry Blossom Festival (Sakura Matsuri) 2015',
          vi: 'Lễ hội Hoa Anh Đào Hà Nội (Sakura Matsuri) 2015'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'bakan_sak15_d1',
                turn: {
                  en: 'Day 1 (Apr 11) · Daytime Stage Turn',
                  vi: 'Ngày 1 (11/04) · Turn sân khấu chính'
                },
                venue: {
                  en: 'Thăng Long Imperial Citadel · Hanoi',
                  vi: 'Hoàng Thành Thăng Long · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=Bkmn1AxVVyo'
              },
              {
                id: 'bakan_sak15_d2',
                turn: {
                  en: 'Day 2 (Apr 12) · Afternoon Stage Turn',
                  vi: 'Ngày 2 (12/04) · Turn chiều'
                },
                venue: {
                  en: 'Thăng Long Imperial Citadel · Hanoi',
                  vi: 'Hoàng Thành Thăng Long · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=1uezh5aBc54'
              }
            ]
          }
        ]
      },
      {
        id: 'setsubun_2015',
        festival: {
          en: 'Setsubun Cultural Festival 2015',
          vi: 'Lễ hội Setsubun Mùa xuân 2015'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'bakan_setsubun15',
                turn: {
                  en: 'Mar 8, 2015 · Daytime Stage Turn',
                  vi: 'Ngày 08/03/2015 · Turn sân khấu giao lưu'
                },
                venue: {
                  en: 'Hanoi Cultural Stage',
                  vi: 'Sân khấu Giao lưu Văn hóa · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=iRkCaIW-PdQ'
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'otokonara',
    year: '2014',
    eraTag: { en: 'Sō-odori', vi: 'Nhảy tập thể' },
    title: { en: 'Otokonara', vi: 'Otokonara' },
    subtitle: {
      en: '男なら · Early-Days Ensemble Rhythm',
      vi: '男なら · Nhịp phách gắn kết thuở ban đầu'
    },
    image: ASSETS.era.otokonara,
    images: ASSETS.era.otokonaraGallery,
    imgPos: 'center 42%',
    description: {
      en: 'The classic Yosakoi ensemble routine (Sō-odori) Otokonara (男なら) from Nishinami’s 2014 season—cherished memories of early-generation members performing in the team’s signature blue-and-white Chu Văn An pomelo-crest costumes.',
      vi: 'Bài nhảy tập thể (Sō-odori) Otokonara (男なら) gắn liền với mùa hoạt động năm 2014—lưu giữ kỷ niệm của những thế hệ đầu tiên nhà Sóng trong tà áo xanh trắng mang họa tiết hoa và lá bưởi Chu Văn An.'
    },
    link: 'https://www.youtube.com/watch?v=SBTtiyldJXc',
    performances: [
      {
        id: 'spring_matsuri_2014',
        festival: {
          en: 'Spring Cultural Festival Season 2014',
          vi: 'Mùa Lễ hội Văn hóa Việt – Nhật 2014'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'oto_2014_t1',
                turn: {
                  en: 'Mar 2014 · Daytime Stage Turn 1',
                  vi: 'Tháng 03/2014 · Turn sân khấu 1'
                },
                venue: {
                  en: 'Hanoi Exhibition Stage',
                  vi: 'Sân khấu Giao lưu Văn hóa · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=SBTtiyldJXc'
              },
              {
                id: 'oto_2014_t2',
                turn: {
                  en: 'Mar 2014 · Daytime Stage Turn 2',
                  vi: 'Tháng 03/2014 · Turn sân khấu 2'
                },
                venue: {
                  en: 'Hanoi Exhibition Stage',
                  vi: 'Sân khấu Giao lưu Văn hóa · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=TNB6pUD6IVw'
              }
            ]
          }
        ]
      },
      {
        id: 'ulis_20th_2012',
        festival: {
          en: 'ULIS Japanese Faculty 20th Anniversary 2012',
          vi: 'Kỷ niệm 20 năm Khoa tiếng Nhật ĐH Ngoại ngữ (ULIS) 2012'
        },
        groups: [
          {
            type: 'stage',
            turns: [
              {
                id: 'oto_ulis12',
                turn: {
                  en: 'Nov 2012 · Guest Stage Turn',
                  vi: 'Tháng 11/2012 · Turn sân khấu giao lưu'
                },
                venue: {
                  en: 'ULIS Campus Stage · Hanoi',
                  vi: 'Sân khấu ĐH Ngoại ngữ (ULIS) · Hà Nội'
                },
                url: 'https://www.youtube.com/watch?v=jXx1v8F_TdE'
              }
            ]
          }
        ]
      }
    ]
  }
];

export const GALLERY_ITEMS = [
  {
    id: 'team_hero',
    category: 'team',
    badge: { en: 'Official Team', vi: 'Đội hình chính thức' },
    title: {
      en: 'Nishinami Yosakoi — Full Ensemble',
      vi: 'Đại gia đình Nishinami Yosakoi'
    },
    subtitle: {
      en: 'Performing Hạc trên lưng rùa · Hanoi & Tokyo 2026',
      vi: 'Đội hình bài diễn Hạc trên lưng rùa · Mùa lễ hội 2026'
    },
    description: {
      en: 'Official full-team portrait of Nishinami Yosakoi in the two-tone Đông Sơn bronze green and Lê Trung Hưng lacquer red costumes of Hạc trên lưng rùa.',
      vi: 'Ảnh đội hình chính thức của Nishinami Yosakoi trong trang phục hai sắc thái Hạc – Rùa lấy cảm hứng từ đồng xanh Đông Sơn và sơn son thếp vàng thời Lê Trung Hưng.'
    },
    image: ASSETS.teamPortrait || ASSETS.hero,
    images: [ASSETS.teamPortrait || ASSETS.hero],
    initialIndex: 0,
    link: 'https://www.facebook.com/Nishinamiyosakoi'
  },
  ...FESTIVAL_GALLERY_ITEMS,
  ...REPERTOIRE.flatMap((dance) => {
    const imgs = dance.images && dance.images.length ? dance.images : [dance.image];
    return imgs.map((imgSrc, idx) => ({
      id: imgs.length > 1 ? `era_${dance.id}_${idx + 1}` : `era_${dance.id}`,
      category: 'era',
      badge: dance.eraTag,
      title:
        imgs.length > 1
          ? {
              en: `${dance.title.en} (${idx + 1}/${imgs.length})`,
              vi: `${dance.title.vi} (${idx + 1}/${imgs.length})`
            }
          : dance.title,
      subtitle: {
        en: `${dance.year} · ${dance.subtitle.en}`,
        vi: `${dance.year} · ${dance.subtitle.vi}`
      },
      description: dance.description,
      image: imgSrc,
      thumb: imgSrc,
      images: imgs,
      imgPos: dance.imgPos,
      initialIndex: idx,
      link: dance.link
    }));
  })
];
