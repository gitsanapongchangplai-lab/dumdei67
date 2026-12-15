window.RTD = window.RTD || {};

window.RTD.GRAPH = {
  lanes: [
    {
      id: 'Earth-616',
      label: 'Earth-616 (จักรวาลหลัก MCU)',
      sublabel: 'Avengers • New Avengers • Wakanda',
      color: '#ef4444',
      storyIds: [
        'captain-america-first-avenger',
        'iron-man-to-avengers',
        'captain-america-civil-war',
        'black-widow',
        'avengers-infinity-war',
        'avengers-endgame',
        'shang-chi',
        'multiverse-of-madness',
        'wakanda-forever',
        'captain-america-brave-new-world',
        'thunderbolts-new-avengers'
      ]
    },
    {
      id: 'Earth-828',
      label: 'Earth-828 (Retro 1960s)',
      sublabel: 'Fantastic Four & Doctor Doom',
      color: '#38bdf8',
      storyIds: [
        'fantastic-four-first-steps'
      ]
    },
    {
      id: 'Earth-10005',
      label: 'Earth-10005 (Fox X-Men)',
      sublabel: 'Mutants • Deadpool & Wolverine',
      color: '#facc15',
      storyIds: [
        'x-men-legacy',
        'the-marvels',
        'deadpool-and-wolverine'
      ]
    },
    {
      id: 'TVA',
      label: 'TVA & ศูนย์กลางพหุจักรวาล',
      sublabel: 'Loki • Yggdrasil • Doomsday',
      color: '#10b981',
      storyIds: [
        'multiverse-101',
        'loki-series',
        'avengers-doomsday-briefing'
      ]
    }
  ],

  crossLinks: [
    {
      source: 'avengers-endgame',
      target: 'loki-series',
      label: 'Loki หนีพร้อม Tesseract'
    },
    {
      source: 'loki-series',
      target: 'deadpool-and-wolverine',
      label: 'กฎ TVA & Anchor Being'
    },
    {
      source: 'multiverse-of-madness',
      target: 'fantastic-four-first-steps',
      label: 'ปูทางกฎ Incursion & Earth-838'
    },
    {
      source: 'the-marvels',
      target: 'x-men-legacy',
      label: 'Monica ทะลุมิติเจอ Beast'
    },
    {
      source: 'fantastic-four-first-steps',
      target: 'thunderbolts-new-avengers',
      label: 'ยาน Excelsior พุ่งสู่ Earth-616'
    },
    {
      source: 'fantastic-four-first-steps',
      target: 'avengers-doomsday-briefing',
      label: 'Doom ปรากฏตัวหา Franklin'
    },
    {
      source: 'thunderbolts-new-avengers',
      target: 'avengers-doomsday-briefing',
      label: 'New Avengers ปะทะวิกฤตอวกาศ'
    },
    {
      source: 'loki-series',
      target: 'avengers-doomsday-briefing',
      label: 'Loki กุมต้นไม้ Yggdrasil'
    },
    {
      source: 'captain-america-brave-new-world',
      target: 'avengers-doomsday-briefing',
      label: 'คำเตือนสงครามต่างโลก'
    },
    {
      source: 'deadpool-and-wolverine',
      target: 'avengers-doomsday-briefing',
      label: 'Earth-10005 เชื่อม Doomsday'
    },
    {
      source: 'wakanda-forever',
      target: 'avengers-doomsday-briefing',
      label: 'Wakanda & Talokan ร่วมศึก'
    },
    {
      source: 'shang-chi',
      target: 'avengers-doomsday-briefing',
      label: 'สัญญาณ Ten Rings ปริศนา'
    }
  ],

  characterLinks: [
    // Faction: Doctor Doom & ภัยคุกคามพหุจักรวาล
    { source: 'doctor-doom', target: 'fantastic-four-first-steps', label: 'โผล่เข้าหา Franklin ในฉากท้ายเครดิต' },
    { source: 'doctor-doom', target: 'avengers-doomsday-briefing', label: 'วายร้ายหลักผู้คุกคามพหุจักรวาล' },
    { source: 'thanos', target: 'avengers-infinity-war', label: 'รวบรวมอัญมณีครบและดีดนิ้วล้างครึ่งจักรวาล' },
    { source: 'thanos', target: 'avengers-endgame', label: 'ศัตรูที่จุดชนวนข้ามเวลาและทำให้เกิดตัวแปร Loki' },
    { source: 'the-leader', target: 'captain-america-brave-new-world', label: 'บงการ Red Hulk และทำนายวิกฤตต่างโลก' },
    { source: 'the-leader', target: 'avengers-doomsday-briefing', label: 'ผู้เตือนภัยสงครามจากโลกอื่น' },

    // Faction: The Avengers & แกนหลัก Earth-616
    { source: 'steve-rogers', target: 'captain-america-first-avenger', label: 'กำเนิดกัปตันอเมริกาคนแรกและเพ็กกี้' },
    { source: 'steve-rogers', target: 'captain-america-civil-war', label: 'แตกหักกับ Tony Stark จนทีมแยกทาง' },
    { source: 'steve-rogers', target: 'avengers-endgame', label: 'ย้อนเวลาคืนอัญมณีและส่งโล่ให้แซม' },
    { source: 'steve-rogers', target: 'avengers-doomsday-briefing', label: 'ตำนานที่ยืนยันกลับมาร่วมศึก' },
    { source: 'peggy-carter', target: 'captain-america-first-avenger', label: 'ร่วมรบเคียงข้างสตีฟในยุคสงครามโลก' },
    { source: 'peggy-carter', target: 'avengers-endgame', label: 'ใช้ชีวิตคู่กับสตีฟในเส้นเวลาทางเลือก' },
    { source: 'tony-stark', target: 'iron-man-to-avengers', label: 'ผู้ก่อตั้งและหัวใจของทีม Avengers' },
    { source: 'tony-stark', target: 'avengers-endgame', label: 'เสียสละดีดนิ้วกำจัด Thanos (ต่างจาก Doom)' },
    { source: 'thor', target: 'iron-man-to-avengers', label: 'เทพสายฟ้าจากแอสการ์ดร่วมก่อตั้งทีม' },
    { source: 'thor', target: 'avengers-infinity-war', label: 'รับบทหนักสู้ Thanos และสร้าง Stormbreaker' },
    { source: 'thor', target: 'avengers-doomsday-briefing', label: 'กำลังรบสายเทพแห่ง Earth-616' },
    { source: 'sam-wilson', target: 'captain-america-civil-war', label: 'เคียงข้างกัปตันสตีฟในศึกสนามบิน' },
    { source: 'sam-wilson', target: 'captain-america-brave-new-world', label: 'กัปตันอเมริกาคนใหม่รับมือ Red Hulk' },
    { source: 'sam-wilson', target: 'avengers-doomsday-briefing', label: 'ผู้นำทัพ Avengers ฝั่ง Earth-616' },
    { source: 'joaquin-torres', target: 'captain-america-brave-new-world', label: 'เปิดตัวเป็น Falcon คู่หูแซม วิลสัน' },
    { source: 'joaquin-torres', target: 'avengers-doomsday-briefing', label: 'ร่วมทัพเวหาของทีม Avengers' },
    { source: 'scott-lang', target: 'avengers-endgame', label: 'นำเทคโนโลยีควอนตัมมาใช้ย้อนเวลา' },
    { source: 'scott-lang', target: 'avengers-doomsday-briefing', label: 'สมาชิก Avengers ยุคปัจจุบัน' },
    { source: 'cassie-lang', target: 'avengers-endgame', label: 'แรงบันดาลใจของ Scott หลังหลุดจากมิติควอนตัม' },
    { source: 'shang-chi', target: 'shang-chi', label: 'สืบทอด Ten Rings ที่ส่งสัญญาณข้ามมิติ' },
    { source: 'shang-chi', target: 'avengers-doomsday-briefing', label: 'ขุมพลัง Ten Rings แห่ง Earth-616' },
    { source: 'doctor-strange', target: 'multiverse-of-madness', label: 'ข้ามมิติไป Earth-838 และเผชิญกฎ Incursion' },
    { source: 'doctor-strange', target: 'avengers-doomsday-briefing', label: 'จอมเวทผู้รู้กลไก Incursion ลึกที่สุด' },
    { source: 'monica-rambeau', target: 'the-marvels', label: 'ปิดรอยแยกจนทะลุไปติดใน Earth-10005' },
    { source: 'monica-rambeau', target: 'avengers-doomsday-briefing', label: 'สะพานเชื่อม Earth-616 กับ X-Men' },

    // Faction: The New Avengers (Thunderbolts*)
    { source: 'yelena-belova', target: 'black-widow', label: 'สายลับน้องสาวนาตาชาและภารกิจอดีต Red Room' },
    { source: 'yelena-belova', target: 'thunderbolts-new-avengers', label: 'ผู้นำทางใจรวมทีม The New Avengers' },
    { source: 'yelena-belova', target: 'avengers-doomsday-briefing', label: 'แกนนำชุด New Avengers รับศึกอวกาศ' },
    { source: 'bucky-barnes', target: 'captain-america-first-avenger', label: 'เพื่อนรักของสตีฟก่อนตกเป็น Winter Soldier' },
    { source: 'bucky-barnes', target: 'thunderbolts-new-avengers', label: 'ร่วมตั้งทีม New Avengers ณ ตึก Watchtower' },
    { source: 'bucky-barnes', target: 'avengers-doomsday-briefing', label: 'ทหารผ่านศึกผู้เชื่อมทั้งสองฝั่ง Avengers' },
    { source: 'john-walker', target: 'thunderbolts-new-avengers', label: 'U.S. Agent ร่วมกู้วิกฤตนิวยอร์ก' },
    { source: 'john-walker', target: 'avengers-doomsday-briefing', label: 'สมาชิกสายบู๊ของ New Avengers' },
    { source: 'red-guardian', target: 'black-widow', label: 'พ่อบุญธรรมของเยเลน่าและนาตาชา' },
    { source: 'red-guardian', target: 'thunderbolts-new-avengers', label: 'ซูเปอร์โซลเยอร์ประจำทีม New Avengers' },
    { source: 'red-guardian', target: 'avengers-doomsday-briefing', label: 'กำลังเสริมของทีม New Avengers' },
    { source: 'ghost', target: 'thunderbolts-new-avengers', label: 'สายลับทะลุมิติร่วมทีมเฉพาะกิจ' },
    { source: 'ghost', target: 'avengers-doomsday-briefing', label: 'สมาชิก New Avengers' },
    { source: 'sentry-bob', target: 'thunderbolts-new-avengers', label: 'ไพ่ตายพลังระดับเทพ (และด้านมืด The Void)' },
    { source: 'sentry-bob', target: 'avengers-doomsday-briefing', label: 'ขุมพลังแกร่งสุดในทีม New Avengers' },

    // Faction: The Fantastic Four (Earth-828)
    { source: 'reed-richards', target: 'fantastic-four-first-steps', label: 'มันสมองผู้นำ F4 แห่ง Earth-828' },
    { source: 'reed-richards', target: 'multiverse-of-madness', label: 'เคยปรากฏตัวแปรในสภา Earth-838' },
    { source: 'reed-richards', target: 'avengers-doomsday-briefing', label: 'นักวิทยาศาสตร์ผู้พายาน Excelsior ข้ามมิติ' },
    { source: 'sue-storm', target: 'fantastic-four-first-steps', label: 'Invisible Woman แม่ของ Franklin Richards' },
    { source: 'sue-storm', target: 'avengers-doomsday-briefing', label: 'แกนหลักทีม Fantastic Four' },
    { source: 'johnny-storm', target: 'fantastic-four-first-steps', label: 'Human Torch สมาชิกพลังไฟแห่ง F4' },
    { source: 'johnny-storm', target: 'avengers-doomsday-briefing', label: 'ร่วมเดินทางมายัง Earth-616' },
    { source: 'ben-grimm', target: 'fantastic-four-first-steps', label: 'The Thing จอมพลังหินแห่ง Earth-828' },
    { source: 'ben-grimm', target: 'avengers-doomsday-briefing', label: 'สายแทงก์ประจำทีม Fantastic Four' },
    { source: 'franklin-richards', target: 'fantastic-four-first-steps', label: 'ทารกพลังจักรวาลที่ Doctor Doom เข้าหา' },
    { source: 'franklin-richards', target: 'avengers-doomsday-briefing', label: 'กุญแจสำคัญที่ Doom ต้องการตัว' },

    // Faction: The X-Men (Earth-10005)
    { source: 'professor-x', target: 'x-men-legacy', label: 'ผู้ก่อตั้งโรงเรียนและทีม X-Men' },
    { source: 'professor-x', target: 'multiverse-of-madness', label: 'เคยปรากฏตัวแปรใน Earth-838' },
    { source: 'professor-x', target: 'avengers-doomsday-briefing', label: 'ผู้นำพลังจิตแห่ง Earth-10005' },
    { source: 'magneto', target: 'x-men-legacy', label: 'จ้าวแห่งแม่เหล็ก คู่ปรับและมิตรของ Xavier' },
    { source: 'magneto', target: 'avengers-doomsday-briefing', label: 'จอมพลังระดับ Omega แห่ง X-Men' },
    { source: 'cyclops', target: 'x-men-legacy', label: 'หัวหน้าทีมภาคสนามแห่ง X-Men' },
    { source: 'cyclops', target: 'avengers-doomsday-briefing', label: 'ผู้บัญชาการทีม X-Men ในศึกพหุจักรวาล' },
    { source: 'beast', target: 'x-men-legacy', label: 'นักวิทยาศาสตร์และสายบู๊ X-Men' },
    { source: 'beast', target: 'the-marvels', label: 'ผู้พบตัว Monica Rambeau ที่ Earth-10005' },
    { source: 'beast', target: 'avengers-doomsday-briefing', label: 'ตัวเชื่อมข้อมูลข้ามจักรวาลฝั่ง X-Men' },
    { source: 'nightcrawler', target: 'x-men-legacy', label: 'มิวแทนต์ผู้วาร์ปพริบตาแห่ง X-Men' },
    { source: 'nightcrawler', target: 'avengers-doomsday-briefing', label: 'ร่วมทัพ X-Men สู่ Doomsday' },
    { source: 'mystique', target: 'x-men-legacy', label: 'จอมแปลงกายคนสำคัญของสายเวลา X-Men' },
    { source: 'mystique', target: 'avengers-doomsday-briefing', label: 'สายลับแปลงโฉมฝั่ง X-Men' },
    { source: 'gambit', target: 'deadpool-and-wolverine', label: 'ร่วมทีมต่อต้านใน The Void' },
    { source: 'gambit', target: 'avengers-doomsday-briefing', label: 'เสริมทัพ X-Men ในศึก Doomsday' },
    { source: 'deadpool-wolverine', target: 'x-men-legacy', label: 'วูล์ฟเวอรีนคือ Anchor Being ของ Earth-10005' },
    { source: 'deadpool-wolverine', target: 'deadpool-and-wolverine', label: 'คู่หูผู้กู้จักรวาล Earth-10005 จากการถูกลบ' },

    // Faction: Wakanda, Talokan & TVA
    { source: 'shuri', target: 'avengers-infinity-war', label: 'อัจฉริยะด้านไวเบรเนียมแห่งวาคานด้า' },
    { source: 'shuri', target: 'wakanda-forever', label: 'ก้าวขึ้นเป็น Black Panther คนใหม่' },
    { source: 'shuri', target: 'avengers-doomsday-briefing', label: 'ผู้นำทัพและเทคโนโลยีวาคานด้า' },
    { source: 'mbaku', target: 'wakanda-forever', label: 'กษัตริย์ผู้ปกครองวาคานด้า' },
    { source: 'mbaku', target: 'avengers-doomsday-briefing', label: 'จอมทัพเผ่า Jabari ร่วมปกป้องโลก' },
    { source: 'namor', target: 'wakanda-forever', label: 'ราชันย์แห่ง Talokan มิวแทนต์ใต้ทะเล' },
    { source: 'namor', target: 'avengers-doomsday-briefing', label: 'พันธมิตรขุมพลังมหาสมุทร' },
    { source: 'loki', target: 'iron-man-to-avengers', label: 'ตัวร้ายบุกนิวยอร์กด้วย Tesseract' },
    { source: 'loki', target: 'avengers-endgame', label: 'ตัวแปรปี 2012 หนีหายไปพร้อม Tesseract' },
    { source: 'loki', target: 'loki-series', label: 'กลายเป็น God of Stories ผู้กุม Yggdrasil' },
    { source: 'loki', target: 'avengers-doomsday-briefing', label: 'ศูนย์กลางผู้ประคองทุกเส้นเวลาไว้' }
  ]
};
