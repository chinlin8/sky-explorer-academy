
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

export const COMPARISON_DATA: ComparisonData[] = [
  { name: 'A350-1000', range: 16100, capacity: 410, length: 73.8 },
  { name: '777-300ER', range: 13650, capacity: 396, length: 73.9 },
  { name: 'A350-900', range: 15300, capacity: 325, length: 66.8 },
  { name: '787-10', range: 11730, capacity: 330, length: 68.3 }
];

export const RIVALRY_INSIGHTS = [
  {
    title: { en: 'Eco-Hero vs Power-King', zh: '環保小英雄 vs 動力大王者' },
    text: { 
      en: 'The A350 uses futuristic light materials to save fuel, while the 777 uses raw power to carry huge loads.', 
      zh: 'A350 使用先進的輕量化材料來省油，而 777 則用強大的馬力來載運超重的行李。' 
    }
  },
  {
    title: { en: 'Cabin Magic', zh: '客艙小魔法' },
    text: { 
      en: 'A350 has "Airspace" with cool lights to help you sleep, while 777 is famous for its huge windows.', 
      zh: 'A350 有夢幻的彩虹燈光幫你入睡，而 777 則是以巨大的窗戶讓你看風景聞名。' 
    }
  }
];
