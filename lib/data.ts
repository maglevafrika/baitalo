

import { UserInDb, Semester, StudentProfile, TeacherRequest, Applicant, Leave, Session, SessionStudent } from "./types";

export const getInitialUsers = (): UserInDb[] => {
    return [
        { id: '1', username: 'admin1', name: 'Admin One', roles: ['admin'], password: '12345' },
        { id: '2', username: 'رغد', name: 'Raghad', roles: ['admin'], password: '12345' },
        { id: '3', username: 'عبدالرحمن', name: 'Abdulrahman', roles: ['admin'], password: '12345' },
        { id: '4', username: 'manar', name: 'Manar', roles: ['admin', 'high-level-dashboard'], password: '12345' },
        { id: '5', username: 'MC', name: 'MC', roles: ['upper-management'], password: '12345' },
        { id: '6', username: 'نهاد', name: 'Nahad', roles: ['teacher'], password: '12345' },
        { id: '7', username: 'حازم', name: 'Hazem', roles: ['teacher'], password: '12345' },
        { id: '8', username: 'هاني', name: 'Hani', roles: ['teacher'], password: '12345' },
        { id: '9', username: 'نبيل', name: 'Nabil', roles: ['teacher'], password: '12345' },
        { id: '10', username: 'باسم', name: 'Basem', roles: ['teacher'], password: '12345' },
        { id: '11', username: 'بسام', name: 'Bassam', roles: ['teacher'], password: '12345' },
        { id: '12', username: 'ناجي', name: 'Naji', roles: ['teacher'], password: '12345' },
        { id: '13', username: 'يعرب', name: 'Yarob', roles: ['teacher'], password: '12345' },
        { id: '14', username: 'إسلام', name: 'Islam', roles: ['teacher'], password: '12345' },
        { id: '15', username: 'nancy', name: 'Nancy', roles: ['teacher'], password: '12345' },
    ];
};

export const getInitialApplicants = (): Applicant[] => {
    return [
        {
            id: 'APP001',
            name: 'سليمان الأحمد',
            gender: 'male',
            dob: '1995-03-12',
            nationality: 'Saudi Arabian',
            contact: { phone: '0512345678', email: 'sulaiman.a@example.com' },
            instrumentInterest: 'Oud',
            previousExperience: 'Played guitar for 5 years, basic knowledge of music theory.',
            status: 'pending-review',
            applicationDate: '2024-05-10T10:00:00Z',
            lastUpdated: '2024-05-10T10:00:00Z',
        },
        {
            id: 'APP002',
            name: 'لمى الخالدي',
            gender: 'female',
            dob: '2001-11-25',
            nationality: 'Kuwaiti',
            contact: { phone: '0587654321', email: 'lama.k@example.com' },
            instrumentInterest: 'Qanun',
            previousExperience: 'No formal training, but a strong passion for traditional music.',
            status: 'interview-scheduled',
            applicationDate: '2024-05-12T14:30:00Z',
            lastUpdated: '2024-05-15T11:00:00Z',
            interviewDate: '2024-05-28',
            interviewTime: '14:00',
            interviewer: 'Hani',
        },
        {
            id: 'APP003',
            name: 'Tariq Al-Farsi',
            gender: 'male',
            dob: '1988-08-01',
            nationality: 'Omani',
            contact: { phone: '0555555555', email: 'tariq.f@example.com' },
            instrumentInterest: 'Ney',
            previousExperience: 'Advanced flutist, looking to learn a new instrument.',
            status: 'approved',
            applicationDate: '2024-04-20T09:00:00Z',
            lastUpdated: '2024-05-18T16:00:00Z',
            interviewDate: '2024-05-15',
            interviewTime: '11:00',
            interviewer: 'Nahad',
            evaluation: {
                notes: 'Excellent musical ear and a quick learner. Strong potential.',
                decision: 'approved',
                generalScore: 88,
                criteria: {
                  musicalNote: 90,
                  playingTechniques: 80,
                  musicalKnowledge: 85,
                  tuningLevel: 95,
                  generalTalent: 90,
                  psychologicalBalance: 90,
                },
            }
        },
    ];
};

