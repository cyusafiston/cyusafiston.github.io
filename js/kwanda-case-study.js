
(() => {
  "use strict";

  const STORAGE_KEY = "cyusa-portfolio-language";

  const translations = {
    en: {
      "skip": "Skip to main content",
      "nav.home": "Portfolio",
      "nav.projects": "Projects",
      "nav.contact": "Let's Connect",

      "hero.eyebrow": "A KWANDA TECHNOLOGIES PROJECT",
      "hero.index": "CASE STUDY / 001",
      "hero.title": "Schools.",
      "hero.intro": "A school management platform in development, designed to bring academic and administrative operations into one organised digital space.",
      "hero.cta": "Explore the project",
      "hero.visual.caption": "Technology with a purpose.",

      "snapshot.type.label": "PROJECT TYPE",
      "snapshot.type.value": "School Management SaaS",
      "snapshot.status.label": "STATUS",
      "snapshot.status.value": "Under active development",
      "snapshot.role.label": "ROLE",
      "snapshot.role.value": "Founder & Developer",
      "snapshot.focus.label": "CORE FOCUS",
      "snapshot.focus.value": "Academic & administrative workflows",

      "overview.eyebrow": "01 / THE PROJECT",
      "overview.title": "A more organised way to manage school operations.",
      "overview.paragraph1": "KWANDA Schools is a multi-tenant school management SaaS being developed under Kwanda Technologies. Its goal is to help schools organise important academic and administrative activities through a central digital platform.",
      "overview.paragraph2": "Rather than treating every school as part of one shared workspace, the platform is designed around separate school environments, with controlled access for each institution and its authorised users.",
      "overview.paragraph3": "The project is being developed incrementally, with attention to practical workflows, data separation and reliable financial records.",

      "problem.eyebrow": "02 / THE CHALLENGE",
      "problem.title": "Bringing everyday school administration together.",
      "problem.intro": "School operations involve connected responsibilities. Information becomes harder to coordinate when important records and processes are spread across disconnected workflows.",
      "problem.card1.title": "Fragmented records",
      "problem.card1.text": "Student, staff and academic information needs a consistent, organised place to be managed.",
      "problem.card2.title": "Connected responsibilities",
      "problem.card2.text": "Administrators, teachers, accountants and students need access to the information relevant to their roles.",
      "problem.card3.title": "Reliable financial records",
      "problem.card3.text": "Fee records, balances and financial activity require careful handling and clear accountability.",

      "architecture.eyebrow": "03 / PLATFORM STRUCTURE",
      "architecture.title": "One platform. Separate school environments.",
      "architecture.intro": "The multi-tenant architecture is designed to support multiple schools while keeping each institution's workspace and records logically separated.",
      "architecture.platform.label": "PLATFORM LEVEL",
      "architecture.platform.title": "Platform Operator",
      "architecture.platform.text": "Reviews school registrations and controls school approval and account status.",
      "architecture.school.label": "SCHOOL ENVIRONMENT",
      "architecture.school.title": "School A",
      "architecture.school.text": "Its own authorised users, academic records and administrative workflows.",
      "architecture.school2.title": "School B",
      "architecture.school2.text": "A separate school workspace with its own membership and records.",
      "architecture.note": "Conceptual illustration of the multi-tenant structure, not a live system diagram.",

      "portals.eyebrow": "04 / USER EXPERIENCES",
      "portals.title": "Purposeful access for different responsibilities.",
      "portals.intro": "The platform includes role-based portals so users can work within the responsibilities assigned to them.",
      "portals.operator.title": "Platform Operator",
      "portals.operator.text": "Oversees school registration, approval and platform-level status.",
      "portals.admin.title": "School Administrator",
      "portals.admin.text": "Manages school information, memberships and academic organisation.",
      "portals.accountant.title": "Accountant",
      "portals.accountant.text": "Works with fee records, balances and school financial workflows.",
      "portals.teacher.title": "Teacher",
      "portals.teacher.text": "Accesses teaching-related classes, grades, attendance and homework.",
      "portals.student.title": "Student",
      "portals.student.text": "Accesses the student-facing school experience and relevant information.",

      "features.eyebrow": "05 / FUNCTIONAL AREAS",
      "features.title": "Supporting the school day, from records to results.",
      "features.intro": "The system brings together several connected areas of school administration and academic management.",
      "features.students.title": "Student & staff records",
      "features.students.text": "Organised student and staff information, school membership and registration workflows.",
      "features.academic.title": "Academic organisation",
      "features.academic.text": "Academic years, terms, classes, streams and student progression.",
      "features.assessment.title": "Assessment & attendance",
      "features.assessment.text": "Grade recording, continuous assessment, examinations and attendance.",
      "features.finance.title": "School finance",
      "features.finance.text": "Fee records, outstanding balances and financial workflows designed with integrity in mind.",
      "features.communication.title": "School communication",
      "features.communication.text": "Notices and homework workflows that support communication between school users.",

      "technology.eyebrow": "06 / TECHNOLOGY",
      "technology.title": "Built with a practical web technology stack.",
      "technology.intro": "KWANDA Schools is built with Python and Django, supported by web technologies and a relational database.",
      "technology.python": "Application programming",
      "technology.django": "Web framework and application structure",
      "technology.postgres": "Relational database",
      "technology.html": "Interface structure and presentation",
      "technology.js": "Interactive browser behaviour",

      "quality.eyebrow": "07 / ENGINEERING PRIORITIES",
      "quality.title": "Trust is part of the architecture.",
      "quality.intro": "A school platform handles information and workflows that matter. Development therefore gives attention to boundaries, permissions and the reliability of records.",
      "quality.item1": "Tenant isolation between school environments.",
      "quality.item2": "Role-based access and school membership controls.",
      "quality.item3": "Careful handling of financial records and balances.",
      "quality.item4": "Testing of important workflows and security boundaries.",
      "quality.item5": "Preservation of school records and historical information.",

      "journey.eyebrow": "08 / DEVELOPMENT JOURNEY",
      "journey.title": "Built incrementally. Improved through testing.",
      "journey.intro": "The project continues to evolve through implementation, verification and focused improvements.",
      "journey.step1.title": "Foundation",
      "journey.step1.text": "Establishing the Django application, school structure, membership model and role-based access.",
      "journey.step2.title": "Core workflows",
      "journey.step2.text": "Developing school administration, academic management, finance and user-facing portal workflows.",
      "journey.step3.title": "Verification & refinement",
      "journey.step3.text": "Testing key behaviour, strengthening data boundaries and improving the user experience.",

      "status.eyebrow": "09 / WHERE IT STANDS",
      "status.title": "A product in progress, with more to build.",
      "status.text": "KWANDA Schools is under active development. The platform has working school and user workflows, while further refinement, testing and product development remain ongoing.",
      "status.note": "This case study describes the development project; it is not a claim that the product is fully launched or commercially deployed.",

      "evidence.eyebrow": "10 / SYSTEM EVIDENCE",
      "evidence.title": "The system in practice.",
      "evidence.intro": "A selection of real interface screenshots showing the platform's administrative, academic and financial workflows.",
      "evidence.item1.title": "Platform Operator Dashboard",
      "evidence.item2.title": "School Administrator Dashboard",
      "evidence.item3.title": "Student Records Management",
      "evidence.item4.title": "Academic Management",
      "evidence.item5.title": "Examinations and Marks",
      "evidence.item6.title": "Finance and Fee Management",


      "gallery.eyebrow": "10 / INSIDE THE PLATFORM",
      "gallery.title": "The system in practice.",
      "gallery.intro": "A selection of real interface screenshots showing the platform's administrative, academic and financial workflows.",
      "gallery.item1": "Platform Operator Dashboard",
      "gallery.item2": "School Administrator Dashboard",
      "gallery.item3": "Student Records Management",
      "gallery.item4": "Academic Management",
      "gallery.item5": "Examinations and Marks",
      "gallery.item6": "Finance and Fee Management",
      "gallery.note": "Interface screenshots from the development environment. The platform remains under active development.",

      "lightbox.description": "Enlarged view of a KWANDA Schools interface screenshot.",

      "founder.contribution": "My work has included shaping the multi-tenant application structure, implementing role-based access, and developing student records, academic management and financial workflows. I also work on testing important behaviour, reviewing security boundaries and refining the platform as development progresses.",
      "founder.approach": "This project is both a practical software development effort and an important part of my learning journey: understanding problems, building solutions, checking how they behave and improving them through continuous practice.",


      "lightbox.title": "KWANDA Schools — System evidence",

      "founder.eyebrow": "FOUNDER & ENGINEERING CONTRIBUTION",
      "founder.title": "Turning a practical problem into a working platform.",
      "founder.text": "I'm Cyusa Eddy Fiston, an Information Technology student and founder of Kwanda Technologies. I lead the development of KWANDA Schools, turning the needs of school administration into a practical software project.",
      "founder.contribution.title": "My contribution",
      "founder.contribution.text": "My hands-on work includes shaping the Django application and its multi-tenant structure, implementing role-based access, and developing student-record, academic and finance workflows. I also test important behaviours and refine the platform as it evolves.",
      "founder.learning.title": "What the project is teaching me",
      "founder.learning.text": "Building KWANDA Schools has given me practical experience in backend development, data organisation, access control, testing and improving a product through iteration.",
      "founder.cta": "More about me",

      "footer.eyebrow": "KWANDA TECHNOLOGIES",
      "footer.line1": "Building with purpose.",
      "footer.line2": "Growing through practice.",
      "footer.back": "Back to portfolio",
      "footer.signature": "Designed with intention. Built with curiosity."
    },

    rw: {
      "skip": "Jya ku bice by'ingenzi",
      "nav.home": "Urubuga rwanjye",
      "nav.projects": "Imishinga",
      "nav.contact": "Tuvugane",

      "hero.eyebrow": "UMUSHINGA WA KWANDA TECHNOLOGIES",
      "hero.index": "INYANDIKO Y'UMUSHINGA / 001",
      "hero.title": "Amashuri.",
      "hero.intro": "Sisitemu yo gucunga amashuri ikiri gutegurwa, igamije guhuza imirimo y'amasomo n'ubuyobozi bw'ishuri mu buryo bw'ikoranabuhanga buteguye neza.",
      "hero.cta": "Menya byinshi kuri uyu mushinga",
      "hero.visual.caption": "Ikoranabuhanga rifite intego.",

      "snapshot.type.label": "UBWOKO BW'UMUSHINGA",
      "snapshot.type.value": "Sisitemu yo gucunga amashuri",
      "snapshot.status.label": "IMITERERE",
      "snapshot.status.value": "Uracyatezwa imbere",
      "snapshot.role.label": "INSHINGANO",
      "snapshot.role.value": "Uwashinze akaba n'umukozi w'umushinga",
      "snapshot.focus.label": "IBYO WIBANDAHO",
      "snapshot.focus.value": "Imicungire y'amasomo n'ubuyobozi",

      "overview.eyebrow": "01 / UMUSHINGA",
      "overview.title": "Uburyo bwiza bwo gucunga ibikorwa by'ishuri.",
      "overview.paragraph1": "KWANDA Schools ni sisitemu yo gucunga amashuri ikorerwa kuri internet, iri gutezwa imbere na Kwanda Technologies. Igamije gufasha amashuri gutunganya ibikorwa by'amasomo n'ubuyobozi hifashishijwe urubuga rumwe rw'ikoranabuhanga.",
      "overview.paragraph2": "Aho gushyira amashuri yose mu mwanya umwe usangiwe, sisitemu iteganya ko buri shuri rigira ahantu harigenewe, kandi buri muntu akabona amakuru yemerewe hakurikijwe inshingano ze.",
      "overview.paragraph3": "Uyu mushinga urimo kubakwa mu byiciro, hibandwa ku mikorere ifatika, kurinda amakuru ya buri shuri no kubika neza amakuru y'imari.",

      "problem.eyebrow": "02 / IKIBAZO",
      "problem.title": "Guhuza imirimo ya buri munsi y'ishuri.",
      "problem.intro": "Imikorere y'ishuri igizwe n'inshingano nyinshi zifitanye isano. Guhuza amakuru biragorana iyo inyandiko n'imikorere by'ingenzi biri mu buryo butandukanye.",
      "problem.card1.title": "Amakuru atatanye",
      "problem.card1.text": "Amakuru y'abanyeshuri, abakozi n'amasomo akeneye kubikwa no gucungwa ahantu hamwe hateguwe neza.",
      "problem.card2.title": "Inshingano zifitanye isano",
      "problem.card2.text": "Abayobozi, abarimu, abashinzwe ibaruramari n'abanyeshuri bakeneye kubona amakuru ajyanye n'inshingano zabo.",
      "problem.card3.title": "Amakuru y'imari yizewe",
      "problem.card3.text": "Amakuru y'amafaranga y'ishuri, imyenda n'ibindi bikorwa by'imari bisaba kwitonderwa no kubazwa inshingano.",

      "architecture.eyebrow": "03 / IMITERERE YA SISITEMU",
      "architecture.title": "Urubuga rumwe. Amashuri afite imyanya yihariye.",
      "architecture.intro": "Imiterere ya sisitemu igamije kwakira amashuri menshi, buri shuri rikagira amakuru n'aho rikorera bitandukanye n'ayandi.",
      "architecture.platform.label": "URWEGO RW'URUBUGA",
      "architecture.platform.title": "Umuyobozi wa Platform",
      "architecture.platform.text": "Asuzuma ubusabe bw'amashuri kandi agenzura iyemezwa ryayo n'imiterere ya konti zayo.",
      "architecture.school.label": "AHO ISHURI RIKORERA",
      "architecture.school.title": "Ishuri A",
      "architecture.school.text": "Rifite abakoresha baryemerewe, amakuru y'amasomo n'imikorere y'ubuyobozi byaryo.",
      "architecture.school2.title": "Ishuri B",
      "architecture.school2.text": "Ahandi hantu hihariye h'ishuri, rifite abanyamuryango n'amakuru byaryo.",
      "architecture.note": "Ishusho isobanura igitekerezo cy'imiterere ya sisitemu; si igishushanyo cya sisitemu iri gukora ako kanya.",

      "portals.eyebrow": "04 / AHO ABAKORESHA BAKORERA",
      "portals.title": "Buri wese ahabwa uburenganzira bujyanye n'inshingano ze.",
      "portals.intro": "Urubuga rugizwe n'ibice bitandukanye hashingiwe ku nshingano, kugira ngo buri wese akore ibyo yemerewe.",
      "portals.operator.title": "Umuyobozi wa Platform",
      "portals.operator.text": "Agenzura iyandikwa ry'amashuri, iyemezwa ryayo n'imiterere yayo ku rwego rwa platform.",
      "portals.admin.title": "Umuyobozi w'Ishuri",
      "portals.admin.text": "Acunga amakuru y'ishuri, abanyamuryango n'imitunganyirize y'amasomo.",
      "portals.accountant.title": "Umucungamutungo",
      "portals.accountant.text": "Acunga amakuru y'amafaranga y'ishuri, imyenda n'ibikorwa by'imari.",
      "portals.teacher.title": "Umwarimu",
      "portals.teacher.text": "Agera ku mashuri yigishamo, amanota, ubwitabire n'imikoro.",
      "portals.student.title": "Umunyeshuri",
      "portals.student.text": "Agera ku gice cyagenewe abanyeshuri n'amakuru abareba.",

      "features.eyebrow": "05 / IBICE BY'IMIKORERE",
      "features.title": "Gufasha ishuri kuva ku makuru kugeza ku bisubizo.",
      "features.intro": "Sisitemu ihuza ibikorwa bitandukanye by'ubuyobozi bw'ishuri n'imicungire y'amasomo.",
      "features.students.title": "Amakuru y'abanyeshuri n'abakozi",
      "features.students.text": "Amakuru ateguye neza y'abanyeshuri n'abakozi, abanyamuryango b'ishuri n'iyandikwa ryabo.",
      "features.academic.title": "Imitunganyirize y'amasomo",
      "features.academic.text": "Imyaka y'amashuri, igihembwe, ibyiciro, amashami n'izamurwa ry'abanyeshuri.",
      "features.assessment.title": "Ibizamini n'ubwitabire",
      "features.assessment.text": "Kwandika amanota, isuzuma rikorwa mu gihembwe, ibizamini n'ubwitabire.",
      "features.finance.title": "Imari y'ishuri",
      "features.finance.text": "Amakuru y'amafaranga y'ishuri, imyenda n'imikorere y'imari ishingiye ku bunyangamugayo.",
      "features.communication.title": "Itumanaho ry'ishuri",
      "features.communication.text": "Amatangazo n'imikoro bifasha abakoresha ishuri guhererekanya amakuru.",

      "technology.eyebrow": "06 / IKORANABUHANGA",
      "technology.title": "Yubatswe hifashishijwe ikoranabuhanga rikoreshwa mu mbuga za internet.",
      "technology.intro": "KWANDA Schools yubatswe hifashishijwe Python na Django, hamwe n'ikoranabuhanga ry'urubuga n'ububiko bw'amakuru.",
      "technology.python": "Gukora porogaramu",
      "technology.django": "Uburyo bwo kubaka porogaramu zo kuri internet",
      "technology.postgres": "Ububiko bw'amakuru",
      "technology.html": "Imiterere n'uko urubuga rugaragara",
      "technology.js": "Imikorere y'urubuga ku ruhande rw'ukoresha",

      "quality.eyebrow": "07 / IBY'INGENZI MU KUBAKA SISITEMU",
      "quality.title": "Umutekano ni igice cy'imiterere ya sisitemu.",
      "quality.intro": "Sisitemu y'ishuri icunga amakuru n'imikorere bifite agaciro. Ni yo mpamvu twita ku mbibi z'amakuru, uburenganzira n'ubwizerwe bw'inyandiko.",
      "quality.item1": "Gutandukanya amakuru y'amashuri atandukanye.",
      "quality.item2": "Uburenganzira bushingiye ku nshingano n'abanyamuryango b'ishuri.",
      "quality.item3": "Gucunga neza amakuru y'imari n'imyenda.",
      "quality.item4": "Gupima imikorere y'ingenzi n'imbibi z'umutekano.",
      "quality.item5": "Kubungabunga amakuru y'ishuri n'amateka yayo.",

      "journey.eyebrow": "08 / URUGENDO RW'UMUSHINGA",
      "journey.title": "Kubaka mu byiciro. Kunoza binyuze mu bipimo.",
      "journey.intro": "Umushinga ukomeza gutera imbere binyuze mu kubaka, kugenzura no kunoza ibice by'ingenzi.",
      "journey.step1.title": "Urufatiro",
      "journey.step1.text": "Gushyiraho porogaramu ya Django, imiterere y'ishuri, abanyamuryango n'uburenganzira bushingiye ku nshingano.",
      "journey.step2.title": "Imikorere y'ingenzi",
      "journey.step2.text": "Kubaka imicungire y'ishuri, amasomo, imari n'ibice bitandukanye by'abakoresha.",
      "journey.step3.title": "Kugenzura no kunoza",
      "journey.step3.text": "Gupima imikorere y'ingenzi, gukomeza kurinda amakuru no kunoza uko abantu bakoresha sisitemu.",

      "status.eyebrow": "09 / AHO UMUSHINGA UGEZE",
      "status.title": "Umushinga uracyubakwa kandi hari ibindi byo kunoza.",
      "status.text": "KWANDA Schools iracyatezwa imbere. Ifite imikorere y'ishuri n'abakoresha iri gukora, ariko kunoza, gupima no kongeramo ibindi biracyakomeje.",
      "status.note": "Iyi nyandiko isobanura umushinga uri kubakwa; ntivuga ko watangijwe burundu cyangwa ko watangiye gukorera ku isoko.",

      "evidence.eyebrow": "10 / IBIMENYETSO BYA SISITEMU",
      "evidence.title": "Dore uko sisitemu ikora.",
      "evidence.intro": "Amashusho yafashwe muri sisitemu agaragaza imikorere y'ubuyobozi, amasomo n'imari.",
      "evidence.item1.title": "Urubuga rw'Umuyobozi wa Platform",
      "evidence.item2.title": "Urubuga rw'Umuyobozi w'Ishuri",
      "evidence.item3.title": "Imicungire y'Amakuru y'Abanyeshuri",
      "evidence.item4.title": "Imicungire y'Amasomo",
      "evidence.item5.title": "Ibizamini n'Amanota",
      "evidence.item6.title": "Imicungire y'Imari n'amafaranga y'Ishuri",

            "gallery.eyebrow": "10 / IMBERE MURI SISITEMU",
      "gallery.title": "Uko sisitemu ikora mu bikorwa.",
      "gallery.intro": "Amashusho nyakuri agaragaza imikorere y'ubuyobozi, amasomo n'imari muri uru rubuga.",
      "gallery.item1": "Imbonerahamwe y'Umuyobozi wa Platform",
      "gallery.item2": "Imbonerahamwe y'Umuyobozi w'Ishuri",
      "gallery.item3": "Imicungire y'Amakuru y'Abanyeshuri",
      "gallery.item4": "Imicungire y'Amasomo",
      "gallery.item5": "Ibizamini n'Amanota",
      "gallery.item6": "Imicungire y'Imari n'Amafaranga y'Ishuri",
      "gallery.note": "Aya mashusho yafatiwe muri sisitemu iri gutezwa imbere. KWANDA Schools iracyakorwa.",

      "lightbox.description": "Ishusho yaguwe y'urubuga rwa KWANDA Schools.",

      "founder.contribution": "Mu byo nakoze harimo gutegura imiterere ya porogaramu yakira amashuri menshi atandukanye, gushyiraho uburenganzira bushingiye ku nshingano, no guteza imbere imicungire y'amakuru y'abanyeshuri, amasomo n'imari. Nanagerageza imikorere y'ingenzi, ngasuzuma umutekano w'uburyo amashuri atandukanywa, kandi nkomeza kunoza sisitemu uko iterambere rikomeza.",
      "founder.approach": "Uyu mushinga ni igikorwa gifatika cyo guteza imbere porogaramu, unamfasha gukura mu bumenyi: gusobanukirwa ibibazo, kubaka ibisubizo, kugenzura uko bikora no kubinoza binyuze mu myitozo ihoraho.",

      "lightbox.title": "KWANDA Schools — Amashusho ya sisitemu",

      "founder.eyebrow": "UWASHINZE UYU MUSHINGA KANDI AKAWUBAKA",
      "founder.title": "Guhindura ikibazo gifatika igisubizo cy'ikoranabuhanga.",
      "founder.text": "Ndi Cyusa Eddy Fiston, umunyeshuri w'ikoranabuhanga akaba n'uwashinze Kwanda Technologies. Ni njye uyobora iterambere rya KWANDA Schools, mpindura ibikenewe mu micungire y'amashuri umushinga wa porogaramu ufatika.",
      "founder.contribution.title": "Uruhare rwanjye",
      "founder.contribution.text": "Mu byo nkora harimo kubaka porogaramu ya Django n'imiterere yayo itandukanya amashuri, gushyiraho uburenganzira bushingiye ku nshingano, no guteza imbere imikorere ijyanye n'amakuru y'abanyeshuri, amasomo n'imari. Nanagerageza imikorere y'ingenzi kandi nkomeza kunoza sisitemu uko igenda itera imbere.",
      "founder.learning.title": "Ibyo uyu mushinga unyigisha",
      "founder.learning.text": "Kubaka KWANDA Schools byampaye ubumenyi ngiro mu kubaka porogaramu zikorerwa kuri server, gutunganya amakuru, kugenzura uburenganzira, kugerageza imikorere no kunoza igicuruzwa mu byiciro.",
      "founder.cta": "Menya ibindi kuri njye",

      "footer.eyebrow": "KWANDA TECHNOLOGIES",
      "footer.line1": "Kubaka dufite intego.",
      "footer.line2": "Gukura binyuze mu bikorwa.",
      "footer.back": "Subira ku rubuga rwanjye",
      "footer.signature": "Byateguwe neza. Byubatswe mu matsiko yo kumenya."
    },

    fr: {
      "skip": "Aller au contenu principal",
      "nav.home": "Portfolio",
      "nav.projects": "Projets",
      "nav.contact": "Me contacter",

      "hero.eyebrow": "UN PROJET DE KWANDA TECHNOLOGIES",
      "hero.index": "ÉTUDE DE CAS / 001",
      "hero.title": "Écoles.",
      "hero.intro": "Une plateforme de gestion scolaire en cours de développement, conçue pour réunir les activités pédagogiques et administratives dans un espace numérique organisé.",
      "hero.cta": "Découvrir le projet",
      "hero.visual.caption": "La technologie au service d'un objectif.",

      "snapshot.type.label": "TYPE DE PROJET",
      "snapshot.type.value": "SaaS de gestion scolaire",
      "snapshot.status.label": "STATUT",
      "snapshot.status.value": "En cours de développement",
      "snapshot.role.label": "RÔLE",
      "snapshot.role.value": "Fondateur et développeur",
      "snapshot.focus.label": "DOMAINE PRINCIPAL",
      "snapshot.focus.value": "Gestion pédagogique et administrative",

      "overview.eyebrow": "01 / LE PROJET",
      "overview.title": "Une gestion scolaire plus organisée.",
      "overview.paragraph1": "KWANDA Schools est une plateforme SaaS multi-établissements de gestion scolaire développée par Kwanda Technologies. Son objectif est d'aider les écoles à organiser leurs activités pédagogiques et administratives au sein d'une plateforme numérique centralisée.",
      "overview.paragraph2": "Au lieu de regrouper toutes les écoles dans un espace partagé, la plateforme est conçue avec des environnements distincts pour chaque établissement et des accès contrôlés pour ses utilisateurs autorisés.",
      "overview.paragraph3": "Le projet avance progressivement, avec une attention particulière portée aux processus pratiques, à la séparation des données et à la fiabilité des dossiers financiers.",

      "problem.eyebrow": "02 / LE DÉFI",
      "problem.title": "Réunir les activités quotidiennes de l'école.",
      "problem.intro": "La gestion scolaire implique plusieurs responsabilités liées. La coordination devient plus difficile lorsque les dossiers et les processus importants sont dispersés entre différents outils.",
      "problem.card1.title": "Dossiers dispersés",
      "problem.card1.text": "Les informations des élèves, du personnel et des activités pédagogiques doivent être gérées dans un espace cohérent et organisé.",
      "problem.card2.title": "Des responsabilités liées",
      "problem.card2.text": "Les administrateurs, enseignants, comptables et élèves ont besoin d'accéder aux informations correspondant à leurs rôles.",
      "problem.card3.title": "Des dossiers financiers fiables",
      "problem.card3.text": "Les frais scolaires, les soldes et les opérations financières nécessitent une gestion rigoureuse et une responsabilité claire.",

      "architecture.eyebrow": "03 / STRUCTURE DE LA PLATEFORME",
      "architecture.title": "Une plateforme. Des espaces scolaires séparés.",
      "architecture.intro": "L'architecture multi-tenant est conçue pour accueillir plusieurs écoles tout en séparant logiquement l'espace de travail et les dossiers de chaque établissement.",
      "architecture.platform.label": "NIVEAU PLATEFORME",
      "architecture.platform.title": "Opérateur de la plateforme",
      "architecture.platform.text": "Examine les inscriptions des écoles et contrôle leur approbation ainsi que le statut de leurs comptes.",
      "architecture.school.label": "ENVIRONNEMENT SCOLAIRE",
      "architecture.school.title": "École A",
      "architecture.school.text": "Ses propres utilisateurs autorisés, dossiers pédagogiques et processus administratifs.",
      "architecture.school2.title": "École B",
      "architecture.school2.text": "Un espace scolaire distinct avec ses propres membres et dossiers.",
      "architecture.note": "Illustration conceptuelle de la structure multi-tenant, et non un schéma du système en temps réel.",

      "portals.eyebrow": "04 / EXPÉRIENCE UTILISATEUR",
      "portals.title": "Des accès adaptés à chaque responsabilité.",
      "portals.intro": "La plateforme comprend des portails basés sur les rôles afin que chaque utilisateur puisse agir dans le cadre de ses responsabilités.",
      "portals.operator.title": "Opérateur de la plateforme",
      "portals.operator.text": "Supervise l'inscription des écoles, leur approbation et leur statut au niveau de la plateforme.",
      "portals.admin.title": "Administrateur scolaire",
      "portals.admin.text": "Gère les informations de l'école, les membres et l'organisation pédagogique.",
      "portals.accountant.title": "Comptable",
      "portals.accountant.text": "Gère les frais scolaires, les soldes et les opérations financières de l'établissement.",
      "portals.teacher.title": "Enseignant",
      "portals.teacher.text": "Accède aux classes, notes, présences et devoirs liés à l'enseignement.",
      "portals.student.title": "Élève",
      "portals.student.text": "Accède à l'espace destiné aux élèves et aux informations qui les concernent.",

      "features.eyebrow": "05 / FONCTIONNALITÉS",
      "features.title": "Accompagner la vie scolaire, des dossiers aux résultats.",
      "features.intro": "Le système réunit plusieurs domaines liés à l'administration scolaire et à la gestion pédagogique.",
      "features.students.title": "Dossiers des élèves et du personnel",
      "features.students.text": "Informations organisées sur les élèves et le personnel, adhésions scolaires et processus d'inscription.",
      "features.academic.title": "Organisation pédagogique",
      "features.academic.text": "Années scolaires, trimestres, classes, sections et progression des élèves.",
      "features.assessment.title": "Évaluations et présences",
      "features.assessment.text": "Saisie des notes, évaluations continues, examens et suivi des présences.",
      "features.finance.title": "Finances scolaires",
      "features.finance.text": "Dossiers des frais scolaires, soldes impayés et processus financiers conçus avec rigueur.",
      "features.communication.title": "Communication scolaire",
      "features.communication.text": "Annonces et devoirs facilitant la communication entre les utilisateurs de l'école.",

      "technology.eyebrow": "06 / TECHNOLOGIES",
      "technology.title": "Une pile technologique web pratique.",
      "technology.intro": "KWANDA Schools est développé avec Python et Django, complétés par des technologies web et une base de données relationnelle.",
      "technology.python": "Programmation de l'application",
      "technology.django": "Framework web et structure de l'application",
      "technology.postgres": "Base de données relationnelle",
      "technology.html": "Structure et présentation de l'interface",
      "technology.js": "Interactions dans le navigateur",

      "quality.eyebrow": "07 / PRIORITÉS TECHNIQUES",
      "quality.title": "La confiance fait partie de l'architecture.",
      "quality.intro": "Une plateforme scolaire traite des informations et des processus importants. Le développement accorde donc une attention particulière aux limites d'accès, aux autorisations et à la fiabilité des dossiers.",
      "quality.item1": "Isolation des données entre les environnements scolaires.",
      "quality.item2": "Accès basé sur les rôles et contrôle des membres de chaque école.",
      "quality.item3": "Gestion rigoureuse des dossiers financiers et des soldes.",
      "quality.item4": "Tests des processus importants et des limites de sécurité.",
      "quality.item5": "Préservation des dossiers scolaires et de leur historique.",

      "journey.eyebrow": "08 / PARCOURS DE DÉVELOPPEMENT",
      "journey.title": "Construire progressivement. Améliorer grâce aux tests.",
      "journey.intro": "Le projet continue d'évoluer grâce à l'implémentation, à la vérification et à des améliorations ciblées.",
      "journey.step1.title": "Fondations",
      "journey.step1.text": "Mise en place de l'application Django, de la structure scolaire, du modèle des membres et des accès basés sur les rôles.",
      "journey.step2.title": "Processus essentiels",
      "journey.step2.text": "Développement de l'administration scolaire, de la gestion pédagogique, des finances et des portails utilisateurs.",
      "journey.step3.title": "Vérification et amélioration",
      "journey.step3.text": "Tests des fonctionnalités essentielles, renforcement de la séparation des données et amélioration de l'expérience utilisateur.",

      "status.eyebrow": "09 / ÉTAT ACTUEL",
      "status.title": "Un produit en cours de développement.",
      "status.text": "KWANDA Schools est en cours de développement actif. La plateforme dispose de processus scolaires et utilisateurs fonctionnels, tandis que les améliorations, les tests et le développement du produit se poursuivent.",
      "status.note": "Cette étude de cas présente un projet en développement ; elle ne prétend pas que le produit est entièrement lancé ou commercialement déployé.",

      "evidence.eyebrow": "10 / PREUVES DU SYSTÈME",
      "evidence.title": "Le système en pratique.",
      "evidence.intro": "Une sélection de véritables captures d'écran montrant les interfaces et les processus administratifs, pédagogiques et financiers de la plateforme.",
      "evidence.item1.title": "Tableau de bord de l'opérateur",
      "evidence.item2.title": "Tableau de bord de l'administrateur scolaire",
      "evidence.item3.title": "Gestion des dossiers des élèves",
      "evidence.item4.title": "Gestion pédagogique",
      "evidence.item5.title": "Examens et notes",
      "evidence.item6.title": "Gestion des finances et des frais scolaires",

            "gallery.eyebrow": "10 / AU CŒUR DE LA PLATEFORME",
      "gallery.title": "La plateforme en pratique.",
      "gallery.intro": "Une sélection de captures d'écran réelles présentant les processus administratifs, pédagogiques et financiers de la plateforme.",
      "gallery.item1": "Tableau de bord de l'opérateur",
      "gallery.item2": "Tableau de bord de l'administrateur scolaire",
      "gallery.item3": "Gestion des dossiers des élèves",
      "gallery.item4": "Gestion pédagogique",
      "gallery.item5": "Examens et notes",
      "gallery.item6": "Gestion des finances et des frais scolaires",
      "gallery.note": "Captures d'écran issues de l'environnement de développement. La plateforme est toujours en cours de développement.",

      "lightbox.description": "Vue agrandie d'une capture d'écran de KWANDA Schools.",

      "founder.contribution": "Mon travail a notamment porté sur la structure multi-établissements de l'application, la mise en place des accès selon les rôles, ainsi que le développement des processus liés aux dossiers des élèves, à la gestion pédagogique et aux finances. Je participe également aux tests des fonctionnalités importantes, à la vérification des limites de sécurité et à l'amélioration continue de la plateforme.",
      "founder.approach": "Ce projet est à la fois un travail concret de développement logiciel et une étape importante de mon apprentissage : comprendre les problèmes, construire des solutions, vérifier leur fonctionnement et les améliorer par une pratique continue.",

      "lightbox.title": "KWANDA Schools — Preuves du système",

      "founder.eyebrow": "FONDATEUR ET CONTRIBUTION TECHNIQUE",
      "founder.title": "Transformer un problème concret en une plateforme fonctionnelle.",
      "founder.text": "Je suis Cyusa Eddy Fiston, étudiant en technologies de l'information et fondateur de Kwanda Technologies. Je dirige le développement de KWANDA Schools en transformant les besoins de l'administration scolaire en un projet logiciel concret.",
      "founder.contribution.title": "Ma contribution",
      "founder.contribution.text": "Mon travail pratique comprend la conception de l'application Django et de sa structure multi-tenant, la mise en place des accès basés sur les rôles ainsi que le développement des processus liés aux dossiers des élèves, à la gestion pédagogique et aux finances. Je teste également les fonctionnalités importantes et améliore progressivement la plateforme.",
      "founder.learning.title": "Ce que ce projet m'apprend",
      "founder.learning.text": "La construction de KWANDA Schools m'apporte une expérience pratique en développement backend, organisation des données, contrôle des accès, tests et amélioration progressive d'un produit.",
      "founder.cta": "En savoir plus sur moi",

      "footer.eyebrow": "KWANDA TECHNOLOGIES",
      "footer.line1": "Construire avec un objectif.",
      "footer.line2": "Progresser par la pratique.",
      "footer.back": "Retour au portfolio",
      "footer.signature": "Conçu avec intention. Construit avec curiosité."
    }
  };

  const supportedLanguages = Object.keys(translations);
  const elements = document.querySelectorAll("[data-i18n]");
  const buttons = document.querySelectorAll(".language-switcher__button[data-lang]");

  const englishFallbacks = new Map();

  elements.forEach((element) => {
    englishFallbacks.set(element, element.textContent);
  });

  const getSavedLanguage = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return supportedLanguages.includes(saved) ? saved : "en";
    } catch (error) {
      return "en";
    }
  };

  const applyLanguage = (language, savePreference = false) => {
    if (!supportedLanguages.includes(language)) {
      return;
    }

    document.documentElement.lang = language;

    elements.forEach((element) => {
      const key = element.dataset.i18n;
      element.textContent =
        translations[language][key] ??
        englishFallbacks.get(element) ??
        "";
    });

    buttons.forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.lang === language)
      );
    });

    if (savePreference) {
      try {
        localStorage.setItem(STORAGE_KEY, language);
      } catch (error) {
        // Translation remains available if browser storage is disabled.
      }
    }
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      applyLanguage(button.dataset.lang, true);
    });
  });

  /* ===================================================
     SCREENSHOT LIGHTBOX
     =================================================== */

  const lightbox = document.getElementById("kwanda-lightbox");
  const lightboxImage = document.getElementById("kwanda-lightbox-image");
 const lightboxClose = lightbox?.querySelector("[data-gallery-close]");
  const galleryTriggers = document.querySelectorAll("[data-gallery-open]");

  let lastFocusedTrigger = null;

  if (lightbox && lightboxImage) {
    galleryTriggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const sourceImage = trigger.querySelector("img");

        if (!sourceImage) {
          return;
        }

        lastFocusedTrigger = trigger;

        lightboxImage.src = sourceImage.currentSrc || sourceImage.src;
        lightboxImage.alt = sourceImage.alt || "KWANDA Schools screenshot";

        if (typeof lightbox.showModal === "function") {
          lightbox.showModal();

          if (lightboxClose) {
            lightboxClose.focus();
          }
        }
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener("click", () => {
        lightbox.close();
      });
    }

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        lightbox.close();
      }
    });

    lightbox.addEventListener("close", () => {
      lightboxImage.removeAttribute("src");
      lightboxImage.alt = "";

      if (lastFocusedTrigger) {
        lastFocusedTrigger.focus();
        lastFocusedTrigger = null;
      }
    });
  }

  /* ===================================================
     FOOTER YEAR
     =================================================== */

  const year = document.getElementById("current-year");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  /* ===================================================
     INITIALISE LANGUAGE
     =================================================== */

  applyLanguage(getSavedLanguage());
})();
