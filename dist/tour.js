/* Automatic natural-search walkthrough. Pure timing logic; the page supplies the effects. */
(function(root){
  function createTour(o){
    let timer=0,token=0,running=false,index=0,paused=false,visible=false,hidden=false;
    const state=()=>({running,paused,index});
    function stop(user=true){o.cancel(timer);token++;running=false;if(user)paused=true;o.onChange(state());}
    function play(i=index){
      stop(false);paused=false;index=i;running=true;o.onChange(state());
      const t=token,q=o.presets[i];let pos=0;
      const finish=()=>{if(t!==token)return;o.finish(q,i);timer=o.schedule(()=>{if(t===token)play((i+1)%o.presets.length);},o.hold||4800);};
      if(o.reduced()){finish();return;}
      o.begin(i);
      const type=()=>{if(t!==token)return;pos++;o.type(q.slice(0,pos),i);timer=o.schedule(pos<q.length?type:finish,pos<q.length?48:320);};
      timer=o.schedule(type,180);
    }
    function sync(){if(visible&&!hidden&&!paused){if(!running)play(index);}else if(running)stop(false);}
    return {
      play,stop,state,
      setVisible(v){visible=v;sync();},
      setHidden(h){hidden=h;sync();},
      toggle(){if(paused||!running)play(index);else stop(true);},
      get running(){return running;},get paused(){return paused;}
    };
  }
  root.StaplyTour={createTour};
})(typeof module==='object'?module.exports:window);
