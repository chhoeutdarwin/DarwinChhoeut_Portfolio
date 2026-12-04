(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k){ try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v){ try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- translations ---------- */
  const T = {
    en: {
      /* navigation */
      "a11y.skip":"Skip to content",
      "nav.home":"Home","nav.about":"About Me","nav.experience":"Experience","nav.projects":"My work","nav.contact":"Contact",

      /* hero */
      "hero.hello":"Hello, I'm",
      "hero.role":"Junior Web Designer","hero.role2":"Web Developer",
      "hero.lead":"I design and build conversion-focused interfaces that look polished, load fast, and feel effortless on every device.",
      "hero.projects":"View Projects","hero.downloadCv":"Download CV",
      "hero.freelance":"Available for freelance","hero.based":"Based in Siem Reap, Cambodia","hero.fast":"Open for internships",
      "portrait.name":"Chhoeut Darwin",

      /* about */
      "about.heading":"About Me","about.education":"Education","about.certifications":"Certifications & Courses",
      "about.traits.first":"Chhoeut Darwin","about.traits.second":"I Develop & Design",
      "about.bio":"I'm an Information Technology graduate who combines thoughtful design with well-built code. I enjoy creating clear, useful digital experiences that look polished, work smoothly, and make sense from the first interaction.",
      "about.projects":"Projects Completed","about.fields":"Design & Dev Fields","about.years":"Years of Study","about.downloadCv":"Download CV",
      "edu.degree":"Bachelor of Science in Information Technology","edu.location":"Siem Reap, Cambodia","edu.note":"Graduated with academic excellence",
      "edu.highSchoolDegree":"BacII · High School Diploma","edu.highSchoolNote":"Completed Grade 12",
      "about.status":"Open for internships & freelance","about.grad":"IT Graduate · 2026","about.talk":"Get in touch","about.badge":"Class of 2026","about.tools":"Tools I work with",
      /* experience */
      "exp.title":"Experience & Skills","exp.hint":"Where I have worked, studied, and what I can do.",
      "exp.work":"Work experience","exp.education":"Education","exp.certs":"Certifications",
      "exp.job1.period":"Jan 2023 – Dec 2025","exp.job1.role":"Ticket Seller / Customer Service","exp.job1.org":"Virak Buntham Express · Siem Reap, Cambodia",
      "exp.job1.i1":"Assisted customers with ticket purchases, schedules and travel inquiries.",
      "exp.job1.i2":"Handled daily cash transactions and maintained accurate payment records.",
      "exp.job1.i3":"Issued tickets and receipts accurately.",
      "exp.job1.i4":"Communicated professionally with customers and handled routine inquiries.",
      "exp.job1.t1":"Customer Service","exp.job1.t2":"Cash Handling","exp.job1.t3":"Travel Inquiries",
      "exp.job2.period":"Feb 2026 – Sep 2026","exp.job2.role":"Personal & Administrative Assistant (Freelance)","exp.job2.org":"Individual Support",
      "exp.job2.i1":"Prepared, formatted, and organized documents, letters, and reports using MS Word and Excel.",
      "exp.job2.i2":"Managed personal records and digital files accurately and confidentially.",
      "exp.job2.t1":"Document Formatting",
      "exp.edu1.role":"Bachelor of Science in Information Technology","exp.edu1.org":"Build Bright University · Siem Reap","exp.edu1.note":"GPA 3.32 / 4.00 · Graduated with academic excellence.",
      "exp.edu2.role":"High School Diploma","exp.edu2.org":"Angkor High School","exp.edu2.note":"Finished Grade 12.",
      "exp.cert1":"Bachelor of Science in Information Technology · Build Bright University",
      "exp.cert2":"Microsoft Office (Word, Excel, PowerPoint) · SITS School",

      /* skills */
      "skills.core":"Core skills","skills.c1":"Customer Service","skills.c2":"Problem Solving","skills.c3":"Microsoft Office","skills.c4":"Teamwork","skills.c5":"Fast Learning & Adaptability",
      "skills.title":"Technical skills & tools",
      "skills.frontend":"Frontend","skills.styling":"Styling","skills.interactive":"Interactive","skills.database":"Database","skills.versionControl":"Version Control",
      "skills.uiux":"UI/UX Design","skills.graphics":"Graphics","skills.quickAssets":"Quick Assets","skills.ide":"IDE Editor",
      "skills.m1":"Basic IT Support: printer installation & troubleshooting","skills.m2":"AI-Assisted Research","skills.m3":"Content Creation","skills.m4":"Coding","skills.m5":"Debugging",
      "skills.languages":"Languages","skills.l1":"Khmer","skills.l1v":"Native","skills.l2":"English","skills.l2v":"Upper-Intermediate",

      /* projects */
      "projects.title":"Recently Worked","projects.hint":"Click a poster to enlarge it.","projects.poster":"Poster Design","projects.uxui":"UI/UX Design","projects.website":"Web Development",
      "projects.football":"Football Player Poster","projects.iceLatte":"Ice Latte Campaign","projects.independence":"Cambodian Independence Day","projects.water":"Cambodia Water Festival",
      "projects.urban":"Urban Trails","projects.coachpro":"CoachPro Dashboard",
      "projects.websiteMeta":"UX/UI · Figma · Website design","projects.urbanSummary":"Travel website UI for discovering destinations and local experiences.",
      "projects.coachMeta":"UX/UI · Figma · Dashboard design","projects.coachSummary":"A football coach dashboard with fixtures, standings, and team stats in a clean teal layout.",
      "projects.viewPrototype":"View prototype","projects.liveDemo":"Live demo",

      /* contact */
      "contact.build":"Let's build something","contact.open":"Open to internships, web development roles, freelance projects, and collaborations.",
      "contact.emailLabel":"Email","contact.copyEmail":"Copy email","contact.phone":"Phone","contact.copyPhone":"Copy number",
      "contact.location":"Location","contact.locationValue":"Siem Reap, Cambodia","contact.copied":"Copied!",
      "contact.quick":"Quick message","contact.name":"Name","contact.email":"Email","contact.message":"Message","contact.namePlaceholder":"Your name","contact.emailPlaceholder":"email@example.com","contact.messagePlaceholder":"Hi! I saw your portfolio and…","contact.send":"Send","contact.inbox":"Messages are sent directly to my inbox",
      "toast.fill":"Please fill out all fields.","toast.ok":"Thanks! Your message has been sent.","toast.fail":"The message could not be sent. Please try again.",
      "footer.role":"Designed & built out of curiosity.","footer.backTop":"Back to top",
      "pet.cat":"meow ♥","pet.bird":"tweet!","pet.sleep":"shhh, sleeping","pet.label":"Pets"
    },
    km: {
      /* navigation */
      "a11y.skip":"រំលងទៅខ្លឹមសារ",
      "nav.home":"ទំព័រដើម","nav.about":"អំពីខ្ញុំ","nav.experience":"បទពិសោធន៍","nav.projects":"ការងារ","nav.contact":"ទំនាក់ទំនង",

      /* hero */
      "hero.hello":"សួស្តី, ខ្ញុំគឺ",
      "hero.role":"អ្នករចនាគេហទំព័រ","hero.role2":"អ្នកអភិវឌ្ឍន៍គេហទំព័រ",
      "hero.lead":"ខ្ញុំរចនា និងបង្កើតចំណុចប្រទាក់ដែលស្អាត ឆាប់រហ័ស និងងាយស្រួលប្រើនៅលើគ្រប់ឧបករណ៍។",
      "hero.projects":"មើលគម្រោង","hero.downloadCv":"ទាញយក CV",
      "hero.freelance":"ទទួលការងារឯករាជ្យ","hero.based":"នៅសៀមរាប កម្ពុជា","hero.fast":"ស្វែងរកឱកាសកម្មសិក្សា",
      "portrait.name":"ឈឿត ដាវីន",

      /* about */
      "about.heading":"អំពីខ្ញុំ","about.education":"ការសិក្សា","about.certifications":"វិញ្ញាបនបត្រ និងវគ្គសិក្សា",
      "about.traits.first":"ឈឿត ដាវីន","about.traits.second":"ចិត្តចង់ចេះដឹង",
      "about.bio":"ខ្ញុំជានិស្សិតបញ្ចប់ការសិក្សាផ្នែកព័ត៌មានវិទ្យា ដែលផ្សំរចនាជាមួយការសរសេរកូដដែលមានគុណភាព។ ខ្ញុំចូលចិត្តបង្កើតបទពិសោធន៍ឌីជីថលដែលស្អាត និងងាយស្រួលប្រើ។",
      "about.projects":"គម្រោងដែលបានធ្វើ","about.fields":"ផ្នែករចនា និងអភិវឌ្ឍន៍","about.years":"ឆ្នាំសិក្សា","about.downloadCv":"ទាញយក CV",
      "edu.degree":"បរិញ្ញាបត្រវិទ្យាសាស្ត្រផ្នែកព័ត៌មានវិទ្យា","edu.location":"សៀមរាប កម្ពុជា","edu.note":"បញ្ចប់ការសិក្សាដោយមានការទទួលស្គាល់ភាពឆ្នើម",
      "edu.highSchoolDegree":"បាក់ឌុប (BacII) · សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ","edu.highSchoolNote":"បញ្ចប់ថ្នាក់ទី 12",
      "about.status":"ទទួលកម្មសិក្សា និងការងារឯករាជ្យ","about.grad":"បញ្ចប់ផ្នែក IT · 2026","about.talk":"ទាក់ទងខ្ញុំ","about.badge":"ជំនាន់ឆ្នាំ 2026","about.tools":"ឧបករណ៍ដែលខ្ញុំប្រើ",
      /* experience */
      "exp.title":"បទពិសោធន៍ និងជំនាញ","exp.hint":"កន្លែងដែលខ្ញុំបានធ្វើការ សិក្សា និងអ្វីដែលខ្ញុំអាចធ្វើបាន។",
      "exp.work":"បទពិសោធន៍ការងារ","exp.education":"ការសិក្សា","exp.certs":"វិញ្ញាបនបត្រ",
      "exp.job1.period":"មករា 2023 – ធ្នូ 2025","exp.job1.role":"អ្នកលក់សំបុត្រ / សេវាអតិថិជន","exp.job1.org":"Virak Buntham Express · សៀមរាប កម្ពុជា",
      "exp.job1.i1":"ជួយអតិថិជនក្នុងការទិញសំបុត្រ ពិនិត្យពេលវេលា និងព័ត៌មានធ្វើដំណើរ។",
      "exp.job1.i2":"គ្រប់គ្រងប្រតិបត្តិការសាច់ប្រាក់ប្រចាំថ្ងៃ និងរក្សាកំណត់ត្រាទូទាត់ឱ្យបានត្រឹមត្រូវ។",
      "exp.job1.i3":"ចេញសំបុត្រ និងបង្កាន់ដៃបានត្រឹមត្រូវ។",
      "exp.job1.i4":"ទំនាក់ទំនងជាមួយអតិថិជនដោយវិជ្ជាជីវៈ និងឆ្លើយសំណួរប្រចាំថ្ងៃ។",
      "exp.job1.t1":"សេវាអតិថិជន","exp.job1.t2":"គ្រប់គ្រងសាច់ប្រាក់","exp.job1.t3":"ព័ត៌មានធ្វើដំណើរ",
      "exp.job2.period":"កុម្ភៈ 2026 – កញ្ញា 2026","exp.job2.role":"ជំនួយការផ្ទាល់ខ្លួន និងរដ្ឋបាល (ឯករាជ្យ)","exp.job2.org":"ជំនួយបុគ្គល",
      "exp.job2.i1":"រៀបចំ ធ្វើទ្រង់ទ្រាយ និងរៀបចំឯកសារ លិខិត និងរបាយការណ៍ ដោយប្រើ MS Word និង Excel។",
      "exp.job2.i2":"គ្រប់គ្រងកំណត់ត្រាផ្ទាល់ខ្លួន និងឯកសារឌីជីថលយ៉ាងត្រឹមត្រូវ និងរក្សាការសម្ងាត់។",
      "exp.job2.t1":"ការរៀបចំឯកសារ",
      "exp.edu1.role":"បរិញ្ញាបត្រវិទ្យាសាស្ត្រផ្នែកព័ត៌មានវិទ្យា","exp.edu1.org":"សាកលវិទ្យាល័យ Build Bright · សៀមរាប","exp.edu1.note":"GPA 3.32 / 4.00 · បញ្ចប់ការសិក្សាដោយមានការទទួលស្គាល់ភាពឆ្នើម។",
      "exp.edu2.role":"សញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ","exp.edu2.org":"វិទ្យាល័យអង្គរ","exp.edu2.note":"បញ្ចប់ថ្នាក់ទី 12។",
      "exp.cert1":"បរិញ្ញាបត្រវិទ្យាសាស្ត្រផ្នែកព័ត៌មានវិទ្យា · សាកលវិទ្យាល័យ Build Bright",
      "exp.cert2":"Microsoft Office (Word, Excel, PowerPoint) · សាលា SITS",

      /* skills */
      "skills.core":"ជំនាញស្នូល","skills.c1":"សេវាអតិថិជន","skills.c2":"ដោះស្រាយបញ្ហា","skills.c3":"Microsoft Office","skills.c4":"ការងារជាក្រុម","skills.c5":"រៀនលឿន និងបត់បែនបាន",
      "skills.title":"ជំនាញបច្ចេកទេស និងឧបករណ៍",
      "skills.frontend":"ផ្នែកមុខ","skills.styling":"រចនាបែប","skills.interactive":"អន្តរកម្ម","skills.database":"មូលដ្ឋានទិន្នន័យ","skills.versionControl":"គ្រប់គ្រងកំណែ",
      "skills.uiux":"រចនា UI/UX","skills.graphics":"ក្រាហ្វិក","skills.quickAssets":"ធនធានរហ័ស","skills.ide":"កម្មវិធីកែកូដ",
      "skills.m1":"ជំនួយបច្ចេកទេស IT មូលដ្ឋាន៖ ដំឡើង និងដោះស្រាយបញ្ហាម៉ាស៊ីនបោះពុម្ព","skills.m2":"ការស្រាវជ្រាវដោយជំនួយ AI","skills.m3":"ការបង្កើតមាតិកា","skills.m4":"ការសរសេរកូដ","skills.m5":"ការកែកំហុសកូដ",
      "skills.languages":"ភាសា","skills.l1":"ខ្មែរ","skills.l1v":"ភាសាកំណើត","skills.l2":"អង់គ្លេស","skills.l2v":"កម្រិតមធ្យមខ្ពស់",

      /* projects */
      "projects.title":"ការងារថ្មីៗ","projects.hint":"ចុចលើប៉ុស្ត័រដើម្បីមើលធំ។","projects.poster":"រចនាប៉ុស្ត័រ","projects.website":"អភិវឌ្ឍន៍វែបសាយ","projects.uxui":"រចនា UI/UX",
      "projects.football":"ប៉ុស្ត័រអត្តពលិកបាល់ទាត់","projects.iceLatte":"យុទ្ធនាការកូឡាតេទឹកកក","projects.independence":"ទិវាបុណ្យឯករាជ្យជាតិ","projects.water":"បុណ្យអុំទូក",
      "projects.urban":"Urban Trails","projects.coachpro":"CoachPro Dashboard",
      "projects.websiteMeta":"UX/UI · Figma · រចនាវែបសាយ","projects.urbanSummary":"ចំណុចប្រទាក់វែបសាយធ្វើដំណើរសម្រាប់ស្វែងរកទិសដៅ និងបទពិសោធន៍ក្នុងតំបន់។",
      "projects.coachMeta":"UX/UI · Figma · រចនាផ្ទាំងគ្រប់គ្រង","projects.coachSummary":"ផ្ទាំងគ្រប់គ្រងសម្រាប់គ្រូបង្វឹកបាល់ទាត់ បង្ហាញកាលវិភាគប្រកួត ចំណាត់ថ្នាក់ និងស្ថិតិក្រុម ក្នុងប្លង់ពណ៌បៃតងទឹកសមុទ្រស្អាត។",
      "projects.viewPrototype":"មើលគំរូ","projects.liveDemo":"មើលគម្រោង",

      /* contact */
      "contact.build":"តោះបង្កើតអ្វីមួយ","contact.open":"ទទួលការងារកម្មសិក្សា ការងារអភិវឌ្ឍន៍វែបសាយ គម្រោងឯករាជ្យ និងការសហការបាន។",
      "contact.emailLabel":"អ៊ីមែល","contact.copyEmail":"ចម្លងអ៊ីមែល","contact.phone":"ទូរស័ព្ទ","contact.copyPhone":"ចម្លងលេខ",
      "contact.location":"ទីតាំង","contact.locationValue":"សៀមរាប កម្ពុជា","contact.copied":"បានចម្លង!",
      "contact.quick":"ផ្ញើសាររហ័ស","contact.name":"ឈ្មោះ","contact.email":"អ៊ីមែល","contact.message":"សារ","contact.namePlaceholder":"ឈ្មោះរបស់អ្នក","contact.emailPlaceholder":"email@example.com","contact.messagePlaceholder":"សួស្តី! ខ្ញុំបានមើលផតហ្វូលីយ៉ូរបស់អ្នក…","contact.send":"ផ្ញើ","contact.inbox":"សារត្រូវបានផ្ញើដោយផ្ទាល់ទៅប្រអប់សំបុត្ររបស់ខ្ញុំ",
      "toast.fill":"សូមបំពេញព័ត៌មានឱ្យគ្រប់។","toast.ok":"អរគុណ! សាររបស់អ្នកត្រូវបានផ្ញើ។","toast.fail":"ផ្ញើសារមិនបានទេ សូមព្យាយាមម្ដងទៀត។",
      "footer.role":"រចនា និងបង្កើតឡើងដោយការចង់ដឹងចង់ឃើញ។","footer.backTop":"ត្រឡប់ទៅលើ",
      "pet.cat":"ម្យាវ ♥","pet.bird":"ជុប ជុប!","pet.sleep":"ស្ងាត់ៗ កំពុងដេក","pet.label":"សត្វចិញ្ចឹម"
    }
  };
  let lang = store.get('pf-lang') === 'km' ? 'km' : 'en';
  const t = k => (T[lang] && T[lang][k]) || T.en[k] || k;

  /* ---------- hero name (kinetic) ---------- */
  (() => {
    const el = $('#name'); let i = 0;
    ['Chhoeut', 'Darwin'].forEach((w, n) => {
      if (n) el.appendChild(document.createTextNode(' '));
      const s = document.createElement('span');
      s.className = 'w' + (n ? ' out' : ''); s.setAttribute('aria-hidden', 'true');
      s.innerHTML = [...w].map(c => `<span class="ch" style="--i:${i++}">${c}</span>`).join('');
      el.appendChild(s);
    });
  })();

  /* ---------- role typewriter ---------- */
  let roleTimer;
  function typeRole() {
    const el = $('#role'); clearTimeout(roleTimer);
    const list = [t('hero.role'), t('hero.role2')];
    const split = s => 'Segmenter' in Intl ? [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(s)].map(x => x.segment) : [...s];
    el.setAttribute('aria-label', list.join(' / '));
    if (reduce) { el.textContent = list.join(' · '); return; }
    let idx = 0, seg = split(list[0]), n = 0, dir = 1;
    const step = () => {
      el.textContent = seg.slice(0, n).join('');
      if (dir === 1 && n === seg.length) { dir = -1; roleTimer = setTimeout(step, 2200); return; }
      if (dir === -1 && n === 0) { dir = 1; idx = (idx + 1) % list.length; seg = split(list[idx]); roleTimer = setTimeout(step, 500); return; }
      n += dir; roleTimer = setTimeout(step, dir === 1 ? 95 : 40);
    };
    step();
  }

  /* ---------- projects ---------- */
  const FIG_URBAN = 'https://www.figma.com/proto/Nn4GtgnmZPujlKxviTHvQR/Tour-Travel-UI?node-id=26-177&p=f&t=oZ8zuhuzFvZUdkLS-0&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=26%3A177';
  const FIG_COACH = 'https://www.figma.com/proto/AhKqEL9RuAojrPOwD1hLn1/Football-Dashboard-UI?node-id=0-1&t=fWYhPCgHqkNjy1du-1';

  /* Details shown in the pop-up (lightbox) for posters and the CoachPro design. EN + Khmer. */
  const DET = {
    ice: {
      en: { title:'Ice Latte Campaign', desc:'Two iced lattes with Khmer display type and warm coffee tones.' },
      km: { title:'យុទ្ធនាការកូឡាតេទឹកកក', desc:'កូឡាតេទឹកកកពីរកែវ ជាមួយអក្សរខ្មែរសម្រាប់បង្ហាញ និងពណ៌កាហ្វេកក់ក្តៅ។' }
    },
    independence: {
      en: { title:'Cambodia Independence Day Poster', desc:"A celebratory poster for Cambodia's National Independence Day, featuring the Independence Monument, a white dove of peace, and the national flag on a rich green backdrop." },
      km: { title:'ប៉ុស្ត័រទិវាបុណ្យឯករាជ្យជាតិកម្ពុជា', desc:'ប៉ុស្ត័រអបអរសាទរទិវាបុណ្យឯករាជ្យជាតិកម្ពុជា មានវិមានឯករាជ្យ សត្វព្រាបសនៃសន្តិភាព និងទង់ជាតិ លើផ្ទៃខាងក្រោយពណ៌បៃតងចាស់។' }
    },
    water: {
      en: { title:'Cambodia Water Festival Poster', desc:"A golden dragon boat, floating lotus flowers, and riverside pagodas celebrate Cambodia's Water Festival." },
      km: { title:'ប៉ុស្ត័របុណ្យអុំទូក', desc:'ទូកនាគពណ៌មាស ផ្កាឈូកអណ្តែត និងវត្តបុរាណមាត់ទន្លេ អបអរសាទរបុណ្យអុំទូកកម្ពុជា។' }
    },
    haaland: {
      en: { title:'Sports Poster Design', desc:'Fan-made, non-commercial sports poster built on contrast and depth.' },
      km: { title:'ប៉ុស្ត័រកីឡា', desc:'ប៉ុស្ត័រកីឡាបង្កើតដោយអ្នកគាំទ្រ មិនមែនសម្រាប់ពាណិជ្ជកម្ម ដោយផ្អែកលើភាពផ្ទុយគ្នា និងជម្រៅ។' }
    },
    coachpro: {
      en: { title:'CoachPro Dashboard', desc:'A football coach dashboard with fixtures, standings, and team stats in a clean teal layout.', action:'View in Figma ↗' },
      km: { title:'CoachPro Dashboard', desc:'ផ្ទាំងគ្រប់គ្រងសម្រាប់គ្រូបង្វឹកបាល់ទាត់ បង្ហាញកាលវិភាគប្រកួត ចំណាត់ថ្នាក់ និងស្ថិតិក្រុម ក្នុងប្លង់ពណ៌បៃតងទឹកសមុទ្រស្អាត។', action:'មើលក្នុង Figma ↗' }
    }
  };

  const P = [
    { cat:'poster', key:'projects.football',     img:'assets/images/posters/haaland-poster.jpg',          a:'#3aa0ff', b:'#0a2c63', big:'HAALAND',      det:'haaland',      label:'POSTER DESIGN', tools:'Adobe Photoshop', fmt:'1200 x 1697 px' },
    { cat:'poster', key:'projects.independence', img:'assets/images/posters/Cam_Independence.png',        a:'#1f6a38', b:'#0b2e18', big:'ឯករាជ្យជាតិ',  det:'independence', label:'POSTER DESIGN', tools:'Adobe Photoshop', fmt:'1080 x 1350 px' },
    { cat:'poster', key:'projects.water',        img:'assets/images/posters/water-festival-poster.png',   a:'#2ab0e8', b:'#0a4f8a', big:'បុណ្យអុំទូក',   det:'water',        label:'POSTER DESIGN', tools:'Adobe Photoshop', fmt:'1080 x 1350 px' },
    { cat:'poster', key:'projects.iceLatte',     img:'assets/images/posters/ice-latte-poster.jpg',        a:'#e07a1d', b:'#6a2a08', big:'អាយឡាតេ',      det:'ice',          label:'POSTER DESIGN', tools:'Adobe Photoshop', fmt:'1080 x 1350 px' },
    { cat:'uxui', key:'projects.coachpro', img:'assets/images/projects/football-dashboard.png', a:'#14b8a6', b:'#0a3d4f', big:'CoachPro', metaKey:'projects.coachMeta', sumKey:'projects.coachSummary', links:[[FIG_COACH,'projects.viewPrototype']], det:'coachpro', label:'UI/UX DESIGN', tools:'Figma', fmt:'Dashboard UI', action:FIG_COACH, web:true, land:true },
    { cat:'uxui', key:'projects.urban', a:'#14b8a6', b:'#0a3d4f', big:'Urban Trails', metaKey:'projects.websiteMeta', sumKey:'projects.urbanSummary', links:[[FIG_URBAN,'projects.viewPrototype']], web:true },
    { cat:'website', title:'Hush', img:'assets/images/projects/hush.png', a:'#6a4cff', b:'#1a1a4a', big:'Hush', links:[['https://chhoeutdarwin.github.io/Hush/','projects.liveDemo'],['https://github.com/chhoeutdarwin/Hush','']], web:true },
    { cat:'website', title:'Attendance Tracker', img:'assets/images/projects/tracker.png', a:'#14b8a6', b:'#0c2d4a', big:'Attendance Tracker', links:[['https://chhoeutdarwin.github.io/attendance-tracker/','projects.liveDemo'],['https://github.com/chhoeutdarwin/attendance-tracker','']], web:true },
    { cat:'website', title:'Roomie', img:'assets/images/projects/roomie.png', a:'#fbb02d', b:'#7a3b00', big:'Roomie', links:[['https://chhoeutdarwin.github.io/UrRoomie/','projects.liveDemo'],['https://github.com/chhoeutdarwin/UrRoomie','']], web:true }
  ];
  let filter = 'poster';
  const board = $('#board');
  function renderBoard() {
    board.innerHTML = '';
    P.filter(p => p.cat === filter).forEach((p, n) => {
      const c = document.createElement('article');
      c.className = 'card' + (p.det ? ' zoom' : '');
      c.style.setProperty('--n', n);
      const title = p.title || t(p.key);
      const links = (p.links || []).map(([u, k]) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${k ? t(k) : 'GitHub'} ↗</a>`).join('');
      c.innerHTML = `<div class="shot${p.land ? ' land' : ''}"><div class="ph${p.web ? ' web' : ''}" style="--a:${p.a};--b:${p.b}"><span>${p.big}</span></div>${p.img ? `<img src="${p.img}" alt="${title}" loading="lazy">` : ''}</div>
        <h3>${p.title ? title : `<span data-i18n="${p.key}">${title}</span>`}</h3>
        ${p.metaKey ? `<p class="meta" data-i18n="${p.metaKey}">${t(p.metaKey)}</p><p class="meta" data-i18n="${p.sumKey}">${t(p.sumKey)}</p>` : ''}
        ${links ? `<div class="links">${links}</div>` : ''}`;
      const img = $('img', c);
      if (img) img.addEventListener('error', () => img.remove());
      if (p.det) {
        c.tabIndex = 0; c.setAttribute('role', 'button');
        const open = () => openLb(p, c);
        c.addEventListener('click', e => { if (!e.target.closest('a')) open(); });
        c.addEventListener('keydown', e => { if (e.target.closest('a')) return; if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
      }
      board.appendChild(c);
    });
    $('#hint').hidden = filter !== 'poster';
  }
  $$('.filters button').forEach(b => b.addEventListener('click', () => {
    filter = b.dataset.filter;
    $$('.filters button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    renderBoard();
  }));

  /* lightbox */
  const lb = $('#lb'); let lastCard = null;
  function openLb(p, card) {
    lastCard = card;
    const shot = $('.shot', card).cloneNode(true);
    $('#lbShot').replaceWith(shot); shot.id = 'lbShot';
    const d = DET[p.det][lang] || DET[p.det].en;

    const label = $('#lbLabel'); label.textContent = p.label || ''; label.hidden = !p.label;
    $('#lbTitle').textContent = d.title;
    $('#lbCap').textContent = d.desc;

    const tags = $('#lbTags');
    tags.replaceChildren(...[p.tools, p.fmt].filter(Boolean).map(x => { const s = document.createElement('span'); s.textContent = x; return s; }));
    tags.hidden = !tags.children.length;

    const act = $('#lbAction');
    if (p.action) { act.href = p.action; act.textContent = d.action || 'Open ↗'; act.hidden = false; }
    else { act.removeAttribute('href'); act.hidden = true; }

    lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); $('.x', lb).focus();
  }
  function closeLb() { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); if (lastCard) lastCard.focus(); }
  $$('[data-close]', lb).forEach(e => e.addEventListener('click', closeLb));
  addEventListener('keydown', e => { if (e.key === 'Escape') { if (lb.classList.contains('open')) closeLb(); setMenu(false); } });

  /* ---------- language ---------- */
  function applyLang(l) {
    lang = l === 'km' ? 'km' : 'en';
    root.lang = lang; store.set('pf-lang', lang);
    $$('[data-i18n]').forEach(e => { e.textContent = t(e.dataset.i18n); });
    $$('[data-i18n-ph]').forEach(e => { e.placeholder = t(e.dataset.i18nPh); });
    $$('.lang button').forEach(b => { const on = b.dataset.lang === lang; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    $('#petBtn').title = t('pet.label'); $('#petBtn').setAttribute('aria-label', t('pet.label'));
    const tt = $('#toTop'); if (tt) { tt.setAttribute('aria-label', t('footer.backTop')); tt.title = t('footer.backTop'); }
    typeRole();
  }
  $$('.lang button').forEach(b => b.addEventListener('click', () => { applyLang(b.dataset.lang); renderBoard(); }));

  /* ---------- theme ---------- */
  root.dataset.theme = store.get('pf-theme') === 'light' ? 'light' : 'dark';
  $('#themeBtn').addEventListener('click', () => {
    const n = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = n; store.set('pf-theme', n);
  });

  /* ---------- menu + scroll spy ---------- */
  const menu = $('#menu'), burger = $('#burger');
  function setMenu(o) { menu.classList.toggle('open', o); burger.setAttribute('aria-expanded', String(o)); }
  burger.addEventListener('click', e => { e.stopPropagation(); setMenu(!menu.classList.contains('open')); });
  document.addEventListener('click', e => { if (!menu.contains(e.target)) setMenu(false); });
  $$('.menu a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  const links = $$('.menu a'), secs = ['home', 'about', 'experience', 'projects', 'contact'].map(id => document.getElementById(id));
  function spy() {
    const y = scrollY + 140; let cur = 'home';
    secs.forEach(s => { if (s.offsetTop <= y) cur = s.id; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = 'contact';
    links.forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === '#' + cur));
    links.forEach(a => { if (a.getAttribute('aria-current') !== null) a.setAttribute('aria-current', 'true'); });
  }

  /* ---------- stats count-up ---------- */
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return; io.unobserve(en.target);
      const el = en.target, end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now();
      const tick = now => { const p = Math.min(1, (now - t0) / 1100); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + (p === 1 ? suf : ''); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    }), { threshold: .6 });
    $$('[data-count]').forEach(e => io.observe(e));
  }

  /* ---------- contact ---------- */
  const toastEl = $('#toast'); let toastT;
  const toast = m => { toastEl.textContent = m; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 2600); };
  $$('.copy[data-copy]').forEach(btn => btn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(btn.dataset.copy); toast(t('contact.copied')); }
    catch (e) { const r = document.createRange(); r.selectNodeContents(btn.parentElement.querySelector('b')); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); }
  }));
  $('#contactForm').addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target;
    if (![...f.querySelectorAll('[required]')].every(x => x.value.trim())) return toast(t('toast.fill'));
    const btn = $('button[type=submit]', f); btn.disabled = true;
    try {
      const r = await fetch(f.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(f) });
      if (!r.ok) throw new Error('bad');
      f.reset(); toast(t('toast.ok'));
    } catch (err) { toast(t('toast.fail')); }
    finally { btn.disabled = false; }
  });
  $('#year').textContent = new Date().getFullYear();

  /* ====================== PETS ====================== */
  const SVG = {
    cat: `<svg viewBox="0 0 120 80" aria-hidden="true"><g class="body">
      <path class="tail" d="M28 48 C6 50 2 22 18 14" fill="none" stroke="var(--pet-stroke)" stroke-width="11" stroke-linecap="round"/>
      <path class="tail" d="M28 48 C6 50 2 22 18 14" fill="none" stroke="var(--teal)" stroke-width="7" stroke-linecap="round"/>
      <g class="leg b"><rect class="o" x="42" y="50" width="8" height="26" rx="4" fill="var(--surface2)"/></g>
      <g class="leg a"><rect class="o" x="72" y="50" width="8" height="26" rx="4" fill="var(--surface2)"/></g>
      <ellipse class="o" cx="58" cy="44" rx="32" ry="15" fill="var(--teal)"/>
      <path d="M48 31 l2 9 M58 30 l1 10 M68 31 l-1 9" fill="none" stroke="var(--surface2)" stroke-width="2.4" stroke-linecap="round"/>
      <g class="leg a"><rect class="o" x="28" y="50" width="8" height="26" rx="4" fill="var(--teal)"/></g>
      <g class="leg b"><rect class="o" x="82" y="50" width="8" height="26" rx="4" fill="var(--teal)"/></g>
      <path class="o" d="M80 24 L81 5 L95 17z" fill="var(--teal)"/><path class="o" d="M96 17 L108 6 L107 27z" fill="var(--teal)"/>
      <circle class="o" cx="93" cy="32" r="15" fill="var(--teal)"/>
      <ellipse cx="98" cy="30" rx="2.2" ry="3" fill="#0a101c"/><ellipse cx="108" cy="31" rx="1.8" ry="2.6" fill="#0a101c" opacity=".0"/>
      <path d="M103 35 l4 0 l-2 3z" fill="#f47a8d"/>
      <path d="M104 38 l13 -3 M104 39 l13 2" stroke="#0a101c" stroke-width="1.2" stroke-linecap="round" fill="none"/></g></svg>`,
    dog: `<svg viewBox="0 0 100 70" aria-hidden="true"><g class="body">
      <path class="tail" d="M25 42 C10 43 7 31 16 26" fill="none" stroke="var(--teal)" stroke-width="5" stroke-linecap="round"/>
      <g class="leg b"><rect class="o" x="34" y="48" width="7" height="18" rx="3.5" fill="var(--muted)"/></g>
      <g class="leg a"><rect class="o" x="61" y="48" width="7" height="18" rx="3.5" fill="var(--muted)"/></g>
      <ellipse class="o" cx="49" cy="43" rx="27" ry="13" fill="var(--muted)"/>
      <path class="o" d="M62 31L72 33L73 46L61 47z" fill="var(--teal)"/>
      <path class="o" d="M65 31Q68 18 80 22Q89 25 86 37L78 43L68 39z" fill="var(--muted)"/>
      <path class="o" d="M72 24Q70 15 77 18L80 27z" fill="var(--teal)"/>
      <ellipse cx="83" cy="34" rx="2" ry="2.4" fill="var(--pet-stroke)"/>
      <ellipse class="o" cx="89" cy="37" rx="7" ry="5" fill="var(--muted)"/>
      <circle cx="94" cy="35" r="1.8" fill="var(--pet-stroke)"/>
      <path d="M37 39L59 40" stroke="var(--teal)" stroke-width="2.5" stroke-linecap="round"/>
    </g></svg>`,
    bird: `<svg viewBox="0 0 64 44" aria-label="bird"><g>
      <path class="o" d="M16 22 L2 14 L4 28z" fill="#0d8f82"/>
      <ellipse class="o" cx="28" cy="25" rx="15" ry="10" fill="#14b8a6"/>
      <circle class="o" cx="45" cy="19" r="8" fill="#14b8a6"/>
      <path class="o" d="M52 17 L62 21 L52 24z" fill="#fbb02d"/>
      <circle cx="47" cy="17" r="1.8" fill="#0a101c"/>
      <path class="wing o" d="M22 22 C18 2 38 0 42 18z" fill="#0d8f82"/></g></svg>`
  };

  const petState = { on: store.get('pf-pets') === null ? !reduce : store.get('pf-pets') === '1' };
  function applyPets() {
    document.body.classList.toggle('pets-off', !petState.on);
    $('#petBtn').setAttribute('aria-pressed', String(petState.on));
  }
  $('#petBtn').addEventListener('click', () => { petState.on = !petState.on; store.set('pf-pets', petState.on ? '1' : '0'); applyPets(); });
  function makePet(kind, parent) {
    const el = document.createElement('div');
    el.className = 'pet ' + kind;
    el.innerHTML = `<div class="flip">${SVG[kind]}</div>`;
    parent.appendChild(el);
    return el;
  }
  function bubble(el, text) {
    $$('.bubble', el).forEach(b => b.remove());
    const b = document.createElement('span'); b.className = 'bubble'; b.textContent = text;
    el.appendChild(b); setTimeout(() => b.remove(), 1500);
  }
  function hop(el) { el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop'); setTimeout(() => el.classList.remove('hop'), 520); }

  const cat = makePet('cat', $('#catLane'));
  const dog = makePet('dog', $('#catLane'));
  cat.style.pointerEvents = dog.style.pointerEvents = 'none';
  cat.querySelector('svg').style.pointerEvents = dog.querySelector('svg').style.pointerEvents = 'none';

  const C = { catX: 40, dogX: 0, dir: 1, min: 0, max: 400, gap: 12, width: 63 };
  function measure() {
    const r = $('#pill').getBoundingClientRect();
    C.width = Math.max(cat.offsetWidth || 63, dog.offsetWidth || 52);
    C.min = r.left + 8; C.max = Math.max(C.min + 40, r.right - C.width - 8);
    C.gap = Math.max(4, Math.min(24, (C.max - C.min) * .095));
    if (C.dir > 0) { C.catX = C.min + C.gap; C.dogX = C.min; }
    else { C.catX = C.max - C.gap; C.dogX = C.max; }
  }
  function burstAt(x) {
    const burst = document.createElement('span');
    burst.className = 'catch-burst';
    burst.style.left = x + 'px';
    $('#catLane').appendChild(burst);
    setTimeout(() => burst.remove(), 520);
  }
  addEventListener('resize', measure); measure();
  addEventListener('scroll', spy, { passive: true });

  /* bird */
  let bird = null, nextBird = performance.now() + 4500;
  function spawnBird(now) {
    const el = makePet('bird', $('#sky'));
    const fromLeft = Math.random() < .5, vw = innerWidth;
    bird = { el, t0: now, dur: 10000 + Math.random() * 3000, fromLeft, y: innerHeight * (.22 + Math.random() * .3) };
    el.querySelector('.flip').style.transform = fromLeft ? '' : 'scaleX(-1)';
    el.style.width = '56px';
    el.addEventListener('click', () => { bubble(el, t('pet.bird')); hop(el); });
    el.style.pointerEvents = 'none';
  }

  let prev = performance.now();
  function frame(now) {
    const dt = Math.min(.05, (now - prev) / 1000); prev = now;
    if (petState.on) {
      /* the dog chases the cat and catches it at each end of the nav pill */
      if (!reduce) {
        const range = C.max - C.min, catSpeed = 40, dogSpeed = catSpeed * range / (range - C.gap);
        C.catX += C.dir * catSpeed * dt;
        C.dogX += C.dir * dogSpeed * dt;
        if (C.dir > 0 && C.catX >= C.max) {
          C.catX = C.max; C.dogX = C.max;
          burstAt(C.max + C.width / 2); hop(cat); hop(dog);
          C.dir = -1; C.catX = C.max - C.gap; C.dogX = C.max;
        } else if (C.dir < 0 && C.catX <= C.min) {
          C.catX = C.min; C.dogX = C.min;
          burstAt(C.min + C.width / 2); hop(cat); hop(dog);
          C.dir = 1; C.catX = C.min + C.gap; C.dogX = C.min;
        }
      }
      const bounce = reduce ? 0 : Math.sin(now * .015) * 1.5;
      cat.classList.toggle('walk', !reduce); dog.classList.toggle('walk', !reduce);
      cat.style.transform = `translate3d(${C.catX}px,${bounce}px,0)`;
      dog.style.transform = `translate3d(${C.dogX}px,${bounce + 2}px,0)`;
      cat.firstChild.style.transform = dog.firstChild.style.transform = C.dir < 0 ? 'scaleX(-1)' : '';

      /* bird crosses the sky */
      if (!bird && now > nextBird && !document.hidden) spawnBird(now);
      if (bird) {
        const p = (now - bird.t0) / bird.dur, vw = innerWidth;
        if (p >= 1) { bird.el.remove(); bird = null; nextBird = now + 12000 + Math.random() * 9000; }
        else {
          const x = bird.fromLeft ? -70 + p * (vw + 140) : vw + 10 - p * (vw + 140);
          const y = bird.y + Math.sin(p * 14) * 22;
          bird.el.style.transform = `translate3d(${x}px,${y}px,0) rotate(${Math.cos(p * 14) * 5}deg)`;
          bird.el.style.pointerEvents = 'none';
          bird.el.firstChild.style.pointerEvents = 'none';
          bird.el.querySelector('svg').style.pointerEvents = 'auto';
        }
      }
    }
    requestAnimationFrame(frame);
  }

  /* ====================== VISUAL REFRESH (background + UX) ====================== */
  /* cursor spotlight: smoothly tracks mouse movement across the background */
  if (matchMedia('(hover:hover) and (pointer:fine)').matches && !reduce) {
    let mx = innerWidth * .72, my = innerHeight * .24, tx = mx, ty = my, raf = 0;
    const glide = () => {
      mx += (tx - mx) * .14; my += (ty - my) * .14;
      root.style.setProperty('--mouse-x', mx.toFixed(1) + 'px');
      root.style.setProperty('--mouse-y', my.toFixed(1) + 'px');
      raf = (Math.abs(tx - mx) + Math.abs(ty - my) > .5) ? requestAnimationFrame(glide) : 0;
    };
    addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; if (!raf) raf = requestAnimationFrame(glide); }, { passive: true });
  }

  /* scroll progress bar, sticky-nav state, back-to-top */
  const progress = $('#progress'), topBar = $('#top'), toTop = $('#toTop');
  let ticking = false;
  function onScroll() {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.setProperty('--p', max > 0 ? Math.min(1, scrollY / max).toFixed(4) : 0);
    topBar.classList.toggle('scrolled', scrollY > 24);
    toTop.classList.toggle('show', scrollY > 700);
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  /* project cards: soft light that follows the cursor */
  board.addEventListener('pointermove', e => {
    const c = e.target.closest('.card'); if (!c) return;
    const r = c.getBoundingClientRect();
    c.style.setProperty('--cx', (e.clientX - r.left) + 'px');
    c.style.setProperty('--cy', (e.clientY - r.top) + 'px');
  }, { passive: true });

  /* reveal-on-scroll (classes are added here, so without JS everything stays visible) */
  if (!reduce && 'IntersectionObserver' in window) {
    const targets = $$('.sec-head, .filters, .about-main > *:not(.stats), .edu-card, .stat, .marquee, .contact > div > *:not(.reach), .contact form, .reach li');
    const seen = new Set();
    const revealIO = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return;
      revealIO.unobserve(en.target);
      en.target.classList.add('in');
      /* drop helper classes afterwards so hover transforms/transitions work normally */
      setTimeout(() => { en.target.classList.remove('rv', 'in'); en.target.style.removeProperty('--d'); }, 1300);
    }), { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach((el, i) => {
      if (seen.has(el) || el.closest('.hero')) return;
      seen.add(el);
      el.classList.add('rv');
      el.style.setProperty('--d', (i % 4) * 90 + 'ms');
      revealIO.observe(el);
    });
  }

  /* ---------- init ---------- */
  const pfp = $('.profile-photo');
  if (pfp) { const hide = () => pfp.remove(); pfp.addEventListener('error', hide); if (pfp.complete && !pfp.naturalWidth) hide(); }
  applyPets();
  applyLang(lang);
  renderBoard();
  spy();
  onScroll();
  setTimeout(measure, 400);
  requestAnimationFrame(frame);
})();