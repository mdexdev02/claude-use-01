// Captures the bullet acts (late, tabs, filter, export) for round NN into stills/rNN/acts.png
const {chromium}=require('playwright');const {execSync}=require('child_process');
const N=process.argv[2];const dir=`${__dirname}/stills/r${N}`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+__dirname+'/../site/orbit/index.html');await p.addStyleTag({content:'html{scroll-behavior:auto!important}'});await p.waitForTimeout(500);
const go=async(i,li,name)=>{await p.evaluate(i=>{const s=document.querySelector('.step[data-i="'+i+'"]');scrollTo(0,s.getBoundingClientRect().top+scrollY-200)},i);await p.waitForTimeout(1500);await p.hover('.step[data-i="'+i+'"] li:nth-child('+li+')');await p.waitForTimeout(2600);
 const r=await p.evaluate(()=>{const e=document.querySelector('.pin .stage')||document.querySelector('.pin');const b=e.getBoundingClientRect();return{x:b.left,y:b.top,width:b.width,height:b.height}});await p.screenshot({path:`${dir}/act_${name}.png`,clip:r})};
await go(0,2,'change');await go(1,2,'late');await go(1,3,'tabs');await go(2,1,'filter');await go(2,3,'export');
console.log('acts errors',errs);await b.close();
execSync(`python3 -c "
from PIL import Image
n=['change','late','tabs','filter','export']; ims=[Image.open('${dir}/act_'+x+'.png') for x in n]; w,h=ims[0].size
o=Image.new('RGB',(w*2,h*3),'white')
for i,im in enumerate(ims): o.paste(im,((i%2)*w,(i//2)*h))
o.save('${dir}/acts.png')"`)})();
