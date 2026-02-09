
import { AircraftSpec, ComparisonData } from './types';

export const A350_1000_SPECS: AircraftSpec[] = [
  {
    label: { en: 'Overall Length', zh: '飛機總長度' },
    value: { en: '73.79 m (242 ft)', zh: '73.79 公尺' },
    icon: '📏',
    description: { 
      en: 'The "Extra Large" version of the A350 family!', 
      zh: '這是 A350 家族中最強大的「特大號」成員！' 
    }
  },
  {
    label: { en: 'Maximum Range', zh: '最遠航程' },
    value: { en: '16,100 km', zh: '16,100 公里' },
    icon: '🌎',
    description: { 
      en: 'Can fly from Sydney to London without stopping!', 
      zh: '它可以從雪梨一直飛到倫敦，中途完全不用降落休息！' 
    }
  },
  {
    label: { en: 'Seating', zh: '座位數' },
    value: { en: '350 - 410 Seats', zh: '350 - 410 個座位' },
    icon: '💺',
    description: { 
      en: 'Room for many families to fly together.', 
      zh: '非常寬敞，可以載著好多個家庭一起去旅行。' 
    }
  },
  {
    label: { en: 'Engine', zh: '引擎型號' },
    value: { en: 'Trent XWB-97', zh: '勞斯萊斯 Trent XWB-97' },
    icon: '⚙️',
    description: { 
      en: 'Whisper-quiet and very fuel-efficient.', 
      zh: '運作起來非常安靜，而且非常省油環保。' 
    }
  }
];

export const CONCORDE_SPECS: AircraftSpec[] = [
  {
    label: { en: 'Cruising Speed', zh: '巡航速度' },
    value: { en: '2,160 km/h (Mach 2.04)', zh: '2,160 公里/小時 (2.04 馬赫)' },
    icon: '🚀',
    description: { 
      en: 'Faster than a rifle bullet! It could cross the Atlantic in 3 hours.', 
      zh: '比子彈還快！跨越大西洋只需要不到 3.5 小時，比太陽還快！' 
    }
  },
  {
    label: { en: 'Unique Nose', zh: '傳奇機鼻' },
    value: { en: 'Droop Nose', zh: '下垂式可調機鼻' },
    icon: '👃',
    description: { 
      en: 'The nose points down during landing so pilots can see the runway!', 
      zh: '降落時機鼻會低頭，好讓飛行員看清楚跑道，超帥的！' 
    }
  },
  {
    label: { en: 'Maximum Range', zh: '最遠航程' },
    value: { en: '7,222 km', zh: '7,222 公里' },
    icon: '🌎',
    description: { 
      en: 'Short range but incredibly fast—built for speed, not distance.', 
      zh: '雖然飛得不遠，但它是為了極速而生的「天空法拉利」。' 
    }
  },
  {
    label: { en: 'Engine Type', zh: '引擎動力' },
    value: { en: 'Olympus 593 Turbojets', zh: '奧林帕斯 593 噴射引擎' },
    icon: '🔥',
    description: { 
      en: 'Equipped with afterburners, just like a fighter jet!', 
      zh: '配備後燃器，起飛時會噴出巨大火焰，就像戰鬥機一樣！' 
    }
  }
];

export const B777_300ER_SPECS: AircraftSpec[] = [
  {
    label: { en: 'Overall Length', zh: '飛機總長度' },
    value: { en: '73.9 m (242 ft)', zh: '73.9 公尺' },
    icon: '📏',
    description: { 
      en: 'The legendary "Big Twin" of the skies.', 
      zh: '天空中的傳奇「大雙發」飛機，非常長！' 
    }
  },
  {
    label: { en: 'Maximum Range', zh: '最遠航程' },
    value: { en: '13,650 km', zh: '13,650 公里' },
    icon: '🌎',
    description: { 
      en: 'The reliable king of long-distance travel.', 
      zh: '它是長途旅行中最可靠的高手。' 
    }
  },
  {
    label: { en: 'Seating', zh: '座位數' },
    value: { en: '365 - 396 Seats', zh: '365 - 396 個座位' },
    icon: '💺',
    description: { 
      en: 'Famous for having lots of room for passengers.', 
      zh: '以載客量大、座位舒適而聞名全球。' 
    }
  },
  {
    label: { en: 'Engine', zh: '引擎型號' },
    value: { en: 'GE90-115B', zh: '奇異 GE90-115B' },
    icon: '⚙️',
    description: { 
      en: 'The world\'s most powerful jet engine of its time!', 
      zh: '它擁有當時世界上推力最強大的噴射引擎！' 
    }
  }
];

export const B747_400_SPECS: AircraftSpec[] = [
  {
    label: { en: 'Overall Length', zh: '飛機總長度' },
    value: { en: '70.66 m (231 ft)', zh: '70.66 公尺' },
    icon: '📏',
    description: { 
      en: 'The "Queen of the Skies" with its famous upper deck hump.', 
      zh: '擁有著名的「駝峰」二層甲板，被譽為「空中皇后」。' 
    }
  },
  {
    label: { en: 'Maximum Range', zh: '最遠航程' },
    value: { en: '13,450 km', zh: '13,450 公里' },
    icon: '🌎',
    description: { 
      en: 'Changed the way we travel across oceans forever.', 
      zh: '徹底改變了我們跨越海洋旅行的方式。' 
    }
  },
  {
    label: { en: 'Seating', zh: '座位數' },
    value: { en: '416 - 524 Seats', zh: '416 - 524 個座位' },
    icon: '💺',
    description: { 
      en: 'A massive flying hotel with two floors!', 
      zh: '像是一座會飛的巨型旅館，還有兩層樓喔！' 
    }
  },
  {
    label: { en: 'Engine Count', zh: '引擎數量' },
    value: { en: '4 Engines', zh: '4 具噴射引擎' },
    icon: '⚙️',
    description: { 
      en: 'Extra safety and power with four giant engines.', 
      zh: '擁有四具大引擎，提供雙倍的安全感與動力。' 
    }
  }
];

