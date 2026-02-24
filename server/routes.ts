import type { Express } from "express";
import type { Server } from "http";
import { api } from "@shared/routes";
import type { SiteData } from "@shared/schema";

const siteData: SiteData = {
  teacher: {
    name: "محمد اللورد",
    subject: "الرياضيات",
    targetLevels: ["المرحلة الإعدادية", "المرحلة الثانوية"],
    bio: "مدرّس رياضيات متخصص مع سنوات من الخبرة في تدريس طلاب المرحلة الإعدادية والثانوية. أسلوب شرح مبسط وواضح يساعد الطلاب على فهم المفاهيم الرياضية بسهولة وتحقيق أفضل النتائج.",
    welcomeMessage: "مرحباً بكم في موقع مستر محمد اللورد لتدريس الرياضيات. نقدم شرح مبسط واحترافي لجميع المناهج الدراسية للمرحلة الإعدادية والثانوية في أفضل السناتر التعليمية.",
    imageUrl: "/teacher-photo.jpg",
    videoUrl: "https://youtu.be/mS2DobRifq4?si=RPHHO6ah67l9xUPZ",
  },
  centers: [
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
      content: "أفضل مدرس رياضيات! شرحه واضح ومبسط جداً. بفضله تحسن مستواي كثيراً وحصلت على درجات عالية في الامتحانات.",
      rating: 5,
    },
    {
      id: 2,
      studentName: "فاطمة أحمد",
      content: "مستر محمد أسلوبه في الشرح ممتاز ويستخدم أمثلة واقعية تساعد على الفهم. أنصح جميع الطلاب بالانضمام إلى دروسه.",
      rating: 5,
    },
    {
      id: 3,
      studentName: "عمر خالد",
      content: "كنت أجد صعوبة في الرياضيات، لكن بعد الانضمام لحصص مستر محمد أصبحت المادة سهلة ومفهومة. شكراً جزيلاً!",
      rating: 5,
    },
    {
      id: 4,
      studentName: "نور محمد",
      content: "مدرس متميز وملتزم. يهتم بكل طالب ويتابع مستواه باستمرار. نتائج ممتازة وشرح احترافي.",
      rating: 5,
    },
  ],
  contact: {
    phone1: "+201125832632",
    phone2: "+201023904436",
    youtube: "https://www.youtube.com/@%D9%85%D8%B3%D8%AA%D8%B1%D9%85%D8%AD%D9%85%D8%AF%D8%A7%D9%84%D9%84%D9%88%D8%B1%D8%AF/featured",
    facebook: "https://www.facebook.com/profile.php?id=61559084290876",
  },
};

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.site.getData.path, async (req, res) => {
    res.json(siteData);
  });

  return httpServer;
}
