import { Link } from 'react-router'
import { Page } from '@/components/Page'

export const NotFound = () => (
  <Page art="question" title="Nothing here" intro="This page doesn’t exist, or it has moved.">
    <p className="text-center">
      <Link to="/" className="press inline-block rounded-[20px] bg-accent px-6 py-3 font-black text-on-accent">Go to the home page</Link>
    </p>
  </Page>
)
