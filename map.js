
const stops=[
 {name:'King Albert Park MRT',lat:1.3354,lng:103.7832,description:'Our starting point, near the historic Bukit Timah railway area.',question:'Who was King Albert?',answer:'King Albert I of Belgium, after whom the King Albert Park area was named.',preview:'Named after a Belgian king.'},
 {name:'Bukit Timah Railway Station',lat:1.3383,lng:103.7810,description:'A preserved station building that recalls Singapore’s railway history.',question:'What was this building used for?',answer:'It was a station on the former railway line, which ceased operations in 2011.',preview:'A former railway station.',image:'Bukit_Timah_Railway_Station,_Singapore_-_20101128-01.jpg',credit:'Walter Lim · CC BY 2.0',creditUrl:'https://commons.wikimedia.org/wiki/File:Bukit_Timah_Railway_Station,_Singapore_-_20101128-01.jpg'},
 {name:'Upper Bukit Timah railway bridge',lat:1.3472,lng:103.7734,description:'A historic railway bridge along the former rail alignment. Confirm the bridge and access route on the official map.',question:'Why the triangular steel framework?',answer:'Its triangular steel trusses help carry and distribute loads.',preview:'A bridge built with triangular trusses.',image:'Railway_bridge_across_Upper_Bukit_Timah_Road,_Singapore_-_20110704.jpg',credit:'Hillview1 · CC BY-SA 3.0',creditUrl:'https://commons.wikimedia.org/wiki/File:Railway_bridge_across_Upper_Bukit_Timah_Road,_Singapore_-_20110704.jpg'},
 {name:'Rail Mall / Hillview area',lat:1.3578,lng:103.7675,description:'Finish near Rail Mall for the planned lunch at Springleaf Prata Place.',question:'What travelled along this corridor before it became a trail?',answer:'Trains once travelled along this former railway corridor.',preview:'Once a railway route.',image:'Looking_north_from_former_railway_bridge_over_Upper_Bukit_Timah_along_Rail_Corridor,_near_Rail_Mall.jpg',credit:'Wzhkevin · Wikimedia Commons',creditUrl:'https://commons.wikimedia.org/wiki/File:Looking_north_from_former_railway_bridge_over_Upper_Bukit_Timah_along_Rail_Corridor,_near_Rail_Mall.jpg'}
];

const list=document.getElementById('stoplist');
const mapPanel=document.getElementById('mapPanel');
const placeholder='PASTE_YOUR_MAPTILER_API_KEY_HERE';
let map, markers=[];
function showFailure(message){mapPanel.classList.add('mapfail');const p=mapPanel.querySelector('.fallback');p.firstChild.textContent=message+' ';}
function selectStop(i,pan=true){
 const s=stops[i];
 document.getElementById('stopTitle').textContent=`${String(i+1).padStart(2,'0')} · ${s.name}`;
 document.getElementById('stopDescription').textContent=s.description;
 document.getElementById('question').textContent=s.question;
 document.getElementById('answer').textContent=s.answer;
 document.getElementById('storyCounter').textContent=`STOP ${String(i+1).padStart(2,'0')} / 04`;
 const fig=document.getElementById('storyFigure'), img=document.getElementById('storyImage');
 if(s.image){
   fig.hidden=false;
   img.alt=`Historic photograph related to ${s.name}`;
   img.onerror=()=>{fig.hidden=true;};
   img.src='https://commons.wikimedia.org/wiki/Special:Redirect/file/'+encodeURIComponent(s.image)+'?width=640';
   const credit=document.getElementById('storyCredit'); credit.textContent=s.credit+' ↗'; credit.href=s.creditUrl;
 }else{fig.hidden=true;img.removeAttribute('src');}

 list.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 if(pan&&map){map.flyTo([s.lat,s.lng],16,{duration:0.65});map.once('moveend',()=>markers[i]?.openPopup());}
 if(markers.length)markers.forEach((m,j)=>m.setOpacity(i===j?1:0.8));
}
stops.forEach((s,i)=>{
 const b=document.createElement('button');b.className='stopbutton';b.type='button';
 b.textContent=`${String(i+1).padStart(2,'0')} · ${s.name}`;
 b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>selectStop(i));list.appendChild(b);
});
selectStop(0,false);
function initMap(){
if(map)return;
if(!MAPTILER_API_KEY||MAPTILER_API_KEY===placeholder){
 showFailure('Map key has not been configured.');
}else if(typeof L==='undefined'){
 showFailure('Map library could not load.');
}else{
 map=L.map('map',{scrollWheelZoom:false}).setView([1.3468,103.7753],13);
 const tiles=L.tileLayer(`https://api.maptiler.com/maps/streets-v2/{z}/{x}/{y}.png?key=${encodeURIComponent(MAPTILER_API_KEY)}`,{
   attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://www.maptiler.com/copyright/">MapTiler</a>',
   maxZoom:19,tileSize:256,crossOrigin:true
 });
 let loaded=false, errors=0;
 tiles.on('tileload',()=>{loaded=true;mapPanel.classList.remove('mapfail');});
 tiles.on('tileerror',()=>{if(!loaded&&++errors>=2)showFailure('Map tiles could not load. Check your MapTiler browser key and allowed origins.');});
 tiles.addTo(map);
 stops.forEach((s,i)=>{
   const marker=L.marker([s.lat,s.lng],{icon:L.divIcon({className:'',html:`<span class="badgepoint">${i+1}</span>`,iconSize:[32,32],iconAnchor:[16,16]})}).addTo(map);
   const popup=document.createElement('div');popup.className='stop-popup';
   const heading=document.createElement('strong');heading.textContent=`${String(i+1).padStart(2,'0')} · ${s.name}`;
   const summary=document.createElement('p');summary.textContent=s.preview;
   popup.append(heading,summary);
   marker.bindPopup(popup,{maxWidth:190,minWidth:155,autoPan:true,autoPanPadding:[18,18],offset:[0,-8]});
   marker.on('click',()=>selectStop(i));markers.push(marker);
 });
 document.getElementById('resetMap').addEventListener('click',()=>map.fitBounds(L.latLngBounds(stops.map(s=>[s.lat,s.lng])).pad(0.12),{maxZoom:14}));
 map.fitBounds(L.latLngBounds(stops.map(s=>[s.lat,s.lng])).pad(0.12),{maxZoom:14});
}

}
window.activateRailMap=()=>{initMap();if(map)setTimeout(()=>map.invalidateSize(),70);};
