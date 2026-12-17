"use strict";

/**
 * CYUSA EDDY FISTON — PORTFOLIO
 * Language System
 *
 * Supported languages:
 * EN — English (default)
 * RW — Kinyarwanda
 * FR — French
 *
 * Storage key: cyusa-portfolio-language
 * No external dependencies.
 */

(() => {
  "use strict";

  // ---------------------------------------------------
  // CONFIGURATION
  // ---------------------------------------------------

  const STORAGE_KEY = "cyusa-portfolio-language";

  const translations = {
    en: {
      "nav.about": "About",
      "nav.focus": "What I Do",
      "nav.projects": "Projects",
      "nav.experience": "Experience",
      "nav.community": "Community",
      "nav.connect": "Let's Connect",
      "hero.location": "BASED IN KIGALI, RWANDA",
      "hero.title.first": "Building skills.",
      "hero.title.second": "Creating solutions.",
      "hero.intro": "I'm Cyusa Eddy Fiston, an Information Technology student and founder of Kwanda Technologies. I build practical digital solutions through hands-on work in software development, data analytics and IT systems, including KWANDA Schools, a school management platform in development.",
      "hero.explore": "Explore my work",
      "hero.contact": "Get in touch",
      "hero.signature": "Curious by nature. Practical by approach.",
      "hero.portrait.descriptor": "TECHNOLOGY · LEARNING · BUILDING",
      "hero.chapter.label": "CURRENT CHAPTER",
      "hero.chapter.text": "Learning, building and growing.",
      "hero.scroll": "SCROLL TO EXPLORE ↓",
      "about.eyebrow": "01 / A LITTLE ABOUT ME",
      "about.title.first": "Technology is my field.",
      "about.title.second": "Growth is my mindset.",
      "about.statement": "I am developing my path in Information Technology through education, hands-on projects and real-world experience.",
      "about.interests": "My interests span software development, data analytics, IT support, networking and cybersecurity. I value learning by doing, solving practical problems and continuously improving the way I work.",
      "about.kwanda": "I am also building Kwanda Technologies, where I explore how technology can support organisations and make everyday work more effective.",
      "about.link": "Explore my journey",
      "about.cv": "View My CV",
      "focus.eyebrow": "02 / AREAS OF FOCUS",
      "focus.title.first": "Learning across",
      "focus.title.second": "the technology landscape.",
      "focus.intro": "The disciplines I am exploring and developing through coursework, independent learning and practical work.",
      "focus.software.title": "Software Development",
      "focus.software.description": "Building web applications and learning how software can solve real organisational problems.",
      "focus.data.title": "Data Analytics",
      "focus.data.description": "Working with data, spreadsheets and structured information to support clearer decisions.",
      "focus.support.title": "IT Support",
      "focus.support.description": "Developing practical troubleshooting skills and understanding the systems people rely on.",
      "focus.network.title": "Networking",
      "focus.network.description": "Exploring network infrastructure, connectivity and the foundations of reliable communication.",
      "focus.cybersecurity.title": "Cybersecurity",
      "focus.cybersecurity.description": "Learning security fundamentals, responsible practices and how digital systems can be protected.",
      "community.eyebrow": "05 / COMMUNITY & EVENTS",
      "community.title.first": "Beyond the screen.",
      "community.title.second": "Part of something bigger.",
      "community.intro": "Experiences, collaboration and community involvement are part of how I learn and grow.",
      "community.caption.participation": "COMMUNITY PARTICIPATION",
      "community.caption.leadership": "LEADERSHIP & RECOGNITION",
      "community.afsf.caption": "A look back at the people and moments behind the event.",
      "community.afsf.eyebrow": "EVENT EXPERIENCE · 2026",
      "community.afsf.title": "Africa Food Systems Forum 2026",
      "community.afsf.description": "Supporting event operations and logistics as part of the Emerging Ag team.",
      "community.afsf.location": "Kigali Convention Centre · Kigali, Rwanda",
      "community.afsf.role": "Event Operations & Logistics Support (Contract)",
      "community.afsf.open": "Explore event story",
     "community.leadership.eyebrow": "LEADERSHIP & RECOGNITION · 2024–2025",
"community.leadership.title": "Peacemaking Family Leadership",
"community.leadership.description": "Led student initiatives as Vice-President—building practical responsibility, communication, and peacebuilding skills that guide how I collaborate in real life.",
"community.leadership.location": "Groupe Scolaire Remera Rukoma · Kamonyi, Rwanda",
"community.leadership.role": "Vice-President · Peacemaking Family",
"community.leadership.open": "Explore story",
      "experience.eyebrow": "04 / EXPERIENCE & EDUCATION",
      "experience.title.first": "Learning through",
      "experience.title.second": "real experience.",
      "experience.role.afsf": "Event Operations & Logistics Support (Contract)",
      "experience.afsf.description": "Supported event preparation and on-site operations throughout the forum, assisting with venue logistics, room transitions, team coordination and resolving operational issues during live event activities.",      "experience.role.accountant": "Accountant Secretary",
      "experience.accountant.description": "Supported school accounting and administrative activities, including fee records, outstanding balances and Excel-based information management.",
      "experience.role.internship": "Graphic Design Intern",
      "experience.internship.description": "Created and edited graphic designs using Adobe Photoshop, Illustrator and InDesign. Applied visual design principles to produce clear and engaging design materials.",
      "experience.period.current": "CURRENT",
      "experience.role.education": "Bachelor of Information Technology",
      "experience.education.description": "Developing foundational knowledge and practical skills across the Information Technology field.",
      "experience.journey.link": "More about my journey",
      "contact.eyebrow": "06 / START A CONVERSATION",
      "contact.title.first": "Good work starts",
      "contact.title.second": "with a conversation.",
      "contact.intro": "Have a project, opportunity, idea or experience to share? I would be glad to connect.",
      "contact.button": "Get in touch",

      "contact.form.title": "Send me a message",
      "contact.form.intro": "Tell me a little about what you have in mind.",
      "contact.form.name": "Your name",
      "contact.form.name.placeholder": "Enter your name",
      "contact.form.email": "Email address",
      "contact.form.email.placeholder": "you@example.com",
      "contact.form.topic": "What would you like to discuss?",
      "contact.form.topic.placeholder": "Choose an inquiry type",
      "contact.form.topic.software": "Software Development",
      "contact.form.topic.support": "IT / Cybersecurity Support",
      "contact.form.topic.partnership": "Kwanda Technologies Partnership",
      "contact.form.topic.general": "General Inquiry",
      "contact.form.message": "Your message",
      "contact.form.message.placeholder": "Write your message here...",
      "contact.form.submit": "Send Message",
      "contact.direct.title": "Prefer another way?",
      "contact.direct.intro": "You can also reach me directly through these channels.",
      "contact.status.sending": "Sending your message...",
      "contact.status.success": "Thank you! Your message has been sent.",
      "contact.status.error.prefix": "Sorry, your message could not be sent. Please try again or ",
      "contact.status.error.link": "email me directly.",
      "footer.eyebrow": "THANK YOU FOR VISITING",
      "footer.headline.first": "Stay curious.",
      "footer.headline.second": "Keep building.",
      "footer.intro": "A work in progress — just like the person behind it.",
      "footer.cta": "Back to top ↑",
      "footer.descriptor": "IT STUDENT · FOUNDER",
      "footer.description": "Exploring technology, developing practical skills and building meaningful solutions.",
      "footer.explore": "EXPLORE",
      "footer.nav.about": "About",
      "footer.nav.focus": "Areas of focus",
      "footer.nav.projects": "Projects",
      "footer.nav.experience": "Experience",
      "footer.nav.community": "Community",
      "footer.connect": "CONNECT",
      "footer.link.email": "Email",
      "footer.copyright": "All rights reserved.",
      "footer.signature": "Designed with intention. Built with curiosity.",
      "project.eyebrow": "03 / SELECTED WORK",
      "project.title.first": "Ideas becoming",
      "project.title.second": "practical solutions.",
      "project.visual.label": "FEATURED PROJECT / 01",
      "project.visual.caption": "Technology designed around the needs of schools.",
      "project.category": "EDTECH / SAAS PLATFORM",
      "project.description.primary": "A school management platform I am developing under Kwanda Technologies, focused on helping schools organise academic and administrative operations.",
      "project.description.technical": "The project explores multi-tenant architecture, role-based access, student records, academic workflows and financial management.",
      "project.link": "Explore KWANDA Schools",
      "project.more.caption": "One project at a time. One lesson at a time.",
      "project.more.link": "View all projects"
    },

    rw: {
      "nav.about": "Ibyerekeye",
      "nav.focus": "Ibyo nkora",
      "nav.projects": "Imishinga",
      "nav.experience": "Uburambe",
      "nav.community": "Ibikorwa by'umuryango",
      "nav.connect": "Tuvugane",
      "hero.location": "NDITUYE I KIGALI, MU RWANDA",
      "hero.title.first": "Kubaka ubumenyi.",
      "hero.title.second": "Guhanga ibisubizo.",
      "hero.intro": "Ndi Cyusa Eddy Fiston, umunyeshuri wiga ibijyanye n'ikoranabuhanga (IT) akaba n'uwashinze Kwanda Technologies. Nkorera ibisubizo bifatika nkoresheje ubumenyi ngiro mu gukora porogaramu, gusesengura amakuru no gukoresha sisitemu z'ikoranabuhanga, harimo na KWANDA Schools, urubuga rwo gucunga amashuri rukiri mu iterambere.",
      "hero.explore": "Reba imishinga yanjye",
      "hero.contact": "Tuvugane",
      "hero.signature": "Ngira amatsiko yo kumenya. Nkunda gushyira mu bikorwa.",
      "hero.portrait.descriptor": "IKORANABUHANGA · KWIGA · GUHANGA",
      "hero.chapter.label": "URUGENDO RWO KURI UBU",
      "hero.chapter.text": "Kwiga, guhanga no gutera imbere.",
      "hero.scroll": "KOMEZA UMANUKE UREBE BYINSHI ↓",
      "about.eyebrow": "01 / IBYEREKEYE NJYE",
      "about.title.first": "Ikoranabuhanga ni wo murongo nahisemo.",
      "about.title.second": "Gukomeza gutera imbere ni intego yanjye.",
      "about.statement": "Ndi kwiyubaka mu bijyanye n'ikoranabuhanga binyuze mu masomo, imishinga ngiro n'uburambe mbona mu kazi.",
      "about.interests": "Nshimishwa no guteza imbere ubumenyi mu gukora porogaramu, gusesengura amakuru, ubufasha mu bya IT, imiyoboro y'ikoranabuhanga n'umutekano wayo. Nkunda kwiga nshyira mu bikorwa, gukemura ibibazo bifatika no guhora ndushaho kunoza imikorere yanjye.",
      "about.kwanda": "Ndimo no guteza imbere Kwanda Technologies, aho nshakira uburyo ikoranabuhanga ryafasha ibigo n'imiryango kunoza imikorere ya buri munsi.",
      "about.link": "Menya urugendo rwanjye",
      "about.cv": "Reba CV yanjye",
      "focus.eyebrow": "02 / INZEGO NDIMO KWIBANDAHO",
      "focus.title.first": "Kwiga no kwagura ubumenyi mu",
      "focus.title.second": "nzego zitandukanye z'ikoranabuhanga.",
      "focus.intro": "Izi ni inzego ndimo kwiga no kongeramo ubumenyi binyuze mu masomo, kwiyigisha no gushyira ibyo nize mu bikorwa.",
      "focus.software.title": "Gukora porogaramu za mudasobwa",
      "focus.software.description": "Gukora porogaramu zikoresha urubuga no kwiga uburyo zishobora gukemura ibibazo bifatika by'ibigo n'imiryango.",
      "focus.data.title": "Gusesengura amakuru",
      "focus.data.description": "Gukoresha no gusesengura amakuru, impapuro z'imibare n'andi makuru atondetse neza kugira ngo bifashe gufata ibyemezo bifite ishingiro.",
      "focus.support.title": "Ubufasha mu by'ikoranabuhanga",
      "focus.support.description": "Kwiga gushakisha no gukemura ibibazo bya tekiniki no gusobanukirwa sisitemu abantu bakoresha mu kazi ka buri munsi.",
      "focus.network.title": "Imiyoboro ya mudasobwa",
      "focus.network.description": "Kwiga imikorere y'imiyoboro ya mudasobwa, uburyo ibikoresho bihuzwa n'ishingiro ry'itumanaho ryizewe.",
      "focus.cybersecurity.title": "Umutekano w'ikoranabuhanga",
      "focus.cybersecurity.description": "Kwiga amahame y'umutekano, uburyo bwiza bwo gukoresha ikoranabuhanga n'uko sisitemu z'ikoranabuhanga zirindwa.",
      "community.eyebrow": "05 / UMURYANGO N'IBIRORI",
      "community.title.first": "Hanze y'ikoranabuhanga.",
      "community.title.second": "Kuba mu bikorwa birenze umuntu ku giti cye.",
      "community.intro": "Uburambe, gukorana n'abandi no kwitabira ibikorwa by'umuryango bimfasha kwiga no gutera imbere.",
      "community.caption.participation": "KWITABIRA IBIKORWA BY'UMURYANGO",
      "community.caption.leadership": "UBUYOBOZI N'ISHIMIRWA",
      "community.afsf.caption": "Dore abantu n'ibihe byaranze iki gikorwa.",
      "community.afsf.eyebrow": "UBURAMBE MU GUTEGURA IGIKORWA · 2026",
      "community.afsf.title": "Ihuriro Nyafurika ku Miyoborere y'Ubuhinzi n'Imirire 2026",
      "community.afsf.description": "Gufasha mu mikorere n'ibijyanye n'ibikoresho n'imitunganyirize y'igikorwa, nk'umwe mu bagize itsinda rya Emerging Ag.",
      "community.leadership.eyebrow": "UBUYOBOZI N'ISHIMWE · 2024–2025",
"community.leadership.title": "Ubuyobozi muri Peacemaking Family",
"community.leadership.description": "Nayoboye ibikorwa by'abanyeshuri ndi Visi Perezida—ngateza imbere inshingano, itumanaho no kwimakaza amahoro, ubumenyi ngenderwaho mu mikoranire yanjye ya buri munsi.",
"community.leadership.location": "Groupe Scolaire Remera Rukoma · Kamonyi, Rwanda",
"community.leadership.role": "Visi Perezida · Peacemaking Family",
"community.leadership.open": "Soma inkuru",
      "experience.eyebrow": "04 / UBURAMBE N'UBUREZI",
      "experience.title.first": "Kwiga binyuze mu",
      "experience.title.second": "burambe bufatika.",
      "experience.role.afsf": "Ubufasha mu micungire y'ibikorwa n'ibikoresho (amasezerano)",
      "experience.afsf.description": "Nafashije mu gutegura no guhuza ibikorwa by'ihuriro, gukurikirana ibikoresho n'imitunganyirize y'ahaberaga inama, guhuza itsinda no gukemura ibibazo byavukaga mu gihe cy'ibikorwa.",      "experience.role.accountant": "Umunyamabanga ushinzwe ibaruramari",
      "experience.accountant.description": "Nafashaga mu ibaruramari no mu mirimo y'ubuyobozi bw'ishuri, harimo kubika amakuru y'amafaranga y'ishuri, gukurikirana imyenda no gucunga amakuru hifashishijwe Excel.",
      "experience.role.internship": "Uwimenyerezaga umwuga mu bijyanye n'ibishushanyo mbonera",
      "experience.internship.description": "Nakoze kandi mpanga ibishushanyo nkoresheje Adobe Photoshop, Illustrator na InDesign. Nakoresheje amahame y'ibishushanyo mbonera kugira ngo nkore ibikoresho bigaragara neza kandi bikurura abantu.",
      "experience.period.current": "UBU",
      "experience.role.education": "Impamyabumenyi y'icyiciro cya mbere cya kaminuza mu Ikoranabuhanga",
      "experience.education.description": "Ndi kongera ubumenyi bw'ibanze n'ubushobozi ngiro mu nzego zitandukanye z'ikoranabuhanga.",
      "experience.journey.link": "Menya byinshi ku rugendo rwanjye",
      "contact.eyebrow": "06 / DUTANGIRE IKIGANIRO",
      "contact.title.first": "Imirimo myiza itangirira",
      "contact.title.second": "ku kiganiro.",
      "contact.intro": "Ufite umushinga, amahirwe, igitekerezo cyangwa uburambe wifuza gusangiza abandi? Nishimira ko twavugana.",
      "contact.button": "Tuvugane",

      "contact.form.title": "Mboherere ubutumwa",
      "contact.form.intro": "Mbwira muri make ibyo wifuza kuganiraho.",
      "contact.form.name": "Amazina yawe",
      "contact.form.name.placeholder": "Andika amazina yawe",
      "contact.form.email": "Imeyili yawe",
      "contact.form.email.placeholder": "urugero@example.com",
      "contact.form.topic": "Wifuza kuganiraho iki?",
      "contact.form.topic.placeholder": "Hitamo icyiciro cy'ubutumwa",
      "contact.form.topic.software": "Gukora porogaramu n'imbuga",
      "contact.form.topic.support": "Ubufasha mu ikoranabuhanga no kurinda umutekano waryo",
      "contact.form.topic.partnership": "Ubufatanye na Kwanda Technologies",
      "contact.form.topic.general": "Ikindi kibazo cyangwa ubutumwa",
      "contact.form.message": "Ubutumwa bwawe",
      "contact.form.message.placeholder": "Andika ubutumwa bwawe hano...",
      "contact.form.submit": "Ohereza ubutumwa",
      "contact.direct.title": "Wifuza ubundi buryo?",
      "contact.direct.intro": "Ushobora no kunyandikira ukoresheje izi nzira.",
      "contact.status.sending": "Ubutumwa bwawe burimo koherezwa...",
      "contact.status.success": "Murakoze! Ubutumwa bwawe bwoherejwe.",
      "contact.status.error.prefix": "Ntibyakunze kohereza ubutumwa. Ongera ugerageze cyangwa ",
      "contact.status.error.link": "unyandikire kuri imeyili.",
      "footer.eyebrow": "URAKOZE KUDUSURA",
      "footer.headline.first": "Komeza kugira amatsiko.",
      "footer.headline.second": "Komeza guhanga.",
      "footer.intro": "Ni urugendo rwo gukomeza kwiga no gutera imbere, kimwe n'uwarutangiye.",
      "footer.cta": "Subira hejuru ↑",
      "footer.descriptor": "UMUNYESHURI WA IT · UMUSHINZI",
      "footer.description": "Kwiga ikoranabuhanga, guteza imbere ubumenyi ngiro no guhanga ibisubizo bifite akamaro.",
      "footer.explore": "SHAKISHA",
      "footer.nav.about": "Ibyerekeye",
      "footer.nav.focus": "Ibyo nibandaho",
      "footer.nav.projects": "Imishinga",
      "footer.nav.experience": "Uburambe",
      "footer.nav.community": "Umuryango",
      "footer.connect": "TUVUGANE",
      "footer.link.email": "Imeyili",
      "footer.copyright": "Uburenganzira bwose burabitswe.",
      "footer.signature": "Byatekerejweho neza. Byubatswe n'amatsiko yo kumenya.",
      "project.eyebrow": "03 / IMISHINGA YATORANYIJWE",
      "project.title.first": "Ibitekerezo bihinduka",
      "project.title.second": "ibisubizo bifatika.",
      "project.visual.label": "UMUSHINGA W'INGENZI / 01",
      "project.visual.caption": "Ikoranabuhanga ryubakiye ku byo ibigo by'amashuri bikenera.",
      "project.category": "IKORANABUHANGA MU BUREZI / URUBUGA RWA SAAS",
      "project.description.primary": "Urubuga rwo gucunga ibikorwa by'ishuri ndimo guteza imbere muri Kwanda Technologies. Rugamije gufasha ibigo by'amashuri gutunganya neza ibikorwa by'amasomo n'iby'ubuyobozi.",
      "project.description.technical": "Uyu mushinga urimo kubakwa hifashishijwe uburyo butuma amashuri menshi akoresha urubuga rumwe buri shuri rifite amakuru n'uburenganzira byaryo, uburenganzira bushingiye ku nshingano z'abakoresha, amakuru y'abanyeshuri, ibikorwa by'amasomo n'imicungire y'imari.",
      "project.link": "Menya KWANDA Schools",
      "project.more.caption": "Umushinga umwe icyarimwe. Isomo rimwe icyarimwe.",
      "project.more.link": "Reba imishinga yose"
    },

    fr: {
      "nav.about": "À propos",
      "nav.focus": "Mes activités",
      "nav.projects": "Projets",
      "nav.experience": "Expérience",
      "nav.community": "Communauté",
      "nav.connect": "Échangeons",
      "hero.location": "BASÉ À KIGALI, AU RWANDA",
      "hero.title.first": "Développer mes compétences.",
      "hero.title.second": "Créer des solutions.",
      "hero.intro": "Je suis Cyusa Eddy Fiston, étudiant en technologies de l'information et fondateur de Kwanda Technologies. Je développe des solutions numériques pratiques grâce à mon travail concret en développement logiciel, en analyse de données et en systèmes informatiques, notamment avec KWANDA Schools, une plateforme de gestion scolaire en cours de développement.",
      "hero.explore": "Découvrir mes projets",
      "hero.contact": "Me contacter",
      "hero.signature": "Curieux par nature. Pragmatique dans ma démarche.",
      "hero.portrait.descriptor": "TECHNOLOGIE · APPRENTISSAGE · CRÉATION",
      "hero.chapter.label": "ÉTAPE ACTUELLE",
      "hero.chapter.text": "Apprendre, construire et progresser.",
      "hero.scroll": "DÉFILER POUR EXPLORER ↓",
      "about.eyebrow": "01 / À PROPOS DE MOI",
      "about.title.first": "La technologie est mon domaine.",
      "about.title.second": "La progression est mon état d'esprit.",
      "about.statement": "Je construis mon parcours dans les technologies de l'information grâce à mes études, à des projets pratiques et à des expériences professionnelles.",
      "about.interests": "Mes centres d'intérêt couvrent le développement logiciel, l'analyse de données, le support informatique, les réseaux et la cybersécurité. J'apprécie l'apprentissage par la pratique, la résolution de problèmes concrets et l'amélioration continue de mon travail.",
      "about.kwanda": "Je développe également Kwanda Technologies, où j'explore comment la technologie peut accompagner les organisations et rendre leur travail quotidien plus efficace.",
      "about.link": "Découvrir mon parcours",
      "about.cv": "Voir mon CV",
      "focus.eyebrow": "02 / DOMAINES D'INTÉRÊT",
      "focus.title.first": "Apprendre dans",
      "focus.title.second": "différents domaines technologiques.",
      "focus.intro": "Les domaines que je découvre et approfondis à travers mes études, mon apprentissage personnel et la pratique.",
      "focus.software.title": "Développement logiciel",
      "focus.software.description": "Créer des applications web et apprendre comment les logiciels peuvent résoudre des problèmes concrets au sein des organisations.",
      "focus.data.title": "Analyse de données",
      "focus.data.description": "Exploiter les données, les feuilles de calcul et les informations structurées pour faciliter la prise de décision.",
      "focus.support.title": "Support informatique",
      "focus.support.description": "Développer des compétences pratiques en diagnostic et en résolution de problèmes, tout en comprenant les systèmes utilisés au quotidien.",
      "focus.network.title": "Réseaux informatiques",
      "focus.network.description": "Découvrir les infrastructures réseau, la connectivité et les principes fondamentaux d'une communication fiable.",
      "focus.cybersecurity.title": "Cybersécurité",
      "focus.cybersecurity.description": "Apprendre les principes fondamentaux de la sécurité, les bonnes pratiques et les moyens de protéger les systèmes numériques.",
      "community.eyebrow": "05 / COMMUNAUTÉ ET ÉVÉNEMENTS",
      "community.title.first": "Au-delà des écrans.",
      "community.title.second": "Faire partie de quelque chose de plus grand.",
      "community.intro": "Les expériences, la collaboration et l'engagement communautaire font partie de mon apprentissage et de mon évolution.",
      "community.caption.participation": "PARTICIPATION COMMUNAUTAIRE",
      "community.caption.leadership": "LEADERSHIP ET DISTINCTIONS",
      "community.afsf.caption": "Retour sur les personnes et les moments qui ont marqué cet événement.",
     "community.leadership.eyebrow": "LEADERSHIP ET DISTINCTION · 2024–2025",
"community.leadership.title": "Leadership au sein de Peacemaking Family",
"community.leadership.description": "J’ai dirigé des initiatives étudiantes en tant que vice-président, développant le sens des responsabilités, la communication et la capacité à promouvoir la paix, des compétences qui guident mes collaborations au quotidien.",
"community.leadership.location": "Groupe Scolaire Remera Rukoma · Kamonyi, Rwanda",
"community.leadership.role": "Vice-président · Peacemaking Family",
"community.leadership.open": "Découvrir l’histoire",
      "community.afsf.location": "Kigali Convention Centre · Kigali, Rwanda",
      "community.afsf.role": "Appui aux opérations et à la logistique événementielle (Contrat)",
      "community.afsf.open": "Découvrir l'histoire de l'événement",

      "experience.eyebrow": "04 / EXPÉRIENCE ET FORMATION",
      "experience.title.first": "Apprendre grâce à",
      "experience.title.second": "des expériences concrètes.",
      "experience.role.afsf": "Appui aux opérations et à la logistique événementielles (contrat)",
      "experience.afsf.description": "J'ai contribué à la préparation et au déroulement du forum : logistique du site, transitions entre les salles, coordination des équipes et résolution des problèmes opérationnels en temps réel.",      "experience.role.accountant": "Secrétaire comptable",
      "experience.accountant.description": "J'ai participé aux activités comptables et administratives de l'école, notamment au suivi des frais scolaires, des soldes impayés et à la gestion des informations avec Excel.",
      "experience.role.internship": "Stagiaire en design graphique",
      "experience.internship.description": "J'ai créé et retouché des créations graphiques à l'aide d'Adobe Photoshop, Illustrator et InDesign. J'ai appliqué les principes du design visuel pour produire des supports clairs et attrayants.",
      "experience.period.current": "EN COURS",
      "experience.role.education": "Licence en technologies de l'information",
      "experience.education.description": "Je développe des connaissances fondamentales et des compétences pratiques dans différents domaines des technologies de l'information.",
      "experience.journey.link": "En savoir plus sur mon parcours",
      "contact.eyebrow": "06 / ENGAGEONS LA CONVERSATION",
      "contact.title.first": "Les beaux projets commencent",
      "contact.title.second": "par une conversation.",
      "contact.intro": "Vous avez un projet, une opportunité, une idée ou une expérience à partager ? Je serais ravi d'échanger avec vous.",
      "contact.button": "Me contacter",

      "contact.form.title": "Envoyez-moi un message",
      "contact.form.intro": "Dites-moi brièvement ce que vous souhaitez partager.",
      "contact.form.name": "Votre nom",
      "contact.form.name.placeholder": "Saisissez votre nom",
      "contact.form.email": "Adresse e-mail",
      "contact.form.email.placeholder": "vous@example.com",
      "contact.form.topic": "De quoi souhaitez-vous discuter ?",
      "contact.form.topic.placeholder": "Choisissez un type de demande",
      "contact.form.topic.software": "Développement logiciel",
      "contact.form.topic.support": "Assistance informatique / cybersécurité",
      "contact.form.topic.partnership": "Partenariat avec Kwanda Technologies",
      "contact.form.topic.general": "Demande générale",
      "contact.form.message": "Votre message",
      "contact.form.message.placeholder": "Écrivez votre message ici...",
      "contact.form.submit": "Envoyer le message",
      "contact.direct.title": "Vous préférez un autre moyen ?",
      "contact.direct.intro": "Vous pouvez également me contacter directement par ces moyens.",
      "contact.status.sending": "Envoi de votre message...",
      "contact.status.success": "Merci ! Votre message a été envoyé.",
      "contact.status.error.prefix": "Désolé, votre message n'a pas pu être envoyé. Réessayez ou ",
      "contact.status.error.link": "contactez-moi directement par e-mail.",
      "footer.eyebrow": "MERCI DE VOTRE VISITE",
      "footer.headline.first": "Restez curieux.",
      "footer.headline.second": "Continuez à créer.",
      "footer.intro": "Un travail en évolution — tout comme la personne qui le construit.",
      "footer.cta": "Retour en haut ↑",
      "footer.descriptor": "ÉTUDIANT EN IT · FONDATEUR",
      "footer.description": "Explorer la technologie, développer des compétences pratiques et créer des solutions utiles.",
      "footer.explore": "EXPLORER",
      "footer.nav.about": "À propos",
      "footer.nav.focus": "Domaines d'intérêt",
      "footer.nav.projects": "Projets",
      "footer.nav.experience": "Expérience",
      "footer.nav.community": "Communauté",
      "footer.connect": "CONTACT",
      "footer.link.email": "E-mail",
      "footer.copyright": "Tous droits réservés.",
      "footer.signature": "Conçu avec intention. Réalisé avec curiosité.",
      "project.eyebrow": "03 / PROJETS SÉLECTIONNÉS",
      "project.title.first": "Des idées qui deviennent",
      "project.title.second": "des solutions concrètes.",
      "project.visual.label": "PROJET À LA UNE / 01",
      "project.visual.caption": "Une technologie conçue pour répondre aux besoins des établissements scolaires.",
      "project.category": "EDTECH / PLATEFORME SAAS",
      "project.description.primary": "Une plateforme de gestion scolaire que je développe au sein de Kwanda Technologies, afin d'aider les établissements à mieux organiser leurs activités académiques et administratives.",
      "project.description.technical": "Ce projet explore une architecture multi-établissements, la gestion des accès selon les rôles, les dossiers des élèves, les processus académiques et la gestion financière.",
      "project.link": "Découvrir KWANDA Schools",
      "project.more.caption": "Un projet à la fois. Une leçon à la fois.",
      "project.more.link": "Voir tous les projets"
    }
  };

  const supportedLanguages = Object.keys(translations);

  // ---------------------------------------------------
  // ELEMENTS AND ENGLISH FALLBACKS
  // ---------------------------------------------------

  const languageButtons = document.querySelectorAll(
    ".language-switcher__button[data-lang]"
  );

  const translatableElements = document.querySelectorAll(
    "[data-i18n]"
  );

  // Preserve the original English text for reliable fallback.
  const englishText = new Map();

  translatableElements.forEach((element) => {
    englishText.set(
      element,
      element.textContent
    );
  });

  // ---------------------------------------------------

  const translatablePlaceholders = document.querySelectorAll(
    "[data-i18n-placeholder]"
  );

  // Preserve original English placeholders independently.
  const englishPlaceholders = new Map();

  translatablePlaceholders.forEach((element) => {
    englishPlaceholders.set(
      element,
      element.getAttribute("placeholder") || ""
    );
  });
  // LANGUAGE PREFERENCE
  // ---------------------------------------------------

  const getSavedLanguage = () => {
    try {
      const savedLanguage = localStorage.getItem(STORAGE_KEY);

      return supportedLanguages.includes(savedLanguage)
        ? savedLanguage
        : "en";
    } catch (error) {
      return "en";
    }
  };

  // ---------------------------------------------------
  // APPLY LANGUAGE
  // ---------------------------------------------------

  const applyLanguage = (language, savePreference = false) => {
    if (!supportedLanguages.includes(language)) {
      return;
    }

    document.documentElement.lang = language;

    translatableElements.forEach((element) => {
      const key = element.dataset.i18n;

      const translatedText =
        translations[language][key] ??
        englishText.get(element) ??
        "";

      element.textContent = translatedText;
    });

    translatablePlaceholders.forEach((element) => {
      const key = element.dataset.i18nPlaceholder;

      const translatedPlaceholder =
        translations[language][key] ??
        englishPlaceholders.get(element) ??
        "";

      element.setAttribute("placeholder", translatedPlaceholder);
    });
    languageButtons.forEach((button) => {
      const isActive = button.dataset.lang === language;

      button.setAttribute(
        "aria-pressed",
        String(isActive)
      );
    });

    if (savePreference) {
      try {
        localStorage.setItem(STORAGE_KEY, language);
      } catch (error) {
        // Language switching still works if storage is unavailable.
      }
    }
  };

  // ---------------------------------------------------
  // LANGUAGE BUTTON EVENTS
  // ---------------------------------------------------

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      applyLanguage(button.dataset.lang, true);
    });
  });

  // ---------------------------------------------------
  // INITIALIZE
  // ---------------------------------------------------

  applyLanguage(getSavedLanguage());

})();