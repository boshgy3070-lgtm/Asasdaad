import { StageDefinition, StageId } from '../types/game';

export const PDF_TEXTBOOK_URL = '/assets/aistudio/2___1__6__18161771.pdf';

export const STAGES: StageDefinition[] = [
  {
    id: 'stage-1',
    stageNumber: 1,
    textbookPage: 'ص 186',
    questionTitle: 'السؤال الأول: حدد الجملة الصحيحة والخطأ',
    shortTitle: 'الوسائط والفيديو والصوت',
    description: 'اختبري معرفتك بامتدادات الملفات، الفيديو عالي الدقة، الترميز، الصوت وتنسيقات الصور.',
    kind: 'true-false',
    totalItems: 11,
    pointsPerItem: 10,
    completionBonus: 20,
    trueFalseItems: [
      {
        id: 'q1_1',
        number: 1,
        statement: '.ai .eps .svg .dwg هي امتدادات لملفات الفيديو.',
        correct: false,
        explanation: 'خطأ؛ هذه امتدادات لملفات الرسوم المتجهة (Vector Graphics) وليست ملفات فيديو.',
      },
      {
        id: 'q1_2',
        number: 2,
        statement: 'في الفيديو عالي الدقة (HD - High Definition)، تكون صورة الفيديو أو عدد الإطارات بالثانية التي يتم التقاطها أعلى من فيديو الدقة القياسية (SD - Standard Definition).',
        correct: true,
        explanation: 'صحيحة؛ يتميز الفيديو عالي الدقة بوضوح أكبر ومعدل إطارات أو دقة بكسلات أعلى من الدقة القياسية.',
      },
      {
        id: 'q1_3',
        number: 3,
        statement: 'يستخدم برنامج ترميز VC-1 لمقاطع الفيديو عالية الدقة وبث مقاطع الفيديو على الإنترنت.',
        correct: true,
        explanation: 'صحيحة؛ VC-1 هو معيار ترميز فيديو يُستخدم لضغط الفيديو عالي الدقة والبث عبر الإنترنت.',
      },
      {
        id: 'q1_4',
        number: 4,
        statement: 'يمكن أن تتضمن "الحاوية" ترجمات.',
        correct: true,
        explanation: 'صحيحة؛ الحاوية (Container) مثل MP4 أو MKV تجمع الفيديو والصوت والترجمات في ملف واحد.',
      },
      {
        id: 'q1_5',
        number: 5,
        statement: 'بالنسبة للأصوات البشرية، يمكن استخدام مُعدَّل البت (Bit rate) يتراوح بين 64 و 128 كيلوبت / ثانية.',
        correct: true,
        explanation: 'صحيحة؛ يكفي معدل البت بين 64 و128 كيلوبت/ثانية لنقل الصوت البشري بجودة واضحة وحجم مناسب.',
      },
      {
        id: 'q1_6',
        number: 6,
        statement: 'في برنامج تحرير الفيديو المختصر، يمكنك استخدام مُرشّح البُنّي الداكن (Sepia Tone) للحصول على صورة بدون ألوان.',
        correct: false,
        explanation: 'خطأ؛ مُرشّح البني الداكن يمنح الصورة طابعاً بنياً دافئاً عتيقاً، أما إزالة الألوان فتتم عبر مرشح التدرج الرمادي / الأبيض والأسود.',
      },
      {
        id: 'q1_7',
        number: 7,
        statement: 'درجات الألوان وتصحيح الألوان هي نفسها.',
        correct: false,
        explanation: 'خطأ؛ تصحيح الألوان لضبط التوازن الطبيعي والواقعي، بينما درجات الألوان لإضفاء طابع فني ومزاجي على المشهد.',
      },
      {
        id: 'q1_8',
        number: 8,
        statement: 'يستخدم تنسيق صور "GIF" بشكل أساسي لرسومات الإنترنت لدعمها للشفافية.',
        correct: true,
        explanation: 'صحيحة؛ يدعم تنسيق GIF الشفافية والرسوم المتحركة مما يجعله شائعاً في رسومات الويب البسيطة.',
      },
      {
        id: 'q1_9',
        number: 9,
        statement: 'ملفات صور "JPEG" مناسبة للمنشورات الاحترافية والمنشورات ذات التنسيق الكبير.',
        correct: false,
        explanation: 'خطأ؛ ملفات JPEG مضغوطة مع فقدان بعض البيانات، أما المنشورات الاحترافية الكبيرة فيناسبها TIFF أو RAW.',
      },
      {
        id: 'q1_10',
        number: 10,
        statement: 'تنسيقات الصوت غير المضغوطة الأكثر شيوعًا هي MP3 و WMA.',
        correct: false,
        explanation: 'خطأ؛ MP3 وWMA تنسيقات مضغوطة، أما غير المضغوطة فهي مثل WAV وAIFF.',
      },
      {
        id: 'q1_11',
        number: 11,
        statement: 'يعرض اسم الملف نوع الملف الذي هو عليه.',
        correct: false,
        explanation: 'خطأ؛ امتداد الملف (Extension) هو الذي يحدد نوع الملف وليس اسمه.',
      },
    ],
  },
  {
    id: 'stage-2',
    stageNumber: 2,
    textbookPage: 'ص 187',
    questionTitle: 'السؤال الثاني: اختر الإجابة الصحيحة',
    shortTitle: 'التخطيط السينمائي والتنسيقات',
    description: 'أربع أسئلة اختيار من متعدد حول معدل العينة والتخطيط السينمائي وتنسيقات الوسائط.',
    kind: 'mcq',
    totalItems: 4,
    pointsPerItem: 15,
    completionBonus: 20,
    mcqItems: [
      {
        id: 'q2_1',
        number: 1,
        question: 'في الملفات الصوتية، مُعدَّل العينة (Sample rate) الأعلى يعني:',
        options: [
          { id: 'a', label: 'جودة أقل بالإضافة إلى مساحة تخزين أقل مطلوبة.' },
          { id: 'b', label: 'جودة أعلى بالإضافة إلى مساحة تخزين أكبر.' },
          { id: 'c', label: 'جودة أعلى بالإضافة إلى مساحة تخزين أقل.' },
        ],
        correctOptionId: 'b',
        explanation: 'كلما زاد معدل العينة زادت دقة تمثيل الصوت (جودة أعلى) وتطلّب ذلك مساحة تخزين أكبر.',
      },
      {
        id: 'q2_2',
        number: 2,
        question: 'الجزء الأول من التخطيط السينمائي هو:',
        options: [
          { id: 'a', label: 'مخطط القصة (Storyboard).' },
          { id: 'b', label: 'جدول التصوير (Découpage).' },
          { id: 'c', label: 'النص (Script).' },
        ],
        correctOptionId: 'c',
        explanation: 'يبدأ التخطيط السينمائي بكتابة النص (Script) قبل تحويله إلى جدول تصوير ومخطط قصة.',
      },
      {
        id: 'q2_3',
        number: 3,
        question: 'لا يعد مكونًا من مكونات البرنامج النصي:',
        options: [
          { id: 'a', label: 'الأحداث (Events).' },
          { id: 'b', label: 'جدول التصوير (Découpage).' },
          { id: 'c', label: 'الحوار (Dialogue).' },
        ],
        correctOptionId: 'b',
        explanation: 'يتكون النص من الأحداث والحوار، بينما جدول التصوير (Découpage) مرحلة لاحقة مستقلة.',
      },
      {
        id: 'q2_4',
        number: 4,
        question: 'لا يعد تنسيقًا للصورة:',
        options: [
          { id: 'a', label: 'TIFF' },
          { id: 'b', label: 'JPEG' },
          { id: 'c', label: 'MPEG-4' },
        ],
        correctOptionId: 'c',
        explanation: 'MPEG-4 هو تنسيق لملفات الفيديو والصوت، وليس تنسيقاً للصورة.',
      },
    ],
  },
  {
    id: 'stage-3',
    stageNumber: 3,
    textbookPage: 'ص 188',
    questionTitle: 'السؤال الثالث: حدد الجملة الصحيحة والخطأ',
    shortTitle: 'مخططات المعلومات البيانية',
    description: 'مراجعة شاملة لمفاهيم مخططات المعلومات البيانية (الإنفوجرافيك) وأساسيات التصميم في كانفا.',
    kind: 'true-false',
    totalItems: 12,
    pointsPerItem: 10,
    completionBonus: 20,
    trueFalseItems: [
      {
        id: 'q3_1',
        number: 1,
        statement: 'تستخدم مخططات المعلومات البيانية لنقل رسالة محددة بسرعة.',
        correct: true,
        explanation: 'صحيحة؛ الهدف الأساسي للإنفوجرافيك هو تلخيص المعلومات وإيصال الرسالة بسرعة ووضوح بصري.',
      },
      {
        id: 'q3_2',
        number: 2,
        statement: 'أحد الخصائص الرئيسة لمخططات المعلومات البيانية هي التوازن.',
        correct: true,
        explanation: 'صحيحة؛ التوازن البصري بين النصوص والصور والمساحات البيضاء من أهم خصائص الإنفوجرافيك الناجح.',
      },
      {
        id: 'q3_3',
        number: 3,
        statement: 'الجدول الزمني ليس من أنواع مخططات المعلومات البيانية.',
        correct: false,
        explanation: 'خطأ؛ الجدول الزمني (Timeline) من أشهر أنواع مخططات المعلومات البيانية.',
      },
      {
        id: 'q3_4',
        number: 4,
        statement: 'الخطوة الأولى في تصميم مخطط المعلومات البياني هي اختيار موضوع.',
        correct: true,
        explanation: 'صحيحة؛ يبدأ التصميم دائماً باختيار الموضوع وتحديد الجمهور والرسالة الأساسية.',
      },
      {
        id: 'q3_5',
        number: 5,
        statement: 'لتعديل مظهر أي عنصر حدده ثم استخدم الشريط الجانبي.',
        correct: false,
        explanation: 'خطأ؛ لتعديل مظهر العنصر المحدد يُستخدم شريط الأدوات العلوي، أما الشريط الجانبي فلإضافة عناصر وقوالب ونصوص.',
      },
      {
        id: 'q3_6',
        number: 6,
        statement: 'لا يمكنك تغيير حجم كل عنصر من تصميمك في كانفا.',
        correct: false,
        explanation: 'خطأ؛ يمكنك تغيير حجم أي عنصر بسهولة بسحب مقابض الزوايا أو الحواف.',
      },
      {
        id: 'q3_7',
        number: 7,
        statement: 'يمكنك تصدير مخطط المعلومات البياني كملف PDF.',
        correct: true,
        explanation: 'صحيحة؛ يتيح كانفا تنزيل التصميمات بصيغة PDF قياسي أو للطباعة.',
      },
      {
        id: 'q3_8',
        number: 8,
        statement: 'تكون تصميماتك متاحة في صفحة كانفا الرئيسة.',
        correct: true,
        explanation: 'صحيحة؛ تظهر جميع تصميماتك المحفوظة تلقائياً في الصفحة الرئيسة (تصميماتك الأخيرة).',
      },
      {
        id: 'q3_9',
        number: 9,
        statement: 'لا يمكنك إنشاء مخطط معلومات بحجم مخصص في كانفا.',
        correct: false,
        explanation: 'خطأ؛ يوفر كانفا خيار «حجم مخصص» لتحديد العرض والارتفاع كما تريدين.',
      },
      {
        id: 'q3_10',
        number: 10,
        statement: 'تساعد الخلفية على التركيز على عناصر التصميم الأساسية لمخطط المعلومات البياني.',
        correct: true,
        explanation: 'صحيحة؛ الخلفية الهادئة والمتناسقة تُبرز المحتوى الأساسي وتمنع التشتت البصري.',
      },
      {
        id: 'q3_11',
        number: 11,
        statement: 'تساعد الصور في إنشاء اتصال مع النص ويمكن أن توضح المعلومات المقدمة في مخطط المعلومات البياني.',
        correct: true,
        explanation: 'صحيحة؛ الصور والأيقونات المعبرة تدعم النص وتُسرّع فهم المعلومة.',
      },
      {
        id: 'q3_12',
        number: 12,
        statement: 'الطباعة من خلال تطبيق كانفا لها تكلفة إضافية.',
        correct: true,
        explanation: 'صحيحة؛ خدمة الطباعة والتوصيل المباشر عبر كانفا خدمة مدفوعة بتكلفة إضافية.',
      },
    ],
  },
  {
    id: 'stage-4',
    stageNumber: 4,
    textbookPage: 'ص 189',
    questionTitle: 'السؤال الرابع: حدد الجملة الصحيحة والخطأ',
    shortTitle: 'مهارات تطبيق كانفا',
    description: 'تطبيق عملي لقواعد التحرير والحفظ والتنزيل والاستيراد في برنامج كانفا.',
    kind: 'true-false',
    totalItems: 12,
    pointsPerItem: 10,
    completionBonus: 20,
    trueFalseItems: [
      {
        id: 'q4_1',
        number: 1,
        statement: 'يمكنك استخدام كانفا لإنشاء كتاب إلكتروني.',
        correct: true,
        explanation: 'صحيحة؛ يضم كانفا قوالب وأدوات متعددة الصفحات مناسبة لإنشاء الكتب الإلكترونية.',
      },
      {
        id: 'q4_2',
        number: 2,
        statement: 'لا يمكنك تحميل صورك الخاصة في كانفا.',
        correct: false,
        explanation: 'خطأ؛ يمكنك رفع صورك وملفاتك الخاصة عبر قسم «التحميلات».',
      },
      {
        id: 'q4_3',
        number: 3,
        statement: 'لا يمكنك إنشاء مخطط المعلومات البياني الخاص بك دون استخدام قالب في كانفا.',
        correct: false,
        explanation: 'خطأ؛ يمكنك البدء بتصميم فارغ وبناء المخطط من الصفر.',
      },
      {
        id: 'q4_4',
        number: 4,
        statement: 'يمكنك نقل العناصر في كانفا باستخدام طريقة السحب والإفلات.',
        correct: true,
        explanation: 'صحيحة؛ السحب والإفلات هما الطريقة الأساسية لترتيب وتحريك العناصر في كانفا.',
      },
      {
        id: 'q4_5',
        number: 5,
        statement: 'يمكنك حذف عنصر من تصميمك بالضغط على مفتاح Enter.',
        correct: false,
        explanation: 'خطأ؛ يتم حذف العنصر بالضغط على مفتاح Delete أو Backspace وليس Enter.',
      },
      {
        id: 'q4_6',
        number: 6,
        statement: 'لا يمكنك إنشاء حساب في كانفا باستخدام إكس X (تويتر سابقًا).',
        correct: true,
        explanation: 'صحيحة؛ يتيح كانفا التسجيل عبر البريد الإلكتروني أو Google أو Facebook أو Apple ولا يتيح التسجيل المباشر عبر إكس (X).',
      },
      {
        id: 'q4_7',
        number: 7,
        statement: 'كانفا مخصص للمصممين فقط.',
        correct: false,
        explanation: 'خطأ؛ صُمم كانفا بواجهة بسيطة تناسب الجميع وليس المصممين المحترفين فقط.',
      },
      {
        id: 'q4_8',
        number: 8,
        statement: 'يمكنك تنزيل تصميم من كانفا بتنسيق exe.',
        correct: false,
        explanation: 'خطأ؛ exe صيغة ملفات تنفيذية للبرامج، أما كانفا فيصدّر صوراً ومستندات وفيديوهات مثل PNG, JPG, PDF, MP4.',
      },
      {
        id: 'q4_9',
        number: 9,
        statement: 'التسجيل لاستخدام كانفا اختياري.',
        correct: false,
        explanation: 'خطأ؛ يجب إنشاء حساب وتسجيل الدخول لحفظ تصميماتك والعمل عليها.',
      },
      {
        id: 'q4_10',
        number: 10,
        statement: 'يحفظ كانفا تصميماتك تلقائيًا.',
        correct: true,
        explanation: 'صحيحة؛ يحفظ كانفا كل تعديل تلقائياً في حسابك السحابي أثناء العمل.',
      },
      {
        id: 'q4_11',
        number: 11,
        statement: 'يمكنك وضع عنصر في كانفا من خلال الضغط عليه.',
        correct: true,
        explanation: 'صحيحة؛ الضغط على العنصر من الشريط الجانبي يدرجه مباشرة داخل مساحة العمل.',
      },
      {
        id: 'q4_12',
        number: 12,
        statement: 'يمكنك استيراد وتحرير ملف PDF في كانفا.',
        correct: true,
        explanation: 'صحيحة؛ يدعم كانفا استيراد ملفات PDF وتحويلها إلى عناصر قابلة للتحرير.',
      },
    ],
  },
  {
    id: 'stage-5',
    stageNumber: 5,
    textbookPage: 'ص 190',
    questionTitle: 'السؤال الخامس: تتبع المقطع البرمجي واملأ الفراغات',
    shortTitle: 'مختبر بايثون: المتغيرات والشروط',
    description: 'اعتماداً على جدول التتبع ومخرجات البرنامج (x=6, y=3) والمخرجات (9 3 6) ثم (3 0 3)، أكملي الفراغات البرمجية.',
    kind: 'python-blanks',
    totalItems: 16,
    pointsPerItem: 8,
    completionBonus: 22,
    pythonBlanks: [
      {
        id: 'b5_1',
        rowLabel: 'السطر 3 (z=0)',
        codeTemplate: '____ = 0',
        options: ['x', 'y', 'z'],
        correctValue: 'z',
        hint: 'انظري لعمود z في جدول التتبع.',
        explanation: 'المتغير z هو الذي أخذ القيمة 0 في هذا السطر.',
      },
      {
        id: 'b5_2',
        rowLabel: 'السطر 4 (الشرط: True)',
        codeTemplate: 'if x ____ y:',
        options: ['>', '<', '==', '!='],
        correctValue: '>',
        hint: 'بما أن x=6 و y=3 والشرط True.',
        explanation: '6 أكبر من 3 لذا المعامل الصحيح هو >.',
      },
      {
        id: 'b5_3',
        rowLabel: 'السطر 5 (الناتج z=9)',
        codeTemplate: '____ = x ____ y (الجزء 1)',
        options: ['x', 'y', 'z'],
        correctValue: 'z',
        hint: 'العمود الذي تغيرت قيمته إلى 9.',
        explanation: 'الناتج 9 خُزّن في المتغير z.',
      },
      {
        id: 'b5_4',
        rowLabel: 'السطر 5 (العملية)',
        codeTemplate: 'z = x ____ y (الجزء 2)',
        options: ['+', '-', '*', '/'],
        correctValue: '+',
        hint: 'كيف نحصل على 9 من 6 و 3؟',
        explanation: '6 + 3 = 9 لذا العملية هي الجمع +.',
      },
      {
        id: 'b5_5',
        rowLabel: 'السطر 6 (المخرج: 9 3 6)',
        codeTemplate: 'print(____, y, x) [الأول]',
        options: ['x', 'y', 'z'],
        correctValue: 'z',
        hint: 'الرقم الأول المطبوع هو 9.',
        explanation: 'القيمة 9 تخص المتغير z.',
      },
      {
        id: 'b5_6',
        rowLabel: 'السطر 6 (المخرج: 9 3 6)',
        codeTemplate: 'print(z, ____, x) [الثاني]',
        options: ['x', 'y', 'z'],
        correctValue: 'y',
        hint: 'الرقم الثاني المطبوع هو 3.',
        explanation: 'القيمة 3 تخص المتغير y.',
      },
      {
        id: 'b5_7',
        rowLabel: 'السطر 6 (المخرج: 9 3 6)',
        codeTemplate: 'print(z, y, ____) [الثالث]',
        options: ['x', 'y', 'z'],
        correctValue: 'x',
        hint: 'الرقم الثالث المطبوع هو 6.',
        explanation: 'القيمة 6 تخص المتغير x.',
      },
      {
        id: 'b5_8',
        rowLabel: 'السطر 7 (الشرط: True)',
        codeTemplate: 'if x != ____ and y != 0:',
        options: ['0', '3', '6', '9'],
        correctValue: '0',
        hint: 'للتحقق من أن المتغير ليس صفراً.',
        explanation: 'نتحقق أن x != 0 (القيمة 6 لا تساوي 0).',
      },
      {
        id: 'b5_9',
        rowLabel: 'السطر 7 (الشرط: True)',
        codeTemplate: 'if x != 0 and y != ____:',
        options: ['0', '3', '6', '9'],
        correctValue: '0',
        hint: 'نفس التحقق للمتغير y.',
        explanation: 'نتحقق أن y != 0 (القيمة 3 لا تساوي 0).',
      },
      {
        id: 'b5_10',
        rowLabel: 'السطر 8 (تغير x إلى 3)',
        codeTemplate: '____ = x ____ y (الجزء 1)',
        options: ['x', 'y', 'z'],
        correctValue: 'x',
        hint: 'العمود الذي أصبحت قيمته 3.',
        explanation: 'القيمة الجديدة 3 خُزّنت في x.',
      },
      {
        id: 'b5_11',
        rowLabel: 'السطر 8 (العملية)',
        codeTemplate: 'x = x ____ y (الجزء 2)',
        options: ['+', '-', '*', '/'],
        correctValue: '-',
        hint: 'كيف نحصل على 3 من 6 و 3؟',
        explanation: '6 - 3 = 3 لذا العملية هي الطرح -.',
      },
      {
        id: 'b5_12',
        rowLabel: 'السطر 9 (تغير y إلى 0)',
        codeTemplate: 'y = x ____ y',
        options: ['+', '-', '*', '/'],
        correctValue: '-',
        hint: 'أصبحت x=3 و y=3 والناتج الجديد y=0.',
        explanation: '3 - 3 = 0 لذا العملية هي الطرح -.',
      },
      {
        id: 'b5_13',
        rowLabel: 'السطر 10 (تغير z إلى 3)',
        codeTemplate: 'z = ____ + y',
        options: ['x', 'y', 'z'],
        correctValue: 'x',
        hint: 'y=0 وقيمة z الجديدة 3.',
        explanation: 'x + y = 3 + 0 = 3 لذا المتغير هو x.',
      },
      {
        id: 'b5_14',
        rowLabel: 'السطر 11 (المخرج: 3 0 3)',
        codeTemplate: 'print(____, y, x) [الأول]',
        options: ['x', 'y', 'z'],
        correctValue: 'z',
        hint: 'مطابق لترتيب الطباعة الأول.',
        explanation: 'نطبع z ثم y ثم x ليكون الناتج 3 0 3.',
      },
      {
        id: 'b5_15',
        rowLabel: 'السطر 11 (المخرج: 3 0 3)',
        codeTemplate: 'print(z, ____, x) [الثاني]',
        options: ['x', 'y', 'z'],
        correctValue: 'y',
        hint: 'الرقم الثاني المطبوع هو 0.',
        explanation: 'القيمة 0 تخص المتغير y.',
      },
      {
        id: 'b5_16',
        rowLabel: 'السطر 11 (المخرج: 3 0 3)',
        codeTemplate: 'print(z, y, ____) [الثالث]',
        options: ['x', 'y', 'z'],
        correctValue: 'x',
        hint: 'الرقم الثالث المطبوع هو 3.',
        explanation: 'القيمة 3 تخص المتغير x.',
      },
    ],
  },
  {
    id: 'stage-6',
    stageNumber: 6,
    textbookPage: 'ص 191',
    questionTitle: 'السؤال السادس: اكتب ناتج المخطط الانسيابي',
    shortTitle: 'المخطط الانسيابي الأول',
    description: 'تتبّعي مسار القرارات الشرطية المتداخلة في المخطط الانسيابي وأدخلي قيمتي x و y النهائيتين.',
    kind: 'flowchart',
    flowchartVariant: 'stage-6',
    totalItems: 4,
    pointsPerItem: 25,
    completionBonus: 20,
    flowchartCases: [
      {
        id: 'c6_a',
        label: 'الحالة a',
        inputSummary: 'x = 5 , y = 12',
        inputFields: [
          { key: 'a_x', label: 'قيمة x النهائية', expected: '5', placeholder: 'مثال: 5' },
          { key: 'a_y', label: 'قيمة y النهائية', expected: '17', placeholder: 'مثال: 17' },
        ],
        explanation: '5 > 12 (خطأ) ← ننتقل لفرع اليسار ← 12 - 5 = 7 > 5 (صواب) ← y = 12 + 5 = 17 ← الناتج: print(5, 17).',
        traceSteps: [
          'إدخال: x = 5 ، y = 12',
          'الشرط x > y : هل 5 > 12؟ ← خطأ',
          'الشرط y - x > 5 : هل 12 - 5 = 7 > 5؟ ← صواب',
          'تنفيذ: y = y + x ← y = 12 + 5 = 17',
          'المخرج النهائي: print(5, 17)',
        ],
      },
      {
        id: 'c6_b',
        label: 'الحالة b',
        inputSummary: 'x = 12 , y = 5',
        inputFields: [
          { key: 'b_x', label: 'قيمة x النهائية', expected: '17', placeholder: 'مثال: 17' },
          { key: 'b_y', label: 'قيمة y النهائية', expected: '5', placeholder: 'مثال: 5' },
        ],
        explanation: '12 > 5 (صواب) ← ننتقل لفرع اليمين ← 12 - 5 = 7 > 5 (صواب) ← x = 12 + 5 = 17 ← الناتج: print(17, 5).',
        traceSteps: [
          'إدخال: x = 12 ، y = 5',
          'الشرط x > y : هل 12 > 5؟ ← صواب',
          'الشرط x - y > 5 : هل 12 - 5 = 7 > 5؟ ← صواب',
          'تنفيذ: x = x + y ← x = 12 + 5 = 17',
          'المخرج النهائي: print(17, 5)',
        ],
      },
    ],
  },
  {
    id: 'stage-7',
    stageNumber: 7,
    textbookPage: 'ص 192',
    questionTitle: 'السؤال السابع: تتبع الحلقة التكرارية (for)',
    shortTitle: 'مختبر حلقة for في بايثون',
    description: 'أدخلي قيم المتغيرات أثناء تنفيذ المقطع البرمجي مع افتراض أن قيمة x المدخلة هي دائماً 15.',
    kind: 'python-loop',
    totalItems: 15,
    pointsPerItem: 8,
    completionBonus: 30,
    loopRows: [
      { iteration: 1, iValue: 1, expectedA: '15', expectedX: '15', expectedY: '-', expectedCond: 'False', expectedOutput: '-' },
      { iteration: 2, iValue: 2, expectedA: '30', expectedX: '15', expectedY: '-', expectedCond: 'False', expectedOutput: '-' },
      { iteration: 3, iValue: 3, expectedA: '45', expectedX: '15', expectedY: '-', expectedCond: 'False', expectedOutput: '-' },
      { iteration: 4, iValue: 4, expectedA: '60', expectedX: '15', expectedY: '-', expectedCond: 'False', expectedOutput: '-' },
      { iteration: 5, iValue: 5, expectedA: '75', expectedX: '15', expectedY: '15', expectedCond: 'True', expectedOutput: '75 15 15' },
    ],
  },
  {
    id: 'stage-8',
    stageNumber: 8,
    textbookPage: 'ص 193',
    questionTitle: 'السؤال الثامن: ناتج المخطط الانسيابي المتقدم',
    shortTitle: 'تحدي متسلسلة فيبوناتشي',
    description: 'المرحلة الختامية! تتبّعي حلقة التكرار داخل المخطط الانسيابي واستخرجي قيمة t المطبوعة للحالتين n=7 و n=10.',
    kind: 'flowchart',
    flowchartVariant: 'stage-8',
    totalItems: 2,
    pointsPerItem: 50,
    completionBonus: 40,
    flowchartCases: [
      {
        id: 'c8_a',
        label: 'الحالة a',
        inputSummary: 'n = 7',
        inputFields: [
          { key: 'a_t', label: 'ناتج المخطط (print(t))', expected: '8', placeholder: 'أدخلي رقماً' },
        ],
        explanation: 'عند n=7 تتكرر الحلقة 5 مرات (count = 3,4,5,6,7) فتكون قيم t: 1 ثم 2 ثم 3 ثم 5 ثم 8.',
        traceSteps: [
          'البداية: n=7 ، الشرط n>2 صواب ← count=2, a=0, b=1',
          'دورة 1: t=0+1=1, a=1, b=1, count=3',
          'دورة 2: t=1+1=2, a=1, b=2, count=4',
          'دورة 3: t=1+2=3, a=2, b=3, count=5',
          'دورة 4: t=2+3=5, a=3, b=5, count=6',
          'دورة 5: t=3+5=8, a=5, b=8, count=7 (== n صواب) ← طباعة 8',
        ],
      },
      {
        id: 'c8_b',
        label: 'الحالة b',
        inputSummary: 'n = 10',
        inputFields: [
          { key: 'b_t', label: 'ناتج المخطط (print(t))', expected: '34', placeholder: 'أدخلي رقماً' },
        ],
        explanation: 'بالاستمرار بعد n=7: عند count=8 (t=13)، count=9 (t=21)، count=10 (t=34) ← طباعة 34.',
        traceSteps: [
          'بعد وصول count=7 (a=5, b=8)',
          'دورة 6: t=5+8=13, a=8, b=13, count=8',
          'دورة 7: t=8+13=21, a=13, b=21, count=9',
          'دورة 8: t=13+21=34, a=21, b=34, count=10 (== n صواب) ← طباعة 34',
        ],
      },
    ],
  },
];

