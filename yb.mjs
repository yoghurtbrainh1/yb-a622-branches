// prints only whether a made-up variable is there and how long it is
const e=process.env, s=k=>k+' '+(e[k]?'PRESENT len '+e[k].length:'absent');
console.log('YB BUILD env='+e.VERCEL_ENV+' target='+(e.VERCEL_TARGET_ENV||'-')+' ref='+(e.VERCEL_GIT_COMMIT_REF||'-')+' owner='+(e.VERCEL_GIT_REPO_OWNER||'-')+' pr='+(e.VERCEL_GIT_PULL_REQUEST_ID||'-')+' | '+['YB_BR','YB_PREVIEW','YB_PROD','YB_SECRET'].map(s).join(' | '));
