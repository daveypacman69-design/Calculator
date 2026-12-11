const PIN='2580';
const display=document.getElementById('display');
let value='0', stored=null, op=null, fresh=false, digits='';
function reset(){value='0';stored=null;op=null;fresh=false;digits='';render()}
function render(){display.textContent=value}
function format(n){return Number.isFinite(n)?String(Number(n.toPrecision(10))):'Error'}
function calc(a,b,o){return o==='+'?a+b:o==='−'?a-b:o==='×'?a*b:a/b}
function press(k){
 if(/^\d$/.test(k)){if(fresh||value==='Error'){value='0';digits='';fresh=false}if(value.length<12){value=value==='0'?k:value+k;digits=(digits+k).slice(-20)}}
 else if(k==='AC'){reset();return}
 else if(k==='='){if(op===null&&digits===PIN&&value===PIN){reset();location.assign('https://web.whatsapp.com/');return}digits='';if(op!==null){value=format(calc(stored,Number(value),op));stored=null;op=null}fresh=true}
 else {digits='';if(k==='.'){if(fresh||value==='Error'){value='0';fresh=false}if(!value.includes('.'))value+='.'}else if(k==='±'||k==='%'){value=format(Number(value)*(k==='±'?-1:0.01))}else{if(value==='Error'){reset();return}if(op!==null&&!fresh)value=format(calc(stored,Number(value),op));stored=Number(value);op=k;fresh=true}}
 render();
}
for(const k of ['AC','±','%','÷','7','8','9','×','4','5','6','−','1','2','3','+','0','.','=']){const b=document.createElement('button');b.textContent=k;b.className=['÷','×','−','+','='].includes(k)?'op':['AC','±','%'].includes(k)?'fn':k==='0'?'zero':'';b.addEventListener('click',()=>press(k));document.getElementById('keys').append(b)}
window.addEventListener('pageshow',reset);document.addEventListener('visibilitychange',()=>{if(document.hidden)reset()});
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
