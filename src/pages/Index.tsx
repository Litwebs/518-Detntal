import { openingHours as hours, lunchClosureNotice } from "@/data/openingHours";
import { Link } from "react-router-dom";
import {
  Phone,
  Calendar,
  Stethoscope,
  Users,
  Heart,
  Smile,
  ShieldCheck,
  GraduationCap,
  Home as HomeIcon,
  Clock,
  MapPin,
  Mail,
  ArrowRight,
  Sparkles,
  Search,
  Syringe,
  Crown,
  MessageCircle,
  Camera,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import heroImg from "@/assets/img1.JPG?url";
import { team } from "@/data/team";

function AnimatedSection({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}
    >
      {children}
    </div>
  );
}

const treatments = [
  { name: "Examination", icon: Search, desc: "Comprehensive dental check-ups" },
  {
    name: "Hygiene",
    icon: Sparkles,
    desc: "Professional cleaning & prevention",
  },
  {
    name: "Composite Fillings",
    icon: Smile,
    desc: "Tooth-coloured restorations",
  },
  { name: "Crowns & Bridges", icon: Crown, desc: "Restore damaged teeth" },
  { name: "Dentures", icon: Smile, desc: "Removable tooth replacements" },
  { name: "Root Canal", icon: Syringe, desc: "Save infected teeth" },
  {
    name: "Composite Bonding & Veneers",
    icon: Sparkles,
    desc: "Cosmetic smile enhancement",
  },
  { name: "Teeth Whitening", icon: Smile, desc: "Professional teeth whitening" },
  { name: "Clear Aligners", icon: Smile, desc: "Clear aligner orthodontics" },
  { name: "Implants", icon: Syringe, desc: "Permanent tooth replacement" },
];

const whyChoose = [
  {
    title: "NHS & Private Treatments",
    desc: "Comprehensive care options for all patients",
    icon: ShieldCheck,
  },
  {
    title: "Continuing Professional Education",
    desc: "Always learning the latest techniques",
    icon: GraduationCap,
  },
  {
    title: "Caring Relaxed Environment",
    desc: "A warm, friendly atmosphere for every visit",
    icon: Heart,
  },
  {
    title: "Husband & Wife Led Practice",
    desc: "Personal, family-run dental care",
    icon: Users,
  },
];


const teamPreview = team.slice(0, 4);

