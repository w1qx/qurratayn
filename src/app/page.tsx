import { getContent } from '@/lib/api';
import Navbar from '@/components/common/Navbar';
import Hero from '@/components/landing/Hero';
import About from '@/components/landing/About';
import Programs from '@/components/landing/Programs';
import Contact from '@/components/landing/Contact';
import Footer from '@/components/landing/Footer';

// Default content as fallback when API is unavailable
const defaultContent = {
  hero: {
    title: "جمعية قرة عين للناشئين",
    subtitle: "نرعى أطفالكم بالتعليم والترفيه الهادف",
    ctaText: "تعرف علينا"
  },
  about: {
    title: "من نحن",
    description: "جمعية قرة عين للناشئين هي جمعية متخصصة في تعليم الأطفال وتوفير برامج ترفيهية وتعليمية هادفة. نسعى لبناء جيل واعٍ ومبدع من خلال أنشطة متنوعة تجمع بين المتعة والفائدة."
  },
  programs: {
    title: "برامجنا",
    items: [
      {
        id: "1",
        name: "البرنامج التعليمي",
        description: "برامج تعليمية متخصصة لتنمية مهارات الأطفال العقلية والإبداعية",
        icon: "graduation-cap"
      },
      {
        id: "2",
        name: "الأنشطة الترفيهية",
        description: "أنشطة ترفيهية ممتعة تساعد الأطفال على التعلم من خلال اللعب",
        icon: "palette"
      },
      {
        id: "3",
        name: "الرحلات والمخيمات",
        description: "رحلات تعليمية ومخيمات صيفية لتعزيز روح الفريق والمغامرة",
        icon: "tent"
      },
      {
        id: "4",
        name: "المسابقات والجوائز",
        description: "مسابقات تحفيزية مع جوائز قيمة لتشجيع التميز والإبداع",
        icon: "trophy"
      }
    ]
  },
  contact: {
    title: "تواصل معنا",
    address: "المملكة العربية السعودية",
    phone: "+966 xx xxx xxxx",
    email: "info@qurrat-ayn.org"
  }
};

export default async function Home() {
  let content = defaultContent;

  try {
    content = await getContent();
  } catch (error) {
    console.log('Using default content - API not available');
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero content={content.hero} />
        <About content={content.about} />
        <Programs content={content.programs} />
        <Contact content={content.contact} />
        <Footer />
      </main>
    </>
  );
}
