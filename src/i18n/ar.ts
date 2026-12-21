// Arabic strings, keyed by the exact English text used in the site.
// Tool names, project names and brand names intentionally stay in English.
export const AR: Record<string, string> = {
  // ---- nav / generic
  "Home": "الرئيسية",
  "Work": "الأعمال",
  "Journal": "اليوميات",
  "Process": "المنهجية",
  "Say hi": "كلّمني",
  "Contact Me": "تواصل معي",
  "Download CV": "تحميل السيرة الذاتية",
  "Close": "إغلاق",

  // ---- hero
  "AI Automation Engineer | n8n & API Integrations": "مهندس أتمتة بالذكاء الاصطناعي | n8n وتكامل الـ APIs",
  "AI Automation Engineer | n8n Workflow Automation | API Integrations": "مهندس أتمتة بالذكاء الاصطناعي | أتمتة سير العمل بـ n8n | تكامل الـ APIs",
  "Engineering intelligent systems.": "أبني أنظمة ذكية.",
  "Beyond traditional automation.": "أبعد من الأتمتة التقليدية.",
  "Kafr El-Sheikh, Egypt": "كفر الشيخ، مصر",
  "Move the light": "حرّك الضوء",
  "Could not load": "تعذّر التحميل",
  "Refresh to try again": "حدّث الصفحة وحاول مرة أخرى",

  // ---- about
  "About me": "نبذة عني",
  "I'm Omar, an early-career AI engineer focused on intelligent automation, I build AI agents and custom automation systems that save hours and turn repetitive workflows into 24/7 operations.":
    "أنا عمر، مهندس ذكاء اصطناعي في بداية مسيرتي المهنية، أركّز على الأتمتة الذكية. أبني وكلاء ذكاء اصطناعي وأنظمة أتمتة مخصّصة توفّر ساعات من العمل وتحوّل المهام المتكررة إلى عمليات تعمل على مدار الساعة.",

  // ---- impact
  "By the numbers": "بالأرقام",
  "Proof points": "أرقام تثبت الكلام",
  "student registrations": "تسجيل طالب",
  "Student Booking Automation V1 ran in production with duplicate checks, seat limits, waiting lists and staff alerts. Delivered within 30 days.":
    "نظام حجز الطلاب (V1) اشتغل فعليًا مع فحص التكرار وحدود المقاعد وقوائم الانتظار وتنبيهات الموظفين. تم تسليمه خلال 30 يومًا.",
  "3rd": "الثالث",
  "among 60+ teams": "بين أكثر من 60 فريقًا",
  "NASA Space Apps team ASTROHEALTH (global-round qualifier, per the CV). Omar built the n8n automation layer; backend and UI were teammates' work.":
    "فريق ASTROHEALTH في NASA Space Apps (متأهل للجولة العالمية، حسب السيرة الذاتية). بنى عمر طبقة أتمتة n8n، أما الـ backend والواجهة فكانا من عمل زملاء الفريق.",
  "participants led": "مشارك تحت قيادتي",
  "Team lead during the DEPI AI Automation training track (Digital Egypt Pioneers Initiative). A training programme, not employment.":
    "قائد فريق في مسار تدريب أتمتة الذكاء الاصطناعي ضمن DEPI (مبادرة رواد مصر الرقمية). برنامج تدريبي وليس وظيفة.",
  "documented projects": "مشروع موثّق",
  "Public on GitHub, each with an importable workflow export, an architecture diagram and notes on setup and known limits.":
    "منشورة على GitHub، ولكل مشروع ملف workflow قابل للاستيراد ومخطط معماري وملاحظات عن الإعداد والقيود المعروفة.",

  // ---- works
  "Selected Work": "أعمال مختارة",
  "Featured *projects*": "أبرز *المشاريع*",
  "Six automation systems, each labelled honestly: deployed, team project, prototype or demo.":
    "ستة أنظمة أتمتة، كل واحد موصوف بأمانة: منفّذ فعليًا، أو مشروع فريق، أو نموذج أولي، أو عرض تجريبي.",
  "View all on GitHub": "كل المشاريع على GitHub",
  "View —": "عرض —",
  "What I did": "ما الذي عملته",
  "System flow · simplified": "مسار النظام · مبسّط",
  "View on GitHub": "عرض على GitHub",
  "View V1 on GitHub": "عرض V1 على GitHub",
  "View V2 on GitHub": "عرض V2 على GitHub",
  "More from the repository": "المزيد من المستودع",
  "Recent *workflows*": "أحدث *الـ workflows*",
  "Twelve projects are documented on GitHub, each with an export, a diagram and notes on limits.":
    "اثنا عشر مشروعًا موثّقة على GitHub، لكل منها ملف تصدير ومخطط وملاحظات عن القيود.",

  // NEXORA
  "Flagship team capstone": "مشروع التخرج الجماعي الرئيسي",
  "Team capstone · DEPI AI & Automation": "مشروع تخرج جماعي · DEPI للذكاء الاصطناعي والأتمتة",
  "Talk-to-your-data analyst for a real-estate sales team, answering in English and Arabic from verified read-only SQL and policy PDFs. Omar led the whole AI automation layer: all eight n8n workflows (136 functional nodes), the prompt and JSON validation contracts, the SQL Guard, bounded corrective retries and the offline tests. The web app, FastAPI proxy and database were built by the six-person team. Runs on a synthetic dataset, not a live production deployment.":
    "محلل بيانات تتحدث معه بلغتك لفريق مبيعات عقارية، يجيب بالإنجليزية والعربية اعتمادًا على استعلامات SQL للقراءة فقط تم التحقق منها وعلى ملفات PDF للسياسات. قاد عمر طبقة الأتمتة بالكامل: كل الـ workflows الثمانية في n8n (136 node وظيفية)، وعقود الـ prompts والتحقق من JSON، وحارس الـ SQL، وإعادة المحاولة التصحيحية المحدودة، والاختبارات. أما تطبيق الويب والـ FastAPI proxy وقاعدة البيانات فبناها الفريق المكوّن من ستة أشخاص. يعمل على بيانات تجريبية وليس على نظام إنتاج حيّ.",
  "Ask in plain language. Get an answer, the SQL and the proof.": "اسأل بلغة عادية. واحصل على الإجابة والـ SQL والدليل.",
  "8 workflows · 136 nodes · 38 offline checks passing · read-only, no PII, verified SQL": "8 workflows · 136 node · 38 فحصًا offline ناجحًا · قراءة فقط، بدون بيانات شخصية، SQL موثّق",
  "Data question": "سؤال عن البيانات",
  "WF-1 Orchestrator": "WF-1 المنسّق",
  "validate + classify": "تحقق + تصنيف",
  "WF-2 SQL Analyst": "WF-2 محلل SQL",
  "holds no DB credentials": "بدون صلاحيات قاعدة البيانات",
  "WF-3 SQL Guard": "WF-3 حارس SQL",
  "read-only executor": "منفّذ للقراءة فقط",
  "WF-5 Insights": "WF-5 الاستنتاجات",
  "numbers checked": "الأرقام متحقَّق منها",
  "Answer + SQL + period": "الإجابة + SQL + الفترة",
  "Policy and safety": "السياسات والأمان",
  "WF-4 Knowledge Agent": "WF-4 وكيل المعرفة",
  "pgvector + citations": "pgvector + مصادر",
  "PII or write request": "طلب بيانات شخصية أو تعديل",
  "Blocked and logged": "محجوب ومسجّل",
  "Gmail escalation": "تصعيد عبر Gmail",

  // ASTROHEALTH
  "Team research prototype": "نموذج بحثي جماعي",
  "Team prototype · NASA Space Apps": "نموذج أولي جماعي · NASA Space Apps",
  "Omar owned the automation layer: five n8n workflows (four core, one error-handling) connecting Gemini, structured outputs, evidence validation and the backend APIs. The backend and UI were built by teammates.":
    "تولّى عمر طبقة الأتمتة: خمسة workflows في n8n (أربعة أساسية وواحد لمعالجة الأخطاء) تربط Gemini والمخرجات المهيكلة والتحقق من الأدلة وواجهات الـ backend. أما الـ backend والواجهة فبناها زملاء الفريق.",
  "AI-assisted astronaut health monitoring on synthetic data.": "مراقبة صحة رواد الفضاء بمساعدة الذكاء الاصطناعي على بيانات تجريبية.",
  "Team placed 3rd among 60+ teams · global-round qualifier": "الفريق في المركز الثالث بين أكثر من 60 فريقًا · متأهل للجولة العالمية",
  "Automation layer": "طبقة الأتمتة",
  "5 n8n workflows · Omar": "5 workflows في n8n · عمر",
  "Synthetic health data": "بيانات صحية تجريبية",
  "input": "مدخلات",
  "Gemini prompts": "Prompts الخاصة بـ Gemini",
  "structured JSON": "JSON مهيكل",
  "Evidence check": "فحص الأدلة",
  "validate before use": "تحقق قبل الاستخدام",
  "Backend APIs": "واجهات الـ Backend",
  "teammates": "الزملاء",
  "UI": "الواجهة",
  "Error workflow": "workflow الأخطاء",
  "alerts + recovery": "تنبيهات + استرجاع",

  // Booking
  "Deployed automation": "أتمتة منفّذة فعليًا",
  "V1 deployed · V2 reliability demo": "V1 منفّذ · V2 عرض للموثوقية",
  "Replaced manual registration for a tutoring centre: duplicate detection, per-group seat limits, a waiting list and Telegram alerts with a prefilled WhatsApp link. V2 is a reliability demonstration, not a client deployment.":
    "حلّ محل التسجيل اليدوي في مركز دروس: كشف التكرار، وحدود مقاعد لكل مجموعة، وقائمة انتظار، وتنبيهات Telegram برابط واتساب جاهز. الإصدار V2 عرض لتحسين الموثوقية وليس تسليمًا لعميل.",
  "Registrations that check themselves.": "تسجيلات تراجع نفسها بنفسها.",
  "500+ registrations processed · delivered within 30 days": "أكثر من 500 تسجيل تمت معالجته · سُلّم خلال 30 يومًا",
  "V1 · deployed": "V1 · منفّذ",
  "New form row": "صف جديد من النموذج",
  "Duplicate?": "مكرر؟",
  "Group full?": "المجموعة ممتلئة؟",
  "Roster or waiting list": "القائمة أو الانتظار",
  "Staff alert": "تنبيه للموظفين",
  "V2 · reliability demo": "V2 · عرض الموثوقية",
  "no double booking": "بدون حجز مزدوج",
  "Seen before?": "تمت رؤيته من قبل؟",
  "idempotency key": "مفتاح عدم التكرار",
  "Retries": "إعادة المحاولة",
  "Recovery": "الاسترجاع",

  // Certificate
  "Automation system": "نظام أتمتة",
  "A Google Docs, Drive, Sheets and Gmail workflow: it fills a template, exports the PDF, archives it in Drive, emails it, prevents duplicates, tracks each certificate's state and recovers failed steps on a schedule. A weekly XLSX report closes the loop.":
    "workflow يربط Google Docs وDrive وSheets وGmail: يملأ القالب، ويصدّر PDF، ويؤرشفه في Drive، ويرسله بالبريد، ويمنع التكرار، ويتتبع حالة كل شهادة، ويستعيد الخطوات الفاشلة بجدولة. وتقرير XLSX أسبوعي يكمل الدورة.",
  "From a spreadsheet row to a delivered, archived PDF.": "من صف في جدول إلى PDF مُسلَّم ومؤرشف.",
  "End-to-end document flow with weekly XLSX reporting": "مسار مستندات متكامل مع تقرير XLSX أسبوعي",
  "State tracking": "تتبع الحالة",
  "Sheet row": "صف الجدول",
  "Fill Doc template": "ملء قالب المستند",
  "Export PDF": "تصدير PDF",
  "Archive in Drive": "أرشفة في Drive",
  "Gmail delivery": "التسليم عبر Gmail",
  "State saved?": "حُفظت الحالة؟",
  "Recovery sweep": "مسح الاسترجاع",

  // Invoice
  "AI prototype": "نموذج أولي بالذكاء الاصطناعي",
  "Prototype": "نموذج أولي",
  "A prototype focused on safer extraction: PDF text extraction with an OCR fallback, Gemini JSON extraction, normalisation, validation, and a human approval checkpoint for flagged invoices.":
    "نموذج أولي يركّز على استخراج أكثر أمانًا: استخراج نص PDF مع OCR بديل، واستخراج JSON بـ Gemini، وتوحيد البيانات، والتحقق، ونقطة موافقة بشرية للفواتير المشتبه بها.",
  "AI extraction with a person in the loop.": "استخراج بالذكاء الاصطناعي مع إنسان في الحلقة.",
  "Human-in-the-loop validation · clearly a prototype": "تحقق بشري ضمن الحلقة · نموذج أولي بوضوح",
  "Automatic path": "المسار الآلي",
  "PDF intake": "استلام PDF",
  "Text or OCR": "نص أو OCR",
  "fallback": "بديل",
  "Gemini → JSON": "Gemini ← JSON",
  "Valid?": "صالح؟",
  "Log to Sheets": "تسجيل في Sheets",
  "Flagged invoice": "فاتورة مشتبه بها",
  "Validation fails": "فشل التحقق",
  "Human approval": "موافقة بشرية",
  "Resume or reject": "استكمال أو رفض",

  // WooCommerce
  "Integration automation": "أتمتة التكامل",
  "DEPI project · tested with simulated webhooks": "مشروع DEPI · مُختبر بـ webhooks محاكاة",
  "A public webhook has to reject forged requests. This flow verifies the HMAC signature on the raw body first, filters by topic, sanitises input, generates tracking links, notifies the customer and logs failures.":
    "الـ webhook العام لازم يرفض الطلبات المزوّرة. هذا الـ workflow يتحقق من توقيع HMAC على الجسم الخام أولًا، ثم يفلتر حسب الموضوع، وينظّف المدخلات، وينشئ روابط التتبع، ويُخطر العميل، ويسجّل الأخطاء.",
  "Verified webhooks and customer updates.": "webhooks موثّقة وتحديثات للعملاء.",
  "Forged requests rejected with 401 and logged": "الطلبات المزوّرة تُرفض برمز 401 وتُسجَّل",
  "Verified": "موثَّق",
  "WooCommerce webhook": "WooCommerce webhook",
  "Right topic?": "الموضوع صحيح؟",
  "HMAC valid?": "HMAC صالح؟",
  "Sanitise + sheet": "تنظيف + جدول",
  "Email tracking link": "إرسال رابط التتبع",
  "Rejected": "مرفوض",
  "HMAC invalid": "HMAC غير صالح",
  "Log failure": "تسجيل الفشل",
  "401": "401",

  // more work
  "Human-in-the-loop": "إنسان في الحلقة",
  "Form applications are checked for duplicates, classified by a Gemini agent into four seniority levels, stored in Sheets and sent to the recruiter on Telegram with Accept / Reject buttons. A tap triggers the email and the status update.":
    "تُفحص طلبات التقديم للتكرار، ويصنّفها وكيل Gemini إلى أربعة مستويات خبرة، وتُخزَّن في Sheets، وتُرسل للمسؤول على Telegram مع زرّي قبول/رفض. ضغطة واحدة ترسل البريد وتحدّث الحالة.",
  "Team project": "مشروع فريق",
  "A scheduled workflow reads a week of Outlook incident emails, has an AI agent extract severity, root causes and trends into a validated schema, then emails an HTML report every Monday at 08:00 Cairo time. Built collaboratively; not presented as individual work.":
    "workflow مجدول يقرأ أسبوعًا من رسائل الحوادث في Outlook، ويستخرج وكيل ذكاء اصطناعي الخطورة والأسباب الجذرية والاتجاهات في schema موثّق، ثم يرسل تقرير HTML كل اثنين الساعة 8:00 بتوقيت القاهرة. بُني بشكل جماعي ولا يُقدَّم كعمل فردي.",
  "Tool-calling agent": "وكيل يستدعي الأدوات",
  "An executive AI assistant agent with 17 integrated tools across Gmail, Calendar, SerpApi and Airtable.":
    "مساعد تنفيذي بالذكاء الاصطناعي مع 17 أداة متكاملة عبر Gmail وCalendar وSerpApi وAirtable.",
  "A retrieval pipeline over a Supabase vector store with Drive-triggered ingestion, used as a retrieval-first chatbot.":
    "مسار استرجاع فوق قاعدة متجهات Supabase مع إدخال تلقائي من Drive، يُستخدم كـ chatbot يعتمد على الاسترجاع أولًا.",
  "Orchestration": "التنسيق",
  "A marketing-intelligence system with a supervisor agent coordinating research and analyst sub-agents.":
    "نظام ذكاء تسويقي فيه وكيل مشرف ينسّق بين وكلاء فرعيين للبحث والتحليل.",

  // ---- casebook (journal)
  "Good automation isn't the workflow that runs once. It's the one that still behaves when a webhook is forged, a row arrives twice or an API times out. I map the moving parts, then add validation and recovery before anything ships.":
    "الأتمتة الجيدة ليست الـ workflow الذي يعمل مرة واحدة، بل الذي يظل سليمًا حين يُزوَّر webhook أو يصل صف مرتين أو ينتهي وقت انتظار API. أرسم الأجزاء المتحركة، ثم أضيف التحقق والاسترجاع قبل أي إطلاق.",
  "Move the lens slowly across both pages to reveal the checks that most people never see.":
    "حرّك العدسة ببطء على الصفحتين لتكشف الفحوصات التي لا يراها معظم الناس.",
  "Chess is a recent interest, and it maps neatly onto systems work: plan for dependencies, anticipate consequences, and don't judge a decision only by the next step.":
    "الشطرنج اهتمام جديد عندي، ويشبه العمل على الأنظمة: تخطّط للاعتماديات، وتتوقع العواقب، ولا تحكم على القرار بالخطوة التالية فقط.",
  "Move the lens slowly across the board to reveal the squares worth watching.":
    "حرّك العدسة ببطء على الرقعة لتكشف المربعات التي تستحق المراقبة.",
  "Tactical shooters are how I unwind. They reward quick reads, teamwork and learning from each round, which is also how I debug a workflow under pressure.":
    "ألعاب التصويب التكتيكية هي وسيلتي للاسترخاء. تكافئ سرعة القراءة والعمل الجماعي والتعلّم من كل جولة، وهكذا أيضًا أصلح الـ workflow تحت الضغط.",
  "Move the lens slowly across the map to reveal the routes and calls that win the round.":
    "حرّك العدسة ببطء على الخريطة لتكشف المسارات والقرارات التي تكسب الجولة.",
  "I'm learning German as a long-term step toward an international career, with Germany as the goal. It is a work in progress, and I'm tracking it like any other project.":
    "أتعلّم الألمانية كخطوة طويلة المدى نحو مسيرة دولية، وألمانيا هي الهدف. ما زلت في الطريق، وأتابعها مثل أي مشروع آخر.",
  "Move the lens slowly across the globe to reveal where the route is heading.":
    "حرّك العدسة ببطء على الكرة الأرضية لتكشف وجهة الطريق.",

  // ---- services (VHS)
  "Scripting & Data": "البرمجة والبيانات",
  "Small, quick, and where every move starts.": "صغيرة وسريعة، ومنها تبدأ كل حركة.",
  "The glue code that keeps data clean and flows predictable: validation, parsing and small web apps.":
    "الكود اللاصق الذي يُبقي البيانات نظيفة والمسارات متوقعة: التحقق والتحليل وتطبيقات الويب الصغيرة.",
  "Workflow Automation": "أتمتة سير العمل",
  "Jumps between systems that never touch.": "تقفز بين أنظمة لا تلتقي أبدًا.",
  "Connected n8n workflows with webhooks, scheduled triggers, human-in-the-loop steps and error recovery paths.":
    "workflows متصلة في n8n مع webhooks ومشغّلات مجدولة وخطوات بشرية ومسارات لاسترجاع الأخطاء.",
  "AI Integration": "دمج الذكاء الاصطناعي",
  "Sees the diagonals: patterns hidden in plain data.": "يرى الأقطار: أنماطًا مخفية في بيانات عادية.",
  "Gemini-powered steps with prompt engineering, structured JSON outputs and AI-assisted extraction, plus RAG pipelines where the work supports it.":
    "خطوات مدعومة بـ Gemini مع هندسة الـ prompts ومخرجات JSON مهيكلة واستخراج بمساعدة الذكاء الاصطناعي، إضافة إلى مسارات RAG حيث يحتاجها العمل.",
  "Reliability & Validation": "الموثوقية والتحقق",
  "Holds the structure straight, rank after rank.": "تُبقي البنية مستقيمة، صفًا بعد صف.",
  "Duplicate prevention, idempotency, retries, input sanitisation, signature verification and clear failure logs.":
    "منع التكرار، وعدم التكرار (idempotency)، وإعادة المحاولة، وتنظيف المدخلات، والتحقق من التوقيعات، وسجلات أخطاء واضحة.",
  "APIs & Integrations": "الـ APIs والتكامل",
  "Reaches every corner of the board.": "تصل إلى كل ركن في الرقعة.",
  "Joining the tools a business already uses: REST APIs, messaging bots, Google Workspace and databases.":
    "ربط الأدوات التي تستخدمها الشركة بالفعل: REST APIs وبوتات المراسلة وGoogle Workspace وقواعد البيانات.",
  "Service": "خدمة",
  "Project": "مشروع",
  "Work with me": "اشتغل معي",
  "Ask about it": "اسأل عنه",
  "SERVICES + PROJECTS": "الخدمات + المشاريع",
  "SYSTEMS ARCHIVE": "أرشيف الأنظمة",
  "CLOSE": "إغلاق",
  "OPEN": "فتح",
  "TOOLS": "أدوات",
  "What I engineer: services and projects": "ما أهندسه: الخدمات والمشاريع",
  "What I engineer": "ما أهندسه",

  // ---- explorations
  "Explorations": "استكشافات",
  "Under the *hood*": "تحت *الغطاء*",
  "Real n8n canvases from my repository: the wiring behind the case studies.":
    "لوحات n8n حقيقية من مستودعي: التوصيلات التي تقف خلف دراسات الحالة.",
  "See the repository": "شاهد المستودع",
  "Student booking": "حجز الطلاب",
  "Order tracking": "تتبع الطلبات",
  "Recruitment assistant": "مساعد التوظيف",
  "HSE weekly analysis": "التحليل الأسبوعي لحوادث HSE",

  // ---- process
  "One pawn, *six moves*": "بيدق واحد، *ست حركات*",
  "Understand the problem": "فهم المشكلة",
  "Constraints, volumes and who is affected, before choosing a tool.": "القيود والأحجام ومن يتأثر، قبل اختيار الأداة.",
  "Map the workflow": "رسم مسار العمل",
  "Triggers, data, decisions and hand-offs on one page.": "المشغّلات والبيانات والقرارات وتسليم المهام في صفحة واحدة.",
  "Integrate services": "ربط الخدمات",
  "APIs, webhooks and AI steps connected with clear contracts.": "APIs وwebhooks وخطوات الذكاء الاصطناعي متصلة بعقود واضحة.",
  "Validate edge cases": "اختبار الحالات الحدّية",
  "Duplicates, bad input, forged requests, empty runs.": "التكرار، والمدخلات الخاطئة، والطلبات المزوّرة، والتشغيلات الفارغة.",
  "Handle failures": "معالجة الأعطال",
  "Retries, fallbacks, error workflows and human review.": "إعادة المحاولة، والبدائل، وworkflows الأخطاء، والمراجعة البشرية.",
  "Monitor and improve": "المراقبة والتحسين",
  "Logs and alerts so the next change is informed.": "سجلات وتنبيهات ليكون التغيير القادم مبنيًا على معلومات.",

  // ---- experience
  "Experience": "الخبرات",
  "Where I've *worked*": "أين *عملت*",
  "Jun 2026 — Present": "يونيو 2026 — الآن",
  "AI Automation Engineer (Freelance) · Independent Consultant": "مهندس أتمتة بالذكاء الاصطناعي (عمل حر) · مستشار مستقل",
  "Consulting on operational bottlenecks and designing custom n8n workflow automation for clients.":
    "استشارات حول اختناقات التشغيل وتصميم حلول أتمتة n8n مخصصة للعملاء.",
  "Consult with clients to identify operational bottlenecks and design custom n8n workflow automation solutions.":
    "أستشير العملاء لتحديد اختناقات التشغيل وأصمم حلول أتمتة سير العمل المخصصة بـ n8n.",
  "Build n8n integrations with Python and third-party APIs (WhatsApp, Telegram, Google Workspace) to reduce manual data entry.":
    "أبني تكاملات n8n مع Python وAPIs خارجية (WhatsApp وTelegram وGoogle Workspace) لتقليل إدخال البيانات يدويًا.",
  "Manage the full project lifecycle, from requirements gathering and pricing negotiation through deployment.":
    "أدير دورة حياة المشروع كاملة، من جمع المتطلبات والتفاوض على السعر حتى التسليم.",
  "Jul 2026 — Jan 2027 (expected)": "يوليو 2026 — يناير 2027 (متوقع)",
  "AI Automation Trainee & Team Lead · Digital Egypt Pioneers Initiative (DEPI)": "متدرب أتمتة بالذكاء الاصطناعي وقائد فريق · مبادرة رواد مصر الرقمية (DEPI)",
  "A training programme, not employment.": "برنامج تدريبي وليس وظيفة.",
  "Training in n8n workflow orchestration, API/webhook system integration, validation logic and AI agent design.":
    "تدريب على تنسيق workflows في n8n، وتكامل أنظمة API/webhook، ومنطق التحقق، وتصميم وكلاء الذكاء الاصطناعي.",
  "Lead and coordinate a cohort of 20+ participants, supporting peer mentoring, technical debugging and collaborative projects.":
    "أقود وأنسّق مجموعة من أكثر من 20 مشاركًا، وأدعم التوجيه بين الأقران وتصحيح الأخطاء التقنية والمشاريع الجماعية.",
  "2025 — 2029 (expected)": "2025 — 2029 (متوقع)",
  "B.Sc. Computer Science · Kafr El-Sheikh University, Egypt": "بكالوريوس علوم الحاسب · جامعة كفر الشيخ، مصر",
  "GPA 3.45 / 4.0": "المعدل التراكمي 3.45 / 4.0",
  "Building the foundation while continuing hands-on work in intelligent automation.":
    "أبني الأساس مع الاستمرار في العمل العملي في الأتمتة الذكية.",

  // ---- skills
  "Technical skills": "المهارات التقنية",
  "The *toolbox*": "صندوق *الأدوات*",
  "AI & LLMs": "الذكاء الاصطناعي والنماذج اللغوية",
  "Programming & Data": "البرمجة والبيانات",
  "Professional": "مهارات مهنية",
  "Client Consultation": "استشارة العملاء",
  "Requirements Gathering": "جمع المتطلبات",
  "Project Lifecycle Management": "إدارة دورة حياة المشروع",
  "Technical Team Leadership": "قيادة الفريق التقني",

  // ---- contact
  "Contact": "تواصل",
  "Let's *talk*": "هيّا *نتحدث*",
  "Have a process worth re-engineering? Tell me what it does today and where it breaks. I read every message.":
    "عندك عملية تستحق إعادة الهندسة؟ احكِ لي كيف تعمل اليوم وأين تتعطل. أقرأ كل رسالة.",
  "Off the record": "خارج السجلات",
  "Alongside freelance work I lead a team in the DEPI programme, study agentic AI, and am learning German.":
    "بجانب العمل الحر، أقود فريقًا في برنامج DEPI، وأدرس الذكاء الاصطناعي الوكيلي، وأتعلم الألمانية.",
  "Open to freelance projects": "متاح لمشاريع العمل الحر",
};
