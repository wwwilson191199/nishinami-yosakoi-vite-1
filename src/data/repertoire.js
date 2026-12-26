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

const RAW_REPERTOIRE = [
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
      en: 'In Vietnamese culture, the Crane and the Turtle symbolize an enduring bond. The crane embodies motion—soaring gracefully across open skies on the wind of ambition—while the turtle embodies stillness—rooted in water and Mother Earth with steadfast resilience. Seemingly opposite, the two unite in unconditional friendship, turning difference into mutual strength rather than a barrier. The routine tells Nishinami’s own story: members meeting, standing side by side through every challenge, and carrying the passionate spirit of the House of Waves out into a wider world.',
      vi: 'Trong văn hoá Việt Nam, Hạc và Rùa là biểu tượng mang nhiều ý nghĩa khác nhau, trong đó có sự gắn kết bền chặt. Một bên là hạc - biểu tượng của yếu tố động, là cánh chim duyên dáng liệng giữa bầu trời rộng lớn, lướt theo ngọn gió mang theo khát vọng vươn xa. Một bên là rùa - biểu tượng của yếu tố tĩnh, là sinh vật của nước gần gũi với đất mẹ mang trong mình sự vững vàng, kiên định. Hai cá thể tưởng chừng trái ngược lại gắn kết với nhau bằng một tình bằng hữu vô điều kiện. Hạc và rùa không chỉ giúp nhau vượt qua khó khăn mà còn tạo nên một mối liên kết không thể tách rời - nơi sự khác biệt không phải rào cản, mà là sức mạnh tương trợ lẫn nhau để cùng nhau tiến bước. Bài diễn thể hiện câu chuyện của Nishinami, nơi các thành viên nhà Sóng đã gặp gỡ nhau và sát cánh bên nhau để vượt qua mọi khó khăn, thử thách, cùng cố gắng vươn xa mang tinh thần nhiệt huyết của nhà Sóng ra thế giới mới.'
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
                url: 'https://www.youtube.com/watch?v=_GiLgEG6IzA'
              },
              {
                id: 'sup26_parade_recap',
                turn: {
                  en: 'Days 1–2 (Aug 29–30) · Avenue Parade & Stage Set',
                  vi: 'Ngày 1–2 (29–30/08) · Tổng hợp Diễu hành & Sân khấu'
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
                url: 'https://www.youtube.com/watch?v=zIQI7tMgbDY'
              },
              {
                id: 'sup26_d1_yoyogi',
                turn: {
                  en: 'Day 1 (Aug 29) · Afternoon Turn',
                  vi: 'Ngày 1 (29/08) · Turn chiều'
                },
                url: 'https://www.youtube.com/watch?v=rPhLr-T4E0s'
              },
              {
                id: 'sup26_d2_harajuku',
                turn: {
                  en: 'Day 2 (Aug 30) · Morning Turn',
                  vi: 'Ngày 2 (30/08) · Turn sáng'
                },
                url: 'https://www.youtube.com/watch?v=mZDFQbodwdU'
              },
              {
                id: 'sup26_d2_jingu4k',
                turn: {
                  en: 'Day 2 (Aug 30) · Afternoon Turn [4K]',
                  vi: 'Ngày 2 (30/08) · Turn chiều [4K]'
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
                url: 'https://www.youtube.com/watch?v=PxE8HaLDJFQ'
              },
              {
                id: 'vyf26_d2_morn',
                turn: {
                  en: 'Day 2 (Apr 26) · Morning Turn (Set 1)',
                  vi: 'Ngày 2 (26/04) · Turn sáng (Lượt 1)'
                },
                url: 'https://www.youtube.com/watch?v=QrFMws9z0RI'
              },
              {
                id: 'vyf26_d2_aft',
                turn: {
                  en: 'Day 2 (Apr 26) · Afternoon Turn (Set 2)',
                  vi: 'Ngày 2 (26/04) · Turn chiều (Lượt 2)'
                },
                url: 'https://www.youtube.com/watch?v=4QKch2XYiBY'
              },
              {
                id: 'vyf26_d2_eve',
                turn: {
                  en: 'Day 2 (Apr 26) · Evening Turn',
                  vi: 'Ngày 2 (26/04) · Turn tối'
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
                url: 'https://www.youtube.com/watch?v=yHxFcsQqIyI'
              },
              {
                id: 'aki26_d2_morn',
                turn: {
                  en: 'Day 2 (Nov 22) · Morning Turn',
                  vi: 'Ngày 2 (22/11) · Turn sáng'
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
                url: 'https://www.youtube.com/watch?v=oDyTJzfnycc'
              },
              {
                id: 'kana26_d2_morn',
                turn: {
                  en: 'Day 2 (Nov 15) · Morning Turn',
                  vi: 'Ngày 2 (15/11) · Turn sáng'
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
    fallbackImage: ASSETS.era.ishinLegacy,
    imgPos: 'center 70%',
    description: {
      en: 'Ishin no Kotodama is an anthem of yearning for freedom—of those who dare to dream and dare to act. The Restoration patriots of old lived with everything they had and left an indelible mark on history, echoing the lyric: “Let us make this colorless world brim with meaning.” The routine conveys a message of living wholeheartedly, creating purpose in life, and leaving behind a mark of one’s own.',
      vi: 'Ishin no Kotodama là một khúc ca của khát vọng tự do, của những con người dám ước mơ và dám thực hiện. Những Duy Tân Chí Sĩ năm xưa đã sống hết mình và để lại dấu ấn không thể phai trong dòng chảy lịch sử – đúng như câu hát: “Ta phải làm cho thế giới vô vị này trở nên đầy ý vị”. Bài diễn gửi gắm thông điệp về khát vọng sống hết mình, tạo ý nghĩa cho đời và để lại dấu ấn của riêng mình.'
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
                url: 'https://www.youtube.com/watch?v=ZNaDmmG0iFs'
              },
              {
                id: 'ishin_vyf25_d2_morn',
                turn: {
                  en: 'Day 2 (Apr 27) · Morning Turn (Set 1)',
                  vi: 'Ngày 2 (27/04) · Turn sáng (Lượt 1)'
                },
                url: 'https://www.youtube.com/watch?v=O4ajJJlONCE'
              },
              {
                id: 'ishin_vyf25_d2_aft',
                turn: {
                  en: 'Day 2 (Apr 27) · Afternoon Turn (Set 2)',
                  vi: 'Ngày 2 (27/04) · Turn chiều (Lượt 2)'
                },
                url: 'https://www.youtube.com/watch?v=9U0GJm6-KfI'
              },
              {
                id: 'ishin_vyf25_main',
                turn: {
                  en: 'Day 2 (Apr 27) · Evening Main Stage',
                  vi: 'Ngày 2 (27/04) · Turn tối sân khấu chính'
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
                url: 'https://www.youtube.com/watch?v=aFYZ77JZxi0'
              },
              {
                id: 'ishin_aki25_d2',
                turn: {
                  en: 'Day 2 (Nov 30) · Morning Turn',
                  vi: 'Ngày 2 (30/11) · Turn sáng'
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
                url: 'https://www.youtube.com/watch?v=skDSVrLZ5IQ'
              },
              {
                id: 'ishin_cva16',
                turn: {
                  en: 'May 2016 · Chu Văn An Closing Ceremony',
                  vi: 'Tháng 05/2016 · Turn Lễ Bế giảng THPT Chu Văn An'
                },
                url: 'https://www.youtube.com/watch?v=BgvKy5Qmo4A'
              },
              {
                id: 'ishin_mix16',
                turn: {
                  en: '2016 Season · Multi-Stage Compilation (Lyric)',
                  vi: 'Mùa 2016 · Tổng hợp các ca diễn (Lyric)'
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
      en: 'Yamato Damashii revives the heroic spirit of Japanese patriots and samurai deeply devoted to their nation’s destiny and driven to reform and uplift their homeland. The routine conveys unwavering willpower and determination in the face of hardship: no matter how turbulent the world or how thorny the road ahead, we press forward and hold fast to our spirit, worthy of the “Yamato ethos.”',
      vi: 'Yamato Damashii tái hiện tinh thần hào hùng của những danh sĩ và samurai Nhật Bản, những con người luôn đau đáu với vận mệnh đất nước và khát vọng cải cách, đưa đất nước đi lên. Bài diễn truyền tải thông điệp về ý chí kiên cường và lòng quyết tâm trước mọi khó khăn, thử thách. Dù thế giới có biến động hay con đường phía trước có chông gai đến đâu, chúng ta vẫn phải tiến lên, và giữ vững tinh thần, để không thẹn với “khí phách Yamato”.'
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
      en: 'Retells the Genpei War between the Taira and Minamoto clans, culminating in the naval Battle of Dan-no-ura where the Minamoto victory ushered in a new era of the samurai. Out of this historical conflict, the routine expresses a longing for a peaceful world—where only the sound of Naruko clappers echoes, never the gunfire of war.',
      vi: 'Bài diễn kể lại cuộc chiến Genpei, cuộc chiến tranh giữa hai gia tộc Taira và Minamoto, kết thúc bằng trận hải chiến Dan-no-ura với thắng lợi dành cho gia tộc Minamoto, mở ra một thời đại mới của samurai. Từ cuộc chiến này, bài diễn thể hiện khát vọng về một thế giới hoà bình, nơi chỉ có tiếng Naruko vang lên chứ không phải tiếng súng đạn của chiến tranh.'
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
      en: 'Neverland is a fairy-tale realm where time seems to stand still, where children play freely and preserve their pure innocence away from daily worries. For Nishinami, the House of Waves is our own Neverland—where we can set aside adult burdens, shed the thorny armor of growing up, and return to being carefree kids united by our love for Yosakoi every time we meet. That is the very inspiration and meaning Nishi poured into creating Neverland.',
      vi: 'Neverland là vùng đất thần tiên, nơi thời gian dường như ngừng trôi, nơi trẻ em được thoả sức vui đùa, giữ mãi sự hồn nhiên, ngây thơ của mình mà không cần phải lo nghĩ về những bộn bề của cuộc sống thường ngày. Với Nishinami, nhà Sóng chính là một Neverland của chúng mình, nơi chúng mình có thể gạt hết mọi gánh nặng của người lớn, cởi bỏ chiếc áo gai góc của sự trưởng thành, để trở lại thành những cô nhóc, cậu nhóc cùng chung niềm đam mê Yosakoi mỗi khi gặp nhau. Đó cũng chính là cảm hứng và ý nghĩa mà Nishi mong muốn thể hiện khi dựng lên bài diễn Neverland này.'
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
                url: 'https://www.youtube.com/watch?v=pGGeg5QLpXg'
              },
              {
                id: 'nev_vyf23_aft',
                turn: {
                  en: 'Apr 23 · Afternoon Turn',
                  vi: 'Ngày 23/04 · Turn chiều'
                },
                url: 'https://www.youtube.com/watch?v=ls6lCExkxl4'
              },
              {
                id: 'nev_vyf23_4k',
                turn: {
                  en: 'Apr 2023 · Main Stage Showcase [4K]',
                  vi: 'Tháng 04/2023 · Turn sân khấu chính [4K]'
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
                url: 'https://www.youtube.com/watch?v=pGcIn-mjL2I'
              },
              {
                id: 'nev_kana23_t2',
                turn: {
                  en: 'Nov 2023 · Stage Turn 2',
                  vi: 'Tháng 11/2023 · Turn sân khấu 2'
                },
                url: 'https://www.youtube.com/watch?v=-Dsh_gvjCck'
              },
              {
                id: 'nev_kana23_t3',
                turn: {
                  en: 'Nov 2023 · Stage Turn 3',
                  vi: 'Tháng 11/2023 · Turn sân khấu 3'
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
      en: 'Hitotsu begins with a story of young romance where two people find each other through Yosakoi, before expanding into a celebration of friendship and camaraderie among teammates united side by side through the dance. Even as each person walks a different path in life with their own choices and reflections, affection for one’s teammates remains an enduring thread transcending distance and time.',
      vi: 'Hitotsu bắt đầu từ câu chuyện tình yêu đôi lứa, nơi hai người tìm thấy nhau nhờ Yosakoi. Để từ đó, bài diễn mở rộng thành câu chuyện về tình bạn, tình đồng đội nhờ Yosakoi mà gặp được nhau, sát cánh bên nhau. Dù mỗi người có thể đi trên những con đường khác nhau, mang theo những tâm tư và lựa chọn riêng, tình cảm dành cho những người đồng đội vẫn luôn là sợi dây gắn kết vượt qua mọi khoảng cách về không gian và thời gian.'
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
                url: 'https://www.youtube.com/watch?v=CXFMZmKHimo'
              },
              {
                id: 'hit_sak19_d1_aft',
                turn: {
                  en: 'Day 1 (Mar 30) · Afternoon Turn',
                  vi: 'Ngày 1 (30/03) · Turn chiều'
                },
                url: 'https://www.youtube.com/watch?v=Slok8dzJ3Fg'
              },
              {
                id: 'hit_sak19_4k',
                turn: {
                  en: 'Mar 30 · Main Stage Showcase [4K]',
                  vi: 'Ngày 30/03 · Turn sân khấu chính [4K]'
                },
                url: 'https://www.youtube.com/watch?v=8MTtPXcMskw'
              },
              {
                id: 'hit_sak19_mix',
                turn: {
                  en: '2019 Season · Official Mix Stage Cut',
                  vi: 'Mùa 2019 · Bản tổng hợp Mix Stage'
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
      en: 'Titled in full Irodori Runway – The Dream Matenrou and licensed from Saitama-based team Yubukai (Yuumaikai), this routine carries a message of dreams and aspiration toward a bright future where everyone can hold their head high and walk confidently along their chosen path. It also marked a transformative milestone for Nishinami—our first time exploring a new theatrical style with distinct male and female performance roles.',
      vi: 'Bài diễn có tên đầy đủ là Irodori Runway - The Dream Mantenrou, với bản quyền thuộc đội Yuumaika ở tỉnh Saitama. Bài diễn mang thông điệp về ước mơ và khát vọng về một tương lai tươi sáng, nơi mỗi người trong chúng ta có thể tự tin ngẩng cao đầu, vững bước trên con đường mình đã chọn. Bài diễn cũng đánh dấu một bước chuyển mình của Nishinami, khi lần đầu trải nghiệm một phong cách biểu diễn mới và có sự phân vai trò nam nữ.'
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
      en: 'Licensed from Bakankiheitai, Shunpuu no Todoroki bears the signature style of the team—uniting the fierce strength of the samurai with the captivating grace of the geisha in Japanese culture.',
      vi: 'Là bài diễn thuộc bản quyền của Bakankiheitai, Shunpuu no Todoroki mang đậm phong cách của đội, vừa có sự mạnh mẽ của các samurai, vừa có nét kiều diễm của các geisha trong văn hoá Nhật Bản.'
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
                url: 'https://www.youtube.com/watch?v=4Zdbf66NWp0'
              },
              {
                id: 'shun_gl17_alt',
                turn: {
                  en: 'Apr 16, 2017 · Daytime Stage Cam',
                  vi: 'Ngày 16/04/2017 · Turn giao lưu ban ngày'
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
      en: 'Carrying the spirit of Takasugi Shinsaku through the verse “Sanzen sekai no karasu wo koroshi” alongside Shimonoseki’s signature Heike Odori folk dance, Bakan no Kodou blends the unyielding valor of samurai, the supple grace of geisha, and the festive joy of Heike Odori. Above all, it marks the official milestone of the enduring sister-team bond between Nishinami and Bakankiheitai.',
      vi: 'Bài diễn mang tinh thần của Takasugi Shinsaku với câu vè “Sanzen sekai no karasu wo koroshi” và điệu múa Heike Odori đặc trưng của vùng đất Shimonoseki. Bài diễn là sự kết hợp độc đáo giữa khí phách mạnh mẽ, kiên cường của những samurai, nét duyên dáng, uyển chuyển của các geisha và không khí tươi vui, rộn ràng của điệu múa Heike Odori. Đặc biệt, Bakan no Kodou là cột mốc chính thức của tình chị em kết nghĩa bền chặt giữa Nishinami và các bác Bakankiheitai.'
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
                url: 'https://www.youtube.com/watch?v=Bkmn1AxVVyo'
              },
              {
                id: 'bakan_sak15_d2',
                turn: {
                  en: 'Day 2 (Apr 12) · Afternoon Stage Turn',
                  vi: 'Ngày 2 (12/04) · Turn chiều'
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
    thumb: ASSETS.era.otokonaraThumb,
    images: ASSETS.era.otokonaraGallery,
    thumbs: ASSETS.era.otokonaraThumbs,
    imgPos: 'center 42%',
    description: {
      en: 'Nishinami Yosakoi’s very first official routine, licensed from Bakankiheitai, conveying a message of willpower, courage, and resilient determination. Otokonara also marked the House of Waves’ first appearance on a major stage at Sakura Matsuri 2014 and sparked the fateful bond between Nishinami and Bakankiheitai.',
      vi: 'Là bài diễn chính thức đầu tiên của Nishinami Yosakoi với bản quyền thuộc về đội Bakankiheitai, mang thông điệp về ý chí, bản lĩnh và tinh thần kiên cường của một người đàn ông. Bài diễn cũng đánh dấu cột mốc lần đầu tiên đứng trên sân khấu lớn tại Lễ hội Sakura Matsuri 2014 của nhà Sóng và là điểm khởi đầu của mối lương duyên với Bakankiheitai.'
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
                url: 'https://www.youtube.com/watch?v=SBTtiyldJXc'
              },
              {
                id: 'oto_2014_t2',
                turn: {
                  en: 'Mar 2014 · Daytime Stage Turn 2',
                  vi: 'Tháng 03/2014 · Turn sân khấu 2'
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
                url: 'https://www.youtube.com/watch?v=jXx1v8F_TdE'
              }
            ]
          }
        ]
      }
    ]
  }
];

export const REPERTOIRE = RAW_REPERTOIRE.map((dance) => {
  if (!dance.performances?.length) {
    return { ...dance, totalVideos: 0 };
  }
  const sortedPerfs = sortPerformancesByPriority(dance.performances).map((fest) => {
    let festVideos = 0;
    for (const grp of fest.groups || []) {
      festVideos += grp.turns?.length || 0;
    }
    return { ...fest, totalVideos: festVideos };
  });
  const totalVideos = sortedPerfs.reduce((sum, f) => sum + f.totalVideos, 0);
  return {
    ...dance,
    performances: sortedPerfs,
    totalVideos
  };
});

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
      thumb: dance.thumbs?.[idx] || ASSETS.eraThumbs?.[dance.id] || imgSrc,
      fallbackImage: dance.fallbackImage,
      images: imgs,
      imgPos: dance.imgPos,
      initialIndex: idx,
      link: dance.link
    }));
  })
];
