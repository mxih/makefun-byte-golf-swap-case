import{readFileSync as r,writeSync as w}from'fs';let d=r(0).map(b=>(b|32)>96&&(b|32)<123?b^32:b);w(1,d.toString().replace(/\n*$/,'\n'))
