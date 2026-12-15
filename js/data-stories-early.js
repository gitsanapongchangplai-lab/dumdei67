window.RTD = window.RTD || {};

window.RTD.STORIES_EARLY = [
  {
    id: 'multiverse-101',
    index: 0,
    titleTh: 'คู่มือมือใหม่ 60 วิ: เข้าใจพหุจักรวาลก่อนดู Doomsday',
    titleEn: 'Multiverse 101: Beginner Briefing',
    eraLabel: 'บทนำ 60 วิ • Guide',
    releaseYear: 'Guide',
    universe: 'Multiverse',
    universeBadge: 'คู่มือมือใหม่',
    accent: '#10b981',
    accentGlow: 'rgba(16,185,129,0.35)',
    importance: 5,
    readTime: '2 นาที',
    oneLineHook: 'ไม่เคยดูหนัง Marvel มาก่อน? อ่าน 5 หน้านี้จบ รู้เรื่องศัพท์สำคัญ จักรวาลหลัก และทำไมทุกโลกต้องมาชนกัน',
    characterIds: ['doctor-doom', 'loki', 'reed-richards', 'sam-wilson', 'professor-x'],
    nextLinks: [
      { targetId: 'captain-america-first-avenger', label: 'เริ่มตามไทม์ไลน์ 1942' },
      { targetId: 'avengers-doomsday-briefing', label: 'ข้ามไปดูสรุป Doomsday' }
    ],
    slides: [
      {
        type: 'cover',
        badge: 'CHAPTER 00 • GUIDE',
        subBadge: 'ไม่เคยดู Marvel ก็เข้าใจได้',
        title: 'ปูพื้นฐาน 60 วิ: โลก Marvel มีหลายจักรวาล',
        subtitle: 'เว็บนี้เรียงเรื่องตาม "เวลาในจักรวาล" เพื่อให้เห็นว่าตัวละครจากคนละโลกโคจรมาเจอกันได้อย่างไร',
        imageKind: 'poster',
        imageIndex: 0,
        highlights: [
          'ไม่ต้องดูครบ 30+ เรื่อง แค่เข้าใจ 3 จักรวาลหลักกับ 1 องค์กรคุมเวลา',
          'แตะชื่อตัวละครสีฟ้า/เขียวได้ตลอด เพื่อเปิดดูประวัติและความเชื่อมโยง',
          'มีสปอยล์หนังเก่าเพื่อปูเรื่อง แต่ปลอดสปอยล์ Avengers: Doomsday 100%'
        ],
        characterIds: ['doctor-doom', 'loki', 'sam-wilson']
      },
      {
        type: 'glossary',
        badge: 'ศัพท์พื้นฐาน #1',
        title: 'รู้จัก 3 จักรวาลหลัก + องค์กรคุมเวลา',
        imageKind: 'scene',
        imageIndex: 0,
        terms: [
          {
            term: 'Earth-616 (Sacred Timeline)',
            badge: 'จักรวาลหลัก',
            summary: 'โลกหลักของหนัง Marvel ที่เรารู้จัก มีทีม Avengers, New Avengers และอาณาจักร Wakanda',
            example: 'ตัวแทน: Tony Stark, Steve Rogers, Sam Wilson, Yelena, Shuri'
          },
          {
            term: 'Earth-828 & Earth-10005',
            badge: 'โลกคู่ขนาน',
            summary: 'Earth-828 คือโลกยุค 1960s สุดล้ำของ Fantastic Four ส่วน Earth-10005 คือโลกดั้งเดิมของเหล่า X-Men และ Deadpool',
            example: 'ตัวแทน: Reed Richards, Doctor Doom (828) และ Professor X, Wolverine (10005)'
          },
          {
            term: 'TVA (Time Variance Authority)',
            badge: 'นอกกาลเวลา',
            summary: 'องค์กรตำรวจกาลเวลาที่คอยดูแลเส้นเวลา ปัจจุบัน Loki นั่งกุมเส้นเวลาทั้งหมดไว้เป็นรูปต้นไม้ Yggdrasil',
            example: 'ถ้าเส้นเวลาแตกร้าว หรือมีคนแทรกแซงข้ามโลก TVA จะรับรู้ทันที'
          }
        ],
        characterIds: ['loki', 'reed-richards', 'professor-x']
      },
      {
        type: 'glossary',
        badge: 'ศัพท์พื้นฐาน #2',
        title: 'กฎเหล็กของพหุจักรวาลที่ต้องรู้',
        imageKind: 'scene',
        imageIndex: 1,
        terms: [
          {
            term: 'Variant (ตัวแปร)',
            badge: 'หน้าเหมือนกันได้',
            summary: 'คนคนเดียวกันหรือหน้าเหมือนกันในอีกจักรวาล แต่ชีวิตต่างกันสุดขั้ว (ทว่า Doctor Doom ไม่ใช่ตัวแปรของ Tony แค่หน้าคล้าย!)',
            example: 'Robert Downey Jr. เคยเล่นเป็น Tony Stark และกลับมารับบท Victor von Doom'
          },
          {
            term: 'Incursion (โลกชนโลก)',
            badge: 'ภัยร้ายแรงสุด',
            summary: 'ปรากฏการณ์ที่ 2 จักรวาลดูดเข้ามาชนกันเพราะการข้ามมิติมากเกินไป มักจบลงด้วยการที่หนึ่งหรือทั้งสองจักรวาลแตกสลาย',
            example: 'เป็นต้นเหตุความตึงเครียดที่อาจบีบให้ฮีโร่ต่างโลกต้องสู้กันเพื่อปกป้องบ้านตัวเอง'
          },
          {
            term: 'Anchor Being (แกนหลักจักรวาล)',
            badge: 'ตัวค้ำจุนโลก',
            summary: 'บุคคลสำคัญระดับเสาหลักของแต่ละจักรวาล หากแกนหลักตายลง โลกใบนั้นจะค่อยๆ เสื่อมสลายไปตามเวลา',
            example: 'Wolverine เคยเป็น Anchor Being ของ Earth-10005 จน Deadpool ต้องออกตามหาตัวแทน'
          }
        ],
        characterIds: ['doctor-doom', 'doctor-strange', 'deadpool-wolverine']
      },
      {
        type: 'characters',
        badge: 'ตัวละครตั้งต้น',
        title: '5 เสาหลักที่ควรจำหน้าไว้ก่อนเริ่มเดินทาง',
        subtitle: 'กดที่การ์ดตัวละครเพื่อดูพลังและหนังที่เกี่ยวข้องได้ทันที',
        spotlightCharacters: [
          { id: 'doctor-doom', roleInFilm: 'วายร้ายหลักผู้ถือไพ่เหนือกว่าทุกจักรวาล' },
          { id: 'loki', roleInFilm: 'ผู้กุมต้นไม้กาลเวลา Yggdrasil นอกห้วงมิติ' },
          { id: 'sam-wilson', roleInFilm: 'Captain America ผู้นำทีม Avengers รุ่นใหม่' },
          { id: 'reed-richards', roleInFilm: 'มันสมองของทีม Fantastic Four จาก Earth-828' },
          { id: 'yelena-belova', roleInFilm: 'แกนนำทีม The New Avengers แห่ง Earth-616' }
        ]
      },
      {
        type: 'doomsday-bridge',
        badge: 'พร้อมออกเดินทาง',
        title: 'ทำไมต้องเริ่มเล่าตั้งแต่ยุคสงครามโลก 1942?',
        imageKind: 'scene',
        imageIndex: 1,
        bullets: [
          'จุดเริ่มต้นของเซรุ่มซูเปอร์โซลเยอร์และอัญมณี Tesseract เกิดขึ้นตั้งแต่ปี 1942',
          'ช่วงปี 1960s ในอีกจักรวาล (Earth-828) ก็เป็นจุดกำเนิด Fantastic Four และ Doctor Doom',
          'ปัดซ้ายหรือกดปุ่มด้านล่างเพื่อเข้าสู่บทที่ 01 ได้เลย!'
        ],
        postCreditsNote: 'ทริค: ดูตัวเลขมุมบนซ้าย (00/17) เพื่อติดตามความคืบหน้า หรือเปิดหน้า "แผนผัง" เพื่อดูใยแมงมุมเชื่อมทุกเรื่อง',
        nextStoryId: 'captain-america-first-avenger',
        relatedStoryIds: ['loki-series', 'avengers-doomsday-briefing'],
        characterIds: ['steve-rogers', 'doctor-doom']
      }
    ]
  },
  {
    id: 'captain-america-first-avenger',
    index: 1,
    titleTh: 'กัปตันอเมริกา: กำเนิดซูเปอร์โซลเยอร์คนแรก',
    titleEn: 'Captain America: The First Avenger',
    eraLabel: '1942–1945 • Earth-616',
    releaseYear: '2011',
    universe: 'Earth-616',
    universeBadge: 'Earth-616',
    accent: '#3b82f6',
    accentGlow: 'rgba(59,130,246,0.35)',
    importance: 4,
    readTime: '2 นาที',
    oneLineHook: 'จุดเริ่มต้นตำนาน Earth-616 เมื่อหนุ่มขี้โรคได้รับเซรุ่มยอดมนุษย์ โล่ไวเบรเนียม และพบลูกบาศก์พลังงาน Tesseract',
    characterIds: ['steve-rogers', 'peggy-carter', 'bucky-barnes'],
    nextLinks: [
      { targetId: 'fantastic-four-first-steps', label: 'ข้ามไปยุค 1960s อีกจักรวาล' },
      { targetId: 'iron-man-to-avengers', label: 'ตามต่อปี 2008 ใน Earth-616' }
    ],
    slides: [
      {
        type: 'cover',
        badge: 'CHAPTER 01 • 1942–1945',
        subBadge: 'Earth-616 (ฉายปี 2011)',
        title: 'กัปตันอเมริกา: จุดกำเนิดฮีโร่ยุคสงครามโลก',
        subtitle: 'ก่อนจะมี Avengers โลกมีเพียงชายตัวเล็กหัวใจใหญ่ที่ยอมเสี่ยงชีวิตทดลองเซรุ่มยอดมนุษย์',
        imageKind: 'poster',
        imageIndex: 0,
        highlights: [
          'เปิดตัวเซรุ่ม Super Soldier ที่องค์กรลับต่างๆ พยายามลอกเลียนแบบมาจนถึงยุคปัจจุบัน',
          'เปิดตัวแร่ Vibranium (โล่ของกัปตัน) และอัญมณี Tesseract ชิ้นแรกบนโลก',
          'จุดเริ่มต้นความสัมพันธ์ของ Steve Rogers, Peggy Carter และเพื่อนรัก Bucky Barnes'
        ],
        characterIds: ['steve-rogers', 'peggy-carter', 'bucky-barnes']
      },
      {
        type: 'event',
        badge: 'เหตุการณ์สำคัญ',
        title: 'จากหนุ่มร่างเล็กสู่สัญลักษณ์แห่งความหวัง',
        imageKind: 'scene',
        imageIndex: 0,
        imageCaption: 'Steve Rogers รับการทดลอง Project Rebirth เปลี่ยนเป็นยอดมนุษย์',
        bullets: [
          'Steve Rogers ได้รับเลือกจากความดีงามของหัวใจ ให้รับเซรุ่ม Super Soldier เพียงหนึ่งเดียวที่สมบูรณ์',
          'เขาต้องต่อสู้กับองค์กร Hydra ที่ขโมย Tesseract (วัตถุพลังงานต่างดาวสีฟ้า) ไปสร้างอาวุธ',
          'Bucky Barnes เพื่อนสนิทตกเหวรถไฟหายสาบสูญ ถูก Hydra จับไปล้างสมองเป็น Winter Soldier'
        ],
        characterIds: ['steve-rogers', 'bucky-barnes']
      },
      {
        type: 'turning-point',
        badge: 'จุดเปลี่ยนประวัติศาสตร์',
        title: 'เสียสละหลับใหลในน้ำแข็ง 70 ปี',
        imageKind: 'scene',
        imageIndex: 1,
        imageCaption: 'Steve ยอมขับเครื่องบินดิ่งลงมหาสมุทรอาร์กติกเพื่อหยุดระเบิดนิวเคลียร์',
        bullets: [
          'Steve ขับเครื่องบินทิ้งดิ่งลงน้ำแข็งเพื่อช่วยโลก จนพลาดนัดเต้นรำกับ Peggy Carter',
          'Howard Stark (พ่อของ Tony Stark) งมเจอ Tesseract ในทะเล ซึ่งต่อมากลายเป็นชนวนศึกใหญ่ปี 2012',
          'Peggy Carter ร่วมก่อตั้งหน่วยข่าวกรอง S.H.I.E.L.D. สานต่ออุดมการณ์ของเขา'
        ],
        takeaway: 'เรื่องนี้วางรากฐานทั้งโล่ Captain America, ปมชีวิต Bucky และ Tesseract ที่เชื่อมยาวไปถึง Loki และ Endgame',
        relatedStoryIds: ['iron-man-to-avengers', 'captain-america-civil-war', 'avengers-endgame'],
        characterIds: ['steve-rogers', 'peggy-carter']
      },
      {
        type: 'characters',
        badge: 'ตัวละครหลัก',
        title: 'สามสหายยุค 1940s ที่เปลี่ยนอนาคตทั้งโลก',
        subtitle: 'กดเพื่อดูประวัติว่าพวกเขาไปโผล่เรื่องไหนต่อบ้าง',
        spotlightCharacters: [
          { id: 'steve-rogers', roleInFilm: 'Captain America คนแรก ผู้สละตัวเองลงน้ำแข็ง' },
          { id: 'peggy-carter', roleInFilm: 'หญิงแกร่งผู้เคียงข้าง Steve และผู้ร่วมสร้าง S.H.I.E.L.D.' },
          { id: 'bucky-barnes', roleInFilm: 'เพื่อนรักผู้ตกเหวและหายตัวไปก่อนกลับมาเป็น Winter Soldier' }
        ]
      },
      {
        type: 'doomsday-bridge',
        badge: 'เชื่อมสู่ Doomsday',
        title: 'มรดกจากปี 1945 ที่ยังส่งผลถึงปี 2026',
        imageKind: 'scene',
        imageIndex: 1,
        bullets: [
          'โล่ของ Steve ถูกส่งต่อให้ Sam Wilson และ Bucky ยังคงสู้ต่อในทีม The New Avengers',
          'ความพยายามสร้าง "เซรุ่มยอดมนุษย์" เลียนแบบ Steve ทำให้เกิด John Walker และ Red Guardian ในยุคหลัง',
          'ต่อไปเราจะสลับฉากไปดูอีกจักรวาลหนึ่งในยุค 1960s ที่กำลังจะชนกับโลกนี้!'
        ],
        postCreditsNote: 'เกร็ดเชื่อมโยง: Steve ถูกปลุกจากน้ำแข็งในปี 2011 พร้อมเข้าสู่ยุคก่อตั้ง Avengers ทันที',
        nextStoryId: 'fantastic-four-first-steps',
        relatedStoryIds: ['captain-america-brave-new-world', 'thunderbolts-new-avengers'],
        characterIds: ['steve-rogers', 'bucky-barnes', 'sam-wilson']
      }
    ]
  },
  {
    id: 'fantastic-four-first-steps',
    index: 2,
    titleTh: 'Fantastic Four: ครอบครัวผู้พิทักษ์แห่ง Earth-828',
    titleEn: 'The Fantastic Four: First Steps',
    eraLabel: '1960s • Earth-828',
    releaseYear: '2025',
    universe: 'Earth-828',
    universeBadge: 'Earth-828',
    accent: '#38bdf8',
    accentGlow: 'rgba(56,189,248,0.35)',
    importance: 5,
    readTime: '2 นาที',
    oneLineHook: 'ย้อนสู่โลกยุค 1960s สุดล้ำ (Earth-828) จุดกำเนิดทีม Fantastic Four, ทารก Franklin และฉากเผชิญหน้า Doctor Doom ครั้งแรก!',
    characterIds: ['reed-richards', 'sue-storm', 'johnny-storm', 'ben-grimm', 'franklin-richards', 'doctor-doom'],
    nextLinks: [
      { targetId: 'thunderbolts-new-avengers', label: 'ดูปลายทางยาน Excelsior' },
      { targetId: 'avengers-doomsday-briefing', label: 'ดูบทบาท F4 ใน Doomsday' }
    ],
    slides: [
      {
        type: 'cover',
        badge: 'CHAPTER 02 • 1960s',
        subBadge: 'Earth-828 (ฉายปี 2025)',
        title: 'Fantastic Four: ก้าวแรกสู่โลกเรโทรอนาคต',
        subtitle: 'คนละจักรวาลกับ Avengers! โลกใบนี้มีเทคโนโลยีล้ำยุคตั้งแต่ปี 1960s และมีซูเปอร์ฮีโร่เพียงครอบครัวเดียว',
        imageKind: 'poster',
        imageIndex: 0,
        highlights: [
          'เกิดขึ้นในจักรวาล Earth-828 ที่ไม่มีทีม Avengers หรือ X-Men',
          'ทั้ง 4 คนได้พลังจากรังสีคอสมิกในอวกาศ: ยืดร่าง ล่องหน ไฟ และร่างหิน',
          'มีฉากสำคัญสุดช็อกที่เปิดตัว Doctor Doom (Robert Downey Jr.)!'
        ],
        characterIds: ['reed-richards', 'sue-storm', 'johnny-storm', 'ben-grimm']
      },
      {
        type: 'event',
        badge: 'เหตุการณ์สำคัญ',
        title: 'รับมือ Galactus ผู้กลืนกินดวงดาว',
        imageKind: 'scene',
        imageIndex: 0,
        imageCaption: 'ทีม Fantastic Four บนโลก Earth-828 ต้องปกป้องโลกจากภัยระดับจักรวาล',
        bullets: [
          'Reed Richards นักวิทยาศาสตร์อัจฉริยะและครอบครัวต้องรับมือผู้ส่งสาร Silver Surfer และจอมเทพยักษ์ Galactus',
          'ท่ามกลางวิกฤต Sue Storm และ Reed ให้กำเนิดลูกชายนาม Franklin Richards',
          'Galactus หมายตาทารก Franklin เพราะสัมผัสได้ถึงพลังคอสมิกอันไร้ขีดจำกัดในตัวเด็ก'
        ],
        characterIds: ['reed-richards', 'sue-storm', 'franklin-richards']
      },
      {
        type: 'turning-point',
        badge: 'จุดเปลี่ยนสำคัญ',
        title: 'ทารก Franklin และประตูสู่พหุจักรวาล',
        imageKind: 'scene',
        imageIndex: 1,
        imageCaption: 'Reed Richards วิจัยการเปิดประตูและสร้างยานเดินทางข้ามมิติ Excelsior',
        bullets: [
          'พลังความรักของครอบครัวและพลังคอสมิกของ Franklin ช่วยปกป้อง Earth-828 จาก Galactus ได้สำเร็จ',
          'Reed Richards เร่งพัฒนาเทคโนโลยีเดินทางข้ามมิติ เพื่อเตรียมรับมือภัยคุกคามจากนอกจักรวาล',
          'อย่างไรก็ตาม ความสงบสุขอยู่ได้ไม่นาน เมื่ออัจฉริยะลึกลับแห่ง Latveria เริ่มเคลื่อนไหว'
        ],
        takeaway: 'Earth-828 คือบ้านเกิดของทั้งครอบครัว Fantastic Four และวายร้ายหลัก Doctor Doom ก่อนที่จะเดินทางมายัง Earth-616',
        relatedStoryIds: ['thunderbolts-new-avengers', 'avengers-doomsday-briefing'],
        characterIds: ['reed-richards', 'sue-storm', 'franklin-richards']
      },
      {
        type: 'characters',
        badge: 'ตัวละครหลัก',
        title: 'ครอบครัวซูเปอร์ฮีโร่แรกแห่ง Earth-828',
        subtitle: 'ทุกคนยืนยันกลับมารับบทเดิมใน Avengers: Doomsday แล้ว',
        spotlightCharacters: [
          { id: 'reed-richards', roleInFilm: 'มันสมองผู้ยืดตัวได้ ผู้นำครอบครัวและสร้างยานข้ามมิติ' },
          { id: 'sue-storm', roleInFilm: 'Invisible Woman ผู้กางโล่สนามพลังปกป้องลูกและโลก' },
          { id: 'johnny-storm', roleInFilm: 'Human Torch มนุษย์ไฟความเร็วสูง' },
          { id: 'ben-grimm', roleInFilm: 'The Thing นักบินผู้กลายเป็นมนุษย์หินจอมพลัง' },
          { id: 'franklin-richards', roleInFilm: 'ทารกผู้กุมพลังคอสมิกที่ใครๆ ต่างต้องการตัว' }
        ]
      },
      {
        type: 'doomsday-bridge',
        badge: 'ฉากท้ายเครดิตช็อกโลก',
        title: 'Doctor Doom ปรากฏตัว & ยานมุ่งสู่ Earth-616',
        imageKind: 'scene',
        imageIndex: 1,
        bullets: [
          'Mid-Credits: 4 ปีหลังศึก Galactus Sue พบชายสวมฮู้ดเขียวถือหน้ากากเหล็ก (Doctor Doom) อยู่กับ Franklin!',
          'Doom ไม่ได้มาเล่นๆ แต่กำลังเข้าหาเด็กที่มีพลังสร้างจักรวาลได้',
          'ท้ายที่สุด ทีม F4 ขึ้นยานอวกาศ Excelsior ข้ามมิติเข้าสู่ Earth-616 (ไปโผล่ในฉากท้ายเครดิต Thunderbolts*!)'
        ],
        postCreditsNote: 'ห้ามพลาด: ฉากท้ายเครดิตเรื่องนี้เชื่อมตรงเข้าสู่ฉากท้ายเครดิตของ Thunderbolts* และเปิดฉาก Avengers: Doomsday ทันที',
        nextStoryId: 'x-men-legacy',
        relatedStoryIds: ['thunderbolts-new-avengers', 'avengers-doomsday-briefing'],
        characterIds: ['doctor-doom', 'franklin-richards', 'reed-richards', 'sue-storm']
      }
    ]
  },
  {
    id: 'x-men-legacy',
    index: 3,
    titleTh: 'X-Men: จักรวาลมนุษย์กลายพันธุ์ (Earth-10005)',
    titleEn: 'X-Men Legacy & Days of Future Past',
    eraLabel: '2000s • Earth-10005',
    releaseYear: '2000–2014',
    universe: 'Earth-10005',
    universeBadge: 'Earth-10005',
    accent: '#facc15',
    accentGlow: 'rgba(250,204,21,0.35)',
    importance: 4,
    readTime: '2 นาที',
    oneLineHook: 'รู้จักจักรวาลที่ 3 (Earth-10005) บ้านของ Professor X, Magneto และทีม X-Men รุ่นคลาสสิกที่จะข้ามมิติมาร่วมศึกใหญ่',
    characterIds: ['professor-x', 'magneto', 'cyclops', 'beast', 'nightcrawler', 'mystique', 'deadpool-wolverine'],
    nextLinks: [
      { targetId: 'the-marvels', label: 'ดูจุดเชื่อมที่ Monica ข้ามมาโลกนี้' },
      { targetId: 'deadpool-and-wolverine', label: 'ดูวิธีที่ Deadpool กอบกู้โลกนี้' }
    ],
    slides: [
      {
        type: 'cover',
        badge: 'CHAPTER 03 • 2000s',
        subBadge: 'Earth-10005 (ฉายปี 2000–2014)',
        title: 'X-Men: โลกแห่งมนุษย์กลายพันธุ์',
        subtitle: 'ในอีกจักรวาลหนึ่ง มนุษย์ไม่ได้กังวลเรื่องเอเลี่ยน แต่หวาดกลัวมนุษย์กลายพันธุ์ (Mutant) ที่เกิดมาพร้อมพลังพิเศษ',
        imageKind: 'poster',
        imageIndex: 0,
        highlights: [
          'สรุปเรื่องสำคัญของโลก Fox X-Men เดิม (Earth-10005) ใน 2 นาทีสำหรับมือใหม่',
          'ความขัดแย้งระหว่างอุดมการณ์อยู่ร่วมกัน (Professor X) vs การต่อสู้ (Magneto)',
          'ตัวละครรุ่นคลาสสิกชุดนี้ยืนยันกลับมาแจมใน Avengers: Doomsday เกือบยกทีม!'
        ],
        characterIds: ['professor-x', 'magneto', 'cyclops', 'deadpool-wolverine']
      },
      {
        type: 'event',
        badge: 'แก่นเรื่องสำคัญ',
        title: 'โรงเรียนของ Xavier และการดิ้นรนของ Mutant',
        imageKind: 'scene',
        imageIndex: 0,
        imageCaption: 'Professor X และ Magneto สองเพื่อนรักต่างอุดมการณ์ที่เป็นหัวใจของ Earth-10005',
        bullets: [
          'Charles Xavier (Professor X) เปิดโรงเรียนสอนเหล่า Mutant ให้ควบคุมพลังและอยู่ร่วมกับมนุษย์อย่างสันติ',
          'Erik Lehnsherr (Magneto) เชื่อว่ามนุษย์ไม่มีวันยอมรับ Mutant จึงตั้งกลุ่มต่อต้านด้วยพลังแม่เหล็ก',
          'ทีมหลักอย่าง Cyclops, Jean Grey, Storm, Beast, Nightcrawler และ Wolverine ออกปกป้องทั้งสองเผ่าพันธุ์'
        ],
        characterIds: ['professor-x', 'magneto', 'cyclops', 'beast']
      },
      {
        type: 'turning-point',
        badge: 'จุดเปลี่ยนเส้นเวลา',
        title: 'Days of Future Past: แก้ไขอดีตเพื่อรอดพ้นการสูญพันธุ์',
        imageKind: 'scene',
        imageIndex: 1,
        imageCaption: 'Wolverine ย้อนจิตกลับไปปี 1973 เพื่อหยุดยั้งหุ่นสังหาร Sentinel',
        bullets: [
          'ในอนาคตหุ่น Sentinel ไล่ล่าล้างบาง Mutant เกือบหมดโลก ทีม X-Men จึงส่งจิต Wolverine ย้อนอดีตไปเปลี่ยนประวัติศาสตร์',
          'Mystique ตัดสินใจไม่สังหารผู้สร้าง Sentinel ทำให้เส้นเวลา Earth-10005 ถูกรีเซ็ตใหม่ให้ทีม X-Men รอดชีวิต',
          'เหตุการณ์นี้พิสูจน์ว่า Earth-10005 มีประวัติศาสตร์อันยาวนานและเปราะบางต่อการแทรกแซงเวลา'
        ],
        takeaway: 'ทีม X-Men รุ่นคลาสสิก (Patrick Stewart, Ian McKellen, James Marsden, Kelsey Grammer) คือหน้าตาของ Earth-10005 ที่แฟนๆ คุ้นเคย',
        relatedStoryIds: ['the-marvels', 'deadpool-and-wolverine'],
        characterIds: ['professor-x', 'magneto', 'mystique', 'deadpool-wolverine']
      },
      {
        type: 'characters',
        badge: 'ขุมกำลัง X-Men',
        title: '6 ตำนานกลายพันธุ์ที่ยืนยันสู่ Doomsday',
        subtitle: 'กดเพื่อดูพลังของแต่ละคนก่อนพวกเขาปะทะกับ Avengers',
        spotlightCharacters: [
          { id: 'professor-x', roleInFilm: 'ผู้นำพลังจิตผู้ก่อตั้ง X-Men' },
          { id: 'magneto', roleInFilm: 'เจ้าแห่งสนามแม่เหล็ก คู่ปรับและสหายของ Charles' },
          { id: 'cyclops', roleInFilm: 'หัวหน้าทีมภาคสนามผู้ปล่อยลำแสงจากดวงตา' },
          { id: 'beast', roleInFilm: 'นักวิทยาศาสตร์ขนสีฟ้า ผู้อยู่ประจำศูนย์บัญชาการ' },
          { id: 'nightcrawler', roleInFilm: 'จอมวาร์ปเทเลพอร์ตที่เข้าถึงทุกจุดได้ในพริบตา' },
          { id: 'mystique', roleInFilm: 'นักแปลงโฉมผู้พลิกชะตาประวัติศาสตร์ Mutant' }
        ]
      },
      {
        type: 'doomsday-bridge',
        badge: 'เชื่อมสู่ Doomsday',
        title: 'โลกใบนี้กำลังจะปะทะกับ Earth-616!',
        imageKind: 'scene',
        imageIndex: 1,
        bullets: [
          'ในอนาคต Monica Rambeau จาก Earth-616 จะทะลุมิติมาตื่นในฐาน X-Men และพบกับ Beast',
          'Deadpool & Wolverine ยังช่วยรักษาโลกใบนี้ให้รอดพ้นการลบของ TVA เอาไว้ได้',
          'เมื่อพหุจักรวาลเริ่มชนกัน ทีม X-Men จึงต้องลุกขึ้นสู้เพื่อปกป้อง Earth-10005!'
        ],
        postCreditsNote: 'ต่อไปเรากลับสู่ Earth-616 ปี 2008 ยุคที่ Tony Stark พูดว่า "I am Iron Man" และก่อตั้งทีม Avengers',
        nextStoryId: 'iron-man-to-avengers',
        relatedStoryIds: ['the-marvels', 'deadpool-and-wolverine', 'avengers-doomsday-briefing'],
        characterIds: ['beast', 'monica-rambeau', 'deadpool-wolverine']
      }
    ]
  },
  {
    id: 'iron-man-to-avengers',
    index: 4,
    titleTh: 'Iron Man สู่ Avengers: รวมพลปกป้องนิวยอร์ก',
    titleEn: 'Iron Man to The Avengers',
    eraLabel: '2008–2012 • Earth-616',
    releaseYear: '2008 / 2012',
    universe: 'Earth-616',
    universeBadge: 'Earth-616',
    accent: '#ef4444',
    accentGlow: 'rgba(239,68,68,0.35)',
    importance: 5,
    readTime: '2 นาที',
    oneLineHook: 'จุดเริ่มต้นของทีม Avengers รุ่นแรกใน Earth-616 เมื่อ Iron Man, Cap และ Thor ต้องรวมตัวหยุด Loki ที่บุกยึดโลก',
    characterIds: ['tony-stark', 'steve-rogers', 'thor', 'loki'],
    nextLinks: [
      { targetId: 'captain-america-civil-war', label: 'ไปดูจุดที่ทีมแตกหักในปี 2016' },
      { targetId: 'loki-series', label: 'ตามรอย Loki ที่หนีจากปี 2012' }
    ],
    slides: [
      {
        type: 'cover',
        badge: 'CHAPTER 04 • 2008–2012',
        subBadge: 'Earth-616 (ฉายปี 2008 / 2012)',
        title: 'Iron Man สู่ The Avengers: กำเนิดทีมผู้พิทักษ์',
        subtitle: 'จากมหาเศรษฐีสร้างเกราะเหล็ก สู่วันที่โลกต้องพึ่งพากลุ่มฮีโร่ 6 คนเพื่อรับมือการรุกรานจากต่างดาวครั้งแรก',
        imageKind: 'poster',
        imageIndex: 0,
        highlights: [
          'Tony Stark เปิดตัวเป็น Iron Man และจุดประกายยุคซูเปอร์ฮีโร่บน Earth-616',
          'Loki น้องชายบุญธรรมของ Thor นำกองทัพเอเลี่ยนบุกนิวยอร์กด้วย Tesseract',
          '6 ฮีโร่รวมตัวเป็น Avengers รุ่นแรก และชนะศึกนิวยอร์กได้สำเร็จ'
        ],
        characterIds: ['tony-stark', 'steve-rogers', 'thor', 'loki']
      },
      {
        type: 'event',
        badge: 'เหตุการณ์สำคัญ',
        title: 'Loki เปิดประตูมิติกลางมหานครนิวยอร์ก',
        imageKind: 'scene',
        imageIndex: 0,
        imageCaption: '6 ฮีโร่ Avengers ยืนเคียงบ่าเคียงไหล่ครั้งแรกกลางสมรภูมินิวยอร์ก',
        bullets: [
          'Tony Stark สร้างชุดเกราะ Iron Man เพื่อหนีผู้ก่อการร้าย ก่อนประกาศตัวปกป้องโลก',
          'Loki แอบตกลงกับ Thanos ขโมยลูกบาศก์ Tesseract และเปิดประตูมิติพากองทัพ Chitauri บุกนิวยอร์ก',
          'หน่วย S.H.I.E.L.D. รวบรวม Iron Man, Captain America (ที่เพิ่งฟื้นจากน้ำแข็ง), Thor, Hulk, Black Widow และ Hawkeye'
        ],
        characterIds: ['tony-stark', 'steve-rogers', 'thor', 'loki']
      },
      {
        type: 'turning-point',
        badge: 'จุดเปลี่ยนสำคัญ',
        title: 'ชัยชนะที่แลกด้วยฝันร้ายในใจ Tony Stark',
        imageKind: 'scene',
        imageIndex: 1,
        imageCaption: 'Tony แบกขีปนาวุธนิวเคลียร์บินทะลุประตูมิติไปทำลายยานแม่เอเลี่ยน',
        bullets: [
          'Tony ยอมเสี่ยงตายบินแบกนิวเคลียร์เข้าประตูมิติจนปิดประตูได้ทัน แต่เห็นกองทัพมหึมาในอวกาศเป็นครั้งแรก',
          'Thor จับตัว Loki และนำ Tesseract กลับไปเก็บที่ Asgard ทว่านี่เป็นเพียงจุดเริ่มต้นของ Thanos',
          'เหตุการณ์ปี 2012 นี้ถูกย้อนกลับมาใช้อีกครั้งใน Endgame จนทำให้เกิด Loki อีกร่างที่หนีไปสร้างพหุจักรวาล!'
        ],
        takeaway: 'ศึกนิวยอร์กคือจุดกำเนิดทีม Avengers และเป็นจุดที่ Loki แยกตัวออกไปเกิดเรื่องราวในซีรีส์ Loki ภายหลัง',
        relatedStoryIds: ['avengers-endgame', 'loki-series'],
        characterIds: ['tony-stark', 'loki', 'thor']
      },
      {
        type: 'characters',
        badge: 'ตัวละครหลัก',
        title: '4 แกนนำที่เปิดม่านศึก Avengers ครั้งแรก',
        subtitle: 'สังเกตความสัมพันธ์ของ Tony, Steve, Thor และ Loki ให้ดี',
        spotlightCharacters: [
          { id: 'tony-stark', roleInFilm: 'Iron Man มหาเศรษฐีอัจฉริยะผู้ยอมสละชีพบินเข้าประตูมิติ' },
          { id: 'steve-rogers', roleInFilm: 'ผู้บัญชาการภาคสนามของทีม Avengers' },
          { id: 'thor', roleInFilm: 'เทพเจ้าสายฟ้าที่ลงมาตามจับน้องชาย Loki' },
          { id: 'loki', roleInFilm: 'วายร้ายผู้บุกนิวยอร์ก ก่อนจะเปลี่ยนเส้นทางชีวิตไปตลอดกาลในอนาคต' }
        ]
      },
      {
        type: 'doomsday-bridge',
        badge: 'เชื่อมสู่ Doomsday',
        title: 'ใบหน้าของ Tony กับบทบาทใหม่ของ Thor & Loki',
        imageKind: 'scene',
        imageIndex: 1,
        bullets: [
          'จำภาพใบหน้าของ Tony Stark (Robert Downey Jr.) ไว้ให้แม่น เพราะ Doctor Doom จะมาด้วยใบหน้านี้!',
          'ตึก Avengers Tower ในนิวยอร์กจากการต่อสู้ครั้งนี้ ต่อมากลายเป็น Watchtower ฐานทัพของทีม New Avengers',
          'ส่วน Thor และ Loki ต่างก็เติบโตจนเป็นกำลังหลักและผู้พิทักษ์พหุจักรวาลในศึก Doomsday'
        ],
        postCreditsNote: 'Post-Credits ปี 2012 เผยให้เห็นผู้บงการตัวจริงเบื้องหลัง Loki ซึ่งก็คือ Thanos!',
        nextStoryId: 'captain-america-civil-war',
        relatedStoryIds: ['thunderbolts-new-avengers', 'loki-series', 'avengers-doomsday-briefing'],
        characterIds: ['tony-stark', 'loki', 'thor']
      }
    ]
  },
  {
    id: 'captain-america-civil-war',
    index: 5,
    titleTh: 'Civil War: เมื่อทีม Avengers แตกออกเป็นสองฝั่ง',
    titleEn: 'Captain America: Civil War',
    eraLabel: '2016 • Earth-616',
    releaseYear: '2016',
    universe: 'Earth-616',
    universeBadge: 'Earth-616',
    accent: '#f59e0b',
    accentGlow: 'rgba(245,158,11,0.35)',
    importance: 4,
    readTime: '2 นาที',
    oneLineHook: 'ทีม Avengers แตกคอกันเองระหว่างฝั่ง Tony และฝั่ง Steve ปูทางสู่ความพ่ายแพ้ใน Infinity War และการเปิดตัวฮีโร่ยุคใหม่',
    characterIds: ['steve-rogers', 'tony-stark', 'bucky-barnes', 'sam-wilson', 'scott-lang'],
    nextLinks: [
      { targetId: 'black-widow', label: 'ตามดูภารกิจลับของ Natasha หลัง Civil War' },
      { targetId: 'avengers-infinity-war', label: 'ผลลัพธ์ตอนทีมแตกเมื่อ Thanos บุก' }
    ],
    slides: [
      {
        type: 'cover',
        badge: 'CHAPTER 05 • 2016',
        subBadge: 'Earth-616 (ฉายปี 2016)',
        title: 'Civil War: ศึกภายในที่ฉีก Avengers เป็นเสี่ยงๆ',
        subtitle: 'เมื่อรัฐบาลโลกขอคุมทีมฮีโร่ บวกกับความลับเรื่องพ่อแม่ของ Tony Stark ทำให้เพื่อนรักต้องหันอาวุธใส่กัน',
        imageKind: 'poster',
        imageIndex: 0,
        highlights: [
          'ทีม Avengers แตกเป็น 2 ฝ่าย: ทีม Iron Man (ยอมให้ UN คุม) vs ทีม Captain America (ขออิสระ)',
          'เปิดตัว Ant-Man (Scott Lang) และ Black Panther เข้าร่วมสมรภูมิฮีโร่เต็มตัว',
          'ความแตกแยกครั้งนี้ทำให้โลกอ่อนแอที่สุดในวันที่ Thanos มาเยือน'
        ],
        characterIds: ['steve-rogers', 'tony-stark', 'bucky-barnes']
      },
      {
        type: 'event',
        badge: 'เหตุการณ์สำคัญ',
        title: 'สนธิสัญญาโซโคเวียและสมรภูมิสนามบิน',
        imageKind: 'scene',
        imageIndex: 0,
        imageCaption: 'ฮีโร่สองฝั่งปะทะกันกลางสนามบินเยอรมนีเพราะความเชื่อที่ต่างกัน',
        bullets: [
          'สหประชาชาติออกกฎหมายให้ Avengers ต้องอยู่ภายใต้คำสั่งรัฐ Tony เห็นด้วยเพื่อรับผิดชอบความเสียหาย',
          'Steve ไม่เห็นด้วยและต้องการช่วยเพื่อนรัก Bucky Barnes ที่ถูกใส่ร้ายว่าเป็นผู้ก่อการร้าย',
          'Sam Wilson ชวน Scott Lang (Ant-Man) มาช่วยฝั่ง Steve จนเกิดศึกใหญ่ที่สนามบิน'
        ],
        characterIds: ['steve-rogers', 'tony-stark', 'sam-wilson', 'scott-lang']
      },
      {
        type: 'turning-point',
        badge: 'จุดแตกหัก',
        title: 'ความจริงที่ไซบีเรีย: Bucky เคยสังหารพ่อแม่ Tony',
        imageKind: 'scene',
        imageIndex: 1,
        imageCaption: 'ศึกตัวต่อตัวระหว่าง Iron Man กับ Captain America และ Bucky',
        bullets: [
          'วายร้าย Zemo เปิดคลิปแฉว่า Bucky ตอนถูกล้างสมองเป็นคนฆ่าพ่อแม่ของ Tony Stark',
          'Tony โกรธแค้นจนสู้แตกหักกับ Steve และ Bucky สุดท้าย Steve ทิ้งโล่ไว้และพาเพื่อนๆ หนีไปซ่อนตัว',
          'Sam Wilson, Natasha และฝั่ง Steve กลายเป็นผู้หลบหนี ส่วน Tony ต้องคุมทีมที่เหลือเพียงไม่กี่คน'
        ],
        takeaway: 'Civil War ทำให้ Avengers แยกทางกันยาว 2 ปีเต็มๆ ซึ่งเป็นเหตุผลว่าทำไมใน Infinity War ทุกคนถึงไม่ได้สู้ด้วยกันตั้งแต่แรก',
        relatedStoryIds: ['black-widow', 'avengers-infinity-war'],
        characterIds: ['tony-stark', 'steve-rogers', 'bucky-barnes']
      },
      {
        type: 'characters',
        badge: 'ตัวละครหลัก',
        title: 'ผู้มีบทบาทในวันทีมแตก (ที่ยังอยู่ถึงยุคใหม่)',
        subtitle: 'กดเพื่อดูเส้นทางหลัง Civil War ของแต่ละคน',
        spotlightCharacters: [
          { id: 'steve-rogers', roleInFilm: 'เลือกปกป้อง Bucky และยอมทิ้งโล่กลายเป็นผู้หลบหนี' },
          { id: 'tony-stark', roleInFilm: 'แบกรับความรู้สึกผิดและช็อกกับความจริงเรื่องพ่อแม่' },
          { id: 'bucky-barnes', roleInFilm: 'หนีไปรักษาอาการล้างสมองที่อาณาจักร Wakanda' },
          { id: 'sam-wilson', roleInFilm: 'ยืนหยัดเคียงข้าง Steve และถูกจับขังก่อนแหกคุกออกมา' },
          { id: 'scott-lang', roleInFilm: 'ขยายร่างยักษ์ช่วยทีม Steve ก่อนถูกกักบริเวณในบ้าน' }
        ]
      },
      {
        type: 'doomsday-bridge',
        badge: 'เชื่อมสู่ Doomsday',
        title: 'รอยร้าวระหว่าง "ทีมรัฐ" vs "ทีมอิสระ" ยังไม่หายไป!',
        imageKind: 'scene',
        imageIndex: 1,
        bullets: [
          'ความขัดแย้งในอดีตสะท้อนกลับมาอีกครั้งในยุคใหม่ ระหว่างทีม Avengers ของ Sam Wilson กับทีม New Avengers ที่รัฐหนุนหลัง',
          'Bucky ได้รับความช่วยเหลือจาก Shuri แห่ง Wakanda จนหายขาดจากการล้างสมอง',
          'ระหว่างที่ Natasha (Black Widow) กำลังหลบหนีหลังเหตุการณ์นี้ เธอต้องไปสะสางอดีตกับน้องสาว Yelena!'
        ],
        postCreditsNote: 'ต่อไปคือเรื่องราวของ Black Widow ที่เกิดแทรกขึ้นทันทีหลังศึกสนามบินใน Civil War',
        nextStoryId: 'black-widow',
        relatedStoryIds: ['black-widow', 'thunderbolts-new-avengers', 'wakanda-forever'],
        characterIds: ['bucky-barnes', 'sam-wilson', 'yelena-belova']
      }
    ]
  },
  {
    id: 'black-widow',
    index: 6,
    titleTh: 'Black Widow: เปิดตัว Yelena และครอบครัวสายลับ',
    titleEn: 'Black Widow',
    eraLabel: '2016 (หลัง Civil War) • Earth-616',
    releaseYear: '2021',
    universe: 'Earth-616',
    universeBadge: 'Earth-616',
    accent: '#dc2626',
    accentGlow: 'rgba(220,38,38,0.35)',
    importance: 3,
    readTime: '2 นาที',
    oneLineHook: 'ช่วงที่ Natasha กำลังหนีคดีจาก Civil War เธอกลับไปช่วยน้องสาว Yelena และพ่อบุญธรรม Red Guardian ก่อนส่งไม้ต่อสู่ New Avengers',
    characterIds: ['yelena-belova', 'red-guardian'],
    nextLinks: [
      { targetId: 'thunderbolts-new-avengers', label: 'ดู Yelena และพ่อใน New Avengers' },
      { targetId: 'avengers-infinity-war', label: 'กลับสู่ไทม์ไลน์หลักปี 2018' }
    ],
    slides: [
      {
        type: 'cover',
        badge: 'CHAPTER 06 • 2016',
        subBadge: 'Earth-616 (ฉายปี 2021)',
        title: 'Black Widow: อดีตที่ส่งไม้ต่อสู่ Yelena Belova',
        subtitle: 'เรื่องราวที่เกิดระหว่าง Civil War และ Infinity War เพื่อแนะนำ "ครอบครัวสายลับ" ที่จะมีบทบาทใหญ่มากในยุคใหม่',
        imageKind: 'poster',
        imageIndex: 0,
        highlights: [
          'เปิดตัว Yelena Belova น้องสาวต่างสายเลือดของ Natasha ที่เก่งกาจและกวนโอ๊ยไม่แพ้กัน',
          'เปิดตัว Red Guardian (Alexei) พ่อบุญธรรมซูเปอร์โซลเยอร์ของรัสเซีย',
          'ปูพื้นฐานสายสัมพันธ์ที่ทำให้ Yelena กลายเป็นหัวหน้าทีม The New Avengers ในอนาคต'
        ],
        characterIds: ['yelena-belova', 'red-guardian']
      },
      {
        type: 'event',
        badge: 'เหตุการณ์สำคัญ',
        title: 'ทำลายองค์กร Red Room และปลดปล่อยแม่ม่ายดำ',
        imageKind: 'scene',
        imageIndex: 0,
        imageCaption: 'Yelena Belova และ Natasha Romanoff ร่วมมือกันปิดบัญชีองค์กรฝึกสายลับ',
        bullets: [
          'ระหว่างหนีการตามล่าหลัง Civil War Natasha ได้รับสารแก้พิษล้างสมองจากน้องสาว Yelena Belova',
          'สองพี่น้องไปช่วย Alexei (Red Guardian) แหกคุก เพื่อตามหาฐานทัพลอยฟ้าขององค์กร Red Room',
          'ทั้งครอบครัวร่วมมือกันถล่ม Red Room และแจกจ่ายสารแก้พิษปลดปล่อยสายลับหญิงทั่วโลก'
        ],
        characterIds: ['yelena-belova', 'red-guardian']
      },
      {
        type: 'turning-point',
        badge: 'จุดเปลี่ยนสำคัญ',
        title: 'การจากลาและคำแนะนำให้สร้างชีวิตใหม่',
        imageKind: 'scene',
        imageIndex: 1,
        imageCaption: 'สองพี่น้องอำลากัน Natasha มุ่งหน้าไปรวมทีมกับ Steve Rogers',
        bullets: [
          'Natasha มอบเสื้อกั๊กตัวโปรดให้ Yelena และบอกให้น้องสาวไปใช้ชีวิตของตัวเอง',
          'Natasha กลับไปรวมกลุ่มหลบหนีของ Steve Rogers เพื่อเตรียมรับมือภัยคุกคามครั้งใหญ่ในปี 2018',
          'ส่วน Yelena และ Alexei แยกย้ายไปทำงานรับจ้างอิสระ ก่อนพบโศกนาฏกรรมหลัง Endgame'
        ],
        takeaway: 'ใครที่เพิ่งเริ่มดูต้องจำ Yelena และ Red Guardian จากเรื่องนี้ให้ดี เพราะทั้งคู่คือตัวเอกหลักใน Thunderbolts* (The New Avengers)!',
        relatedStoryIds: ['avengers-endgame', 'thunderbolts-new-avengers'],
        characterIds: ['yelena-belova', 'red-guardian']
      },
      {
        type: 'characters',
        badge: 'ตัวละครหลัก',
        title: 'คู่พ่อลูกสายลับแห่ง Earth-616',
        subtitle: 'ทั้งคู่ยืนยันเข้าร่วมศึก Avengers: Doomsday อย่างเป็นทางการ',
        spotlightCharacters: [
          { id: 'yelena-belova', roleInFilm: 'น้องสาวของ Natasha ผู้หลุดพ้นจากการล้างสมองของ Red Room' },
          { id: 'red-guardian', roleInFilm: 'ซูเปอร์โซลเยอร์ยุคโซเวียต พ่อบุญธรรมสุดฮาของ Yelena' }
        ]
      },
      {
        type: 'doomsday-bridge',
        badge: 'เชื่อมสู่ Doomsday',
        title: 'จากสายลับไร้บ้าน สู่หัวหน้าทีม The New Avengers',
        imageKind: 'scene',
        imageIndex: 1,
        bullets: [
          'Post-Credits: หลัง Natasha สละชีวิตใน Endgame Yelena ถูกหลอกว่าฮีโร่ที่ชื่อ Hawkeye เป็นคนฆ่าพี่สาว เธอจึงเดินเข้าสู่วงการงานลับ',
          'เส้นทางสายมืดนั้นพาเธอไปเจอกับ Bucky, John Walker, Ghost และ Bob ใน Thunderbolts*',
          'และในที่สุด Yelena ก็ขึ้นแท่นเป็นแกนนำทีม The New Avengers รับศึก Doomsday!'
        ],
        postCreditsNote: 'ต่อไปคือมหาสงครามที่ทำให้คนทั้งจักรวาลหายไปครึ่งหนึ่ง: Avengers: Infinity War!',
        nextStoryId: 'avengers-infinity-war',
        relatedStoryIds: ['thunderbolts-new-avengers', 'avengers-doomsday-briefing'],
        characterIds: ['yelena-belova', 'red-guardian', 'bucky-barnes']
      }
    ]
  },
  {
    id: 'avengers-infinity-war',
    index: 7,
    titleTh: 'Infinity War: วันที่ Thanos ดีดนิ้วล้างครึ่งจักรวาล',
    titleEn: 'Avengers: Infinity War',
    eraLabel: '2018 • Earth-616',
    releaseYear: '2018',
    universe: 'Earth-616',
    universeBadge: 'Earth-616',
    accent: '#a855f7',
    accentGlow: 'rgba(168,85,247,0.35)',
    importance: 5,
    readTime: '2 นาที',
    oneLineHook: 'Thanos รวบรวมอัญมณี Infinity Stones ครบ 6 เม็ด และดีดนิ้วลบสิ่งมีชีวิตครึ่งจักรวาลเป็นครั้งแรกที่ Avengers พ่ายแพ้อย่างราบคาบ',
    characterIds: ['thanos', 'tony-stark', 'steve-rogers', 'thor', 'doctor-strange', 'loki', 'shuri', 'mbaku', 'sam-wilson', 'bucky-barnes'],
    nextLinks: [
      { targetId: 'avengers-endgame', label: 'ไปดูปฏิบัติการทวงคืนใน Endgame' },
      { targetId: 'wakanda-forever', label: 'ดูผลกระทบต่อ Wakanda' }
    ],
    slides: [
      {
        type: 'cover',
        badge: 'CHAPTER 07 • 2018',
        subBadge: 'Earth-616 (ฉายปี 2018)',
        title: 'Infinity War: สงครามอัญมณีที่ฮีโร่พ่ายแพ้',
        subtitle: 'เพราะทีมแตกตั้งแต่ Civil War ฮีโร่จึงต้องแยกกันสู้เป็น 2 สมรภูมิ และต้านทาน Thanos ที่มี Infinity Stones ไม่ไหว',
        imageKind: 'poster',
        imageIndex: 0,
        highlights: [
          'Thanos สังหาร Loki (เวอร์ชันหลัก) ต่อหน้า Thor และออกล่า Infinity Stones ทั้ง 6 เม็ด',
          'Doctor Strange มองเห็นอนาคต 14 ล้านแบบ และยอมมอบ Time Stone ให้ Thanos เพื่อแผนระยะยาว',
          'Thanos ดีดนิ้วสำเร็จ! Sam, Bucky, Shuri, Yelena และคนครึ่งจักรวาลสลายเป็นเถ้าถ่าน'
        ],
        characterIds: ['thanos', 'tony-stark', 'thor', 'doctor-strange']
      },
      {
        type: 'event',
        badge: 'เหตุการณ์สำคัญ',
        title: 'ศึกสองสมรภูมิ: ดาวไททัน vs อาณาจักร Wakanda',
        imageKind: 'scene',
        imageIndex: 0,
        imageCaption: 'กองทัพ Wakanda และทีมของ Steve Rogers ยืนหยัดต้านกองทัพเอเลี่ยนของ Thanos',
        bullets: [
          'บนอวกาศ: Tony Stark และ Doctor Strange จับมือกับ Guardians of the Galaxy สู้กับ Thanos บนดาวไททันแต่พ่ายแพ้',
          'บนโลก: Steve Rogers, Sam, Bucky, Natasha และ M\'Baku นำทัพสู้ใน Wakanda เพื่อถ่วงเวลาให้ Shuri ถอดอัญมณีจากหัว Vision',
          'Thor ตีขวาน Stormbreaker สำเร็จและพุ่งลงมาช่วยสมรภูมิ Wakanda แต่ฟันไม่เข้าจุดตายของ Thanos'
        ],
        characterIds: ['tony-stark', 'doctor-strange', 'steve-rogers', 'thor', 'shuri', 'mbaku']
      },
      {
        type: 'turning-point',
        badge: 'โศกนาฏกรรมประวัติศาสตร์',
        title: 'ดีดนิ้วครั้งเดียว... ครึ่งจักรวาลสลายหายไป',
        imageKind: 'scene',
        imageIndex: 1,
        imageCaption: 'ช่วงเวลาที่ Thanos ใส่อัญมณีครบถุงมือและดีดนิ้วเปลี่ยนชะตาจักรวาล',
        bullets: [
          'Thanos ได้ครบทั้ง 6 เม็ดและดีดนิ้ว! Doctor Strange, Sam Wilson, Bucky, Shuri และอีกครึ่งจักรวาลสลายไปในทันที',
          'ก่อนสลาย Doctor Strange บอก Tony ว่า "ไม่มีทางอื่นแล้ว" เพราะนี่คือ 1 ใน 14,000,605 ทางที่จะชนะได้ในภายหลัง',
          'Loki ตัวจริงตายในต้นเรื่องนี้ ส่วน Scott Lang ดันติดอยู่ในมิติควอนตัมพอดีโดยไม่มีใครรู้'
        ],
        takeaway: 'การดีดนิ้ว (The Blip) ทำให้ Earth-616 สูญเสียความสงบไป 5 ปีเต็ม และเป็นแรงผลักดันให้ Avengers ต้องเสี่ยงย้อนเวลาในภาคถัดไป',
        relatedStoryIds: ['avengers-endgame', 'loki-series'],
        characterIds: ['thanos', 'doctor-strange', 'tony-stark']
      },
      {
        type: 'characters',
        badge: 'ตัวละครหลัก',
        title: 'ผู้สูญเสียและผู้รอดชีวิตในวันสิ้นหวัง',
        subtitle: 'กดเพื่อดูประวัติตัวละครที่สลายไปและกลับมาในภาคถัดไป',
        spotlightCharacters: [
          { id: 'thanos', roleInFilm: 'ผู้ชนะสงครามอัญมณี ดีดนิ้วล้างบางครึ่งจักรวาล' },
          { id: 'doctor-strange', roleInFilm: 'ผู้แอบมองเห็นหนทางชนะเดียวจาก 14 ล้านความเป็นไปได้' },
          { id: 'thor', roleInFilm: 'สูญเสีย Loki และเกือบสังหาร Thanos ได้ด้วย Stormbreaker' },
          { id: 'shuri', roleInFilm: 'อัจฉริยะสาวผู้พยายามช่วย Vision ก่อนสลายไปพร้อม Bucky และ Sam' },
          { id: 'loki', roleInFilm: 'ยอมสละชีวิตตอนต้นเรื่อง สร้างปมให้พี่ชาย Thor ไปอีกนาน' }
        ]
      },
      {
        type: 'doomsday-bridge',
        badge: 'เชื่อมสู่ Doomsday',
        title: 'ปมที่ยังส่งเสียงสะท้อนมาถึงศึก Doomsday',
        imageKind: 'scene',
        imageIndex: 1,
        bullets: [
          'ความพ่ายแพ้ของ Avengers ทำให้ Scott Lang ที่ติดในมิติควอนตัมกลายเป็นความหวังเดียวของการย้อนเวลา',
          'Post-Credits: Nick Fury ส่งสัญญาณเรียก Captain Marvel ก่อนสลายไป ซึ่งเชื่อมสู่สายงานอวกาศและ Monica Rambeau',
          'อีก 1 ปี (แต่ในเรื่องผ่านไป 5 ปี!) เหล่าผู้รอดชีวิตจะเริ่มปฏิบัติการ Time Heist ที่พลิกชะตาพหุจักรวาล!'
        ],
        postCreditsNote: 'ต่อไปคือ Avengers: Endgame จุดเปลี่ยนที่เปิดประตูสู่พหุจักรวาลอย่างไม่ตั้งใจ!',
        nextStoryId: 'avengers-endgame',
        relatedStoryIds: ['avengers-endgame', 'the-marvels'],
        characterIds: ['scott-lang', 'thanos', 'tony-stark']
      }
    ]
  },
  {
    id: 'avengers-endgame',
    index: 8,
    titleTh: 'Endgame: ย้อนเวลาช่วยจักรวาล & จุดกำเนิด Multiverse',
    titleEn: 'Avengers: Endgame',
    eraLabel: '2018–2023 • Earth-616',
    releaseYear: '2019',
    universe: 'Earth-616',
    universeBadge: 'Earth-616',
    accent: '#eab308',
    accentGlow: 'rgba(234,179,8,0.35)',
    importance: 5,
    readTime: '2 นาที',
    oneLineHook: '5 ปีต่อมา ทีม Avengers ย้อนเวลากู้ชีวิตครึ่งจักรวาลได้สำเร็จ แต่ Tony Stark ต้องสละชีวิต และ Loki ปี 2012 หนีหายไปปลดล็อกพหุจักรวาล!',
    characterIds: ['tony-stark', 'steve-rogers', 'scott-lang', 'thor', 'sam-wilson', 'loki', 'thanos', 'peggy-carter'],
    nextLinks: [
      { targetId: 'loki-series', label: 'ตามดูชะตา Loki หลังคว้า Tesseract หนี' },
      { targetId: 'captain-america-brave-new-world', label: 'ดู Sam Wilson กับตำแหน่งกัปตันคนใหม่' }
    ],
    slides: [
      {
        type: 'cover',
        badge: 'CHAPTER 08 • 2018–2023',
        subBadge: 'Earth-616 (ฉายปี 2019)',
        title: 'Avengers: Endgame ปิดมหากาพย์ Infinity Saga',
        subtitle: 'หนูตัวเดียวช่วยชีวิต Scott Lang ออกจากมิติควอนตัม จุดประกายภารกิจย้อนเวลา "Time Heist" เพื่อชุบชีวิตคนทั้งจักรวาล',
        imageKind: 'poster',
        imageIndex: 0,
        highlights: [
          'ฮีโร่ที่รอดชีวิตย้อนเวลาไปยืม Infinity Stones ในอดีตมาดีดนิ้วชุบชีวิตทุกคน (ในปี 2023)',
          'Tony Stark สละชีวิตดีดนิ้วกำจัด Thanos ส่วน Steve Rogers ส่งต่อโล่ให้ Sam Wilson',
          'ความผิดพลาดตอนย้อนเวลาไปปี 2012 ทำให้ Loki ฉวยโอกาสวาร์ปหนีไปเปิดยุค Multiverse!'
        ],
        characterIds: ['tony-stark', 'steve-rogers', 'scott-lang', 'loki']
      },
      {
        type: 'event',
        badge: 'เหตุการณ์สำคัญ',
        title: 'ปฏิบัติการ Time Heist และศึก Portals รวมพลครั้งใหญ่',
        imageKind: 'scene',
        imageIndex: 0,
        imageCaption: 'Doctor Strange เปิดประตูมิติพากองทัพฮีโร่ที่คืนชีพมาสู้เคียงบ่าเคียงไหล่',
        bullets: [
          'Scott Lang รอดจากมิติควอนตัมในปี 2023 และเสนอไอเดียใช้มิติควอนตัมย้อนเวลาให้ Tony Stark สร้างเครื่องสำเร็จ',
          'ทีมแยกย้ายไปเอาอัญมณีในอดีต (แต่ Natasha สละชีวิตเอา Soul Stone ส่วนการย้อนไปปี 2012 พลาดจน Loki หนีไปได้)',
          'Hulk ดีดนิ้วชุบชีวิตคนครึ่งจักรวาลกลับมาได้ ทว่า Thanos จากปี 2014 บุกข้ามเวลามาถล่มฐาน Avengers จนฮีโร่ทุกค่ายต้องรวมพล'
        ],
        characterIds: ['scott-lang', 'tony-stark', 'loki', 'thanos']
      },
      {
        type: 'turning-point',
        badge: 'การเสียสละและการส่งต่อ',
        title: '"I am Iron Man" และโล่ใบใหม่ของ Sam Wilson',
        imageKind: 'scene',
        imageIndex: 1,
        imageCaption: 'Tony Stark ตัดสินใจดีดนิ้วครั้งสุดท้ายเพื่อปิดฉาก Thanos ตลอดกาล',
        bullets: [
          'Tony Stark ชิงอัญมณีมาดีดนิ้วสลายกองทัพ Thanos และยอมสละชีวิตตัวเองอย่างสมเกียรติ',
          'Steve Rogers ย้อนเวลานำอัญมณีไปคืน แต่เลือกอยู่ใช้ชีวิตคู่กับ Peggy Carter ในอดีต ก่อนกลับมาส่งมอบโล่ให้ Sam Wilson ในวัยชรา',
          'เมื่อไม่มี Iron Man และ Captain America รุ่นแรก โลกจึงขาดแกนนำทีม Avengers ไปหลายปี'
        ],
        takeaway: 'Endgame ปิดฉาก Infinity Saga อย่างสมบูรณ์ พร้อมทิ้ง 3 ปมใหญ่: ไม่มีทีม Avengers หลัก, Sam ถือโล่คนใหม่ และ Loki หลุดออกจากเส้นเวลา!',
        relatedStoryIds: ['loki-series', 'captain-america-brave-new-world', 'thunderbolts-new-avengers'],
        characterIds: ['tony-stark', 'steve-rogers', 'peggy-carter', 'sam-wilson']
      },
      {
        type: 'characters',
        badge: 'ตัวละครหลัก',
        title: 'ผู้ปิดตำนานและผู้สานต่อยุคใหม่',
        subtitle: 'เช็กสถานะของตัวละครสำคัญหลังจบ Endgame',
        spotlightCharacters: [
          { id: 'tony-stark', roleInFilm: 'เสียชีวิตอย่างวีรบุรุษ (แต่ใบหน้านี้จะกลับมาในร่าง Doctor Doom!)' },
          { id: 'steve-rogers', roleInFilm: 'เกษียณไปอยู่กับ Peggy และมอบโล่ให้ Sam Wilson' },
          { id: 'sam-wilson', roleInFilm: 'ผู้สืบทอดตำแหน่ง Captain America คนใหม่' },
          { id: 'scott-lang', roleInFilm: 'ผู้จุดประกายทฤษฎีย้อนเวลาและได้กลับมาพบลูกสาว Cassie' },
          { id: 'loki', roleInFilm: 'เวอร์ชันปี 2012 หยิบ Tesseract วาร์ปหนีไปเปิดบทใหม่ใน TVA' }
        ]
      },
      {
        type: 'doomsday-bridge',
        badge: 'เปิดฉาก Multiverse Saga',
        title: 'รอยร้าวที่ Loki ทิ้งไว้ พาเราเข้าสู่ครึ่งหลังของเส้นทาง!',
        imageKind: 'scene',
        imageIndex: 1,
        bullets: [
          'การที่ Loki หนีไปในฉากปี 2012 ดึงดูดองค์กร TVA เข้ามาจับกุม และนำไปสู่การปลดล็อกเส้นเวลาพหุจักรวาลในบทที่ 09!',
          'การสละชีวิตของ Tony Stark ทิ้งช่องว่างผู้นำจนเกิดความตึงเครียดระหว่าง Avengers ของ Sam กับ New Avengers',
          'และที่สำคัญที่สุด: คนที่รัก Tony Stark ทุกคนกำลังจะต้องเผชิญหน้ากับวายร้ายที่มีใบหน้าเหมือน Tony ที่สุด!'
        ],
        postCreditsNote: 'บทต่อไป (09): ตาม Loki ปี 2012 ที่เพิ่งวาร์ปหายไป เข้าสู่ซีรีส์ Loki เพื่อดูต้นกำเนิดพหุจักรวาลที่แท้จริง!',
        nextStoryId: 'loki-series',
        relatedStoryIds: ['loki-series', 'avengers-doomsday-briefing'],
        characterIds: ['loki', 'tony-stark', 'sam-wilson']
      }
    ]
  }
];