export const getInitialLeaves = (): Leave[] => {
    return [
        {
            id: 'LEAVE001',
            type: 'student',
            personId: 'STU001',
            personName: 'أحمد الفلاني',
            startDate: '2024-10-01',
            endDate: '2024-10-07',
            reason: 'Family vacation',
            status: 'approved'
        },
        {
            id: 'LEAVE002',
            type: 'teacher',
            personId: '6',
            personName: 'نهاد',
            startDate: '2024-11-15',
            endDate: '2024-11-22',
            reason: 'Attending a music conference',
            status: 'pending'
        }
    ]
}

const scheduleData = `
اسم الطالب,رقم الجوال,اليوم,اسم المدرس,الوقت
سهل الرويلي,503817620,السبت,استاذ حازم,2:00-3:00
عبدالعزيز الجويعد,541777034,السبت,استاذ حازم,3:00-4:00
عصام احمد الحجار,508495126,الاحد,استاذ حازم,2:00-3:00
هذلول جميل,563332682,الاحد,استاذ حازم,3:00-4:00
فارس خالد كمال,599612353,الاحد,استاذ حازم,6:00-7:00
ريناد السنوسي,533689233,الاحد,استاذ حازم,7:00-8:00
تهاني احمد,536399101,الاحد,استاذ حازم,8:00-9:00
نايف الشوشان,555686459,الاثنين,استاذ حازم,2:00-3:00
محمد علي سالم,504715076,الاثنين,استاذ حازم,3:00-4:00
محمد صالح,,الاثنين,استاذ حازم,6:00-7:00
ريم علي,547833513,الاثنين,استاذ حازم,7:00-8:00
سعود عبدالعزيز,591000980,الاثنين,استاذ حازم,8:00-9:00
ريان صالح,596115587,الثلاثاء,استاذ حازم,2:00-3:00
تغريد الشهراني,591503888,الثلاثاء,استاذ حازم,3:00-4:00
منصور العتيبي,500006248,الثلاثاء,استاذ حازم,6:00-7:00
احمد هاشم,558067468,الثلاثاء,استاذ حازم,7:00-8:00
عبدالاله الصقير,560000697,الثلاثاء,استاذ حازم,8:00-9:00
عادل منسي,537518888,الاربعاء,استاذ حازم,2:00-3:00
غلا الدوسري,594471555,الاربعاء,استاذ حازم,3:00-4:00
وسام القرني,557055675,الاربعاء,استاذ حازم,6:00-7:00
نواف الشدوخي,560711170,الاربعاء,استاذ حازم,7:00-8:00
سلطان عبدالمجيد,555464604,الاربعاء,استاذ حازم,8:00-9:00
عمار محمد الهندي,562317277,السبت,استاذة نانسي,4:00-5:00
نواف السلومي,570771616,السبت,استاذة نانسي,5:00-6:00
عادل المالكي,534130530,السبت,استاذة نانسي,5:00-6:00
عبدالله مساعد الزهراني,553452142,السبت,استاذة نانسي,5:00-6:00
صهيب هاشم عبد العزيز,509548809,السبت,استاذة نانسي,5:00-6:00
خولة السيد,559693333,السبت,استاذة نانسي,6:00-7:00
اسماء يحيى العواجي,597078663,الاحد,استاذة نانسي,2:00-3:00
محمد عبد المحسن القصير,500004080,الاثنين,استاذة نانسي,4:00-5:00
مشاري عبدالله,509844294,الاثنين,استاذة نانسي,5:00-6:00
فهد علي,599135225,الاثنين,استاذة نانسي,6:00-7:00
امل سعود علي الشمري,533377329,الثلاثاء,استاذة نانسي,1:00-2:00
محمد منير سندي,561992266,الثلاثاء,استاذة نانسي,6:00-7:00
نهار العوجان,553465131,الثلاثاء,استاذة نانسي,6:00-7:00
محمد بن عثمان,544411105,الثلاثاء,استاذة نانسي,7:00-8:00
ابراهيم سعود الناجم,553333124,الثلاثاء,استاذة نانسي,7:00-8:00
احمد حسن عجيم,500457486,الثلاثاء,استاذة نانسي,7:00-8:00
نورة الخراشي,558260260,الاربعاء,استاذة نانسي,1:00-2:00
غادة محمد عجاج,500003899,الاربعاء,استاذة نانسي,2:00-3:00
منتهى الفارسي,556179004,الاربعاء,استاذة نانسي,5:00-6:00
دانة الدريس,540281281,الاربعاء,استاذة نانسي,6:00-7:00
غالب صالح,540041411,السبت,استاذ نهاد,2:00-3:00
فهد العتيبي,544422994,الاحد,استاذ نهاد,6:00-7:00
خولة,566566036,الاثنين,استاذ نهاد,1:00-2:00
احمد الهلالي,538617470,الاثنين,استاذ نهاد,4:00-5:00
ملاك القحطاني,535633114,الاثنين,استاذ نهاد,5:00-6:00
احمد عبد الواحد,562326161,الاثنين,استاذ نهاد,6:00-7:00
عبدالله الجبر,552299414,الثلاثاء,استاذ نهاد,12:00-1:00
مجدي مروان,552700720,الثلاثاء,استاذ نهاد,1:00-2:00
سعود بن نايف,542118020,الثلاثاء,استاذ نهاد,4:00-5:00
محمد بدران,558808875,الثلاثاء,استاذ نهاد,5:00-6:00
منال بدر,534094342,الثلاثاء,استاذ نهاد,6:00-7:00
مساعد خليفة,555146650,الاربعاء,استاذ نهاد,1:00-2:00
خالد الحازمي,505429913,الاربعاء,استاذ نهاد,4:00-5:00
محمد نويجم,557533222,الاربعاء,استاذ نهاد,5:00-6:00
فواز الوتيد,534433390,الاربعاء,استاذ نهاد,6:00-7:00
عبدالله فهد المحيميد,500552070,الاحد,استاذ باسم,2:00-3:00
سليمان السعدون,555373649,الاحد,استاذ باسم,3:00-4:00
احمد العياضي,538422226,الاحد,استاذ باسم,4:00-5:00
عدنان محمد الغامدي,503020644,الاحد,استاذ باسم,6:00-7:00
مجدي نعيم الزور,596106151,الاثنين,استاذ باسم,5:00-6:00
عبدالله النجار,540003550,الاثنين,استاذ باسم,6:00-7:00
فيصل الدريس,530665107,الاثنين,استاذ باسم,7:00-8:00
فراس باكير,569922614,الثلاثاء,استاذ باسم,5:00-6:00
عبدالله المالكي,555208816,الثلاثاء,استاذ باسم,6:00-7:00
سعد خالد الغريبي,500959191,الثلاثاء,استاذ باسم,7:00-8:00
حسين الشيخ,533281921,الاربعاء,استاذ باسم,3:00-4:00
عبدالرحمن بالبيد,555939434,الاربعاء,استاذ باسم,5:00-6:00
سكينة البوحليقة,550873793,الاربعاء,استاذ باسم,6:00-7:00
عبدالوهاب عبدالله الدوسري,550119308,الاربعاء,استاذ باسم,7:00-8:00
خالد الدوسري,552090559,السبت,استاذ نبيل,1:00-2:00
ورد,559517892,الاحد,استاذ نبيل,4:00-5:00
الجوهرة الخليفة,543116856,الاحد,استاذ نبيل,5:00-6:00
محمد باحجاج,567583915,الاحد,استاذ نبيل,6:00-7:00
فواز احمد,507067489,الاحد,استاذ نبيل,7:00-8:00
عبدالله العسكر,505554226,الاثنين,استاذ نبيل,4:00-5:00
نجمي سيف الدين,540082332,الاثنين,استاذ نبيل,6:00-7:00
محمد احمد عبدالله,543125344,الاثنين,استاذ نبيل,7:00-8:00
ابراهيم حلوبي,557273410,الثلاثاء,استاذ نبيل,2:00-3:00
فيصل سليمان,582844428,الثلاثاء,استاذ نبيل,4:00-5:00
نسرين رجاء,509550476,الثلاثاء,استاذ نبيل,6:00-7:00
صالح العمير,566105586,الثلاثاء,استاذ نبيل,7:00-8:00
مشاري مبارك,548845079,الاربعاء,استاذ نبيل,5:00-6:00
عبدالمجيد باحليوة,540010906,الاربعاء,استاذ نبيل,6:00-7:00
بدر ضيف الله العتيبي,502105010,الاربعاء,استاذ نبيل,7:00-8:00
عادل عبدالله,534700499,السبت,استاذ اسلام,2:00-3:00
عماد الرشيد,553077749,الاحد,استاذ اسلام,4:00-5:00
عبدالله ابراهيم,533090500,الاحد,استاذ اسلام,6:00-7:00
فريد ابراهيم الصلخدي,558432994,الاحد,استاذ اسلام,7:00-8:00
عبدالله الدوسري,540387019,الاثنين,استاذ اسلام,4:00-5:00
سلطان عماد,556055036,الاثنين,استاذ اسلام,5:00-6:00
امل سعيد,543076010,الاثنين,استاذ اسلام,6:00-7:00
ولاء حسن المختار,501980000,الاثنين,استاذ اسلام,7:00-8:00
سلمى عيسى آل حسن,535856514,الاثنين,استاذ اسلام,8:00-9:00
خالد سعيد الشامي,555450813,الثلاثاء,استاذ اسلام,3:00-4:00
محمد الابراهيم,545554646,الثلاثاء,استاذ اسلام,4:00-5:00
ساره,510479188,الثلاثاء,استاذ اسلام,5:00-6:00
احمد الشهري,569911140,الثلاثاء,استاذ اسلام,6:00-7:00
فهد محمد السهلي,554448523,الثلاثاء,استاذ اسلام,7:00-8:00
امين,543160389,الاربعاء,استاذ اسلام,4:00-5:00
مصطفى السادة,546375536,الاربعاء,استاذ اسلام,6:00-7:00
اريج اسعد حبوان قيسى,551084771,الاربعاء,استاذ اسلام,7:00-8:00
نورة الشهراني,544597598,الاربعاء,استاذ اسلام,8:00-9:00
فيصل علي الشهري,500434336,الاحد,استاذ ناجي,1:30-2:30
منى,,الاحد,استاذ ناجي,3:00-4:00
محمد العنزي,500003899,الاحد,استاذ ناجي,4:00-5:00
ثامر عبدالرحمن,548088866,الاحد,استاذ ناجي,5:00-6:00
صلاح ممدوح ابو قاسم,503055996,الاحد,استاذ ناجي,6:00-7:00
منصور المطيري,503251730,الاحد,استاذ ناجي,6:00-7:00
نواف الناجي,535010013,الاحد,استاذ ناجي,7:00-8:00
سلطان محارب,567446272,الاحد,استاذ ناجي,7:00-8:00
منذر قباني,503290532,الاثنين,استاذ ناجي,1:00-2:00
مهند البلخي,554849707,الاثنين,استاذ ناجي,6:00-7:00
فهد الخلفان,552111114,الاثنين,استاذ ناجي,7:00-8:00
نواف,,الثلاثاء,استاذ ناجي,5:00-6:00
جعفر الراشد,503494806,الثلاثاء,استاذ ناجي,6:00-7:00
عبد الرزاق,504420170,الثلاثاء,استاذ ناجي,7:00-8:00
احلام الشمري,547480434,الاربعاء,استاذ ناجي,3:00-4:00
احمد الدندن,504919609,الاربعاء,استاذ ناجي,5:00-6:00
اماني الشاعر,543557874,الاربعاء,استاذ ناجي,6:00-7:00
عبدالله سالم العلي,508099250,الاربعاء,استاذ ناجي,7:00-8:00
محاسن حاتم,560790652,السبت,استاذ بسام "قانون",2:00-3:00
محمد الفكي,553391133,السبت,استاذ بسام "قانون",3:00-4:00
ذكرى,560236039,الاحد,استاذ بسام "قانون",4:00-5:00
بثينه,558558843,الاحد,استاذ بسام "قانون",5:00-6:00
امجاد الدوسري,556073410,الاحد,استاذ بسام "قانون",6:00-7:00
نوره,971-507880034,الاحد,استاذ بسام "قانون",7:00-8:00
وحيد عبد المعين حسن,537255944,الاثنين,استاذ بسام "قانون",4:00-5:00
مها,,الاثنين,استاذ بسام "قانون",5:00-6:00
اسراء عبدالحكيم,543243606,الاثنين,استاذ بسام "قانون",6:00-7:00
شمعه اسعد,504797069,الاثنين,استاذ بسام "قانون",7:00-8:00
خالد المحمود,567869346,الثلاثاء,استاذ بسام "قانون",4:00-5:00
محمد الغامدي,553542148,الثلاثاء,استاذ بسام "قانون",5:00-6:00
عبدالله العمري,535067483,الثلاثاء,استاذ بسام "قانون",6:00-7:00
بدر ناصر السيف,504419340,الثلاثاء,استاذ بسام "قانون",7:00-8:00
سعد محمد,,الاربعاء,استاذ بسام "قانون",4:00-5:00
ترانيم,580998045,الاربعاء,استاذ بسام "قانون",5:00-6:00
مبارك الدوسري,560668787,الاربعاء,استاذ بسام "قانون",6:00-7:00
الفهديه الفهدي,542965689,الاربعاء,استاذ بسام "قانون",7:00-8:00
محمد طارق,557466233,الاحد,استاذ هاني "ناي",3:00-4:00
وفاء,560598002,الاحد,استاذ هاني "ناي",5:00-6:00
منار الجهيمي,554876290,الاحد,استاذ هاني "ناي",7:00-8:00
هتون اجواد,504520388,الاثنين,استاذ هاني "ناي",2:00-3:00
مرسيل,509601952,الاثنين,استاذ هاني "ناي",4:00-5:00
وفاء,560598002,الاثنين,استاذ هاني "ناي",5:00-6:00
محمد طارق,557466233,الثلاثاء,استاذ هاني "ناي",3:00-4:00
وفاء,560598002,الثلاثاء,استاذ هاني "ناي",4:00-5:00
منار الجهيمي,554876290,الثلاثاء,استاذ هاني "ناي",7:00-8:00
هتون اجواد,504520388,الاربعاء,استاذ هاني "ناي",2:00-3:00
مرسيل,509601952,الاربعاء,استاذ هاني "ناي",4:00-5:00
وفاء,560598002,الاربعاء,استاذ هاني "ناي",5:00-6:00
`;

