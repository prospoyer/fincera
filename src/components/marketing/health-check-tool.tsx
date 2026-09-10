"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowUpRight, AlertTriangle, Check, RotateCcw } from "lucide-react";
import {
  describeHealth,
  healthQuestions,
  scoreHealth,
  HEALTH_STORAGE_KEY,
  type HealthAnswers,
} from "@/lib/tools";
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
 * Six questions, then a diagnosis of what is drifting.
 *
 * Like the scoping tool, this stops short of anything it has not earned: it
 * reports back what the visitor told us and names the risk attached to each
 * answer. It does not score books nobody has looked at, and it says so — a
 * grade implying an audit we have not performed would be the same class of
 * overclaim as the package prices we removed.
 */
export function HealthCheckTool() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState<HealthAnswers>({});

  const done = step >= healthQuestions.length;
  const current = healthQuestions[step];
  const result = useMemo(() => scoreHealth(answers), [answers]);
  const progress = Math.round((step / healthQuestions.length) * 100);

  const choose = (value: string) => {
    if (!current) return;
    setAnswers((prev) => ({ ...prev, [current.id]: value }));
    setDirection(1);
    setStep((s) => s + 1);
  };

  const handoff = () => {
    try {
      sessionStorage.setItem(
        HEALTH_STORAGE_KEY,
        describeHealth(answers, result)
      );
    } catch {
      // Storage unavailable: the form simply opens empty.
    }
    router.push("/book#contact-form");
  };

  const bandTone =
    result.band === "Healthy"
      ? "text-primary"
      : result.band === "Slipping"
        ? "text-accent-foreground"
        : "text-destructive";

  return (
    <MotionProvider>
    <div className="flex h-full min-h-[26rem] flex-col border-0 bg-card">
      <div className="flex items-center justify-between gap-4 border-b border-border px-6 py-5 sm:px-9">
        <span className="font-display text-sm font-semibold">
          {done
            ? "Your result"
            : `Question ${step + 1} of ${healthQuestions.length}`}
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
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className={cn("eyebrow", bandTone)}>{result.band}</p>
                <h3 className="display-md mt-4 font-display">
                  {result.headline}
                </h3>
              </div>
              <p className="figure-xl text-foreground">
                {result.score}
                <span className="text-base font-normal tracking-normal text-muted-foreground">
                  /{result.max}
                </span>
              </p>
            </div>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              {result.summary}
            </p>

            {result.risks.length > 0 ? (
              <ul className="rule mt-7 space-y-4 pt-6">
                {result.risks.map((risk) => (
                  <li key={risk} className="flex gap-3 text-sm sm:text-base">
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-foreground"
                      strokeWidth={2.5}
                      aria-hidden
                    />
                    <span className="text-foreground/85">{risk}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="rule mt-7 flex gap-3 pt-6 text-sm sm:text-base">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                  strokeWidth={3}
                  aria-hidden
                />
                <span className="text-foreground/85">
                  Nothing flagged from your answers.
                </span>
              </p>
            )}

            {/* The honest limit of this tool, stated where it cannot be missed. */}
            <p className="mt-7 rounded-[3px] border border-border bg-muted/50 p-4 text-sm leading-relaxed text-muted-foreground">
              This reflects what you told us, not a review of your ledgers.
              Nobody has looked at your books yet. The free health check is
              where someone actually opens them.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                type="button"
                variant="gold"
                size="cta-lg"
                className="w-full sm:w-auto"
                onClick={handoff}
              >
                Send this and book the real check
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
