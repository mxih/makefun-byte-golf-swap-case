import{readFileSync as r,writeFileSync as w,readdirSync as d}from'node:fs';
let i=process.env.MAKEFUN_INPUT_DIR??'/input',o=process.env.MAKEFUN_OUTPUT_DIR??'/output',n=d(i)[0];
let b=r(i+'/'+n).map(c=>(c|32)>96&&(c|32)<123?c^32:c);
w(o+'/'+n.slice(0,-3)+'.out',b);
