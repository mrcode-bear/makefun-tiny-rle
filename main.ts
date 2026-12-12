const f=require("fs"),e=process.env,i=e.MAKEFUN_INPUT_DIR||"/input",o=e.MAKEFUN_OUTPUT_DIR||"/output",n=f.readdirSync(i)[0],a=f.readFileSync(i+"/"+n,"utf8").split("\n");
let r=[];for(let k=0;k<+a[0];k++){let s=a[k+1],c=1,x="";for(let j=1;j<=s.length;j++)s[j]===s[j-1]?c++:(x+=c+s[j-1],c=1);r.push(x)}
f.writeFileSync(o+"/"+n.slice(0,-2)+"out",r.join("\n"))
