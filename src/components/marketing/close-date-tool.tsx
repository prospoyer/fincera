"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Turns the abstract "closed by the 15th" promise into a date for this
 * visitor. Everything is derived from the start date they pick, so there is
 * nothing to keep in sync and nothing invented.
 *
 * Onboarding runs into the following month when someone starts late in a
 * month, because there is not enough runway to open accounts, get access and
 * still close cleanly. That rule is stated on the result rather than hidden.
 */

const CUTOFF_DAY = 20;

function formatDate(d: Date) {
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function monthName(d: Date) {
  return d.toLocaleDateString("en-US", { month: "long" });
}

export function CloseDateTool() {
  // Empty until chosen: rendering "today" on the server would hydrate wrong.
  const [start, setStart] = useState("");

  const plan = useMemo(() => {
    if (!start) return null;
    const startDate = new Date(`${start}T00:00:00`);
    if (Number.isNaN(startDate.getTime())) return null;

    const lateInMonth = startDate.getDate() > CUTOFF_DAY;
    // The first month we close is this month, or next if there is no runway.
    const closedMonth = new Date(
      startDate.getFullYear(),
      startDate.getMonth() + (lateInMonth ? 1 : 0),
      1
    );
    // Statements land the 15th of the month after the one being closed.
    const closeDate = new Date(
      closedMonth.getFullYear(),
      closedMonth.getMonth() + 1,
      15
    );

    return {
      startDate,
      lateInMonth,
      closedMonth,
      closeDate,
      steps: [
        {
          when: "Days 1 to 3",
          what: "Kickoff call, software access, and your bookkeeper introduced by name.",
        },
        {
          when: "Week 1",
          what: "Chart of accounts reviewed, bank and card feeds connected, opening balances agreed.",
        },
        {
          when: "Weeks 2 to 3",
          what: `${monthName(closedMonth)} transactions categorised and accounts reconciled as they land.`,
        },
        {
          when: "By the 15th",
          what: "CPA review, then statements in your inbox.",
        },
      ],
    };
  }, [start]);

  return (
    <div className="flex h-full min-h-[26rem] flex-col border-0 bg-card">
      <div className="border-b border-border px-5 py-4 sm:px-7">
        <span className="font-display text-sm font-semibold">
          Pick a start date
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-center p-6 sm:p-9">
        <label
          htmlFor="close-start"
          className="block text-base text-foreground"
        >
          When would you want us to start?
        </label>
        <input
          id="close-start"
          type="date"
          value={start}
          onChange={(e) => setStart(e.target.value)}
          className="mt-3 min-h-12 w-full rounded-[3px] border border-border bg-card px-4 text-base focus-visible:border-ring focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:max-w-xs"
        />

        {plan ? (
          <div className="rule mt-8 pt-7">
            <p className="text-base text-muted-foreground">
              Starting {formatDate(plan.startDate)}, your first close would be{" "}
              <strong className="font-semibold text-foreground">
                {monthName(plan.closedMonth)}
              </strong>
              , with statements by{" "}
              <strong className="font-semibold text-foreground">
                {formatDate(plan.closeDate)}
              </strong>
              .
            </p>

            {plan.lateInMonth ? (
              <p className="mt-4 rounded-[3px] border border-border bg-muted/50 p-4 text-sm leading-relaxed text-muted-foreground">
                That start date falls late in the month, so we close{" "}
                {monthName(plan.closedMonth)} rather than the month you join.
                Onboarding properly beats rushing a close we cannot stand
                behind.
              </p>
            ) : null}

            <ol className="mt-7 space-y-0">
              {plan.steps.map((step, index) => (
                <li
                  key={step.when}
                  className={index === 0 ? "pb-5" : "rule pt-5 pb-5"}
                >
                  <p className="eyebrow text-primary">{step.when}</p>
                  <p className="mt-2 text-base leading-relaxed text-foreground/85">
                    {step.what}
                  </p>
                </li>
              ))}
            </ol>

            <Button
              asChild
              variant="gold"
              size="cta-lg"
              className="mt-6 w-full sm:w-auto"
            >
              <Link href="/book">
                Book the free health check
                <ArrowUpRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        ) : (
          <p className="mt-6 text-sm text-muted-foreground">
            Choose a date and we will map the first close against it.
          </p>
        )}
      </div>
    </div>
  );
}
