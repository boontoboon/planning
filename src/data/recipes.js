// ============================================================
//  CRAFTDEX — Recipe Data
//  Grid 규칙: 3×3 배열, null = 빈 슬롯, string = 아이템 ID
//  Row 0 = 상단, Col 0 = 좌측
// ============================================================

// ── 초성 검색 유틸 ─────────────────────────────────────────
const INITIALS = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ']

export function getChosung(text) {
  return [...text].map(char => {
    const code = char.charCodeAt(0) - 0xAC00
    if (code < 0 || code > 11171) return char
    return INITIALS[Math.floor(code / 588)]
  }).join('')
}

// ── 제작 불가 기본 재료 ────────────────────────────────────
export const materials = {
  oak_log:        { name: '참나무 원목',    nameEn: 'Oak Log',          emoji: '🪵' },
  cobblestone:    { name: '조약돌',         nameEn: 'Cobblestone',      emoji: '🪨' },
  iron_ingot:     { name: '철 주괴',        nameEn: 'Iron Ingot',        emoji: '⬜' },
  gold_ingot:     { name: '금 주괴',        nameEn: 'Gold Ingot',        emoji: '🟡' },
  diamond:        { name: '다이아몬드',      nameEn: 'Diamond',           emoji: '💎' },
  string:         { name: '실',             nameEn: 'String',            emoji: '🧵' },
  slime_ball:     { name: '슬라임볼',        nameEn: 'Slime Ball',        emoji: '🟢' },
  redstone:       { name: '레드스톤 가루',   nameEn: 'Redstone Dust',     emoji: '🔴' },
  quartz:         { name: '네더 석영',       nameEn: 'Nether Quartz',     emoji: '◻️' },
  glass:          { name: '유리',           nameEn: 'Glass',             emoji: '🔷' },
  stone:          { name: '돌',             nameEn: 'Stone',             emoji: '🩶' },
  wheat:          { name: '밀',             nameEn: 'Wheat',             emoji: '🌾' },
  sugar_cane:     { name: '사탕수수',        nameEn: 'Sugar Cane',        emoji: '🌿' },
  egg:            { name: '달걀',           nameEn: 'Egg',               emoji: '🥚' },
  milk_bucket:    { name: '우유 양동이',     nameEn: 'Milk Bucket',       emoji: '🥛' },
  cocoa_beans:    { name: '코코아 콩',       nameEn: 'Cocoa Beans',       emoji: '🟤' },
  pumpkin:        { name: '호박',           nameEn: 'Pumpkin',           emoji: '🎃' },
  coal:           { name: '석탄',           nameEn: 'Coal',              emoji: '⚫' },
  leather:        { name: '가죽',           nameEn: 'Leather',           emoji: '🟫' },
}

// ── 인기 아이템 ────────────────────────────────────────────
export const popularIds = [
  'iron_pickaxe', 'diamond_sword', 'bow',
  'piston', 'sticky_piston', 'crafting_table',
  'chest', 'furnace', 'dispenser', 'repeater',
]

