import heroPoster from '../assets/hero-poster.jpg';
import heroVideoMp4 from '../assets/hero-loop-hd.mp4';
import heroVideoMobile from '../assets/hero-loop-mobile.mp4';
import aboutBg2 from '../assets/about_bg_2.jpg';
import aboutBg3 from '../assets/about_bg_3.jpg';
import otokonara1 from '../assets/era/otokonara_1.jpg';
import otokonara2 from '../assets/era/otokonara_2.jpg';
import otokonara3 from '../assets/era/otokonara_3.jpg';
import otokonara4 from '../assets/era/otokonara_4.jpg';
import otokonara1Thumb from '../assets/era/otokonara_1_thumb.webp';
import otokonara2Thumb from '../assets/era/otokonara_2_thumb.webp';
import otokonara3Thumb from '../assets/era/otokonara_3_thumb.webp';
import otokonara4Thumb from '../assets/era/otokonara_4_thumb.webp';

/**
 * Bump ASSET_VER whenever replacing an unhashed file in public/images/
 * so returning browsers bypass any previously cached immutable URLs.
 */
export const ASSET_VER = '20261225';
const pub = (path) => `${path}?v=${ASSET_VER}`;

export const ASSETS = {
  heroPoster,
  heroVideoMp4,
  heroVideoMobile,
  hero: pub('/images/vyf2.jpg'),
  heroFallbacks: [
    pub('/images/festivals/vyf2.jpg'),
    pub('/images/vyf2.png'),
    pub('/images/hero.jpg')
  ],
  teamPortrait: pub('/images/hero.jpg'),
  aboutBg: pub('/images/about_bg.jpg'),
  aboutBg2,
  aboutBg3,
  aboutBg3Fallback: pub('/images/festivals/super4.jpg'),
  crest: pub('/images/crest.png'),
  emblem: pub('/images/emblem.png'),
  era: {
    hac_rua: pub('/images/era/hac_rua.jpg'),
    ishin: pub('/images/era/ishin-cover.jpg'),
    ishinLegacy: pub('/images/era/ishin.jpg'),
    yamatodamashii: pub('/images/era/yamatodamashii.jpg'),
    hitotsu: pub('/images/era/hitotsu.jpg'),
    the_dream: pub('/images/era/the_dream.jpg'),
    genpei: pub('/images/era/genpei.jpg'),
    neverland: pub('/images/era/neverland.jpg'),
    shunpuu: pub('/images/era/shunpuu.jpg'),
    bakan_no_kodou: pub('/images/era/bakan_no_kodou.jpg'),
    otokonara: otokonara1,
    otokonaraThumb: otokonara1Thumb,
    otokonaraGallery: [otokonara1, otokonara2, otokonara3, otokonara4],
    otokonaraThumbs: [otokonara1Thumb, otokonara2Thumb, otokonara3Thumb, otokonara4Thumb]
  },
  eraThumbs: {
    hac_rua: pub('/images/era/thumbs/hac_rua.webp'),
    ishin: pub('/images/era/thumbs/ishin-cover.webp'),
    yamatodamashii: pub('/images/era/thumbs/yamatodamashii.webp'),
    hitotsu: pub('/images/era/thumbs/hitotsu.webp'),
    the_dream: pub('/images/era/thumbs/the_dream.webp'),
    genpei: pub('/images/era/thumbs/genpei.webp'),
    neverland: pub('/images/era/thumbs/neverland.webp'),
    shunpuu: pub('/images/era/thumbs/shunpuu.webp'),
    bakan_no_kodou: pub('/images/era/thumbs/bakan_no_kodou.webp'),
    otokonara: otokonara1Thumb
  },
  festivals: {
    akithanhthuy: pub('/images/festivals/akithanhthuy.jpg'),
    kanagawa: pub('/images/festivals/kanagawa.jpg'),
    thainguyen: pub('/images/festivals/thainguyen.jpg'),
    tuyenthanhvien26: pub('/images/festivals/tuyenthanhvien26.jpg'),
    super1: pub('/images/festivals/super1.jpg'),
    super2: pub('/images/festivals/super2.jpg'),
    super3: pub('/images/festivals/super3.jpg'),
    super4: pub('/images/festivals/super4.jpg'),
    super5: pub('/images/festivals/super5.jpg'),
    sinhnhat15_1: pub('/images/festivals/sinhnhat15_1.jpg'),
    sinhnhat15_2: pub('/images/festivals/sinhnhat15_2.jpg'),
    begiangcva1: pub('/images/festivals/begiangcva1.jpg'),
    summer1: pub('/images/festivals/summer1.jpg'),
    vyf2: pub('/images/festivals/vyf2.jpg'),
    vyf3: pub('/images/festivals/vyf3.jpg')
  },
  festivalThumbs: {
    akithanhthuy: pub('/images/festivals/thumbs/akithanhthuy.webp'),
    kanagawa: pub('/images/festivals/thumbs/kanagawa.webp'),
    thainguyen: pub('/images/festivals/thumbs/thainguyen.webp'),
    tuyenthanhvien26: pub('/images/festivals/thumbs/tuyenthanhvien26.webp'),
    super1: pub('/images/festivals/thumbs/super1.webp'),
    super2: pub('/images/festivals/thumbs/super2.webp'),
    super3: pub('/images/festivals/thumbs/super3.webp'),
    super4: pub('/images/festivals/thumbs/super4.webp'),
    super5: pub('/images/festivals/thumbs/super5.webp'),
    sinhnhat15_1: pub('/images/festivals/thumbs/sinhnhat15_1.webp'),
    sinhnhat15_2: pub('/images/festivals/thumbs/sinhnhat15_2.webp'),
    begiangcva1: pub('/images/festivals/thumbs/begiangcva1.webp'),
    summer1: pub('/images/festivals/thumbs/summer1.webp'),
    vyf2: pub('/images/festivals/thumbs/vyf2.webp'),
    vyf3: pub('/images/festivals/thumbs/vyf3.webp')
  }
};
