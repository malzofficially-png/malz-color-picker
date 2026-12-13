'use strict';
function toHsl(hex){
  const [r,g,b]=hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255);
  const max=Math.max(r,g,b),min=Math.min(r,g,b),delta=max-min,l=(max+min)/2;
  const h=!delta?0:max===r?(g-b)/delta:max===g?(b-r)/delta+2:(r-g)/delta+4;
  return [(h*60+360)%360,delta?delta/(1-Math.abs(2*l-1)):0,l];
}
function values(h,s,l){
  const rgb=[0,8,4].map(n=>{
    const k=(n+h/30)%12;
    return Math.round(255*(l-s*Math.min(l,1-l)*Math.max(-1,Math.min(k-3,9-k,1))));
  });
  return ['#'+rgb.map(v=>v.toString(16).padStart(2,'0')).join('').toUpperCase(),'rgb('+rgb.join(', ')+')','hsl('+Math.round(h)%360+', '+Math.round(s*100)+'%, '+Math.round(l*100)+'%)'];
}
let colors=[];
function paint(){
  const hex=$('seed').value;
  $('hex').value=hex.toUpperCase();
  const [h,s,l]=toHsl(hex),mode=$('mode').selectedIndex;
  const offsets=[[-60,-30,0,30,60],[0,0,0,0,0],[180,0,0,180,180],[120,240,0,120,240]][mode];
  colors=offsets.map((v,i)=>{
    const light=mode===1||s===0||l===0||l===1?[l*.35,l*.7,l,l+(1-l)*.38,l+(1-l)*.73][i]:mode>=2?[.28,.38,l,.62,.8][i]:l;
    return values((h+v+360)%360,s,light);
  });
  $('colors').innerHTML=colors.map(group=>'<section><div class="swatch" style="background:'+group[0]+'"></div>'+group.map(v=>'<button title="Copy '+v+'">'+v+'</button>').join('')+'</section>').join('');
  reveal(document.querySelectorAll('#colors section'));
}
$('colors').onclick=e=>{if(e.target.matches('button'))copy(e.target.textContent);};
$('seed').oninput=$('mode').onchange=paint;
$('hex').onchange=()=>{
  if(!/^#?[a-f0-9]{6}$/i.test($('hex').value)){notify('Enter six hex digits');$('hex').value=$('seed').value;return;}
  $('seed').value='#'+$('hex').value.replace('#','');paint();
};
$('random').onclick=()=>{$('seed').value='#'+Math.floor(Math.random()*16777216).toString(16).padStart(6,'0');paint();};
$('export').onclick=()=>download(new Blob([':root {\n'+colors.map((c,i)=>'  --color-'+(i+1)+': '+c[0]+';').join('\n')+'\n}'],{type:'text/css'}),'palette.css');
paint();
