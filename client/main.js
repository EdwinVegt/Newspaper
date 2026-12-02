const N='Newspaper:';
let placementTimer=null;
let view=null, initial=null, ready=false, nearby=null, placing=null, lastPose=null, sentPose=null, lastPrompt=0, confirming=false, promptOwner=null;
const emit=(name,data)=>Events.emitServer(N+name,data||{});
function clearPrompt(){if(promptOwner!==null){Hud.hidePrompt();promptOwner=null;}}
function showPrompt(label,x,y,z,owner){Hud.showPrompt(Key.getLabel('f'),label,x,y,z);promptOwner=owner;}
function syncReadPrompt(){if(placing||view!==null||!nearby){if(promptOwner==='read')clearPrompt();return;}showPrompt('Read newspaper',nearby.x,nearby.y,nearby.z,'read');}
function close(notify=true){if(view!==null){Web.destroyView(view);view=null;}ready=false;initial=null;if(notify)emit('close');syncReadPrompt();}
Events.on(N+'near',d=>{nearby=d.id&&[d.x,d.y,d.z].every(Number.isFinite)?d:null;syncReadPrompt();});
Events.on(N+'open',d=>{if(view!==null)return;clearPrompt();initial=d;view=Web.createView('fw://resources/Newspaper/ui/reader-v052.html',{focus:true,zIndex:50});const v=view;Web.on(v,'ready',()=>{if(v===view){ready=true;Web.emit(v,'initial',initial);}});Web.on(v,'close',()=>close());Web.on(v,'request',d=>emit('request',d));});
Events.on(N+'standRemoved',()=>close(false));
Events.on(N+'response',d=>{if(view!==null&&ready)Web.emit(view,'response',d);});
Events.on(N+'placementStart',d=>{if(view!==null)close(false);clearPrompt();placing={...d,yaw:LocalPlayer.getControlRotation()?.yaw||0};lastPose=null;sentPose=null;lastPrompt=0;confirming=false;if(placementTimer===null)placementTimer=setInterval(placementTick,34);});
Events.on(N+'placementEnd',()=>{if(placementTimer!==null){clearInterval(placementTimer);placementTimer=null;}clearPrompt();placing=null;lastPose=null;sentPose=null;lastPrompt=0;confirming=false;syncReadPrompt();});
function candidate(){const p=LocalPlayer.getPosition(),c=Camera.capture();if(!p||!c)return null;const yaw=c.rotation.yaw*Math.PI/180,pitch=c.rotation.pitch*Math.PI/180;const a=c.position;const hit=World.lineTrace(a,{x:a.x+Math.cos(pitch)*Math.cos(yaw)*1800,y:a.y+Math.cos(pitch)*Math.sin(yaw)*1800,z:a.z+Math.sin(pitch)*1800},{objectTypes:['worldStatic']});let x=p.x+Math.cos(yaw)*200,y=p.y+Math.sin(yaw)*200,z=p.z;if(hit&&!hit.startPenetrating&&Math.hypot(hit.location.x-p.x,hit.location.y-p.y,hit.location.z-p.z)<placing.range-40&&hit.normal.z>0.5){x=hit.location.x;y=hit.location.y;z=hit.location.z;}else{const ground=World.lineTrace({x,y,z:p.z+150},{x,y,z:p.z-350},{objectTypes:['worldStatic']});if(!ground||ground.startPenetrating||ground.normal.z<0.5)return null;z=ground.location.z;}return {x,y,z:z+placing.offset,yaw:((placing.yaw%360)+360)%360};}
function placementTick(){if(!placing||confirming)return;try{const p=candidate();if(!p){lastPose=null;sentPose=null;clearPrompt();lastPrompt=0;return;}
if(lastPose&&Math.hypot(p.x-lastPose.x,p.y-lastPose.y,p.z-lastPose.z)<35&&Math.abs(p.z-lastPose.z)<5){p.x=lastPose.x+(p.x-lastPose.x)*.65;p.y=lastPose.y+(p.y-lastPose.y)*.65;}lastPose=p;const now=Date.now();if(!sentPose||Math.hypot(p.x-sentPose.x,p.y-sentPose.y,p.z-sentPose.z)>=1||p.yaw!==sentPose.yaw){emit('pose',p);sentPose=p;}if(now-lastPrompt>=150){showPrompt('Place stand · Scroll: rotate · Backspace: cancel',p.x,p.y,p.z+(placing.promptHeight??55),'placement');lastPrompt=now;}}catch(e){console.log('[Newspaper] Preview: '+e.message);}}
Key.bind('f','down',()=>{if(view!==null)return;if(placing){if(lastPose&&!confirming){confirming=true;emit('confirm',lastPose);setTimeout(()=>{confirming=false;},500);}return;}if(nearby)emit('interact');});
Key.bind('wheelup','down',()=>{if(placing)placing.yaw+=placing.step;});
Key.bind('wheeldown','down',()=>{if(placing)placing.yaw-=placing.step;});
Key.bind('backspace','down',()=>{if(placing)emit('cancel');});
