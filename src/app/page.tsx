import { Faq } from "@/components/home/faq";
import { Founder } from "@/components/home/founder";
import { Hero } from "@/components/home/hero";
import { Offers } from "@/components/home/offers";
import { Process } from "@/components/home/process";
import { ScrollBeam } from "@/components/home/scroll-beam";
import { Work } from "@/components/home/work";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

/**
 * The homepage, in the order a prospective client asks: what do you do (the
 * offer, with a live system as proof, then the services with prices), what
 * have you built, how does it work, who are you, questions, then how to start
 * (the contact section in SiteFooter). The full feature catalogue has its own
 * page at /features. Keep NAV_ITEMS in step with the section ids.
 *
 * `.beam-scope` wraps the sections so the scroll beam can run from the first
 * section after the hero down to the contact section, which SiteFooter renders.
 */
export default function Home() {
  return (
    <>
      <SiteHeader />
      <div className="beam-scope">
        <ScrollBeam />
        <main id="main">
          <Hero />
          <Offers />
          <Work />
          <Process />
          <Founder />
          <Faq />
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
