export const SITE = {
  name: 'Support',
  origin: 'https://support.oriz.in',
  description: 'Get help with oriz.in tools, VS Code extensions, themes and browser extensions.',
}

const ISSUES = 'https://github.com/chirag127/support/issues'

export const NAV = [
  { label: 'Get help', href: '/#help' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Security', href: '/#security' },
  { label: 'Contact', href: '/#contact' },
]

export const REQUESTS = [
  { title: 'Report a bug', text: 'Something is broken or looks wrong.', href: `${ISSUES}/new?template=bug-report.yml` },
  { title: 'Ask a question', text: 'You need help using a project.', href: `${ISSUES}/new?template=question.yml` },
  { title: 'Request a feature', text: 'You want something new.', href: `${ISSUES}/new?template=feature-request.yml` },
]

export const SEARCH_URL = `${ISSUES}?q=is%3Aissue`
export const NEW_URL = `${ISSUES}/new/choose`