export default function Index() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    consent: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.consent) {
      toast({
        title: "Please fill all required fields",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Message sent!",
      description: "We'll get back to you shortly.",
    });
    setFormData({ name: "", phone: "", email: "", consent: false });
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="home-hero relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt="518 Dental practice reception area"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/50" />
        </div>
        <div className="relative container mx-auto px-4 py-24 md:py-36 lg:py-40">
          <div className="max-w-3xl">
            <p className="mb-6 text-xs tracking-[.22em] text-[#dab783] uppercase animate-fade-up">518 Dental · Rochdale</p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-normal text-primary-foreground leading-tight mb-6 animate-fade-up">
              Family Dental Care Delivered With a Smile
            </h1>
            <p className="max-w-xl text-base md:text-lg text-primary-foreground/80 mb-8 animate-fade-up-delay-1">
              Welcome to 518 Dental, a modern dental practice in Rochdale
              providing both NHS and private treatments in a caring, relaxed
              environment.
            </p>
            <div className="flex flex-wrap gap-3 animate-fade-up-delay-2">
              <Button
                asChild
                size="lg"
              >
                <Link to="/free-consultation">
                  <MessageCircle className="mr-2 h-4 w-4" /> Free Online Consultation
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="hero-secondary">
                <Link to="/treatments">Explore treatments</Link>
              </Button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/85">Tell us about your smile and add optional photos. No obligation to proceed. Prefer to call? <a href="tel:01706527127" className="font-medium underline underline-offset-4">01706 527127</a></p>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-warm-white py-12 md:py-16" aria-labelledby="home-consultation-heading">
        <div className="container mx-auto grid items-center gap-8 px-4 lg:grid-cols-[1.1fr_1fr_auto]">
          <div>
            <p className="mb-3 text-xs font-semibold tracking-[.16em] text-secondary">START WITH A CONVERSATION</p>
            <h2 id="home-consultation-heading" className="font-serif text-3xl font-medium leading-tight md:text-4xl">Your questions. Your smile.<br />A free first step.</h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">Not sure which treatment is right for you? Share what you’d like help with, and we’ll get in touch to discuss your options.</p>
          </div>
          <ul className="grid gap-4 text-sm leading-relaxed text-foreground">
            <li className="flex items-center gap-3"><MessageCircle className="h-5 w-5 shrink-0 text-secondary" /> Tell us about your concerns or goals</li>
            <li className="flex items-center gap-3"><Camera className="h-5 w-5 shrink-0 text-secondary" /> Add up to 10 photos, if you’d like</li>
            <li className="flex items-center gap-3"><Check className="h-5 w-5 shrink-0 text-secondary" /> Hear from the team, with no obligation</li>
          </ul>
          <Button asChild size="lg" variant="secondary" className="h-auto min-h-12 w-full whitespace-normal py-3 lg:w-auto">
            <Link to="/free-consultation">Request a free consultation</Link>
          </Button>
        </div>
      </section>

      {/* Trust Bar */}
      <AnimatedSection>
        <section className="py-16 bg-card">
          <div className="container mx-auto px-4">
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  icon: Users,
                  title: "Experienced Team",
                  desc: "Led by husband and wife dentists with years of expertise",
                },
                {
                  icon: Heart,
                  title: "Patient-Focused Care",
                  desc: "Your comfort and wellbeing is our top priority",
                },
                {
                  icon: HomeIcon,
                  title: "Modern Practice",
                  desc: "State-of-the-art equipment in a welcoming environment",
                },
              ].map((item) => (
                <Card
                  key={item.title}
                  className="border border-border transition-all duration-300"
                >
                  <CardContent className="flex items-start gap-4 p-6">
                    <div className="bg-secondary/10 p-3">
                      <item.icon className="h-6 w-6 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-serif text-lg font-semibold mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {item.desc}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Treatments Preview */}
      <AnimatedSection>
        <section className="py-20 bg-warm-white">
          <div className="container mx-auto px-4">
            <SectionHeading
              title="Our Treatments"
              subtitle="Comprehensive dental care for the whole family"
            />
            <div className="treatment-grid grid sm:grid-cols-2 lg:grid-cols-5">
              {treatments.map((t) => (
                <Link key={t.name} to="/treatments">
                  <Card className="h-full border border-border transition-all duration-300 group cursor-pointer">
                    <CardContent className="p-6 text-left">
                      <div className="mb-5 bg-secondary/10 p-3 w-fit group-hover:bg-secondary/20 transition-colors">
                        <t.icon className="h-5 w-5 text-secondary" />
                      </div>
                      <h3 className="font-serif text-xl font-medium mb-2">
                        {t.name}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">{t.desc}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button
                asChild
                variant="outline"
              >
                <Link to="/treatments">
                  View All Treatments
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Why Choose Us */}
      <AnimatedSection>
        <section className="py-20 bg-card">
          <div className="container mx-auto px-4">
            <SectionHeading
              title="Why Choose 518 Dental"
              subtitle="Dedicated to providing exceptional dental care"
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {whyChoose.map((item) => (
                <Card
                  key={item.title}
                  className="border border-secondary/20 hover:border-secondary/40 transition-all duration-300"
                >
                  <CardContent className="p-6 text-center">
                    <div className="mx-auto mb-4 bg-secondary/10 p-4 w-fit">
                      <item.icon className="h-6 w-6 text-secondary" />
                    </div>
                    <h3 className="font-serif text-lg font-semibold mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Team Preview */}
      <AnimatedSection>
        <section className="py-20 bg-warm-white">
          <div className="container mx-auto px-4">
            <SectionHeading
              title="Meet Our Team"
              subtitle="Husband and wife led practice committed to your dental health"
            />
            <div className="mx-auto mb-10 max-w-4xl border border-secondary/20 bg-card p-8 text-center md:p-10">
              <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                Dr Lawiza Kiani and Dr Sajid Malik are the proud owners and
                principal dentists at 518 Dental. Together, they have built a
                team that shares their values of professionalism, kindness and
                excellence, providing modern dental care in a welcoming,
                patient-focused environment.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4 max-w-6xl mx-auto">
              {teamPreview.map((member) => (
                <Card
                  key={member.name}
                  className="overflow-hidden border border-border transition-all duration-300"
                >
                  <CardContent className="p-6">
                    <div className="mb-5 mx-auto flex aspect-square w-full max-w-64 items-center justify-center overflow-hidden border-4 border-secondary/20 bg-secondary/10">
                      {member.image ? (
                        <img src={member.image} alt={member.name} className={`h-full w-full object-cover object-center ${member.portraitClass ?? ""}`} loading="lazy" decoding="async" />
                      ) : (
                        <span className="font-serif text-3xl text-secondary" aria-hidden="true">
                          {member.name.replace(/^(Dr|Mr|Ms|Mrs)\s+/, "").split(" ").map((name) => name[0]).join("")}
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-center mb-1">
                      {member.name}
                    </h3>
                    <p className="text-sm text-secondary text-center">
                      {member.role}
                    </p>
                    <p className="mb-3 text-xs uppercase tracking-[0.2em] text-muted-foreground text-center">
                      {member.gdc ? `GDC No ${member.gdc}` : "Dental Surgeon"}
                    </p>
                    <p className="text-sm text-muted-foreground text-center">
                      {member.short}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button
                asChild
                variant="outline"
              >
                <Link to="/meet-the-team">
                  Meet The Team
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Opening Times + Map */}
      <AnimatedSection>
        <section className="py-20 bg-card">
          <div className="container mx-auto px-4">
            <SectionHeading
              title="Find Us"
              subtitle="Conveniently located on Bury Road, Rochdale"
            />
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <Card className="border border-border">
                  <CardContent className="p-6">
                    <h3 className="font-serif text-xl font-semibold mb-4 flex items-center gap-2">
                      <Clock className="h-5 w-5 text-secondary" /> Opening Hours
                    </h3>
                    <div className="space-y-2">
                      {hours.map((h) => (
                        <div
                          key={h.day}
                          className="flex items-start justify-between gap-3 text-sm py-1 border-b border-border last:border-0"
                        >
                          <span className="shrink-0 font-medium">{h.day}</span>
                          <div className="text-right text-muted-foreground">
                            <span className="block">{h.time}</span>
                            {h.lunch && <span className="mt-0.5 block text-xs">Lunch: {h.lunch}</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{lunchClosureNotice}</p>
                    <div className="mt-6 space-y-2 text-sm">
                      <a
                        href="tel:01706527127"
                        className="flex items-center gap-2 text-foreground hover:text-secondary transition-colors"
                      >
                        <Phone className="h-4 w-4 text-secondary" /> 01706
                        527127
                      </a>
                      <a
                        href="mailto:admin@518dental.co.uk"
                        className="flex items-center gap-2 text-foreground hover:text-secondary transition-colors"
                      >
                        <Mail className="h-4 w-4 text-secondary" />{" "}
                        admin@518dental.co.uk
                      </a>
                      <div className="flex items-start gap-2">
                        <MapPin className="h-4 w-4 text-secondary mt-0.5" />
                        518A Bury Road, Rochdale, OL11 4DQ
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              <div className="overflow-hidden min-h-[350px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2370.5!2d-2.1677!3d53.6078!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487bb9a57a2b1d1f%3A0x518dental!2s518A+Bury+Rd%2C+Rochdale+OL11+4DQ!5e0!3m2!1sen!2suk!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: "350px" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="518 Dental Location"
                />
              </div>
            </div>
            <div className="text-center mt-8">
              <Button
                asChild
              >
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=518A+Bury+Road+Rochdale+OL11+4DQ"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MapPin className="mr-2 h-4 w-4" /> Get Directions
                </a>
              </Button>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* CTA Banner */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold mb-4">
            Ready to Book Your Appointment?
          </h2>
          <div className="mx-auto h-1 w-16 bg-secondary mb-6" />
          <p className="text-primary-foreground/70 mb-8 max-w-xl mx-auto">
            We'd love to hear from you. Get in touch today to schedule your
            visit.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              asChild
              size="lg"
            >
              <a href="tel:01706527127">
                <Phone className="mr-2 h-4 w-4" /> Call 01706 527127
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="secondary"
            >
              <Link to="/contact">
                <Calendar className="mr-2 h-4 w-4" /> Enquire Online
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <AnimatedSection>
        <section className="py-20 bg-warm-white">
          <div className="container mx-auto px-4 max-w-lg">
            <SectionHeading
              title="Get In Touch"
              subtitle="Send us a quick message and we'll get back to you"
            />
            <Card className="border border-border">
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="flex items-start gap-2">
                    <input
                      type="checkbox"
                      id="consent"
                      checked={formData.consent}
                      onChange={(e) =>
                        setFormData({ ...formData, consent: e.target.checked })
                      }
                      className="mt-1"
                      required
                    />
                    <Label
                      htmlFor="consent"
                      className="text-sm text-muted-foreground leading-relaxed"
                    >
                      I consent to 518 Dental storing my data to respond to my
                      enquiry.
                    </Label>
                  </div>
                  <Button
                    type="submit"
                    className="w-full"
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>
      </AnimatedSection>
    </Layout>
  );
}
