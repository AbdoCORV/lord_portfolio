import { motion } from "framer-motion";
import { 
  Calculator, GraduationCap, MapPin, Star, 
  Phone, MessageCircle, Play, ChevronLeft, Map
} from "lucide-react";
import { SiYoutube, SiFacebook } from "react-icons/si";

import { useSiteData } from "@/hooks/use-site-data";
import { Navbar } from "@/components/Navbar";
import { SectionHeader } from "@/components/SectionHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import teacherImg from "@assets/work7_1771955349994.png";

export default function Home() {
  const { data, isLoading } = useSiteData();

  if (isLoading || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  }

  const { teacher, centers, testimonials, contact } = data;

  const middleSchoolCenters = centers.filter(c => c.level === "middle");
  const highSchoolCenters = centers.filter(c => c.level === "high");

  const openWhatsApp = () => {
    // Format phone to remove non-numeric chars but keep the +
    const formattedPhone = contact.phone1.replace(/[^\d+]/g, '');
    window.open(`https://wa.me/${formattedPhone.replace('+', '')}?text=مرحباً، أود الاستفسار عن حجز حصة رياضيات مع مستر محمد اللورد`, '_blank');
  };

  return (
    <div className="min-h-screen bg-background selection:bg-primary/30 selection:text-primary-foreground overflow-x-hidden" dir="rtl">
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section id="hero" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10"></div>
          <div className="absolute bottom-0 left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl -z-10"></div>
          
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
              
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="flex-1 text-center lg:text-start"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 border border-primary/20">
                  <Calculator className="w-4 h-4" />
                  <span>متخصص في تدريس الرياضيات</span>
                </div>
                
                <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-foreground leading-tight mb-6">
                  مستر <span className="text-primary relative inline-block">
                    محمد اللورد
                    <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                      <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
                    </svg>
                  </span>
                </h1>
                
                <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  {teacher.welcomeMessage}
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <Button 
                    size="lg" 
                    className="w-full sm:w-auto text-lg h-14 px-8 rounded-xl bg-gradient-to-r from-primary to-primary/80 hover:to-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 transition-all hover:-translate-y-1"
                    onClick={openWhatsApp}
                  >
                    <MessageCircle className="w-5 h-5 ml-2" />
                    احجز حصتك الآن
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="w-full sm:w-auto text-lg h-14 px-8 rounded-xl border-2 hover:bg-primary/5 transition-all"
                    onClick={() => document.getElementById('video')?.scrollIntoView()}
                  >
                    <Play className="w-5 h-5 ml-2 text-primary" />
                    شاهد فيديو تعريفي
                  </Button>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex-1 relative max-w-[280px] mx-auto lg:max-w-xs"
              >
                {/* Image Decoration */}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-full transform rotate-3 scale-105 -z-10 transition-transform hover:rotate-6 duration-500"></div>
                <div className="relative rounded-full overflow-hidden border-4 border-background shadow-2xl glow-primary bg-muted aspect-square">
                  <img 
                    src={teacherImg} 
                    alt="مستر محمد اللورد" 
                    className="w-full h-full object-cover object-top"
                  />
                  
                  {/* Floating Badge */}
                  <div className="absolute bottom-2 -right-4 bg-background rounded-2xl p-3 shadow-xl border border-border/50 animate-bounce" style={{ animationDuration: '3s' }}>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <GraduationCap className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-bold text-xs text-foreground whitespace-nowrap">خبرة متميزة</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
              
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6">
            <SectionHeader title="نبذة عن المدرّس" subtitle="تعرف أكثر على رحلتنا في تبسيط مادة الرياضيات" />
            
            <div className="max-w-4xl mx-auto">
              <Card className="border-none shadow-lg bg-background/50 backdrop-blur-sm">
                <CardContent className="p-8 md:p-10 text-center">
                  <p className="text-xl md:text-2xl leading-loose text-foreground font-medium mb-8">
                    "{teacher.bio}"
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-border">
                    <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 hover:bg-primary/10 transition-colors">
                      <h3 className="font-bold text-xl text-primary mb-2">المرحلة الإعدادية</h3>
                      <p className="text-muted-foreground">تأسيس قوي ومتابعة دقيقة لضمان فهم الأساسيات.</p>
                    </div>
                    <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10 hover:bg-primary/10 transition-colors">
                      <h3 className="font-bold text-xl text-primary mb-2">المرحلة الثانوية</h3>
                      <p className="text-muted-foreground">شرح متعمق وتدريب مكثف على أنظمة الامتحانات الحديثة.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* SCHEDULE / CENTERS SECTION */}
        <section id="schedule" className="py-24">
          <div className="container mx-auto px-4 md:px-6">
            <SectionHeader 
              title="أماكن التواجد ومواعيد الحصص" 
              subtitle="اختر السنتر الأقرب إليك وانضم لمجموعاتنا المتميزة" 
            />
            
            <Tabs defaultValue="middle" className="max-w-5xl mx-auto" dir="rtl">
              <TabsList className="grid w-full grid-cols-2 h-14 p-1 mb-12 bg-muted rounded-xl">
                <TabsTrigger value="middle" className="text-base font-bold rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">
                  لطلاب الشهادة الإعدادية
                </TabsTrigger>
                <TabsTrigger value="high" className="text-base font-bold rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">
                  لطلاب المرحلة الثانوية
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="middle" className="mt-0 outline-none">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
                >
                  {middleSchoolCenters.map((center, idx) => (
                    <CenterCard key={center.id} center={center} delay={idx * 0.05} />
                  ))}
                </motion.div>
              </TabsContent>
              
              <TabsContent value="high" className="mt-0 outline-none">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
                >
                  {highSchoolCenters.map((center, idx) => (
                    <CenterCard key={center.id} center={center} delay={idx * 0.05} />
                  ))}
                </motion.div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* VIDEO SECTION */}
        <section id="video" className="py-24 bg-primary/5 relative">
          <div className="absolute inset-0 bg-grid-black/[0.02] dark:bg-grid-white/[0.02] bg-[size:30px_30px]"></div>
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <SectionHeader title="فيديو تعريفي" subtitle="شاهد جزء من شرح مستر محمد اللورد للتعرف على طريقة التبسيط" />
            
            <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-background glow-primary">
              <div className="relative pb-[56.25%] h-0 bg-black">
                <iframe 
                  className="absolute top-0 left-0 w-full h-full"
                  src={teacher.videoUrl} 
                  title="YouTube video player" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  referrerPolicy="strict-origin-when-cross-origin" 
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS SECTION */}
        <section id="testimonials" className="py-24">
          <div className="container mx-auto px-4 md:px-6">
            <SectionHeader title="آراء طلابنا" subtitle="نفخر دائماً بنجاح طلابنا وتفوقهم" />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {testimonials.map((test, idx) => (
                <motion.div
                  key={test.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <Card className="h-full border-border/50 hover:border-primary/30 transition-colors shadow-sm hover:shadow-md bg-card">
                    <CardContent className="p-8">
                      <div className="flex gap-1 mb-6 text-primary">
                        {[...Array(test.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-current" />
                        ))}
                      </div>
                      <p className="text-muted-foreground mb-8 text-lg leading-relaxed italic relative">
                        <span className="text-4xl absolute -top-4 -right-2 text-primary/20">"</span>
                        {test.content}
                        <span className="text-4xl absolute -bottom-6 -left-2 text-primary/20">"</span>
                      </p>
                      <div className="flex items-center gap-4 border-t border-border/50 pt-4">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                          {test.studentName.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-foreground">{test.studentName}</p>
                          <p className="text-sm text-muted-foreground">طالب مميز</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION / FOOTER */}
        <section id="contact" className="bg-foreground text-background py-20 mt-10 rounded-t-[3rem] relative overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary rounded-full blur-[100px]"></div>
          </div>
          
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
              
              <div>
                <h2 className="text-3xl md:text-5xl font-bold mb-6 text-background">
                  جاهز لتبدأ رحلة <span className="text-primary">التفوق</span>؟
                </h2>
                <p className="text-background/70 text-lg mb-10 max-w-lg">
                  لا تتردد في التواصل معنا لمعرفة المواعيد المتاحة وحجز مكانك في المجموعات القادمة.
                </p>
                
                <div className="flex flex-col gap-6">
                  <a href={`tel:${contact.phone1}`} className="flex items-center gap-4 group p-4 rounded-2xl bg-background/5 hover:bg-background/10 transition-colors border border-background/10">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-background/60 mb-1">اتصل بنا</p>
                      <p className="text-xl font-bold font-sans tracking-wider" dir="ltr">{contact.phone1}</p>
                    </div>
                  </a>
                  
                  <a href={`tel:${contact.phone2}`} className="flex items-center gap-4 group p-4 rounded-2xl bg-background/5 hover:bg-background/10 transition-colors border border-background/10">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-background/60 mb-1">رقم إضافي</p>
                      <p className="text-xl font-bold font-sans tracking-wider" dir="ltr">{contact.phone2}</p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="bg-background text-foreground rounded-3xl p-8 md:p-12 shadow-2xl relative">
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary rounded-full blur-2xl opacity-30"></div>
                
                <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                  <Map className="w-6 h-6 text-primary" />
                  تواصل سريع
                </h3>
                
                <Button 
                  onClick={openWhatsApp}
                  className="w-full h-16 text-lg rounded-xl mb-6 bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 flex items-center justify-center gap-3"
                >
                  <MessageCircle className="w-6 h-6" />
                  تواصل عبر الواتساب
                </Button>
                
                <div className="relative flex py-5 items-center">
                  <div className="flex-grow border-t border-border"></div>
                  <span className="flex-shrink-0 mx-4 text-muted-foreground text-sm">أو تابعنا على</span>
                  <div className="flex-grow border-t border-border"></div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <a 
                    href={contact.youtube}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-col items-center justify-center gap-3 p-4 rounded-xl border-2 border-border hover:border-[#FF0000] hover:bg-[#FF0000]/5 transition-colors group"
                  >
                    <SiYoutube className="w-8 h-8 text-muted-foreground group-hover:text-[#FF0000] transition-colors" />
                    <span className="font-medium">يوتيوب</span>
                  </a>
                  <a 
                    href={contact.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-col items-center justify-center gap-3 p-4 rounded-xl border-2 border-border hover:border-[#1877F2] hover:bg-[#1877F2]/5 transition-colors group"
                  >
                    <SiFacebook className="w-8 h-8 text-muted-foreground group-hover:text-[#1877F2] transition-colors" />
                    <span className="font-medium">فيسبوك</span>
                  </a>
                </div>
              </div>
              
            </div>
            
            <div className="mt-20 pt-8 border-t border-background/10 text-center text-background/50 text-sm">
              <p>© {new Date().getFullYear()} مستر محمد اللورد. جميع الحقوق محفوظة.</p>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}

// Component for displaying individual centers
function CenterCard({ center, delay }: { center: any, delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay }}
    >
      <Card className="h-full border border-border/50 hover:border-primary/50 transition-all hover:shadow-lg group bg-card overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1 h-full bg-primary transform scale-y-0 group-hover:scale-y-100 transition-transform origin-bottom duration-300"></div>
        <CardContent className="p-6">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
            <MapPin className="w-5 h-5 text-primary group-hover:text-primary-foreground transition-colors" />
          </div>
          <h3 className="font-bold text-lg mb-2 text-foreground">{center.name}</h3>
          <p className="text-muted-foreground flex items-center gap-2 text-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-primary/50"></span>
            {center.location}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
