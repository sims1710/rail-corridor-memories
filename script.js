
const canvas=document.getElementById('collage'),ctx=canvas.getContext('2d');
const base=new Image();base.src='assets/collage-template.png';
const shapes=[{x:137,y:283,w:807,h:381,a:-0.025,lx:165,ly:601,lw:300},{x:89,y:730,w:377,h:368,a:0.052,lx:104,ly:1032,lw:270},{x:612,y:724,w:374,h:369,a:-0.042,lx:636,ly:1030,lw:295}];
const titles=['Railway Landmark','Nature & Scenery','Favourite Moment'];
const photos=[null,null,null], captions=[...titles],transforms=Array.from({length:3},()=>({z:1,dx:0,dy:0}));

// User input is plain text only. This is defence in depth:
// Canvas fillText already treats text as data, not executable HTML.
function cleanCollageText(value, maxLength) {
  return String(value ?? '')
    .normalize('NFC')
    .replace(/[\u0000-\u001F\u007F-\u009F\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g, '')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .slice(0, maxLength);
}

function enforceTextInput(input, maxLength) {
  const safe = cleanCollageText(input.value, maxLength);
  if (input.value !== safe) input.value = safe;
  return safe;
}

function roundedRect(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}

function paint(){
  if(!base.complete||!base.naturalWidth)return;
  ctx.clearRect(0,0,1080,1350);
  ctx.drawImage(base,0,0,1080,1350);

  // Route typography is rendered in the updated Canva template.
  shapes.forEach((s,i)=>{
    const im=photos[i],t=transforms[i];
    if(im){
      ctx.save();
      ctx.translate(s.x+s.w/2,s.y+s.h/2);
      ctx.rotate(s.a);
      roundedRect(ctx,-s.w/2,-s.h/2,s.w,s.h,19);
      ctx.clip();
      const scale=Math.max(s.w/im.width,s.h/im.height)*t.z;
      ctx.drawImage(im,-im.width*scale/2+t.dx,-im.height*scale/2+t.dy,im.width*scale,im.height*scale);
      ctx.restore();
    }

    // Draw captions over empty and filled slots.
    ctx.save();
    ctx.translate(s.lx+s.lw/2,s.ly+23);
    ctx.rotate(s.a);
    ctx.fillStyle='#f7f6f0';
    roundedRect(ctx,-s.lw/2,-20,s.lw,42,22);
    ctx.fill();
    ctx.fillStyle='#2e503f';
    ctx.font='600 18px Arial, sans-serif';
    ctx.textAlign='center';
    ctx.textBaseline='middle';
    const label=String(i+1).padStart(2,'0')+(cleanCollageText(captions[i],26).trim()?' · '+cleanCollageText(captions[i],26).trim():'');
    ctx.fillText(label,0,1,s.lw-18);
    ctx.restore();
  });

  const name=cleanCollageText(document.getElementById('name').value,22).trim();
  if(name){
    ctx.save();
    ctx.fillStyle='#365943';
    ctx.textAlign='center';
    let size=25;
    ctx.font=`italic ${size}px Georgia, serif`;
    while(ctx.measureText(name).width>183&&size>13){
      size--;
      ctx.font=`italic ${size}px Georgia, serif`;
    }
    ctx.fillText(name,895,1183);
    ctx.restore();
  }
}

base.onload=paint;

const slots=document.getElementById('slots');

titles.forEach((title,i)=>{
  const el=document.createElement('div');
  el.className='slot';

  el.innerHTML=`
    <div class="slot-head">
      <strong>${String(i+1).padStart(2,'0')} · ${title}</strong>
      <label class="choose" for="file${i}">＋ Choose photo</label>
    </div>
    <input id="file${i}" type="file"
      accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
      aria-label="Choose photo ${i+1} from your device">
    <label class="caption-label" for="caption${i}">
      Caption <span>(optional · clear to show number only)</span>
    </label>
    <input class="caption-input" id="caption${i}"
      type="text" maxlength="26" value="${title}">
    <div class="controls">
      <label for="zoom${i}">Zoom</label>
      <input id="zoom${i}" type="range"
        min="1" max="3" step="0.05" value="1">
      <span>Move:</span>
      <button class="nudge" data-dir="left" aria-label="Move left">←</button>
      <button class="nudge" data-dir="right" aria-label="Move right">→</button>
      <button class="nudge" data-dir="up" aria-label="Move up">↑</button>
      <button class="nudge" data-dir="down" aria-label="Move down">↓</button>
    </div>
  `;

  slots.append(el);

  const caption=el.querySelector('.caption-input');
  caption.addEventListener('input',()=>{
    captions[i]=enforceTextInput(caption,26);
    paint();
  });

  const input=el.querySelector('input[type=file]');

  input.addEventListener('change',()=>{
    const file=input.files?.[0];
    if(!file)return;

    const allowed=[
      'image/jpeg',
      'image/png',
      'image/webp',
      'image/heic',
      'image/heif'
    ];

    if(!allowed.includes(file.type)){
      alert('Please choose a photo (JPG, PNG, WebP, or a device-supported HEIC image).');
      input.value='';
      return;
    }

    const MAX_FILE_BYTES=12*1024*1024;
    const MAX_IMAGE_PIXELS=24000000;

    if(file.size>MAX_FILE_BYTES){
      alert('This photo is too large. Please choose an image under 12 MB.');
      input.value='';
      return;
    }

    const url=URL.createObjectURL(file);
    const img=new Image();

    img.onload=()=>{
      if(img.naturalWidth*img.naturalHeight>MAX_IMAGE_PIXELS){
        alert('This photo is too large to process safely on a phone. Please resize it and try again.');
        input.value='';
        URL.revokeObjectURL(url);
        return;
      }

      photos[i]=img;
      transforms[i]={z:1,dx:0,dy:0};
      el.classList.add('loaded');
      el.querySelector('.choose').textContent='↻ Replace photo';
      el.querySelector('input[type=range]').value='1';
      paint();
      URL.revokeObjectURL(url);
    };

    img.onerror=()=>{
      alert('This photo format cannot be opened by your browser. Try JPG or PNG.');
      input.value='';
      URL.revokeObjectURL(url);
    };

    img.src=url;
  });

  el.querySelector('input[type=range]').addEventListener('input',e=>{
    transforms[i].z=Number(e.target.value);
    paint();
  });

  el.querySelectorAll('.nudge').forEach(b=>b.addEventListener('click',()=>{
    const t=transforms[i],step=22;

    switch(b.dataset.dir){
      case'left':t.dx-=step;break;
      case'right':t.dx+=step;break;
      case'up':t.dy-=step;break;
      case'down':t.dy+=step;break;
    }

    paint();
  }));
});

document.getElementById('name').addEventListener('input',e=>{
  enforceTextInput(e.target,22);
  paint();
});

document.getElementById('reset').addEventListener('click',()=>{
  if(!confirm('Clear all photos, captions and your name?'))return;

  photos.fill(null);
  transforms.forEach(t=>Object.assign(t,{z:1,dx:0,dy:0}));
  document.getElementById('name').value='';

  document.querySelectorAll('.slot').forEach((el,i)=>{
    el.classList.remove('loaded');
    el.querySelector('input[type=file]').value='';
    el.querySelector('.choose').textContent='＋ Choose photo';
    el.querySelector('input[type=range]').value='1';
    el.querySelector('.caption-input').value=titles[i];
    captions[i]=titles[i];
  });

  paint();
});

document.getElementById('download').addEventListener('click',()=>{
  if(photos.some(p=>!p)){
    alert('Add all three photos before downloading your collage.');
    return;
  }

  paint();

  canvas.toBlob(blob=>{
    if(!blob){
      alert('Could not export PNG.');
      return;
    }

    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');
    a.href=url;
    a.download='rail-corridor-memories.png';
    document.body.append(a);
    a.click();
    a.remove();

    setTimeout(()=>URL.revokeObjectURL(url),3000);
  },'image/png');
});

// Optional Explorer stamp, rendered into the exported collage.
const originalPaint=paint;

paint=function(){
  originalPaint();

  if(!base.complete||!base.naturalWidth)return;

  if(document.getElementById('badge-toggle')?.checked){
    ctx.save();
    const x=714,y=1254,r=43;
    ctx.translate(x,y);
    ctx.rotate(-0.14);
    ctx.fillStyle='#f8f6ed';
    ctx.strokeStyle='#41634b';
    ctx.lineWidth=4;
    ctx.beginPath();
    ctx.arc(0,0,r,0,Math.PI*2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0,0,r-9,0,Math.PI*2);
    ctx.lineWidth=1.6;
    ctx.stroke();
    ctx.fillStyle='#355641';
    ctx.textAlign='center';
    ctx.font='bold 10px Arial';
    ctx.fillText('RAIL CORRIDOR',0,-12);
    ctx.font='bold 13px Georgia';
    ctx.fillText('EXPLORER',0,5);
    ctx.font='10px Arial';
    ctx.fillText('✦ 2026 ✦',0,22);
    ctx.restore();
  }
};

const badgeToggle=document.getElementById('badge-toggle');
if(badgeToggle)badgeToggle.addEventListener('change',paint);
base.addEventListener('load',()=>setTimeout(paint,0));