export const A380_800_SPECS: AircraftSpec[] = [
  {
    label: { en: 'Overall Length', zh: '飛機總長度' },
    value: { en: '72.7 m (238 ft)', zh: '72.7 公尺' },
    icon: '📏',
    description: { 
      en: 'A bit shorter than the A350, but much wider and taller!', 
      zh: '雖然比 A350 短一點點，但它更寬、更高，是個超級巨人！' 
    }
  },
  {
    label: { en: 'Maximum Range', zh: '最遠航程' },
    value: { en: '15,200 km', zh: '15,200 公里' },
    icon: '🌎',
    description: { 
      en: 'Can fly non-stop between continents with ease.', 
      zh: '可以輕鬆跨越各大洲，長時間在雲端漫步。' 
    }
  },
  {
    label: { en: 'Seating', zh: '座位數' },
    value: { en: '525 - 853 Seats', zh: '525 - 853 個座位' },
    icon: '💺',
    description: { 
      en: 'The worlds largest passenger plane with two full floors!', 
      zh: '全世界最大的客機，擁有上下兩層完整的「大客廳」！' 
    }
  },
  {
    label: { en: 'Unique Feature', zh: '獨特設計' },
    value: { en: 'Double Decker', zh: '全機雙層甲板' },
    icon: '🏢',
    description: { 
      en: 'Like a giant double-decker bus, but for the sky!', 
      zh: '就像天空中的巨大雙層巴士，樓上樓下都可以坐人喔！' 
    }
  }
];

export const B787_10_SPECS: AircraftSpec[] = [
  {
    label: { en: 'Overall Length', zh: '飛機總長度' },
    value: { en: '68.3 m (224 ft)', zh: '68.3 公尺' },
    icon: '📏',
    description: { 
      en: 'The longest member of the Dreamliner family.', 
      zh: '它是夢幻客機家族中最長的一位成員！' 
    }
  },
  {
    label: { en: 'Maximum Range', zh: '最遠航程' },
    value: { en: '11,730 km', zh: '11,730 公里' },
    icon: '🌎',
    description: { 
      en: 'Very efficient for medium-to-long adventure trips.', 
      zh: '非常節能，是中長途探險旅行的省油高手。' 
    }
  },
  {
    label: { en: 'Magic Windows', zh: '魔法窗戶' },
    value: { en: 'Electronic Dimming', zh: '電子調光窗' },
    icon: '🪄',
    description: { 
      en: 'No plastic shades! You can dim the windows with a button.', 
      zh: '沒有傳統遮陽板！只要按個鈕，窗戶就會像變魔術一樣變暗。' 
    }
  },
  {
    label: { en: 'Seating', zh: '座位數' },
    value: { en: '330 - 440 Seats', zh: '330 - 440 個座位' },
    icon: '💺',
    description: { 
      en: 'Designed to make you feel less tired after a long flight.', 
      zh: '獨特的加壓設計，讓你下飛機後一點也不覺得累！' 
    }
  }
];

export const COMPARISON_DATA: ComparisonData[] = [
  { name: 'Concorde', range: 7222, capacity: 100, length: 61.7, speed: 2160 },
  { name: '747-400', range: 13450, capacity: 416, length: 70.7, speed: 912 },
  { name: 'A350-1000', range: 16100, capacity: 410, length: 73.8, speed: 903 },
  { name: 'A380-800', range: 15200, capacity: 525, length: 72.7, speed: 903 },
  { name: '787-10', range: 11730, capacity: 330, length: 68.3, speed: 903 },
  { name: '777-300ER', range: 13650, capacity: 396, length: 73.9, speed: 892 }
];

export const RIVALRY_INSIGHTS = [
  {
    title: { en: 'The Supersonic Legend', zh: '超越音速的傳說' },
    text: { 
      en: 'The Concorde was so fast that it could arrive in New York before it even took off from London (due to time zones)!', 
      zh: '協和號快到不可思議！因為時差關係，如果你從倫敦出發，抵達紐約的時間甚至比出發時間還早，簡直是時光機！' 
    }
  },
  {
    title: { en: 'The Speed Gap', zh: '巨大的速度差距' },
    text: { 
      en: 'While modern jets fly at 900 km/h, the Concorde FLEW at 2,160 km/h. That is like comparing a bicycle to a race car!', 
      zh: '現代客機時速約 900 公里，但協和號高達 2,160 公里。這就像是拿腳踏車跟賽車在比速度一樣！' 
    }
  },
  {
    title: { en: 'The Droop Nose Mystery', zh: '會低頭的機鼻秘密' },
    text: { 
      en: 'Concorde had a long pointy nose for speed, but it had to "droop" down so pilots could see the ground during landing.', 
      zh: '為了飛得快，協和號有尖尖長長的鼻子，但降落時它必須「低頭」，飛行員才看得到地面的跑道喔！' 
    }
  }
];
