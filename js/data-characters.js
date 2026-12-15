window.RTD = window.RTD || {};

window.RTD.FACTIONS = [
  { id: 'doom', name: 'Doctor Doom & ภัยคุกคามพหุจักรวาล', color: '#10b981', badge: 'Doom Threat' },
  { id: 'avengers', name: 'The Avengers & แกนหลัก Earth-616', color: '#ef4444', badge: 'Earth-616' },
  { id: 'new-avengers', name: 'The New Avengers (Thunderbolts*)', color: '#94a3b8', badge: 'New Avengers' },
  { id: 'f4', name: 'The Fantastic Four', color: '#38bdf8', badge: 'Earth-828' },
  { id: 'xmen', name: 'The X-Men', color: '#facc15', badge: 'Earth-10005' },
  { id: 'wakanda-tva', name: 'Wakanda, Talokan & TVA', color: '#8b5cf6', badge: 'Allies & TVA' }
];

window.RTD.CHARACTERS = [
  // === DOOM & MULTIVERSAL THREATS ===
  {
    id: 'doctor-doom',
    name: 'Doctor Doom (Victor von Doom)',
    alias: 'จอมเผด็จการชุดเกราะแห่ง Latveria',
    actor: 'Robert Downey Jr.',
    faction: 'doom',
    universe: 'Earth-828',
    confirmedInDoomsday: true,
    oneLiner: 'วายร้ายหลักของ Avengers: Doomsday อัจฉริยะผู้ผสานวิทยาศาสตร์ล้ำยุคเข้ากับเวทมนตร์มืด ไม่ใช่ Tony Stark แต่มีใบหน้าเหมือนกัน',
    powers: ['อัจฉริยภาพระดับพหุจักรวาล', 'ชุดเกราะเทคโนโลยีขั้นสูง', 'ศาสตร์เวทมนตร์มืด', 'ผู้นำชาติ Latveria'],
    appearances: [
      { storyId: 'fantastic-four-first-steps', role: 'โผล่ในฉากท้ายเครดิต Earth-828 เข้าหาทารก Franklin Richards ผู้มีพลังคอสมิก' },
      { storyId: 'avengers-doomsday-briefing', role: 'ตัวแปรอันตรายที่คุกคามการอยู่รอดของทุกจักรวาลพร้อมกัน' }
    ],
    doomsdayImportance: 'ศูนย์กลางของมหันตภัยครั้งใหม่ การมีใบหน้าเดียวกับ Tony Stark จะสร้างแรงสั่นสะเทือนทางใจให้ฮีโร่ Earth-616 อย่างรุนแรง'
  },
  {
    id: 'thanos',
    name: 'Thanos',
    alias: 'The Mad Titan',
    actor: 'Josh Brolin',
    faction: 'doom',
    universe: 'Earth-616',
    confirmedInDoomsday: false,
    oneLiner: 'จอมเผด็จการต่างดาวผู้เคยดีดนิ้วลบสิ่งมีชีวิตครึ่งจักรวาล ถูกกำจัดไปแล้วแต่ทิ้งบาดแผลและผลพวงเวลาที่สั่นคลอนถึงปัจจุบัน',
    powers: ['พละกำลังมหาศาล', 'ผู้ครอบครอง Infinity Stones', 'นักวางกลยุทธ์สงคราม'],
    appearances: [
      { storyId: 'avengers-infinity-war', role: 'รวบรวมอัญมณีครบ 6 เม็ดและดีดนิ้วล้างบางครึ่งจักรวาลสำเร็จ' },
      { storyId: 'avengers-endgame', role: 'ถูกฝ่าย Avengers ย้อนเวลามากำจัดจนสิ้นซากในศึกสุดท้าย' }
    ],
    doomsdayImportance: 'ความพ่ายแพ้ของเขาบังคับให้ Avengers ต้องย้อนเวลา ซึ่งกลายเป็นจุดเริ่มต้นที่ Loki หนีไปและปลดล็อกพหุจักรวาล'
  },
  {
    id: 'the-leader',
    name: 'Samuel Sterns (The Leader)',
    alias: 'The Leader',
    actor: 'Tim Blake Nelson',
    faction: 'doom',
    universe: 'Earth-616',
    confirmedInDoomsday: false,
    oneLiner: 'นักวิทยาศาสตร์สมองกลายพันธุ์ผู้คำนวณความน่าจะเป็นได้แม่นยำจนน่าขนลุก เบื้องหลังเหตุความวุ่นวายในยุคหลัง Endgame',
    powers: ['สติปัญญาเหนือมนุษย์', 'การคำนวณความน่าจะเป็น', 'ควบคุมจิตใจคน'],
    appearances: [
      { storyId: 'captain-america-brave-new-world', role: 'ปั่นหัวประธานาธิบดี Ross จนเกิด Red Hulk และทิ้งคำเตือนถึงภัยจากต่างโลก' }
    ],
    doomsdayImportance: 'คำทำนายท้ายเครดิตของเขาเตือน Sam Wilson ว่า "พวกจากโลกอื่น" กำลังจะมา เป็นสัญญาณเตือนล่วงหน้าก่อนศึก Doomsday'
  },

  // === THE AVENGERS & EARTH-616 CORE ===
  {
    id: 'steve-rogers',
    name: 'Steve Rogers',
    alias: 'Captain America (รุ่นแรก)',
    actor: 'Chris Evans',
    faction: 'avengers',
    universe: 'Earth-616',
    confirmedInDoomsday: false,
    oneLiner: 'ทหารผู้รักความถูกต้องในยุคสงครามโลกครั้งที่ 2 ผู้นำทีม Avengers รุ่นบุกเบิก ก่อนส่งต่อโล่และเกษียณไปใช้ชีวิตในอดีต',
    powers: ['ซูเปอร์โซลเยอร์', 'โล่ไวเบรเนียม', 'ผู้นำจิตวิญญาณ'],
    appearances: [
      { storyId: 'captain-america-first-avenger', role: 'รับเซรุ่มซูเปอร์โซลเยอร์ ปราบ Hydra และหลับใหลในน้ำแข็ง 70 ปี' },
      { storyId: 'iron-man-to-avengers', role: 'ตื่นในยุคปัจจุบันและร่วมนำทีม Avengers ป้องกันนิวยอร์ก' },
      { storyId: 'captain-america-civil-war', role: 'แตกหักกับ Tony Stark เพื่อปกป้อง Bucky จนทีม Avengers แยกวง' },
      { storyId: 'avengers-infinity-war', role: 'นำทัพที่ Wakanda เพื่อต้านกองทัพ Thanos' },
      { storyId: 'avengers-endgame', role: 'นำทีมย้อนเวลา ถือค้อน Mjolnir และเลือกกลับไปอยู่กับ Peggy ในอดีต' }
    ],
    doomsdayImportance: 'แม้ส่งไม้ต่อให้ Sam Wilson แล้ว แต่การที่เขาย้อนเวลากลับไปอยู่กับ Peggy เป็นปมประวัติศาสตร์ที่อาจส่งผลต่อเส้นเวลาได้'
  },
  {
    id: 'peggy-carter',
    name: 'Peggy Carter',
    alias: 'ผู้ร่วมก่อตั้ง S.H.I.E.L.D.',
    actor: 'Hayley Atwell',
    faction: 'avengers',
    universe: 'Earth-616',
    confirmedInDoomsday: false,
    oneLiner: 'เจ้าหน้าที่หญิงแกร่งยุค 1940s รักแท้ของ Steve Rogers และผู้ร่วมก่อตั้งหน่วยข่าวกรอง S.H.I.E.L.D. ที่ปกป้องโลกมาหลายทศวรรษ',
    powers: ['สายลับระดับสูง', 'ยุทธศาสตร์การรบ', 'ผู้นำองค์กร'],
    appearances: [
      { storyId: 'captain-america-first-avenger', role: 'เคียงข้าง Steve Rogers ในภารกิจปราบ Red Skull ก่อนพลัดพราก' },
      { storyId: 'avengers-endgame', role: 'ได้กลับมาใช้ชีวิตคู่กับ Steve Rogers ที่ย้อนเวลากลับมาในยุค 1940s' }
    ],
    doomsdayImportance: 'รากฐานของหน่วยข่าวกรองโลก และเป็นจุดหมายที่ Steve ย้อนเวลากลับไปสร้างเส้นเวลาใหม่'
  },
  {
    id: 'tony-stark',
    name: 'Tony Stark',
    alias: 'Iron Man',
    actor: 'Robert Downey Jr.',
    faction: 'avengers',
    universe: 'Earth-616',
    confirmedInDoomsday: false,
    oneLiner: 'มหาเศรษฐีอัจฉริยะผู้สร้างชุดเกราะ Iron Man และยอมสละชีวิตดีดนิ้วกำจัด Thanos เพื่อช่วยคนทั้งจักรวาล',
    powers: ['ชุดเกราะนาโนเทค', 'วิศวกรอัจฉริยะ', 'ผู้นำทางเทคโนโลยี'],
    appearances: [
      { storyId: 'iron-man-to-avengers', role: 'เปิดตัวเป็น Iron Man และบินแบกนิวเคลียร์เข้าประตูมิติช่วยนิวยอร์ก' },
      { storyId: 'captain-america-civil-war', role: 'สนับสนุนการขึ้นทะเบียนฮีโร่และปะทะกับ Steve Rogers' },
      { storyId: 'avengers-infinity-war', role: 'บุกไปสู้กับ Thanos บนดาว Titan จนพ่ายแพ้และติดอวกาศ' },
      { storyId: 'avengers-endgame', role: 'ประดิษฐ์เครื่องย้อนเวลาและเสียสละชีวิตดีดนิ้วปิดฉากสงคราม' }
    ],
    doomsdayImportance: 'เขาเสียชีวิตไปแล้วอย่างสมบูรณ์ แต่ Doctor Doom ดันมีใบหน้าเหมือนเขาเปี๊ยบ ซึ่งจะปั่นป่วนจิตใจทุกคนที่เคยรัก Tony'
  },
  {
    id: 'thor',
    name: 'Thor Odinson',
    alias: 'เทพเจ้าสายฟ้าแห่ง Asgard',
    actor: 'Chris Hemsworth',
    faction: 'avengers',
    universe: 'Earth-616',
    confirmedInDoomsday: true,
    oneLiner: 'เทพนักรบแห่ง Asgard พี่ชายบุญธรรมของ Loki ผู้รอดชีวิตจากการสูญเสียบ้านเกิดและครอบครัวเพื่อปกป้องจักรวาล',
    powers: ['ควบคุมสายฟ้า', 'ขวาน Stormbreaker', 'ความแข็งแกร่งระดับเทพ'],
    appearances: [
      { storyId: 'iron-man-to-avengers', role: 'ลงมายังโลกเพื่อจับตัว Loki และร่วมก่อตั้งทีม Avengers' },
      { storyId: 'avengers-infinity-war', role: 'สูญเสีย Loki และชาว Asgard จึงตีขวาน Stormbreaker เพื่อแก้แค้น Thanos' },
      { storyId: 'avengers-endgame', role: 'ร่วมศึกสุดท้ายปราบ Thanos ก่อนออกเดินทางในอวกาศ' },
      { storyId: 'avengers-doomsday-briefing', role: 'แกนหลักรุ่นดั้งเดิมของ Avengers ที่ยืนหยัดรับศึกพหุจักรวาล' }
    ],
    doomsdayImportance: 'กำลังรบระดับเทพเจ้าที่ยังเหลืออยู่ของ Avengers รุ่นแรก และมีสายสัมพันธ์ตรงกับ Loki ผู้กุมชะตาพหุจักรวาลในปัจจุบัน'
  },
  {
    id: 'sam-wilson',
    name: 'Sam Wilson',
    alias: 'Captain America (คนปัจจุบัน)',
    actor: 'Anthony Mackie',
    faction: 'avengers',
    universe: 'Earth-616',
    confirmedInDoomsday: true,
    oneLiner: 'อดีตทหารพลร่มผู้ใช้ปีก Falcon ที่ได้รับมอบโล่ต่อจาก Steve Rogers ปัจจุบันคือ Captain America ผู้นำทีม Avengers ยุคใหม่',
    powers: ['ปีกไวเบรเนียมจาก Wakanda', 'โล่ Captain America', 'โดรน Redwing'],
    appearances: [
      { storyId: 'captain-america-civil-war', role: 'อยู่ฝั่ง Steve Rogers จนถูกจับกุมและต้องหลบหนี' },
      { storyId: 'avengers-infinity-war', role: 'ร่วมรบที่ Wakanda และสลายไปจากการดีดนิ้ว' },
      { storyId: 'avengers-endgame', role: 'กลับมาในศึกสุดท้ายและได้รับมอบโล่ต่อจาก Steve Rogers' },
      { storyId: 'captain-america-brave-new-world', role: 'โค่น Red Hulk พิสูจน์ตัวเองในฐานะกัปตันคนใหม่และเร่งตั้งทีม Avengers' },
      { storyId: 'avengers-doomsday-briefing', role: 'ผู้นำอย่างเป็นทางการของทีม Avengers ฝั่ง Earth-616' }
    ],
    doomsdayImportance: 'หัวหอกหลักที่ต้องรวบรวมฮีโร่ Earth-616 และรับมือความตึงเครียดกับทีม New Avengers ก่อนศึกใหญ่จะปะทุ'
  },
  {
    id: 'joaquin-torres',
    name: 'Joaquin Torres',
    alias: 'Falcon (รุ่นใหม่)',
    actor: 'Danny Ramirez',
    faction: 'avengers',
    universe: 'Earth-616',
    confirmedInDoomsday: true,
    oneLiner: 'นายทหารอากาศหนุ่มผู้สืบทอดชุดปีก Falcon ต่อจาก Sam Wilson และกลายเป็นคู่หูคนสำคัญในการตั้งทีม Avengers ใหม่',
    powers: ['ชุดปีกบินความเร็วสูง', 'ระบบเรดาร์การรบ', 'ทักษะนักบินทหาร'],
    appearances: [
      { storyId: 'captain-america-brave-new-world', role: 'บินเคียงข้าง Sam Wilson รับมือวิกฤตระดับโลกจนบาดเจ็บสาหัสแต่รอดมาได้' },
      { storyId: 'avengers-doomsday-briefing', role: 'สมาชิกฝ่ายสนับสนุนทางอากาศของทีม Avengers ยุค Sam Wilson' }
    ],
    doomsdayImportance: 'คู่หูสายสอดแนมและกำลังเสริมสำคัญของ Captain America ในการประสานงานศึกใหญ่'
  },
  {
    id: 'scott-lang',
    name: 'Scott Lang',
    alias: 'Ant-Man',
    actor: 'Paul Rudd',
    faction: 'avengers',
    universe: 'Earth-616',
    confirmedInDoomsday: true,
    oneLiner: 'อดีตนักย่องเบานิสัยอารมณ์ดีที่ใช้ชุดย่อ-ขยายขนาด และเคยติดอยู่ในมิติควอนตัมจนกลายเป็นกุญแจกอบกู้จักรวาลใน Endgame',
    powers: ['ย่อส่วนระดับอะตอม', 'ขยายร่างยักษ์', 'สื่อสารกับมด'],
    appearances: [
      { storyId: 'captain-america-civil-war', role: 'ถูกชวนมาช่วยฝั่ง Steve Rogers และขยายร่างยักษ์กลางสนามบิน' },
      { storyId: 'avengers-endgame', role: 'หนีออกจากมิติควอนตัมและนำทฤษฎีการย้อนเวลามาสู่ทีม Avengers' },
      { storyId: 'avengers-doomsday-briefing', role: 'ฮีโร่รุ่นพี่ผู้เข้าใจกฎมิติควอนตัมที่เตรียมเข้าสมรภูมิอีกครั้ง' }
    ],
    doomsdayImportance: 'มีประสบการณ์ตรงกับมิติควอนตัมและภัยคุกคามต่างมิติ จึงช่วยเชื่อมความเข้าใจเรื่องพหุจักรวาลให้ทีมได้'
  },
  {
    id: 'cassie-lang',
    name: 'Cassie Lang',
    alias: 'Stature',
    actor: 'Kathryn Newton',
    faction: 'avengers',
    universe: 'Earth-616',
    confirmedInDoomsday: false,
    oneLiner: 'ลูกสาวของ Scott Lang ที่เติบโตในช่วงเวลาที่พ่อหายไป ปัจจุบันเธอมีชุดอนุภาค Pym ของตัวเองและคลั่งไคล้การทดลองมิติควอนตัม',
    powers: ['ชุดย่อ-ขยายขนาด', 'ความรู้วิทยาศาสตร์ควอนตัม'],
    appearances: [
      { storyId: 'avengers-endgame', role: 'ได้พบหน้าพ่ออีกครั้งหลังเวลาผ่านไป 5 ปีเต็ม' }
    ],
    doomsdayImportance: 'แรงบันดาลใจสำคัญของ Scott Lang และตัวแทนฮีโร่รุ่นลูกที่เชื่อมโยงกับงานวิจัยมิติควอนตัม'
  },
  {
    id: 'shang-chi',
    name: 'Shang-Chi',
    alias: 'จอมยุทธ์แห่ง Ten Rings',
    actor: 'Simu Liu',
    faction: 'avengers',
    universe: 'Earth-616',
    confirmedInDoomsday: true,
    oneLiner: 'ปรมาจารย์กังฟูผู้ครอบครองกำไล Ten Rings อาวุธโบราณทรงพลังที่กำลังส่งสัญญาณลึกลับข้ามอวกาศและมิติ',
    powers: ['วรยุทธ์กังฟูขั้นสูงสุด', 'กำไล Ten Rings ทรงพลัง', 'ควบคุมพลังงานโบราณ'],
    appearances: [
      { storyId: 'shang-chi', role: 'เอาชนะบิดาและรับช่วงต่อกำไล Ten Rings ก่อนถูก Wong พาไปรู้จัก Avengers' },
      { storyId: 'avengers-doomsday-briefing', role: 'จอมยุทธ์ผู้ถือครองวัตถุโบราณที่เชื่อมโยงสัญญาณพหุจักรวาล' }
    ],
    doomsdayImportance: 'กำไล Ten Rings ของเขาแผ่สัญญาณเตือนไปยังบางสิ่งนอกโลก ซึ่งเป็นหนึ่งในปริศนาสำคัญที่จะเปิดเผยในมหากาพย์นี้'
  },
  {
    id: 'doctor-strange',
    name: 'Stephen Strange',
    alias: 'Doctor Strange',
    actor: 'Benedict Cumberbatch',
    faction: 'avengers',
    universe: 'Earth-616',
    confirmedInDoomsday: false,
    oneLiner: 'อดีตศัลยแพทย์ที่ผันตัวเป็นจอมเวทผู้พิทักษ์มิติ ชำนาญเวทมนตร์และกฎของ Incursion ที่เกิดจากการชนกันของจักรวาล',
    powers: ['เวทมนตร์ลึกลับขั้นสูง', 'เปิดประตูมิติ Sling Ring', 'ท่องพหุจักรวาล'],
    appearances: [
      { storyId: 'avengers-infinity-war', role: 'มองเห็น 14 ล้านความเป็นไปได้และยอมมอบ Time Stone ให้ Thanos เพื่ออนาคต' },
      { storyId: 'avengers-endgame', role: 'เปิดประตูมิติพากองทัพฮีโร่กลับมาลุยศึกสุดท้าย' },
      { storyId: 'multiverse-of-madness', role: 'รับมือ Scarlet Witch เรียนรู้ภัย Incursion ก่อนตาม Clea ไปซ่อมรอยรั่วมิติ' }
    ],
    doomsdayImportance: 'ผู้เชี่ยวชาญด้านพหุจักรวาลและ Incursion อันดับหนึ่ง แม้ตอนจบภาค 2 จะเดินทางไปซ่อมรอยรั่วมิติกับ Clea อยู่'
  },
  {
    id: 'monica-rambeau',
    name: 'Monica Rambeau',
    alias: 'Photon',
    actor: 'Teyonah Parris',
    faction: 'avengers',
    universe: 'Earth-616',
    confirmedInDoomsday: false,
    oneLiner: 'นักบินอวกาศและเจ้าหน้าที่ S.A.B.E.R. ที่มีพลังดูดซับแสงและพลังงาน เธอเสียสละปิดรอยแยกมิติจนหลุดไปติดอยู่ในจักรวาล X-Men',
    powers: ['ควบคุมสเปกตรัมแสง', 'บินและทะลุวัตถุ', 'ดูดซับพลังงาน'],
    appearances: [
      { storyId: 'the-marvels', role: 'อุดรอยแยกอวกาศเพื่อช่วย Earth-616 แต่ตัวเองหลุดไปโผล่ในจักรวาล Earth-10005 เจอ Beast' }
    ],
    doomsdayImportance: 'สะพานมนุษย์คนแรกที่เชื่อม Earth-616 เข้ากับโลก X-Men (Earth-10005) โดยตรง'
  },

  // === THE NEW AVENGERS (THUNDERBOLTS*) ===
  {
    id: 'yelena-belova',
    name: 'Yelena Belova',
    alias: 'Black Widow (รุ่นน้อง)',
    actor: 'Florence Pugh',
    faction: 'new-avengers',
    universe: 'Earth-616',
    confirmedInDoomsday: true,
    oneLiner: 'อดีตสายลับหญิงจาก Red Room น้องสาวต่างสายเลือดของ Natasha Romanoff ปัจจุบันคือแกนนำทีม The New Avengers',
    powers: ['สายลับและนักฆ่าระดับสูง', 'การต่อสู้ประชิดตัว', 'อาวุธยุทโธปกรณ์'],
    appearances: [
      { storyId: 'black-widow', role: 'ร่วมมือกับ Natasha ทำลายองค์กร Red Room และปลดปล่อยสายลับหญิง' },
      { storyId: 'thunderbolts-new-avengers', role: 'รวมทีมคนนอกคอกช่วย Bob จากด้านมืดและได้รับการแต่งตั้งเป็น The New Avengers' },
      { storyId: 'avengers-doomsday-briefing', role: 'ผู้นำภาคสนามของทีม The New Avengers ที่เฝ้าสังเกตการณ์อวกาศ' }
    ],
    doomsdayImportance: 'หัวใจและผู้นำของทีม New Avengers ที่พบสัญญาณยาน Fantastic Four พุ่งเข้าสู่โลกเป็นทีมแรก'
  },
  {
    id: 'bucky-barnes',
    name: 'Bucky Barnes',
    alias: 'Winter Soldier',
    actor: 'Sebastian Stan',
    faction: 'new-avengers',
    universe: 'Earth-616',
    confirmedInDoomsday: true,
    oneLiner: 'เพื่อนรักในวัยเด็กของ Steve Rogers ที่เคยถูกล้างสมองเป็นมือสังหาร ก่อนฟื้นตัวเป็น ส.ส. และเข้าร่วมทีม New Avengers',
    powers: ['แขนกลไวเบรเนียม', 'เซรุ่มซูเปอร์โซลเยอร์', 'ความแม่นยำในการยิง'],
    appearances: [
      { storyId: 'captain-america-first-avenger', role: 'รบเคียงข้าง Steve Rogers ในสงครามโลกก่อนตกเหวหายสาบสูญ' },
      { storyId: 'captain-america-civil-war', role: 'ตกเป็นเป้าตามล่าจนทำให้ Steve และ Tony แตกหักกัน' },
      { storyId: 'avengers-infinity-war', role: 'ได้รับแขนไวเบรเนียมใหม่และร่วมรบที่ Wakanda' },
      { storyId: 'avengers-endgame', role: 'คืนชีพกลับมาลุยศึกสุดท้ายและเห็นพ้องให้ Sam รับโล่' },
      { storyId: 'captain-america-brave-new-world', role: 'ให้กำลังใจ Sam Wilson ในฐานะนักการเมืองผู้เข้าใจภาระของโล่' },
      { storyId: 'thunderbolts-new-avengers', role: 'เข้ามาช่วยคุมทีมสายลับนอกคอกจนกลายเป็นส่วนหนึ่งของ The New Avengers' }
    ],
    doomsdayImportance: 'ตัวเชื่อมสำคัญระหว่างทีม Avengers รุ่นเก่าของ Sam Wilson กับทีม New Avengers รุ่นใหม่'
  },
  {
    id: 'john-walker',
    name: 'John Walker',
    alias: 'U.S. Agent',
    actor: 'Wyatt Russell',
    faction: 'new-avengers',
    universe: 'Earth-616',
    confirmedInDoomsday: true,
    oneLiner: 'อดีตทหารดีเด่นที่เคยได้ถือโล่ Captain America ชั่วคราวแต่พังเพราะใจร้อน ปัจจุบันฉีดเซรุ่มและรับใช้ทีม New Avengers',
    powers: ['ซูเปอร์โซลเยอร์', 'โล่โลหะผสม', 'ทักษะรบระดับทหาร'],
    appearances: [
      { storyId: 'thunderbolts-new-avengers', role: 'รอดชีวิตจากกับดักและร่วมสู้ในทีม The New Avengers' }
    ],
    doomsdayImportance: 'กำลังรบสายบวกของทีม New Avengers ที่พร้อมปะทะทุกภัยคุกคามเพื่อไถ่บาปให้ตัวเอง'
  },
  {
    id: 'red-guardian',
    name: 'Alexei Shostakov',
    alias: 'Red Guardian',
    actor: 'David Harbour',
    faction: 'new-avengers',
    universe: 'Earth-616',
    confirmedInDoomsday: true,
    oneLiner: 'ซูเปอร์โซลเยอร์ยุคโซเวียต พ่อบุญธรรมสุดฮาของ Natasha และ Yelena ที่โหยหาเกียรติยศและการยอมรับในฐานะฮีโร่',
    powers: ['พละกำลังซูเปอร์โซลเยอร์', 'ความอึดเหนือมนุษย์', 'โล่ประจำตัว'],
    appearances: [
      { storyId: 'black-widow', role: 'แหกคุกมาร่วมมือกับครอบครัวสายลับถล่ม Red Room' },
      { storyId: 'thunderbolts-new-avengers', role: 'คอยเชียร์ Yelena และได้สวมชุดฮีโร่ในฐานะสมาชิก The New Avengers เต็มตัว' }
    ],
    doomsdayImportance: 'สายแทงก์อารมณ์ดีที่คอยเป็นกำลังใจและแรงสนับสนุนให้ Yelena ในทีม New Avengers'
  },
  {
    id: 'ghost',
    name: 'Ava Starr',
    alias: 'Ghost',
    actor: 'Hannah John-Kamen',
    faction: 'new-avengers',
    universe: 'Earth-616',
    confirmedInDoomsday: true,
    oneLiner: 'อดีตสายลับที่ร่างกายเสียสมดุลระดับควอนตัม ทำให้เดินทะลุกำแพงและหายตัวได้ ปัจจุบันควบคุมพลังได้นิ่งขึ้นแล้ว',
    powers: ['เดินทะลุสสาร', 'ล่องหนชั่วคราว', 'ลอบเร้นระดับสูง'],
    appearances: [
      { storyId: 'thunderbolts-new-avengers', role: 'ร่วมภารกิจเอาตัวรอดกับทีมและก้าวขึ้นมาเป็นสมาชิก The New Avengers' }
    ],
    doomsdayImportance: 'หน่วยแทรกซึมที่สามารถทะลุผ่านเกราะหรือระบบป้องกันของศัตรูได้อย่างคาดไม่ถึง'
  },
  {
    id: 'sentry-bob',
    name: 'Robert "Bob" Reynolds',
    alias: 'Sentry / The Void',
    actor: 'Lewis Pullman',
    faction: 'new-avengers',
    universe: 'Earth-616',
    confirmedInDoomsday: true,
    oneLiner: 'ชายธรรมดาที่ผ่านการทดลองลับจนได้พลังระดับ "ดวงอาทิตย์ล้านดวง" แข็งแกร่งที่สุดในโลก แต่แฝงด้านมืด The Void ที่น่าสะพรึงกลัว',
    powers: ['พลังระดับเทพเจ้า', 'บินและทนทานระดับสูงสุด', 'ด้านมืด The Void กลืนกินเงา'],
    appearances: [
      { storyId: 'thunderbolts-new-avengers', role: 'เกือบทำลายนิวยอร์กในร่าง The Void ก่อนเพื่อนๆ ดึงสติกลับมาอยู่ร่วมทีม The New Avengers' }
    ],
    doomsdayImportance: 'ไพ่ตายที่ทรงพลังที่สุดของฝั่งโลก หาก Doctor Doom ยั่วให้ด้านมืดหลุดออกมาได้ ผลลัพธ์จะเลวร้ายเกินคาดเดา'
  },

  // === THE FANTASTIC FOUR (EARTH-828) ===
  {
    id: 'reed-richards',
    name: 'Reed Richards',
    alias: 'Mister Fantastic',
    actor: 'Pedro Pascal',
    faction: 'f4',
    universe: 'Earth-828',
    confirmedInDoomsday: true,
    oneLiner: 'นักวิทยาศาสตร์ที่ฉลาดที่สุดในโลก Retro-1960s (Earth-828) ร่างกายยืดหยุ่นได้ดั่งยาง และเป็นผู้ประดิษฐ์ยานเดินทางข้ามมิติ',
    powers: ['ยืดหดร่างกายได้อิสระ', 'มันสมองระดับจักรวาล', 'วิศวกรรมมิติ'],
    appearances: [
      { storyId: 'fantastic-four-first-steps', role: 'นำครอบครัว F4 ป้องกันโลกจาก Galactus และวิจัยการเดินทางข้ามมิติ' },
      { storyId: 'thunderbolts-new-avengers', role: 'ฉากท้ายเครดิตพายาน Excelsior ข้ามมิติเข้าสู่จักรวาล Earth-616' },
      { storyId: 'avengers-doomsday-briefing', role: 'มันสมองหลักฝ่ายฮีโร่ที่ต้องรับมือคู่ปรับเก่าอย่าง Doctor Doom' }
    ],
    doomsdayImportance: 'ศัตรูคู่แค้นตลอดกาลของ Doctor Doom และเป็นนักวิทยาศาสตร์เพียงคนเดียวที่อาจหาทางรับมือการล่มสลายของพหุจักรวาลได้'
  },
  {
    id: 'sue-storm',
    name: 'Sue Storm',
    alias: 'Invisible Woman',
    actor: 'Vanessa Kirby',
    faction: 'f4',
    universe: 'Earth-828',
    confirmedInDoomsday: true,
    oneLiner: 'ภรรยาของ Reed และคุณแม่ของ Franklin ผู้มีพลังล่องหนและสร้างสนามพลังที่แข็งแกร่งระดับต้านทานพลังเทพเจ้าได้',
    powers: ['ล่องหน', 'สร้างโล่สนามพลัง', 'คลื่นกระแทกพลังงาน'],
    appearances: [
      { storyId: 'fantastic-four-first-steps', role: 'ปกป้องลูกชาย Franklin และเป็นแกนกลางยึดเหนี่ยวครอบครัว Fantastic Four' },
      { storyId: 'avengers-doomsday-briefing', role: 'กำลังหลักสายป้องกันและผู้ปกป้อง Franklin จากเงื้อมมือ Doom' }
    ],
    doomsdayImportance: 'ความรักของแม่และการปกป้อง Franklin จาก Doctor Doom คือแรงขับเคลื่อนสำคัญของทีม F4 ในศึกใหญ่'
  },
  {
    id: 'johnny-storm',
    name: 'Johnny Storm',
    alias: 'Human Torch',
    actor: 'Joseph Quinn',
    faction: 'f4',
    universe: 'Earth-828',
    confirmedInDoomsday: true,
    oneLiner: 'น้องชายจอมซ่าของ Sue Storm ที่ลุกเป็นไฟ บินทะยานฟ้า และปล่อยพลังความร้อนระดับซูเปอร์โนวาได้',
    powers: ['ควบคุมและแปลงร่างเป็นไฟ', 'บินด้วยความเร็วเหนือเสียง', 'พลังไฟซูเปอร์โนวา'],
    appearances: [
      { storyId: 'fantastic-four-first-steps', role: 'ร่วมมือกับครอบครัวต่อกรกับ Silver Surfer และ Galactus บนโลก Earth-828' }
    ],
    doomsdayImportance: 'กำลังโจมตีทางอากาศและความคล่องตัวสูงของกลุ่ม Fantastic Four เมื่อต้องสู้เคียงบ่าเคียงไหล่กับ Avengers'
  },
  {
    id: 'ben-grimm',
    name: 'Ben Grimm',
    alias: 'The Thing',
    actor: 'Ebon Moss-Bachrach',
    faction: 'f4',
    universe: 'Earth-828',
    confirmedInDoomsday: true,
    oneLiner: 'นักบินอวกาศเพื่อนรักของ Reed ที่รังสีคอสมิกเปลี่ยนร่างกายเป็นหินสีส้ม แข็งแกร่งมหาศาลแต่จิตใจอ่อนโยน',
    powers: ['ร่างกายหินแกร่ง', 'พละกำลังมหาศาล', 'นักบินอวกาศชั้นยอด'],
    appearances: [
      { storyId: 'fantastic-four-first-steps', role: 'ใช้พลังกายและฝีมือการขับยานพาครอบครัวฝ่าฟันวิกฤต Galactus' }
    ],
    doomsdayImportance: 'สายชนแนวหน้าที่ความแข็งแกร่งของเขาเทียบชั้นกับ Hulk หรือ Thor ได้สบาย'
  },
  {
    id: 'franklin-richards',
    name: 'Franklin Richards',
    alias: 'ทายาทพลังคอสมิก',
    actor: 'ทารก / เด็กน้อย (Earth-828)',
    faction: 'f4',
    universe: 'Earth-828',
    confirmedInDoomsday: false,
    oneLiner: 'ลูกชายของ Reed และ Sue ที่เกิดมาพร้อมพลังคอสมิกระดับเปลี่ยนแปลงความจริงและสร้างจักรวาลได้ตั้งแต่ยังเป็นเด็ก',
    powers: ['พลังคอสมิกสร้างความจริง', 'ดึงดูดผู้มีอำนาจระดับเทพ'],
    appearances: [
      { storyId: 'fantastic-four-first-steps', role: 'เกิดมาพร้อมพลังที่ Galactus ต้องการ และถูก Doctor Doom เข้าหาในฉากท้ายเครดิต' }
    ],
    doomsdayImportance: 'ชนวนเหตุสำคัญ! ฉากท้ายเครดิต F4 เผยให้เห็น Doctor Doom เข้าหา Franklin ซึ่งอาจเป็นกุญแจสู่แผนการใหญ่ใน Doomsday'
  },

  // === THE X-MEN (EARTH-10005) ===
  {
    id: 'professor-x',
    name: 'Charles Xavier',
    alias: 'Professor X',
    actor: 'Patrick Stewart',
    faction: 'xmen',
    universe: 'Earth-10005',
    confirmedInDoomsday: true,
    oneLiner: 'ผู้ก่อตั้งโรงเรียนและทีม X-Men ผู้มีพลังจิตอ่านใจและสื่อสารทางโทรจิตที่ทรงพลังที่สุดในโลกมนุษย์กลายพันธุ์',
    powers: ['พลังจิตโทรจิตระดับโลก', 'ควบคุมความคิด', 'เครื่องขยายพลัง Cerebro'],
    appearances: [
      { storyId: 'x-men-legacy', role: 'นำทีม X-Men ปกป้องโลกและแก้ไขเส้นเวลาเพื่อความอยู่รอดของมนุษย์กลายพันธุ์' },
      { storyId: 'avengers-doomsday-briefing', role: 'ผู้นำทางจิตวิญญาณของฝั่ง Earth-10005 ที่ต้องเผชิญหน้ากับวิกฤตพหุจักรวาล' }
    ],
    doomsdayImportance: 'ผู้นำผู้สุขุมของโลก X-Men ที่มีบทบาทในการเจรจาหรือประสานพลังจิตระหว่างจักรวาลที่กำลังชนกัน'
  },
  {
    id: 'magneto',
    name: 'Erik Lehnsherr',
    alias: 'Magneto',
    actor: 'Ian McKellen',
    faction: 'xmen',
    universe: 'Earth-10005',
    confirmedInDoomsday: true,
    oneLiner: 'สหายเก่าและคู่ปรับตลอดกาลของ Professor X ผู้ควบคุมสนามแม่เหล็กและโลหะทุกชนิดบนโลกได้อย่างอิสระ',
    powers: ['ควบคุมโลหะและสนามแม่เหล็ก', 'เหาะเหินเดินอากาศ', 'เกราะแม่เหล็ก'],
    appearances: [
      { storyId: 'x-men-legacy', role: 'ทั้งปะทะและจับมือกับ Professor X เมื่อเผ่าพันธุ์กลายพันธุ์ถูกคุกคาม' },
      { storyId: 'avengers-doomsday-briefing', role: 'ขุมพลังระดับโอเมก้าของ Earth-10005 ในศึกปกป้องจักรวาลตัวเอง' }
    ],
    doomsdayImportance: 'เมื่อจักรวาล Earth-10005 ตกอยู่ในอันตราย พลังควบคุมโลหะของเขาน่ากลัวมากเมื่อปะทะกับฮีโร่สายชุดเกราะและหุ่นยนต์'
  },
  {
    id: 'cyclops',
    name: 'Scott Summers',
    alias: 'Cyclops',
    actor: 'James Marsden',
    faction: 'xmen',
    universe: 'Earth-10005',
    confirmedInDoomsday: true,
    oneLiner: 'หัวหน้าทีมภาคสนามคนแรกของ X-Men ที่ต้องสวมแว่นพิเศษตลอดเวลาเพื่อควบคุมลำแสงทำลายล้างจากดวงตา',
    powers: ['ลำแสง Optic Blast จากตา', 'ผู้นำยุทธวิธีภาคสนาม'],
    appearances: [
      { storyId: 'x-men-legacy', role: 'นำทีม X-Men ออกปฏิบัติการภาคสนามภายใต้คำแนะนำของ Professor X' },
      { storyId: 'avengers-doomsday-briefing', role: 'ผู้บัญชาการภาคสนามฝั่ง X-Men ในมหาสงครามพหุจักรวาล' }
    ],
    doomsdayImportance: 'แนวหน้าหลักที่นำทัพ X-Men ปะทะภัยคุกคามต่างมิติอย่างเต็มรูปแบบ'
  },
  {
    id: 'beast',
    name: 'Hank McCoy',
    alias: 'Beast',
    actor: 'Kelsey Grammer',
    faction: 'xmen',
    universe: 'Earth-10005',
    confirmedInDoomsday: true,
    oneLiner: 'นักวิทยาศาสตร์อัจฉริยะร่างยักษ์ขนสีน้ำเงิน แห่งทีม X-Men ที่เป็นคนแรกที่พบตัว Monica Rambeau หลังเธอข้ามมิติมา',
    powers: ['สติปัญญาระดับอัจฉริยะ', 'พละกำลังและความว่องไวสูง'],
    appearances: [
      { storyId: 'x-men-legacy', role: 'เป็นมันสมองด้านวิทยาศาสตร์และการแพทย์ให้ทีม X-Men' },
      { storyId: 'the-marvels', role: 'ปรากฏตัวในฉากท้ายเครดิต Earth-10005 ช่วยรักษา Monica Rambeau ที่หลุดมิติมา' },
      { storyId: 'avengers-doomsday-briefing', role: 'นักวิทยาศาสตร์ฝั่ง X-Men ที่ไขปริศนาการข้ามมิติร่วมกับทีมอื่น' }
    ],
    doomsdayImportance: 'คนแรกในฝั่ง X-Men ที่ได้ข้อมูลของ Earth-616 ผ่านตัว Monica Rambeau โดยตรง'
  },
  {
    id: 'nightcrawler',
    name: 'Kurt Wagner',
    alias: 'Nightcrawler',
    actor: 'Alan Cumming',
    faction: 'xmen',
    universe: 'Earth-10005',
    confirmedInDoomsday: true,
    oneLiner: 'มนุษย์กลายพันธุ์ผิวสีน้ำเงินผู้มีหางและจิตใจอ่อนโยน สามารถเทเลพอร์ตวาร์ปย้ายตำแหน่งในพริบตาพร้อมกลุ่มควันสีม่วง',
    powers: ['วาร์ปเทเลพอร์ต', 'ปีนป่ายและหางจับสิ่งของ', 'ความคล่องตัวสูง'],
    appearances: [
      { storyId: 'x-men-legacy', role: 'ร่วมทีม X-Men ใช้ความสามารถในการวาร์ปเข้าถึงจุดยุทธศาสตร์สำคัญ' },
      { storyId: 'avengers-doomsday-briefing', role: 'ตัวพลิกเกมสายเคลื่อนที่เร็วของฝั่ง Earth-10005' }
    ],
    doomsdayImportance: 'ช่วยพาเพื่อนร่วมทีมวาร์ปหลบหลีกหรือแทรกซึมในสมรภูมิที่วุ่นวายได้อย่างรวดเร็ว'
  },
  {
    id: 'mystique',
    name: 'Raven Darkhölme',
    alias: 'Mystique',
    actor: 'Rebecca Romijn',
    faction: 'xmen',
    universe: 'Earth-10005',
    confirmedInDoomsday: true,
    oneLiner: 'มนุษย์กลายพันธุ์ผิวสีฟ้าที่แปลงโฉมและเลียนแบบเสียงเป็นใครก็ได้ เคยอยู่ฝั่ง Magneto และมีบทบาทสำคัญต่อชะตากรรมทีม X-Men',
    powers: ['แปลงร่างเป็นใครก็ได้', 'ศิลปะการต่อสู้คล่องแคล่ว', 'ชะลอวัย'],
    appearances: [
      { storyId: 'x-men-legacy', role: 'ตัวแปรสำคัญที่เชื่อมระหว่างแนวคิดของ Charles และ Erik' },
      { storyId: 'avengers-doomsday-briefing', role: 'สายลับแทรกซึมและนักรบจอมลอบเร้นจาก Earth-10005' }
    ],
    doomsdayImportance: 'ความสามารถในการปลอมตัวระดับสมบูรณ์แบบทำให้เธอรับมือยากแม้ในหมู่ฮีโร่ด้วยกัน'
  },
  {
    id: 'gambit',
    name: 'Remy LeBeau',
    alias: 'Gambit',
    actor: 'Channing Tatum',
    faction: 'xmen',
    universe: 'Earth-10005',
    confirmedInDoomsday: true,
    oneLiner: 'จอมโจรมาดเท่จากนิวออร์ลีนส์ที่อัดพลังงานจลน์ลงในไพ่แล้วปาให้ระเบิดได้ เคยติดอยู่ในมิติ Void ก่อนได้กลับมาเฉิดฉาย',
    powers: ['อัดพลังระเบิดลงไพ่และวัตถุ', 'พลอง Bo Staff', 'ความคล่องตัวสูง'],
    appearances: [
      { storyId: 'deadpool-and-wolverine', role: 'ร่วมทีมต่อต้านใน Void ช่วย Deadpool และ Wolverine ปราบ Cassandra Nova' },
      { storyId: 'avengers-doomsday-briefing', role: 'ไพ่เด็ดสุดเซอร์ไพรส์ที่กลับมาลุยศึกใหญ่ร่วมกับทีม X-Men' }
    ],
    doomsdayImportance: 'ตัวละครขวัญใจแฟนๆ ที่เพิ่งสร้างชื่อใน Deadpool & Wolverine และก้าวสู่เวที Avengers เต็มตัว'
  },
  {
    id: 'deadpool-wolverine',
    name: 'Deadpool & Wolverine',
    alias: 'Wade Wilson & Logan',
    actor: 'Ryan Reynolds & Hugh Jackman',
    faction: 'xmen',
    universe: 'Earth-10005',
    confirmedInDoomsday: false,
    oneLiner: 'คู่หูอมตะสุดระห่ำที่ร่วมกันกอบกู้จักรวาล Earth-10005 จากการถูก TVA ลบทิ้ง และเปิดเผยกฎสำคัญเรื่อง Anchor Being',
    powers: ['ฟื้นฟูร่างกายอมตะ', 'กรงเล็บอดาแมนเทียม', 'ทำลายกำแพงที่สี่'],
    appearances: [
      { storyId: 'x-men-legacy', role: 'Wolverine เป็นแกนหลักของทีม X-Men และเป็นคนที่ย้อนจิตไปแก้ประวัติศาสตร์' },
      { storyId: 'deadpool-and-wolverine', role: 'จับคู่ตะลุย Void กอบกู้ Earth-10005 จากการล่มสลายของ Anchor Being' }
    ],
    doomsdayImportance: 'การกระทำของทั้งคู่ช่วยให้โลก Earth-10005 ยังคงอยู่รอดมาถึงยุคที่กำลังจะปะทะกับ Earth-616 ในปัจจุบัน'
  },

  // === WAKANDA, TALOKAN & TVA ===
  {
    id: 'shuri',
    name: 'Shuri',
    alias: 'Black Panther (คนปัจจุบัน)',
    actor: 'Letitia Wright',
    faction: 'wakanda-tva',
    universe: 'Earth-616',
    confirmedInDoomsday: true,
    oneLiner: 'เจ้าหญิงนักวิทยาศาสตร์อัจฉริยะแห่ง Wakanda ผู้สร้างสมุนไพรรูปหัวใจขึ้นใหม่และสืบทอดตำแหน่ง Black Panther',
    powers: ['ชุดเกราะ Black Panther นาโนเทค', 'สมองอัจฉริยะอันดับต้นๆ ของโลก', 'ทรัพยากรไวเบรเนียม'],
    appearances: [
      { storyId: 'avengers-infinity-war', role: 'พยายามถอด Mind Stone จากหัว Vision ในแล็บ Wakanda' },
      { storyId: 'avengers-endgame', role: 'คืนชีพกลับมาช่วยกองทัพฮีโร่ในศึกสุดท้าย' },
      { storyId: 'wakanda-forever', role: 'รับพลังสมุนไพรเป็น Black Panther และสงบศึกกับ Namor' },
      { storyId: 'avengers-doomsday-briefing', role: 'แกนนำฝ่ายเทคโนโลยีและนักรบตัวแทนอาณาจักร Wakanda' }
    ],
    doomsdayImportance: 'มันสมองระดับโลกของ Earth-616 ที่ต้องช่วยวิเคราะห์ภัยต่างมิติร่วมกับทีม Avengers และ Fantastic Four'
  },
  {
    id: 'mbaku',
    name: "M'Baku",
    alias: 'กษัตริย์แห่ง Wakanda',
    actor: 'Winston Duke',
    faction: 'wakanda-tva',
    universe: 'Earth-616',
    confirmedInDoomsday: true,
    oneLiner: 'ผู้นำเผ่า Jabari ร่างยักษ์ผู้ซื่อสัตย์ ปัจจุบันขึ้นครองบัลลังก์เป็นกษัตริย์ปกครองอาณาจักร Wakanda แทน Shuri',
    powers: ['พละกำลังระดับยอดมนุษย์', 'กระบองไม้ Jabari', 'บัญชาการกองทัพ Wakanda'],
    appearances: [
      { storyId: 'avengers-infinity-war', role: 'นำทัพเผ่า Jabari มาช่วยสมรภูมิ Wakanda' },
      { storyId: 'avengers-endgame', role: 'ร่วมรบเคียงข้าง Avengers ในศึกปิดฉาก Thanos' },
      { storyId: 'wakanda-forever', role: 'คอยชี้แนะ Shuri และรับตำแหน่งกษัตริย์คนใหม่แห่ง Wakanda' }
    ],
    doomsdayImportance: 'ผู้กุมอำนาจทางการทหารของ Wakanda ที่พร้อมส่งกองทัพเทคโนโลยีล้ำสมัยเข้าร่วมปกป้องโลก'
  },
  {
    id: 'namor',
    name: 'Namor (K\'uk\'ulkan)',
    alias: 'ราชาแห่งอาณาจักรใต้สมุทร Talokan',
    actor: 'Tenoch Huerta Mejía',
    faction: 'wakanda-tva',
    universe: 'Earth-616',
    confirmedInDoomsday: true,
    oneLiner: 'มนุษย์กลายพันธุ์ยุคโบราณผู้มีปีกที่ข้อเท้าและครองอาณาจักรใต้น้ำ Talokan ที่มีแร่ไวเบรเนียมมหาศาล เป็นพันธมิตรลับของ Wakanda',
    powers: ['บินด้วยปีกข้อเท้า', 'พละกำลังเทียบเท่าเทพ', 'หายใจใต้น้ำ', 'หอกไวเบรเนียม'],
    appearances: [
      { storyId: 'wakanda-forever', role: 'ปะทะกับ Wakanda อย่างดุเดือดก่อนบรรลุข้อตกลงเป็นพันธมิตรลับ' },
      { storyId: 'avengers-doomsday-briefing', role: 'พันธมิตรทรงพลังจากใต้ทะเลลึกที่ร่วมปกป้องโลกจากภัยภายนอก' }
    ],
    doomsdayImportance: 'กำลังรบสุดโหดและกองทัพชาว Talokan ที่แข็งแกร่งเกินกว่ามนุษย์ทั่วไปจะรับมือไหว'
  },
  {
    id: 'loki',
    name: 'Loki Laufeyson',
    alias: 'God of Stories (ผู้กุมพหุจักรวาล)',
    actor: 'Tom Hiddleston',
    faction: 'wakanda-tva',
    universe: 'TVA',
    confirmedInDoomsday: true,
    oneLiner: 'อดีตเทพเจ้าแห่งการลวงโลกที่หนีจากเหตุการณ์ Endgame เข้าสู่ TVA จนเติบโตเป็นเทพผู้เสียสละ นั่งประคองเส้นเวลาทั้งพหุจักรวาลไว้ด้วยมือเปล่า',
    powers: ['ควบคุมกาลเวลา (Time Slipping)', 'เวทมนตร์ภาพลวงตา', 'หล่อเลี้ยงต้นไม้เวลา Yggdrasil'],
    appearances: [
      { storyId: 'iron-man-to-avengers', role: 'นำทัพเอเลี่ยนบุกนิวยอร์ก เป็นเหตุให้ทีม Avengers ก่อตั้งขึ้น' },
      { storyId: 'avengers-infinity-war', role: 'Loki เวอร์ชันหลักสละชีวิตพยายามลอบสังหาร Thanos บนยานอวกาศ' },
      { storyId: 'avengers-endgame', role: 'Loki ปี 2012 ฉวยโอกาสหยิบ Tesseract วาร์ปหนีไปเปิดเส้นเวลาใหม่' },
      { storyId: 'loki-series', role: 'ฝ่าฟันภารกิจ TVA จนสละความเป็นส่วนตัวนั่งกุมกิ่งก้านต้นไม้เวลา Yggdrasil' },
      { storyId: 'avengers-doomsday-briefing', role: 'ผู้คุ้มกันบัลลังก์แห่งกาลเวลาที่เป็นเป้าหมายสูงสุดของภัยคุกคามระดับพหุจักรวาล' }
    ],
    doomsdayImportance: 'ตัวละครที่สำคัญที่สุดในโครงสร้างจักรวาล! เพราะเขากำลังถือเส้นด้ายชีวิตของทุกจักรวาลเอาไว้บนบัลลังก์นอกกาลเวลา'
  }
];

window.RTD.CHARACTER_MAP = {};
window.RTD.CHARACTERS.forEach(function (c) {
  window.RTD.CHARACTER_MAP[c.id] = c;
});