const parseSchedule = () => {
    const students: StudentProfile[] = [];
    const studentMap = new Map<string, StudentProfile>();
    const masterSchedule: Semester['masterSchedule'] = {};
    const teachers = new Set<string>();

    const lines = scheduleData.trim().split('\n').slice(1);

    const dayMap: { [key: string]: string } = {
        'السبت': 'Saturday',
        'الاحد': 'Sunday',
        'الاثنين': 'Monday',
        'الثلاثاء': 'Tuesday',
        'الاربعاء': 'Wednesday',
        'الخميس': 'Thursday',
        'الجمعة': 'Friday'
    };

    const teacherNameMap: { [key: string]: string } = {
        'استاذ حازم': 'Hazem',
        'استاذة نانسي': 'Nancy',
        'استاذ نهاد': 'Nahad',
        'استاذ باسم': 'Basem',
        'استاذ نبيل': 'Nabil',
        'استاذ اسلام': 'Islam',
        'استاذ ناجي': 'Naji',
        'استاذ بسام "قانون"': 'Bassam',
        'استاذ هاني "ناي"': 'Hani'
    };

    lines.forEach((line, index) => {
        const [studentName, phone, day, teacher, time] = line.split(',');
        if (!studentName || !day || !teacher || !time) return;

        const englishDay = dayMap[day.trim()];
        let teacherName = teacherNameMap[teacher.trim()];
        const specialization = teacher.includes('"') ? teacher.substring(teacher.indexOf('"') + 1, teacher.lastIndexOf('"')) : "Oud";

        if (!studentMap.has(studentName.trim())) {
            const studentId = `STU${(students.length + 1).toString().padStart(3, '0')}`;
            const newStudent: StudentProfile = {
                id: studentId,
                name: studentName.trim(),
                username: phone.trim(),
                level: 'Beginner',
                enrollmentDate: new Date().toISOString().split('T')[0],
                enrolledIn: [],
                paymentPlan: 'none',
            };
            students.push(newStudent);
            studentMap.set(studentName.trim(), newStudent);
        }

        const currentStudent = studentMap.get(studentName.trim())!;
        teachers.add(teacherName);

        if (!masterSchedule[teacherName]) {
            masterSchedule[teacherName] = {};
        }
        if (!masterSchedule[teacherName][englishDay]) {
            masterSchedule[teacherName][englishDay] = [];
        }

        const [startTimeStr, endTimeStr] = time.trim().split('-');
        
        const formatTime = (timeStr: string) => {
            if (!timeStr) return "Invalid Time";
            const [hour, minute] = timeStr.split(':').map(Number);
            const date = new Date();
            date.setHours(hour, minute, 0);
            return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
        };
        
        const startTime = formatTime(startTimeStr);
        const endTime = formatTime(endTimeStr);

        const sessionId = `${englishDay}-${teacherName}-${startTime.replace(/[\s:]/g, '')}`;

        let session = masterSchedule[teacherName][englishDay].find(s => s.id === sessionId);

        if (!session) {
            session = {
                id: sessionId,
                time: startTime,
                endTime: endTime,
                duration: 1,
                specialization: specialization,
                type: 'practical',
                students: [],
            };
            masterSchedule[teacherName][englishDay].push(session);
        }

        const studentInSession = session.students.find(s => s.id === currentStudent.id);
        if(!studentInSession) {
            session.students.push({
                id: currentStudent.id,
                name: currentStudent.name,
                attendance: null,
                pendingRemoval: false,
            });
        }
        
        currentStudent.enrolledIn.push({
            semesterId: 'fall-2024',
            teacher: teacherName,
            sessionId: sessionId,
        });

    });

    return { students, masterSchedule, teachers: Array.from(teachers) };
};

const parsedData = parseSchedule();

export const getInitialStudents = (): StudentProfile[] => {
    return parsedData.students;
}

export const getInitialRequests = (): TeacherRequest[] => {
    return [
        {
            id: 'REQ001',
            type: 'remove-student',
            status: 'pending',
            date: '2024-05-20',
            teacherId: '7',
            teacherName: 'Hazem',
            details: {
                studentId: 'STU001',
                studentName: 'سهل الرويلي',
                sessionId: 'Saturday-Hazem-2:00PM',
                sessionTime: '2:00 PM',
                day: 'Saturday',
                reason: 'Test request.',
                semesterId: 'fall-2024'
            }
        },
    ]
}


export const getInitialSemesters = (): Semester[] => {
  return [
    {
      id: "fall-2024",
      name: "Fall 2024",
      startDate: "2024-09-01",
      endDate: "2024-12-20",
      teachers: parsedData.teachers,
      masterSchedule: parsedData.masterSchedule,
      weeklyAttendance: {},
      incompatibilities: [],
    },
  ];
}
