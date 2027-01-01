import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { Page } from '@/components/Page'
import { SITE } from '@/data/site'

const LINK = 'font-extrabold text-accent underline underline-offset-4'

const FAQ: { question: string; answer: ReactNode }[] = [
  {
    question: 'When can I get Spendor?',
    answer: 'It isn’t in the app stores yet. This page will have the links when it is.',
  },
  {
    question: 'What does it cost?',
    answer: 'Spendor is free, with no ads. Pro ($1.99 a month or $19.99 a year) and Ultra ($4.99 a month or $29.99 a year) add more, and the plans screen in the app compares all three side by side. They aren’t on sale yet.',
  },
  {
    question: 'How do I add an expense?',
    answer: <>Tap the green <b>+</b> at the bottom right, type the amount and pick a category. Or type a sentence like “coffee 4.50 yesterday” in the search bar on Home, and Spendor fills in the rest.</>,
  },
  {
    question: 'How do I find a setting or a feature?',
    answer: <>Type what you’re looking for in the search bar on Home, such as “backup” or “dark mode”. Everything else is under <b>You</b>.</>,
  },
  {
    question: 'How do I look at a past week, month or year?',
    answer: <>In <b>Activity</b>, tap the filter button on the totals card and pick a week, month or year. In <b>Insights</b> and the recap, tap the period’s name to choose another one.</>,
  },
  {
    question: 'How do I set up my budget, bills and goals?',
    answer: <>Open the <b>Budget</b> tab. It has your monthly budget, subscriptions and bills, category limits and savings goals in one place.</>,
  },
  {
    question: 'How do I change when the daily reminder comes?',
    answer: <>Open <b>You → Notifications</b>, turn on <b>Remind me to log</b> and tap <b>At</b> to pick any time.</>,
  },
  {
    question: 'How do I move to a new phone?',
    answer: <>On the old phone, open <b>You → Your data → Backup and restore</b> and send a copy to yourself. On the new one, finish the short intro, then open <b>You → Your data → Backup and restore → Restore from a file</b>. We have no copy, so make the backup before you erase the old phone.</>,
  },
  {
    question: 'I lost my phone. Can you restore my data?',
    answer: 'No. Your data was only ever on your phone, so we have nothing to restore. If you have a backup file, or your phone made its own backup, you can use that.',
  },
  {
    question: 'My reminders don’t arrive',
    answer: 'Check that notifications for Spendor are allowed in your phone’s settings. Some phones also delay them to save battery, so allow Spendor to run in the background.',
  },
  {
    question: 'Why does the widget show old figures?',
    answer: <>The widget updates when you use the app, and says which day its figures are from. If it shows <b>Locked</b> or <b>Hidden</b>, app lock or Hide amounts is on.</>,
  },
  {
    question: 'Can it connect to my bank?',
    answer: 'No. You log what you spend yourself, so Spendor never needs your bank details.',
  },
  {
    question: 'How do I delete my data?',
    answer: <>Use <b>You → Your data → Erase everything</b>, or uninstall the app. The <Link to="/privacy#keeping-and-deleting-your-data" className={LINK}>Privacy Policy</Link> explains which copies can remain.</>,
  },
]

export const Support = () => (
  <Page art="bulb" title="Support" intro="Quick answers, and a way to reach us.">
    <div className="divide-y-2 divide-line">
      {FAQ.map(({ question, answer }) => (
        <details key={question} className="group py-1">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-extrabold [&::-webkit-details-marker]:hidden">
            {question}
            <span aria-hidden className="text-2xl leading-none text-accent transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="pb-4 text-soft">{answer}</p>
        </details>
      ))}
    </div>
    <div className="mt-6 rounded-[20px] bg-track p-5">
      <h2 className="text-lg font-black">Something else?</h2>
      <p>
        Write to <a href={`mailto:${SITE.email}`} className={`${LINK} break-words`}>{SITE.email}</a>.
        If something isn’t working, include your phone’s model and the app version from <b>You → About</b>.
      </p>
    </div>
  </Page>
)