// ── 레시피 목록 ────────────────────────────────────────────
export const recipes = [

  // ════════════════════════════════════
  //  도구 / 무기  (tools)
  // ════════════════════════════════════
  {
    id: 'wooden_pickaxe',
    name: '나무 곡괭이',
    nameEn: 'Wooden Pickaxe',
    category: 'tools',
    emoji: '⛏️',
    output: { count: 1 },
    grid: [
      ['oak_planks', 'oak_planks', 'oak_planks'],
      [null,         'stick',      null        ],
      [null,         'stick',      null        ],
    ],
    ingredients: [
      { id: 'oak_planks', count: 3 },
      { id: 'stick',      count: 2 },
    ],
  },
  {
    id: 'stone_pickaxe',
    name: '돌 곡괭이',
    nameEn: 'Stone Pickaxe',
    category: 'tools',
    emoji: '⛏️',
    output: { count: 1 },
    grid: [
      ['cobblestone', 'cobblestone', 'cobblestone'],
      [null,          'stick',       null         ],
      [null,          'stick',       null         ],
    ],
    ingredients: [
      { id: 'cobblestone', count: 3 },
      { id: 'stick',       count: 2 },
    ],
  },
  {
    id: 'iron_pickaxe',
    name: '철 곡괭이',
    nameEn: 'Iron Pickaxe',
    category: 'tools',
    emoji: '⛏️',
    output: { count: 1 },
    grid: [
      ['iron_ingot', 'iron_ingot', 'iron_ingot'],
      [null,         'stick',      null        ],
      [null,         'stick',      null        ],
    ],
    ingredients: [
      { id: 'iron_ingot', count: 3 },
      { id: 'stick',      count: 2 },
    ],
  },
  {
    id: 'golden_pickaxe',
    name: '금 곡괭이',
    nameEn: 'Golden Pickaxe',
    category: 'tools',
    emoji: '⛏️',
    output: { count: 1 },
    grid: [
      ['gold_ingot', 'gold_ingot', 'gold_ingot'],
      [null,         'stick',      null        ],
      [null,         'stick',      null        ],
    ],
    ingredients: [
      { id: 'gold_ingot', count: 3 },
      { id: 'stick',      count: 2 },
    ],
  },
  {
    id: 'diamond_pickaxe',
    name: '다이아몬드 곡괭이',
    nameEn: 'Diamond Pickaxe',
    category: 'tools',
    emoji: '⛏️',
    output: { count: 1 },
    grid: [
      ['diamond', 'diamond', 'diamond'],
      [null,      'stick',   null     ],
      [null,      'stick',   null     ],
    ],
    ingredients: [
      { id: 'diamond', count: 3 },
      { id: 'stick',   count: 2 },
    ],
  },
  {
    id: 'wooden_axe',
    name: '나무 도끼',
    nameEn: 'Wooden Axe',
    category: 'tools',
    emoji: '🪓',
    output: { count: 1 },
    grid: [
      ['oak_planks', 'oak_planks', null ],
      ['oak_planks', 'stick',      null ],
      [null,         'stick',      null ],
    ],
    ingredients: [
      { id: 'oak_planks', count: 3 },
      { id: 'stick',      count: 2 },
    ],
  },
  {
    id: 'iron_axe',
    name: '철 도끼',
    nameEn: 'Iron Axe',
    category: 'tools',
    emoji: '🪓',
    output: { count: 1 },
    grid: [
      ['iron_ingot', 'iron_ingot', null ],
      ['iron_ingot', 'stick',      null ],
      [null,         'stick',      null ],
    ],
    ingredients: [
      { id: 'iron_ingot', count: 3 },
      { id: 'stick',      count: 2 },
    ],
  },
  {
    id: 'diamond_axe',
    name: '다이아몬드 도끼',
    nameEn: 'Diamond Axe',
    category: 'tools',
    emoji: '🪓',
    output: { count: 1 },
    grid: [
      ['diamond', 'diamond', null ],
      ['diamond', 'stick',   null ],
      [null,      'stick',   null ],
    ],
    ingredients: [
      { id: 'diamond', count: 3 },
      { id: 'stick',   count: 2 },
    ],
  },
  {
    id: 'wooden_sword',
    name: '나무 검',
    nameEn: 'Wooden Sword',
    category: 'tools',
    emoji: '⚔️',
    output: { count: 1 },
    grid: [
      [null, 'oak_planks', null ],
      [null, 'oak_planks', null ],
      [null, 'stick',      null ],
    ],
    ingredients: [
      { id: 'oak_planks', count: 2 },
      { id: 'stick',      count: 1 },
    ],
  },
  {
    id: 'iron_sword',
    name: '철 검',
    nameEn: 'Iron Sword',
    category: 'tools',
    emoji: '⚔️',
    output: { count: 1 },
    grid: [
      [null, 'iron_ingot', null ],
      [null, 'iron_ingot', null ],
      [null, 'stick',      null ],
    ],
    ingredients: [
      { id: 'iron_ingot', count: 2 },
      { id: 'stick',      count: 1 },
    ],
  },
  {
    id: 'diamond_sword',
    name: '다이아몬드 검',
    nameEn: 'Diamond Sword',
    category: 'tools',
    emoji: '⚔️',
    output: { count: 1 },
    grid: [
      [null, 'diamond', null ],
      [null, 'diamond', null ],
      [null, 'stick',   null ],
    ],
    ingredients: [
      { id: 'diamond', count: 2 },
      { id: 'stick',   count: 1 },
    ],
  },
  {
    id: 'bow',
    name: '활',
    nameEn: 'Bow',
    category: 'tools',
    emoji: '🏹',
    output: { count: 1 },
    grid: [
      [null,    'stick', 'string'],
      ['stick', null,    'string'],
      [null,    'stick', 'string'],
    ],
    ingredients: [
      { id: 'stick',  count: 3 },
      { id: 'string', count: 3 },
    ],
  },
  {
    id: 'shield',
    name: '방패',
    nameEn: 'Shield',
    category: 'tools',
    emoji: '🛡️',
    output: { count: 1 },
    grid: [
      ['oak_planks', 'iron_ingot', 'oak_planks'],
      ['oak_planks', 'oak_planks', 'oak_planks'],
      [null,         'oak_planks', null        ],
    ],
    ingredients: [
      { id: 'oak_planks', count: 6 },
      { id: 'iron_ingot', count: 1 },
    ],
  },
  {
    id: 'iron_shovel',
    name: '철 삽',
    nameEn: 'Iron Shovel',
    category: 'tools',
    emoji: '🪣',
    output: { count: 1 },
    grid: [
      [null, 'iron_ingot', null ],
      [null, 'stick',      null ],
      [null, 'stick',      null ],
    ],
    ingredients: [
      { id: 'iron_ingot', count: 1 },
      { id: 'stick',      count: 2 },
    ],
  },

  // ════════════════════════════════════
  //  블록  (blocks)
  // ════════════════════════════════════
  {
    id: 'crafting_table',
    name: '제작대',
    nameEn: 'Crafting Table',
    category: 'blocks',
    emoji: '🪵',
    output: { count: 1 },
    grid: [
      ['oak_planks', 'oak_planks', null ],
      ['oak_planks', 'oak_planks', null ],
      [null,         null,         null ],
    ],
    ingredients: [
      { id: 'oak_planks', count: 4 },
    ],
  },
  {
    id: 'furnace',
    name: '화로',
    nameEn: 'Furnace',
    category: 'blocks',
    emoji: '🔥',
    output: { count: 1 },
    grid: [
      ['cobblestone', 'cobblestone', 'cobblestone'],
      ['cobblestone', null,          'cobblestone'],
      ['cobblestone', 'cobblestone', 'cobblestone'],
    ],
    ingredients: [
      { id: 'cobblestone', count: 8 },
    ],
  },
  {
    id: 'chest',
    name: '상자',
    nameEn: 'Chest',
    category: 'blocks',
    emoji: '📦',
    output: { count: 1 },
    grid: [
      ['oak_planks', 'oak_planks', 'oak_planks'],
      ['oak_planks', null,         'oak_planks'],
      ['oak_planks', 'oak_planks', 'oak_planks'],
    ],
    ingredients: [
      { id: 'oak_planks', count: 8 },
    ],
  },
  {
    id: 'ladder',
    name: '사다리',
    nameEn: 'Ladder',
    category: 'blocks',
    emoji: '🪜',
    output: { count: 3 },
    grid: [
      ['stick', null,    'stick'],
      ['stick', 'stick', 'stick'],
      ['stick', null,    'stick'],
    ],
    ingredients: [
      { id: 'stick', count: 7 },
    ],
  },
  {
    id: 'oak_fence',
    name: '참나무 울타리',
    nameEn: 'Oak Fence',
    category: 'blocks',
    emoji: '🪵',
    output: { count: 3 },
    grid: [
      ['oak_planks', 'stick', 'oak_planks'],
      ['oak_planks', 'stick', 'oak_planks'],
      [null,         null,    null        ],
    ],
    ingredients: [
      { id: 'oak_planks', count: 4 },
      { id: 'stick',      count: 2 },
    ],
  },
  {
    id: 'glass_pane',
    name: '유리판',
    nameEn: 'Glass Pane',
    category: 'blocks',
    emoji: '🪟',
    output: { count: 16 },
    grid: [
      ['glass', 'glass', 'glass'],
      ['glass', 'glass', 'glass'],
      [null,    null,    null   ],
    ],
    ingredients: [
      { id: 'glass', count: 6 },
    ],
  },
  {
    id: 'bookshelf',
    name: '책꽂이',
    nameEn: 'Bookshelf',
    category: 'blocks',
    emoji: '📚',
    output: { count: 1 },
    grid: [
      ['oak_planks', 'oak_planks', 'oak_planks'],
      ['book',       'book',       'book'      ],
      ['oak_planks', 'oak_planks', 'oak_planks'],
    ],
    ingredients: [
      { id: 'oak_planks', count: 6 },
      { id: 'book',       count: 3 },
    ],
  },
  {
    id: 'stone_bricks',
    name: '석재 벽돌',
    nameEn: 'Stone Bricks',
    category: 'blocks',
    emoji: '🧱',
    output: { count: 4 },
    grid: [
      ['stone', 'stone', null ],
      ['stone', 'stone', null ],
      [null,    null,    null ],
    ],
    ingredients: [
      { id: 'stone', count: 4 },
    ],
  },

  // ════════════════════════════════════
  //  레드스톤  (redstone)
  // ════════════════════════════════════
  {
    id: 'piston',
    name: '피스톤',
    nameEn: 'Piston',
    category: 'redstone',
    emoji: '⚙️',
    output: { count: 1 },
    grid: [
      ['oak_planks',  'oak_planks',  'oak_planks' ],
      ['cobblestone', 'iron_ingot',  'cobblestone'],
      ['cobblestone', 'redstone',    'cobblestone'],
    ],
    ingredients: [
      { id: 'oak_planks',  count: 3 },
      { id: 'cobblestone', count: 4 },
      { id: 'iron_ingot',  count: 1 },
      { id: 'redstone',    count: 1 },
    ],
  },
  {
    id: 'sticky_piston',
    name: '끈끈이 피스톤',
    nameEn: 'Sticky Piston',
    category: 'redstone',
    emoji: '⚙️',
    output: { count: 1 },
    grid: [
      [null, 'slime_ball', null ],
      [null, 'piston',     null ],
      [null, null,         null ],
    ],
    ingredients: [
      { id: 'slime_ball', count: 1 },
      { id: 'piston',     count: 1 },
    ],
  },
  {
    id: 'dispenser',
    name: '디스펜서',
    nameEn: 'Dispenser',
    category: 'redstone',
    emoji: '🤖',
    output: { count: 1 },
    grid: [
      ['cobblestone', 'cobblestone', 'cobblestone'],
      ['cobblestone', 'bow',         'cobblestone'],
      ['cobblestone', 'redstone',    'cobblestone'],
    ],
    ingredients: [
      { id: 'cobblestone', count: 7 },
      { id: 'bow',         count: 1 },
      { id: 'redstone',    count: 1 },
    ],
  },
  {
    id: 'dropper',
    name: '발사기',
    nameEn: 'Dropper',
    category: 'redstone',
    emoji: '⬇️',
    output: { count: 1 },
    grid: [
      ['cobblestone', 'cobblestone', 'cobblestone'],
      ['cobblestone', null,          'cobblestone'],
      ['cobblestone', 'redstone',    'cobblestone'],
    ],
    ingredients: [
      { id: 'cobblestone', count: 7 },
      { id: 'redstone',    count: 1 },
    ],
  },
  {
    id: 'lever',
    name: '레버',
    nameEn: 'Lever',
    category: 'redstone',
    emoji: '🔧',
    output: { count: 1 },
    grid: [
      [null, null,          null ],
      [null, 'stick',       null ],
      [null, 'cobblestone', null ],
    ],
    ingredients: [
      { id: 'stick',       count: 1 },
      { id: 'cobblestone', count: 1 },
    ],
  },
  {
    id: 'observer',
    name: '관찰자',
    nameEn: 'Observer',
    category: 'redstone',
    emoji: '👁️',
    output: { count: 1 },
    grid: [
      ['cobblestone', 'cobblestone', 'cobblestone'],
      ['redstone',    'quartz',      'redstone'   ],
      ['cobblestone', 'cobblestone', 'cobblestone'],
    ],
    ingredients: [
      { id: 'cobblestone', count: 6 },
      { id: 'redstone',    count: 2 },
      { id: 'quartz',      count: 1 },
    ],
  },
  {
    id: 'repeater',
    name: '반복기',
    nameEn: 'Repeater',
    category: 'redstone',
    emoji: '🔄',
    output: { count: 1 },
    grid: [
      [null,             null,       null            ],
      ['redstone_torch', 'redstone', 'redstone_torch'],
      ['stone',          'stone',    'stone'         ],
    ],
    ingredients: [
      { id: 'redstone_torch', count: 2 },
      { id: 'redstone',       count: 1 },
      { id: 'stone',          count: 3 },
    ],
  },
  {
    id: 'comparator',
    name: '비교기',
    nameEn: 'Comparator',
    category: 'redstone',
    emoji: '⚖️',
    output: { count: 1 },
    grid: [
      [null,             'redstone_torch', null            ],
      ['redstone_torch', 'quartz',         'redstone_torch'],
      ['stone',          'stone',          'stone'         ],
    ],
    ingredients: [
      { id: 'redstone_torch', count: 3 },
      { id: 'quartz',         count: 1 },
      { id: 'stone',          count: 3 },
    ],
  },
  {
    id: 'hopper',
    name: '호퍼',
    nameEn: 'Hopper',
    category: 'redstone',
    emoji: '🪣',
    output: { count: 1 },
    grid: [
      ['iron_ingot', null,         'iron_ingot'],
      ['iron_ingot', 'chest',      'iron_ingot'],
      [null,         'iron_ingot', null        ],
    ],
    ingredients: [
      { id: 'iron_ingot', count: 5 },
      { id: 'chest',      count: 1 },
    ],
  },

  // ════════════════════════════════════
  //  음식  (food)
  // ════════════════════════════════════
  {
    id: 'bread',
    name: '빵',
    nameEn: 'Bread',
    category: 'food',
    emoji: '🍞',
    output: { count: 1 },
    grid: [
      ['wheat', 'wheat', 'wheat'],
      [null,    null,    null   ],
      [null,    null,    null   ],
    ],
    ingredients: [
      { id: 'wheat', count: 3 },
    ],
  },
  {
    id: 'cake',
    name: '케이크',
    nameEn: 'Cake',
    category: 'food',
    emoji: '🎂',
    output: { count: 1 },
    grid: [
      ['milk_bucket', 'milk_bucket', 'milk_bucket'],
      ['sugar',       'egg',         'sugar'      ],
      ['wheat',       'wheat',       'wheat'      ],
    ],
    ingredients: [
      { id: 'milk_bucket', count: 3 },
      { id: 'sugar',       count: 2 },
      { id: 'egg',         count: 1 },
      { id: 'wheat',       count: 3 },
    ],
  },
  {
    id: 'pumpkin_pie',
    name: '호박 파이',
    nameEn: 'Pumpkin Pie',
    category: 'food',
    emoji: '🥧',
    output: { count: 1 },
    grid: [
      ['pumpkin', 'sugar', 'egg'],
      [null,      null,    null ],
      [null,      null,    null ],
    ],
    ingredients: [
      { id: 'pumpkin', count: 1 },
      { id: 'sugar',   count: 1 },
      { id: 'egg',     count: 1 },
    ],
  },
  {
    id: 'cookie',
    name: '쿠키',
    nameEn: 'Cookie',
    category: 'food',
    emoji: '🍪',
    output: { count: 8 },
    grid: [
      ['wheat', 'cocoa_beans', 'wheat'],
      [null,    null,          null   ],
      [null,    null,          null   ],
    ],
    ingredients: [
      { id: 'wheat',       count: 2 },
      { id: 'cocoa_beans', count: 1 },
    ],
  },

  // ════════════════════════════════════
  //  기타  (misc)
  // ════════════════════════════════════
  {
    id: 'paper',
    name: '종이',
    nameEn: 'Paper',
    category: 'misc',
    emoji: '📄',
    output: { count: 3 },
    grid: [
      [null,         null,         null        ],
      ['sugar_cane', 'sugar_cane', 'sugar_cane'],
      [null,         null,         null        ],
    ],
    ingredients: [
      { id: 'sugar_cane', count: 3 },
    ],
  },
  {
    id: 'book',
    name: '책',
    nameEn: 'Book',
    category: 'misc',
    emoji: '📖',
    output: { count: 1 },
    grid: [
      [null,      'paper',   null ],
      [null,      'paper',   null ],
      [null,      'leather', null ],
    ],
    ingredients: [
      { id: 'paper',   count: 3 },
      { id: 'leather', count: 1 },
    ],
  },
  {
    id: 'fishing_rod',
    name: '낚싯대',
    nameEn: 'Fishing Rod',
    category: 'misc',
    emoji: '🎣',
    output: { count: 1 },
    grid: [
      [null,    null,    'stick' ],
      [null,    'stick', 'string'],
      ['stick', null,    'string'],
    ],
    ingredients: [
      { id: 'stick',  count: 3 },
      { id: 'string', count: 2 },
    ],
  },
  {
    id: 'compass',
    name: '나침반',
    nameEn: 'Compass',
    category: 'misc',
    emoji: '🧭',
    output: { count: 1 },
    grid: [
      [null,         'iron_ingot', null        ],
      ['iron_ingot', 'redstone',   'iron_ingot'],
      [null,         'iron_ingot', null        ],
    ],
    ingredients: [
      { id: 'iron_ingot', count: 4 },
      { id: 'redstone',   count: 1 },
    ],
  },
  {
    id: 'clock',
    name: '시계',
    nameEn: 'Clock',
    category: 'misc',
    emoji: '🕐',
    output: { count: 1 },
    grid: [
      [null,         'gold_ingot', null        ],
      ['gold_ingot', 'redstone',   'gold_ingot'],
      [null,         'gold_ingot', null        ],
    ],
    ingredients: [
      { id: 'gold_ingot', count: 4 },
      { id: 'redstone',   count: 1 },
    ],
  },
  {
    id: 'torch',
    name: '횃불',
    nameEn: 'Torch',
    category: 'misc',
    emoji: '🔦',
    output: { count: 4 },
    grid: [
      [null, 'coal',  null ],
      [null, 'stick', null ],
      [null, null,    null ],
    ],
    ingredients: [
      { id: 'coal',  count: 1 },
      { id: 'stick', count: 1 },
    ],
  },
  {
    id: 'bucket',
    name: '양동이',
    nameEn: 'Bucket',
    category: 'misc',
    emoji: '🪣',
    output: { count: 1 },
    grid: [
      ['iron_ingot', null,         'iron_ingot'],
      [null,         'iron_ingot', null        ],
      [null,         null,         null        ],
    ],
    ingredients: [
      { id: 'iron_ingot', count: 3 },
    ],
  },
  {
    id: 'minecart',
    name: '광산 수레',
    nameEn: 'Minecart',
    category: 'misc',
    emoji: '🚂',
    output: { count: 1 },
    grid: [
      [null,         null,         null        ],
      ['iron_ingot', null,         'iron_ingot'],
      ['iron_ingot', 'iron_ingot', 'iron_ingot'],
    ],
    ingredients: [
      { id: 'iron_ingot', count: 5 },
    ],
  },

  // ════════════════════════════════════
  //  하위 재료 (재귀 계산용)
  // ════════════════════════════════════
  {
    id: 'stick',
    name: '막대기',
    nameEn: 'Stick',
    category: 'misc',
    emoji: '🥢',
    output: { count: 4 },
    grid: [
      [null,         null, null ],
      [null,         'oak_planks', null ],
      [null,         'oak_planks', null ],
    ],
    ingredients: [
      { id: 'oak_planks', count: 2 },
    ],
  },
  {
    id: 'oak_planks',
    name: '참나무 판자',
    nameEn: 'Oak Planks',
    category: 'blocks',
    emoji: '🪵',
    output: { count: 4 },
    grid: [
      [null, null,      null ],
      [null, 'oak_log', null ],
      [null, null,      null ],
    ],
    ingredients: [
      { id: 'oak_log', count: 1 },
    ],
  },
  {
    id: 'redstone_torch',
    name: '레드스톤 횃불',
    nameEn: 'Redstone Torch',
    category: 'redstone',
    emoji: '🔴',
    output: { count: 1 },
    grid: [
      [null, 'redstone', null ],
      [null, 'stick',    null ],
      [null, null,       null ],
    ],
    ingredients: [
      { id: 'redstone', count: 1 },
      { id: 'stick',    count: 1 },
    ],
  },
  {
    id: 'sugar',
    name: '설탕',
    nameEn: 'Sugar',
    category: 'food',
    emoji: '🍬',
    output: { count: 3 },
    grid: [
      [null,         null, null ],
      [null,         'sugar_cane', null ],
      [null,         null, null ],
    ],
    ingredients: [
      { id: 'sugar_cane', count: 1 },
    ],
  },
]

