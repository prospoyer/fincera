"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, RotateCcw } from "lucide-react";
import {
  describeAnswers,
  scopeQuestions,
  scoreScope,
  SCOPE_STORAGE_KEY,
  type ScopeAnswers,
} from "@/lib/scoping";
import { m } from "motion/react";
import {
  StepTransition,
  StaggerIn,
  staggerItem,
} from "@/components/motion/step-transition";
import { MotionProvider } from "@/components/motion/motion-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Five questions, then a scope — never a price.
 *
 * Fincera quotes on the health check, so this deliberately stops at "here is
 * the shape of the engagement and what it covers". Handing over a number here
 * would recreate exactly the problem that removing the price table solved.
 *
 * The answers travel to the booking form through sessionStorage rather than
 * the URL, so the prefill survives without putting the visitor's business
 * details into a link they might share.
 */
export function ScopingTool() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState<ScopeAnswers>({});

  const done = step >= scopeQuestions.length;
  const current = scopeQuestions[step];
  const result = useMemo(() => scoreScope(answers), [answers]);
  const progress = Math.round((step / scopeQuestions.length) * 100);

  const choose = (value: string) => {
    if (!current) return;
    setAnswers((prev) => ({ ...prev, [current.id]: value }));
    setDirection(1);
    setStep((s) => s + 1);
  };

  const handoff = () => {
    try {
      sessionStorage.setItem(
        SCOPE_STORAGE_KEY,
        describeAnswers(answers, result)
      );
    } catch {
      // Private mode or storage disabled: the form simply opens empty.
    }
    router.push("/book#contact-form");
  };

  return (
    <MotionProvider>
    <div className="flex h-full min-h-[26rem] flex-col border-0 bg-card">
      {/* Progress reads as a filling rule, not a badge counter. */}
      <div className="flex items-center justify-between gap-4 border-b border-border px-6 py-5 sm:px-9">
        <span className="font-display text-sm font-semibold">
          {done ? "Your scope" : `Question ${step + 1} of ${scopeQuestions.length}`}
        </span>
        <span
          className="h-1 w-24 overflow-hidden rounded-full bg-border sm:w-40"
          aria-hidden
        >
          <span
            className="block h-full rounded-full bg-accent transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ width: `${done ? 100 : progress}%` }}
          />
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-center p-6 sm:p-9">
        <StepTransition stepKey={done ? "result" : step} direction={direction}>
        {!done && current ? (
          <div>
            <h3 className="display-md font-display">{current.question}</h3>
            <p className="mt-3 text-sm text-muted-foreground sm:text-base">
              {current.help}
            </p>

            <StaggerIn className="mt-7 grid gap-3">
              {current.options.map((option) => (
                <m.button
                  variants={staggerItem}
                  key={option.value}
                  type="button"
                  onClick={() => choose(option.value)}
                  className={cn(
                    "group flex min-h-12 items-center justify-between gap-4 rounded-[3px] border border-border bg-card px-4 py-3 text-left text-base transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    "hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_12px_28px_-18px_oklch(0.21_0.035_240/0.5)]",
                    "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                    answers[current.id] === option.value &&
                      "border-primary/50 bg-primary/[0.04]"
                  )}
                >
                  <span>{option.label}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                </m.button>
              ))}
            </StaggerIn>

            {step > 0 ? (
              <Button
                type="button"
                variant="link"
                className="mt-6 h-auto p-0 text-sm"
                onClick={() => {
                  setDirection(-1);
                  setStep((s) => Math.max(0, s - 1));
                }}
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
            ) : null}
          </div>
        ) : (
          <div>
            <p className="eyebrow text-primary">{result.tier}</p>
            <h3 className="display-md mt-4 font-display">{result.headline}</h3>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              {result.summary}
            </p>

            <ul className="rule mt-7 space-y-3 pt-6">
              {result.includes.map((item) => (
                <li key={item} className="flex gap-3 text-sm sm:text-base">
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/25"
                    aria-hidden
                  >
                    <Check className="h-3 w-3 text-primary" strokeWidth={3} />
                  </span>
                  <span className="text-foreground/85">{item}</span>
                </li>
              ))}
            </ul>

            {/* Stating this plainly matters: the tool must not look like it
                quoted, or it becomes the price list we just removed. */}
            <p className="mt-7 rounded-[3px] border border-border bg-muted/50 p-4 text-sm leading-relaxed text-muted-foreground">
              This is a scope, not a quote. The monthly figure comes from the
              free health check, once someone has seen the actual books.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                type="button"
                variant="gold"
                size="cta-lg"
                className="w-full sm:w-auto"
                onClick={handoff}
              >
                Send this scope and get my number
                <ArrowUpRight className="h-5 w-5" />
              </Button>
              <Button
                type="button"
                variant="quiet"
                size="cta-lg"
                className="w-full sm:w-auto"
                onClick={() => {
                  setDirection(-1);
                  setAnswers({});
                  setStep(0);
                }}
              >
                <RotateCcw className="h-4 w-4" />
                Start again
              </Button>
            </div>
          </div>
        )}
        </StepTransition>
      </div>
    </div>
    </MotionProvider>
  );
}
