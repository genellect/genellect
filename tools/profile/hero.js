// Renders the hero animation frames into .frames/. Both shapes take about 5 minutes on 4 CPU cores.
// A few frames only: node hero.js 24,48,84
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const FRAMES=120,SHAPES=[['wide',1440],['tall',900]];
const pick=process.argv[2]?process.argv[2].split(',').map(Number):[...Array(FRAMES).keys()];
async function render([kind,width]){
  const browser=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files']});
  try{
    const page=await browser.newPage(),dir=path.join(__dirname,'.frames',kind);
    fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true});
    await page.goto('file://'+path.join(__dirname,'relief.html'));
    await page.evaluate(async([k,w])=>{window.draw=await make(k,w)},[kind,width]);
    for(const i of pick){
      const url=await page.evaluate(t=>draw(t).toDataURL('image/png'),i/FRAMES);
      fs.writeFileSync(path.join(dir,String(i).padStart(3,'0')+'.png'),Buffer.from(url.split(',')[1],'base64'));
    }
    console.log(kind,pick.length,'frames');
  }finally{await browser.close()}
}
Promise.all(SHAPES.map(render)).catch(e=>{console.error(e);process.exit(1)});