export const STAGE_MAP: Record<StageId, StageDefinition> = STAGES.reduce(
  (acc, stage) => {
    acc[stage.id] = stage;
    return acc;
  },
  {} as Record<StageId, StageDefinition>
);

export const MAX_POSSIBLE_SCORE = STAGES.reduce(
  (sum, stage) => sum + stage.totalItems * stage.pointsPerItem + stage.completionBonus,
  0
);

export function getQuestionLabel(stageId: StageId, itemKey: string): string {
  const stage = STAGE_MAP[stageId];
  if (!stage) return itemKey;
  if (stage.trueFalseItems) {
    const found = stage.trueFalseItems.find((i) => i.id === itemKey);
    if (found) return `${found.number}. ${found.statement}`;
  }
  if (stage.mcqItems) {
    const found = stage.mcqItems.find((i) => i.id === itemKey);
    if (found) return `${found.number}. ${found.question}`;
  }
  if (stage.pythonBlanks) {
    const found = stage.pythonBlanks.find((i) => i.id === itemKey);
    if (found) return `${found.rowLabel}: ${found.codeTemplate}`;
  }
  if (stage.flowchartCases) {
    for (const c of stage.flowchartCases) {
      const f = c.inputFields.find((fld) => fld.key === itemKey);
      if (f) return `${c.label} (${c.inputSummary}) — ${f.label}`;
    }
  }
  if (stage.loopRows && itemKey.startsWith('loop_')) {
    const [, idxStr, col] = itemKey.split('_');
    const colNames: Record<string, string> = {
      a: 'المتغير a',
      y: 'المتغير y',
      out: 'الناتج',
    };
    return `الدورة i=${idxStr} — ${colNames[col] || col}`;
  }
  return itemKey;
}

