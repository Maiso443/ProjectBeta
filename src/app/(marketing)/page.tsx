import Link from "next/link"
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  Route,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const features = [
  {
    icon: Route,
    title: "Learning Plan",
    description:
      "A day-by-day path through the exam objectives. You always know what to study next.",
  },
  {
    icon: BookOpen,
    title: "Written Resources",
    description:
      "Focused study material covering every topic on the CCNA 200-301 — no padding, no detours.",
  },
  {
    icon: ClipboardCheck,
    title: "Exam Quizzes",
    description:
      "Practice questions written in the format of the real exam, so the test day feels familiar.",
  },
]

const planSteps = [
  {
    day: 1,
    title: "Theory",
    description: "Read a focused written guide on the day's topic.",
  },
  {
    day: 2,
    title: "Quiz",
    description: "Answer exam-style questions on what you covered.",
  },
  {
    day: 3,
    title: "Review",
    description: "Reinforce weak spots before moving on.",
  },
  {
    day: 4,
    title: "Next topic",
    description: "Move forward with the plan, no second-guessing.",
  },
]

const faqs = [
  {
    question: "Which CCNA exam does this cover?",
    answer:
      "The current CCNA 200-301 exam. That's the only Cisco associate-level certification right now, and it's the one this site is built for end to end.",
  },
  {
    question: "Do I need prior networking experience?",
    answer:
      "No prior experience is required. The learning plan starts from networking fundamentals and builds up from there. Familiarity with computers helps, but you don't need an IT job or a degree to start.",
  },
  {
    question: "How long does it take to finish?",
    answer:
      "It depends on how many hours per week you can put in. The plan is designed to be followed at your own pace — most candidates land somewhere between two and four months.",
  },
  {
    question: "Is this a replacement for hands-on labs?",
    answer:
      "No. Hands-on practice with Packet Tracer or real equipment is essential for the CCNA, and you should plan to do it. This site covers theory, structured study, and exam-style questions — the parts most candidates struggle to organize on their own.",
  },
  {
    question: "When does this launch and is it free?",
    answer:
      "It's currently in development. Pricing and launch timing will be announced before sign-ups open.",
  },
]

export default function Home() {
  return (
    <>
      <section className="border-b border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full border border-border bg-card px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              CCNA 200-301
            </span>
            <h1 className="mt-6 text-5xl font-semibold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Built for the CCNA.
              <br />
              <span className="text-primary">Nothing else.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
              A structured learning plan, written resources, and exam-style quizzes — focused entirely on the 200-301.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-11 w-full px-6 text-sm sm:w-auto">
                <Link href="/signup">
                  Topic Checkup
                  <ArrowRight className="ml-1 size-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="ghost"
                className="h-11 w-full px-6 text-sm sm:w-auto"
              >
                <Link href="#learning-plan">See the plan</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="border-b border-border/60">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Features
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Three things, done well.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              No bloated feature list. The CCNA needs a plan, the material to follow it, and questions that match the exam. That&rsquo;s what&rsquo;s here.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <div
                  key={feature.title}
                  className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-foreground/30"
                >
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section id="learning-plan" className="border-b border-border/60 bg-muted/40">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Sequential Learning Path
              </span>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                One day at a time.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                The CCNA is a wide exam. Instead of dropping a thousand-page book on your desk, the plan breaks it into days. Theory one day. Quiz the next. Review. Move on.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                You always know where you are and what comes next — and the structure stays the same from day one to exam day.
              </p>
            </div>

            <ol className="relative space-y-8 border-l border-border pl-10">
              {planSteps.map((step) => (
                <li key={step.day} className="relative">
                  <span className="absolute -left-[2.625rem] flex size-7 items-center justify-center rounded-full border border-border bg-background text-xs font-semibold text-primary">
                    {step.day}
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Day {step.day}
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="faq" className="border-b border-border/60">
        <div className="mx-auto max-w-3xl px-6 py-20 md:py-28">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            FAQ
          </span>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Questions, answered honestly.
          </h2>

          <Accordion type="single" collapsible className="mt-10 w-full">
            {faqs.map((faq, idx) => (
              <AccordionItem key={faq.question} value={`item-${idx}`}>
                <AccordionTrigger className="py-5 text-left text-base font-medium text-foreground">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="bg-foreground text-background">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center md:py-28">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            A clear path. From day one to exam day.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-background/70 sm:text-lg">
            projectbeta is in development. Be first in line when sign-ups open.
          </p>
          <div className="mt-10">
            <Button
              asChild
              size="lg"
              className="h-11 bg-primary px-6 text-sm text-primary-foreground hover:bg-primary/90"
            >
              <Link href="/signup">
                Topic Checkup
                <ArrowRight className="ml-1 size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