// ── 유틸리티 함수 ──────────────────────────────────────────

/** 아이템 ID로 이름/이모지 조회 (레시피 + 기본 재료 모두 검색) */
export function getItem(id) {
  const r = recipes.find(r => r.id === id)
  if (r) return { name: r.name, nameEn: r.nameEn, emoji: r.emoji }
  return materials[id] ?? { name: id, nameEn: id, emoji: '❓' }
}

/** ID로 레시피 단건 조회 */
export function getRecipeById(id) {
  return recipes.find(r => r.id === id) ?? null
}

/** 카테고리별 레시피 목록 */
export function getRecipesByCategory(categoryId) {
  return recipes.filter(r => r.category === categoryId)
}

/**
 * 이름/초성/영문으로 레시피 검색
 * @param {string} query
 * @param {string|null} categoryId
 */
export function searchRecipes(query, categoryId = null) {
  const q = query.trim()
  let pool = categoryId ? recipes.filter(r => r.category === categoryId) : recipes
  if (!q) return pool

  const isChosung = /^[ㄱ-ㅎ]+$/.test(q)
  const qLower = q.toLowerCase()

  return pool.filter(r =>
    isChosung
      ? getChosung(r.name).includes(q)
      : r.name.includes(q) || r.nameEn.toLowerCase().includes(qLower)
  )
}

/**
 * 최종 아이템을 count개 만들기 위한 기본 원재료 총량 계산 (재귀 역산)
 * @param {string} recipeId
 * @param {number} outputCount  원하는 제작 개수
 * @returns {{ [itemId: string]: number }}
 */
export function flattenIngredients(recipeId, outputCount = 1) {
  const result = {}

  function expand(id, qty) {
    const recipe = getRecipeById(id)
    if (!recipe) {
      result[id] = (result[id] ?? 0) + qty
      return
    }
    const batches = Math.ceil(qty / recipe.output.count)
    for (const ing of recipe.ingredients) {
      expand(ing.id, ing.count * batches)
    }
  }

  const root = getRecipeById(recipeId)
  if (!root) return result

  const batches = Math.ceil(outputCount / root.output.count)
  for (const ing of root.ingredients) {
    expand(ing.id, ing.count * batches)
  }

  return result
}
