"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardSixteen from '@/components/sections/feature/FeatureCardSixteen';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import TestimonialCardTwelve from '@/components/sections/testimonial/TestimonialCardTwelve';
import { Award, Facebook, Globe, Linkedin, ShieldCheck, Smile, TrendingUp } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="compact"
        sizing="largeSizeMediumTitles"
        background="fluid"
        cardStyle="gradient-radial"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Sunwealth"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "gradient-bars",
      }}
      title="Secure Your Financial Future"
      description="Expert financial consulting based in Miami, dedicated to growing and protecting your wealth with tailored strategies."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/happy-mature-businessman-showing-thumb-up_1262-3024.jpg",
          alt: "Client",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-businessman-standing-airport-terminal_107420-85070.jpg",
          alt: "Client",
        },
        {
          src: "http://img.b2bpic.net/free-photo/serious-beautiful-businesswoman-standing-window_1262-1913.jpg",
          alt: "Client",
        },
        {
          src: "http://img.b2bpic.net/free-photo/modern-office-composition-with-businessman_23-2147900145.jpg",
          alt: "Client",
        },
        {
          src: "http://img.b2bpic.net/free-photo/authentic-small-youthful-marketing-agency_23-2150167349.jpg",
          alt: "Client",
        },
      ]}
      avatarText="Trusted by 500+ satisfied clients"
      buttons={[
        {
          text: "Book Consultation",
          href: "#contact",
        },
      ]}
      buttonAnimation="slide-up"
      marqueeItems={[
        {
          type: "text",
          text: "Investment Management",
        },
        {
          type: "text",
          text: "Retirement Planning",
        },
        {
          type: "text",
          text: "Wealth Preservation",
        },
        {
          type: "text",
          text: "Tax Strategy",
        },
        {
          type: "text",
          text: "Estate Planning",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="Decades of Financial Expertise"
      description="Located in the heart of Miami, Sunwealth Management provides comprehensive investment and retirement planning solutions designed to help you achieve your long-term goals."
      imageSrc="http://img.b2bpic.net/free-photo/people-working-elegant-cozy-office-space_23-2149548715.jpg"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      negativeCard={{
        items: [
          "High-risk speculation",
          "Hidden management fees",
          "One-size-fits-all advice",
          "Short-term volatility focus",
          "Lack of transparency",
        ],
      }}
      positiveCard={{
        items: [
          "Tailored wealth strategies",
          "Transparent fee structure",
          "Comprehensive retirement planning",
          "Personalized risk assessment",
          "Holistic financial health",
        ],
      }}
      title="Comprehensive Financial Solutions"
      description="Our expert-led services cover every aspect of your financial journey."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          icon: TrendingUp,
          title: "Assets Managed",
          value: "$500M+",
        },
        {
          id: "m2",
          icon: Smile,
          title: "Happy Clients",
          value: "1,200+",
        },
        {
          id: "m3",
          icon: Award,
          title: "Years Experience",
          value: "14+",
        },
        {
          id: "m4",
          icon: ShieldCheck,
          title: "Success Rate",
          value: "99%",
        },
        {
          id: "m5",
          icon: Globe,
          title: "Markets Served",
          value: "12+",
        },
      ]}
      title="Our Impact in Numbers"
      description="Tangible results for our clients since 2010."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwelve
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Robert Smith",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-mature-businessman-showing-thumb-up_1262-3024.jpg",
        },
        {
          id: "2",
          name: "Maria Gonzalez",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-businessman-standing-airport-terminal_107420-85070.jpg",
        },
        {
          id: "3",
          name: "David Chen",
          imageSrc: "http://img.b2bpic.net/free-photo/serious-beautiful-businesswoman-standing-window_1262-1913.jpg",
        },
        {
          id: "4",
          name: "Sarah Miller",
          imageSrc: "http://img.b2bpic.net/free-photo/modern-office-composition-with-businessman_23-2147900145.jpg",
        },
        {
          id: "5",
          name: "James Wilson",
          imageSrc: "http://img.b2bpic.net/free-photo/authentic-small-youthful-marketing-agency_23-2150167349.jpg",
        },
      ]}
      cardTitle="What Our Clients Say"
      cardTag="Testimonials"
      cardAnimation="slide-up"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "How do I get started?",
          content: "Schedule your initial consultation through our website or call us at 305-534-7000.",
        },
        {
          id: "f2",
          title: "Do you charge upfront fees?",
          content: "We prioritize transparency. Fees are disclosed clearly before any agreement is signed.",
        },
        {
          id: "f3",
          title: "Is my information private?",
          content: "Security and confidentiality are cornerstones of our client service.",
        },
        {
          id: "f4",
          title: "What is the minimum investment?",
          content: "We work with clients at various life stages and financial levels. Contact us for details.",
        },
        {
          id: "f5",
          title: "Can I meet in person?",
          content: "Absolutely. Our Miami office is open for scheduled consultations.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/close-up-nurse-helping-diabetic-person-checking-their-glucose-levels_23-2150766877.jpg"
      title="Common Financial Questions"
      description="Get answers to frequently asked questions about our process."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="Get in touch"
      title="Ready to Plan Your Future?"
      description="Call us today to schedule your confidential consultation."
      buttons={[
        {
          text: "Call +1 305-534-7000",
          href: "tel:+13055347000",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Sunwealth Management"
      copyrightText="© 2025 Sunwealth Management | 114 NW 25th St, Miami, FL 33127"
      socialLinks={[
        {
          icon: Linkedin,
          href: "#",
          ariaLabel: "LinkedIn",
        },
        {
          icon: Facebook,
          href: "#",
          ariaLabel: "Facebook",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
