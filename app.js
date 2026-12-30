let on=true,ctx;try{on=localStorage.getItem('som')!=='0'}catch(e){}
const b=document.getElementById('som'),show=()=>{b.textContent=on?'Som ligado':'Som desligado';b.setAttribute('aria-pressed',on)};show();
function tom(f){if(!on)return;const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ctx=ctx||new A();ctx.resume();const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.7,t+.09);g.gain.setValueAtTime(.07,t);g.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.13)}
document.addEventListener('click',e=>{const s=e.target.closest('summary');if(s)tom(s.parentNode.open?390:620);else if(e.target.closest('a,button'))tom(520)});
b.onclick=()=>{on=!on;try{localStorage.setItem('som',on?'1':'0')}catch(e){}show();tom(660)};
document.getElementById('ano').textContent=Math.max(2027,new Date().getFullYear());