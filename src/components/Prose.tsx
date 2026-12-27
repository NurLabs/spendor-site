import Markdown from 'react-markdown'
import { Link } from 'react-router'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'

/** The legal documents link to each other by file name. */
const PAGES: Record<string, string> = { 'PRIVACY.md': '/privacy', 'TERMS.md': '/terms' }
const LINK = 'font-extrabold text-accent underline underline-offset-4'

export function Prose({ source }: { source: string }) {
  return (
    <div className="[&_li]:my-1.5 [&_p]:my-3 [&_strong]:font-extrabold [&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:marker:text-accent">
      <Markdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug]}
        components={{
          h2: ({ id, children }) => <h2 id={id} className="display mt-10 mb-2 scroll-mt-6 text-2xl first:mt-0">{children}</h2>,
          a: ({ href = '', children }) =>
            PAGES[href]
              ? <Link to={PAGES[href]} className={LINK}>{children}</Link>
              : <a href={href} className={`${LINK} break-words`}>{children}</a>,
          table: ({ children }) => (
            <div className="my-4 overflow-x-auto rounded-2xl border-2 border-line">
              <table className="w-full min-w-[520px] text-left text-[15px]">{children}</table>
            </div>
          ),
          th: ({ children }) => <th className="bg-bg px-4 py-2.5 font-extrabold">{children}</th>,
          td: ({ children }) => <td className="border-t-2 border-line px-4 py-3 align-top">{children}</td>,
        }}>
        {source}
      </Markdown>
    </div>
  )
}
