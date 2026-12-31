import { MARK } from '../marker';
export async function getServerSideProps() { const e = process.env, s = k => e[k] ? 'present ' + e[k].length : 'absent'; return { props: { t: `env=${e.VERCEL_ENV} ref=${e.VERCEL_GIT_COMMIT_REF || '-'} owner=${e.VERCEL_GIT_REPO_OWNER || '-'} YB_BR=${s('YB_BR')} YB_PREVIEW=${s('YB_PREVIEW')} YB_PROD=${s('YB_PROD')}` } }; }
export default function P({ t }) { return <main><p id="m">{'MARK[' + MARK + '] ' + t}</p><p id="r">{'REF[' + process.env.NEXT_PUBLIC_YB_REF + ']'}</p></main>; }
