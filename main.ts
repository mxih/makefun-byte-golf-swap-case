import{readFileSync as r,writeSync as w}from'fs';w(1,r(0).map(b=>(b|32)>96&&(b|32)<123?b^32:b))
