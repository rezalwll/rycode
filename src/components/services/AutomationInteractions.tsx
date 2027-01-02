"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowDownToLine,
  ArrowUpFromLine,
  Check,
  CircleCheck,
  Info,
  Plug,
  RotateCcw,
} from "lucide-react";
import { FaqList } from "@/components/content/PublicFaq";
import {
  automationFaqGroups,
  automationScenarios,
  automationServices,
} from "./automation-copy";
import { telegramBotSlug } from "./telegram-bot-copy";
import styles from "./AutomationServicePage.module.css";

function Illustration({ name }: { name: string }) {
  return (
    <svg className={styles.art} viewBox="0 0 100 100" aria-hidden="true">
      <use href={`/brand/automation-service/tools.svg#${name}`} />
    </svg>
  );
}

export function AutomationDemo() {
  const [selected, setSelected] = useState(0);
  const [run, setRun] = useState(0);
  const scenario = automationScenarios[selected];

  return (
    <div className={styles.demo}>
      <div className={styles.controls}>
        <h2 id="automation-examples-title">خودت امتحان کن</h2>
        <p>
          یک نمونه رو انتخاب کن تا ببینی هر کار از کجا شروع می‌شه و چه نتیجه‌ای
          داره.
        </p>
        <div className={styles.actions}>
          <label>
            <span className="sr-only">انتخاب نمونهٔ خودکارسازی</span>
            <select
              value={selected}
              onChange={(event) => setSelected(Number(event.target.value))}
              aria-controls="automation-flow"
            >
              {automationScenarios.map(({ title }, index) => (
                <option value={index} key={title}>
                  {title}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={() => setRun((value) => value + 1)}
            aria-controls="automation-flow"
          >
            <RotateCcw size={17} aria-hidden />
            اجرای دوباره
          </button>
        </div>
      </div>
      <div id="automation-flow" aria-live="polite" aria-atomic="true">
        <div className={styles.flow} key={scenario.title + run}>
          <div className={styles.node}>
            <Illustration name={scenario.art} />
            <span className="sr-only">رویداد شروع</span>
            <strong>{scenario.input}</strong>
          </div>
          <div className={styles.node}>
            <Illustration name="engine" />
            <span className="sr-only">پردازش</span>
            <strong>{scenario.action}</strong>
          </div>
          <ul className={styles.results} aria-label="خروجی‌ها" role="list">
            {scenario.outputs.map((output) => (
              <li key={output}>
                <CircleCheck size={19} aria-hidden />
                {output}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function AutomationCatalog() {
  const [selected, setSelected] = useState(automationServices[0].id);

  useEffect(() => {
    function syncFragment() {
      const match = automationServices.find(
        ({ id }) => location.hash === "#automation-" + id,
      );
      if (match) setSelected(match.id);
    }
    syncFragment();
    window.addEventListener("hashchange", syncFragment);
    return () => window.removeEventListener("hashchange", syncFragment);
  }, []);

  return (
    <div className={styles.catalog}>
      <fieldset className={styles.choices}>
        <legend className="sr-only">خدمات خودکارسازی</legend>
        {automationServices.map(({ id, title, label }) => (
          <label key={id}>
            <input
              type="radio"
              name="automation-type"
              value={id}
              aria-label={title}
              aria-controls={`service-${id}`}
              checked={id === selected}
              onChange={() => {
                setSelected(id);
                history.replaceState(null, "", "#automation-" + id);
              }}
            />
            <Illustration name={id} />
            {label}
          </label>
        ))}
      </fieldset>
      {automationServices.map(
        ({ id, title, intro, items, input, output, tools, condition }) => (
          <div key={id}>
            {/* In-page links also move focus when smooth scrolling handles the hash. */}
            <span
              id={`automation-${id}`}
              className={styles.anchor}
              tabIndex={-1}
              onFocus={() => setSelected(id)}
            />
            <article
              id={`service-${id}`}
              className={styles.service}
              hidden={selected !== id}
              aria-labelledby={`service-${id}-title`}
            >
              <div>
                <h3 id={`service-${id}-title`}>{title}</h3>
                <p>{intro}</p>
                <ul role="list" className={styles.features}>
                  {items.map((item) => (
                    <li key={item}>
                      <Check size={17} aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
                {id === "telegram" && (
                  <Link
                    href={`/services/${telegramBotSlug}#telegram-demo`}
                    data-secondary-action
                  >
                    ربات تلگرام رو امتحان کن
                  </Link>
                )}
              </div>
              <div>
                <dl className={styles.specs}>
                  <div>
                    <dt>
                      <ArrowDownToLine size={19} aria-hidden />
                      ورودی
                    </dt>
                    <dd>{input}</dd>
                  </div>
                  <div>
                    <dt>
                      <ArrowUpFromLine size={19} aria-hidden />
                      خروجی
                    </dt>
                    <dd>{output}</dd>
                  </div>
                  <div>
                    <dt>
                      <Plug size={19} aria-hidden />
                      ابزارها
                    </dt>
                    <dd>
                      <bdi>{tools}</bdi>
                    </dd>
                  </div>
                </dl>
                <p className={styles.note}>
                  <Info size={16} aria-hidden />
                  {condition}
                </p>
              </div>
            </article>
          </div>
        ),
      )}
    </div>
  );
}

export function AutomationQuestions() {
  const [active, setActive] = useState(0);
  const group = automationFaqGroups[active];

  return (
    <>
      <div
        className={styles.faqChoices}
        role="group"
        aria-label="موضوع پرسش‌ها"
      >
        {automationFaqGroups.map(({ title }, index) => (
          <button
            key={title}
            type="button"
            aria-controls="automation-faq-list"
            aria-pressed={index === active}
            onClick={() => setActive(index)}
          >
            {title}
          </button>
        ))}
      </div>
      <FaqList
        key={active}
        id="automation-faq-list"
        name="automation-faq"
        items={group.questions}
      />
    </>
  );
}
