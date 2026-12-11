"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const COMMAND = "ls other-tech/";

// Timeline in ms after the Skills slide opens: the command types while the
// skill bars are still filling, then the listing prints one item at a time.
const TYPE_START = 900;
const CHAR_MS = 45;
const LIST_START = 1700;
const ITEM_MS = 70;

// One entry per visible change; `step` counts how many have happened
function schedule(itemCount: number) {
  const times: number[] = [];
  for (let i = 1; i <= COMMAND.length; i++) times.push(TYPE_START + i * CHAR_MS);
  times.push(TYPE_START + COMMAND.length * CHAR_MS + 150); // typing caret goes away
  for (let i = 0; i < itemCount; i++) times.push(LIST_START + i * ITEM_MS);
  times.push(LIST_START + itemCount * ITEM_MS + 150); // fresh prompt
  return times;
}

const CARET =
  "inline-block w-[7px] h-[13px] sm:w-2 sm:h-[15px] align-[-2px] bg-orange-500 dark:bg-[#88ff69]";

export default function OtherTech({
  items,
  label,
  play,
}: {
  items: string[];
  label: string;
  play: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const total = COMMAND.length + 1 + items.length + 1;
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!play) {
      setStep(0);
      return;
    }
    if (reduceMotion) {
      setStep(total);
      return;
    }
    const timers = schedule(items.length).map((t, i) =>
      setTimeout(() => setStep(i + 1), t),
    );
    return () => timers.forEach(clearTimeout);
  }, [play, reduceMotion, items.length, total]);

  const typed = Math.min(step, COMMAND.length);
  const typing = step <= COMMAND.length;
  const printed = Math.max(0, step - COMMAND.length - 1);
  const done = step === total;

  return (
    <div className="mt-6 sm:mt-8 font-mono font-normal text-xs sm:text-sm leading-[1.75]">
      <p aria-hidden="true">
        <span className="text-orange-500 dark:text-[#88ff69]">$</span>{" "}
        <span data-terminal-command>{COMMAND.slice(0, typed)}</span>
        {typing && <span className={CARET} />}
      </p>
      {/* Every item is in the DOM from the start (for search engines and
          screen readers); the animation only fades them in */}
      <ul
        aria-label={label}
        className="grid grid-cols-[repeat(3,max-content)] sm:grid-cols-[repeat(4,max-content)] gap-x-[18px] sm:gap-x-8 text-[#735834] dark:text-[#7f9686]"
      >
        {items.map((item, i) => (
          <li
            key={item}
            className="transition-[opacity,color] duration-150 hover:text-orange-500 dark:hover:text-[#88ff69]"
            style={{ opacity: i < printed ? 1 : 0 }}
          >
            <span aria-hidden="true">{item.replace(/ /g, "_")}</span>
            <span className="sr-only">{item}</span>
          </li>
        ))}
      </ul>
      <p aria-hidden="true" style={{ opacity: done ? 1 : 0 }}>
        <span className="text-orange-500 dark:text-[#88ff69]">$</span>{" "}
        <span
          className={`${CARET} motion-safe:animate-[terminal-blink_1s_steps(1)_infinite]`}
        />
      </p>
    </div>
  );
}
