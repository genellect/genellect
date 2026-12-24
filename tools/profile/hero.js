// Renders the hero animation frames into .frames/. All four variants take about 8 minutes on 4 CPU cores.
// A few frames only: node hero.js 24,48,84
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const FRAMES=120,VARIANTS=[['wide','day',1440],['wide','night',1440],['tall','day',900],['tall','night',900]];
const pick=process.argv[2]?process.argv[2].split(',').map(Number):[...Array(FRAMES).keys()];
async function render([kind,time,width]){
  const browser=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});
  try{
    const page=await browser.newPage(),dir=path.join(__dirname,'.frames',`${kind}-${time}`);
    fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
    await page.goto('file://'+path.join(__dirname,'relief.html'));
    await page.evaluate(async([k,night,w])=>{window.draw=await make(k,night,w)},[kind,time==='night',width]);
    for(const i of pick){
      const url=await page.evaluate(t=>draw(t).toDataURL('image/png'),i/FRAMES);
      fs.writeFileSync(path.join(dir,String(i).padStart(3,'0')+'.png'),Buffer.from(url.split(',')[1],'base64'));
    }
    console.log(kind,time,pick.length,'frames');
  }finally{await browser.close()}
}
Promise.all(VARIANTS.map(render)).catch(e=>{console.error(e);process.exit(1)});
