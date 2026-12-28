/* White-Room Project — lightweight offline 3D exercise mannequin.
   A small perspective renderer keeps exercise demonstrations available without a remote 3D CDN. */
(() => {
  let raf = 0, resizeObserver = null, yaw = -0.28, activeCanvas = null;
  const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const clone = value => JSON.parse(JSON.stringify(value));
  const mix = (a,b,t) => a + (b-a)*t;
  const smooth = t => { t=Math.max(0,Math.min(1,t)); return t*t*(3-2*t); };
  const P = (x,y,z=0) => [x,y,z];

  function standingPose(){
    return {
      head:P(0,1.92,0), neck:P(0,1.68,0), shoulderL:P(-.27,1.57,.10), shoulderR:P(.27,1.57,-.10),
      elbowL:P(-.49,1.31,.13), wristL:P(-.50,1.04,.14), elbowR:P(.49,1.31,-.13), wristR:P(.50,1.04,-.14),
      hip:P(0,1.01,0), hipL:P(-.14,.99,.08), hipR:P(.14,.99,-.08),
      kneeL:P(-.15,.56,.08), ankleL:P(-.15,.12,.08), footL:P(-.08,.07,.22),
      kneeR:P(.15,.56,-.08), ankleR:P(.15,.12,-.08), footR:P(.22,.07,-.18)
    };
  }
  function horizontalPose(){
    return {
      head:P(.86,.93,0), neck:P(.65,.91,0), shoulderL:P(.51,.89,.11), shoulderR:P(.51,.89,-.11),
      elbowL:P(.32,.72,.14), wristL:P(.16,.82,.15), elbowR:P(.32,.72,-.14), wristR:P(.16,.82,-.15),
      hip:P(-.12,.80,0), hipL:P(-.20,.79,.09), hipR:P(-.20,.79,-.09),
      kneeL:P(-.57,.70,.10), ankleL:P(-.86,.70,.10), footL:P(-.94,.69,.22),
      kneeR:P(-.57,.70,-.10), ankleR:P(-.86,.70,-.10), footR:P(-.94,.69,-.22)
    };
  }
  function floorPose(){
    return {
      head:P(.77,.25,0), neck:P(.57,.25,0), shoulderL:P(.45,.25,.11), shoulderR:P(.45,.25,-.11),
      elbowL:P(.28,.20,.14), wristL:P(.10,.18,.15), elbowR:P(.28,.20,-.14), wristR:P(.10,.18,-.15),
      hip:P(-.12,.27,0), hipL:P(-.19,.27,.09), hipR:P(-.19,.27,-.09),
      kneeL:P(-.43,.57,.10), ankleL:P(-.70,.17,.10), footL:P(-.78,.16,.22),
      kneeR:P(-.43,.57,-.10), ankleR:P(-.70,.17,-.10), footR:P(-.78,.16,-.22)
    };
  }
  function interpolatePose(a,b,t){const out={};for(const k of Object.keys(a))out[k]=a[k].map((v,i)=>mix(v,b[k][i],t));return out;}
  function bendKnees(p, amount, shift=0){
    p.hip[1]-=.22*amount; p.hipL[1]-=.22*amount; p.hipR[1]-=.22*amount;
    p.shoulderL[1]-=.18*amount; p.shoulderR[1]-=.18*amount; p.neck[1]-=.18*amount; p.head[1]-=.18*amount;
    p.kneeL[1]-=.11*amount; p.kneeR[1]-=.11*amount;
    p.kneeL[0]+=.05*amount+shift; p.kneeR[0]-=.05*amount+shift;
    p.wristL[0]+=.12*amount; p.wristR[0]-=.12*amount;
    p.elbowL[0]+=.08*amount; p.elbowR[0]-=.08*amount;
  }
  function makePose(ex, phase){
    const id=ex?.id||'', pattern=ex?.movementPattern||'', anim=ex?.animation||'';
    const t=smooth(phase), wave=Math.sin(phase*Math.PI*2), half=Math.sin(phase*Math.PI*2+Math.PI/2);
    let p=standingPose();
    if(['horizontal-push','horizontal-push-unilateral','horizontal-push-wide','anti-extension','anti-extension-dynamic','anti-rotation','anti-rotation-dynamic'].includes(pattern)||['plank','push'].includes(anim)){
      const a=horizontalPose();
      const b=clone(a); b.shoulderL[1]-=.13;b.shoulderR[1]-=.13;b.neck[1]-=.12;b.head[1]-=.12;b.elbowL[1]-=.10;b.elbowR[1]-=.10;b.hip[1]-=.04;b.hipL[1]-=.04;b.hipR[1]-=.04;
      if(id==='bird-dog'||pattern==='anti-rotation-dynamic'){
        p=standingPose();p.hip[1]=.93;p.hipL[1]=.93;p.hipR[1]=.93;p.shoulderL[1]=1.25;p.shoulderR[1]=1.25;p.neck[1]=1.34;p.head[1]=1.43;
        p.kneeL=P(-.28,.50,.10);p.kneeR=P(.28,.50,-.10);p.ankleL=P(-.42,.18,.12);p.ankleR=P(.42,.18,-.12);
        p.elbowL=P(-.43,.84,.12);p.elbowR=P(.43,.84,-.12);p.wristL=P(-.52,.84,.13);p.wristR=P(.52,.84,-.13);
        p.wristL[0]-=.12*t;p.ankleR[0]+=.22*t;p.ankleR[1]+=.10*t;
      } else p=interpolatePose(a,b,t);
      return p;
    }
    if(['squat','wide-squat','isometric-knee','knee-extension','single-leg-squat','unilateral-squat','diagonal-lunge','lateral-lunge','step','step-down'].includes(pattern)||['squat','lunge','step'].includes(anim)){
      if(pattern.includes('lunge')||anim==='lunge'){
        p.hip[1]-=.06+.16*t;p.hipL[1]-=.06+.16*t;p.hipR[1]-=.06+.16*t;
        p.kneeL=P(-.38,.40+.12*(1-t),.12);p.kneeR=P(.42,.59,.02);
        p.hipL[0]-=.17;p.hipR[0]+=.15;p.ankleL=P(-.56,.12,.14);p.ankleR=P(.60,.12,-.04);
        p.shoulderL[1]-=.08*t;p.shoulderR[1]-=.08*t;
      } else if(pattern==='step'||pattern==='step-down'){
        p.kneeL[1]=mix(.56,.82,t);p.hip[1]=mix(1.01,1.18,t);p.hipL[1]=p.hip[1];p.hipR[1]=p.hip[1];p.ankleL[1]=.12;p.footL[1]=.07;
        p.kneeR[1]=mix(.56,.39,t);p.ankleR[1]=mix(.12,.42,t);p.footR[1]=mix(.07,.40,t);
      } else bendKnees(p,pattern==='isometric-knee'?.72:(.18+.78*t));
      if(id==='wall-sit'){bendKnees(p,.8);p.hip[1]=.70;p.hipL[1]=.70;p.hipR[1]=.70;p.kneeL[1]=.38;p.kneeR[1]=.38;}
      if(pattern==='knee-extension'){p.hip[1]=.75;p.kneeL[1]=mix(.35,.62,t);p.kneeR[1]=mix(.35,.62,t);}
      return p;
    }
    if(['hip-hinge','single-leg-hinge','single-leg-hip-hinge'].includes(pattern)||anim==='hinge'||anim==='row'){
      const lean=.45+.10*t;
      p.shoulderL[0]+=lean;p.shoulderR[0]+=lean;p.neck[0]+=lean*.92;p.head[0]+=lean*1.03;
      p.shoulderL[1]-=.18;p.shoulderR[1]-=.18;p.neck[1]-=.18;p.head[1]-=.18;
      p.elbowL=P(-.17,1.13,.13);p.elbowR=P(.50,1.12,-.13);p.wristL=P(-.04,.90,.15);p.wristR=P(.43,.91,-.15);
      if(anim==='row'||pattern.includes('pull')){p.elbowL[0]=mix(-.17,.02,t);p.elbowR[0]=mix(.50,.26,t);p.wristL[1]=mix(.90,1.20,t);p.wristR[1]=mix(.91,1.20,t);}
      if(pattern.includes('single-leg')){p.kneeR[1]=.65;p.ankleR[0]+=.3;p.ankleR[1]=.35;p.footR[0]+=.4;p.footR[1]=.30;}
      return p;
    }
    if(['elbow-flexion','elbow-flexion-unilateral','self-resisted-elbow-flexion','self-resisted-neutral-elbow-flexion','isometric-elbow-flexion'].includes(pattern)||anim==='curl'){
      p.elbowL=P(-.38,1.24,.13);p.elbowR=P(.38,1.24,-.13);
      p.wristL=P(-.40,mix(1.00,1.52,t),.15);p.wristR=P(.40,mix(1.00,1.52,t),-.15);return p;
    }
    if(['vertical-push','elbow-extension','wall-elbow-extension','self-resisted-elbow-extension'].includes(pattern)||anim==='press'){
      p.elbowL=P(-.39,mix(1.23,1.67,t),.13);p.elbowR=P(.39,mix(1.23,1.67,t),-.13);
      p.wristL=P(-.41,mix(1.04,1.94,t),.15);p.wristR=P(.41,mix(1.04,1.94,t),-.15);return p;
    }
    if(['shoulder-abduction','shoulder-flexion','self-resisted-shoulder-abduction','scapular-wall-slide','prone-horizontal-abduction','lower-trap-raise'].includes(pattern)||anim==='raise'||anim==='fly'){
      const isFront=['shoulder-flexion','scapular-wall-slide'].includes(pattern);
      p.elbowL=P(mix(-.49,-.66,t),mix(1.30,1.66,t),.12);p.elbowR=P(mix(.49,.66,t),mix(1.30,1.66,t),-.12);
      p.wristL=P(mix(-.50,-.83,t),mix(1.04,1.55,t),.14);p.wristR=P(mix(.50,.83,t),mix(1.04,1.55,t),-.14);
      if(isFront){p.elbowL[0]=-.30;p.elbowR[0]=.30;p.wristL=P(-.25,mix(1.04,1.9,t),.15);p.wristR=P(.25,mix(1.04,1.9,t),-.15);}
      return p;
    }
    if(['hip-extension','single-leg-hip-extension','single-leg-hip-extension-paused','heel-dig-hip-extension','hip-extension-short'].includes(pattern)||anim==='bridge'){
      p=floorPose();p.hip[1]=mix(.28,.57,t);p.hipL[1]=p.hip[1];p.hipR[1]=p.hip[1];p.kneeL=P(-.42,.57,.10);p.kneeR=P(-.42,.57,-.10);p.ankleL=P(-.70,.17,.10);p.ankleR=P(-.70,.17,-.10);return p;
    }
    if(['trunk-flexion','rotation','lateral-flexion'].includes(pattern)||anim==='crunch'){
      const a=floorPose(),b=clone(a);b.neck[1]+=.28;b.head[0]-=.18;b.head[1]+=.32;b.shoulderL[0]-=.16;b.shoulderR[0]-=.16;b.shoulderL[1]+=.22;b.shoulderR[1]+=.22;
      p=interpolatePose(a,b,t);if(pattern==='rotation'){p.shoulderL[2]+=.10*wave;p.shoulderR[2]-=.10*wave;}return p;
    }
    if(['jumping-jack-pattern','alternating-high-knee','marching','rope-skipping','low-impact-locomotion','quick-locomotion','lateral-movement','acceleration','jump','lateral-bound','full-body-conditioning'].includes(pattern)||['cardio','burpee','boxing','football'].includes(anim)){
      p.kneeL[1]=mix(.56,.78,t);p.kneeR[1]=mix(.56,.40,t);p.ankleL[1]=mix(.12,.35,t);p.ankleR[1]=mix(.12,.12,t);
      p.elbowL=P(-.42,mix(1.22,1.50,t),.13);p.elbowR=P(.42,mix(1.50,1.22,t),-.13);
      if(pattern==='jumping-jack-pattern'){p.wristL=P(-.78, mix(1.2,1.92,t),.13);p.wristR=P(.78,mix(1.2,1.92,t),-.13);p.kneeL[0]-=.08*t;p.kneeR[0]+=.08*t;}
      if(pattern==='lateral-bound'||pattern==='change-of-direction'){p.hip[0]+=.18*wave;p.shoulderL[0]+=.18*wave;p.shoulderR[0]+=.18*wave;}
      return p;
    }
    if(pattern==='anti-lateral-flexion'){
      p=horizontalPose();p.shoulderL[0]=.38;p.shoulderR[0]=.38;p.hip[0]=-.05;p.kneeL[0]=-.48;p.kneeR[0]=-.48;p.wristL=P(.35,.20,.15);p.wristR=P(.35,.20,-.15);return p;
    }
    if(pattern.includes('hip-abduction')||pattern.includes('adduction')){
      p.kneeL[0]=mix(-.15,-.48,t);p.ankleL[0]=mix(-.15,-.50,t);p.footL[0]=mix(-.08,-.52,t);return p;
    }
    if(pattern.includes('plantar-flexion')||pattern.includes('dorsiflexion')){
      p.ankleL[1]=mix(.12,.23,t);p.ankleR[1]=mix(.12,.23,t);p.footL[1]=mix(.07,.13,t);p.footR[1]=mix(.07,.13,t);return p;
    }
    if(pattern.includes('knee-flexion')){
      p.kneeL[1]=mix(.56,.75,t);p.kneeR[1]=mix(.56,.75,t);return p;
    }
    return p;
  }
  function rotatePoint(v, angle){const c=Math.cos(angle),s=Math.sin(angle);return [v[0]*c-v[2]*s,v[1],v[0]*s+v[2]*c];}
  function draw(canvas, ex, time){
    const ctx=canvas.getContext('2d');if(!ctx)return;
    const w=canvas.clientWidth||360,h=canvas.clientHeight||260,dpr=Math.min(2,window.devicePixelRatio||1);
    if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
    const t=reducedMotion()?0:(time%2600)/2600;
    const phase=smooth((1-Math.cos(t*Math.PI*2))/2);
    const pose=makePose(ex,phase);
    const scale=Math.min(w/3.3,h/2.25)*.94, centerX=w*.5, centerY=h*.82;
    const project=v=>{const r=rotatePoint(v,yaw);const perspective=1/(1+r[2]*.12);return {x:centerX+r[0]*scale*perspective,y:centerY-(r[1]-.05)*scale*perspective,z:r[2],s:perspective};};
    ctx.save();ctx.globalAlpha=.16;ctx.strokeStyle='#92a8c0';ctx.lineWidth=1;
    for(let i=-3;i<=3;i++){const a=project([i*.30,0,-.8]),b=project([i*.30,0,.8]);ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();}
    const g1=project([-1.1,0,0]),g2=project([1.1,0,0]);ctx.beginPath();ctx.moveTo(g1.x,g1.y);ctx.lineTo(g2.x,g2.y);ctx.stroke();ctx.restore();
    ctx.save();ctx.fillStyle='#000';ctx.globalAlpha=.22;ctx.beginPath();ctx.ellipse(centerX,centerY+4,scale*.74,8,0,0,Math.PI*2);ctx.fill();ctx.restore();
    const normalizeMuscle=value=>String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    const primary=(ex.primaryMuscles||ex.group?.slice(0,1)||[]).map(normalizeMuscle);
    const secondary=(ex.secondaryMuscles||[]).map(normalizeMuscle);
    const has=(words,arr)=>arr.some(v=>words.some(w=>v.includes(w)));
    const muscleAliases={arm:['biceps','triceps','epaule','deltoid','pector'],forearm:['avant-bras','avant bras','forearm'],thigh:['quadriceps','ischio','hamstring','fessier','glute','adducteur'],calf:['mollet','tibial','calf'],quad:['quadriceps'],biceps:['biceps'],triceps:['triceps'],shoulder:['epaule','deltoid','trap'],pector:['pector'],dos:['dos','dorsal','trap'],abdomin:['abdomin','oblique'],fessier:['fessier','glute']};
    const muscleColor=group=>{const aliases=muscleAliases[group]||[group];if(has(aliases,primary))return '#ff9e55';if(has(aliases,secondary))return '#64d9ef';return null;};
    const parts=[
      ['shoulderL','elbowL','arm',.085,'arm'],['elbowL','wristL','forearm',.060,'forearm'],['shoulderR','elbowR','arm',.085,'arm'],['elbowR','wristR','forearm',.060,'forearm'],
      ['hipL','kneeL','thigh',.115,'thigh'],['kneeL','ankleL','shin',.078,'calf'],['hipR','kneeR','thigh',.115,'thigh'],['kneeR','ankleR','shin',.078,'calf']
    ];
    const drawLimb=(a,b,width,group)=>{
      const A=project(pose[a]),B=project(pose[b]);if(!A||!B)return;
      const color=muscleColor(group);ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
      ctx.strokeStyle='#101820';ctx.lineWidth=width*scale*1.30;ctx.beginPath();ctx.moveTo(A.x,A.y);ctx.lineTo(B.x,B.y);ctx.stroke();
      const grad=ctx.createLinearGradient(A.x,A.y,B.x,B.y);grad.addColorStop(0,'#dbe5ef');grad.addColorStop(.43,'#8295a9');grad.addColorStop(1,'#455668');
      ctx.strokeStyle=grad;ctx.lineWidth=width*scale;ctx.beginPath();ctx.moveTo(A.x,A.y);ctx.lineTo(B.x,B.y);ctx.stroke();
      if(color){ctx.strokeStyle=color;ctx.globalAlpha=.78;ctx.lineWidth=width*scale*.42;ctx.beginPath();ctx.moveTo(A.x,A.y);ctx.lineTo(B.x,B.y);ctx.stroke();}
      ctx.restore();
    };
    const ordered=[...parts].sort((a,b)=>((pose[a[0]][2]+pose[a[1]][2])-(pose[b[0]][2]+pose[b[1]][2])));
    for(const part of ordered)drawLimb(part[0],part[1],part[3],part[4]);
    // Feet
    for(const side of ['L','R']){const ankle=project(pose['ankle'+side]),foot=project(pose['foot'+side]);ctx.save();ctx.lineCap='round';ctx.strokeStyle='#283746';ctx.lineWidth=scale*.095;ctx.beginPath();ctx.moveTo(ankle.x,ankle.y);ctx.lineTo(foot.x,foot.y);ctx.stroke();ctx.strokeStyle='#aab9c8';ctx.lineWidth=scale*.062;ctx.stroke();ctx.restore();}
    // Torso, pelvis and muscle plates
    const hip=project(pose.hip),neck=project(pose.neck),head=project(pose.head),sl=project(pose.shoulderL),sr=project(pose.shoulderR);
    ctx.save();ctx.lineCap='round';ctx.strokeStyle='#172432';ctx.lineWidth=scale*.43;ctx.beginPath();ctx.moveTo(hip.x,hip.y);ctx.lineTo(neck.x,neck.y);ctx.stroke();
    const torsoGrad=ctx.createLinearGradient(sl.x,sl.y,sr.x,sr.y);torsoGrad.addColorStop(0,'#526477');torsoGrad.addColorStop(.5,'#d6e0e9');torsoGrad.addColorStop(1,'#526477');
    ctx.strokeStyle=torsoGrad;ctx.lineWidth=scale*.34;ctx.beginPath();ctx.moveTo(hip.x,hip.y);ctx.lineTo(neck.x,neck.y);ctx.stroke();
    const chestColor=muscleColor('pector');const backColor=muscleColor('dos');
    ctx.fillStyle=chestColor||backColor||'#8fa2b5';ctx.globalAlpha=.78;ctx.beginPath();ctx.ellipse((sl.x+sr.x)/2,(sl.y+sr.y)/2+scale*.12,scale*.16,scale*.115,0,0,Math.PI*2);ctx.fill();
    const absColor=muscleColor('abdomin');if(absColor){ctx.globalAlpha=.82;ctx.fillStyle=absColor;ctx.beginPath();ctx.ellipse(hip.x+(neck.x-hip.x)*.36,hip.y+(neck.y-hip.y)*.34,scale*.075,scale*.105,0,0,Math.PI*2);ctx.fill();}
    const hipColor=muscleColor('fessier');ctx.globalAlpha=.9;ctx.fillStyle=hipColor||'#667b8f';ctx.beginPath();ctx.ellipse(hip.x,hip.y,scale*.17,scale*.105,0,0,Math.PI*2);ctx.fill();
    ctx.restore();
    // Joints and head spheres with simple lighting
    const jointNames=['shoulderL','shoulderR','elbowL','elbowR','hipL','hipR','kneeL','kneeR','ankleL','ankleR'];
    for(const name of jointNames){const q=project(pose[name]);const radius=scale*(name.startsWith('hip')?.052:name.startsWith('knee')?.045:.036);const grad=ctx.createRadialGradient(q.x-radius*.35,q.y-radius*.4,1,q.x,q.y,radius);grad.addColorStop(0,'#f2f7fb');grad.addColorStop(.45,'#91a5b9');grad.addColorStop(1,'#35485b');ctx.fillStyle=grad;ctx.beginPath();ctx.arc(q.x,q.y,radius,0,Math.PI*2);ctx.fill();if(name.startsWith('shoulder')){const c=muscleColor('shoulder');if(c){ctx.fillStyle=c;ctx.globalAlpha=.85;ctx.beginPath();ctx.arc(q.x,q.y,radius*.72,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;}}}
    const hr=scale*.105;const hg=ctx.createRadialGradient(head.x-hr*.35,head.y-hr*.38,1,head.x,head.y,hr);hg.addColorStop(0,'#f5f8fb');hg.addColorStop(.55,'#adbdcc');hg.addColorStop(1,'#516477');ctx.fillStyle=hg;ctx.beginPath();ctx.arc(head.x,head.y,hr,0,Math.PI*2);ctx.fill();
    // small nose marker indicates front direction
    ctx.fillStyle='#25394b';ctx.beginPath();ctx.arc(head.x+hr*.68,head.y+hr*.10,hr*.13,0,Math.PI*2);ctx.fill();
  }
  function mount(ex){
    if(raf)cancelAnimationFrame(raf);if(resizeObserver){resizeObserver.disconnect();resizeObserver=null;}
    const canvas=document.querySelector('.wr3d-canvas');if(!canvas)return;
    activeCanvas=canvas;yaw=-.28;
    const wrap=canvas.closest('.wr3d-demo');
    wrap?.querySelectorAll('[data-3d-turn]').forEach(button=>button.addEventListener('click',()=>{const turn=button.getAttribute('data-3d-turn');yaw=turn==='left'?yaw-.45:turn==='right'?yaw+.45:0;}));
    const tick=time=>{if(!activeCanvas?.isConnected)return;draw(canvas,ex,time);raf=requestAnimationFrame(tick);};
    if('ResizeObserver'in window){resizeObserver=new ResizeObserver(()=>draw(canvas,ex,performance.now()));resizeObserver.observe(canvas);}
    raf=requestAnimationFrame(tick);
  }
  window.mountExerciseDemo3D=mount;
})();
