import {readFileSync,writeFileSync} from 'node:fs';
const b=readFileSync(0);
let out=Buffer.allocUnsafe(Math.max(1024,b.length>>1)),o=0;
function ensure(n){if(o+n>out.length){const nb=Buffer.allocUnsafe(Math.max(out.length*2,o+n));out.copy(nb,0,0,o);out=nb;}}
let len=0,rem=0,valid=1,c0=88,c1=88;
let f0=0,f1=0,f2=0,f3=0; // encoded: digit 0-9, letter 10-35
let started=0,firstL=0;
function emit(){
  if(len<2){c0=88;c1=88;}
  ensure(11);
  out[o++]=c0;out[o++]=c1;out[o++]=32;
  let ok=0;
  if(valid&&len>=15&&len<=34){
    let r=rem;
    // append first four chars
    r=f0<10?r*10+f0:r*100+f0;
    r=f1<10?r*10+f1:r*100+f1;
    r=f2<10?r*10+f2:r*100+f2;
    r=f3<10?r*10+f3:r*100+f3;
    ok=(r%97)===1;
  }
  if(ok){out[o++]=86;out[o++]=65;out[o++]=76;out[o++]=73;out[o++]=68;}
  else{out[o++]=73;out[o++]=78;out[o++]=86;out[o++]=65;out[o++]=76;out[o++]=73;out[o++]=68;}
  out[o++]=10;
  len=0;rem=0;valid=1;c0=88;c1=88;started=0;firstL=0;
}
for(let i=0;i<b.length;i++){
  let ch=b[i];
  if(ch===10){emit();continue;}
  if(ch===32||ch===13)continue;
  started=1;
  if(ch>=97&&ch<=122)ch-=32;
  const isL=ch>=65&&ch<=90;
  const isD=ch>=48&&ch<=57;
  if(len===0){if(isL){c0=ch;firstL=1;}}
  else if(len===1){if(isL&&firstL)c1=ch;else{c0=88;c1=88;}}
  if(!isL&&!isD)valid=0;
  else{
    if(len<2){if(!isL)valid=0;}
    else if(len<4){if(!isD)valid=0;}
    const v=isD?ch-48:ch-55;
    if(len===0)f0=v;else if(len===1)f1=v;else if(len===2)f2=v;else if(len===3)f3=v;
    else if(valid){
      rem=isD?rem*10+v:rem*100+v;
      if(rem>=97000000)rem%=97;
    }
  }
  len++;
}
if(started||len>0)emit();
writeFileSync(1,out.subarray(0,o));
