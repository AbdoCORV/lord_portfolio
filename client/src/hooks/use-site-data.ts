import { useQuery } from "@tanstack/react-query";
import { api, type SiteDataResponse } from "@shared/routes";

// Provide fallback data so the landing page looks stunning immediately
// even if the backend hasn't been seeded yet.
const fallbackData: SiteDataResponse = {
  teacher: {
    name: "محمد اللورد",
    subject: "الرياضيات",
    targetLevels: ["المرحلة الإعدادية", "المرحلة الثانوية"],
    bio: "خبير تدريس مادة الرياضيات بخبرة تمتد لسنوات طويلة. نسعى دائماً لتبسيط المعقد وتقديم المادة العلمية بأسلوب شيق وممتع يضمن للطالب ليس فقط النجاح، بل التفوق والحصول على الدرجات النهائية.",
    welcomeMessage: "أهلاً بك في منصتك التعليمية الأولى للتفوق في الرياضيات",
    imageUrl: "", // Will be overridden in component by static asset
    videoUrl: "https://www.youtube.com/embed/mS2DobRifq4"
  },
  centers: [
    // Middle School Centers
    { id: 1, name: "سنتر الزهراء", location: "صفط اللبن", level: "middle" },
    { id: 2, name: "سنتر أكاديمية العشرين", location: "بجوار رسلان كشري", level: "middle" },
    { id: 3, name: "سنتر كامبريدج", location: "أول فيصل", level: "middle" },
    { id: 4, name: "سنتر A.ONE", location: "نصر الثورة", level: "middle" },
    { id: 5, name: "سنتر بيراميدز", location: "خاتم المرسلين", level: "middle" },
    { id: 6, name: "سنتر النجاح", location: "الطوابق فيصل", level: "middle" },
    { id: 7, name: "سنتر فاطمة الزهراء", location: "كعكبيش صفط", level: "middle" },
    { id: 8, name: "سنتر A.CLASS", location: "الطالبية هرم", level: "middle" },
    { id: 9, name: "سنتر القمة", location: "المعتمدية", level: "middle" },
    { id: 10, name: "سنتر رويال", location: "بني سويف - بولاق الدكرور", level: "middle" },
    { id: 11, name: "سنتر اليسر", location: "شارع المدرسة صفط", level: "middle" },
    { id: 12, name: "سنتر أكسفورد", location: "شارع العشرين", level: "middle" },
    { id: 13, name: "سنتر المغفرة", location: "البراجيل", level: "middle" },
    { id: 14, name: "سنتر مكة", location: "كبري الخشب", level: "middle" },
    { id: 15, name: "سنتر نيو جولدن", location: "أرض اللواء", level: "middle" },
    // High School Centers
    { id: 16, name: "سنتر الزهراء", location: "صفط اللبن", level: "high" },
    { id: 17, name: "سنتر فاطمة الزهراء", location: "كعكبيش صفط", level: "high" },
    { id: 18, name: "سنتر مكة", location: "كبري الخشب", level: "high" },
    { id: 19, name: "سنتر أكاديمية العشرين", location: "كلية زراعة", level: "high" },
    { id: 20, name: "سنتر النجاح", location: "الطوابق فيصل", level: "high" },
    { id: 21, name: "سنتر A.ONE", location: "الطالبية هرم", level: "high" },
  ],
  testimonials: [
    {
      id: 1,
      studentName: "أحمد محمود",
      content: "مستر محمد اللورد من أفضل المدرسين اللي اتعاملت معاهم. بيوصل المعلومة ببساطة جداً والرياضيات بقت المادة المفضلة ليا بسببه.",
      rating: 5
    },
    {
      id: 2,
      studentName: "سلمى طارق",
      content: "شكراً جداً يا مستر على مجهودك معانا، المراجعات والامتحانات المستمرة خلتني ادخل امتحان آخر السنة وأنا واثقة من نفسي وجبت الدرجة النهائية.",
      rating: 5
    },
    {
      id: 3,
      studentName: "عمر خالد",
      content: "شرح ممتاز ومتابعة مستمرة. السنتر دايماً منظم والمذكرات فيها كل الأفكار اللي بتيجي في الامتحانات.",
      rating: 5
    }
  ],
  contact: {
    phone1: "+201125832632",
    phone2: "+201023904436",
    youtube: "https://www.youtube.com/@%D9%85%D8%B3%D8%AA%D8%B1%D9%85%D8%AD%D9%85%D8%AF%D8%A7%D9%84%D9%84%D9%88%D8%B1%D8%AF/featured",
    facebook: "https://www.facebook.com/profile.php?id=61559084290876"
  }
};

export function useSiteData() {
  return useQuery({
    queryKey: [api.site.getData.path],
    queryFn: async () => {
      try {
        const res = await fetch(api.site.getData.path);
        if (!res.ok) throw new Error("Failed to fetch");
        return api.site.getData.responses[200].parse(await res.json());
      } catch (err) {
        console.warn("Using fallback data for site due to missing/erroring API");
        return fallbackData;
      }
    },
    initialData: fallbackData, // Ensure it's never undefined initially for a fast paint
  });
}
