/** Answers for the support page, the home page and search engines. `**bold**` marks words to stand out. */
export type Faq = { question: string; answer: string; link?: { to: string; label: string } }

export const FAQ: Faq[] = [
  { question: 'When can I get Spendor?', answer: 'It isn’t in the app stores yet. This site will have the links the day it is.' },
  {
    question: 'What does it cost?',
    answer: 'Spendor is free, with no ads. **Pro** ($1.99 a month or $19.99 a year) and **Ultra** ($4.99 a month or $29.99 a year) add more. They aren’t on sale yet.',
    link: { to: '/pricing', label: 'Compare the plans' },
  },
  { question: 'Do I need an account?', answer: 'No. There is no sign-up and no server of ours. Your data stays on your phone.' },
  { question: 'Can it connect to my bank?', answer: 'No. You log what you spend yourself, so Spendor never needs your bank details.' },
  { question: 'How do I add an expense?', answer: 'Tap the green **+** at the bottom right, type the amount and pick a category. Or type a sentence like “coffee 4.50 yesterday” in the search bar on Home.' },
  { question: 'How do I find a setting or a feature?', answer: 'Type what you’re looking for in the search bar on Home, such as “backup” or “dark mode”. Everything else is under **You**.' },
  { question: 'How do I look at a past week, month or year?', answer: 'In **Activity**, tap the filter button on the totals card. In **Insights** and the recap, tap the period’s name to choose another one.' },
  { question: 'How do I set up my budget, bills and goals?', answer: 'Open the **Budget** tab. It has your monthly budget, subscriptions and bills, category limits and savings goals in one place.' },
  { question: 'How do I change when the daily reminder comes?', answer: 'Open **You → Notifications**, turn on **Remind me to log** and tap **At** to pick any time.' },
  {
    question: 'How do I move to a new phone?',
    answer: 'On the old phone, open **You → Your data → Backup and restore** and send a copy to yourself. On the new one, finish the short intro, then choose **Restore from a file** in the same place. We have no copy, so make the backup before you erase the old phone.',
  },
  { question: 'I lost my phone. Can you restore my data?', answer: 'No. Your data was only ever on your phone, so we have nothing to restore. A backup file, or your phone’s own backup, can bring it back.' },
  { question: 'My reminders don’t arrive', answer: 'Check that notifications for Spendor are allowed in your phone’s settings. Some phones delay them to save battery, so allow Spendor to run in the background.' },
  { question: 'Why does the widget show old figures?', answer: 'The widget updates when you use the app, and says which day its figures are from. If it shows **Locked** or **Hidden**, app lock or Hide amounts is on.' },
  {
    question: 'How do I delete my data?',
    answer: 'Use **You → Your data → Erase everything**, or uninstall the app.',
    link: { to: '/privacy#keeping-and-deleting-your-data', label: 'Which copies can remain' },
  },
]

/** The questions worth showing on the home page. */
export const TOP_FAQ = FAQ.filter(({ question }) =>
  ['What does it cost?', 'Do I need an account?', 'Can it connect to my bank?', 'How do I move to a new phone?'].includes(question))

/** The answer without its markers, for places that only take text. */
export const plain = (text: string) => text.replace(/\*\*/g, '')