export function getCorrectAnswerDisplay(stageId: StageId, itemKey: string): string {
  const stage = STAGE_MAP[stageId];
  if (!stage) return '';
  if (stage.trueFalseItems) {
    const found = stage.trueFalseItems.find((i) => i.id === itemKey);
    if (found) return found.correct ? 'صحيحة' : 'خطأ';
  }
  if (stage.mcqItems) {
    const found = stage.mcqItems.find((i) => i.id === itemKey);
    if (found) {
      const opt = found.options.find((o) => o.id === found.correctOptionId);
      return opt ? opt.label : found.correctOptionId;
    }
  }
  if (stage.pythonBlanks) {
    const found = stage.pythonBlanks.find((i) => i.id === itemKey);
    if (found) return found.correctValue;
  }
  if (stage.flowchartCases) {
    for (const c of stage.flowchartCases) {
      const f = c.inputFields.find((fld) => fld.key === itemKey);
      if (f) return f.expected;
    }
  }
  if (stage.loopRows && itemKey.startsWith('loop_')) {
    const [, idxStr, col] = itemKey.split('_');
    const row = stage.loopRows.find((r) => String(r.iValue) === idxStr);
    if (row) {
      if (col === 'a') return row.expectedA;
      if (col === 'y') return row.expectedY;
      if (col === 'out') return row.expectedOutput;
    }
  }
  return '';
}

export function formatStudentAnswerDisplay(stageId: StageId, itemKey: string, value: string): string {
  const stage = STAGE_MAP[stageId];
  if (!stage) return value;
  if (stage.trueFalseItems) {
    if (value === 'true') return 'صحيحة';
    if (value === 'false') return 'خطأ';
  }
  if (stage.mcqItems) {
    const found = stage.mcqItems.find((i) => i.id === itemKey);
    if (found) {
      const opt = found.options.find((o) => o.id === value);
      if (opt) return opt.label;
    }
  }
  return value || 'لم يُجب';
}
