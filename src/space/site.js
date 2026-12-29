var Tu="1.3.32";function Pu(i,e,t){return Math.max(i,Math.min(e,t))}function hp(i,e,t){return(1-t)*i+t*e}function up(i,e,t,n){return hp(i,e,1-Math.exp(-t*n))}function wu(i,e){return(i%e+e)%e}var dp=.05,fp=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(i){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=i;let t=Pu(0,this.currentTime/this.duration,1);e=t>=1;let n=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=up(this.value,this.to,this.lerp*60,i),Math.abs(this.to-this.value)<dp&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(i,e,{lerp:t,duration:n,easing:s,onStart:r,onUpdate:a}){this.from=this.value=i,this.to=e,this.lerp=t,this.duration=n,this.easing=s,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=a}};function pp(i,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,i.apply(this,n)},e)}}var mp=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(i,e,{autoResize:t=!0,debounce:n=250}={}){this.wrapper=i,this.content=e,t&&(this.debouncedResize=pp(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Iu=class{events={};emit(i,...e){let t=this.events[i]||[];for(let n=0,s=t.length;n<s;n++)t[n]?.(...e)}on(i,e){return this.events[i]?this.events[i].push(e):this.events[i]=[e],()=>{this.events[i]=this.events[i]?.filter(t=>e!==t)}}off(i,e){this.events[i]=this.events[i]?.filter(t=>e!==t)}destroy(){this.events={}}},Au=40,gp=.875,_p=new Set(["button","checkbox","image","reset","submit"]);function xp(i,e){return i instanceof HTMLElement?i.matches("button, summary")||i instanceof HTMLInputElement&&_p.has(i.type)?e===" ":i.isContentEditable||i.matches("input, textarea, select, video, audio, embed, object")||i.localName.includes("-")&&!i.shadowRoot:!1}function vp({key:i,shiftKey:e},t,n,s){if(e&&i!==" ")return;let r=t*gp;if(i==="ArrowUp")return{deltaX:0,deltaY:-40};if(i==="ArrowDown")return{deltaX:0,deltaY:Au};if(i==="ArrowLeft")return{deltaX:-40,deltaY:0};if(i==="ArrowRight")return{deltaX:Au,deltaY:0};if(i==="PageUp")return{deltaX:0,deltaY:-r};if(i==="PageDown")return{deltaX:0,deltaY:r};if(i===" ")return{deltaX:0,deltaY:e?-r:r};if(i==="Home")return{deltaX:0,deltaY:-n};if(i==="End")return{deltaX:0,deltaY:s-n}}var yp=100/6,ns={passive:!1};function Ru(i,e){return i===1?yp:i===2?e:1}var Mp=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new Iu;constructor(i,e={wheelMultiplier:1,touchMultiplier:1}){this.element=i,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,ns),this.element.addEventListener("touchstart",this.onTouchStart,ns),this.element.addEventListener("touchmove",this.onTouchMove,ns),this.element.addEventListener("touchend",this.onTouchEnd,ns)}on(i,e){return this.emitter.on(i,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,ns),this.element.removeEventListener("touchstart",this.onTouchStart,ns),this.element.removeEventListener("touchmove",this.onTouchMove,ns),this.element.removeEventListener("touchend",this.onTouchEnd,ns)}onTouchStart=i=>{let{clientX:e,clientY:t}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})};onTouchMove=i=>{let{clientX:e,clientY:t}=i.targetTouches?i.targetTouches[0]:i,n=-(e-this.touchStart.x)*this.options.touchMultiplier,s=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:s},this.emitter.emit("scroll",{deltaX:n,deltaY:s,event:i})};onTouchEnd=i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})};onWheel=i=>{let{deltaMode:e}=i,{deltaX:t,deltaY:n}=i,s=Ru(e,this.window.width),r=Ru(e,this.window.height);t*=s,n*=r,t*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:n,event:i})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},Cu=i=>Math.min(1,1.001-2**(-10*i)),Or=new WeakMap,Lu=class Du{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia("(prefers-reduced-motion: reduce)");isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new fp;emitter=new Iu;dimensions;virtualScroll;static get(e){return Or.get(e)}constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:s=!0,syncTouch:r=!1,syncTouchLerp:a=.075,touchInertiaExponent:o=1.7,duration:l,easing:c,lerp:h=.1,infinite:u=!1,orientation:f="vertical",gestureOrientation:d=f==="horizontal"?"both":"vertical",touchMultiplier:_=1,wheelMultiplier:v=1,autoResize:g=!0,prevent:p,virtualScroll:M,overscroll:b=!0,autoRaf:E=!1,anchors:L=!1,autoToggle:T=!1,allowNestedScroll:x=!1,__experimental__naiveDimensions:R=!1,naiveDimensions:q=R,stopInertiaOnNavigate:P=!1,respectReducedMotion:V=!0,smoothKeyboard:te=!1}={}){window.lenisVersion=Tu,window.lenis||(window.lenis={}),window.lenis.version=Tu,f==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=Cu:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:s,syncTouch:r,syncTouchLerp:a,touchInertiaExponent:o,duration:l,easing:c,lerp:h,infinite:u,gestureOrientation:d,orientation:f,touchMultiplier:_,wheelMultiplier:v,autoResize:g,prevent:p,virtualScroll:M,overscroll:b,autoRaf:E,anchors:L,autoToggle:T,allowNestedScroll:x,naiveDimensions:q,stopInertiaOnNavigate:P,respectReducedMotion:V,smoothKeyboard:te},this.dimensions=new mp(e,t,{autoResize:g}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new Mp(n,{touchMultiplier:_,wheelMultiplier:v}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Or.set(this.rootElement,this)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),Or.get(this.rootElement)===this&&Or.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}onClick=e=>{let t=e.composedPath().flatMap(s=>{if(!(s instanceof HTMLAnchorElement&&s.href))return[];try{return[new URL(s.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let s=t.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(s){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:a}=s,o=document.getElementById(a.slice(1))?a:a.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(o,r);return}}if(this.options.stopInertiaOnNavigate&&t.some(s=>n.host===s.host&&n.pathname!==s.pathname)){this.internalReset();return}};onPointerDown=e=>{e.button===1&&this.internalReset()};onPress=e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))};onKeyDownCapture=()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)};onKeyDown=e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(xp(t[0],e.key))return;let n=this._pressedNode?.deref();if(t[0]===document.body&&n?.isConnected){t=[];for(let r=n;r;r=r.parentNode??r.host??null)t.push(r)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;let s=vp(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?wu(this.targetScroll,this.limit):this.targetScroll,this.limit);s&&this.onVirtualScroll({...s,event:e},t)};isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;let s=t.getRangeAt(0).getClientRects();if(s.length===0)return!1;let r=s[0],a=s[s.length-1],o=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=o,c=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=o;return l||c}onVirtualScroll=(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;let{deltaX:n,deltaY:s,event:r}=e;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:s,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let a=r.type.includes("touch"),o=r.type.includes("wheel"),l=r.type==="keydown";if(a&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let c=n===0&&s===0;if(this.options.syncTouch&&a&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&s===0||this.options.gestureOrientation==="horizontal"&&n===0,u=this.options.allowNestedScroll==="smooth";if(c||h&&!u)return;let f=Math.abs(n)>=Math.abs(s)?"horizontal":"vertical";if(this._adopter&&f!==(this.isHorizontal?"horizontal":"vertical"))return;let d=t.slice(0,t.indexOf(this.rootElement)),_=this.options.prevent,v=T=>typeof _=="function"&&_?.(T)||T.hasAttribute?.("data-lenis-prevent")||f==="vertical"&&T.hasAttribute?.("data-lenis-prevent-vertical")||f==="horizontal"&&T.hasAttribute?.("data-lenis-prevent-horizontal")||a&&T.hasAttribute?.("data-lenis-prevent-touch")||o&&T.hasAttribute?.("data-lenis-prevent-wheel")||l&&T.hasAttribute?.("data-lenis-prevent-keyboard"),g=d.find(T=>T instanceof HTMLElement&&(v(T)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(T,{deltaX:n,deltaY:s})));if(g){u&&(o&&this.options.smoothWheel||a&&this.options.syncTouch)&&!d.slice(d.indexOf(g)).some(T=>T instanceof HTMLElement&&v(T))&&this.isNestedAdoptable(g)&&this.adoptNestedScroller(g,e);return}if(h)return;let p=this.options.syncTouch&&a||this.options.smoothWheel&&o||l,M=!p&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!M){r.cancelable&&r.preventDefault();return}if(!p){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let b=s;this.options.gestureOrientation==="both"?b=Math.abs(s)>Math.abs(n)?s:n:this.options.gestureOrientation==="horizontal"&&(b=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?b:s)>0||this.animatedScroll===this.limit&&(this._adopter?b:s)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let E=a&&this.options.syncTouch,L=a&&r.type==="touchend";L&&(b=Math.sign(b)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+b,{programmatic:!1,...E?{lerp:L?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:s=!1,programmatic:r=!0,lerp:a=r?this.options.lerp:void 0,duration:o=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:u=!1,userData:f}={}){if(this.prefersReducedMotion&&(r?n=!0:(a=1,o=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!u)return;let d=e,_=t;if(typeof d=="string"&&["top","left","start","#"].includes(d))d=0;else if(typeof d=="string"&&["bottom","right","end"].includes(d))d=this.limit;else{let v=null;if(typeof d=="string"?(v=d.startsWith("#")?document.getElementById(d.slice(1)):document.querySelector(d),v||(d==="#top"?d=0:console.warn("Lenis: Target not found",d))):d instanceof Element&&(v=d),v){if(this.options.wrapper!==window){let L=this.rootElement.getBoundingClientRect();_-=this.isHorizontal?L.left:L.top}let g=v.getBoundingClientRect(),p=getComputedStyle(v),M=this.isHorizontal?Number.parseFloat(p.scrollMarginLeft):Number.parseFloat(p.scrollMarginTop),b=getComputedStyle(this.rootElement),E=this.isHorizontal?Number.parseFloat(b.scrollPaddingLeft):Number.parseFloat(b.scrollPaddingTop);d=(this.isHorizontal?g.left:g.top)+this.animatedScroll-(Number.isNaN(M)?0:M)-(Number.isNaN(E)?0:E)}}if(typeof d=="number"){if(d+=_,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let v=d-this.animatedScroll;v>this.limit/2?d-=this.limit:v<-this.limit/2&&(d+=this.limit)}}else d=Pu(0,d,this.limit);if(d===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=f??{},n){this.animatedScroll=this.targetScroll=d,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=d),typeof o=="number"&&typeof l!="function"?l=Cu:typeof l=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,d,{duration:o,easing:l,lerp:a,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(v,g)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=v-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=v,this.setScroll(this.scroll),r&&(this.targetScroll=v),g||this.emit(),g&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(Or.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let n=getComputedStyle(e),s=["auto","overlay","scroll"].includes(n.overflowX)&&e.scrollWidth>e.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&e.scrollHeight>e.clientHeight,a=s&&!r?"horizontal":"vertical",o=window.lenis?.horizontal,l=new Du({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:a,gestureOrientation:a,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=o),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){let s=Date.now();e._lenis||(e._lenis={});let r=e._lenis,a,o,l,c,h,u,f,d,_,v;if(s-(r.time??0)>2e3){r.time=Date.now();let x=window.getComputedStyle(e);if(r.computedStyle=x,a=["auto","overlay","scroll"].includes(x.overflowX),o=["auto","overlay","scroll"].includes(x.overflowY),h=["auto"].includes(x.overscrollBehaviorX),u=["auto"].includes(x.overscrollBehaviorY),r.hasOverflowX=a,r.hasOverflowY=o,!(a||o))return!1;f=e.scrollWidth,d=e.scrollHeight,_=e.clientWidth,v=e.clientHeight,l=f>_,c=d>v,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=f,r.scrollHeight=d,r.clientWidth=_,r.clientHeight=v,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=u}else l=r.isScrollableX,c=r.isScrollableY,a=r.hasOverflowX,o=r.hasOverflowY,f=r.scrollWidth,d=r.scrollHeight,_=r.clientWidth,v=r.clientHeight,h=r.hasOverscrollBehaviorX,u=r.hasOverscrollBehaviorY;if(!(a&&l||o&&c))return!1;let g=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical",p,M,b,E,L,T;if(g==="horizontal")p=Math.round(e.scrollLeft),M=f-_,b=t,E=a,L=l,T=h;else if(g==="vertical")p=Math.round(e.scrollTop),M=d-v,b=n,E=o,L=c,T=u;else return!1;return!T&&(p>=M||p<=0)?!0:(b>0?p<M:p>0)&&E&&L}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?wu(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};var yd=0,Sh=1,Md=2;var Pa=1,Sd=2,br=3,ms=0,Gn=1,Ai=2,qi=0,Er=1,On=2,bh=3,Eh=4,bd=5;var Is=100,Ed=101,Td=102,wd=103,Ad=104,Rd=200,Cd=201,Pd=202,Id=203,Th=204,wh=205,Ld=206,Dd=207,Nd=208,Ud=209,Fd=210,Od=211,Bd=212,zd=213,kd=214,Vo=0,Wo=1,Xo=2,lr=3,qo=4,Yo=5,Zo=6,Jo=7,Ah=0,Hd=1,Gd=2,Ri=0,Ia=1,La=2,Da=3,Ls=4,Na=5,Ua=6,Fa=7;var Rh=300,Yi=301,gs=302,Oa=303,Ba=304,$o=1e3,bi=1001,cr=1002,un=1003,El=1004;var Ch=1005;var Rn=1006,Vd=1007;var Ds=1008;var Vn=1009,Ph=1010,Ih=1011,Tr=1012,Tl=1013,fi=1014,Kn=1015,Sn=1016,wl=1017,Al=1018,Ns=1020,Lh=35902,Dh=35899,Nh=1021,Uh=1022,pi=1023,Ei=1026,Ci=1027,Rl=1028,Cl=1029,_s=1030,Pl=1031;var Il=1033,za=33776,ka=33777,Ha=33778,Ga=33779,Ll=35840,Dl=35841,Nl=35842,Ul=35843,Fl=36196,Ol=37492,Bl=37496,zl=37488,kl=37489,Va=37490,Hl=37491,Gl=37808,Vl=37809,Wl=37810,Xl=37811,ql=37812,Yl=37813,Zl=37814,Jl=37815,$l=37816,Kl=37817,Ql=37818,jl=37819,ec=37820,tc=37821,nc=36492,ic=36494,sc=36495,rc=36283,ac=36284,Wa=36285,oc=36286;var $r=2300,Ko=2301,ko=2302,ch=2303,hh=2400,uh=2401,dh=2402;var Wd=3200;var lc=0,Xd=1,Zi="",kt="srgb",Kr="srgb-linear",Qr="linear",Ut="srgb";var Ho=7680;var qd=519,Yd=512,Zd=513,Jd=514,Fh=515,$d=516,Kd=517,Oh=518,Bh=519,zh=35044;var kh="300 es",ei=2e3,hr=2001;function Sp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var bp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(bp.Float16Array=Float16Array);function Ep(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qd(){let i=ur("canvas");return i.style.display="block",i}var Nu={},dr=null;function jr(...i){let e="THREE."+i.shift();dr?dr("log",e,...i):console.log(e,...i)}function jd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function pt(...i){i=jd(i);let e="THREE."+i.shift();if(dr)dr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ft(...i){i=jd(i);let e="THREE."+i.shift();if(dr)dr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ti(...i){let e=i.join(" ");e in Nu||(Nu[e]=!0,pt(...i))}function ef(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var tf={[Vo]:Vo,[Xo]:Zo,[qo]:qo,[lr]:Yo,[Wo]:Wo,[Zo]:Xo,[Jo]:Jo,[Yo]:lr},Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Uc=Math.PI/180,Qo=180/Math.PI;function xs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]).toLowerCase()}function Tt(i,e,t){return Math.max(e,Math.min(t,i))}function Tp(i,e){return(i%e+e)%e}function Fc(i,e,t){return(1-t)*i+t*e}function cc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function hc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=hc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function sf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=hc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var xe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],_=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==d||h!==_){let g=l*f+c*d+h*_+u*v;g<0&&(f=-f,d=-d,_=-_,v=-v,g=-g);let p=1-o;if(g<.9995){let M=Math.acos(g),b=Math.sin(M);p=Math.sin(p*M)/b,o=Math.sin(o*M)/b,l=l*p+f*o,c=c*p+d*o,h=h*p+_*o,u=u*p+v*o}else{l=l*p+f*o,c=c*p+d*o,h=h*p+_*o,u=u*p+v*o;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],_=r[a+3];return e[t]=o*_+h*u+l*d-c*f,e[t+1]=l*_+h*f+c*u-o*d,e[t+2]=c*_+h*d+o*f-l*u,e[t+3]=h*_-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u-f*d*_;break;case"YXZ":this._x=f*h*u+c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u+f*d*_;break;case"ZXY":this._x=f*h*u-c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u-f*d*_;break;case"ZYX":this._x=f*h*u-c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u+f*d*_;break;case"YZX":this._x=f*h*u+c*d*_,this._y=c*d*u+f*h*_,this._z=c*h*_-f*d*u,this._w=c*h*u-f*d*_;break;case"XZY":this._x=f*h*u-c*d*_,this._y=c*d*u-f*h*_,this._z=c*h*_+f*d*u,this._w=c*h*u+f*d*_;break;default:pt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Oc.copy(this).projectOnVector(e),this.sub(Oc)}reflect(e){return this.sub(Oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oc=new G,Uu=new fn,mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],_=n[8],v=s[0],g=s[3],p=s[6],M=s[1],b=s[4],E=s[7],L=s[2],T=s[5],x=s[8];return r[0]=a*v+o*M+l*L,r[3]=a*g+o*b+l*T,r[6]=a*p+o*E+l*x,r[1]=c*v+h*M+u*L,r[4]=c*g+h*b+u*T,r[7]=c*p+h*E+u*x,r[2]=f*v+d*M+_*L,r[5]=f*g+d*b+_*T,r[8]=f*p+d*E+_*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,_=t*u+n*f+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bc.makeScale(e,t)),this}rotate(e){return ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bc.makeRotation(-e)),this}translate(e,t){return ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bc=new mt,Fu=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ou=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wp(){let i={enabled:!0,workingColorSpace:Kr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ut&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ut&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Kr]:{primaries:e,whitePoint:n,transfer:Qr,toXYZ:Fu,fromXYZ:Ou,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:Fu,fromXYZ:Ou,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}}),i}var At=wp();function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gs,jo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gs===void 0&&(Gs=ur("canvas")),Gs.width=e.width,Gs.height=e.height;let s=Gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ap=0,fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=xs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zc(s[a].image)):r.push(zc(s[a]))}else r=zc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(pt("Texture: Unable to serialize Texture."),{})}var Rp=0,kc=new G,Fn=class i extends Ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=bi,s=bi,r=Rn,a=Ds,o=pi,l=Vn,c=i.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=xs(),this.name="",this.source=new fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kc).x}get height(){return this.source.getSize(kc).y}get depth(){return this.source.getSize(kc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){pt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){pt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $o:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case cr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $o:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case cr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Rh;Fn.DEFAULT_ANISOTROPY=1;var Kt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Tt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],_=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(_+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,E=(d+1)/2,L=(p+1)/2,T=(h+f)/4,x=(u+v)/4,R=(_+g)/4;return b>E&&b>L?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=x/n):E>L?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=T/s,r=R/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=x/r,s=R/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-_)*(g-_)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-_)/M,this.y=(u-v)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},el=class extends Ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Fn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new fr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends el{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ea=class extends Fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tl=class extends Fn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Rt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,_,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,_,v,g)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,_,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=_,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),a=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,_=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+_*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=_+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,_=c*h,v=c*u;t[0]=f+v*o,t[4]=_*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-_,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,_=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=_+d*o,t[1]=d+_*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,_=o*h,v=o*u;t[0]=l*h,t[4]=_*c-d,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=d*c-_,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,_=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=_*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+_,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,d=a*c,_=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=d*u-_,t[2]=_*u-d,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cp,e,Pp)}lookAt(e,t,n){let s=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),is.crossVectors(n,qn),is.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),is.crossVectors(n,qn)),is.normalize(),ao.crossVectors(qn,is),s[0]=is.x,s[4]=ao.x,s[8]=qn.x,s[1]=is.y,s[5]=ao.y,s[9]=qn.y,s[2]=is.z,s[6]=ao.z,s[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],_=n[2],v=n[6],g=n[10],p=n[14],M=n[3],b=n[7],E=n[11],L=n[15],T=s[0],x=s[4],R=s[8],q=s[12],P=s[1],V=s[5],te=s[9],W=s[13],Z=s[2],j=s[6],ae=s[10],K=s[14],de=s[3],se=s[7],fe=s[11],Ue=s[15];return r[0]=a*T+o*P+l*Z+c*de,r[4]=a*x+o*V+l*j+c*se,r[8]=a*R+o*te+l*ae+c*fe,r[12]=a*q+o*W+l*K+c*Ue,r[1]=h*T+u*P+f*Z+d*de,r[5]=h*x+u*V+f*j+d*se,r[9]=h*R+u*te+f*ae+d*fe,r[13]=h*q+u*W+f*K+d*Ue,r[2]=_*T+v*P+g*Z+p*de,r[6]=_*x+v*V+g*j+p*se,r[10]=_*R+v*te+g*ae+p*fe,r[14]=_*q+v*W+g*K+p*Ue,r[3]=M*T+b*P+E*Z+L*de,r[7]=M*x+b*V+E*j+L*se,r[11]=M*R+b*te+E*ae+L*fe,r[15]=M*q+b*W+E*K+L*Ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],_=e[3],v=e[7],g=e[11],p=e[15],M=l*d-c*f,b=o*d-c*u,E=o*f-l*u,L=a*d-c*h,T=a*f-l*h,x=a*u-o*h;return t*(v*M-g*b+p*E)-n*(_*M-g*L+p*T)+s*(_*b-v*L+p*x)-r*(_*E-v*T+g*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],_=e[12],v=e[13],g=e[14],p=e[15],M=t*o-n*a,b=t*l-s*a,E=t*c-r*a,L=n*l-s*o,T=n*c-r*o,x=s*c-r*l,R=h*v-u*_,q=h*g-f*_,P=h*p-d*_,V=u*g-f*v,te=u*p-d*v,W=f*p-d*g,Z=M*W-b*te+E*V+L*P-T*q+x*R;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/Z;return e[0]=(o*W-l*te+c*V)*j,e[1]=(s*te-n*W-r*V)*j,e[2]=(v*x-g*T+p*L)*j,e[3]=(f*T-u*x-d*L)*j,e[4]=(l*P-a*W-c*q)*j,e[5]=(t*W-s*P+r*q)*j,e[6]=(g*E-_*x-p*b)*j,e[7]=(h*x-f*E+d*b)*j,e[8]=(a*te-o*P+c*R)*j,e[9]=(n*P-t*te-r*R)*j,e[10]=(_*T-v*E+p*M)*j,e[11]=(u*E-h*T-d*M)*j,e[12]=(o*q-a*V-l*R)*j,e[13]=(t*V-n*q+s*R)*j,e[14]=(v*b-_*L-g*M)*j,e[15]=(h*L-u*b+f*M)*j,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,_=r*u,v=a*h,g=a*u,p=o*u,M=l*c,b=l*h,E=l*u,L=n.x,T=n.y,x=n.z;return s[0]=(1-(v+p))*L,s[1]=(d+E)*L,s[2]=(_-b)*L,s[3]=0,s[4]=(d-E)*T,s[5]=(1-(f+p))*T,s[6]=(g+M)*T,s[7]=0,s[8]=(_+b)*x,s[9]=(g-M)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Vs.set(s[0],s[1],s[2]).length(),o=Vs.set(s[4],s[5],s[6]).length(),l=Vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),oi.copy(this);let c=1/a,h=1/o,u=1/l;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,t.setFromRotationMatrix(oi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ei,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),_,v;if(l)_=r/(a-r),v=a*r/(a-r);else if(o===ei)_=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===hr)_=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ei,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),_,v;if(l)_=1/(a-r),v=a/(a-r);else if(o===ei)_=-2/(a-r),v=-(a+r)/(a-r);else if(o===hr)_=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vs=new G,oi=new Rt,Cp=new G(0,0,0),Pp=new G(1,1,1),is=new G,ao=new G,qn=new G,Bu=new Rt,zu=new fn,ni=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zu.setFromEuler(this),this.setFromQuaternion(zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ip=0,ku=new G,Ws=new fn,Bi=new Rt,oo=new G,Br=new G,Lp=new G,Dp=new fn,Hu=new G(1,0,0),Gu=new G(0,1,0),Vu=new G(0,0,1),Wu={type:"added"},Np={type:"removed"},Xs={type:"childadded",child:null},Hc={type:"childremoved",child:null},Gc=!0,Vc=!0,Hn=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new G,t=new ni,n=new fn,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Rt},normalMatrix:{value:new mt}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=Gc,this.matrixWorldAutoUpdate=Vc,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.multiply(Ws),this}rotateOnWorldAxis(e,t){return Ws.setFromAxisAngle(e,t),this.quaternion.premultiply(Ws),this}rotateX(e){return this.rotateOnAxis(Hu,e)}rotateY(e){return this.rotateOnAxis(Gu,e)}rotateZ(e){return this.rotateOnAxis(Vu,e)}translateOnAxis(e,t){return ku.copy(e).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hu,e)}translateY(e){return this.translateOnAxis(Gu,e)}translateZ(e){return this.translateOnAxis(Vu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oo.copy(e):oo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Br,oo,this.up):Bi.lookAt(oo,Br,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),Ws.setFromRotationMatrix(Bi),this.quaternion.premultiply(Ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wu),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Np),Hc.child=e,this.dispatchEvent(Hc),Hc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wu),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,Lp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,Dp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),_=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vc=e}};Hn.DEFAULT_UP=new G(0,1,0);var Dt=class extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Up={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,_=.005;c.inputState.pinching&&f>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function Wc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=At.workingColorSpace){if(e=Tp(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Wc(a,r,e+1/3),this.g=Wc(a,r,e),this.b=Wc(a,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=kt){function n(r){r!==void 0&&parseFloat(r)<1&&pt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:pt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);pt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){let n=rf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):pt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return At.workingToColorSpace(Nn.copy(this),e),Math.round(Tt(Nn.r*255,0,255))*65536+Math.round(Tt(Nn.g*255,0,255))*256+Math.round(Tt(Nn.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Nn.copy(this),t);let n=Nn.r,s=Nn.g,r=Nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=kt){At.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,n=Nn.g,s=Nn.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(li),this.setHSL(li.h+e,li.s+t,li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(li),e.getHSL(Ss),li.s===0&&(li.h=Ss.h),Ss.s===0&&(Ss.h=li.h);let n=Fc(li.h,Ss.h,t),s=Fc(li.s,Ss.s,t),r=Fc(li.l,Ss.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new rt;rt.NAMES=rf;var mr=class extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ci=new G,zi=new G,Xc=new G,ki=new G,qs=new G,Ys=new G,Xu=new G,qc=new G,Yc=new G,Zc=new G,Jc=new Kt,$c=new Kt,Kc=new Kt,gr=class i{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ci.subVectors(e,t),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ci.subVectors(s,t),zi.subVectors(n,t),Xc.subVectors(e,t);let a=ci.dot(ci),o=ci.dot(zi),l=ci.dot(Xc),c=zi.dot(zi),h=zi.dot(Xc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,_=(a*h-o*l)*f;return r.set(1-d-_,_,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Jc.setScalar(0),$c.setScalar(0),Kc.setScalar(0),Jc.fromBufferAttribute(e,t),$c.fromBufferAttribute(e,n),Kc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Jc,r.x),a.addScaledVector($c,r.y),a.addScaledVector(Kc,r.z),a}static isFrontFacing(e,t,n,s){return ci.subVectors(n,t),zi.subVectors(e,t),ci.cross(zi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ci.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;qs.subVectors(s,n),Ys.subVectors(r,n),qc.subVectors(e,n);let l=qs.dot(qc),c=Ys.dot(qc);if(l<=0&&c<=0)return t.copy(n);Yc.subVectors(e,s);let h=qs.dot(Yc),u=Ys.dot(Yc);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(qs,a);Zc.subVectors(e,r);let d=qs.dot(Zc),_=Ys.dot(Zc);if(_>=0&&d<=_)return t.copy(r);let v=d*c-l*_;if(v<=0&&c>=0&&_<=0)return o=c/(c-_),t.copy(n).addScaledVector(Ys,o);let g=h*_-d*u;if(g<=0&&u-h>=0&&d-_>=0)return Xu.subVectors(r,s),o=(u-h)/(u-h+(d-_)),t.copy(s).addScaledVector(Xu,o);let p=1/(g+v+f);return a=v*p,o=f*p,t.copy(n).addScaledVector(qs,a).addScaledVector(Ys,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wi=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hi):hi.fromBufferAttribute(r,a),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(e.matrixWorld),this.union(lo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(zr),co.subVectors(this.max,zr),Zs.subVectors(e.a,zr),Js.subVectors(e.b,zr),$s.subVectors(e.c,zr),!Qc(Fp,Zs,Js,$s,co)))return!1;ss.subVectors(Js,Zs),rs.subVectors($s,Js),bs.subVectors(Zs,$s);let t=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-bs.z,bs.y,ss.z,0,-ss.x,rs.z,0,-rs.x,bs.z,0,-bs.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-bs.y,bs.x,0];return Qc(t,Zs,Js,$s,co)?(ho.crossVectors(ss,rs),t=[ho.x,ho.y,ho.z],Qc(t,Zs,Js,$s,co)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hi=[new G,new G,new G,new G,new G,new G,new G,new G],hi=new G,lo=new wi,Zs=new G,Js=new G,$s=new G,ss=new G,rs=new G,bs=new G,zr=new G,co=new G,ho=new G,Es=new G,Fp=[1,0,0,0,1,0,0,0,1];function Qc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Es.fromArray(i,r);let o=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),l=e.dot(Es),c=t.dot(Es),h=n.dot(Es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var xn=new G,uo=new xe,Op=0,In=class extends Ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Op++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zh,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?hc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)uo.fromBufferAttribute(this,t),uo.applyMatrix3(e),this.setXY(t,uo.x,uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sf(e,this.array)}};var na=class extends In{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ia=class extends In{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $t=class extends In{constructor(e,t,n){super(new Float32Array(e),t,n)}},Bp=new wi,kr=new G,jc=new G,Wi=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Bp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);let t=kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(jc)),this.expandByPoint(kr.copy(e.center).sub(jc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zp=0,jn=new Rt,eh=new Hn,Ks=new G,Yn=new wi,Hr=new wi,Mi=new G,fo=new G,po=new G,Cn=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sp(e)?ia:na)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return eh.lookAt(e),eh.updateMatrix(),this.applyMatrix4(eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(fo.addVectors(this.boundingBox.min,Yn.min),po.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(fo),this.boundingBox.expandByPoint(po)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Hr.setFromBufferAttribute(o),this.morphTargetsRelative?(fo.addVectors(Yn.min,Hr.min),po.addVectors(Yn.max,Hr.max),Yn.expandByPoint(fo),Yn.expandByPoint(po)):(Yn.expandByPoint(Hr.min),Yn.expandByPoint(Hr.max))}Yn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Mi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Mi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Mi.fromBufferAttribute(o,c),l&&(Ks.fromBufferAttribute(e,c),Mi.add(Ks)),s=Math.max(s,n.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new In(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let q=0;q<n.count;q++)o[q]=new G,l[q]=new G;let h=new G,u=new G,f=new G,d=new xe,_=new xe,v=new xe,g=new G,p=new G;function M(q,P,V){c[q]=c[P]=c[V]=1,h.fromBufferAttribute(n,q),u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,V),d.fromBufferAttribute(r,q),_.fromBufferAttribute(r,P),v.fromBufferAttribute(r,V),u.sub(h),f.sub(h),_.sub(d),v.sub(d);let te=1/(_.x*v.y-v.x*_.y);isFinite(te)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(f,-_.y).multiplyScalar(te),p.copy(f).multiplyScalar(_.x).addScaledVector(u,-v.x).multiplyScalar(te),o[q].add(g),o[P].add(g),o[V].add(g),l[q].add(p),l[P].add(p),l[V].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let q=0,P=b.length;q<P;++q){let V=b[q],te=V.start,W=V.count;for(let Z=te,j=Math.min(e.count,te+W);Z<j;Z+=3)M(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let E=new G,L=new G,T=new G,x=new G;function R(q){T.fromBufferAttribute(s,q),x.copy(T);let P=o[q];E.copy(P),E.sub(T.multiplyScalar(T.dot(P))).normalize(),E.lengthSq()===0&&(Math.abs(x.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(x,E).normalize()),L.crossVectors(x,P);let te=L.dot(l[q])<0?-1:1;a.setXYZW(q,E.x,E.y,E.z,te)}for(let q=0,P=n.count;q<P;++q)c[q]&&R(q);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new In(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G,u=new G;if(e)for(let f=0,d=e.count;f<d;f+=3){let _=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Mi.fromBufferAttribute(e,t),Mi.normalize(),e.setXYZ(t,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,_=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[_++]=c[d++]}return new In(f,h,u)}if(this.index===null)return pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},nl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zh,this.updateRanges=[],this.version=0,this.uuid=xs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=qu(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function qu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=xs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var kn=new G,sa=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?hc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyMatrix4(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.applyNormalMatrix(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kn.fromBufferAttribute(this,t),kn.transformDirection(e),this.setXYZ(t,kn.x,kn.y,kn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){jr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new In(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){jr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sf(e,this.data.array)}},th=new G,kp=new G,Hp=new mt,ui=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=th.subVectors(n,t).cross(kp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(th),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hp.getNormalMatrix(e),s=this.coplanarPoint(th).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Gp=0,di=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=xs(),this.name="",this.type="Material",this.blending=Er,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Th,this.blendDst=wh,this.blendEquation=Is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ho,this.stencilZFail=Ho,this.stencilZPass=Ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){pt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){pt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ui().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_r=class extends di{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qs,Gr=new G,js=new G,er=new G,tr=new xe,Vr=new xe,af=new Rt,mo=new G,Wr=new G,go=new G,Yu=new xe,nh=new xe,Zu=new xe,ra=class extends Hn{constructor(e=new _r){if(super(),this.isSprite=!0,this.type="Sprite",Qs===void 0){Qs=new Cn;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new nl(t,5);Qs.setIndex([0,1,2,0,2,3]),Qs.setAttribute("position",new sa(n,3,0,!1)),Qs.setAttribute("uv",new sa(n,2,3,!1))}this.geometry=Qs,this.material=e,this.center=new xe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),js.setFromMatrixScale(this.matrixWorld),af.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),er.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&js.multiplyScalar(-er.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;_o(mo.set(-.5,-.5,0),er,a,js,s,r),_o(Wr.set(.5,-.5,0),er,a,js,s,r),_o(go.set(.5,.5,0),er,a,js,s,r),Yu.set(0,0),nh.set(1,0),Zu.set(1,1);let o=e.ray.intersectTriangle(mo,Wr,go,!1,Gr);if(o===null&&(_o(Wr.set(-.5,.5,0),er,a,js,s,r),nh.set(0,1),o=e.ray.intersectTriangle(mo,go,Wr,!1,Gr),o===null))return;let l=e.ray.origin.distanceTo(Gr);l<e.near||l>e.far||t.push({distance:l,point:Gr.clone(),uv:gr.getInterpolation(Gr,mo,Wr,go,Yu,nh,Zu,new xe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function _o(i,e,t,n,s,r){tr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Vr.x=r*tr.x-s*tr.y,Vr.y=s*tr.x+r*tr.y):Vr.copy(tr),i.copy(e),i.x+=Vr.x,i.y+=Vr.y,i.applyMatrix4(af)}var Gi=new G,ih=new G,xo=new G,vo=new G,aa=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gi.copy(this.origin).addScaledVector(this.direction,t),Gi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ih.copy(e).add(t).multiplyScalar(.5),xo.copy(t).sub(e).normalize(),vo.copy(this.origin).sub(ih);let r=e.distanceTo(t)*.5,a=-this.direction.dot(xo),o=vo.dot(this.direction),l=-vo.dot(xo),c=vo.lengthSq(),h=Math.abs(1-a*a),u,f,d,_;if(h>0)if(u=a*l-o,f=a*o-l,_=r*h,u>=0)if(f>=-_)if(f<=_){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-_?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=_?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ih).addScaledVector(xo,f),d}intersectSphere(e,t){if(e.radius<0)return null;Gi.subVectors(e.center,this.origin);let n=Gi.dot(this.direction),s=Gi.dot(Gi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Gi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,_=t.x-a.x,v=t.y-a.y,g=t.z-a.z,p=n.x-a.x,M=n.y-a.y,b=n.z-a.z,E=Math.abs(l),L=Math.abs(c),T=Math.abs(h),x,R,q,P,V,te,W,Z,j,ae,K,de;if(E>=L&&E>=T?(q=l,te=u,j=_,de=p,l>=0?(x=c,R=h,P=f,V=d,W=v,Z=g,ae=M,K=b):(x=h,R=c,P=d,V=f,W=g,Z=v,ae=b,K=M)):L>=T?(q=c,te=f,j=v,de=M,c>=0?(x=h,R=l,P=d,V=u,W=g,Z=_,ae=b,K=p):(x=l,R=h,P=u,V=d,W=_,Z=g,ae=p,K=b)):(q=h,te=d,j=g,de=b,h>=0?(x=l,R=c,P=u,V=f,W=_,Z=v,ae=p,K=M):(x=c,R=l,P=f,V=u,W=v,Z=_,ae=M,K=p)),q===0)return null;let se=x/q,fe=R/q,Ue=1/q,Ge=P-se*te,tt=V-fe*te,re=W-se*j,Ce=Z-fe*j,Je=ae-se*de,nt=K-fe*de,Ie=Je*Ce-nt*re,Ve=Ge*nt-tt*Je,Nt=re*tt-Ce*Ge;if(s){if(Ie<0||Ve<0||Nt<0)return null}else if((Ie<0||Ve<0||Nt<0)&&(Ie>0||Ve>0||Nt>0))return null;let it=Ie+Ve+Nt;if(it===0)return null;let vt=Ue*(Ie*te+Ve*j+Nt*de);return(it>0?vt<0:vt>0)?null:this.at(vt/it,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},It=class extends di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ju=new Rt,Ts=new aa,yo=new Wi,$u=new G,Mo=new G,So=new G,bo=new G,Ku=new G,Qu=new G,ju=new G,Eo=new xe,To=new xe,wo=new xe,sh=new Kt,Ao=new Kt,ed=new G,Ro=new G,Fe=class extends Hn{constructor(e=new Cn,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ao.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(sh.fromBufferAttribute(a[c],t),o?Ao.addScaledVector(sh,u):Ao.addScaledVector(sh.sub(n),u))}n.add(Ao)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yo.copy(n.boundingSphere),yo.applyMatrix4(r),Ts.copy(e.ray).recast(e.near),!(yo.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(yo,$u)===null||Ts.origin.distanceToSquared($u)>(e.far-e.near)**2))&&(Ju.copy(r).invert(),Ts.copy(e.ray).applyMatrix4(Ju),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=f.length;_<v;_++){let g=f[_],p=a[g.materialIndex],M=Math.max(g.start,d.start),b=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let E=M,L=b;E<L;E+=3){let T=o.getX(E),x=o.getX(E+1),R=o.getX(E+2);s=Co(this,p,e,n,c,h,u,T,x,R),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=_,p=v;g<p;g+=3){let M=o.getX(g),b=o.getX(g+1),E=o.getX(g+2);s=Co(this,a,e,n,c,h,u,M,b,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=f.length;_<v;_++){let g=f[_],p=a[g.materialIndex],M=Math.max(g.start,d.start),b=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let E=M,L=b;E<L;E+=3){let T=E,x=E+1,R=E+2;s=Co(this,p,e,n,c,h,u,T,x,R),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let _=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=_,p=v;g<p;g+=3){let M=g,b=g+1,E=g+2;s=Co(this,a,e,n,c,h,u,M,b,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Vp(i,e,t,n,s,r,a,o){let l;if(e.side===Gn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ms,o),l===null)return null;Ro.copy(o),Ro.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ro);return c<t.near||c>t.far?null:{distance:c,point:Ro.clone(),object:i}}function Co(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Mo),i.getVertexAttribute("position",l,So),i.getVertexAttribute("position",c,bo);let h=Vp(i,e,t,n,Mo,So,bo,ed);if(h){let u=new G;gr.getBarycoord(ed,Mo,So,bo,u),s&&(i.getVertexAttribute("uv",o,Eo),i.getVertexAttribute("uv",l,To),i.getVertexAttribute("uv",c,wo),h.uv=new xe().addScaledVector(Eo,u.x).addScaledVector(To,u.y).addScaledVector(wo,u.z)),r&&(i.getVertexAttribute("uv1",o,Eo),i.getVertexAttribute("uv1",l,To),i.getVertexAttribute("uv1",c,wo),h.uv1=new xe().addScaledVector(Eo,u.x).addScaledVector(To,u.y).addScaledVector(wo,u.z)),a&&(i.getVertexAttribute("normal",o,Ku),i.getVertexAttribute("normal",l,Qu),i.getVertexAttribute("normal",c,ju),h.normal=new G().addScaledVector(Ku,u.x).addScaledVector(Qu,u.y).addScaledVector(ju,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new G,materialIndex:0};gr.getNormal(Mo,So,bo,f.normal),h.face=f,h.barycoord=u}return h}var os=class extends Fn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=un,h=un,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oa=class extends In{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},nr=new Rt,td=new Rt,Po=[],nd=new wi,Wp=new Rt,Xr=new Fe,qr=new Wi,ii=class extends Fe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new oa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),nd.copy(e.boundingBox).applyMatrix4(nr),this.boundingBox.union(nd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nr),qr.copy(e.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(qr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(n),e.ray.intersectsSphere(qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,nr),td.multiplyMatrices(n,nr),Xr.matrixWorld=td,Xr.raycast(e,Po);for(let a=0,o=Po.length;a<o;a++){let l=Po[a];l.instanceId=r,l.object=this,t.push(l)}Po.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new oa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new os(new Float32Array(s*this.count),s,this.count,Rl,Kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ws=new Wi,Xp=new xe(.5,.5),Io=new G,ls=class{constructor(e=new ui,t=new ui,n=new ui,s=new ui,r=new ui,a=new ui){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ei,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],_=r[8],v=r[9],g=r[10],p=r[11],M=r[12],b=r[13],E=r[14],L=r[15];if(s[0].setComponents(c-a,d-h,p-_,L-M).normalize(),s[1].setComponents(c+a,d+h,p+_,L+M).normalize(),s[2].setComponents(c+o,d+u,p+v,L+b).normalize(),s[3].setComponents(c-o,d-u,p-v,L-b).normalize(),n)s[4].setComponents(l,f,g,E).normalize(),s[5].setComponents(c-l,d-f,p-g,L-E).normalize();else if(s[4].setComponents(c-l,d-f,p-g,L-E).normalize(),t===ei)s[5].setComponents(c+l,d+f,p+g,L+E).normalize();else if(t===hr)s[5].setComponents(l,f,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){ws.center.set(0,0,0);let t=Xp.distanceTo(e.center);return ws.radius=.7071067811865476+t,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Io.x=s.normal.x>0?e.max.x:e.min.x,Io.y=s.normal.y>0?e.max.y:e.min.y,Io.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},id=new Rt,il=class i{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];id.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ls),n[s].setFromProjectionMatrix(id,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ls),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var la=class extends di{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}};var sl=class extends di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},sd=new Rt,fh=new aa,Lo=new Wi,Do=new G,ca=class extends Hn{constructor(e=new Cn,t=new sl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(s),Lo.radius+=r,e.ray.intersectsSphere(Lo)===!1)return;sd.copy(s).invert(),fh.copy(e.ray).applyMatrix4(sd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let _=f,v=d;_<v;_++){let g=c.getX(_);Do.fromBufferAttribute(u,g),rd(Do,g,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let _=f,v=d;_<v;_++)Do.fromBufferAttribute(u,_),rd(Do,_,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function rd(i,e,t,n,s,r,a){let o=fh.distanceSqToPoint(i);if(o<t){let l=new G;fh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ha=class extends Fn{constructor(e=[],t=Yi,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nn=class extends Fn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends Fn{constructor(e,t,n=fi,s,r,a,o=un,l=un,c,h=Ei,u=1){if(h!==Ei&&h!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ua=class extends Xi{constructor(e,t=fi,n=Yi,s,r,a=un,o=un,l,c=Ei){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},da=class extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vn=class i extends Cn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;_("z","y","x",-1,-1,n,t,e,a,r,0),_("z","y","x",1,-1,n,t,-e,a,r,1),_("x","z","y",1,1,e,n,t,s,a,2),_("x","z","y",1,-1,e,n,-t,s,a,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function _(v,g,p,M,b,E,L,T,x,R,q){let P=E/x,V=L/R,te=E/2,W=L/2,Z=T/2,j=x+1,ae=R+1,K=0,de=0,se=new G;for(let fe=0;fe<ae;fe++){let Ue=fe*V-W;for(let Ge=0;Ge<j;Ge++){let tt=Ge*P-te;se[v]=tt*M,se[g]=Ue*b,se[p]=Z,c.push(se.x,se.y,se.z),se[v]=0,se[g]=0,se[p]=T>0?1:-1,h.push(se.x,se.y,se.z),u.push(Ge/x),u.push(1-fe/R),K+=1}}for(let fe=0;fe<R;fe++)for(let Ue=0;Ue<x;Ue++){let Ge=f+Ue+j*fe,tt=f+Ue+j*(fe+1),re=f+(Ue+1)+j*(fe+1),Ce=f+(Ue+1)+j*fe;l.push(Ge,tt,Ce),l.push(tt,re,Ce),de+=6}o.addGroup(d,de,q),d+=de,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new xe:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,s=[],r=[],a=[],o=new G,l=new Rt;for(let d=0;d<=e;d++){let _=d/e;s[d]=this.getTangentAt(_,new G)}r[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Tt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,_))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Tt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],d*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},xr=class extends Zn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rl=class extends xr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ad=new G,od=new G,rh=new Hh,ah=new Hh,oh=new Hh,al=class extends Zn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new G){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(od.subVectors(s[0],s[1]).add(s[0]),c=od);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ad.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ad),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),_<1e-4&&(_=v),g<1e-4&&(g=v),rh.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,_,v,g),ah.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,_,v,g),oh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,_,v,g)}else this.curveType==="catmullrom"&&(rh.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ah.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),oh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(rh.calc(l),ah.calc(l),oh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new G().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ld(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function qp(i,e){let t=1-i;return t*t*e}function Yp(i,e){return 2*(1-i)*i*e}function Zp(i,e){return i*i*e}function Zr(i,e,t,n){return qp(i,e)+Yp(i,t)+Zp(i,n)}function Jp(i,e){let t=1-i;return t*t*t*e}function $p(i,e){let t=1-i;return 3*t*t*i*e}function Kp(i,e){return 3*(1-i)*i*i*e}function Qp(i,e){return i*i*i*e}function Jr(i,e,t,n,s){return Jp(i,e)+$p(i,t)+Kp(i,n)+Qp(i,s)}var fa=class extends Zn{constructor(e=new xe,t=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Jr(e,s.x,r.x,a.x,o.x),Jr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ol=class extends Zn{constructor(e=new G,t=new G,n=new G,s=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Jr(e,s.x,r.x,a.x,o.x),Jr(e,s.y,r.y,a.y,o.y),Jr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pa=class extends Zn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends Zn{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends Zn{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Zr(e,s.x,r.x,a.x),Zr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends Zn{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Zr(e,s.x,r.x,a.x),Zr(e,s.y,r.y,a.y),Zr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends Zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(ld(o,l.x,c.x,h.x,u.x),ld(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},ph=Object.freeze({__proto__:null,ArcCurve:rl,CatmullRomCurve3:al,CubicBezierCurve:fa,CubicBezierCurve3:ol,EllipseCurve:xr,LineCurve:pa,LineCurve3:ll,QuadraticBezierCurve:ma,QuadraticBezierCurve3:cl,SplineCurve:ga}),hl=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ph[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ph[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_a=class extends hl{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new pa(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ma(this.currentPoint.clone(),new xe(e,t),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new fa(this.currentPoint.clone(),new xe(e,t),new xe(n,s),new xe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ga(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new xr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},cs=class extends _a{constructor(e){super(e),this.uuid=xs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new _a().fromJSON(s))}return this}};function jp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=of(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=sm(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let f=t;f<s;f+=t){let d=i[f],_=i[f+1];d<o&&(o=d),_<l&&(l=_),d>h&&(h=d),_>u&&(u=_)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return xa(r,a,t,o,l,c,0),a}function of(i,e,t,n,s){let r;if(s===mm(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=cd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=cd(a/n|0,i[a],i[a+1],r);return r&&vr(r,r.next)&&(ya(r),r=r.next),r}function Rs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(vr(t,t.next)||hn(t.prev,t,t.next)===0)){if(ya(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function xa(i,e,t,n,s,r,a){if(!i)return;!a&&r&&cm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?tm(i,n,s,r):em(i)){e.push(l.i,i.i,c.i),ya(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=nm(Rs(i),e),xa(i,e,t,n,s,r,2)):a===2&&im(i,e,t,n,s,r):xa(Rs(i),e,t,n,s,r,1);break}}}function em(i){let e=i.prev,t=i,n=i.next;if(hn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),_=n.next;for(;_!==e;){if(_.x>=h&&_.x<=f&&_.y>=u&&_.y<=d&&Yr(s,o,r,l,a,c,_.x,_.y)&&hn(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function tm(i,e,t,n){let s=i.prev,r=i,a=i.next;if(hn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),_=Math.min(h,u,f),v=Math.max(o,l,c),g=Math.max(h,u,f),p=mh(d,_,e,t,n),M=mh(v,g,e,t,n),b=i.prevZ,E=i.nextZ;for(;b&&b.z>=p&&E&&E.z<=M;){if(b.x>=d&&b.x<=v&&b.y>=_&&b.y<=g&&b!==s&&b!==a&&Yr(o,h,l,u,c,f,b.x,b.y)&&hn(b.prev,b,b.next)>=0||(b=b.prevZ,E.x>=d&&E.x<=v&&E.y>=_&&E.y<=g&&E!==s&&E!==a&&Yr(o,h,l,u,c,f,E.x,E.y)&&hn(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;b&&b.z>=p;){if(b.x>=d&&b.x<=v&&b.y>=_&&b.y<=g&&b!==s&&b!==a&&Yr(o,h,l,u,c,f,b.x,b.y)&&hn(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;E&&E.z<=M;){if(E.x>=d&&E.x<=v&&E.y>=_&&E.y<=g&&E!==s&&E!==a&&Yr(o,h,l,u,c,f,E.x,E.y)&&hn(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function nm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!vr(n,s)&&cf(n,t,t.next,s)&&va(n,s)&&va(s,n)&&(e.push(n.i,t.i,s.i),ya(t),ya(t.next),t=i=s),t=t.next}while(t!==i);return Rs(t)}function im(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&dm(a,o)){let l=hf(a,o);a=Rs(a,a.next),l=Rs(l,l.next),xa(a,e,t,n,s,r,0),xa(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function sm(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=of(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(um(c))}s.sort(rm);for(let r=0;r<s.length;r++)t=am(s[r],t);return t}function rm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function am(i,e){let t=om(i,e);if(!t)return e;let n=hf(t,i);return Rs(n,n.next),Rs(t,t.next)}function om(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(vr(i,t))return t;do{if(vr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&lf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);va(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&lm(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function lm(i,e){return hn(i.prev,i,e.prev)<0&&hn(e.next,i,i.next)<0}function cm(i,e,t,n){let s=i;do s.z===0&&(s.z=mh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,hm(s)}function hm(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function mh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function um(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function lf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Yr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&lf(i,e,t,n,s,r,a,o)}function dm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!fm(i,e)&&(va(i,e)&&va(e,i)&&pm(i,e)&&(hn(i.prev,i,e.prev)||hn(i,e.prev,e))||vr(i,e)&&hn(i.prev,i,i.next)>0&&hn(e.prev,e,e.next)>0)}function hn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function vr(i,e){return i.x===e.x&&i.y===e.y}function cf(i,e,t,n){let s=Uo(hn(i,e,t)),r=Uo(hn(i,e,n)),a=Uo(hn(t,n,i)),o=Uo(hn(t,n,e));return!!(s!==r&&a!==o||s===0&&No(i,t,e)||r===0&&No(i,n,e)||a===0&&No(t,i,n)||o===0&&No(t,e,n))}function No(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Uo(i){return i>0?1:i<0?-1:0}function fm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&cf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function va(i,e){return hn(i.prev,i,i.next)<0?hn(i,e,i.next)>=0&&hn(i,i.prev,e)>=0:hn(i,e,i.prev)<0||hn(i,i.next,e)<0}function pm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function hf(i,e){let t=gh(i.i,i.x,i.y),n=gh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function cd(i,e,t,n){let s=gh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ya(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mm(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var _h=class{static triangulate(e,t,n=2){return jp(e,t,n)}},As=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];hd(e),ud(n,e);let a=e.length;t.forEach(hd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,ud(n,t[l]);let o=_h.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function hd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ud(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var hs=class i extends Cn{constructor(e=new cs([new xe(.5,.5),new xe(-.5,.5),new xe(-.5,-.5),new xe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:gm,b,E=!1,L,T,x,R;if(p){b=p.getSpacedPoints(h),E=!0,f=!1;let me=p.isCatmullRomCurve3?p.closed:!1;L=p.computeFrenetFrames(h,me),T=new G,x=new G,R=new G}f||(g=0,d=0,_=0,v=0);let q=o.extractPoints(c),P=q.shape,V=q.holes;!As.isClockWise(P)&&(P=P.reverse());for(let me=0,Ee=V.length;me<Ee;me++){let Te=V[me];As.isClockWise(Te)&&(V[me]=Te.reverse())}function W(me){let Te=10000000000000001e-36,qe=me[0];for(let be=1;be<=me.length;be++){let ut=be%me.length,je=me[ut],lt=je.x-qe.x,wt=je.y-qe.y,gt=lt*lt+wt*wt,U=Math.max(Math.abs(je.x),Math.abs(je.y),Math.abs(qe.x),Math.abs(qe.y)),gn=Te*U*U;if(gt<=gn){me.splice(ut,1),be--;continue}qe=je}}W(P),V.forEach(W);let Z=V.length,j=P;for(let me=0;me<Z;me++){let Ee=V[me];P=P.concat(Ee)}function ae(me,Ee,Te){return Ee||ft("ExtrudeGeometry: vec does not exist"),me.clone().addScaledVector(Ee,Te)}let K=P.length;function de(me,Ee,Te){let qe,be,ut,je=me.x-Ee.x,lt=me.y-Ee.y,wt=Te.x-me.x,gt=Te.y-me.y,U=je*je+lt*lt,gn=je*gt-lt*wt;if(Math.abs(gn)>Number.EPSILON){let Mt=Math.sqrt(U),Gt=Math.sqrt(wt*wt+gt*gt),we=Ee.x-lt/Mt,jt=Ee.y+je/Mt,at=Te.x-gt/Gt,dt=Te.y+wt/Gt,C=((at-we)*gt-(dt-jt)*wt)/(je*gt-lt*wt);qe=we+je*C-me.x,be=jt+lt*C-me.y;let y=qe*qe+be*be;if(y<=2)return new xe(qe,be);ut=Math.sqrt(y/2)}else{let Mt=!1;je>Number.EPSILON?wt>Number.EPSILON&&(Mt=!0):je<-Number.EPSILON?wt<-Number.EPSILON&&(Mt=!0):Math.sign(lt)===Math.sign(gt)&&(Mt=!0),Mt?(qe=-lt,be=je,ut=Math.sqrt(U)):(qe=je,be=lt,ut=Math.sqrt(U/2))}return new xe(qe/ut,be/ut)}let se=[];for(let me=0,Ee=j.length,Te=Ee-1,qe=me+1;me<Ee;me++,Te++,qe++)Te===Ee&&(Te=0),qe===Ee&&(qe=0),se[me]=de(j[me],j[Te],j[qe]);let fe=[],Ue,Ge=se.concat();for(let me=0,Ee=Z;me<Ee;me++){let Te=V[me];Ue=[];for(let qe=0,be=Te.length,ut=be-1,je=qe+1;qe<be;qe++,ut++,je++)ut===be&&(ut=0),je===be&&(je=0),Ue[qe]=de(Te[qe],Te[ut],Te[je]);fe.push(Ue),Ge=Ge.concat(Ue)}let tt;if(g===0)tt=As.triangulateShape(j,V);else{let me=[],Ee=[];for(let Te=0;Te<g;Te++){let qe=Te/g,be=d*Math.cos(qe*Math.PI/2),ut=_*Math.sin(qe*Math.PI/2)+v;for(let je=0,lt=j.length;je<lt;je++){let wt=ae(j[je],se[je],ut);Ve(wt.x,wt.y,-be),qe===0&&me.push(wt)}for(let je=0,lt=Z;je<lt;je++){let wt=V[je];Ue=fe[je];let gt=[];for(let U=0,gn=wt.length;U<gn;U++){let Mt=ae(wt[U],Ue[U],ut);Ve(Mt.x,Mt.y,-be),qe===0&&gt.push(Mt)}qe===0&&Ee.push(gt)}}tt=As.triangulateShape(me,Ee)}let re=tt.length,Ce=_+v;for(let me=0;me<K;me++){let Ee=f?ae(P[me],Ge[me],Ce):P[me];E?(x.copy(L.normals[0]).multiplyScalar(Ee.x),T.copy(L.binormals[0]).multiplyScalar(Ee.y),R.copy(b[0]).add(x).add(T),Ve(R.x,R.y,R.z)):Ve(Ee.x,Ee.y,0)}for(let me=1;me<=h;me++)for(let Ee=0;Ee<K;Ee++){let Te=f?ae(P[Ee],Ge[Ee],Ce):P[Ee];E?(x.copy(L.normals[me]).multiplyScalar(Te.x),T.copy(L.binormals[me]).multiplyScalar(Te.y),R.copy(b[me]).add(x).add(T),Ve(R.x,R.y,R.z)):Ve(Te.x,Te.y,u/h*me)}for(let me=g-1;me>=0;me--){let Ee=me/g,Te=d*Math.cos(Ee*Math.PI/2),qe=_*Math.sin(Ee*Math.PI/2)+v;for(let be=0,ut=j.length;be<ut;be++){let je=ae(j[be],se[be],qe);Ve(je.x,je.y,u+Te)}for(let be=0,ut=V.length;be<ut;be++){let je=V[be];Ue=fe[be];for(let lt=0,wt=je.length;lt<wt;lt++){let gt=ae(je[lt],Ue[lt],qe);E?Ve(gt.x,gt.y+b[h-1].y,b[h-1].x+Te):Ve(gt.x,gt.y,u+Te)}}}Je(),nt();function Je(){let me=s.length/3;if(f){let Ee=0,Te=K*Ee;for(let qe=0;qe<re;qe++){let be=tt[qe];Nt(be[2]+Te,be[1]+Te,be[0]+Te)}Ee=h+g*2,Te=K*Ee;for(let qe=0;qe<re;qe++){let be=tt[qe];Nt(be[0]+Te,be[1]+Te,be[2]+Te)}}else{for(let Ee=0;Ee<re;Ee++){let Te=tt[Ee];Nt(Te[2],Te[1],Te[0])}for(let Ee=0;Ee<re;Ee++){let Te=tt[Ee];Nt(Te[0]+K*h,Te[1]+K*h,Te[2]+K*h)}}n.addGroup(me,s.length/3-me,0)}function nt(){let me=s.length/3,Ee=0;Ie(j,Ee),Ee+=j.length;for(let Te=0,qe=V.length;Te<qe;Te++){let be=V[Te];Ie(be,Ee),Ee+=be.length}n.addGroup(me,s.length/3-me,1)}function Ie(me,Ee){let Te=me.length;for(;--Te>=0;){let qe=Te,be=Te-1;be<0&&(be=me.length-1);for(let ut=0,je=h+g*2;ut<je;ut++){let lt=K*ut,wt=K*(ut+1),gt=Ee+qe+lt,U=Ee+be+lt,gn=Ee+be+wt,Mt=Ee+qe+wt;it(gt,U,gn,Mt)}}}function Ve(me,Ee,Te){l.push(me),l.push(Ee),l.push(Te)}function Nt(me,Ee,Te){vt(me),vt(Ee),vt(Te);let qe=s.length/3,be=M.generateTopUV(n,s,qe-3,qe-2,qe-1);yt(be[0]),yt(be[1]),yt(be[2])}function it(me,Ee,Te,qe){vt(me),vt(Ee),vt(qe),vt(Ee),vt(Te),vt(qe);let be=s.length/3,ut=M.generateSideWallUV(n,s,be-6,be-3,be-2,be-1);yt(ut[0]),yt(ut[1]),yt(ut[3]),yt(ut[1]),yt(ut[2]),yt(ut[3])}function vt(me){s.push(l[me*3+0]),s.push(l[me*3+1]),s.push(l[me*3+2])}function yt(me){r.push(me.x),r.push(me.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return _m(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ph[s.type]().fromJSON(s)),new i(n,e.options)}},gm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new xe(r,a),new xe(o,l),new xe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],_=e[s*3+2],v=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new xe(a,1-l),new xe(c,1-u),new xe(f,1-_),new xe(v,1-p)]:[new xe(o,1-l),new xe(h,1-u),new xe(d,1-_),new xe(g,1-p)]}};function _m(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ht=class i extends Cn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],_=[],v=[],g=[];for(let p=0;p<h;p++){let M=p*f-a;for(let b=0;b<c;b++){let E=b*u-r;_.push(E,-M,0),v.push(0,0,1),g.push(b/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let b=M+c*p,E=M+c*(p+1),L=M+1+c*(p+1),T=M+1+c*p;d.push(b,E,T),d.push(E,L,T)}this.setIndex(d),this.setAttribute("position",new $t(_,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ma=class i extends Cn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new G,_=new xe;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let p=r+g/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),_.x=(d.x/t+1)/2,_.y=(d.y/t+1)/2,h.push(_.x,_.y)}u+=f}for(let v=0;v<s;v++){let g=v*(n+1);for(let p=0;p<n;p++){let M=p+g,b=M,E=M+n+1,L=M+n+2,T=M+1;o.push(b,E,T),o.push(E,L,T)}}this.setIndex(o),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var us=class i extends Cn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new G,f=new G,d=[],_=[],v=[],g=[];for(let p=0;p<=n;p++){let M=[],b=p/n,E=a+b*o,L=e*Math.cos(E),T=Math.sqrt(e*e-L*L),x=0;p===0&&a===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let R=0;R<=t;R++){let q=R/t,P=s+q*r;u.x=-T*Math.cos(P),u.y=L,u.z=T*Math.sin(P),_.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(q+x,1-b),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let b=h[p][M+1],E=h[p][M],L=h[p+1][M],T=h[p+1][M+1];(p!==0||a>0)&&d.push(b,E,T),(p!==n-1||l<Math.PI)&&d.push(E,L,T)}this.setIndex(d),this.setAttribute("position",new $t(_,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cs=class i extends Cn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new G,d=new G,_=new G;for(let v=0;v<=n;v++){let g=a+v/n*o;for(let p=0;p<=s;p++){let M=p/s*r;d.x=(e+t*Math.cos(g))*Math.cos(M),d.y=(e+t*Math.cos(g))*Math.sin(M),d.z=t*Math.sin(g),c.push(d.x,d.y,d.z),f.x=e*Math.cos(M),f.y=e*Math.sin(M),_.subVectors(d,f).normalize(),h.push(_.x,_.y,_.z),u.push(p/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){let p=(s+1)*v+g-1,M=(s+1)*(v-1)+g-1,b=(s+1)*(v-1)+g,E=(s+1)*v+g;l.push(p,M,E),l.push(M,b,E)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Us(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(dd(s))s.isRenderTargetTexture?(pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(dd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Bn(i){let e={};for(let t=0;t<i.length;t++){let n=Us(i[t]);for(let s in n)e[s]=n[s]}return e}function dd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Gh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var Ji={clone:Us,merge:Bn},vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ym=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vm,this.fragmentShader=ym,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Us(e.uniforms),this.uniformsGroups=xm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},yr=class extends pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jn=class extends di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lc,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ln=class extends Jn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Tt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ul=class extends di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dl=class extends di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ir(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Fo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ds=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fl=class extends ds{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hh,endingEnd:hh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case uh:r=e,o=2*t-n;break;case dh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uh:a=e,l=2*n-t;break;case dh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(n-t)/(s-t),v=_*_,g=v*_,p=-f*g+2*f*v-f*_,M=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*_+1,b=(-1-d)*g+(1.5+d)*v+.5*_,E=d*g-d*v;for(let L=0;L!==o;++L)r[L]=p*a[h+L]+M*a[c+L]+b*a[l+L]+E*a[u+L];return r}},pl=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},ml=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},gl=class extends ds{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let _=(n-t)/(s-t),v=1-_;for(let g=0;g!==o;++g)r[g]=a[c+g]*v+a[l+g]*_;return r}let f=o*2,d=e-1;for(let _=0;_!==o;++_){let v=a[c+_],g=a[l+_],p=d*f+_*2,M=u[p],b=u[p+1],E=e*f+_*2,L=h[E],T=h[E+1],x=Sm(n,t,M,L,s);r[_]=uf(x,v,b,T,g)}return r}};function uf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Mm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Sm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=uf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Mm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var $n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ir(t,this.TimeBufferType),this.values=ir(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ir(e.times,Array),values:ir(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Fo(e.settings)&&(n.settings={inTangents:ir(e.settings.inTangents,Array),outTangents:ir(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $r:t=this.InterpolantFactoryMethodDiscrete;break;case Ko:t=this.InterpolantFactoryMethodLinear;break;case ko:t=this.InterpolantFactoryMethodSmooth;break;case ch:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return pt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return Ko;case this.InterpolantFactoryMethodSmooth:return ko;case this.InterpolantFactoryMethodBezier:return ch}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Fo(this.settings)&&(fd(this.settings.inTangents,e),fd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Fo(this.settings)&&(pd(this.settings.inTangents,e),pd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ft("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ft("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ft("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ft("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Ep(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ft("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ko,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let _=0;_!==n;++_){let v=t[u+_];if(v!==t[f+_]||v!==t[d+_]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function fd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function pd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Ko;var fs=class extends $n{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=$r;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};_l.prototype.ValueTypeName="color";var xl=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};xl.prototype.ValueTypeName="number";var vl=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)fn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Sa=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new vl(this.times,this.values,this.getValueSize(),e)}};Sa.prototype.ValueTypeName="quaternion";Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends $n{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=$r;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};yl.prototype.ValueTypeName="vector";var Go={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(md(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!md(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function md(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ml=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],_=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},df=new Ml,Mr=class{constructor(e){this.manager=e!==void 0?e:df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Mr.DEFAULT_MATERIAL_NAME="__DEFAULT";var sr=new WeakMap,Sl=class extends Mr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Go.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=sr.get(a);u===void 0&&(u=[],sr.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=ur("img");function l(){h(),t&&t(this);let u=sr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}sr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Go.remove(`image:${e}`);let f=sr.get(this)||[];for(let d=0;d<f.length;d++){let _=f[d];_.onError&&_.onError(u)}sr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Go.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ba=class extends Mr{constructor(e){super(e)}load(e,t,n,s){let r=new Fn,a=new Sl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ea=class extends Hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var lh=new Rt,gd=new G,_d=new G,Ta=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(gd),_d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_d),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){lh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(lh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===hr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(lh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Oo=new G,Bo=new fn,Si=new G,wa=class extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oo,Bo,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Bo,Si.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Oo,Bo,Si),Si.x===1&&Si.y===1&&Si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Bo,Si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},as=new G,xd=new xe,vd=new xe,Un=class extends wa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Uc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qo*2*Math.atan(Math.tan(Uc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,xd,vd),t.subVectors(vd,xd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Uc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var xh=class extends Ta{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0}},Aa=class extends Ea{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new xh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ps=class extends wa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vh=class extends Ta{constructor(){super(new Ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ra=class extends Ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new vh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var rr=-90,ar=1,Sr=class extends Hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(rr,ar,e,t);s.layers=this.layers,this.add(s);let r=new Un(rr,ar,e,t);r.layers=this.layers,this.add(r);let a=new Un(rr,ar,e,t);a.layers=this.layers,this.add(a);let o=new Un(rr,ar,e,t);o.layers=this.layers,this.add(o);let l=new Un(rr,ar,e,t);l.layers=this.layers,this.add(l);let c=new Un(rr,ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},bl=class extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ca=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=bm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function bm(){this._document.hidden===!1&&this.reset()}var Vh="\\[\\]\\.:\\/",Em=new RegExp("["+Vh+"]","g"),Wh="[^"+Vh+"]",Tm="[^"+Vh.replace("\\.","")+"]",wm=/((?:WC+[\/:])*)/.source.replace("WC",Wh),Am=/(WCOD+)?/.source.replace("WCOD",Tm),Rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),Cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),Pm=new RegExp("^"+wm+Am+Rm+Cm+"$"),Im=["material","materials","bones","map"],zo=["__proto__","constructor","prototype"],yh=class{constructor(e,t,n){let s=n||tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},tn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Em,"")}static parseTrackName(e){let t=Pm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Im.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(zo.includes(n)||zo.includes(t.objectIndex)||zo.includes(s)||zo.includes(r)){ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ft("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=yh;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jv=new Float32Array(1);var Mh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Xh(i,e,t,n){let s=Lm(n);switch(t){case Nh:return i*e;case Rl:return i*e/s.components*s.byteLength;case Cl:return i*e/s.components*s.byteLength;case _s:return i*e*2/s.components*s.byteLength;case Pl:return i*e*2/s.components*s.byteLength;case Uh:return i*e*3/s.components*s.byteLength;case pi:return i*e*4/s.components*s.byteLength;case Il:return i*e*4/s.components*s.byteLength;case za:case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ha:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:case Ul:return Math.max(i,16)*Math.max(e,8)/4;case Ll:case Nl:return Math.max(i,8)*Math.max(e,8)/2;case Fl:case Ol:case zl:case kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Bl:case Va:case Hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case nc:case ic:case sc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case rc:case ac:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wa:case oc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lm(i){switch(i){case Vn:case Ph:return{byteLength:1,components:1};case Tr:case Ih:case Sn:return{byteLength:2,components:1};case wl:case Al:return{byteLength:2,components:4};case fi:case Tl:case Kn:return{byteLength:4,components:1};case Lh:case Dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Nf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Nm(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let _=1;_<f.length;_++){let v=f[d],g=f[_];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,f[d]=g)}f.length=d+1;for(let _=0,v=f.length;_<v;_++){let g=f[_];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ym=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Jm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,sg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,rg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,wg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ig=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Lg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Dg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Wg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,i0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,s0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,h0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,x0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,v0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,S0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,E0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,R0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,C0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,D0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,H0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,G0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,V0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Y0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Z0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,J0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,K0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Q0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,j0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,e_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,t_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,n_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,i_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,s_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,r_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,o_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,c_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,h_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,u_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,d_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,f_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Et={alphahash_fragment:Um,alphahash_pars_fragment:Fm,alphamap_fragment:Om,alphamap_pars_fragment:Bm,alphatest_fragment:zm,alphatest_pars_fragment:km,aomap_fragment:Hm,aomap_pars_fragment:Gm,batching_pars_vertex:Vm,batching_vertex:Wm,begin_vertex:Xm,beginnormal_vertex:qm,bsdfs:Ym,iridescence_fragment:Zm,bumpmap_pars_fragment:Jm,clipping_planes_fragment:$m,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:Qm,clipping_planes_vertex:jm,color_fragment:eg,color_pars_fragment:tg,color_pars_vertex:ng,color_vertex:ig,common:sg,defaultnormal_vertex:rg,displacementmap_pars_vertex:ag,displacementmap_vertex:og,emissivemap_fragment:lg,emissivemap_pars_fragment:cg,colorspace_fragment:hg,colorspace_pars_fragment:ug,envmap_fragment:dg,envmap_common_pars_fragment:fg,envmap_pars_fragment:pg,envmap_pars_vertex:mg,envmap_physical_pars_fragment:wg,envmap_vertex:gg,fog_vertex:_g,fog_pars_vertex:xg,fog_fragment:vg,fog_pars_fragment:yg,gradientmap_pars_fragment:Mg,lightmap_pars_fragment:Sg,lights_lambert_fragment:bg,lights_lambert_pars_fragment:Eg,lights_pars_begin:Tg,lights_toon_fragment:Ag,lights_toon_pars_fragment:Rg,lights_phong_fragment:Cg,lights_phong_pars_fragment:Pg,lights_physical_fragment:Ig,lights_physical_pars_fragment:Lg,lights_fragment_begin:Dg,lights_fragment_maps:Ng,lights_fragment_end:Ug,lightprobes_pars_fragment:Fg,logdepthbuf_fragment:Og,logdepthbuf_pars_fragment:Bg,logdepthbuf_pars_vertex:zg,logdepthbuf_vertex:kg,map_fragment:Hg,map_pars_fragment:Gg,map_particle_fragment:Vg,map_particle_pars_fragment:Wg,metalnessmap_fragment:Xg,metalnessmap_pars_fragment:qg,morphinstance_vertex:Yg,morphcolor_vertex:Zg,morphnormal_vertex:Jg,morphtarget_pars_vertex:$g,morphtarget_vertex:Kg,normal_fragment_begin:Qg,normal_fragment_maps:jg,normal_pars_fragment:e0,normal_pars_vertex:t0,normal_vertex:n0,normalmap_pars_fragment:i0,clearcoat_normal_fragment_begin:s0,clearcoat_normal_fragment_maps:r0,clearcoat_pars_fragment:a0,iridescence_pars_fragment:o0,opaque_fragment:l0,packing:c0,premultiplied_alpha_fragment:h0,project_vertex:u0,dithering_fragment:d0,dithering_pars_fragment:f0,roughnessmap_fragment:p0,roughnessmap_pars_fragment:m0,shadowmap_pars_fragment:g0,shadowmap_pars_vertex:_0,shadowmap_vertex:x0,shadowmask_pars_fragment:v0,skinbase_vertex:y0,skinning_pars_vertex:M0,skinning_vertex:S0,skinnormal_vertex:b0,specularmap_fragment:E0,specularmap_pars_fragment:T0,tonemapping_fragment:w0,tonemapping_pars_fragment:A0,transmission_fragment:R0,transmission_pars_fragment:C0,uv_pars_fragment:P0,uv_pars_vertex:I0,uv_vertex:L0,worldpos_vertex:D0,background_vert:N0,background_frag:U0,backgroundCube_vert:F0,backgroundCube_frag:O0,cube_vert:B0,cube_frag:z0,depth_vert:k0,depth_frag:H0,distance_vert:G0,distance_frag:V0,equirect_vert:W0,equirect_frag:X0,linedashed_vert:q0,linedashed_frag:Y0,meshbasic_vert:Z0,meshbasic_frag:J0,meshlambert_vert:$0,meshlambert_frag:K0,meshmatcap_vert:Q0,meshmatcap_frag:j0,meshnormal_vert:e_,meshnormal_frag:t_,meshphong_vert:n_,meshphong_frag:i_,meshphysical_vert:s_,meshphysical_frag:r_,meshtoon_vert:a_,meshtoon_frag:o_,points_vert:l_,points_frag:c_,shadow_vert:h_,shadow_frag:u_,sprite_vert:d_,sprite_frag:f_},Ya=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ha(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new vn(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gn,blending:qi});r.uniforms.tEquirect.value=t;let a=new Fe(s,r),o=t.minFilter;return t.minFilter===Ds&&(t.minFilter=Rn),new Sr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},fc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Sr(1,10,null),this._boxMesh=new Fe(new vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Yi||e.mapping===gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ff(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ff(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pc(i,e,t){return new Ya(i,{minFilter:Ds,generateMipmaps:e,type:Sn,colorSpace:Kr,depthBuffer:t})}function Rr(i,e,t){return new pn({name:i,uniforms:e,vertexShader:Et.cube_vert,fragmentShader:t,side:Gn,blending:qi,depthTest:!1,depthWrite:!1})}function ff(i){return Rr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function pf(i){return Rr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var p_=256,mf=256,m_=512,Zh=class{constructor(e){this._cubeMapGenerator=new fc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(cc(6/r),16),p_),o=Math.min(2*a,mf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=pc(a,!1,!1),n.texture.minFilter=Rn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=g_());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Yi||e.mapping===gs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(cc(s),mf),m_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function g_(){return Rr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var He={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Ii={basic:{uniforms:Bn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:Bn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:Bn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:Bn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:Bn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new rt(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:Bn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:Bn([He.points,He.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:Bn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:Bn([He.common,He.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:Bn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:Bn([He.sprite,He.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distance:{uniforms:Bn([He.common,He.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distance_vert,fragmentShader:Et.distance_frag},shadow:{uniforms:Bn([He.lights,He.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Ii.physical={uniforms:Bn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var uc={r:0,b:0,g:0},__=new Rt,Uf=new mt;Uf.set(-1,0,0,0,1,0,0,0,1);function x_(i,e,t,n,s,r){let a=new rt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,_=null;function v(L){let T=L.isScene===!0?L.background:null;if(T&&T.isTexture){let x=T.mapping;(x===Yi||x===gs||x===Oa||x===Ba)&&L.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(L):T=e.get(T)}return T}function g(L){let T=L.background,x=d.get(L);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(L,x));let R=L.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==R){let q=T.image;if(!(q&&(T.isCubeTexture===!0?q.length===6&&q.includes(void 0)===!1:q.height>0)))return null;_===null&&(_=new Zh(i)),x.renderTarget=_.fromTexture(T,R,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=R}return x.renderTarget.texture}function p(L){let T=!1,x=v(L);x===null?b(a,o):x&&x.isColor&&(b(x,1),T=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(L,T){let x=v(T);x&&x.isCubeTexture?(c===void 0&&(c=new Fe(new vn(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:Us(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,q,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(__.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Uf),c.material.toneMapped=At.getTransfer(x.colorSpace)!==Ut,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Fe(new Ht(2,2),new pn({name:"BackgroundMaterial",uniforms:Us(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=At.getTransfer(x.colorSpace)!==Ut,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),L.unshift(l,l.geometry,l.material,0,0,null))}function b(L,T){L.getRGB(uc,Gh(i)),t.buffers.color.setClear(uc.r,uc.g,uc.b,T,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(L,T=1){a.set(L),o=T,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(L){o=L,b(a,o)},render:p,addToRenderList:M,dispose:E}}function v_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(V,te,W,Z,j){let ae=!1,K=u(V,Z,W,te);r!==K&&(r=K,c(r.object)),ae=d(V,Z,W,j),ae&&_(V,Z,W,j),j!==null&&e.update(j,i.ELEMENT_ARRAY_BUFFER),(ae||a)&&(a=!1,E(V,te,W,Z),j!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function l(){return i.createVertexArray()}function c(V){return i.bindVertexArray(V)}function h(V){return i.deleteVertexArray(V)}function u(V,te,W,Z){let j=Z.wireframe===!0,ae=n[te.id];ae===void 0&&(ae={},n[te.id]=ae);let K=V.isInstancedMesh===!0?V.id:0,de=ae[K];de===void 0&&(de={},ae[K]=de);let se=de[W.id];se===void 0&&(se={},de[W.id]=se);let fe=se[j];return fe===void 0&&(fe=f(l()),se[j]=fe),fe}function f(V){let te=[],W=[],Z=[];for(let j=0;j<t;j++)te[j]=0,W[j]=0,Z[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:te,enabledAttributes:W,attributeDivisors:Z,object:V,attributes:{},index:null}}function d(V,te,W,Z){let j=r.attributes,ae=te.attributes,K=0,de=W.getAttributes();for(let se in de)if(de[se].location>=0){let Ue=j[se],Ge=ae[se];if(Ge===void 0&&(se==="instanceMatrix"&&V.instanceMatrix&&(Ge=V.instanceMatrix),se==="instanceColor"&&V.instanceColor&&(Ge=V.instanceColor)),Ue===void 0||Ue.attribute!==Ge||Ge&&Ue.data!==Ge.data)return!0;K++}return r.attributesNum!==K||r.index!==Z}function _(V,te,W,Z){let j={},ae=te.attributes,K=0,de=W.getAttributes();for(let se in de)if(de[se].location>=0){let Ue=ae[se];Ue===void 0&&(se==="instanceMatrix"&&V.instanceMatrix&&(Ue=V.instanceMatrix),se==="instanceColor"&&V.instanceColor&&(Ue=V.instanceColor));let Ge={};Ge.attribute=Ue,Ue&&Ue.data&&(Ge.data=Ue.data),j[se]=Ge,K++}r.attributes=j,r.attributesNum=K,r.index=Z}function v(){let V=r.newAttributes;for(let te=0,W=V.length;te<W;te++)V[te]=0}function g(V){p(V,0)}function p(V,te){let W=r.newAttributes,Z=r.enabledAttributes,j=r.attributeDivisors;W[V]=1,Z[V]===0&&(i.enableVertexAttribArray(V),Z[V]=1),j[V]!==te&&(i.vertexAttribDivisor(V,te),j[V]=te)}function M(){let V=r.newAttributes,te=r.enabledAttributes;for(let W=0,Z=te.length;W<Z;W++)te[W]!==V[W]&&(i.disableVertexAttribArray(W),te[W]=0)}function b(V,te,W,Z,j,ae,K){K===!0?i.vertexAttribIPointer(V,te,W,j,ae):i.vertexAttribPointer(V,te,W,Z,j,ae)}function E(V,te,W,Z){v();let j=Z.attributes,ae=W.getAttributes(),K=te.defaultAttributeValues;for(let de in ae){let se=ae[de];if(se.location>=0){let fe=j[de];if(fe===void 0&&(de==="instanceMatrix"&&V.instanceMatrix&&(fe=V.instanceMatrix),de==="instanceColor"&&V.instanceColor&&(fe=V.instanceColor)),fe!==void 0){let Ue=fe.normalized,Ge=fe.itemSize,tt=e.get(fe);if(tt===void 0)continue;let re=tt.buffer,Ce=tt.type,Je=tt.bytesPerElement,nt=Ce===i.INT||Ce===i.UNSIGNED_INT||fe.gpuType===Tl;if(fe.isInterleavedBufferAttribute){let Ie=fe.data,Ve=Ie.isInterleavedBuffer===!0?Ie.stride:Ie.itemSize,Nt=fe.offset;if(Ie.isInstancedInterleavedBuffer||Ie.isInstancedBufferAttribute){for(let it=0;it<se.locationSize;it++)p(se.location+it,Ie.meshPerAttribute);V.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Ie.meshPerAttribute*Ie.count)}else for(let it=0;it<se.locationSize;it++)g(se.location+it);i.bindBuffer(i.ARRAY_BUFFER,re);for(let it=0;it<se.locationSize;it++)b(se.location+it,Ge/se.locationSize,Ce,Ue,Ve*Je,(Nt+Ge/se.locationSize*it)*Je,nt)}else{if(fe.isInstancedBufferAttribute){for(let Ie=0;Ie<se.locationSize;Ie++)p(se.location+Ie,fe.meshPerAttribute);V.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ie=0;Ie<se.locationSize;Ie++)g(se.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Ie=0;Ie<se.locationSize;Ie++)b(se.location+Ie,Ge/se.locationSize,Ce,Ue,Ge*Je,Ge/se.locationSize*Ie*Je,nt)}}else if(K!==void 0){let Ue=K[de];if(Ue!==void 0)switch(Ue.length){case 2:i.vertexAttrib2fv(se.location,Ue);break;case 3:i.vertexAttrib3fv(se.location,Ue);break;case 4:i.vertexAttrib4fv(se.location,Ue);break;default:i.vertexAttrib1fv(se.location,Ue)}}}}M()}function L(){q();for(let V in n){let te=n[V];for(let W in te){let Z=te[W];for(let j in Z){let ae=Z[j];for(let K in ae)h(ae[K].object),delete ae[K];delete Z[j]}}delete n[V]}}function T(V){if(n[V.id]===void 0)return;let te=n[V.id];for(let W in te){let Z=te[W];for(let j in Z){let ae=Z[j];for(let K in ae)h(ae[K].object),delete ae[K];delete Z[j]}}delete n[V.id]}function x(V){for(let te in n){let W=n[te];for(let Z in W){let j=W[Z];if(j[V.id]===void 0)continue;let ae=j[V.id];for(let K in ae)h(ae[K].object),delete ae[K];delete j[V.id]}}}function R(V){for(let te in n){let W=n[te],Z=V.isInstancedMesh===!0?V.id:0,j=W[Z];if(j!==void 0){for(let ae in j){let K=j[ae];for(let de in K)h(K[de].object),delete K[de];delete j[ae]}delete W[Z],Object.keys(W).length===0&&delete n[te]}}}function q(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:q,resetDefaultState:P,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfObject:R,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function y_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function M_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==pi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let R=x===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Vn&&x!==Kn&&!R&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(pt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:E,maxSamples:L,samples:T}}function S_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ui,o=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let _=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||_===null||_.length===0||r&&!g)r?h(null):c();else{let M=r?0:n,b=M*4,E=p.clippingState||null;l.value=E,E=h(_,f,b,d);for(let L=0;L!==b;++L)E[L]=t[L];p.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,_){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=l.value,_!==!0||g===null){let p=d+v*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,E=d;b!==v;++b,E+=4)a.copy(u[b]).applyMatrix4(M,o),a.normal.toArray(g,E),g[E+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}var gf=256,b_=3,E_=20,Ff=256,Of=16,T_=3,w_=new G,A_=new rt,Ar=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=w_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(A_));let g=new Sr(n,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=_,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gf,cc(e))}_fromTexture(e,t){e.mapping===Yi||e.mapping===gs?this._setSize(e.image.length===0?gf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pc(e,!1,!1),n=Math.log2(e)-b_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=R_(),this._integrationMaterial=C_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Of);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-T_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Ff*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=P_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function R_(){return Rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ff}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function C_(){return Rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Of}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function P_(){return Rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function I_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Oa||d===Ba)if(e.has(f)){let _=e.get(f).texture;return o(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let v=new Ya(_.height);return v.fromEquirectangularTexture(i,f),e.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,_=d===Oa||d===Ba,v=d===Yi||d===gs;if(_||v){let g=t.get(f),p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Ar(i)),g=_?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{let M=f.image;return _&&M&&M.height>0||v&&M&&l(M)?(n===null&&(n=new Ar(i)),g=_?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===Oa?f.mapping=Yi:d===Ba&&(f.mapping=gs),f}function l(f){let d=0,_=6;for(let v=0;v<_;v++)f[v]!==void 0&&d++;return d===_}function c(f){let d=f.target;d.removeEventListener("dispose",c);let _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function L_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ti("WebGLRenderer: "+n+" extension not supported."),s}}}function D_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(let g in _.attributes)e.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let v=r.get(_);v&&(e.remove(v),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(_){let v=_.attributes;for(let g in v)e.update(v[g],i.ARRAY_BUFFER)}function u(_){let v=_.index,g=_.attributes.position,p=0;if(g===void 0)return;let M=v!==null?v.count:g.count-1,b=g.count>=65535?ia:na,E=new b(Math.ceil(M/3)*6,1),L=E.array;if(v!==null){let x=v.array;p=v.version;for(let R=0,q=0;R<M;R+=3){let P=x[R+0],V=x[R+1],te=x[R+2];L[q++]=P,L[q++]=V,L[q++]=V,L[q++]=te,L[q++]=te,L[q++]=P}}else{p=g.version;for(let x=0,R=0;x<M;x+=3){let q=x+0,P=x+1,V=x+2;L[R++]=q,L[R++]=P,L[R++]=P,L[R++]=V,L[R++]=V,L[R++]=q}}E.version=p;let T=r.get(_);T&&e.remove(T),r.set(_,E)}function f(_){let v=r.get(_);if(v){let g=_.index;g!==null&&v.version<g.version&&u(_)}else u(_);return r.get(_)}function d(){for(let _ in s){let v=s[_].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function N_(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let g=0;g<d;g++)v+=f[g];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function U_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ft("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function F_(i,e,t){let n=new WeakMap,s=new Kt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let q=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",q)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;d===!0&&(b=1),_===!0&&(b=2),v===!0&&(b=3);let E=o.attributes.position.count*b,L=1;E>e.maxTextureSize&&(L=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let T=new Float32Array(E*L*4*u),x=new ea(T,E,L,u);x.type=Kn,x.needsUpdate=!0;let R=b*4;for(let P=0;P<u;P++){let V=g[P],te=p[P],W=M[P],Z=E*L*4*P;for(let j=0;j<V.count;j++){let ae=j*R;d===!0&&(s.fromBufferAttribute(V,j),T[Z+ae+0]=s.x,T[Z+ae+1]=s.y,T[Z+ae+2]=s.z,T[Z+ae+3]=0),_===!0&&(s.fromBufferAttribute(te,j),T[Z+ae+4]=s.x,T[Z+ae+5]=s.y,T[Z+ae+6]=s.z,T[Z+ae+7]=0),v===!0&&(s.fromBufferAttribute(W,j),T[Z+ae+8]=s.x,T[Z+ae+9]=s.y,T[Z+ae+10]=s.z,T[Z+ae+11]=W.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new xe(E,L)},n.set(o,f),o.addEventListener("dispose",q)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let _=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function O_(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var B_={[Ia]:"LINEAR_TONE_MAPPING",[La]:"REINHARD_TONE_MAPPING",[Da]:"CINEON_TONE_MAPPING",[Ls]:"ACES_FILMIC_TONE_MAPPING",[Ua]:"AGX_TONE_MAPPING",[Fa]:"NEUTRAL_TONE_MAPPING",[Na]:"CUSTOM_TONE_MAPPING"};function z_(i,e,t,n,s,r){let a=new _n(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Cn;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));let u=new yr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Fe(h,u),d=new Ps(-1,1,1,-1,0,1),_=null,v=null,g=!1,p,M=null,b=[],E=!1,L=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),l!==null&&l.setSize(T,x);for(let R=0;R<b.length;R++){let q=b[R];q.setSize&&q.setSize(T,x)}},this.setEffects=function(T){b=T,E=b.length>0&&b[0].isRenderPass===!0;let x=a.width,R=a.height;b.length>0&&o===null&&(o=new _n(x,R,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(x,R,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let q=s===!0&&b.some(P=>P.needsDepthTexture===!0);q!==(a.depthTexture!==null)&&(q===!0&&c===null&&(c=new Xi(x,R),r===!0&&(c.format=Ci,c.type=Ns)),a.dispose(),a.depthTexture=q?c:null,a.resolveDepthBuffer=q,a.storeMultisampledDepthBuffer=q);for(let P=0;P<b.length;P++){let V=b[P];V.setSize&&V.setSize(x,R),q&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(c)}},this.begin=function(T,x){if(g||T.toneMapping===Ri&&b.length===0)return!1;if(M=x,x!==null){let R=x.width,q=x.height;(a.width!==R||a.height!==q)&&this.setSize(R,q)}return E===!1&&T.setRenderTarget(a),p=T.toneMapping,T.toneMapping=Ri,!0},this.hasRenderPass=function(){return E},this.end=function(T){T.toneMapping=p,g=!0;let x=performance.now(),R=(x-L)/1e3;L=x;let q=a,P=o;for(let V=0;V<b.length;V++){let te=b[V];te.enabled!==!1&&(te.render(T,P,q,R),te.needsSwap!==!1&&(q=P,P=P===o?l:o))}if(_!==T.outputColorSpace||v!==T.toneMapping){_=T.outputColorSpace,v=T.toneMapping,u.defines={},At.getTransfer(_)===Ut&&(u.defines.SRGB_TRANSFER="");let V=B_[v];V&&(u.defines[V]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=q.texture,T.setRenderTarget(M),T.render(f,d),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Bf=new Fn,zf=new Xi(1,1),kf=new ua(1),Hf=new ea,Gf=new tl,Vf=new ha,_f=[],xf=[],vf=new Float32Array(16),yf=new Float32Array(9),Mf=new Float32Array(4);function Cr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=_f[s];if(r===void 0&&(r=new Float32Array(s),_f[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function bn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function En(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gc(i,e){let t=xf[e];t===void 0&&(t=new Int32Array(e),xf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function k_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2fv(this.addr,e),En(t,e)}}function G_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;i.uniform3fv(this.addr,e),En(t,e)}}function V_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4fv(this.addr,e),En(t,e)}}function W_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(bn(t,n))return;Mf.set(n),i.uniformMatrix2fv(this.addr,!1,Mf),En(t,n)}}function X_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(bn(t,n))return;yf.set(n),i.uniformMatrix3fv(this.addr,!1,yf),En(t,n)}}function q_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(bn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(bn(t,n))return;vf.set(n),i.uniformMatrix4fv(this.addr,!1,vf),En(t,n)}}function Y_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Z_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2iv(this.addr,e),En(t,e)}}function J_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;i.uniform3iv(this.addr,e),En(t,e)}}function $_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4iv(this.addr,e),En(t,e)}}function K_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;i.uniform2uiv(this.addr,e),En(t,e)}}function j_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;i.uniform3uiv(this.addr,e),En(t,e)}}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;i.uniform4uiv(this.addr,e),En(t,e)}}function _c(i){return i.version===0&&(i.compareFunction=Bh,i.needsUpdate=!0),i}function tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_c(zf):r=Bf,t.setTexture2D(e||r,s)}function nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Gf,s)}function ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_c(kf):r=Vf,t.setTextureCube(e||r,s)}function sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hf,s)}function rx(i){switch(i){case 5126:return k_;case 35664:return H_;case 35665:return G_;case 35666:return V_;case 35674:return W_;case 35675:return X_;case 35676:return q_;case 5124:case 35670:return Y_;case 35667:case 35671:return Z_;case 35668:case 35672:return J_;case 35669:case 35673:return $_;case 5125:return K_;case 36294:return Q_;case 36295:return j_;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}function ax(i,e){i.uniform1fv(this.addr,e)}function ox(i,e){let t=Cr(e,this.size,2);i.uniform2fv(this.addr,t)}function lx(i,e){let t=Cr(e,this.size,3);i.uniform3fv(this.addr,t)}function cx(i,e){let t=Cr(e,this.size,4);i.uniform4fv(this.addr,t)}function hx(i,e){let t=Cr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ux(i,e){let t=Cr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dx(i,e){let t=Cr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function fx(i,e){i.uniform1iv(this.addr,e)}function px(i,e){i.uniform2iv(this.addr,e)}function mx(i,e){i.uniform3iv(this.addr,e)}function gx(i,e){i.uniform4iv(this.addr,e)}function _x(i,e){i.uniform1uiv(this.addr,e)}function xx(i,e){i.uniform2uiv(this.addr,e)}function vx(i,e){i.uniform3uiv(this.addr,e)}function yx(i,e){i.uniform4uiv(this.addr,e)}function Mx(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=_c(zf):a=Bf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Sx(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Gf,r[a])}function bx(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=_c(kf):a=Vf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Ex(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);bn(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Hf,r[a])}function Tx(i){switch(i){case 5126:return ax;case 35664:return ox;case 35665:return lx;case 35666:return cx;case 35674:return hx;case 35675:return ux;case 35676:return dx;case 5124:case 35670:return fx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return _x;case 36294:return xx;case 36295:return vx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return Ex}}var Jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rx(t.type)}},$h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tx(t.type)}},Kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},qh=/(\w+)(\])?(\[|\.)?/g;function Sf(i,e){i.seq.push(e),i.map[e.id]=e}function wx(i,e,t){let n=i.name,s=n.length;for(qh.lastIndex=0;;){let r=qh.exec(n),a=qh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Sf(t,c===void 0?new Jh(o,i,e):new $h(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Kh(o),Sf(t,u)),t=u}}}var wr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);wx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function bf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ax=37297,Rx=0;function Cx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ef=new mt;function Px(i){At._getMatrix(Ef,At.workingColorSpace,i);let e=`mat3( ${Ef.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case Qr:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return pt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Tf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Cx(i.getShaderSource(e),o)}else return r}function Ix(i,e){let t=Px(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lx={[Ia]:"Linear",[La]:"Reinhard",[Da]:"Cineon",[Ls]:"ACESFilmic",[Ua]:"AgX",[Fa]:"Neutral",[Na]:"Custom"};function Dx(i,e){let t=Lx[e];return t===void 0?(pt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dc=new G;function Nx(){At.getLuminanceCoefficients(dc);let i=dc.x.toFixed(4),e=dc.y.toFixed(4),t=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ux(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)}function Fx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ox(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function qa(i){return i!==""}function wf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Af(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(i){return i.replace(Bx,zx)}function zx(i,e){let t=Et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qh(t)}var kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(i){return i.replace(kx,Hx)}function Hx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Gx={[Pa]:"SHADOWMAP_TYPE_PCF",[br]:"SHADOWMAP_TYPE_VSM"};function Vx(i){return Gx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wx={[gs]:"ENVMAP_MODE_REFRACTION"};function Xx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Wx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qx={[Ah]:"ENVMAP_BLENDING_MULTIPLY",[Hd]:"ENVMAP_BLENDING_MIX",[Gd]:"ENVMAP_BLENDING_ADD"};function Yx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qx[i.combine]||"ENVMAP_BLENDING_NONE"}function Zx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Vx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Xx(t),u=Yx(t),f=Ux(t),d=Fx(r),_=s.createProgram(),v,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(qa).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(qa).join(`
`),g.length>0&&(g+=`
`)):(v=[Cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),g=[Cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ri?"#define TONE_MAPPING":"",t.toneMapping!==Ri?Et.tonemapping_pars_fragment:"",t.toneMapping!==Ri?Dx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,Ix("linearToOutputTexel",t.outputColorSpace),Nx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qa).join(`
`)),a=Qh(a),a=wf(a,t),a=Af(a,t),o=Qh(o),o=wf(o,t),o=Af(o,t),a=Rf(a),o=Rf(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=p+v+a,b=p+g+o,E=bf(s,s.VERTEX_SHADER,M),L=bf(s,s.FRAGMENT_SHADER,b);s.attachShader(_,E),s.attachShader(_,L),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(P){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(_)||"",te=s.getShaderInfoLog(E)||"",W=s.getShaderInfoLog(L)||"",Z=V.trim(),j=te.trim(),ae=W.trim(),K=!0,de=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,E,L);else{let se=Tf(s,E,"vertex"),fe=Tf(s,L,"fragment");ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Z+`
`+se+`
`+fe)}else Z!==""?pt("WebGLProgram: Program Info Log:",Z):(j===""||ae==="")&&(de=!1);de&&(P.diagnostics={runnable:K,programLog:Z,vertexShader:{log:j,prefix:v},fragmentShader:{log:ae,prefix:g}})}s.deleteShader(E),s.deleteShader(L),x=new wr(s,_),R=Ox(s,_)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let R;this.getAttributes=function(){return R===void 0&&T(this),R};let q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=s.getProgramParameter(_,Ax)),q},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rx++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=L,this}var Jx=0,jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new eu(e),t.set(e,n)),n}},eu=class{constructor(e){this.id=Jx++,this.code=e,this.usedTimes=0}};function $x(i){return i===_s||i===Va||i===Wa}function Kx(i,e,t,n,s,r){let a=new ta,o=new jh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,R,q,P,V,te){let W=P.fog,Z=V.geometry,j=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,ae=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,K=e.get(x.envMap||j,ae),de=f[x.type],se=n.precision;x.precision!==null&&(se=n.getMaxPrecision(x.precision),se!==x.precision&&pt("WebGLProgram.getParameters:",x.precision,"not supported, using",se,"instead."));let fe=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ue=fe!==void 0?fe.length:0,Ge=0;Z.morphAttributes.position!==void 0&&(Ge=1),Z.morphAttributes.normal!==void 0&&(Ge=2),Z.morphAttributes.color!==void 0&&(Ge=3);let tt,re,Ce,Je;if(de){let ze=Ii[de];tt=ze.vertexShader,re=ze.fragmentShader}else{tt=x.vertexShader,re=x.fragmentShader;let ze=o.getVertexShaderStage(x),_t=o.getFragmentShaderStage(x);o.update(x,ze,_t),Ce=ze.id,Je=_t.id}let nt=i.getRenderTarget(),Ie=i.state.buffers.depth.getReversed(),Ve=V.isInstancedMesh===!0,Nt=V.isBatchedMesh===!0,it=!!x.map,vt=!!x.matcap,yt=!!K,me=yt&&K.isPMREMTexture===!0,Ee=!!x.aoMap,Te=!!x.lightMap,qe=!!x.bumpMap&&x.wireframe===!1,be=!!x.normalMap,ut=!!x.displacementMap,je=!!x.emissiveMap,lt=!!x.metalnessMap,wt=!!x.roughnessMap,gt=x.anisotropy>0,U=x.clearcoat>0,gn=x.diffuseRoughness>0,Mt=x.dispersion>0,Gt=x.retroreflectivity>0,we=x.iridescence>0,jt=x.sheen>0,at=x.transmission>0,dt=gt&&!!x.anisotropyMap,C=U&&!!x.clearcoatMap,y=U&&!!x.clearcoatNormalMap,$=U&&!!x.clearcoatRoughnessMap,ge=gn&&!!x.diffuseRoughnessMap,pe=we&&!!x.iridescenceMap,Ae=we&&!!x.iridescenceThicknessMap,Le=jt&&!!x.sheenColorMap,ce=jt&&!!x.sheenRoughnessMap,he=!!x.specularMap,Re=!!x.specularColorMap,Ze=!!x.specularIntensityMap,F=at&&!!x.transmissionMap,oe=at&&!!x.thicknessMap,_e=!!x.gradientMap,Se=!!x.alphaMap,Oe=x.alphaTest>0,Be=!!x.alphaHash,ot=!!x.extensions,ve=Ri;x.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ve=i.toneMapping);let We=me?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,et={shaderID:de,shaderType:x.type,shaderName:x.name,vertexShader:tt,fragmentShader:re,defines:x.defines,customVertexShaderID:Ce,customFragmentShaderID:Je,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:se,batching:Nt,batchingColor:Nt&&V._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&V.instanceColor!==null,instancingMorph:Ve&&V.morphTexture!==null,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:it,matcap:vt,envMap:yt,envMapMode:yt&&K.mapping,envMapPMREM:me,envMapMaxLod:me?We.length-1:null,envMapSize:me?We[0].width:null,aoMap:Ee,lightMap:Te,bumpMap:qe,normalMap:be,displacementMap:ut,emissiveMap:je,normalMapObjectSpace:be&&x.normalMapType===Xd,normalMapTangentSpace:be&&x.normalMapType===lc,packedNormalMap:be&&x.normalMapType===lc&&$x(x.normalMap.format),metalnessMap:lt,roughnessMap:wt,anisotropy:gt,anisotropyMap:dt,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:$,diffuseRoughness:gn,diffuseRoughnessMap:ge,dispersion:Mt,retroreflection:Gt,iridescence:we,iridescenceMap:pe,iridescenceThicknessMap:Ae,sheen:jt,sheenColorMap:Le,sheenRoughnessMap:ce,specularMap:he,specularColorMap:Re,specularIntensityMap:Ze,transmission:at,transmissionMap:F,thicknessMap:oe,gradientMap:_e,opaque:x.transparent===!1&&x.blending===Er&&x.alphaToCoverage===!1,alphaMap:Se,alphaTest:Oe,alphaHash:Be,combine:x.combine,mapUv:it&&d(x.map.channel),aoMapUv:Ee&&d(x.aoMap.channel),lightMapUv:Te&&d(x.lightMap.channel),bumpMapUv:qe&&d(x.bumpMap.channel),normalMapUv:be&&d(x.normalMap.channel),displacementMapUv:ut&&d(x.displacementMap.channel),emissiveMapUv:je&&d(x.emissiveMap.channel),metalnessMapUv:lt&&d(x.metalnessMap.channel),roughnessMapUv:wt&&d(x.roughnessMap.channel),anisotropyMapUv:dt&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ce&&d(x.sheenRoughnessMap.channel),specularMapUv:he&&d(x.specularMap.channel),specularColorMapUv:Re&&d(x.specularColorMap.channel),specularIntensityMapUv:Ze&&d(x.specularIntensityMap.channel),transmissionMapUv:F&&d(x.transmissionMap.channel),thicknessMapUv:oe&&d(x.thicknessMap.channel),alphaMapUv:Se&&d(x.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(be||gt),vertexNormals:!!Z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Z.attributes.uv&&(it||Se),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||Z.attributes.normal===void 0&&be===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Ie,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:Ge,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:te.filter(ze=>ze.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&q.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:it&&x.map.isVideoTexture===!0&&At.getTransfer(x.map.colorSpace)===Ut,decodeVideoTextureEmissive:je&&x.emissiveMap.isVideoTexture===!0&&At.getTransfer(x.emissiveMap.colorSpace)===Ut,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ai,flipSided:x.side===Gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ot&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&x.extensions.multiDraw===!0||Nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function v(x){let R=[];if(x.shaderID?R.push(x.shaderID):(R.push(x.customVertexShaderID),R.push(x.customFragmentShaderID)),x.defines!==void 0)for(let q in x.defines)R.push(q),R.push(x.defines[q]);return x.isRawShaderMaterial===!1&&(g(R,x),p(R,x)),R.push(x.customProgramCacheKey),R.join()}function g(x,R){x.push(R.precision),x.push(R.outputColorSpace),x.push(R.envMapMode),x.push(R.envMapPMREM),x.push(R.envMapMaxLod),x.push(R.envMapSize),x.push(R.mapUv),x.push(R.alphaMapUv),x.push(R.lightMapUv),x.push(R.aoMapUv),x.push(R.bumpMapUv),x.push(R.normalMapUv),x.push(R.displacementMapUv),x.push(R.emissiveMapUv),x.push(R.metalnessMapUv),x.push(R.roughnessMapUv),x.push(R.anisotropyMapUv),x.push(R.clearcoatMapUv),x.push(R.clearcoatNormalMapUv),x.push(R.clearcoatRoughnessMapUv),x.push(R.diffuseRoughnessMapUv),x.push(R.iridescenceMapUv),x.push(R.iridescenceThicknessMapUv),x.push(R.sheenColorMapUv),x.push(R.sheenRoughnessMapUv),x.push(R.specularMapUv),x.push(R.specularColorMapUv),x.push(R.specularIntensityMapUv),x.push(R.transmissionMapUv),x.push(R.thicknessMapUv),x.push(R.combine),x.push(R.fogExp2),x.push(R.sizeAttenuation),x.push(R.morphTargetsCount),x.push(R.numSunLights),x.push(R.numDirLights),x.push(R.numPointLights),x.push(R.numSpotLights),x.push(R.numSpotLightMaps),x.push(R.numHemiLights),x.push(R.numRectAreaLights),x.push(R.numSunLightShadows),x.push(R.numDirLightShadows),x.push(R.numPointLightShadows),x.push(R.numSpotLightShadows),x.push(R.numSpotLightShadowsWithMaps),x.push(R.numLightProbeGrids),x.push(R.shadowMapType),x.push(R.toneMapping),x.push(R.numClippingPlanes),x.push(R.numClipIntersection),x.push(R.depthPacking)}function p(x,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.diffuseRoughness&&a.enable(25),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let R=f[x.type],q;if(R){let P=Ii[R];q=Ji.clone(P.uniforms)}else q=x.uniforms;return q}function b(x,R){let q=h.get(R);return q!==void 0?++q.usedTimes:(q=new Zx(i,R,x,s),c.push(q),h.set(R,q)),q}function E(x){if(--x.usedTimes===0){let R=c.indexOf(x);c[R]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function L(x){o.remove(x)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:M,acquireProgram:b,releaseProgram:E,releaseShaderCache:L,programs:c,dispose:T}}function Qx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function jx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Pf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function If(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,_,v,g,p){let M=i[e];return M===void 0?(M={id:f.id,object:f,geometry:d,material:_,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:p},i[e]=M):(M.id=f.id,M.object=f,M.geometry=d,M.material=_,M.materialVariant=a(f),M.groupOrder=v,M.renderOrder=f.renderOrder,M.z=g,M.group=p),e++,M}function l(f,d,_,v,g,p,M){M.reversedDepth===!0&&(g=-g);let b=o(f,d,_,v,g,p);_.transmission>0?n.push(b):_.transparent===!0?s.push(b):t.push(b)}function c(f,d,_,v,g,p){let M=o(f,d,_,v,g,p);_.transmission>0?n.unshift(M):_.transparent===!0?s.unshift(M):t.unshift(M)}function h(f,d){t.length>1&&t.sort(f||jx),n.length>1&&n.sort(d||Pf),s.length>1&&s.sort(d||Pf)}function u(){for(let f=e,d=i.length;f<d;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function ev(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new If,i.set(n,[a])):s>=r.length?(a=new If,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function tv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new rt};break;case"SpotLight":t={position:new G,direction:new G,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function nv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var iv=0;function sv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function rv(i){let e=new tv,t=nv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Rt,a=new Rt;function o(c){let h=0,u=0,f=0,d=0,_=0,v=0,g=0,p=0,M=0,b=0,E=0,L=0,T=0,x=0,R=0,q=0;c.sort(sv);for(let V=0,te=c.length;V<te;V++){let W=c[V],Z=W.color,j=W.intensity,ae=W.distance,K=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===_s?K=W.shadow.map.texture:K=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)h+=Z.r*j,u+=Z.g*j,f+=Z.b*j;else if(W.isSunLight){let de=e.get(W);if(de.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let se=W.shadow,fe=t.get(W);fe.shadowIntensity=se.intensity,fe.shadowBias=se.bias,fe.shadowNormalBias=se.normalBias,fe.shadowRadius=se.radius,fe.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()),n.sunShadow[_]=fe,n.sunShadowMap[_]=K;let Ue=se.getViewportCount();for(let Ge=0;Ge<Ue;Ge++)n.sunShadowMatrix[v+Ge]=se.getMatrix(Ge),n.sunShadowCascade[v+Ge]=se._cascadeData[Ge];v+=Ue,_++}n.sun[d]=de,d++}else if(W.isDirectionalLight){let de=e.get(W);if(de.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let se=W.shadow,fe=t.get(W);fe.shadowIntensity=se.intensity,fe.shadowBias=se.bias,fe.shadowNormalBias=se.normalBias,fe.shadowRadius=se.radius,fe.shadowMapSize=se.mapSize,n.directionalShadow[g]=fe,n.directionalShadowMap[g]=K,n.directionalShadowMatrix[g]=W.shadow.matrix,L++}n.directional[g]=de,g++}else if(W.isSpotLight){let de=e.get(W);de.position.setFromMatrixPosition(W.matrixWorld),de.color.copy(Z).multiplyScalar(j),de.distance=ae,de.coneCos=Math.cos(W.angle),de.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),de.decay=W.decay,n.spot[M]=de;let se=W.shadow;if(W.map&&(n.spotLightMap[R]=W.map,R++,se.updateMatrices(W),W.castShadow&&q++),n.spotLightMatrix[M]=se.matrix,W.castShadow){let fe=t.get(W);fe.shadowIntensity=se.intensity,fe.shadowBias=se.bias,fe.shadowNormalBias=se.normalBias,fe.shadowRadius=se.radius,fe.shadowMapSize=se.mapSize,n.spotShadow[M]=fe,n.spotShadowMap[M]=K,x++}M++}else if(W.isRectAreaLight){let de=e.get(W);de.color.copy(Z).multiplyScalar(j),de.halfWidth.set(W.width*.5,0,0),de.halfHeight.set(0,W.height*.5,0),n.rectArea[b]=de,b++}else if(W.isPointLight){let de=e.get(W);if(de.color.copy(W.color).multiplyScalar(W.intensity),de.distance=W.distance,de.decay=W.decay,W.castShadow){let se=W.shadow,fe=t.get(W);fe.shadowIntensity=se.intensity,fe.shadowBias=se.bias,fe.shadowNormalBias=se.normalBias,fe.shadowRadius=se.radius,fe.shadowMapSize=se.mapSize,fe.shadowCameraNear=se.camera.near,fe.shadowCameraFar=se.camera.far,n.pointShadow[p]=fe,n.pointShadowMap[p]=K,n.pointShadowMatrix[p]=W.shadow.matrix,T++}n.point[p]=de,p++}else if(W.isHemisphereLight){let de=e.get(W);de.skyColor.copy(W.color).multiplyScalar(j),de.groundColor.copy(W.groundColor).multiplyScalar(j),n.hemi[E]=de,E++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.sunLength!==d||P.directionalLength!==g||P.pointLength!==p||P.spotLength!==M||P.rectAreaLength!==b||P.hemiLength!==E||P.numSunShadows!==_||P.numDirectionalShadows!==L||P.numPointShadows!==T||P.numSpotShadows!==x||P.numSpotMaps!==R)&&(n.sun.length=d,n.directional.length=g,n.spot.length=M,n.rectArea.length=b,n.point.length=p,n.hemi.length=E,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.directionalShadowMatrix.length=L,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+R-q,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=q,P.sunLength=d,P.directionalLength=g,P.pointLength=p,P.spotLength=M,P.rectAreaLength=b,P.hemiLength=E,P.numSunShadows=_,P.numDirectionalShadows=L,P.numPointShadows=T,P.numSpotShadows=x,P.numSpotMaps=R,n.version=iv++)}function l(c,h){let u=0,f=0,d=0,_=0,v=0,g=0,p=h.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let E=c[M];if(E.isSunLight){let L=n.sun[u];L.direction.setFromMatrixPosition(E.matrixWorld),L.direction.transformDirection(p),u++}else if(E.isDirectionalLight){let L=n.directional[f];L.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(p),f++}else if(E.isSpotLight){let L=n.spot[_];L.position.setFromMatrixPosition(E.matrixWorld),L.position.applyMatrix4(p),L.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(p),_++}else if(E.isRectAreaLight){let L=n.rectArea[v];L.position.setFromMatrixPosition(E.matrixWorld),L.position.applyMatrix4(p),a.identity(),r.copy(E.matrixWorld),r.premultiply(p),a.extractRotation(r),L.halfWidth.set(E.width*.5,0,0),L.halfHeight.set(0,E.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),v++}else if(E.isPointLight){let L=n.point[d];L.position.setFromMatrixPosition(E.matrixWorld),L.position.applyMatrix4(p),d++}else if(E.isHemisphereLight){let L=n.hemi[g];L.direction.setFromMatrixPosition(E.matrixWorld),L.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function Lf(i){let e=new rv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function av(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Lf(i),e.set(s,[o])):r>=a.length?(o=new Lf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,cv=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],hv=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Df=new Rt,Xa=new G,Yh=new G;function uv(i,e,t){let n=new ls,s=new xe,r=new xe,a=new Kt,o=new ul,l=new dl,c={},h=t.maxTextureSize,u={[ms]:Gn,[Gn]:ms,[Ai]:Ai},f=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:ov,fragmentShader:lv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let _=new Cn;_.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Fe(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pa;let p=this.type;this.render=function(T,x,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Sd&&(pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pa);let q=i.getRenderTarget(),P=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),te=i.state;te.setBlending(qi),te.buffers.depth.getReversed()===!0?te.buffers.color.setClear(0,0,0,0):te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);let W=p!==this.type;W&&x.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(j=>j.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,j=T.length;Z<j;Z++){let ae=T[Z],K=ae.shadow;if(K===void 0){pt("WebGLShadowMap:",ae,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let de=K.getFrameExtents();s.multiply(de),r.copy(K.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/de.x),s.x=r.x*de.x,K.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/de.y),s.y=r.y*de.y,K.mapSize.y=r.y));let se=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=se,K.map===null||W===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===br){if(ae.isPointLight){pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new _n(s.x,s.y,{format:_s,type:Sn,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),K.map.texture.name=ae.name+".shadowMap",K.map.depthTexture=new Xi(s.x,s.y,Kn),K.map.depthTexture.name=ae.name+".shadowMapDepth",K.map.depthTexture.format=Ei,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=un,K.map.depthTexture.magFilter=un}else ae.isPointLight?(K.map=new Ya(s.x),K.map.depthTexture=new ua(s.x,fi)):(K.map=new _n(s.x,s.y),K.map.depthTexture=new Xi(s.x,s.y,fi)),K.map.depthTexture.name=ae.name+".shadowMap",K.map.depthTexture.format=Ei,this.type===Pa?(K.map.depthTexture.compareFunction=se?Oh:Fh,K.map.depthTexture.minFilter=Rn,K.map.depthTexture.magFilter=Rn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=un,K.map.depthTexture.magFilter=un);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let fe=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();ae.isPointLight!==!0&&K.updateMatrices(ae,R);let Ue=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:R.layers;for(let Ge=0;Ge<fe;Ge++){let tt=K.getCamera(Ge);if(ae.isPointLight){let re=K.camera,Ce=K.matrix,Je=ae.distance||re.far;Je!==re.far&&(re.far=Je,re.updateProjectionMatrix()),Xa.setFromMatrixPosition(ae.matrixWorld),re.position.copy(Xa),Yh.copy(re.position),Yh.add(cv[Ge]),re.up.copy(hv[Ge]),re.lookAt(Yh),re.updateMatrixWorld(),Ce.makeTranslation(-Xa.x,-Xa.y,-Xa.z),Df.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Df,re.coordinateSystem,re.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,Ge),i.clear();else{Ge===0&&(i.setRenderTarget(K.map),i.clear());let re=K.getViewport(Ge);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),te.viewport(a)}n=K.getFrustum(Ge),E(x,R,tt,ae,Ue,this.type)}K.isPointLightShadow!==!0&&this.type===br&&M(K,R),K.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(q,P,V)};function M(T,x){let R=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new _n(s.x,s.y,{format:_s,type:Sn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,R,f,v,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,R,d,v,null)}function b(T,x,R,q){let P=null,V=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(V!==void 0)P=V;else if(P=R.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let te=P.uuid,W=x.uuid,Z=c[te];Z===void 0&&(Z={},c[te]=Z);let j=Z[W];j===void 0&&(j=P.clone(),Z[W]=j,x.addEventListener("dispose",L)),P=j}if(P.visible=x.visible,P.wireframe=x.wireframe,q===br?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:u[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,R.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let te=i.properties.get(P);te.light=R}return P}function E(T,x,R,q,P,V){if(T.visible===!1)return;if(T.layers.test(P)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&V===br)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let Z=e.update(T),j=T.material;if(Array.isArray(j)){let ae=Z.groups;for(let K=0,de=ae.length;K<de;K++){let se=ae[K],fe=j[se.materialIndex];if(fe&&fe.visible){let Ue=b(T,fe,q,V);T.onBeforeShadow(i,T,x,R,Z,Ue,se),i.renderBufferDirect(R,null,Z,Ue,T,se),T.onAfterShadow(i,T,x,R,Z,Ue,se)}}}else if(j.visible){let ae=b(T,j,q,V);T.onBeforeShadow(i,T,x,R,Z,ae,null),i.renderBufferDirect(R,null,Z,ae,T,null),T.onAfterShadow(i,T,x,R,Z,ae,null)}}let W=T.children;for(let Z=0,j=W.length;Z<j;Z++)E(W[Z],x,R,q,P,V)}function L(T){T.target.removeEventListener("dispose",L);for(let R in c){let q=c[R],P=T.target.uuid;P in q&&(q[P].dispose(),delete q[P])}}}function dv(i,e){function t(){let F=!1,oe=new Kt,_e=null,Se=new Kt(0,0,0,0);return{setMask:function(Oe){_e!==Oe&&!F&&(i.colorMask(Oe,Oe,Oe,Oe),_e=Oe)},setLocked:function(Oe){F=Oe},setClear:function(Oe,Be,ot,ve,We){We===!0&&(Oe*=ve,Be*=ve,ot*=ve),oe.set(Oe,Be,ot,ve),Se.equals(oe)===!1&&(i.clearColor(Oe,Be,ot,ve),Se.copy(oe))},reset:function(){F=!1,_e=null,Se.set(-1,0,0,0)}}}function n(){let F=!1,oe=!1,_e=null,Se=null,Oe=null;return{setReversed:function(Be){if(oe!==Be){let ot=e.get("EXT_clip_control");Be?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT),oe=Be;let ve=Oe;Oe=null,this.setClear(ve)}},getReversed:function(){return oe},setTest:function(Be){Be?Ie(i.DEPTH_TEST):Ve(i.DEPTH_TEST)},setMask:function(Be){_e!==Be&&!F&&(i.depthMask(Be),_e=Be)},setFunc:function(Be){if(oe&&(Be=tf[Be]),Se!==Be){switch(Be){case Vo:i.depthFunc(i.NEVER);break;case Wo:i.depthFunc(i.ALWAYS);break;case Xo:i.depthFunc(i.LESS);break;case lr:i.depthFunc(i.LEQUAL);break;case qo:i.depthFunc(i.EQUAL);break;case Yo:i.depthFunc(i.GEQUAL);break;case Zo:i.depthFunc(i.GREATER);break;case Jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=Be}},setLocked:function(Be){F=Be},setClear:function(Be){Oe!==Be&&(Oe=Be,oe&&(Be=1-Be),i.clearDepth(Be))},reset:function(){F=!1,_e=null,Se=null,Oe=null,oe=!1}}}function s(){let F=!1,oe=null,_e=null,Se=null,Oe=null,Be=null,ot=null,ve=null,We=null;return{setTest:function(et){F||(et?Ie(i.STENCIL_TEST):Ve(i.STENCIL_TEST))},setMask:function(et){oe!==et&&!F&&(i.stencilMask(et),oe=et)},setFunc:function(et,ze,_t){(_e!==et||Se!==ze||Oe!==_t)&&(i.stencilFunc(et,ze,_t),_e=et,Se=ze,Oe=_t)},setOp:function(et,ze,_t){(Be!==et||ot!==ze||ve!==_t)&&(i.stencilOp(et,ze,_t),Be=et,ot=ze,ve=_t)},setLocked:function(et){F=et},setClear:function(et){We!==et&&(i.clearStencil(et),We=et)},reset:function(){F=!1,oe=null,_e=null,Se=null,Oe=null,Be=null,ot=null,ve=null,We=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,_=[],v=null,g=!1,p=null,M=null,b=null,E=null,L=null,T=null,x=null,R=new rt(0,0,0),q=0,P=!1,V=null,te=null,W=null,Z=null,j=null,ae=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,de=0,se=i.getParameter(i.VERSION);se.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(se)[1]),K=de>=1):se.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),K=de>=2);let fe=null,Ue={},Ge=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),re=new Kt().fromArray(Ge),Ce=new Kt().fromArray(tt);function Je(F,oe,_e,Se){let Oe=new Uint8Array(4),Be=i.createTexture();i.bindTexture(F,Be),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ot=0;ot<_e;ot++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,Oe):i.texImage2D(oe+ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Oe);return Be}let nt={};nt[i.TEXTURE_2D]=Je(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=Je(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=Je(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=Je(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ie(i.DEPTH_TEST),a.setFunc(lr),be(!1),ut(Sh),Ie(i.CULL_FACE),Te(qi);function Ie(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Ve(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Nt(F,oe){return F===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===oe&&f[i.READ_FRAMEBUFFER]===oe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,oe),f[i.DRAW_FRAMEBUFFER]=oe,f[i.READ_FRAMEBUFFER]=oe,!0):f[F]===oe?!1:(i.bindFramebuffer(F,oe),f[F]=oe,!0)}function it(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),f[F]||null}function vt(F,oe){let _e=_,Se=!1;if(F){_e=d.get(oe),_e===void 0&&(_e=[],d.set(oe,_e));let Oe=F.textures;if(_e.length!==Oe.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let Be=0,ot=Oe.length;Be<ot;Be++)_e[Be]=i.COLOR_ATTACHMENT0+Be;_e.length=Oe.length,Se=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,Se=!0);Se&&i.drawBuffers(_e)}function yt(F){return v!==F?(i.useProgram(F),v=F,!0):!1}let me={[Is]:i.FUNC_ADD,[Ed]:i.FUNC_SUBTRACT,[Td]:i.FUNC_REVERSE_SUBTRACT};me[wd]=i.MIN,me[Ad]=i.MAX;let Ee={[Rd]:i.ZERO,[Cd]:i.ONE,[Pd]:i.SRC_COLOR,[Th]:i.SRC_ALPHA,[Fd]:i.SRC_ALPHA_SATURATE,[Nd]:i.DST_COLOR,[Ld]:i.DST_ALPHA,[Id]:i.ONE_MINUS_SRC_COLOR,[wh]:i.ONE_MINUS_SRC_ALPHA,[Ud]:i.ONE_MINUS_DST_COLOR,[Dd]:i.ONE_MINUS_DST_ALPHA,[Od]:i.CONSTANT_COLOR,[Bd]:i.ONE_MINUS_CONSTANT_COLOR,[zd]:i.CONSTANT_ALPHA,[kd]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(F,oe,_e,Se,Oe,Be,ot,ve,We,et){if(F===qi){g===!0&&(Ve(i.BLEND),g=!1);return}if(g===!1&&(Ie(i.BLEND),g=!0),F!==bd){if(F!==p||et!==P){if((M!==Is||L!==Is)&&(i.blendEquation(i.FUNC_ADD),M=Is,L=Is),et)switch(F){case Er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case On:i.blendFunc(i.ONE,i.ONE);break;case bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Eh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ft("WebGLState: Invalid blending: ",F);break}else switch(F){case Er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case On:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bh:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eh:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",F);break}b=null,E=null,T=null,x=null,R.set(0,0,0),q=0,p=F,P=et}return}Oe=Oe||oe,Be=Be||_e,ot=ot||Se,(oe!==M||Oe!==L)&&(i.blendEquationSeparate(me[oe],me[Oe]),M=oe,L=Oe),(_e!==b||Se!==E||Be!==T||ot!==x)&&(i.blendFuncSeparate(Ee[_e],Ee[Se],Ee[Be],Ee[ot]),b=_e,E=Se,T=Be,x=ot),(ve.equals(R)===!1||We!==q)&&(i.blendColor(ve.r,ve.g,ve.b,We),R.copy(ve),q=We),p=F,P=!1}function qe(F,oe){F.side===Ai?Ve(i.CULL_FACE):Ie(i.CULL_FACE);let _e=F.side===Gn;oe&&(_e=!_e),be(_e),F.blending===Er&&F.transparent===!1?Te(qi):Te(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Se=F.stencilWrite;o.setTest(Se),Se&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),lt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Ie(i.SAMPLE_ALPHA_TO_COVERAGE):Ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(F){V!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),V=F)}function ut(F){F!==yd?(Ie(i.CULL_FACE),F!==te&&(F===Sh?i.cullFace(i.BACK):F===Md?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ve(i.CULL_FACE),te=F}function je(F){F!==W&&(K&&i.lineWidth(F),W=F)}function lt(F,oe,_e){F?(Ie(i.POLYGON_OFFSET_FILL),(Z!==oe||j!==_e)&&(Z=oe,j=_e,a.getReversed()&&(oe=-oe,_e=-_e),i.polygonOffset(oe,_e))):Ve(i.POLYGON_OFFSET_FILL)}function wt(F){F?Ie(i.SCISSOR_TEST):Ve(i.SCISSOR_TEST)}function gt(F){F===void 0&&(F=i.TEXTURE0+ae-1),fe!==F&&(i.activeTexture(F),fe=F)}function U(F,oe,_e){_e===void 0&&(fe===null?_e=i.TEXTURE0+ae-1:_e=fe);let Se=Ue[_e];Se===void 0&&(Se={type:void 0,texture:void 0},Ue[_e]=Se),(Se.type!==F||Se.texture!==oe)&&(fe!==_e&&(i.activeTexture(_e),fe=_e),i.bindTexture(F,oe||nt[F]),Se.type=F,Se.texture=oe)}function gn(){let F=Ue[fe];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Mt(){try{i.compressedTexImage2D(...arguments)}catch(F){ft("WebGLState:",F)}}function Gt(){try{i.compressedTexImage3D(...arguments)}catch(F){ft("WebGLState:",F)}}function we(){try{i.texSubImage2D(...arguments)}catch(F){ft("WebGLState:",F)}}function jt(){try{i.texSubImage3D(...arguments)}catch(F){ft("WebGLState:",F)}}function at(){try{i.compressedTexSubImage2D(...arguments)}catch(F){ft("WebGLState:",F)}}function dt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){ft("WebGLState:",F)}}function C(){try{i.texStorage2D(...arguments)}catch(F){ft("WebGLState:",F)}}function y(){try{i.texStorage3D(...arguments)}catch(F){ft("WebGLState:",F)}}function $(){try{i.texImage2D(...arguments)}catch(F){ft("WebGLState:",F)}}function ge(){try{i.texImage3D(...arguments)}catch(F){ft("WebGLState:",F)}}function pe(F){return u[F]!==void 0?u[F]:i.getParameter(F)}function Ae(F,oe){u[F]!==oe&&(i.pixelStorei(F,oe),u[F]=oe)}function Le(F){re.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),re.copy(F))}function ce(F){Ce.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Ce.copy(F))}function he(F,oe){let _e=c.get(oe);_e===void 0&&(_e=new WeakMap,c.set(oe,_e));let Se=_e.get(F);Se===void 0&&(Se=i.getUniformBlockIndex(oe,F.name),i.uniformBlockBinding(oe,Se,Se),_e.set(F,Se))}function Re(F,oe,_e){let Oe=c.get(oe).get(F);l[Oe]!==_e&&(i.bindBufferBase(i.UNIFORM_BUFFER,Oe,_e),l[Oe]=_e)}function Ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},fe=null,Ue={},f={},l={},d=new WeakMap,_=[],v=null,g=!1,p=null,M=null,b=null,E=null,L=null,T=null,x=null,R=new rt(0,0,0),q=0,P=!1,V=null,te=null,W=null,Z=null,j=null,re.set(0,0,i.canvas.width,i.canvas.height),Ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ie,disable:Ve,bindFramebuffer:Nt,getBoundFramebuffer:it,drawBuffers:vt,useProgram:yt,setBlending:Te,setMaterial:qe,setFlipSided:be,setCullFace:ut,setLineWidth:je,setPolygonOffset:lt,setScissorTest:wt,activeTexture:gt,bindTexture:U,unbindTexture:gn,compressedTexImage2D:Mt,compressedTexImage3D:Gt,texImage2D:$,texImage3D:ge,pixelStorei:Ae,getParameter:pe,updateUBOMapping:he,uniformBlockBinding:Re,texStorage2D:C,texStorage3D:y,texSubImage2D:we,texSubImage3D:jt,compressedTexSubImage2D:at,compressedTexSubImage3D:dt,scissor:Le,viewport:ce,reset:Ze}}function fv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,h=new WeakMap,u=new Set,f,d=new WeakMap,_=new Set,v=new FinalizationRegistry(C=>_.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,y){return g?new OffscreenCanvas(C,y):ur("canvas")}function M(C,y,$){let ge=1,pe=dt(C);if((pe.width>$||pe.height>$)&&(ge=$/Math.max(pe.width,pe.height)),ge<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Ae=Math.floor(ge*pe.width),Le=Math.floor(ge*pe.height);f===void 0&&(f=p(Ae,Le));let ce=y?p(Ae,Le):f;return ce.width=Ae,ce.height=Le,ce.getContext("2d").drawImage(C,0,0,Ae,Le),pt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Ae+"x"+Le+")."),ce}else return"data"in C&&pt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),C;return C}function b(C){return C.type===Kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function E(C){i.generateMipmap(C)}function L(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(C,y,$,ge,pe,Ae=!1){if(C!==null){if(i[C]!==void 0)return i[C];pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Le;ge&&(Le=e.get("EXT_texture_norm16"),Le||pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=y;if(y===i.RED&&($===i.FLOAT&&(ce=i.R32F),$===i.HALF_FLOAT&&(ce=i.R16F),$===i.UNSIGNED_BYTE&&(ce=i.R8),$===i.UNSIGNED_SHORT&&Le&&(ce=Le.R16_EXT),$===i.SHORT&&Le&&(ce=Le.R16_SNORM_EXT)),y===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ce=i.R8UI),$===i.UNSIGNED_SHORT&&(ce=i.R16UI),$===i.UNSIGNED_INT&&(ce=i.R32UI),$===i.BYTE&&(ce=i.R8I),$===i.SHORT&&(ce=i.R16I),$===i.INT&&(ce=i.R32I)),y===i.RG&&($===i.FLOAT&&(ce=i.RG32F),$===i.HALF_FLOAT&&(ce=i.RG16F),$===i.UNSIGNED_BYTE&&(ce=i.RG8),$===i.UNSIGNED_SHORT&&Le&&(ce=Le.RG16_EXT),$===i.SHORT&&Le&&(ce=Le.RG16_SNORM_EXT)),y===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ce=i.RG8UI),$===i.UNSIGNED_SHORT&&(ce=i.RG16UI),$===i.UNSIGNED_INT&&(ce=i.RG32UI),$===i.BYTE&&(ce=i.RG8I),$===i.SHORT&&(ce=i.RG16I),$===i.INT&&(ce=i.RG32I)),y===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),$===i.UNSIGNED_INT&&(ce=i.RGB32UI),$===i.BYTE&&(ce=i.RGB8I),$===i.SHORT&&(ce=i.RGB16I),$===i.INT&&(ce=i.RGB32I)),y===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),$===i.UNSIGNED_INT&&(ce=i.RGBA32UI),$===i.BYTE&&(ce=i.RGBA8I),$===i.SHORT&&(ce=i.RGBA16I),$===i.INT&&(ce=i.RGBA32I)),y===i.RGB&&($===i.UNSIGNED_SHORT&&Le&&(ce=Le.RGB16_EXT),$===i.SHORT&&Le&&(ce=Le.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),y===i.RGBA){let he=Ae?Qr:At.getTransfer(pe);$===i.FLOAT&&(ce=i.RGBA32F),$===i.HALF_FLOAT&&(ce=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ce=he===Ut?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Le&&(ce=Le.RGBA16_EXT),$===i.SHORT&&Le&&(ce=Le.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function x(C,y){let $;return C?y===null||y===fi||y===Ns?$=i.DEPTH24_STENCIL8:y===Kn?$=i.DEPTH32F_STENCIL8:y===Tr&&($=i.DEPTH24_STENCIL8,pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===fi||y===Ns?$=i.DEPTH_COMPONENT24:y===Kn?$=i.DEPTH_COMPONENT32F:y===Tr&&($=i.DEPTH_COMPONENT16),$}function R(C,y){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==un&&C.minFilter!==Rn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function q(C){let y=new WeakRef(C);n.get(C).__ref=y,_.add(y),v.register(C,y,y)}function P(C){let y=n.get(C).__ref;y!==void 0&&(_.delete(y),v.unregister(y))}function V(C){W(C.target)}function te(C){Z(C.target)}function W(C){C.removeEventListener("dispose",V),P(C),ae(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function Z(C){C.removeEventListener("dispose",te),P(C),de(C)}function j(){for(let C of _){let y=C.deref();y!==void 0&&(y.isRenderTarget===!0?Z(y):W(y))}_.clear(),u.clear()}function ae(C){let y=n.get(C);if(y.__webglInit===void 0)return;let $=C.source,ge=d.get($);if(ge){let pe=ge[y.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&K(C),Object.keys(ge).length===0&&d.delete($)}n.remove(C)}function K(C){let y=n.get(C);i.deleteTexture(y.__webglTexture);let $=C.source,ge=d.get($);delete ge[y.__cacheKey],a.memory.textures--}function de(C){let y=n.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();let $=C.depthTexture;if($&&$.renderTarget===C&&W($),C.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(y.__webglFramebuffer[pe]))for(let Ae=0;Ae<y.__webglFramebuffer[pe].length;Ae++)i.deleteFramebuffer(y.__webglFramebuffer[pe][Ae]);else i.deleteFramebuffer(y.__webglFramebuffer[pe]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[pe])}else{if(Array.isArray(y.__webglFramebuffer))for(let pe=0;pe<y.__webglFramebuffer.length;pe++)i.deleteFramebuffer(y.__webglFramebuffer[pe]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let pe=0;pe<y.__webglColorRenderbuffer.length;pe++)y.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[pe]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ge=C.textures;for(let pe=0,Ae=ge.length;pe<Ae;pe++){let Le=n.get(ge[pe]);Le.__webglTexture&&(i.deleteTexture(Le.__webglTexture),a.memory.textures--),n.remove(ge[pe])}n.remove(C)}let se=0;function fe(){se=0}function Ue(){return se}function Ge(C){se=C}function tt(){let C=se;return C>=s.maxTextures&&pt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),se+=1,C}function re(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function Ce(C,y){let $=n.get(C);if(C.isVideoTexture&&jt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&$.__version!==C.version){let ge=C.image;if(ge===null)pt("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)pt("WebGLRenderer: Texture marked for update but image is incomplete");else{Te($,C,y);return}}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+y)}function Je(C,y){let $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){Te($,C,y);return}else C.isExternalTexture&&($.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+y)}function nt(C,y){let $=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&$.__version!==C.version){Te($,C,y);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+y)}function Ie(C,y){let $=n.get(C);if(C.version>0&&$.__version!==C.version){qe($,C,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+y)}let Ve={[$o]:i.REPEAT,[bi]:i.CLAMP_TO_EDGE,[cr]:i.MIRRORED_REPEAT},Nt={[un]:i.NEAREST,[El]:i.NEAREST_MIPMAP_NEAREST,[Ch]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[Vd]:i.LINEAR_MIPMAP_NEAREST,[Ds]:i.LINEAR_MIPMAP_LINEAR},it={[Yd]:i.NEVER,[Bh]:i.ALWAYS,[Zd]:i.LESS,[Fh]:i.LEQUAL,[Jd]:i.EQUAL,[Oh]:i.GEQUAL,[$d]:i.GREATER,[Kd]:i.NOTEQUAL};function vt(C,y){let $=y.magFilter,ge=y.minFilter;if(y.type===Kn&&y.format!==Ei&&y.format!==Ci&&e.has("OES_texture_float_linear")===!1&&(($!==un||ge!==un&&ge!==El)&&ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=un,ge=ge!==un&&ge!==Rn&&y.mipmaps.length>0?El:un),i.texParameteri(C,i.TEXTURE_WRAP_S,Ve[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Ve[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Ve[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Nt[$]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Nt[ge]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,it[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===un||y.minFilter!==Ch&&y.minFilter!==Ds||y.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let pe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function yt(C,y){let $=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",V),q(y));let ge=y.source,pe=d.get(ge);pe===void 0&&(pe={},d.set(ge,pe));let Ae=re(y);if(Ae!==C.__cacheKey){pe[Ae]===void 0&&(pe[Ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),pe[Ae].usedTimes++;let Le=pe[C.__cacheKey];Le!==void 0&&(pe[C.__cacheKey].usedTimes--,Le.usedTimes===0&&K(y)),C.__cacheKey=Ae,C.__webglTexture=pe[Ae].texture}return $}function me(C,y,$){return Math.floor(Math.floor(C/$)/y)}function Ee(C,y,$,ge){let Ae=C.updateRanges;if(Ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,$,ge,y.data);else{Ae.sort((Ze,F)=>Ze.start-F.start);let Le=0;for(let Ze=1;Ze<Ae.length;Ze++){let F=Ae[Le],oe=Ae[Ze],_e=F.start+F.count,Se=me(oe.start,y.width,4),Oe=me(F.start,y.width,4);oe.start<=_e+1&&Se===Oe&&me(oe.start+oe.count-1,y.width,4)===Se?F.count=Math.max(F.count,oe.start+oe.count-F.start):(++Le,Ae[Le]=oe)}Ae.length=Le+1;let ce=t.getParameter(i.UNPACK_ROW_LENGTH),he=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Ze=0,F=Ae.length;Ze<F;Ze++){let oe=Ae[Ze],_e=Math.floor(oe.start/4),Se=Math.ceil(oe.count/4),Oe=_e%y.width,Be=Math.floor(_e/y.width),ot=Se,ve=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(i.TEXTURE_2D,0,Oe,Be,ot,ve,$,ge,y.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ce),t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function Te(C,y,$){let ge=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ge=i.TEXTURE_3D);let pe=yt(C,y),Ae=y.source;t.bindTexture(ge,C.__webglTexture,i.TEXTURE0+$);let Le=n.get(Ae);if(Ae.version!==Le.__version||pe===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ve=At.getPrimaries(At.workingColorSpace),We=y.colorSpace===Zi?null:At.getPrimaries(y.colorSpace),et=y.colorSpace===Zi||ve===We?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let he=M(y.image,!1,s.maxTextureSize);he=at(y,he);let Re=r.convert(y.format,y.colorSpace),Ze=r.convert(y.type),F=T(y.internalFormat,Re,Ze,y.normalized,y.colorSpace,y.isVideoTexture);vt(ge,y);let oe,_e=y.mipmaps,Se=y.isVideoTexture!==!0,Oe=Le.__version===void 0||pe===!0,Be=Ae.dataReady,ot=R(y,he);if(y.isDepthTexture)F=x(y.format===Ci,y.type),Oe&&(Se?t.texStorage2D(i.TEXTURE_2D,1,F,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,F,he.width,he.height,0,Re,Ze,null));else if(y.isDataTexture)if(_e.length>0){Se&&Oe&&t.texStorage2D(i.TEXTURE_2D,ot,F,_e[0].width,_e[0].height);for(let ve=0,We=_e.length;ve<We;ve++)oe=_e[ve],Se?Be&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,oe.width,oe.height,Re,Ze,oe.data):t.texImage2D(i.TEXTURE_2D,ve,F,oe.width,oe.height,0,Re,Ze,oe.data);y.generateMipmaps=!1}else Se?(Oe&&t.texStorage2D(i.TEXTURE_2D,ot,F,he.width,he.height),Be&&Ee(y,he,Re,Ze)):t.texImage2D(i.TEXTURE_2D,0,F,he.width,he.height,0,Re,Ze,he.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Se&&Oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,F,_e[0].width,_e[0].height,he.depth);for(let ve=0,We=_e.length;ve<We;ve++)if(oe=_e[ve],y.format!==pi)if(Re!==null)if(Se){if(Be)if(y.layerUpdates.size>0){let et=Xh(oe.width,oe.height,y.format,y.type);for(let ze of y.layerUpdates){let _t=oe.data.subarray(ze*et/oe.data.BYTES_PER_ELEMENT,(ze+1)*et/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,ze,oe.width,oe.height,1,Re,_t)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,oe.width,oe.height,he.depth,Re,oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,F,oe.width,oe.height,he.depth,0,oe.data,0,0);else pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?Be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,oe.width,oe.height,he.depth,Re,Ze,oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,F,oe.width,oe.height,he.depth,0,Re,Ze,oe.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Se&&Oe&&t.texStorage2D(i.TEXTURE_2D,ot,F,_e[0].width,_e[0].height);for(let ve=0,We=_e.length;ve<We;ve++)oe=_e[ve],y.format!==pi?Re!==null?Se?Be&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,oe.width,oe.height,Re,oe.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,F,oe.width,oe.height,0,oe.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?Be&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,oe.width,oe.height,Re,Ze,oe.data):t.texImage2D(i.TEXTURE_2D,ve,F,oe.width,oe.height,0,Re,Ze,oe.data)}else if(y.isDataArrayTexture)if(Se){if(Oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,F,he.width,he.height,he.depth),Be)if(y.layerUpdates.size>0){let ve=Xh(he.width,he.height,y.format,y.type);for(let We of y.layerUpdates){let et=he.data.subarray(We*ve/he.data.BYTES_PER_ELEMENT,(We+1)*ve/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,We,he.width,he.height,1,Re,Ze,et)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Re,Ze,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,F,he.width,he.height,he.depth,0,Re,Ze,he.data);else if(y.isData3DTexture)Se?(Oe&&t.texStorage3D(i.TEXTURE_3D,ot,F,he.width,he.height,he.depth),Be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Re,Ze,he.data)):t.texImage3D(i.TEXTURE_3D,0,F,he.width,he.height,he.depth,0,Re,Ze,he.data);else if(y.isFramebufferTexture){if(Oe)if(Se)t.texStorage2D(i.TEXTURE_2D,ot,F,he.width,he.height);else{let ve=he.width,We=he.height;for(let et=0;et<ot;et++)t.texImage2D(i.TEXTURE_2D,et,F,ve,We,0,Re,Ze,null),ve>>=1,We>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ve=i.canvas;if(ve.getAttribute("content")!=="drawable"&&ve.setAttribute("content","drawable"),he.hasAttribute("drawable")||he.setAttribute("drawable",""),he.parentNode!==ve){ve.appendChild(he),u.add(y),ve.onpaint=_t=>{let rn=_t.changedElements;for(let Ye of u)rn.includes(Ye.image)&&(Ye.needsUpdate=!0)},ve.requestPaint();return}let We;try{We=ve.getElementImageDefaultSize(he)}catch(_t){if(_t.name!=="InvalidStateError")throw _t;ve.requestPaint();return}let et=Math.ceil(We.width),ze=Math.ceil(We.height);if(et===0||ze===0)return;(Oe||C.__width!==et||C.__height!==ze)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,et,ze,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=et,C.__height=ze),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,he,{width:et,height:ze}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(Se&&Oe){let ve=dt(_e[0]);t.texStorage2D(i.TEXTURE_2D,ot,F,ve.width,ve.height)}for(let ve=0,We=_e.length;ve<We;ve++)oe=_e[ve],Se?Be&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Re,Ze,oe):t.texImage2D(i.TEXTURE_2D,ve,F,Re,Ze,oe);y.generateMipmaps=!1}else if(Se){if(Oe){let ve=dt(he);t.texStorage2D(i.TEXTURE_2D,ot,F,ve.width,ve.height)}Be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,Ze,he)}else t.texImage2D(i.TEXTURE_2D,0,F,Re,Ze,he);b(y)&&y.mipmapsAutoUpdate===!0&&E(ge),Le.__version=Ae.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function qe(C,y,$){if(y.image.length!==6)return;let ge=yt(C,y),pe=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+$);let Ae=n.get(pe);if(pe.version!==Ae.__version||ge===!0){t.activeTexture(i.TEXTURE0+$);let Le=At.getPrimaries(At.workingColorSpace),ce=y.colorSpace===Zi?null:At.getPrimaries(y.colorSpace),he=y.colorSpace===Zi||Le===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Re=y.isCompressedTexture||y.image[0].isCompressedTexture,Ze=y.image[0]&&y.image[0].isDataTexture,F=[];for(let ze=0;ze<6;ze++)!Re&&!Ze?F[ze]=M(y.image[ze],!0,s.maxCubemapSize):F[ze]=Ze?y.image[ze].image:y.image[ze],F[ze]=at(y,F[ze]);let oe=F[0],_e=r.convert(y.format,y.colorSpace),Se=r.convert(y.type),Oe=T(y.internalFormat,_e,Se,y.normalized,y.colorSpace),Be=y.isVideoTexture!==!0,ot=Ae.__version===void 0||ge===!0,ve=pe.dataReady,We=R(y,oe);vt(i.TEXTURE_CUBE_MAP,y);let et;if(y.isDepthTexture){if(Oe=x(y.format===Ci,y.type),ot)if(Be)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Oe,oe.width,oe.height);else for(let ze=0;ze<6;ze++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Oe,oe.width,oe.height,0,_e,Se,null)}else if(Re){Be&&ot&&t.texStorage2D(i.TEXTURE_CUBE_MAP,We,Oe,oe.width,oe.height);for(let ze=0;ze<6;ze++){et=F[ze].mipmaps;for(let _t=0;_t<et.length;_t++){let rn=et[_t];y.format!==pi?_e!==null?Be?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,_t,0,0,rn.width,rn.height,_e,rn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,_t,Oe,rn.width,rn.height,0,rn.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,_t,0,0,rn.width,rn.height,_e,Se,rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,_t,Oe,rn.width,rn.height,0,_e,Se,rn.data)}}}else{if(et=y.mipmaps,Be&&ot){et.length>0&&We++;let ze=dt(F[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,We,Oe,ze.width,ze.height)}for(let ze=0;ze<6;ze++)if(Ze){Be?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,F[ze].width,F[ze].height,_e,Se,F[ze].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Oe,F[ze].width,F[ze].height,0,_e,Se,F[ze].data);for(let _t=0;_t<et.length;_t++){let Ye=et[_t].image[ze].image;Be?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,_t+1,0,0,Ye.width,Ye.height,_e,Se,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,_t+1,Oe,Ye.width,Ye.height,0,_e,Se,Ye.data)}}else{Be?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,0,0,_e,Se,F[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,0,Oe,_e,Se,F[ze]);for(let _t=0;_t<et.length;_t++){let rn=et[_t];Be?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,_t+1,0,0,_e,Se,rn.image[ze]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ze,_t+1,Oe,_e,Se,rn.image[ze])}}}b(y)&&y.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),Ae.__version=pe.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function be(C,y,$,ge,pe,Ae){let Le=r.convert($.format,$.colorSpace),ce=r.convert($.type),he=T($.internalFormat,Le,ce,$.normalized,$.colorSpace),Re=n.get(y),Ze=n.get($);if(Ze.__renderTarget=y,!Re.__hasExternalTextures){let F=Math.max(1,y.width>>Ae),oe=Math.max(1,y.height>>Ae);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,Ae,he,F,oe,y.depth,0,Le,ce,null):t.texImage2D(pe,Ae,he,F,oe,0,Le,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),we(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,pe,Ze.__webglTexture,0,Gt(y)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,pe,Ze.__webglTexture,Ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(C,y,$){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){let ge=y.depthTexture,pe=ge&&ge.isDepthTexture?ge.type:null,Ae=x(y.stencilBuffer,pe),Le=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;we(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(y),Ae,y.width,y.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(y),Ae,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,C)}else{let ge=y.textures;for(let pe=0;pe<ge.length;pe++){let Ae=ge[pe],Le=r.convert(Ae.format,Ae.colorSpace),ce=r.convert(Ae.type),he=T(Ae.internalFormat,Le,ce,Ae.normalized,Ae.colorSpace);we(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Gt(y),he,y.width,y.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt(y),he,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,he,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function je(C,y,$){let ge=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=n.get(y.depthTexture);pe.__renderTarget=y;let Ae=ge?y.depthTexture.image[0]:y.depthTexture.image;(!pe.__webglTexture||Ae.width!==y.width||Ae.height!==y.height)&&(Ae.width=y.width,Ae.height=y.height,y.depthTexture.needsUpdate=!0),ge?Ie(y.depthTexture,0):Ce(y.depthTexture,0);let Le=pe.__webglTexture,ce=Gt(y),he=ge?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Re=y.depthTexture.format===Ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Ei)we(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,he,Le,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Re,he,Le,0);else if(y.depthTexture.format===Ci)we(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,he,Le,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Re,he,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function lt(C){let y=n.get(C),$=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let ge=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ge){let pe=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ge.removeEventListener("dispose",pe)};ge.addEventListener("dispose",pe),y.__depthDisposeCallback=pe}y.__boundDepthTexture=ge}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if($)for(let ge=0;ge<6;ge++)je(y.__webglFramebuffer[ge],C,ge);else C.texture.mipmaps.length>0?je(y.__webglFramebuffer[0],C,0):je(y.__webglFramebuffer,C,0);else if($){y.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ge]),y.__webglDepthbuffer[ge]===void 0)y.__webglDepthbuffer[ge]=i.createRenderbuffer(),ut(y.__webglDepthbuffer[ge],C,!1);else{let pe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=y.__webglDepthbuffer[ge];i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Ae)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ut(y.__webglDepthbuffer,C,!1);else{let pe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(C,y,$){let ge=n.get(C);y!==void 0&&be(ge.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&lt(C)}function gt(C){let y=C.texture,$=n.get(C),ge=n.get(y);C.addEventListener("dispose",te),q(C);let pe=C.textures,Ae=C.isWebGLCubeRenderTarget===!0,Le=pe.length>1;if(Le||(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=y.version,a.memory.textures++),Ae){$.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(y.mipmaps.length>0){$.__webglFramebuffer[ce]=[];for(let he=0;he<y.mipmaps.length;he++)$.__webglFramebuffer[ce][he]=i.createFramebuffer()}else $.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(y.mipmaps.length>0){$.__webglFramebuffer=[];for(let ce=0;ce<y.mipmaps.length;ce++)$.__webglFramebuffer[ce]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Le)for(let ce=0,he=pe.length;ce<he;ce++){let Re=n.get(pe[ce]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&we(C)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ce=0;ce<pe.length;ce++){let he=pe[ce];$.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[ce]);let Re=r.convert(he.format,he.colorSpace),Ze=r.convert(he.type),F=T(he.internalFormat,Re,Ze,he.normalized,he.colorSpace,C.isXRRenderTarget===!0),oe=Gt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,F,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,$.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),ut($.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),vt(i.TEXTURE_CUBE_MAP,y);for(let ce=0;ce<6;ce++)if(y.mipmaps.length>0)for(let he=0;he<y.mipmaps.length;he++)be($.__webglFramebuffer[ce][he],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,he);else be($.__webglFramebuffer[ce],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);b(y)?E(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let ce=0,he=pe.length;ce<he;ce++){let Re=pe[ce],Ze=n.get(Re),F=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(F=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,Ze.__webglTexture),vt(F,Re),be($.__webglFramebuffer,C,Re,i.COLOR_ATTACHMENT0+ce,F,0),b(Re)&&E(F)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ce=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,ge.__webglTexture),vt(ce,y),y.mipmaps.length>0)for(let he=0;he<y.mipmaps.length;he++)be($.__webglFramebuffer[he],C,y,i.COLOR_ATTACHMENT0,ce,he);else be($.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,ce,0);b(y)?E(ce):y.mipmaps.length>0&&i.texParameteri(ce,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&lt(C)}function U(C){let y=C.textures;for(let $=0,ge=y.length;$<ge;$++){let pe=y[$];if(b(pe)&&pe.mipmapsAutoUpdate===!0){let Ae=L(C),Le=n.get(pe).__webglTexture;t.bindTexture(Ae,Le),E(Ae),t.unbindTexture()}}}let gn=[];function Mt(C){if(C.samples>0){if(we(C)===!1){let y=C.textures,$=C.width,ge=C.height,pe=i.COLOR_BUFFER_BIT,Ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(C),ce=y.length>1;if(ce)for(let Re=0;Re<y.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Re=0;Re<y.length;Re++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Re]);let Ze=n.get(y[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,$,ge,0,0,$,ge,pe,i.NEAREST),l===!0&&(gn.length=0,gn.push(i.COLOR_ATTACHMENT0+Re),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&gn.push(Ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let Re=0;Re<y.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Le.__webglColorRenderbuffer[Re]);let Ze=n.get(y[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Gt(C){return Math.min(s.maxSamples,C.samples)}function we(C){let y=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function jt(C){let y=a.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function at(C,y){let $=C.colorSpace,ge=C.format,pe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||$!==Kr&&$!==Zi&&(At.getTransfer($)===Ut?(ge!==pi||pe!==Vn)&&pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",$)),y}function dt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=tt,this.resetTextureUnits=fe,this.getTextureUnits=Ue,this.setTextureUnits=Ge,this.setTexture2D=Ce,this.setTexture2DArray=Je,this.setTexture3D=nt,this.setTextureCube=Ie,this.rebindTextures=wt,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=be,this.useMultisampledRTT=we,this.dispose=j}function pv(i,e){function t(n,s=Zi){let r,a=At.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===wl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ph)return i.BYTE;if(n===Ih)return i.SHORT;if(n===Tr)return i.UNSIGNED_SHORT;if(n===Tl)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===Nh)return i.ALPHA;if(n===Uh)return i.RGB;if(n===pi)return i.RGBA;if(n===Ei)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===Rl)return i.RED;if(n===Cl)return i.RED_INTEGER;if(n===_s)return i.RG;if(n===Pl)return i.RG_INTEGER;if(n===Il)return i.RGBA_INTEGER;if(n===za||n===ka||n===Ha||n===Ga)if(a===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ll||n===Dl||n===Nl||n===Ul)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Va||n===Hl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fl||n===Ol)return a===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===zl)return r.COMPRESSED_R11_EAC;if(n===kl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Va)return r.COMPRESSED_RG11_EAC;if(n===Hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Gl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===Ql||n===jl||n===ec||n===tc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Gl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ql)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$l)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ql)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ec)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nc||n===ic||n===sc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===nc)return a===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rc||n===ac||n===Wa||n===oc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new da(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:mv,fragmentShader:gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new Ht(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nu=class extends Ti{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,_=null,v=typeof XRWebGLBinding<"u",g=new tu,p={},M=t.getContextAttributes(),b=null,E=null,L=[],T=[],x=new xe,R=null,q=null,P=new Un;P.viewport=new Kt;let V=new Un;V.viewport=new Kt;let te=[P,V],W=new bl,Z=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let Ce=L[re];return Ce===void 0&&(Ce=new pr,L[re]=Ce),Ce.getTargetRaySpace()},this.getControllerGrip=function(re){let Ce=L[re];return Ce===void 0&&(Ce=new pr,L[re]=Ce),Ce.getGripSpace()},this.getHand=function(re){let Ce=L[re];return Ce===void 0&&(Ce=new pr,L[re]=Ce),Ce.getHandSpace()};function ae(re){let Ce=T.indexOf(re.inputSource);if(Ce===-1)return;let Je=L[Ce];Je!==void 0&&(Je.update(re.inputSource,re.frame,c||a),Je.dispatchEvent({type:re.type,data:re.inputSource}))}function K(){s.removeEventListener("select",ae),s.removeEventListener("selectstart",ae),s.removeEventListener("selectend",ae),s.removeEventListener("squeeze",ae),s.removeEventListener("squeezestart",ae),s.removeEventListener("squeezeend",ae),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",de);for(let re=0;re<L.length;re++){let Ce=T[re];Ce!==null&&(T[re]=null,L[re].disconnect(Ce))}Z=null,j=null,g.reset();for(let re in p)delete p[re];if(e.setRenderTarget(b),d=null,f=null,u=null,s=null,E=null,tt.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(x.width,x.height,!1),q!==null){let re=q.camera;re.fov=q.fov,re.zoom=q.zoom,re.updateProjectionMatrix(),q=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,n.isPresenting===!0&&pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(re){c=re},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",ae),s.addEventListener("selectstart",ae),s.addEventListener("selectend",ae),s.addEventListener("squeeze",ae),s.addEventListener("squeezestart",ae),s.addEventListener("squeezeend",ae),s.addEventListener("end",K),s.addEventListener("inputsourceschange",de),M.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Je=null,nt=null,Ie=null;M.depth&&(Ie=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Je=M.stencil?Ci:Ei,nt=M.stencil?Ns:fi);let Ve={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ve),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new _n(f.textureWidth,f.textureHeight,{format:pi,type:Vn,depthTexture:new Xi(f.textureWidth,f.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,Je),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Je={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Je),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new _n(d.framebufferWidth,d.framebufferHeight,{format:pi,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function de(re){for(let Ce=0;Ce<re.removed.length;Ce++){let Je=re.removed[Ce],nt=T.indexOf(Je);nt>=0&&(T[nt]=null,L[nt].disconnect(Je))}for(let Ce=0;Ce<re.added.length;Ce++){let Je=re.added[Ce],nt=T.indexOf(Je);if(nt===-1){for(let Ve=0;Ve<L.length;Ve++)if(Ve>=T.length){T.push(Je),nt=Ve;break}else if(T[Ve]===null){T[Ve]=Je,nt=Ve;break}if(nt===-1)break}let Ie=L[nt];Ie&&Ie.connect(Je)}}function se(re,Ce){Ce===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(Ce.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let Ce=re.near,Je=re.far;g.texture!==null&&(g.depthNear>0&&(Ce=g.depthNear),g.depthFar>0&&(Je=g.depthFar)),W.near=V.near=P.near=Ce,W.far=V.far=P.far=Je,(Z!==W.near||j!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),Z=W.near,j=W.far),W.layers.mask=re.layers.mask|6,P.layers.mask=W.layers.mask&-5,V.layers.mask=W.layers.mask&-3;let nt=re.parent,Ie=W.cameras;se(W,nt);for(let Ve=0;Ve<Ie.length;Ve++)se(Ie[Ve],nt);W.projectionMatrix.copy(P.projectionMatrix),W.projectionMatrixInverse.copy(P.projectionMatrixInverse),q===null&&re.isPerspectiveCamera&&(q={camera:re,fov:re.fov,zoom:re.zoom}),fe(re,W,nt)};function fe(re,Ce,Je){Je===null?re.matrix.copy(Ce.matrixWorld):(re.matrix.copy(Je.matrixWorld),re.matrix.invert(),re.matrix.multiply(Ce.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(Ce.projectionMatrix),re.projectionMatrixInverse.copy(Ce.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=Qo*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(re){l=re,f!==null&&(f.fixedFoveation=re),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=re)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(W)},this.getCameraTexture=function(re){return p[re]};let Ue=null;function Ge(re,Ce){if(h=Ce.getViewerPose(c||a),_=Ce,h!==null){let Je=h.views;d!==null&&(e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E));let nt=!1;Je.length!==W.cameras.length&&(W.cameras.length=0,nt=!0);for(let it=0;it<Je.length;it++){let vt=Je[it],yt=null;if(d!==null)yt=d.getViewport(vt);else{let Ee=u.getViewSubImage(f,vt);yt=Ee.viewport,it===0&&(e.setRenderTargetTextures(E,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(E))}let me=te[it];me===void 0&&(me=new Un,me.layers.enable(it),me.viewport=new Kt,te[it]=me),me.matrix.fromArray(vt.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(vt.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(yt.x,yt.y,yt.width,yt.height),it===0&&(W.matrix.copy(me.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),nt===!0&&W.cameras.push(me)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let it=u.getDepthInformation(Je[0]);it&&it.isValid&&it.texture&&g.init(it,s.renderState)}if(Ie&&Ie.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let it=0;it<Je.length;it++){let vt=Je[it].camera;if(vt){let yt=p[vt];yt||(yt=new da,p[vt]=yt);let me=u.getCameraImage(vt);yt.sourceTexture=me}}}}for(let Je=0;Je<L.length;Je++){let nt=T[Je],Ie=L[Je];nt!==null&&Ie!==void 0&&Ie.update(nt,Ce,c||a)}Ue&&Ue(re,Ce),Ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ce}),_=null}let tt=new Nf;tt.setAnimationLoop(Ge),this.setAnimationLoop=function(re){Ue=re},this.dispose=function(){}}},_v=new Rt,Wf=new mt;Wf.set(-1,0,0,0,1,0,0,0,1);function xv(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Gh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,b,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,E)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,M,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Gn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Gn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=e.get(p),b=M.envMap,E=M.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(_v.makeRotationFromEuler(E)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Wf),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,M){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Gn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vv(i,e,t,n){let s={},r={};function a(M,b){let E=b.program;n.uniformBlockBinding(M,E,s[M.id])}function o(M,b){let E=s[M.id];E===void 0&&(_(M),E=l(M),s[M.id]=E,M.addEventListener("dispose",g));let L=b.program;n.updateUBOMapping(M,L);let T=e.render.frame;r[M.id]!==T&&(c(M),r[M.id]=T)}function l(M){let b=i.createBuffer(),E=M.__size,L=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,E,L),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(M){let b=s[M.id],E=M.uniforms,L=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,x=E.length;T<x;T++){let R=E[T];if(Array.isArray(R))for(let q=0,P=R.length;q<P;q++)h(R[q],T,q,L);else h(R,T,0,L)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,b,E,L){if(f(M,b,E,L)===!0){let T=M.__offset,x=M.value;if(Array.isArray(x)){let R=0;for(let q=0;q<x.length;q++){let P=x[q],V=v(P,!0);u(P,M.__data,R),R+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,M.__data)}}function u(M,b,E){typeof M=="number"||typeof M=="boolean"?b[E]=M:M.isMatrix3?(b[E]=M.elements[0],b[E+1]=M.elements[1],b[E+2]=M.elements[2],b[E+3]=0,b[E+4]=M.elements[3],b[E+5]=M.elements[4],b[E+6]=M.elements[5],b[E+7]=0,b[E+8]=M.elements[6],b[E+9]=M.elements[7],b[E+10]=M.elements[8],b[E+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-E),E):M.toArray(b,E)}function f(M,b,E,L){let T=M.value,x=b+"_"+E;if(Array.isArray(T)){L[x]===void 0&&(L[x]=[]);let R=L[x],q=!1;for(let P=0;P<T.length;P++)d(T[P],R,P)===!0&&(q=!0);return q}return d(T,L,x)}function d(M,b,E){if(b[E]===void 0)return typeof M=="number"||typeof M=="boolean"?b[E]=M:ArrayBuffer.isView(M)?b[E]=M.slice():b[E]=M.clone(),!0;{let L=b[E];if(typeof M=="number"||typeof M=="boolean"){if(L!==M)return b[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(L.equals(M)===!1)return L.copy(M),!0}}return!1}function _(M){let b=M.uniforms,E=0,L=16;for(let x=0,R=b.length;x<R;x++){let q=Array.isArray(b[x])?b[x]:[b[x]];for(let P=0,V=q.length;P<V;P++){let te=q[P],W=Array.isArray(te.value)?te.value:[te.value],Z=Array.isArray(b[x])||Array.isArray(te.value),j=E;for(let K=0,de=W.length;K<de;K++){let se=W[K],fe=v(se,Z),Ue=E%L,Ge=Ue%fe.boundary,tt=Ue+Ge;E+=Ge,tt!==0&&L-tt<fe.storage&&(E+=L-tt),K===0&&(j=E),E+=fe.storage}let ae=te.type==="int"?Int32Array:te.type==="uint"?Uint32Array:Float32Array;te.__data=new ae((E-j)/Float32Array.BYTES_PER_ELEMENT),te.__offset=j}}let T=E%L;return T>0&&(E+=L-T),M.__size=E,M.__cache={},this}function v(M,b){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):pt("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(M){let b=M.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:p}}var yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function Mv(){return Pi===null&&(Pi=new os(yv,16,16,_s,Sn),Pi.name="DFG_LUT",Pi.minFilter=Rn,Pi.magFilter=Rn,Pi.wrapS=bi,Pi.wrapT=bi,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var mc=class{constructor(e={}){let{canvas:t=Qd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Vn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let v=d,g=new Set([Il,Pl,Cl]),p=new Set([Vn,fi,Tr,Ns,wl,Al]),M=new Uint32Array(4),b=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,T=null,x=[],R=[],q=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,V=!1,te=null,W=null,Z=null,j=null;this._outputColorSpace=kt;let ae=0,K=0,de=null,se=-1,fe=null,Ue=new Kt,Ge=new Kt,tt=null,re=new rt(0),Ce=0,Je=t.width,nt=t.height,Ie=1,Ve=null,Nt=null,it=new Kt(0,0,Je,nt),vt=new Kt(0,0,Je,nt),yt=!1,me=new ls,Ee=new il,Te=!1,qe=!1,be=new Rt,ut=new G,je=new Kt,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},wt=!1;function gt(){return de===null?Ie:1}let U=n;function gn(S,z){return t.getContext(S,z)}let Mt,Gt,we,jt,at,dt,C,y,$,ge,pe,Ae,Le,ce,he,Re,Ze,F,oe,_e,Se,Oe,Be;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",ze,!1),U===null){let z="webgl2";if(U=gn(z,S),U===null)throw gn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(S){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),ft("WebGLRenderer: "+S.message),S}function ot(){Mt=new L_(U),Mt.init(),Se=new pv(U,Mt),Gt=new M_(U,Mt,e,Se),we=new dv(U,Mt),Gt.reversedDepthBuffer&&f&&we.buffers.depth.setReversed(!0),W=U.createFramebuffer(),Z=U.createFramebuffer(),j=U.createFramebuffer(),jt=new U_(U),at=new Qx,dt=new fv(U,Mt,we,at,Gt,Se,jt),C=new I_(P),y=new Nm(U),Oe=new v_(U,y),$=new D_(U,y,jt,Oe),ge=new O_(U,$,y,Oe,jt),F=new F_(U,Gt,dt),he=new S_(at),pe=new Kx(P,C,Mt,Gt,Oe,he),Ae=new xv(P,at),Le=new ev,ce=new av(Mt),Ze=new x_(P,C,we,ge,_,l),Re=new uv(P,ge,Gt),Be=new vv(U,jt,Gt,we),oe=new y_(U,Mt,jt),_e=new N_(U,Mt,jt),jt.programs=pe.programs,P.capabilities=Gt,P.extensions=Mt,P.properties=at,P.renderLists=Le,P.shadowMap=Re,P.state=we,P.info=jt}v!==Vn&&(q=new z_(v,t.width,t.height,o,s,r));let ve=new nu(P,U);this.xr=ve,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=Mt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Mt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Ie},this.setPixelRatio=function(S){S===void 0||S===Ie||(Ie=S,this.setSize(Je,nt,!1))},this.getSize=function(S){return S.set(Je,nt)},this.setSize=function(S,z,ne=!0){if(ve.isPresenting){pt("WebGLRenderer: Can't change size while VR device is presenting.");return}Je=S,nt=z,t.width=Math.floor(S*Ie),t.height=Math.floor(z*Ie),ne===!0&&(t.style.width=S+"px",t.style.height=z+"px"),q!==null&&q.setSize(t.width,t.height),this.setViewport(0,0,S,z)},this.getDrawingBufferSize=function(S){return S.set(Je*Ie,nt*Ie).floor()},this.setDrawingBufferSize=function(S,z,ne){Je=S,nt=z,Ie=ne,t.width=Math.floor(S*ne),t.height=Math.floor(z*ne),q!==null&&q.setSize(t.width,t.height),this.setViewport(0,0,S,z)},this.setEffects=function(S){if(v===Vn){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let z=0;z<S.length;z++)if(S[z].isOutputPass===!0){pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}q.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Ue)},this.getViewport=function(S){return S.copy(it)},this.setViewport=function(S,z,ne,Q){S.isVector4?it.set(S.x,S.y,S.z,S.w):it.set(S,z,ne,Q),we.viewport(Ue.copy(it).multiplyScalar(gt()).round())},this.getScissor=function(S){return S.copy(vt)},this.setScissor=function(S,z,ne,Q){S.isVector4?vt.set(S.x,S.y,S.z,S.w):vt.set(S,z,ne,Q),we.scissor(Ge.copy(vt).multiplyScalar(gt()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(S){we.setScissorTest(yt=S)},this.setOpaqueSort=function(S){Ve=S},this.setTransparentSort=function(S){Nt=S},this.getClearColor=function(S){return S.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(S=!0,z=!0,ne=!0){let Q=0;if(S){let ee=!1;if(de!==null){let ue=de.texture.format;ee=g.has(ue)}if(ee){let ue=de.texture.type,$e=p.has(ue),De=Ze.getClearColor(),ke=Ze.getClearAlpha(),st=De.r,ht=De.g,St=De.b;$e?(M[0]=st,M[1]=ht,M[2]=St,M[3]=ke,U.clearBufferuiv(U.COLOR,0,M)):(b[0]=st,b[1]=ht,b[2]=St,b[3]=ke,U.clearBufferiv(U.COLOR,0,b))}else Q|=U.COLOR_BUFFER_BIT}z&&(Q|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&U.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),te=S},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),q!==null&&q.dispose(),Ze.dispose(),Le.dispose(),ce.dispose(),dt.dispose(),at.dispose(),C.dispose(),ge.dispose(),$.dispose(),Oe.dispose(),Be.dispose(),pe.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",zn),ve.removeEventListener("sessionend",Ur),Wn.stop()};function We(S){S.preventDefault(),jr("WebGLRenderer: Context Lost."),V=!0}function et(){jr("WebGLRenderer: Context Restored."),V=!1;let S=jt.autoReset,z=Re.enabled,ne=Re.autoUpdate,Q=Re.needsUpdate,ee=Re.type;ot(),jt.autoReset=S,Re.enabled=z,Re.autoUpdate=ne,Re.needsUpdate=Q,Re.type=ee}function ze(S){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function _t(S){let z=S.target;z.removeEventListener("dispose",_t),rn(z)}function rn(S){Ye(S),at.remove(S)}function Ye(S){let z=at.get(S).programs;z!==void 0&&(z.forEach(function(ne){pe.releaseProgram(ne)}),(S.isShaderMaterial||S.isNodeMaterial)&&pe.releaseShaderCache(S))}this.renderBufferDirect=function(S,z,ne,Q,ee,ue){z===null&&(z=lt);let $e=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,De=es(S,z,ne,Q,ee);we.setMaterial(Q,$e);let ke=ne.index,st=1;if(Q.wireframe===!0){if(ke=$.getWireframeAttribute(ne),ke===void 0)return;st=2}let ht=ne.drawRange,St=ne.attributes.position,Qe=ht.start*st,bt=(ht.start+ht.count)*st;ue!==null&&(Qe=Math.max(Qe,ue.start*st),bt=Math.min(bt,(ue.start+ue.count)*st)),ke!==null?(Qe=Math.max(Qe,0),bt=Math.min(bt,ke.count)):St!=null&&(Qe=Math.max(Qe,0),bt=Math.min(bt,St.count));let Yt=bt-Qe;if(Yt<0||Yt===1/0)return;Oe.setup(ee,Q,De,ne,ke);let Vt,Ft=oe;if(ke!==null&&(Vt=y.get(ke),Ft=_e,Ft.setIndex(Vt)),ee.isMesh)Q.wireframe===!0?(we.setLineWidth(Q.wireframeLinewidth*gt()),Ft.setMode(U.LINES)):Ft.setMode(U.TRIANGLES);else if(ee.isLine){let Zt=Q.linewidth;Zt===void 0&&(Zt=1),we.setLineWidth(Zt*gt()),ee.isLineSegments?Ft.setMode(U.LINES):ee.isLineLoop?Ft.setMode(U.LINE_LOOP):Ft.setMode(U.LINE_STRIP)}else ee.isPoints?Ft.setMode(U.POINTS):ee.isSprite&&Ft.setMode(U.TRIANGLES);if(ee.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))Ft.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Zt=ee._multiDrawStarts,Ke=ee._multiDrawCounts,Pn=ee._multiDrawCount,Lt=ke?y.get(ke).bytesPerElement:1,Oi=at.get(Q).currentProgram.getUniforms();for(let yn=0;yn<Pn;yn++)Oi.setValue(U,"_gl_DrawID",yn),Ft.render(Zt[yn]/Lt,Ke[yn])}else if(ee.isInstancedMesh)Ft.renderInstances(Qe,Yt,ee.count);else if(ne.isInstancedBufferGeometry){let Zt=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ke=Math.min(ne.instanceCount,Zt);Ft.renderInstances(Qe,Yt,Ke)}else Ft.render(Qe,Yt)};function ys(S,z,ne,Q){te!==null&&S.isNodeMaterial&&te.setObject(Q,S),Te===!0&&he.setState(S,ne,!1),S.transparent===!0&&S.side===Ai&&S.forceSinglePass===!1?(S.side=Gn,S.needsUpdate=!0,_i(S,z,Q),S.side=ms,S.needsUpdate=!0,_i(S,z,Q),S.side=Ai):_i(S,z,Q)}this.compile=function(S,z,ne=null){ne===null&&(ne=S),te!==null&&te.renderStart(S,z,ne),T=ce.get(ne),T.init(z),R.push(T),ne.traverseVisible(function(ee){ee.isLight&&ee.layers.test(z.layers)&&(T.pushLight(ee),ee.castShadow&&T.pushShadow(ee))}),S!==ne&&S.traverseVisible(function(ee){ee.isLight&&ee.layers.test(z.layers)&&(T.pushLight(ee),ee.castShadow&&T.pushShadow(ee))}),T.setupLights(),te!==null&&te.updateLights(T.state.lightsArray),qe=this.localClippingEnabled,Te=he.init(this.clippingPlanes,qe),Te===!0&&he.setGlobalState(this.clippingPlanes,z),te!==null&&Re.render(T.state.shadowsArray,ne,z);let Q=new Set;return S.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let ue=ee.material;if(ue)if(Array.isArray(ue))for(let $e=0;$e<ue.length;$e++){let De=ue[$e];ys(De,ne,z,ee),Q.add(De)}else ys(ue,ne,z,ee),Q.add(ue)}),T=R.pop(),te!==null&&te.renderEnd(),Q},this.compileAsync=function(S,z,ne=null){let Q=this.compile(S,z,ne);return new Promise(ee=>{function ue(){if(Q.forEach(function($e){let ke=at.get($e).currentProgram;(ke===void 0||ke.isReady())&&Q.delete($e)}),Q.size===0){ee(S);return}setTimeout(ue,10)}Mt.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let zs=null;function an(S){zs&&zs(S)}function zn(){Wn.stop()}function Ur(){Wn.start()}let Wn=new Nf;Wn.setAnimationLoop(an),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(S){zs=S,ve.setAnimationLoop(S),S===null?Wn.stop():Wn.start()},ve.addEventListener("sessionstart",zn),ve.addEventListener("sessionend",Ur),this.render=function(S,z){if(z!==void 0&&z.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;te!==null&&te.renderStart(S,z);let ne=ve.enabled===!0&&ve.isPresenting===!0,Q=q!==null&&(de===null||ne)&&q.begin(P,de);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(q===null||q.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(z),z=ve.getCamera()),S.isScene===!0&&S.onBeforeRender(P,S,z,de),T=ce.get(S,R.length),T.init(z),T.state.textureUnits=dt.getTextureUnits(),R.push(T),be.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Ee.setFromArrayCamera(z):me.setFromProjectionMatrix(be,ei,z.reversedDepth),qe=this.localClippingEnabled,Te=he.init(this.clippingPlanes,qe),L=Le.get(S,x.length),L.init(),x.push(L),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let $e=P.xr.getDepthSensingMesh();$e!==null&&ji($e,z,-1/0,P.sortObjects)}ji(S,z,0,P.sortObjects),L.finish(),te!==null&&te.updateLights(T.state.lightsArray),P.sortObjects===!0&&L.sort(Ve,Nt),wt=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,wt&&Ze.addToRenderList(L,S),this.info.autoReset===!0&&this.info.reset(),Te===!0&&he.beginShadows();let ee=T.state.shadowsArray;if(Re.render(ee,S,z),Te===!0&&he.endShadows(),(Q&&q.hasRenderPass())===!1){let $e=L.opaque,De=L.transmissive;if(T.setupLights(),z.isArrayCamera){let ke=z.cameras;if(De.length>0)for(let st=0,ht=ke.length;st<ht;st++){let St=ke[st];io($e,De,S,St)}wt&&Ze.render(S);for(let st=0,ht=ke.length;st<ht;st++){let St=ke[st];on(L,S,St,St.viewport)}}else De.length>0&&io($e,De,S,z),wt&&Ze.render(S),on(L,S,z)}de!==null&&K===0&&(dt.updateMultisampleRenderTarget(de),dt.updateRenderTargetMipmap(de)),Q&&q.end(P),S.isScene===!0&&S.onAfterRender(P,S,z),Oe.resetDefaultState(),se=-1,fe=null,R.pop(),R.length>0?(T=R[R.length-1],dt.setTextureUnits(T.state.textureUnits),Te===!0&&he.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?L=x[x.length-1]:L=null,te!==null&&te.renderEnd()};function ji(S,z,ne,Q){if(S.visible===!1)return;if(S.layers.test(z.layers)){if(S.isGroup)ne=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(z);else if(S.isLight)T.pushLight(S),S.castShadow&&T.pushShadow(S);else if(S.isSprite){let $e=z.isArrayCamera?Ee:me;if(!S.frustumCulled||S.intersectsFrustum($e)){Q&&je.setFromMatrixPosition(S.matrixWorld).applyMatrix4(be);let De=ge.update(S),ke=S.material;ke.visible&&L.push(S,De,ke,ne,je.z,null,z)}}else if(S.isMesh||S.isLine||S.isPoints){let $e=z.isArrayCamera?Ee:me;if(!S.frustumCulled||S.intersectsFrustum($e)){let De=ge.update(S),ke=S.material;if(Q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),je.copy(S.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),je.copy(De.boundingSphere.center)),je.applyMatrix4(S.matrixWorld).applyMatrix4(be)),Array.isArray(ke)){let st=De.groups;for(let ht=0,St=st.length;ht<St;ht++){let Qe=st[ht],bt=ke[Qe.materialIndex];bt&&bt.visible&&L.push(S,De,bt,ne,je.z,Qe,z)}}else ke.visible&&L.push(S,De,ke,ne,je.z,null,z)}}}let ue=S.children;for(let $e=0,De=ue.length;$e<De;$e++)ji(ue[$e],z,ne,Q)}function on(S,z,ne,Q){let{opaque:ee,transmissive:ue,transparent:$e}=S;T.setupLightsView(ne),Te===!0&&he.setGlobalState(P.clippingPlanes,ne),Q&&we.viewport(Ue.copy(Q)),ee.length>0&&gi(ee,z,ne),ue.length>0&&gi(ue,z,ne),$e.length>0&&gi($e,z,ne),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function io(S,z,ne,Q){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Q.id]===void 0){let Qe=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Q.id]=new _n(1,1,{generateMipmaps:!0,type:Qe?Sn:Vn,minFilter:Ds,samples:Math.max(4,Gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let ue=T.state.transmissionRenderTarget[Q.id],$e=Q.viewport||Ue;ue.setSize($e.z*P.transmissionResolutionScale,$e.w*P.transmissionResolutionScale);let De=P.getRenderTarget(),ke=P.getActiveCubeFace(),st=P.getActiveMipmapLevel();P.setRenderTarget(ue),P.getClearColor(re),Ce=P.getClearAlpha(),Ce<1&&P.setClearColor(16777215,.5),P.clear(),wt&&Ze.render(ne);let ht=P.toneMapping;P.toneMapping=Ri;let St=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),T.setupLightsView(Q),Te===!0&&he.setGlobalState(P.clippingPlanes,Q),gi(S,ne,Q),dt.updateMultisampleRenderTarget(ue),dt.updateRenderTargetMipmap(ue),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let bt=0,Yt=z.length;bt<Yt;bt++){let Vt=z[bt],{object:Ft,geometry:Zt,material:Ke,group:Pn}=Vt;if(Ke.side===Ai&&Ft.layers.test(Q.layers)){let Lt=Ke.side;Ke.side=Gn,Ke.needsUpdate=!0,ln(Ft,ne,Q,Zt,Ke,Pn),Ke.side=Lt,Ke.needsUpdate=!0,Qe=!0}}Qe===!0&&(dt.updateMultisampleRenderTarget(ue),dt.updateRenderTargetMipmap(ue))}P.setRenderTarget(De,ke,st),P.setClearColor(re,Ce),St!==void 0&&(Q.viewport=St),P.toneMapping=ht}function gi(S,z,ne){let Q=z.isScene===!0?z.overrideMaterial:null;for(let ee=0,ue=S.length;ee<ue;ee++){let $e=S[ee],{object:De,geometry:ke,group:st}=$e,ht=$e.material;ht.allowOverride===!0&&Q!==null&&(ht=Q),De.layers.test(ne.layers)&&ln(De,z,ne,ke,ht,st)}}function ln(S,z,ne,Q,ee,ue){te!==null&&ee.isNodeMaterial&&te.setObject(S,ee),S.onBeforeRender(P,z,ne,Q,ee,ue),S.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),ee.onBeforeRender(P,z,ne,Q,S,ue),ee.transparent===!0&&ee.side===Ai&&ee.forceSinglePass===!1?(ee.side=Gn,ee.needsUpdate=!0,P.renderBufferDirect(ne,z,Q,ee,S,ue),ee.side=ms,ee.needsUpdate=!0,P.renderBufferDirect(ne,z,Q,ee,S,ue),ee.side=Ai):P.renderBufferDirect(ne,z,Q,ee,S,ue),S.onAfterRender(P,z,ne,Q,ee,ue)}function Ui(S){let z=0;for(let ne of S)ne.texture!==null&&z++;return z}function _i(S,z,ne){z.isScene!==!0&&(z=lt);let Q=at.get(S),ee=T.state.lights,ue=T.state.shadowsArray,$e=ee.state.version,De=pe.getParameters(S,ee.state,ue,z,ne,T.state.lightProbeGridArray),ke=pe.getProgramCacheKey(De),st=Q.programs;Q.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?z.environment:null,Q.fog=z.fog;let ht=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;Q.envMap=C.get(S.envMap||Q.environment,ht),Q.envMapRotation=Q.environment!==null&&S.envMap===null?z.environmentRotation:S.envMapRotation,st===void 0&&(S.addEventListener("dispose",_t),st=new Map,Q.programs=st,Q.programVariants=new Map);let St=st.get(ke);if(St!==void 0){if(Q.currentProgram===St&&Q.lightsStateVersion===$e)return ks(S,De),St}else De.uniforms=pe.getUniforms(S),te!==null&&S.isNodeMaterial&&te.build(S,ne,De),S.onBeforeCompile(De,P),St=pe.acquireProgram(De,ke),st.set(ke,St),Q.uniforms=De.uniforms;let Qe=Q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Qe.clippingPlanes=he.uniform),ks(S,De),Q.needsLights=Fr(S),Q.lightsStateVersion=$e,Q.needsLights&&(Qe.ambientLightColor.value=ee.state.ambient,Qe.sunLights.value=ee.state.sun,Qe.sunLightShadows.value=ee.state.sunShadow,Qe.directionalLights.value=ee.state.directional,Qe.directionalLightShadows.value=ee.state.directionalShadow,Qe.spotLights.value=ee.state.spot,Qe.spotLightShadows.value=ee.state.spotShadow,Qe.rectAreaLights.value=ee.state.rectArea,Qe.ltc_1.value=ee.state.rectAreaLTC1,Qe.ltc_2.value=ee.state.rectAreaLTC2,Qe.pointLights.value=ee.state.point,Qe.pointLightShadows.value=ee.state.pointShadow,Qe.hemisphereLights.value=ee.state.hemi,Qe.sunShadowMatrix.value=ee.state.sunShadowMatrix,Qe.sunShadowCascade.value=ee.state.sunShadowCascade,Qe.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Qe.spotLightMatrix.value=ee.state.spotLightMatrix,Qe.spotLightMap.value=ee.state.spotLightMap,Qe.pointShadowMatrix.value=ee.state.pointShadowMatrix),Q.numLightProbeGrids=Ui(T.state.lightProbeGridArray),Q.currentProgram=St,Q.uniformsList=null,St}function so(S,z,ne,Q,ee){let ue=at.get(S),$e=ue.currentProgram.id+","+Q+","+ee,De=ue.programVariants.get($e);return De===void 0?(De=_i(S,z,ne),ue.programVariants.set($e,De)):(ue.currentProgram=De,ue.uniformsList=null,ue.outputColorSpace=Q,ue.toneMapping=ee),De}function Fi(S){if(S.uniformsList===null){let z=S.currentProgram.getUniforms();S.uniformsList=wr.seqWithValue(z.seq,S.uniforms)}return S.uniformsList}function ks(S,z){let ne=at.get(S);ne.outputColorSpace=z.outputColorSpace,ne.batching=z.batching,ne.batchingColor=z.batchingColor,ne.instancing=z.instancing,ne.instancingColor=z.instancingColor,ne.instancingMorph=z.instancingMorph,ne.skinning=z.skinning,ne.morphTargets=z.morphTargets,ne.morphNormals=z.morphNormals,ne.morphColors=z.morphColors,ne.morphTargetsCount=z.morphTargetsCount,ne.numClippingPlanes=z.numClippingPlanes,ne.numIntersection=z.numClipIntersection,ne.vertexAlphas=z.vertexAlphas,ne.vertexTangents=z.vertexTangents,ne.toneMapping=z.toneMapping}function es(S,z,ne,Q,ee){z.isScene!==!0&&(z=lt),dt.resetTextureUnits();let ue=z.fog,$e=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?z.environment:null,De=de===null?P.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:At.workingColorSpace,ke=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,st=C.get(Q.envMap||$e,ke),ht=Q.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,St=!!ne.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Qe=!!ne.morphAttributes.position,bt=!!ne.morphAttributes.normal,Yt=!!ne.morphAttributes.color,Vt=Ri;Q.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Vt=P.toneMapping);let Ft=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Zt=Ft!==void 0?Ft.length:0,Ke=at.get(Q),Pn=T.state.lights;if(Te===!0&&(qe===!0||S!==fe)){let Ot=S===fe&&Q.id===se;he.setState(Q,S,Ot)}let Lt=!1,Oi=!1;Q.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==Pn.state.version||ee.isBatchedMesh&&Ke.batching===!1||!ee.isBatchedMesh&&Ke.batching===!0||ee.isBatchedMesh&&Ke.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Ke.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Ke.instancing===!1||!ee.isInstancedMesh&&Ke.instancing===!0||ee.isSkinnedMesh&&Ke.skinning===!1||!ee.isSkinnedMesh&&Ke.skinning===!0||ee.isInstancedMesh&&Ke.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ke.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ke.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ke.instancingMorph===!1&&ee.morphTexture!==null||Ke.envMap!==st||Q.fog===!0&&Ke.fog!==ue||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==he.numPlanes||Ke.numIntersection!==he.numIntersection)||Ke.vertexAlphas!==ht||Ke.vertexTangents!==St||Ke.morphTargets!==Qe||Ke.morphNormals!==bt||Ke.morphColors!==Yt||Ke.morphTargetsCount!==Zt||Ke.numLightProbeGrids!==Ui(T.state.lightProbeGridArray)?Lt=!0:(Ke.outputColorSpace!==De||Ke.toneMapping!==Vt)&&(Oi=!0):(Lt=!0,Ke.__version=Q.version);let yn=Ke.currentProgram;(Lt===!0||Oi===!0)&&(yn=Oi===!0?so(Q,z,ee,De,Vt):_i(Q,z,ee),te&&Q.isNodeMaterial&&te.onUpdateProgram(Q,yn,Ke));let ts=!1,ri=!1,vi=!1,Ct=yn.getUniforms(),qt=Ke.uniforms;if(we.useProgram(yn.program)&&(ts=!0,ri=!0,vi=!0),Q.id!==se&&(se=Q.id,ri=!0),ts||fe!==S){we.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Ct.setValue(U,"projectionMatrix",S.projectionMatrix),Ct.setValue(U,"viewMatrix",S.matrixWorldInverse);let cn=Ct.map.cameraPosition;cn!==void 0&&cn.setValue(U,ut.setFromMatrixPosition(S.matrixWorld)),Gt.logarithmicDepthBuffer&&Ct.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ct.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),fe!==S&&(fe=S,ri=!0,vi=!0)}if(Ke.needsLights&&(Pn.state.sunShadowMap.length>0&&Ct.setValue(U,"sunShadowMap",Pn.state.sunShadowMap,dt),Pn.state.directionalShadowMap.length>0&&Ct.setValue(U,"directionalShadowMap",Pn.state.directionalShadowMap,dt),Pn.state.spotShadowMap.length>0&&Ct.setValue(U,"spotShadowMap",Pn.state.spotShadowMap,dt),Pn.state.pointShadowMap.length>0&&Ct.setValue(U,"pointShadowMap",Pn.state.pointShadowMap,dt)),ee.isSkinnedMesh){Ct.setOptional(U,ee,"bindMatrix"),Ct.setOptional(U,ee,"bindMatrixInverse");let Ot=ee.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),Ct.setValue(U,"boneTexture",Ot.boneTexture,dt))}ee.isBatchedMesh&&(Ct.setOptional(U,ee,"batchingTexture"),Ct.setValue(U,"batchingTexture",ee._matricesTexture,dt),Ct.setOptional(U,ee,"batchingIdTexture"),Ct.setValue(U,"batchingIdTexture",ee._indirectTexture,dt),Ct.setOptional(U,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Ct.setValue(U,"batchingColorTexture",ee._colorsTexture,dt));let Mn=ne.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&F.update(ee,ne,yn),(ri||Ke.receiveShadow!==ee.receiveShadow)&&(Ke.receiveShadow=ee.receiveShadow,Ct.setValue(U,"receiveShadow",ee.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&z.environment!==null&&(qt.envMapIntensity.value=z.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=Mv()),ri){if(Ct.setValue(U,"toneMappingExposure",P.toneMappingExposure),Ke.needsLights&&xi(qt,vi),ue&&Q.fog===!0&&Ae.refreshFogUniforms(qt,ue),Ae.refreshMaterialUniforms(qt,Q,Ie,nt,T.state.transmissionRenderTarget[S.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){let Ot=E,cn=0;for(let Xn of T.state.lightProbeGridArray)Xn.texture!==null&&(Ot.textures[cn]=Xn.texture,Ot.min[cn]=Xn.boundingBox.min,Ot.max[cn]=Xn.boundingBox.max,Ot.resolution[cn]=Xn.resolution,Ot.intensity[cn]=Xn.intensity,cn++);for(let Xn in Ot)Ot[Xn].length=cn;qt.probesSH.value=Ot.textures,qt.probesMin.value=Ot.min,qt.probesMax.value=Ot.max,qt.probesResolution.value=Ot.resolution,qt.probesIntensity.value=Ot.intensity}wr.upload(U,Fi(Ke),qt,dt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(wr.upload(U,Fi(Ke),qt,dt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ct.setValue(U,"center",ee.center),Ct.setValue(U,"modelViewMatrix",ee.modelViewMatrix),Ct.setValue(U,"normalMatrix",ee.normalMatrix),Ct.setValue(U,"modelMatrix",ee.matrixWorld),Q.uniformsGroups!==void 0){let Ot=Q.uniformsGroups;for(let cn=0,Xn=Ot.length;cn<Xn;cn++){let Hs=Ot[cn];Be.update(Hs,yn),Be.bind(Hs,yn)}}return yn}function xi(S,z){S.ambientLightColor.needsUpdate=z,S.sunLights.needsUpdate=z,S.sunLightShadows.needsUpdate=z,S.directionalLights.needsUpdate=z,S.directionalLightShadows.needsUpdate=z,S.pointLights.needsUpdate=z,S.pointLightShadows.needsUpdate=z,S.spotLights.needsUpdate=z,S.spotLightShadows.needsUpdate=z,S.rectAreaLights.needsUpdate=z,S.hemisphereLights.needsUpdate=z}function Fr(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return de},this.setRenderTargetTextures=function(S,z,ne){let Q=at.get(S);Q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),at.get(S.texture).__webglTexture=z,at.get(S.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ne,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,z){let ne=at.get(S);ne.__webglFramebuffer=z,ne.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(S,z=0,ne=0){de=S,ae=z,K=ne;let Q=null,ee=!1,ue=!1;if(S){let De=at.get(S);if(De.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(U.FRAMEBUFFER,De.__webglFramebuffer),Ue.copy(S.viewport),Ge.copy(S.scissor),tt=S.scissorTest,we.viewport(Ue),we.scissor(Ge),we.setScissorTest(tt),se=-1;return}else if(De.__webglFramebuffer===void 0)dt.setupRenderTarget(S);else if(De.__hasExternalTextures)dt.rebindTextures(S,at.get(S.texture).__webglTexture,at.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ht=S.depthTexture;if(De.__boundDepthTexture!==ht){if(ht!==null&&at.has(ht)&&(S.width!==ht.image.width||S.height!==ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(S)}}let ke=S.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(ue=!0);let st=at.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(st[z])?Q=st[z][ne]:Q=st[z],ee=!0):S.samples>0&&dt.useMultisampledRTT(S)===!1?Q=at.get(S).__webglMultisampledFramebuffer:Array.isArray(st)?Q=st[ne]:Q=st,Ue.copy(S.viewport),Ge.copy(S.scissor),tt=S.scissorTest}else Ue.copy(it).multiplyScalar(Ie).round(),Ge.copy(vt).multiplyScalar(Ie).round(),tt=yt;if(ne!==0&&(Q=W),we.bindFramebuffer(U.FRAMEBUFFER,Q)&&we.drawBuffers(S,Q),we.viewport(Ue),we.scissor(Ge),we.setScissorTest(tt),ee){let De=at.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,De.__webglTexture,ne)}else if(ue){let De=z;for(let ke=0;ke<S.textures.length;ke++){let st=at.get(S.textures[ke]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+ke,st.__webglTexture,ne,De)}}else if(S!==null&&ne!==0){let De=at.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,De.__webglTexture,ne)}se=-1};function Ms(S){let z=at.get(S);return(z.__readFormat!==S.format||z.__readType!==S.type)&&(z.__readFormat=S.format,z.__readType=S.type,z.__formatReadable=Gt.textureFormatReadable(S.format),z.__typeReadable=Gt.textureTypeReadable(S.type)),z}this.readRenderTargetPixels=function(S,z,ne,Q,ee,ue,$e,De=0){if(!(S&&S.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=at.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&$e!==void 0&&(ke=ke[$e]),Array.isArray(ke)&&(ke=ke[0]),ke){let st=we.getBoundFramebuffer(U.READ_FRAMEBUFFER);we.bindFramebuffer(U.READ_FRAMEBUFFER,ke);try{let ht=S.textures[De],St=ht.format,Qe=ht.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+De);let bt=Ms(ht);if(bt.__formatReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=S.width-Q&&ne>=0&&ne<=S.height-ee&&U.readPixels(z,ne,Q,ee,Se.convert(St),Se.convert(Qe),ue)}finally{we.bindFramebuffer(U.READ_FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(S,z,ne,Q,ee,ue,$e,De=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=at.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&$e!==void 0&&(ke=ke[$e]),Array.isArray(ke)&&(ke=ke[0]),ke)if(z>=0&&z<=S.width-Q&&ne>=0&&ne<=S.height-ee){let st=we.getBoundFramebuffer(U.READ_FRAMEBUFFER);we.bindFramebuffer(U.READ_FRAMEBUFFER,ke);let ht=S.textures[De],St=ht.format,Qe=ht.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+De);let bt=Ms(ht);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Yt),U.bufferData(U.PIXEL_PACK_BUFFER,ue.byteLength,U.STREAM_READ),U.readPixels(z,ne,Q,ee,Se.convert(St),Se.convert(Qe),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),we.bindFramebuffer(U.READ_FRAMEBUFFER,st);let Vt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await ef(U,Vt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Yt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ue),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Yt),U.deleteSync(Vt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,z=null,ne=0){let Q=Math.pow(2,-ne),ee=Math.floor(S.image.width*Q),ue=Math.floor(S.image.height*Q),$e=z!==null?z.x:0,De=z!==null?z.y:0;dt.setTexture2D(S,0),we.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,ne,0,0,$e,De,ee,ue),we.unbindTexture()},this.copyTextureToTexture=function(S,z,ne=null,Q=null,ee=0,ue=0){let $e,De,ke,st,ht,St,Qe,bt,Yt,Vt=S.isCompressedTexture?S.mipmaps[ue]:S.image;if(ne!==null)$e=ne.max.x-ne.min.x,De=ne.max.y-ne.min.y,ke=ne.isBox3?ne.max.z-ne.min.z:1,st=ne.min.x,ht=ne.min.y,St=ne.isBox3?ne.min.z:0;else{let Ct=Math.pow(2,-ee);$e=Math.floor(S.width*Ct),De=Math.floor(S.height*Ct),S.isDataArrayTexture?ke=Vt.depth:S.isData3DTexture?ke=Math.floor(Vt.depth*Ct):ke=1,st=0,ht=0,St=0}Q!==null?(Qe=Q.x,bt=Q.y,Yt=Q.z):(Qe=0,bt=0,Yt=0);let Ft=Se.convert(z.format),Zt=Se.convert(z.type),Ke;z.isData3DTexture?(dt.setTexture3D(z,0),Ke=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(dt.setTexture2DArray(z,0),Ke=U.TEXTURE_2D_ARRAY):(dt.setTexture2D(z,0),Ke=U.TEXTURE_2D),we.activeTexture(U.TEXTURE0),we.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),we.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),we.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);let Pn=we.getParameter(U.UNPACK_ROW_LENGTH),Lt=we.getParameter(U.UNPACK_IMAGE_HEIGHT),Oi=we.getParameter(U.UNPACK_SKIP_PIXELS),yn=we.getParameter(U.UNPACK_SKIP_ROWS),ts=we.getParameter(U.UNPACK_SKIP_IMAGES);we.pixelStorei(U.UNPACK_ROW_LENGTH,Vt.width),we.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Vt.height),we.pixelStorei(U.UNPACK_SKIP_PIXELS,st),we.pixelStorei(U.UNPACK_SKIP_ROWS,ht),we.pixelStorei(U.UNPACK_SKIP_IMAGES,St);let ri=S.isDataArrayTexture||S.isData3DTexture,vi=z.isDataArrayTexture||z.isData3DTexture;if(S.isDepthTexture){let Ct=at.get(S),qt=at.get(z),Mn=at.get(Ct.__renderTarget),Ot=at.get(qt.__renderTarget);we.bindFramebuffer(U.READ_FRAMEBUFFER,Mn.__webglFramebuffer),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let cn=0;cn<ke;cn++)ri&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,at.get(S).__webglTexture,ee,St+cn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,at.get(z).__webglTexture,ue,Yt+cn)),U.blitFramebuffer(st,ht,st+$e,ht+De,Qe,bt,Qe+$e,bt+De,U.DEPTH_BUFFER_BIT,U.NEAREST);we.bindFramebuffer(U.READ_FRAMEBUFFER,null),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(ee!==0||S.isRenderTargetTexture||at.has(S)){let Ct=at.get(S),qt=at.get(z);we.bindFramebuffer(U.READ_FRAMEBUFFER,Z),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,j);for(let Mn=0;Mn<ke;Mn++)ri?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ct.__webglTexture,ee,St+Mn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ct.__webglTexture,ee),vi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,qt.__webglTexture,ue,Yt+Mn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,qt.__webglTexture,ue),ee!==0?U.blitFramebuffer(st,ht,st+$e,ht+De,Qe,bt,Qe+$e,bt+De,U.COLOR_BUFFER_BIT,U.NEAREST):vi?U.copyTexSubImage3D(Ke,ue,Qe,bt,Yt+Mn,st,ht,$e,De):U.copyTexSubImage2D(Ke,ue,Qe,bt,st,ht,$e,De);we.bindFramebuffer(U.READ_FRAMEBUFFER,null),we.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else vi?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Ke,ue,Qe,bt,Yt,$e,De,ke,Ft,Zt,Vt.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(Ke,ue,Qe,bt,Yt,Vt.width,Vt.height,ke,Ft,Vt.data):U.texSubImage3D(Ke,ue,Qe,bt,Yt,$e,De,ke,Ft,Zt,Vt):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ue,Qe,bt,$e,De,Ft,Zt,Vt.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ue,Qe,bt,Vt.width,Vt.height,Ft,Vt.data):U.texSubImage2D(U.TEXTURE_2D,ue,Qe,bt,$e,De,Ft,Zt,Vt);we.pixelStorei(U.UNPACK_ROW_LENGTH,Pn),we.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Lt),we.pixelStorei(U.UNPACK_SKIP_PIXELS,Oi),we.pixelStorei(U.UNPACK_SKIP_ROWS,yn),we.pixelStorei(U.UNPACK_SKIP_IMAGES,ts),ue===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&U.generateMipmap(Ke),we.unbindTexture()},this.initRenderTarget=function(S){at.get(S).__webglFramebuffer===void 0&&dt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?dt.setTextureCube(S,0):S.isData3DTexture?dt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?dt.setTexture2DArray(S,0):dt.setTexture2D(S,0),we.unbindTexture()},this.resetState=function(){ae=0,K=0,de=null,we.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var Pr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Qn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},bv=new Ps(-1,1,1,-1,0,1),iu=class extends Cn{constructor(){super(),this.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $t([0,2,0,0,2,0],2))}},Ev=new iu,vs=class{constructor(e){this._mesh=new Fe(Ev,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,bv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var xc=class extends Qn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof pn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ji.clone(e.uniforms),this.material=new pn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new vs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Za=class extends Qn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},vc=class extends Qn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var yc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new xe);this._width=n.width,this._height=n.height,t=new _n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xc(Pr),this.copyPass.material.blending=qi,this.timer=new Ca}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Za!==void 0&&(a instanceof Za?n=!0:a instanceof vc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Mc=class extends Qn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new rt}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Xf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new rt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Ir=class i extends Qn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new xe(e.x,e.y):new xe(256,256),this.clearColor=new rt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new _n(r,a,{type:Sn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new _n(r,a,{type:Sn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new _n(r,a,{type:Sn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Xf;this.highPassUniforms=Ji.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new pn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new xe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ji.clone(Pr.uniforms),this.blendMaterial=new pn({uniforms:this.copyUniforms,vertexShader:Pr.vertexShader,fragmentShader:Pr.fragmentShader,premultipliedAlpha:!0,blending:On,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new rt,this._oldClearAlpha=1,this._basic=new It,this._fsQuad=new vs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new xe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new pn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new xe(.5,.5)},direction:{value:new xe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new pn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Ir.BlurDirectionX=new xe(1,0);Ir.BlurDirectionY=new xe(0,1);var Ja={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Sc=class extends Qn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ji.clone(Ja.uniforms),this.material=new yr({name:Ja.name,uniforms:this.uniforms,vertexShader:Ja.vertexShader,fragmentShader:Ja.fragmentShader}),this._fsQuad=new vs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},At.getTransfer(this._outputColorSpace)===Ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ia?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===La?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Da?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ls?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ua?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Fa?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Na&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var $a=new G;function si(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;$a.copy(e),$a[n]=0,$a.normalize();let c=.5*a/(a+o),h=1-$a.angleTo(i)/l;return Math.sign($a[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Bt=class i extends vn{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new G,c=new G,h=new G(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,_=u.length/6,v=new G,g=.5/a;for(let p=0,M=0;p<u.length;p+=3,M+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/_)){case 0:v.set(1,0,0),d[M+0]=si(v,c,"z","y",r,n),d[M+1]=1-si(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),d[M+0]=1-si(v,c,"z","y",r,n),d[M+1]=1-si(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),d[M+0]=1-si(v,c,"x","z",r,e),d[M+1]=si(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[M+0]=1-si(v,c,"x","z",r,e),d[M+1]=1-si(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[M+0]=1-si(v,c,"x","y",r,e),d[M+1]=1-si(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),d[M+0]=si(v,c,"x","y",r,e),d[M+1]=1-si(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Xt=(i,e,t)=>new G(i,e,t),sn=i=>new rt(i),su=new rt().setScalar(.72),Tn=(i=>()=>((i=Math.imul(i^i>>>15,1|i)+1831565813|0)>>>0)/4294967296)(77),ru={gold:"#ffbb54",blue:"#5f9bff",mint:"#55e0b8",violet:"#a47bff",warn:"#ff6a4d",teal:"#4fd9d2",ice:"#86b6ff",rose:"#ff86a8"},au={gold:"#ff7a45",blue:"#8a6bff",mint:"#2f9bff",violet:"#ff6fb4",warn:"#ff3f86",teal:"#3f86ff",ice:"#8f7bff",rose:"#ffb06a"};function qf(i,{still:e=!1,keep:t=!1,cards:n=null,WAY:s=1,small:r=()=>innerWidth<861}={}){let a=new mc({canvas:i,antialias:!1,powerPreference:"high-performance"});a.toneMapping=Ls,a.toneMappingExposure=1.05;let o=new mr,l=new Un(28,1,.1,200);l.position.set(0,0,15);{let m=new mr,A=(w,D,k,X,Y)=>{let H=new Fe(new Ht(k,X),new It({color:sn(w).multiplyScalar(D),side:2}));H.position.copy(Y),H.lookAt(0,0,0),m.add(H)};m.background=sn("#050913"),A("#e9f0ff",2.6,8,3,Xt(0,9,2)),A("#7fb0ff",7,2,9,Xt(-9,2,3)),A("#ffc36b",8,1.6,8,Xt(9,1,-2)),A("#9fc2ff",3,10,1,Xt(0,-7,6)),A("#ffffff",4,1.2,5,Xt(4,4,9));let I=new Ar(a);o.environment=I.fromScene(m,.02).texture,I.dispose()}let c=new Ra("#dce8ff",1.4);c.position.set(-4,8,6),o.add(c);let h=new Aa("#ffbb54",22,16,1.6);o.add(h);let u={t:{value:0},tint:{value:sn(ru.gold)},tint2:{value:sn(au.gold)},power:{value:1},wave:{value:9}},f=(m,A,I)=>{let w=document.createElement("canvas");w.width=w.height=m;let D=w.getContext("2d");D.fillStyle="#000",D.fillRect(0,0,m,m),D.lineCap="square";for(let X=0;X<A;X++){let Y=Math.floor(Tn()*4),H=(Tn()-.5)*.62*m,N=.5*m,B=(.17+Tn()*.06)*m,O=B,J=H*.42,ie=Tn()*160,ye=m/1024*(Tn()<.16?4:1.9),Me=(Xe,ct)=>{let en=[[Xe,ct],[-Xe,ct],[ct,Xe],[ct,-Xe]][Y];return[m/2+en[0],m/2+en[1]]},le=(Xe,ct)=>{for(let Ne=0;Ne<12;Ne++){let zt=Me(O+(Xe-O)*Ne/12,J+(ct-J)*Ne/12),Jt=Me(O+(Xe-O)*(Ne+1)/12,J+(ct-J)*(Ne+1)/12);D.strokeStyle=`rgb(255,${Math.floor((ie+(O+(Xe-O)*Ne/12-B)/N*150)%255)},0)`,D.lineWidth=ye,D.beginPath(),D.moveTo(...zt),D.lineTo(...Jt),D.stroke()}O=Xe,J=ct};le(B+(.02+Tn()*.05)*m,J);let Pe=H-J;if(le(O+Math.abs(Pe),H),le(N*(Tn()<.35?.6+Tn()*.3:1.02),H),O<N){let Xe=Me(O,J);D.fillStyle=`rgb(255,${Math.floor(ie)%255},0)`,D.beginPath(),D.arc(Xe[0],Xe[1],ye*2.1,0,7),D.fill()}}let k=new nn(w);return k.anisotropy=8,k},d=(()=>{let A=document.createElement("canvas");A.width=A.height=512;let I=A.getContext("2d");I.fillStyle="#10192c",I.fillRect(0,0,512,512);let w=(k,X,Y,H,N)=>{if(N>5||N>2&&Tn()<.22||Y<18||H<18){let O=14+Tn()*34;if(I.fillStyle=`rgb(${O*.9},${O*1.25},${O*2})`,I.fillRect(k+1,X+1,Y-2,H-2),Tn()<.5){I.fillStyle="rgba(150,190,255,.13)";for(let J=k+3;J<k+Y-3;J+=3)I.fillRect(J,X+3,1,H-6)}return}let B=.3+Tn()*.4;Y>H?(w(k,X,Y*B,H,N+1),w(k+Y*B,X,Y*(1-B),H,N+1)):(w(k,X,Y,H*B,N+1),w(k,X+H*B,Y,H*(1-B),N+1))};w(6,6,500,500,0);let D=new nn(A);return D.colorSpace=kt,D.anisotropy=8,D})(),_=(()=>{let A=document.createElement("canvas");A.width=A.height=512;let I=A.getContext("2d");I.fillStyle="#000",I.fillRect(0,0,512,512);let w=I.createRadialGradient(512/2,512/2,0,512/2,512/2,512*.62);w.addColorStop(0,"#ffffff"),w.addColorStop(.55,"#8a8a8a"),w.addColorStop(1,"#1c1c1c"),I.fillStyle=w;let D=16,k=512/D;for(let Y=0;Y<D;Y++)for(let H=0;H<D;H++)I.globalAlpha=.45+Tn()*.55,I.fillRect(Y*k+2,H*k+2,k-4,k-4);I.globalAlpha=1;let X=new nn(A);return X.colorSpace=kt,X.anisotropy=8,X})(),v=(m,A,I)=>(m.onBeforeCompile=w=>{Object.assign(w.uniforms,{uT:u.t,uTint:u.tint,uP:u.power,uW:u.wave,uB:{value:A}}),w.vertexShader=w.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vL;varying vec3 vN2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=position;vN2=normal;`),w.fragmentShader=w.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vL;varying vec3 vN2;uniform float uT,uP,uW;uniform vec3 uTint;uniform sampler2D uB;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
     if(vN2.y>.5){vec2 q=vL.xz/${I.toFixed(2)}+.5;vec4 b=texture2D(uB,q);float d=length(vL.xz);
      float run=fract(b.g*1.7-uT*.22);float p=smoothstep(.80,.985,run)*step(run,.995);float w=exp(-pow((d-uW)*2.4,2.));
      totalEmissiveRadiance+=uTint*b.r*(.16+p*6.5+w*2.4)*uP+vec3(.05,.13,.36)*b.r*.5;diffuseColor.rgb+=uTint*b.r*.05;}`)},m),g=m=>new Ln({color:"#0d1a30",metalness:.85,roughness:.34,clearcoat:.6,clearcoatRoughness:.2,...m}),p=new Jn({color:"#e2a24a",metalness:1,roughness:.24}),M=new Dt;o.add(M);let b=[],E=(m,A,I={})=>{let w={name:m,obj:A,pos:Xt(0,0,0),rot:new ni,q:new fn,s:1,p1:Xt(0,0,0),q1:new fn,s1:1,lit:0,tp:Xt(0,0,0),tq:new fn,ts:1,wait:0,seed:Tn()*99,...I};return M.add(A),b.push(w),w},L=3.6,T=new Dt;T.add(new Fe(new Bt(L,.13,L,4,.06),v(g({color:"#0a1628",roughness:.5,metalness:.55}),f(2048,230),L)));{let m=new ii(new vn(.05,.03,.16),p,136),A=new Rt,I=new fn,w=0;for(let D=0;D<4;D++)for(let k=0;k<34;k++){let X=(k-16.5)*.098;I.setFromAxisAngle(Xt(0,1,0),D*Math.PI/2),A.compose(Xt(X,-.02,L/2-.02).applyQuaternion(I),I,Xt(1,1,1)),m.setMatrixAt(w++,A)}T.add(m)}E("sub",T);let x=new Dt;x.add(new Fe(new Bt(2.25,.09,2.25,4,.04),v(g({color:"#122544",roughness:.38}),f(1024,120),2.25)));{let m=new ii(new us(.028,10,8),p,324),A=new Rt,I=0;for(let w=0;w<18;w++)for(let D=0;D<18;D++)A.setPosition((w-8.5)*.118,-.075,(D-8.5)*.118),m.setMatrixAt(I++,A);x.add(m)}let R=new Fe(new Bt(1.25,.04,1.25,3,.02),new Jn({color:"#0a1a33",metalness:.4,roughness:.3,emissive:"#7db8ff",emissiveMap:_}));R.position.y=.05,x.add(R);let q=new Fe(new Bt(2.05,.05,2.05,3,.02),new Jn({color:"#1a1208",metalness:.4,roughness:.3,emissive:"#ffa04d",emissiveMap:_}));q.position.y=.07,T.add(q);let P=0;E("carrier",x);let V=new Bt(.5,.2,.5,4,.035),te=new Ht(.43,.43).rotateX(-Math.PI/2),W=new Bt(.512,.018,.512,2,.008),Z=[];for(let m=0;m<12;m++){let A=new Dt,I=m<4;A.add(new Fe(V,g({color:I?"#1a2f55":"#101d35",roughness:.22})));let w=new Fe(te,new Ln({map:d,metalness:.7,roughness:.16,iridescence:1,iridescenceIOR:1.9,iridescenceThicknessMinimum:180,iridescenceThicknessMaximum:520,emissiveMap:d,emissive:"#6f93d8",emissiveIntensity:.55,clearcoat:1,clearcoatRoughness:.05}));if(w.position.y=.102,A.add(w),!I){let X=document.createElement("canvas");X.width=X.height=512;let Y=X.getContext("2d");Y.fillStyle="#0a1630",Y.fillRect(0,0,512,512),Y.strokeStyle="#2c4a86",Y.lineWidth=8,Y.strokeRect(22,22,468,468),Y.fillStyle="#ffffff",Y.textAlign="center",Y.textBaseline="middle",Y.font="720 122px Hanken, sans-serif",[["Meta","ads"],["Google","ads"],["New","images"],["Landing","pages"],["Daily","checks"],["Budgets",""],["Offers",""],["Reports",""]][m-4].filter(Boolean).forEach((N,B,O)=>Y.fillText(N,256,256+(B-(O.length-1)/2)*128));let H=new nn(X);H.colorSpace=kt,H.anisotropy=8,A.userData.lab=w.material=new Ln({color:"#0a1630",emissive:"#ffffff",emissiveMap:H,emissiveIntensity:.95,metalness:.5,roughness:.4,clearcoat:.4,clearcoatRoughness:.3,envMapIntensity:.3})}let D=new It({color:"#ffbb54"}),k=new Fe(W,D);if(k.position.y=-.02,A.add(k),I){let Y=(O,J)=>{let ie=document.createElement("canvas");ie.width=ie.height=512;let ye=ie.getContext("2d");ye.fillStyle=J,ye.fillRect(0,0,512,512),O(ye);let Me=new nn(ie);return Me.colorSpace=kt,Me.anisotropy=8,Me},H=m<2?"#ffbf62":"#bcd8ff",N=O=>{O.strokeStyle="rgba(120,160,230,.20)",O.lineWidth=3;for(let J=0;J<4;J++)for(let ie=0;ie<7;ie++){O.save(),O.translate(512/2,512/2),O.rotate(J*Math.PI/2);let ye=(ie-3)*26;O.beginPath(),O.moveTo(ye*1.6,-512/2+14),O.lineTo(ye*1.6,-512/2+44+Math.abs(ie-3)*7),O.lineTo(ye,-512/2+80),O.stroke(),O.restore()}},B=O=>{O.strokeStyle=H,O.lineWidth=20,O.lineJoin=O.lineCap="round";let J=(ie,ye)=>{O.beginPath(),ie.forEach((Me,le)=>O[le?"lineTo":"moveTo"](Me[0],Me[1])),ye&&O.closePath(),O.stroke()};m===0&&J([[168,150],[368,262],[276,284],[326,372],[286,394],[238,306],[176,372]],1),m===1&&(J([[150,370],[362,370]]),J([[182,318],[182,270]]),J([[256,318],[256,214]]),J([[330,318],[330,150]])),m===2&&(J([[196,176],[116,256],[196,336]]),J([[316,176],[396,256],[316,336]]),J([[286,146],[226,366]])),m===3&&(O.strokeRect(120,220,76,76),O.strokeRect(316,134,76,76),O.strokeRect(316,306,76,76),J([[196,258],[256,258],[256,172],[316,172]]),J([[256,258],[256,344],[316,344]]))};w.material=new Ln({map:Y(O=>N(O),"#040a18"),emissiveMap:Y(O=>{O.shadowColor=H,O.shadowBlur=26,B(O),O.shadowBlur=0,B(O)},"#000"),emissive:"#ffffff",emissiveIntensity:1.5,metalness:.75,roughness:.55,clearcoat:.12,clearcoatRoughness:.4,envMapIntensity:.22})}Z.push(E("block",A,{i:m,edge:D,lit:.35,tl:.35}))}let j=new Dt;{let A=v(new Ln({color:"#0b1830",metalness:.9,roughness:.24,clearcoat:1,clearcoatRoughness:.08}),f(1024,150),1.62);j.add(new Fe(new Bt(1.52,.13,1.52,6,.045),A));let I=new Fe(new Bt(.98,.02,.98,3,.01),new Ln({color:"#050c1a",metalness:.7,roughness:.14,clearcoat:1,clearcoatRoughness:.04}));I.position.y=.066,j.add(I);let w=new Fe(new Bt(1.52+.02,.02,1.52+.02,2,.01),new It({color:"#ffbb54"}));w.position.y=-.035,j.add(w),j.userData.rim=w.material;let D=new ii(new vn(.022,.05,.05),p,96),k=new Rt,X=new fn,Y=0;for(let B=0;B<4;B++)for(let O=0;O<24;O++)X.setFromAxisAngle(Xt(0,1,0),B*Math.PI/2),k.compose(Xt((O-11.5)*.058,-.03,1.52/2+.018).applyQuaternion(X),X,Xt(1,1,1)),D.setMatrixAt(Y++,k);j.add(D);for(let B of[-1,1])for(let O of[-1,1]){let J=new Fe(new Cs(.028,.009,8,20).rotateX(Math.PI/2),p);J.position.set(B*.68,.068,O*.68),j.add(J)}let H=(B,O)=>{let J=new cs(B.map(([ye,Me])=>new xe((ye-24.5)/58,-(Me-24.5)/58))),ie=new Fe(new hs(J,{depth:.03,bevelEnabled:!0,bevelSize:.007,bevelThickness:.012,bevelSegments:4}),O);ie.rotation.x=-Math.PI/2,ie.position.y=.08,j.add(ie)},N=new Jn({color:"#ffb648",emissive:"#ff9420",emissiveIntensity:.4,metalness:.85,roughness:.22});j.userData.k=N,H([[3,4],[46,4],[35,15],[14,15],[14,34],[3,45]],N),H([[19,20],[38,20],[27,31],[19,31]],new Jn({color:"#fffaf1",metalness:.4,roughness:.25,emissive:"#fffaf1",emissiveIntensity:.22}))}E("lid",j);let ae=new Bt(.12,.09,.07,2,.015),K=[];for(let m=0;m<44;m++){let A=new Dt;A.add(new Fe(ae,m%3?g({color:"#2a4169",roughness:.3}):p));let I=new Fe(new vn(.03,.094,.074),p);I.position.x=.05;let w=I.clone();w.position.x=-.05,A.add(I,w),K.push(E("bit",A,{i:m}))}let de=(m,A)=>{let I=new cs,w=m/2;return I.moveTo(-w+A,-w),I.lineTo(w-A,-w),I.quadraticCurveTo(w,-w,w,-w+A),I.lineTo(w,w-A),I.quadraticCurveTo(w,w,w-A,w),I.lineTo(-w+A,w),I.quadraticCurveTo(-w,w,-w,w-A),I.lineTo(-w,-w+A),I.quadraticCurveTo(-w,-w,-w+A,-w),I},se=(m,A={})=>new pn({transparent:!0,depthWrite:!1,blending:On,uniforms:{c:{value:sn(m)},b:{value:A.b??.07},f:{value:A.f??1.1}},vertexShader:"varying vec3 n,v;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}",fragmentShader:"uniform vec3 c;uniform float b,f;varying vec3 n,v;void main(){float k=pow(1.-abs(dot(normalize(n),normalize(v))),2.);gl_FragColor=vec4(c*(b+f*k),1.);}"}),fe=(m,A=1)=>{let I=new It({color:sn(m).multiplyScalar(A)});return I.userData.c=sn(m),I},Ue=(m,A=1)=>new la({color:sn(m).multiplyScalar(A),transparent:!0}),Ge=(()=>{let m=document.createElement("canvas");m.width=m.height=128;let A=m.getContext("2d"),I=A.createRadialGradient(64,64,0,64,64,64);return I.addColorStop(0,"rgba(255,255,255,.9)"),I.addColorStop(.35,"rgba(255,255,255,.32)"),I.addColorStop(1,"rgba(255,255,255,0)"),A.fillStyle=I,A.fillRect(0,0,128,128),new nn(m)})(),tt=(m,A,I,w,D,k=.5)=>{let X=new Fe(new Ht(A,A).rotateX(-Math.PI/2),new It({map:Ge,color:sn(m),transparent:!0,opacity:k,blending:On,depthWrite:!1}));return X.position.set(I,.012,w),D.add(X),X},re=new Dt,Ce=new Ln({color:"#4a69a6",metalness:1,roughness:.3,clearcoat:.7,clearcoatRoughness:.15});{let m=de(3.7,.42);m.holes.push(de(3.36,.3));let A=new Fe(new hs(m,{depth:.2,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:4,curveSegments:18}),Ce);A.rotation.x=-Math.PI/2,A.position.y=-.2,re.add(A);let I=new Fe(new hs(de(3.62,.42),{depth:.14,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:3,curveSegments:18}),Ce);I.rotation.x=-Math.PI/2,I.position.y=-.44,re.add(I);let w=document.createElement("canvas");w.width=w.height=1024;let D=w.getContext("2d");D.strokeStyle="#ffb95a",D.lineWidth=3;for(let J of[0,1])for(let ie=0;ie<4;ie++){D.save(),J&&(D.translate(1024,1024),D.rotate(Math.PI));let ye=ie*17;D.beginPath(),D.moveTo(90,300+ye),D.lineTo(230+ye*.4,300+ye),D.lineTo(300+ye*.4,230+ye),D.lineTo(470+ye*.4,230+ye),D.lineTo(540+ye*.4,160+ye),D.lineTo(900-ye,160+ye),D.stroke(),D.restore()}let k=new nn(w);k.anisotropy=8;let X=new Fe(new Bt(3.4,.05,3.4,4,.02),new Ln({color:"#070b14",metalness:.2,roughness:.09,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:.7}));X.position.y=-.025,re.add(X);let Y=new Fe(new Ht(3.3,3.3).rotateX(-Math.PI/2),new It({map:k,transparent:!0,blending:On,opacity:.75,depthWrite:!1}));Y.position.y=.004,re.add(Y);let H=new ii(new vn(.028,.13,.03),p,96),N=new Rt,B=new fn,O=0;for(let J=0;J<4;J++)for(let ie of[-.85,.85])for(let ye=0;ye<12;ye++)B.setFromAxisAngle(Xt(0,1,0),J*Math.PI/2),N.compose(Xt(ie+(ye-5.5)*.05,-.12,1.885).applyQuaternion(B),B,Xt(1,1,1)),H.setMatrixAt(O++,N);re.add(H)}E("tray",re);let Je=(m,A,I,w,D,k)=>{let X=new Dt,Y=fe(D,k),H=(N,B,O,J,ie,ye)=>{let Me=new Fe(new vn(N,B,O),Y);Me.position.set(J,ie,ye),X.add(Me)};for(let N of[-1,1])for(let B of[-1,1])H(m,w,w,0,N*A/2,B*I/2);for(let N of[-1,1])for(let B of[-1,1])H(w,A,w,N*m/2,0,B*I/2);for(let N of[-1,1])for(let B of[-1,1])H(w,w,I,N*m/2,B*A/2,0);return X},nt=(m,A)=>{let I=m.length>4,w=document.createElement("canvas");w.width=I?384:256,w.height=96;let D=w.getContext("2d");D.fillStyle="#07131a",D.beginPath(),D.roundRect(4,4,w.width-8,88,26),D.fill(),D.strokeStyle=A,D.lineWidth=5,D.stroke(),D.fillStyle="#eafff8",D.font="700 56px Hanken, sans-serif",D.textAlign="center",D.textBaseline="middle",D.fillText(m,w.width/2,51);let k=new nn(w);k.colorSpace=kt;let X=new ra(new _r({map:k,transparent:!0,depthTest:!1}));return X.scale.set(.62,.2325,1),X},Ie=(m,A=1)=>{let I=document.createElement("canvas");I.width=680,I.height=860;let w=I.getContext("2d"),D="Hanken, sans-serif";w.fillStyle="#0d1d3b",w.fillRect(0,0,680,860);let k=(N,B,O,J,ie,ye)=>{w.fillStyle=ye,w.beginPath(),w.roundRect(N,B,O,J,ie),w.fill()},X=(N,B,O,J,ie,ye=650,Me="left")=>{w.fillStyle=ie,w.font=`${ye} ${J}px ${D}`,w.textAlign=Me,w.textBaseline="middle",w.fillText(N,B,O)},Y=(N,B,O)=>{let J=w.createLinearGradient(N-70*O,0,N+70*O,0);J.addColorStop(0,"#c8d8f5"),J.addColorStop(.35,"#ffffff"),J.addColorStop(1,"#8fa9d8"),w.fillStyle="#ffb648",w.beginPath(),w.roundRect(N-44*O,B-132*O,88*O,42*O,8*O),w.fill(),w.fillStyle=J,w.beginPath(),w.roundRect(N-68*O,B-88*O,136*O,210*O,26*O),w.fill(),w.fillStyle="#17305f",w.fillRect(N-68*O,B-22*O,136*O,88*O),w.fillStyle="#ffb648",w.fillRect(N-44*O,B+2*O,88*O,10*O),w.fillStyle="#9db8e8",w.fillRect(N-44*O,B+26*O,64*O,8*O)};if(m===0&&(X("Sponsored",48,58,30,"#8fa6cc",500),k(40,100,600,400,26,"#1d3a72"),A>1&&(Y(196,330,.98),Y(484,330,.98)),Y(340,318,A>1?1.12:1.2),X(A>1?"Best seller, 3 pack":"Your best seller",48,556,46,"#ffffff")),m===3){w.fillStyle="#0d1d3b",w.fillRect(0,0,680,860),k(40,44,600,84,42,"#1d3a72"),X("your best seller",84,87,36,"#c5d3ea",520),w.strokeStyle="#c5d3ea",w.lineWidth=7,w.beginPath(),w.arc(580,82,15,0,7),w.moveTo(591,93),w.lineTo(606,108),w.stroke(),X("Ad",48,196,34,"#ffb648",720),X("yourstore.com",104,196,34,"#8fa6cc",500),X("Your best seller, on sale",48,268,44,"#9cc2ff",620);for(let N=0;N<3;N++)k(48,330+N*50,[560,520,360][N],18,9,"#36548c");k(40,500,284,64,32,"#1d3a72"),X("Reviews",182,533,32,"#dfe8f8",580,"center"),k(356,500,284,64,32,"#1d3a72"),X("Subscribe",498,533,32,"#dfe8f8",580,"center")}if(m===1&&(k(40,44,600,456,26,"#1d3a72"),A>1&&(Y(184,302,1.05),Y(496,302,1.05)),Y(340,290,A>1?1.2:1.35),X(A>1?"Best seller, 3 pack":"Your best seller",48,556,46,"#ffffff")),m===2){X("Checkout",48,78,50,"#ffffff"),k(40,136,600,190,22,"#1d3a72"),Y(128,236,.58),X("Your best seller",224,206,38,"#ffffff"),X("One time or subscribe",224,262,30,"#9fb4d8",500);for(let N=0;N<2;N++)k(40,358+N*92,600,72,16,"#14284f"),k(68,388+N*92,[250,180][N],13,6,"#48669c");X("Total",48,556,36,"#c5d3ea")}w.globalCompositeOperation="destination-over",w.globalCompositeOperation="source-over",k(40,738,600,92,46,"#dfe8f8"),X(["Shop now","Add to cart","Pay now","Visit the store"][m],340,785,42,"#0d1d3b",700,"center");let H=new nn(I);return H.colorSpace=kt,H.anisotropy=8,H},Ve=(m="Sale price",A="#ffb648",I="yes",w="#111726")=>{let D=document.createElement("canvas");D.width=620,D.height=128;let k=D.getContext("2d");k.fillStyle=A,k.beginPath(),k.roundRect(6,10,608,108,54),k.fill(),k.fillStyle=w,k.font="750 58px Hanken, sans-serif",k.textBaseline="middle",k.textAlign="center",k.fillText(m,342,66),k.strokeStyle=w,k.lineWidth=13,k.lineCap=k.lineJoin="round",k.beginPath(),I==="yes"?(k.moveTo(58,66),k.lineTo(78,86),k.lineTo(114,46)):(k.moveTo(64,46),k.lineTo(104,86),k.moveTo(104,46),k.lineTo(64,86)),k.stroke();let X=new nn(D);return X.colorSpace=kt,X.anisotropy=8,X},Nt=(m,A,I,w=5)=>{let D=document.createElement("canvas");D.width=680,D.height=860;let k=D.getContext("2d"),X="Hanken, sans-serif";k.fillStyle="#0b2230",k.fillRect(0,0,680,860),k.textBaseline="middle",k.fillStyle="#ffffff",k.font=`680 62px ${X}`,k.fillText(m,48,92),k.fillStyle="#8fc7b8",k.font=`500 36px ${X}`,k.fillText(A,48,160),I.forEach((H,N)=>{let B=60+N*82;k.fillStyle=N===w?"#3fe0ac":"#1f4a55",k.beginPath(),k.roundRect(B,520-H,54,H,12),k.fill(),k.fillStyle=N===w?"#c9ffee":"#6f9aa0",k.font=`600 30px ${X}`,k.textAlign="center",k.fillText("MTWTFSS"[N],B+27,560),k.textAlign="left"});let Y=new nn(D);return Y.colorSpace=kt,Y.anisotropy=8,Y},it=(m,A,I,w,D,k,X)=>{let Y=new Dt,H=1.62,N=2.05;Y.position.set(A*.707,N/2+.1,A*.707),Y.rotation.y=-.785,Y.add(new Fe(new Bt(H+.09,N+.09,.1,4,.045),Ce));let B=new Fe(new Ht(H,N),new It({map:I,toneMapped:!1,color:su}));B.position.z=.056,Y.add(B);let O=null;k&&(O=new Fe(new Ht(H,N),new It({map:k,transparent:!0,opacity:0,toneMapped:!1,color:su})),O.position.z=.066,Y.add(O));let J=Me=>{let le=new It({map:Me,transparent:!0,toneMapped:!1}),Pe=new Fe(new Ht(1.36,.281),le);return Pe.position.set(-.02,-.52,.1),Y.add(Pe),Pe},ie=J(w),ye=D?J(D):null;if(X){let Me=nt(X,"#8fb8ff");Me.position.set(0,1.3,.1),X.length>4&&Me.scale.set(1.15,.29,1),Y.add(Me)}return m.add(Y),{c:Y,dim(Me){B.material.color.setScalar(.72*Me),ie.material.color.setScalar(Me)},set(Me){ye&&(O&&(O.material.opacity=Me,O.visible=Me>.02),ie.visible=Me<.97,ye.visible=Me>.03,ye.position.z=.112,ie.material.opacity=1-Me,ye.material.opacity=Me,ye.scale.setScalar(1+.12*Math.sin(Me*3.14)))}}},vt=1,yt=m=>1-Math.pow(1-m,vt),me=JSON.parse(document.querySelector("main").dataset.words||"{}"),Ee={},Te={},qe={},be=(m,A)=>{let I=Te[m];if(I===void 0)return A;let w=qe[m];return qe[m]=e||w===void 0?I:w+(I-w)*yt(.22)},ut=new Set([...document.querySelectorAll("main>section")].map(m=>m.dataset.cfg));document.querySelector(".tab")&&["load","store","leads","reports","repeat"].forEach(m=>ut.add(m));let je=new fn,lt={},wt=()=>{let m=new Dt;m.scale.setScalar(.001),M.add(m);let A="Hanken, sans-serif",I=g({color:"#101f3f",roughness:.42}),w=2.5,D=3.3,k=(Ne,zt,Jt)=>{let xt=document.createElement("canvas");xt.width=Ne,xt.height=zt;let dn=xt.getContext("2d");dn.textBaseline="middle",Jt(dn,Ne,zt);let An=new nn(xt);return An.colorSpace=kt,An.anisotropy=8,An},X=k(1e3,1320,(Ne,zt,Jt)=>{let xt=Ne.createLinearGradient(0,0,zt,Jt);xt.addColorStop(0,"#234a94"),xt.addColorStop(.5,"#12285a"),xt.addColorStop(1,"#0a1836"),Ne.fillStyle=xt,Ne.fillRect(0,0,zt,Jt),Ne.lineCap=Ne.lineJoin="round";for(let dn=0;dn<15;dn++){let An=70+dn*62,ai=780+dn*97%190;Ne.strokeStyle=dn%4===1?"rgba(255,190,90,.85)":"rgba(130,175,255,.34)",Ne.lineWidth=dn%4===1?5:4,Ne.beginPath(),Ne.moveTo(An,Jt),Ne.lineTo(An,ai+150),Ne.lineTo(An+(dn%2?46:-46),ai+100),Ne.lineTo(An+(dn%2?46:-46),ai),Ne.stroke(),Ne.fillStyle=Ne.strokeStyle,Ne.beginPath(),Ne.arc(An+(dn%2?46:-46),ai,9,0,7),Ne.fill()}Ne.strokeStyle="#ffc766",Ne.lineWidth=5,Ne.beginPath(),Ne.roundRect(38,38,zt-76,Jt-76,26),Ne.stroke(),Ne.fillStyle="#e8effc",Ne.font=`740 132px ${A}`,["The AI","Marketing","Department"].forEach((dn,An)=>Ne.fillText(dn,92,330+An*138)),Ne.fillStyle="#ffd48a",Ne.font=`600 46px ${A}`,Ne.fillText("A free guide from Kevin Freeland",94,752)}),Y=new Image;Y.onload=()=>{X.image.getContext("2d").drawImage(Y,92,104,128,128),X.needsUpdate=!0,e&&qt(0)},Y.src="/space/img/mark.svg";let H=k(900,1200,(Ne,zt,Jt)=>{Ne.fillStyle="#e9effb",Ne.fillRect(0,0,zt,Jt),Ne.fillStyle="#1a2c52",Ne.font=`720 74px ${A}`,Ne.fillText("Six jobs",80,130);for(let xt=0;xt<6;xt++)Ne.fillStyle=["#5f9bff","#ffbb54","#ff86a8","#4fd9d2","#a47bff","#ff8a5c"][xt],Ne.beginPath(),Ne.roundRect(80,230+xt*150,84,84,22),Ne.fill(),Ne.fillStyle="#b9c7e2",Ne.beginPath(),Ne.roundRect(200,240+xt*150,[520,440,560,480,540,400][xt],24,12),Ne.fill(),Ne.beginPath(),Ne.roundRect(200,284+xt*150,[380,520,330,410,300,460][xt],20,10),Ne.fill()}),N=new Jn({color:"#c9d6ee",roughness:.8}),B=new It({map:H,toneMapped:!1,color:new rt().setScalar(.5)}),O=new Fe(new Bt(w+.1,D+.1,.07,3,.03),I);O.position.z=-.19,m.add(O);let J=new Fe(new vn(w-.06,D-.08,.27),N);J.position.z=-.02,m.add(J);let ie=new Fe(new Ht(w-.08,D-.1),B);ie.position.z=.118,m.add(ie);let ye=new Fe(new Bt(.09,D+.1,.42,3,.04),I);ye.position.set(-w/2-.03,0,-.02),m.add(ye);let Me=new Dt;Me.position.set(-w/2-.03,0,.16),m.add(Me);let le=new Fe(new Bt(w+.1,D+.1,.07,3,.03),I);le.position.x=w/2+.03,Me.add(le);let Pe=new Fe(new Ht(w+.03,D+.03),new Jn({map:X,emissiveMap:X,emissive:"#ffffff",emissiveIntensity:.17,metalness:.2,roughness:.5}));Pe.position.set(w/2+.03,0,.0365),Me.add(Pe);let Xe=new Fe(new Ht(4.6,5),new It({map:Ge,transparent:!0,opacity:.36,blending:On,depthWrite:!1}));Xe.position.set(.5,0,-.4),m.add(Xe);let ct=Xe.clone();ct.material=Xe.material.clone(),ct.scale.set(.42,.72,1),ct.position.set(w/2-.1,0,.2),m.add(ct);let en=[["Research","#5f9bff"],["Ads","#ffbb54"],["Creative","#ff86a8"],["Pages and offers","#4fd9d2"],["Email","#a47bff"],["Reporting","#ff8a5c"]].map(([Ne,zt],Jt)=>{let xt=Ne.length>12?1.5:1.08,dn=k(Math.round(xt*340),124,(yi,ro,Nc)=>{yi.fillStyle="#0b1732",yi.fillRect(0,0,ro,Nc),yi.fillStyle=zt,yi.fillRect(0,0,ro,Nc),yi.fillStyle="rgba(255,255,255,.22)",yi.fillRect(0,0,ro,10),yi.fillStyle="#0b1428",yi.font=`700 56px ${A}`,yi.textAlign="right",yi.fillText(Ne,ro-34,Nc/2+3)}),An=new It({map:dn,toneMapped:!1,color:new rt().setScalar(.4)}),ai=new Dt,cp=new Fe(new Bt(xt,.365,.05,3,.024),g({color:zt,roughness:.5,metalness:.3})),Eu=new Fe(new Ht(xt-.02,.345),An);return Eu.position.z=.027,ai.add(cp,Eu),ai.position.set(0,1.3-Jt*.52,.07-Jt*.036),m.add(ai),{b:ai,mat:An,L:xt,u:0}});lt.guide={g:m,s:0,tick:(Ne,zt)=>{m.rotation.x=-1.42*(1-U((zt-.25)/.75)),Me.rotation.y=-(.3+.07*Math.sin(Ne*.7))*Math.min(1,Ne*.8),m.position.x=-.38,m.position.y=.12+.05*Math.sin(Ne*.9),Xe.material.color.copy(u.tint.value),ct.material.color.copy(u.tint.value),ct.material.opacity=.5+.12*Math.sin(Ne*1.3);let Jt=Math.floor(Ne/1.15)%6;en.forEach((xt,dn)=>{let An=Math.min(1,Math.max(0,(Ne-.1-dn*.09)/.42)),ai=An*An*(3-2*An);xt.u+=((e||dn===Jt?1:0)-xt.u)*.09,xt.b.position.x=w/2-xt.L/2+.1+ai*(xt.L-.2)+xt.u*.13,xt.mat.color.setScalar(.46+.3*xt.u)})}}},gt=(m,A)=>{if(!ut.has(m))return;let I=new Dt;I.scale.setScalar(.001),re.add(I),lt[m]={g:I,s:0,tick:A(I)}},U=m=>m<0?0:m>1?1:m*m*(3-2*m);gt("load",m=>{let A=[["META",-1,.55],["GOOGLE",1,1],["NEW ADS",-1,1.45],["PAGES",1,1.9]].map(([I,w,D])=>{let k=nt(I,"#ffb648");return k.scale.set(I.length>4?1.15:.86,.3,1),k.position.set(w*.86,D,w*.86),m.add(k),k});return I=>{let w=I*.16%1,D=U((w-.3)/.1)*(1-U((w-.94)/.06));A.forEach((k,X)=>{k.material.opacity=(1-D)*Math.min(1,Math.max(0,I*1.4-X*.3)),k.position.y=[.55,1,1.45,1.9][X]+.04*Math.sin(I*1.6+X)})}}),gt("store",m=>{let A=it(m,-1.06,Ie(0,3),Ve("Bundle deal"),null,null,"AD"),I=it(m,1.06,Ie(1),Ve("Full price","#ff8a70","no"),Ve("Bundle deal"),Ie(1,3),"PAGE"),w=fe("#ffe2ad",2.2),D=new Fe(new us(.07,14,10),w);m.add(D);let k=tt("#ffb23e",2.6,-.75,-.75,m,.4),X=tt("#ff7a55",2.6,.75,.75,m,.4),Y=sn("#ff7a55"),H=sn("#ffb23e");return N=>{let B=N*.17%1,O=U((B-.36)/.07)*(1-U((B-.95)/.05)),J=-1.1+2.2*U(B/.34);D.position.set(J*.707+.45,.62,J*.707-.45+.9),D.scale.setScalar(B<.36?1:.001),I.set(O),X.material.color.copy(Y).lerp(H,O),X.material.opacity=.3+.4*O,A.c.position.y=1.125+.03*Math.sin(N*1.1),I.c.position.y=1.125+.03*Math.sin(N*1.1+1)}}),gt("leads",m=>{let A="#3f86ff",I=["Quote request","Assigned to a rep","Reply drafted","Reminder set"],w=[];return I.forEach((X,Y)=>{let H=document.createElement("canvas");H.width=940,H.height=408;let N=H.getContext("2d"),B=N.createLinearGradient(0,0,940,408);B.addColorStop(0,"#1d4ba8"),B.addColorStop(1,"#0d2558"),N.fillStyle=B,N.beginPath(),N.roundRect(4,4,932,400,46),N.fill(),N.strokeStyle="#a9caff",N.lineWidth=6,N.stroke(),N.fillStyle="#ffffff",N.font="680 88px Hanken, sans-serif",N.textBaseline="middle",N.fillText(X,64,112),Y===0&&(N.fillStyle="#ff8a70",N.font="680 62px Hanken, sans-serif",N.fillText("Unanswered",64,300)),Y>0&&(N.fillStyle="#8db4f5",N.beginPath(),N.roundRect(64,238,[560,420,640,360][Y],20,10),N.fill(),N.beginPath(),N.roundRect(64,290,[380,520,470,300][Y],20,10),N.fill()),Y>0&&(N.fillStyle="#ffb648",N.beginPath(),N.arc(846,312,44,0,7),N.fill(),N.strokeStyle="#0d2558",N.lineWidth=12,N.lineCap=N.lineJoin="round",N.beginPath(),N.moveTo(824,314),N.lineTo(841,331),N.lineTo(870,294),N.stroke());let O=new nn(H);O.colorSpace=kt,O.anisotropy=8;let J=new It({map:O,transparent:!0,opacity:.3,side:2,depthWrite:!1}),ie=new Fe(new Ht(2.35,1.02).rotateY(-Math.PI/2),J);ie.position.set(1-Y*.86,.6,0),ie.renderOrder=3+Y;let ye=tt(A,2.6,ie.position.x,0,m,0);m.add(ie),w.push({c:ie,m:J,fl:ye,u:0})}),X=>{let Y=be("leads"),H=Y===void 0?Math.floor(X/1.7)%5:Math.min(3,Math.floor(Y+.8));w.forEach((N,B)=>{let O=H>=B&&H<5?H===B?1:.8:0;N.u+=(O-N.u)*(e?1:.08);let J=U(N.u);N.c.position.y=(t?.58+(3-B)*.44:.56+(3-B)*.27)+.02*Math.sin(X*1.4+B),t&&(N.c.position.x=1.25-B*.86),N.m.opacity=(t?0:.035)+(t?1:.965)*J,N.fl.material.opacity=.5*J})}}),gt("reports",m=>{let A=me.rep,I=it(m,-1.06,A?Nt("Your store","What sold",[120,150,110,170,190,300,210]):Nt("Your store","Orders by day paid",[120,150,110,170,190,330,210]),Ve(A?"Real orders":"Saturday","#3fe0ac")),w=A?it(m,1.06,Nt(A,"What it counted",[210,250,200,270,290,370,310]),Ve("Counts more","#ff8a70","no"),Ve("Compared","#3fe0ac"),Nt(A,"Next to your store",[120,150,110,170,190,300,210])):it(m,1.06,Nt("Weekly report","Orders by day shipped",[190,330,170,140,150,120,60],1),Ve("Tuesday","#ff8a70","no"),Ve("Saturday","#3fe0ac"),Nt("Weekly report","Orders by day paid",[120,150,110,170,190,330,210])),D=new Fe(new vn(.5,.05,.05),fe("#3fe0ac",1.2));D.rotation.y=-.785,D.position.y=.6,m.add(D),tt("#3fe0ac",2.6,-.75,-.75,m,.4);let k=tt("#ff7a55",2.6,.75,.75,m,.4),X=sn("#ff7a55"),Y=sn("#3fe0ac");return H=>{let N=be("reports"),B=H*.17%1,O=N===void 0?U((B-.36)/.07)*(1-U((B-.95)/.05)):U((N-2)/.55);if(N!==void 0){let J=U((N-.75)/.6);w.c.scale.setScalar(.72+.28*J),w.c.userData.dy=(J-1)*.9,w.dim(.16+.84*J),I.dim(.72+.28*(1-Math.min(1,Math.abs(N-.5))))}w.set(O),D.scale.x=Math.max(.001,O),k.material.color.copy(X).lerp(Y,O),I.c.position.y=1.125+.03*Math.sin(H*1.1),w.c.position.y=1.125+.03*Math.sin(H*1.1+1)+(w.c.userData.dy||0)}});let gn=m=>{let w=4.2+2*Math.PI*.66,D=(m%1+1)%1*w;if(D<2*1.05)return[-1.05+D,-.66,0];if(D-=2*1.05,D<Math.PI*.66){let X=-Math.PI/2+D/.66;return[1.05+Math.cos(X)*.66,Math.sin(X)*.66,-D/.66]}if(D-=Math.PI*.66,D<2*1.05)return[1.05-D,.66,Math.PI];D-=2*1.05;let k=Math.PI/2+D/.66;return[-1.05+Math.cos(k)*.66,Math.sin(k)*.66,Math.PI-D/.66]},Mt=m=>{let A=document.createElement("canvas");A.width=680,A.height=860;let I=A.getContext("2d"),w="Hanken, sans-serif";I.fillStyle="#1a1440",I.fillRect(0,0,680,860),I.textBaseline="middle";let D=(Y,H,N,B,O,J)=>{I.fillStyle=J,I.beginPath(),I.roundRect(Y,H,N,B,O),I.fill()},k=(Y,H,N,B,O,J=640)=>{I.fillStyle=O,I.font=`${J} ${B}px ${w}`,I.fillText(Y,H,N)};if(m===0){k(me.doc||"Ad draft",48,88,62,"#fff"),D(40,150,600,250,24,"#2c2269"),k("Summer sale",84,238,66,"#fff",720),k("Ended Friday",84,316,46,"#c9b8ff",560);for(let Y=0;Y<2;Y++)D(48,446+Y*46,[540,400][Y],20,10,"#4b3f96")}else k("Current offers",48,88,62,"#fff"),["Fall bundle","Free shipping","Subscribe"].forEach((Y,H)=>{D(40,150+H*122,600,100,22,"#2c2269"),k(Y,150,200+H*122,46,"#fff",580),I.fillStyle="#b79bff",I.beginPath(),I.arc(94,200+H*122,26,0,7),I.fill(),I.strokeStyle="#1a1440",I.lineWidth=9,I.lineCap=I.lineJoin="round",I.beginPath(),I.moveTo(82,201+H*122),I.lineTo(91,211+H*122),I.lineTo(107,190+H*122),I.stroke()});let X=new nn(A);return X.colorSpace=kt,X.anisotropy=8,X};gt("repeat",m=>{let A=it(m,-1.06,Mt(0),Ve("Expired offer","#ff8a70","no"),Ve("Sent to editor","#c3a8ff")),I=it(m,1.06,Mt(1),Ve("Live today","#c3a8ff")),w=tt("#ff7a55",2.6,-.75,-.75,m,.4),D=sn("#ff7a55"),k=sn("#8f62ff");tt("#8f62ff",2.6,.75,.75,m,.45);let X=new Fe(new vn(1.6,.03,.03),fe("#e4d8ff",1.8));return X.position.set(-.75,1,-.75),X.rotation.y=-.785,m.add(X),Y=>{let H=Y*.17%1,N=U((H-.4)/.07)*(1-U((H-.95)/.05)),B=H<.4?H/.4*2%1:1;X.position.y=2.05-1.8*B,X.position.x=-.75-.06,X.position.z=-.75+.12,X.visible=H<.4,A.set(N),w.material.color.copy(D).lerp(k,N),A.c.position.y=1.125+.03*Math.sin(Y*1.1),I.c.position.y=1.125+.03*Math.sin(Y*1.1+1)}}),gt("hours",m=>{let A=(()=>{let Me=document.createElement("canvas");Me.width=200,Me.height=272;let le=Me.getContext("2d");le.strokeStyle="#fff",le.lineWidth=9,le.beginPath(),le.roundRect(12,12,176,248,30),le.stroke(),le.globalAlpha=.85,le.lineWidth=12,le.lineCap="round",le.beginPath(),le.arc(100,136,46,0,7),le.moveTo(100,136),le.lineTo(100,106),le.moveTo(100,136),le.lineTo(122,148),le.stroke();let Pe=new nn(Me);return Pe.anisotropy=8,Pe})(),I=44,w=new Bt(.6,.4,.78,4,.06),D=new ii(w,new Ln({color:"#ffffff",metalness:.72,roughness:.2,clearcoat:1,clearcoatRoughness:.08,emissive:"#0d3a66",emissiveIntensity:.5}),I),k=new ii(new Ht(.5,.68).rotateX(-Math.PI/2),new It({map:A,color:"#c9fff6",transparent:!0,depthWrite:!1,blending:On}),I),X=new Rt,Y=new fn,H=Xt(0,0,0),N=Xt(1,1,1),B=new Float32Array(I),O=sn("#2f7fe0"),J=sn("#6ff0dd"),ie=new rt;D.frustumCulled=k.frustumCulled=!1;for(let Me=0;Me<I;Me++)D.setColorAt(Me,ie.copy(O).lerp(J,(Me/12|0)/3).multiplyScalar(.62));m.add(D,k);let ye=tt("#4fd9d2",4.4,0,0,m,.35);return(Me,le)=>{let Pe=Ee.hours??11;for(let Xe=0;Xe<I;Xe++){let ct=Xe<Pe?1:0,en=yt(ct?.13:.3);ct&&Xe&&B[Xe-1]<.1||(B[Xe]+=(ct-B[Xe])*(e?1:en));let Ne=B[Xe],zt=Xe/12|0,Jt=(Xe%4-1.5)*.72,xt=((Xe%12>>2)-1)*.92,dn=U(Math.min(1,Ne*2.2));H.set(Jt,.23+zt*.46+(1-Ne)*2.1,xt),N.setScalar(Math.max(.001,dn)),X.compose(H,Y,N),D.setMatrixAt(Xe,X),H.y+=.204*dn,X.compose(H,Y,N),k.setMatrixAt(Xe,X)}D.instanceMatrix.needsUpdate=k.instanceMatrix.needsUpdate=!0,ye.material.opacity=.25+.05*Math.sin(Me*1.3)}});let Gt=(m,A,I={})=>{let w=new ii(m,new Ln({color:"#ffffff",metalness:.72,roughness:.2,clearcoat:1,clearcoatRoughness:.08,...I}),A);return w.frustumCulled=!1,w},we=new Rt,jt=new fn,at=Xt(0,0,0),dt=Xt(1,1,1),C=new rt;gt("grow",m=>{let I=new Bt(.92,.4,.92,4,.06),w=Gt(I,11,{emissive:"#5a3000",emissiveIntensity:.55}),D=new ii(new Bt(.95,.03,.95,2,.012),new It({color:"#ffc766"}),11);w.setColorAt(0,C.set("#8a93a8"));for(let H=0;H<10;H++)w.setColorAt(H+1,C.set("#c97a24").lerp(sn("#ffcf6e"),H/9));D.frustumCulled=!1,m.add(w,D);let k=nt("1x","#8fa6cc"),X=nt("10x","#ffb648");k.scale.set(.62,.2325,1),X.scale.set(.86,.3225,1),m.add(k,X),tt("#ffb23e",3,.7,.7,m,.5);let Y=new Float32Array(10);return H=>{let N=be("grow",U(H*.16%1/.5)),B=N*10*1.08,O=(ie,ye,Me,le,Pe)=>{at.set(ye,Me,le),dt.setScalar(Math.max(.001,Pe)),we.compose(at,jt,dt),w.setMatrixAt(ie,we),at.y+=.02,we.compose(at,jt,dt),D.setMatrixAt(ie,we)};O(0,-.95,.22,-.95,1);let J=0;for(let ie=0;ie<10;ie++){Y[ie]+=((B>ie+.35?1:0)-Y[ie])*(e?1:yt(.2));let ye=U(Y[ie]);O(ie+1,.62,.22+ie*.31+(1-ye)*.9,.62,ye),J=Math.max(J,ye*(ie+1))}w.instanceMatrix.needsUpdate=D.instanceMatrix.needsUpdate=!0,k.position.set(-.95,.86,-.95),X.position.set(.62,.42+J*.31+.32,.62),X.material.opacity=U((N-.75)/.2),k.material.opacity=.9}}),gt("clear",m=>{let A=H=>{let N=document.createElement("canvas");N.width=680,N.height=860;let B=N.getContext("2d");B.textBaseline="middle",H(B,(J,ie,ye,Me,le,Pe)=>{B.fillStyle=Pe,B.beginPath(),B.roundRect(J,ie,ye,Me,le),B.fill()},(J,ie,ye,Me,le,Pe=680)=>{B.fillStyle=le,B.font=`${Pe} ${Me}px Hanken, sans-serif`,B.fillText(J,ie,ye)});let O=new nn(N);return O.colorSpace=kt,O.anisotropy=8,O},I=A((H,N)=>{H.fillStyle="#14202e",H.fillRect(0,0,680,860);let B=5,O=()=>(B=B*16807%2147483647)/2147483647;for(let J=46;J<590;J+=25){let ie=40;for(;ie<620;){let ye=20+O()*82;N(ie,J,Math.min(ye,640-ie),11,5,`rgba(150,168,190,${.22+O()*.3})`),ie+=ye+12}}}),w=A((H,N,B)=>{H.fillStyle="#0b2a38",H.fillRect(0,0,680,860),N(40,44,600,190,26,"#14566a"),B("What we do",76,112,62,"#fff"),N(76,168,430,18,9,"#7fd9d2"),[["Who we help",282],["What to expect",382],["How to start",482]].forEach(([O,J])=>{N(40,J,600,84,22,"#0f3a4b"),H.fillStyle="#4fd9d2",H.beginPath(),H.arc(88,J+42,17,0,7),H.fill(),B(O,130,J+44,42,"#e9fffb",600)})}),D=it(m,0,I,Ve("Hard to follow","#ff8a70","no"),Ve("Easy to read","#4fe0cf"),w);D.c.scale.setScalar(1.18);let k=tt("#ff7a55",3.4,0,0,m,.4),X=sn("#ff7a55"),Y=sn("#4fd9d2");return H=>{let N=be("clear",H*.17%1),B=U((N-.45)/.2);D.set(B),D.c.position.y=1.33+.03*Math.sin(H*1.1),k.material.color.copy(X).lerp(Y,B)}}),gt("stars",m=>{let A=new cs;for(let Y=0;Y<10;Y++){let H=Y%2?.21:.46,N=Math.PI/2+Y*Math.PI/5;A[Y?"lineTo":"moveTo"](Math.cos(N)*H,Math.sin(N)*H)}A.closePath();let I=new hs(A,{depth:.13,bevelEnabled:!0,bevelSize:.035,bevelThickness:.035,bevelSegments:4});I.translate(0,0,-.065);let w=[0,1,2,3,4].map(Y=>{let H=new Ln({color:"#ffb648",metalness:.9,roughness:.2,clearcoat:1,emissive:"#ff9420",emissiveIntensity:.1}),N=new Fe(I,H),B=(Y-2)*.8;N.position.set(B*.707,1,B*.707),N.rotation.y=-.785,m.add(N);let O=tt("#ffb23e",1.3,B*.707,B*.707,m,0);return{o:N,m:H,pl:O,x:B,u:0}}),D=nt("GOOGLE","#8fb8ff"),k=nt("FACEBOOK","#8fb8ff"),X=!!document.querySelector(".changed");for(let[Y,H]of X?[[D,0]]:[[D,-.82],[k,.82]])Y.scale.set(1.15,.29,1),Y.position.set(H*.707-.8,.34,H*.707+.8),m.add(Y);return Y=>{let H=be("stars",U(Y*.18%1*1.4));w.forEach((N,B)=>{N.u+=((H*5.6>B+.7?1:0)-N.u)*(e?1:yt(.13));let O=U(N.u);N.o.position.y=.52+.92*O+.05*Math.sin(Y*1.5+B*.8)*O,N.o.rotation.y=-.785+(1-O)*3.14,N.o.scale.setScalar(.72+.38*O),N.m.color.set("#3a4a68").lerp(C.set("#ffb648"),O),N.m.emissiveIntensity=.55*O,N.pl.material.opacity=.6*O})}}),gt("sale",m=>{let A=(H,N,B)=>it(m,H,Ie(B),Ve("Full price","#8fb8ff","yes"),Ve("Sale price"),Ie(B,3),N),I=A(-1.06,"PAGE",1),w=A(1.06,"AD",0),D=tt("#5f9bff",2.6,-.75,-.75,m,.4),k=tt("#5f9bff",2.6,.75,.75,m,.4),X=sn("#5f9bff"),Y=sn("#ffb23e");return H=>{let N=be("sale",H*.17%1),B=U((N-.5)/.16);I.set(B),w.set(B),D.material.color.copy(X).lerp(Y,B),k.material.color.copy(D.material.color),I.c.position.y=1.125+.03*Math.sin(H*1.1),w.c.position.y=1.125+.03*Math.sin(H*1.1+1)}}),gt("subs",m=>{let A=["1st order","2nd order","3rd order","4th order"].map((I,w)=>{let D=.34+w*.42,k=(w-1.5)*.82,X=new Dt,Y=new Ln({color:w?"#1c5d86":"#4b5a78",metalness:.75,roughness:.22,clearcoat:1,emissive:w?"#0b6a86":"#000000",emissiveIntensity:.4}),H=new Fe(new Bt(.7,D,.7,4,.06),Y);H.position.y=D/2,X.add(H);let N=new Fe(new Bt(.72,.03,.72,2,.012),new It({color:w?"#7ff0e2":"#8fa6cc"}));N.position.y=D,X.add(N);let B=nt(I,w?"#4fd9d2":"#8fa6cc");return B.scale.set(.92,.23,1),B.position.y=D+.3,X.add(B),X.position.set(k*.707,0,k*.707),m.add(X),{o:X,L:B,u:0}});return tt("#4fd9d2",4,0,0,m,.35),I=>{let w=be("subs",U(I*.17%1*1.5));A.forEach((D,k)=>{D.u+=((w*4.6>k+.2?1:0)-D.u)*(e?1:yt(.14));let X=U(D.u);D.o.scale.set(1,Math.max(.001,X),1),D.L.material.opacity=X,D.o.visible=X>.01})}}),gt("calls",m=>{let A=document.createElement("canvas");A.width=A.height=256;let I=A.getContext("2d");I.strokeStyle="#fff",I.lineWidth=10,I.beginPath(),I.roundRect(14,14,228,228,40),I.stroke(),I.translate(128,128),I.scale(4.6,4.6),I.translate(-12,-12),I.fillStyle="#fff",I.fill(new Path2D("M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.200.2 2.400.6 3.600.1.3 0 .7-.2 1z"));let w=new nn(A);w.anisotropy=8;let D=[...Array(8)].map((k,X)=>{let Y=(X%4-1.5)*.8,H=((X>>2)-.5)*1.02,N=new Dt,B=new Ln({color:"#0f3a44",metalness:.8,roughness:.22,clearcoat:1,emissive:"#06805c",emissiveIntensity:0}),O=new It({map:w,transparent:!0,blending:On,depthWrite:!1}),J=new It({color:"#55e0b8",transparent:!0,opacity:0,blending:On,depthWrite:!1,side:2});N.add(new Fe(new Bt(.7,.34,.86,4,.06),B));let ie=new Fe(new Ht(.6,.6).rotateX(-Math.PI/2).rotateY(.785),O);ie.position.y=.175,N.add(ie);let ye=new Fe(new Ma(.4,.44,48).rotateX(-Math.PI/2),J);return ye.position.y=.5,N.add(ye),N.position.set(Y,.19,H),m.add(N),{b:N,m:B,f:O,r:J,rg:ye,u:0}});return k=>{let X=be("calls",U(k*.14%1*1.3));D.forEach((Y,H)=>{Y.u+=((X*8.8>H+.6?1:0)-Y.u)*(e?1:yt(.15));let N=U(Y.u);Y.b.position.y=.19+.34*N+.03*Math.sin(k*2+H)*N,Y.m.emissiveIntensity=.26*N,Y.f.color.setScalar(.22+.62*N);let B=(k*.55+H*.29)%1;Y.rg.scale.setScalar(.8+B*1.1),Y.r.opacity=N*(1-B)*.32})}});let y=0;if(ut.has("lane")){let m=new Dt;m.scale.setScalar(.001),M.add(m);let A="Hanken, sans-serif",I=N=>{let B=document.createElement("canvas");B.width=900,B.height=620;let O=B.getContext("2d"),J=O.createLinearGradient(0,0,900,620);J.addColorStop(0,"#1c3769"),J.addColorStop(1,"#0b1832"),O.fillStyle=J,O.fillRect(0,0,900,620),O.textBaseline="middle",N(O,(ye,Me,le,Pe,Xe,ct)=>{O.fillStyle=ct,O.beginPath(),O.roundRect(ye,Me,le,Pe,Xe),O.fill()},(ye,Me,le,Pe,Xe,ct=640,en="left")=>{O.fillStyle=Xe,O.font=`${ct} ${Pe}px ${A}`,O.textAlign=en,O.fillText(ye,Me,le)});let ie=new nn(B);return ie.colorSpace=kt,ie.anisotropy=8,ie},w=[I((N,B,O)=>{O("Your company",60,92,66,"#fff"),B(60,164,780,104,24,"#0a1630"),O("yourcompany.com",96,217,50,"#b9cdf0",520);for(let J=0;J<3;J++)B(60,308+J*92,64,64,18,J<2?"#ffb648":"#0a1630"),B(156,326+J*92,[520,430,600][J],28,14,"#4d6ea8"),J<2&&(N.strokeStyle="#111726",N.lineWidth=10,N.lineCap=N.lineJoin="round",N.beginPath(),N.moveTo(76,341+J*92),N.lineTo(88,354+J*92),N.lineTo(109,326+J*92),N.stroke())}),I((N,B,O)=>{O("Your guide",60,92,66,"#fff"),["Research","Ads","Pages and offers"].forEach((J,ie)=>{B(60,170+ie*136,780,112,26,ie?"#0f2146":"#ffb648"),O(String(ie+1),112,228+ie*136,56,ie?"#ffb648":"#111726",760,"center"),O(J,180,228+ie*136,52,ie?"#dfe9fb":"#111726",ie?560:700)})}),I((N,B,O)=>{O("Next step",60,92,66,"#fff"),B(60,176,780,180,36,"#0f2146"),O("Keep the guide",450,268,60,"#fff",640,"center"),B(60,392,780,180,36,"#ffb648"),O("See if we\u2019re a fit",450,484,60,"#111726",720,"center")})],D=fe("#ffb23e",.5),k=new Fe(new vn(8.1,.035,.05),D);k.position.set(0,-1.16,0),m.add(k);let X=fe("#ffe2ad",2.4),Y=new Fe(new us(.09,16,12),X);m.add(Y),window.__cards=w.map(N=>N.image);let H=w.map((N,B)=>{let O=new Dt,J=(B-1)*4.02;O.position.set(J,0,0);let ie=new Dt;ie.add(new Fe(new Bt(2.62,1.83,.12,4,.05),Ce));let ye=new It({map:N,toneMapped:!1,color:su}),Me=new Fe(new Ht(2.5,1.722),ye);Me.position.z=.066,ie.add(Me),O.add(ie);let le=new Fe(new Bt(1.9,.1,.9,4,.04),Ce);le.position.y=-1.2,O.add(le);let Pe=fe("#ffb23e",.9),Xe=new Fe(new Bt(1.94,.03,.94,2,.012),Pe);Xe.position.y=-1.2,O.add(Xe);let ct=tt("#ffb23e",3,0,0,O,.4);return ct.position.y=-1.14,m.add(O),{cd:ie,em:Pe,fm:ye,pl:ct}});lt.lane={g:m,s:0,tick:N=>{let B=N*.13%1,O=-4.7+B*9.4;Y.position.set(O,-1.13,.04),H.forEach((J,ie)=>{let ye=U((O-(ie-1)*4.02+.5)*1.6)*(1-U((B-.94)*17)),Me=Math.exp(-Math.pow((O-(ie-1)*4.02)*1.5,2));J.em.color.copy(J.em.userData.c).multiplyScalar(.25+.9*ye+1.2*Me),J.fm.color.setScalar(.5+.5*Math.max(ye,.25)+.12*Me),J.pl.material.opacity=.12+.35*ye+.3*Me,J.cd.position.y=.06*Math.sin(N*.9+ie*1.4)+.05*ye,J.cd.rotation.y=(1-ie)*.13+.04*Math.sin(N*.5+ie),J.cd.rotation.x=-.04})}}}if(ut.has("match")){let m=new Dt;m.scale.setScalar(.001),M.add(m);let A=Ve(),I=0,w=(H,N)=>{let B=new Dt;B.position.x=H;let O=1.95,J=2.466;B.add(new Fe(new Bt(O+.1,J+.1,.12,4,.05),Ce));let ie=new Fe(new Ht(O,J),new It({map:Ie([3,1,2][I++]),toneMapped:!1}));ie.position.z=.066,B.add(ie);let ye=new It({map:A,transparent:!0,toneMapped:!1}),Me=new Fe(new Ht(1.24,.31),ye);Me.position.set(-.2,-.62,.12),B.add(Me);let le=nt(N,"#8fb8ff");return le.scale.set(N.length>4?1.15:.8,.3,1),le.position.set(0,1.56,.1),B.add(le),m.add(B),{c:B,off:Me,om:ye}},D=(()=>{let H=new Fe(new vn(8.6,.03,.04),fe("#ffb23e",.55));return H.position.y=-1.5,m.add(H),H})(),k=[w(-3.5,"AD"),w(0,"PAGE"),w(3.5,"CHECKOUT")],X=fe("#ffe2ad",2),Y=new Fe(new us(.075,14,10),X);m.add(Y),lt.match={g:m,s:0,tick:H=>{let N=Math.min(1,H*.36),B=-4.6+N*9.4;Y.position.set(B,-1.5,.2),Y.scale.setScalar(N<1?1:.001),k.forEach((O,J)=>{let ie=U((B-(J-1)*3.5+.2)*2);O.om.opacity=.16+.84*ie,O.off.scale.setScalar(.92+.08*ie+.1*Math.sin(Math.min(1,ie)*3.14)),O.c.position.y=.06*Math.sin(H*.9+J*1.3)+.06*ie,O.c.rotation.y=(J-1)*-.16+.05*Math.sin(H*.5+J)})}}}if(document.querySelector("[data-cfg=shelf]")){let m=new Dt;m.scale.setScalar(.001),M.add(m);let A="Hanken, sans-serif",w=[["AI","#5f9bff"],["Ads","#ffbb54"],["Leads","#ff86a8"],["Websites","#4fd9d2"],["Search","#a47bff"],["Social","#ff8a5c"],["Content","#55e0b8"],["Planning","#86b6ff"]].map(([k,X],Y)=>{let H=2.5+[.1,-.12,.2,0,-.18,.14,-.06,.08][Y],N=.5,B=1.7,O=new Dt,J=document.createElement("canvas");J.width=200,J.height=1e3;let ie=J.getContext("2d"),ye=ie.createLinearGradient(0,0,200,0);ye.addColorStop(0,"#16306a"),ye.addColorStop(.5,"#1f4288"),ye.addColorStop(1,"#122652"),ie.fillStyle=ye,ie.fillRect(0,0,200,1e3),ie.fillStyle=X,ie.fillRect(0,54,200,22),ie.fillRect(0,900,200,46),ie.fillRect(0,88,200,6),ie.save(),ie.translate(100,500),ie.rotate(-Math.PI/2),ie.fillStyle="#fff",ie.font=`690 104px ${A}`,ie.textAlign="center",ie.textBaseline="middle",ie.fillText(k,0,4),ie.restore();let Me=new nn(J);Me.colorSpace=kt,Me.anisotropy=8,O.add(new Fe(new Bt(N,H,B,4,.05),g({color:"#12285a",roughness:.4})));let le=new Fe(new vn(N-.1,H-.1,B-.02),new Jn({color:"#c9d6ee",roughness:.8}));le.position.set(0,.03,-.06),O.add(le);let Pe=new It({map:Me,toneMapped:!1}),Xe=new Fe(new Ht(N-.04,H-.06),Pe);Xe.position.z=B/2+.004,O.add(Xe);let ct=new Fe(new Ht(1.7,3.8),new It({map:Ge,color:sn(X),transparent:!0,opacity:0,blending:On,depthWrite:!1}));return ct.position.z=-.3,O.add(ct),m.add(O),{o:O,h:H,fm:Pe,gl:ct,u:0}}),D=tt("#4fd9d2",6,0,.4,m,.3);D.position.y=-1.5,lt.shelf={g:m,s:0,tick:k=>{let X=Ee.shelf??-1,Y=X>=0?X:Math.floor(k/1.9)%8;w.forEach((H,N)=>{H.u+=((N===Y?1:0)-H.u)*(e?1:yt(.1));let B=U(H.u),O=Ee.solo?1:0;H.o.position.set((N-3.5)*.545*(1-.45*O*B),-1.42+H.h/2+(.42+.16*O)*B+.02*Math.sin(k*1.2+N),(.86+1.15*O)*B-.35*O*(1-B)),H.o.scale.setScalar(1+.16*O*B),H.o.rotation.y=(.1+.22*O)*Math.sin(k*.7)*B,H.o.rotation.x=-.05*B,H.fm.color.setScalar((Ee.solo?.26:.54)+(Ee.solo?.62:.34)*B),H.gl.material.opacity=.34*B})}}}if(n){let m=new Dt;m.scale.setScalar(.001),M.add(m);let A="Hanken, sans-serif",I=1.62,w=1.02,D=n.length,k=n.map(([Y,H])=>{let N=document.createElement("canvas");N.width=810,N.height=510;let B=N.getContext("2d"),O=B.createLinearGradient(0,0,810,510);O.addColorStop(0,"#24498f"),O.addColorStop(1,"#0c1b3d"),B.fillStyle=O,B.beginPath(),B.roundRect(5,5,800,500,46),B.fill(),B.strokeStyle="#a9caff",B.lineWidth=5,B.stroke(),B.fillStyle="#ffc25c";for(let Pe=0;Pe<5;Pe++){B.beginPath();for(let Xe=0;Xe<10;Xe++){let ct=Xe%2?13:30,en=-Math.PI/2+Xe*Math.PI/5;B[Xe?"lineTo":"moveTo"](88+Pe*72+Math.cos(en)*ct,88+Math.sin(en)*ct)}B.closePath(),B.fill()}B.fillStyle="#fff",B.font=`660 62px ${A}`,B.textBaseline="middle";let J="",ie=192;for(let Pe of Y.split(" "))B.measureText(J+" "+Pe).width>690&&J?(B.fillText(J,56,ie),ie+=74,J=Pe):J=J?J+" "+Pe:Pe;B.fillText(J,56,ie),B.fillStyle="#b9cdf0",B.font=`560 40px ${A}`,B.fillText(H,56,444);let ye=new nn(N);ye.colorSpace=kt,ye.anisotropy=8;let Me=new It({map:ye,transparent:!0,toneMapped:!1,side:2,depthWrite:!1}),le=new Fe(new Ht(I,w),Me);return m.add(le),{o:le,m:Me}}),X=new Fe(new Ht(1.5,5.6),new It({map:Ge,transparent:!0,opacity:.34,blending:On,depthWrite:!1,color:"#ffb23e"}));m.add(X),lt.helix={g:m,s:0,tick:Y=>{X.quaternion.copy(je),X.material.color.copy(u.tint.value),k.forEach((H,N)=>{let B=(N/D+Y*.017)%1,O=B*6.2832*2+Y*.03,J=Math.sin(O),ie=1.75;H.o.position.set(Math.cos(O)*ie,-2.15+B*4.5,J*ie),H.o.rotation.y=Math.PI/2-O;let ye=U(B/.1)*U((1-B)/.1)*U((Math.abs(J)-.22)/.3);H.m.opacity=ye*(J>0?1:.5),H.m.color.setScalar(J>0?.42+.42*J:.16),H.o.renderOrder=J>0?6:2,H.o.scale.setScalar(.9+.14*J),J<0&&(H.o.rotation.y+=Math.PI)})}}}if(ut.has("tasks")){let m=new Dt;m.scale.setScalar(.001),M.add(m);let A="Hanken, sans-serif",I=2.42,w=1.72,D=1.12,k=me.tasks||[["Follow up","with leads"],["Build","reports"],["Check","content"],["Sort customer","requests"],["Copy orders","to a sheet"]],X=Ve("By hand","#ff8a70","no"),Y=Ve("You approve","#3fe0ac"),H=new Fe(new Cs(I,.022,10,120).rotateX(Math.PI/2),fe("#ffb23e",.9));H.position.y=-.62,m.add(H);let N=new Fe(new Cs(I,.09,12,120).rotateX(Math.PI/2),Ce);N.scale.y=.5,N.position.y=-.7,m.add(N);let B=k.map(O=>{let J=document.createElement("canvas");J.width=860,J.height=560;let ie=J.getContext("2d"),ye=ie.createLinearGradient(0,0,860,560);ye.addColorStop(0,"#1f4488"),ye.addColorStop(1,"#0c1c40"),ie.fillStyle=ye,ie.fillRect(0,0,860,560),ie.fillStyle="#fff",ie.font=`690 104px ${A}`,ie.textBaseline="middle",O.forEach((zt,Jt)=>ie.fillText(zt,56,104+Jt*116));let Me=new nn(J);Me.colorSpace=kt,Me.anisotropy=8;let le=new Dt;le.add(new Fe(new Bt(w+.09,D+.09,.09,4,.05),Ce));let Pe=new It({map:Me,toneMapped:!1,color:new rt().setScalar(.7)}),Xe=new Fe(new Ht(w,D),Pe);Xe.position.z=.05,le.add(Xe);let ct=zt=>{let Jt=new It({map:zt,transparent:!0,toneMapped:!1}),xt=new Fe(new Ht(1.42,.293),Jt);return xt.position.set(-.04,-.33,.09),le.add(xt),xt},en=ct(X),Ne=ct(Y);return m.add(le),{c:le,fm:Pe,A:en,B:Ne}});lt.tasks={g:m,s:0,tick:O=>{let J=r(),ie=J?3:5,ye=J?1.34:1;H.scale.setScalar(J?.92:1),N.scale.set(J?.92:1,.5,J?.92:1),B.forEach((Me,le)=>{if(Me.c.visible=le<ie,le>=ie)return;let Pe=((O*.052+le/ie+.86)%1+1)%1,Xe=Math.PI/2-Pe*6.2832,ct=U(Pe/.045)*(1-U((Pe-.5)/.05)),en=Math.sin(Xe);Me.c.position.set(Math.cos(Xe)*I*(J?.92:1),(J?.3:.16)+.05*Math.sin(O*1.1+le*2),en*I*(J?.92:1)),Me.c.quaternion.copy(je);let Ne=Math.sin(Math.min(1,Pe/.09)*3.1416);Me.c.scale.setScalar((.9+.1*en+.09*Ne)*ye),Me.A.visible=ct<.97,Me.B.visible=ct>.03,Me.A.material.opacity=1-ct,Me.B.material.opacity=ct,Me.B.position.z=.095,Me.fm.color.setScalar((.52+.24*en)*(.86+.14*ct)+.12*Ne)}),H.material.color.copy(u.tint.value).multiplyScalar(.9)}}}let $=e?0:900,ge=new Cn,pe=new Float32Array($*3),Ae=new Float32Array($*3),Le=new Float32Array($*3),ce=new Float32Array($*2);for(let m=0;m<$;m++){let A=Math.floor(Tn()*11),I=A/11*6.283+.3,w=7+Tn()*3,D=(Tn()-.5)*.12;pe.set([Math.cos(I)*w,-1.6+Math.sin(A*2.4)*1.7+D,Math.sin(I)*w],m*3),Ae.set([Math.cos(I+.5)*3.4,-.9+D*2,Math.sin(I+.5)*3.4],m*3),Le.set([Math.cos(I+.7)*.9,.02,Math.sin(I+.7)*.9],m*3),ce.set([Tn(),.05+Tn()*.035],m*2)}ge.setAttribute("position",new In(pe,3)),ge.setAttribute("b",new In(Ae,3)),ge.setAttribute("c",new In(Le,3)),ge.setAttribute("s",new In(ce,2));let he={value:Xt(1,1,1)},Re={value:1},Ze={value:1},F={value:1},oe=new ca(ge,new pn({transparent:!0,depthWrite:!1,blending:On,uniforms:{uT:u.t,uTint:u.tint,uF:Ze,uPx:F,uR:he},vertexShader:"attribute vec3 b,c;attribute vec2 s;uniform float uT,uPx;varying float vA;void main(){float k=fract(s.x+uT*s.y);float e=k*k*(3.-2.*k);vec3 p=mix(mix(position,b,e),mix(b,c,e),e);vA=smoothstep(0.,.15,k)*(1.-smoothstep(.93,1.,k));vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=uPx*(1.6+5.*pow(fract(s.x*37.),3.))*11./-m.z;}",fragmentShader:"uniform vec3 uTint,uR;uniform float uF;varying float vA;void main(){vec2 sc=gl_FragCoord.xy/uR.xy;float quiet=uR.z>.5?smoothstep(.40,.58,sc.x):smoothstep(.44,.56,sc.y);float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.0,d);gl_FragColor=vec4(mix(uTint,vec3(1.),.35)*2.2,a*vA*uF*mix(.12,1.,quiet));}"}));oe.frustumCulled=!1,M.add(oe);let _e=new ba,Se=new os(new Uint8Array([5,10,20,255]),1,1);Se.needsUpdate=!0;let Oe={horizon:{c:[.585,.352]},ring:{c:[.5,.47]},valley:{c:[.645,.452]},grid:{c:[.5,.96]},dock:{c:[.5,.376]},road:{c:[.5,1.1]},under:{c:[.5,.6]}},Be=new os(new Uint8Array([0,0,0,255]),1,1);Be.needsUpdate=!0;let ot=()=>({value:new xe}),ve=()=>({value:Xt(0,0,0)}),We={uA0:{value:Se},uA1:{value:Se},uD0:{value:Be},uD1:{value:Be},uP0:ve(),uP1:ve(),uR0:ot(),uR1:ot(),uC0:ot(),uC1:ot(),uMix:{value:0},uEdge:{value:0},uN:{value:Se},uSpan:{value:Xt(0,0,0)},uWay:{value:s},uTrip:{value:0},uW:ot(),uM:ot(),uA:{value:1.6},uT:u.t,uTint:u.tint,uTint2:u.tint2,uWarp:{value:0},uDim:{value:1},uWide:{value:1}},et=new Fe(new Ht(2,2),new pn({depthTest:!1,depthWrite:!1,uniforms:We,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D uA0,uA1,uD0,uD1;uniform vec3 uP0,uP1;uniform vec2 uC0,uC1,uR0,uR1;uniform float uMix,uEdge,uWay,uTrip,uA,uT,uWarp,uDim,uWide;uniform vec2 uM,uW;uniform vec3 uTint,uTint2;uniform sampler2D uN;uniform vec3 uSpan;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  vec2 cover(vec2 u){float ia=16./9.;vec2 s=uA>ia?vec2(1.,ia/uA):vec2(uA/ia,1.);return vec2(.5,0.)+vec2((u.x-.5)*s.x,u.y*s.y);}
  // where this screen point lands in the painting once the camera has moved. p = (sideways, down, forward)
  vec3 look(sampler2D dm,vec2 u,vec3 p,vec2 c,vec2 r){vec2 q=uWay>2.5?(cover(vec2(u.x,u.y-r.x))-vec2(.5))/r.y+vec2(.5)-c:cover(u)-c;q.x+=(c.x-.5)*(1.-uWide);vec2 t=vec2(p.x,p.y)+uM*vec2(.022,.016);float D=1.,st=1./14.;vec2 s=q;
   for(int i=0;i<14;i++){s=q*(1.-p.z*D)+t*D;if(texture2D(dm,s+c).r>=D)break;D-=st;}
   float lo=D,hi=min(1.,D+st);for(int i=0;i<4;i++){float m=.5*(lo+hi);s=q*(1.-p.z*m)+t*m;if(texture2D(dm,s+c).r>=m)lo=m;else hi=m;}
   D=max(lo,0.);s=q*(1.-p.z*D)+t*D;return vec3(s+c+vec2(0.,uWay>2.5?0.:p.y*.10),D);}
  vec3 paint(sampler2D t,vec2 s,float w,float d){vec3 H=texture2D(t,s).rgb;H*=1.+.3*sin(uT*.9+H.r*22.+s.x*17.)*smoothstep(.2,.7,max(H.r,H.b));H=pow(max(H,0.),vec3(2.1));float l=dot(H,vec3(.3,.5,.4));return mix(H,l*uTint*1.9,w)*.97*smoothstep(-.05,.04,s.y)*(1.-smoothstep(.88,.99,s.y));}
  void main(){vec2 u=v;vec3 base=mix(vec3(.004,.009,.021),vec3(.007,.015,.034),v.y);vec3 a=vec3(0.),b=a,A=a,B=a;float m=uMix;
   if(uMix<.999){a=look(uD0,u,uP0,uC0,uR0);A=paint(uA0,a.xy,uW.x,a.z);}
   if(uMix>.001){b=look(uD1,u,uP1,uC1,uR1);B=paint(uA1,b.xy,uW.y,b.z);
    if(uWay<1.5){float r=length((cover(u)-uC0)*vec2(1.5,1.))*.55,key=mix(r,a.z,.62);m=smoothstep(key-.16,key+.16,uMix*1.32-.16);}
    else if(uWay<2.5){float e=uEdge-u.y+(b.z-.45)*.34;m=smoothstep(-.17,.17,e);}
    else{float e=uEdge-u.y+(b.z-a.z)*.07;m=smoothstep(-.15,.15,e);}
    if(uMix>.999)m=1.;}
   vec3 c=base+mix(A,B,m);
   float quiet=uWide>.5?mix(.22,1.,smoothstep(.40,.62,v.x)):mix(.15,1.,smoothstep(.45,.62,v.y));
   for(int i=0;i<2;i++){float fi=float(i),z=70.+60.*fi;vec2 g=(u+uM*(.006+.01*fi)-vec2(0.,uTrip*(.10-.05*fi)))*vec2(uA,1.)*z;vec2 id=floor(g);float q=h(id+fi*7.);vec2 f=fract(g)-.5-(vec2(h(id+1.3),h(id+2.7))-.5)*.7;float tw=.55+.45*sin(uT*(.6+2.*h(id+5.))+q*40.);c+=step(.972,q)*smoothstep(.05+.10*h(id+8.),.0,length(f))*tw*vec3(.7,.82,1.)*smoothstep(.3,.6,v.y)*.8*quiet*(1.-smoothstep(.02,.12,mix(a.z,b.z,m)));}
   if(uSpan.z>.01){vec2 n=cover(vec2(u.x,(u.y-uSpan.x-.5)))-vec2(.5,0.);n=(n+uM*.05)/(1.12*abs(uSpan.y));n.x*=sign(uSpan.y);n+=.5;if(n.y>.0&&n.y<1.){vec3 N=texture2D(uN,n).rgb*smoothstep(0.,.16,n.y)*(1.-smoothstep(.74,.97,n.y));N=pow(max(N-.012,0.),vec3(1.9));float l=dot(N,vec3(.3,.5,.4));c*=1.-.72*smoothstep(.004,.05,l);c+=mix(N,l*uTint*1.7,.3)*uSpan.z;}}
   vec2 e=(v-vec2(.68,.5))*vec2(uA,1.);c+=mix(uTint,vec3(.12,.3,.85),.55)*.04*exp(-dot(e,e)*3.);vec2 l1=(v-vec2(.80+.07*sin(uT*.11),.74+.06*cos(uT*.09)))*vec2(uA,1.),l2=(v-vec2(.16+.06*cos(uT*.10),.20+.07*sin(uT*.13)))*vec2(uA,1.);float k1=mix(.010,.040,smoothstep(-.2,.4,uTint.b-uTint.r)),k2=mix(.009,.032,smoothstep(-.2,.4,uTint2.b-uTint2.r));c+=uTint*uTint*k1*exp(-dot(l1,l1)*2.6)+uTint2*uTint2*k2*exp(-dot(l2,l2)*2.8);gl_FragColor=vec4(c*uDim,1.);}`}));et.frustumCulled=!1,et.renderOrder=-9,o.add(et);let ze={},_t=m=>ze[m]||(ze[m]=(()=>{let A={ok:0,c:Oe[m].c},I=0,w=D=>{D.generateMipmaps=!1,D.minFilter=Rn,D.wrapS=D.wrapT=cr,a.initTexture(D),++I===2&&(A.ok=1,e&&qt(0))};return A.t=_e.load("/space/img/"+m+".webp",D=>{D.anisotropy=4,w(D)}),A.d=_e.load("/space/img/"+m+"-d.webp",w),A})()),rn=[];_t("horizon"),setTimeout(()=>{["ring","valley","road","dock","under","grid"].forEach(_t),["span-a","span-b"].forEach(m=>rn.push(_e.load("/space/img/"+m+".webp",A=>{A.generateMipmaps=!1,A.minFilter=Rn,a.initTexture(A),A.ok=1})))},e?0:1400);let Ye=(m,A,I,w=1,D=0,k=0,X=0)=>[m,A,I,w,D,k,X],ys=(m,A)=>{let I=m.i;if(m.name==="tray")return an;if(m.name==="sub")return Ye(0,-.35-A*1.1,0);if(m.name==="carrier")return Ye(0,-.2-A*.35,0);if(m.name==="lid")return Ye(0,.2+A*1.45,0);if(m.name==="block"){if(I<4)return Ye((I%2-.5)*.6,0+A*.45,(I>>1)-.5>0?.3:-.3,1.08);let X=I-4,Y=X>>1,H=(X%2-.5)*.62,N=[[.88,H],[-.88,H],[H,.88],[H,-.88]][Y];return Ye(N[0],-.02+A*.2,N[1],.8)}let w=m.i%4,D=((m.i>>2)-5)*.27,k=[[1.42,D],[-1.42,D],[D,1.42],[D,-1.42]][w];return Ye(k[0],-.24-A*1.02,k[1],1,0,w<2?Math.PI/2:0)},zs=(m,A,I=0,w=1)=>{if(m.name==="tray"||(ln==="drift"||ln==="match")&&m.name!=="block"||m.name==="block"&&(ln==="drift"||ln==="match")&&m.i>3||ln==="match")return an;if(ln==="drift"&&m.i<4){let X=u.t.value;return m.face=m.scr=1,m.tl=.7,Ye([-5,5,-4.9,4.9][m.i],[2.35,2.45,-2.75,-2.6][m.i]+.15*Math.sin(X*.8+m.i*2),0,1.25,1.05+.12*Math.sin(X*.6+m.i),.25*Math.cos(X*.5+m.i),0)}let D=m.seed*2.4,k=A*(.75+.5*(m.seed*7%1));return Ye(Math.cos(D)*k,I+Math.sin(m.seed*5)*1.5,Math.sin(D)*k-1,w,m.seed,m.seed*2,0)},an=Ye(0,.2,0,.001),zn=m=>m.name==="tray"?Ye(0,0,0,1):m.name==="lid"?Ye(0,-.1,0,.001):m.name==="block"?(m.tl=.55,Ye((m.i%4-1.5)*.78,-.82,((m.i>>2)-1)*.8,1.05)):m.name==="carrier"?Ye(0,-1.12,0,1.3):m.name==="sub"?Ye(0,-1.42,0,.9):(A=>Ye(A%2?1.72:-1.72,-1.2,((A>>1)-10.5)*.14,.9))(m.i),Ur=(m,A)=>{let I=u.t.value,w=m.i;if(m.name==="tray")return an;if(m.name==="lid")return Ye(0,1+A,0,2.1);if(m.name==="carrier")return Ye(0,.1+A*.4,0,1.42);if(m.name==="sub")return Ye(0,-.78,0,.93);if(m.name==="block"&&w<4){let Y=ln==="ignite",H=(Y?[2.95,-2.6,-.55,.05]:[2.2,-1.98,-.75,.55])[w]+Math.sin(I*.22)*.12,N=Y?4.6:2.75;return m.tl=.8,m.face=1,Ye(Math.cos(H)*N,.5+(Y?[.9,1.9,2,1.3]:[-.5,.95,.8,-.3])[w]+Math.sin(I*.9+w*1.7)*.12,Math.sin(H)*N,1.5,1+.14*Math.sin(I*.7+w),.22*Math.cos(I*.6+w*2),.1*Math.sin(I*.5+w))}if(m.name==="block"){let Y=w-4,H=Y>>1,N=(Y%2-.5)*.9,B=[[1.28,N],[-1.28,N],[N,1.28],[N,-1.28]][H];return m.tl=.7,Ye(B[0],-.36,B[1],.55)}let D=w%4,k=((w>>2)-5)*.25,X=[[1.36,k],[-1.36,k],[k,1.36],[k,-1.36]][D];return Ye(X[0],-.5,X[1],.9,0,D<2?Math.PI/2:0)},Wn=3,ji=0,on={core:{tint:"gold",tilt:[.74,.24],spin:.1,flow:1,bg:"horizon",f:m=>Ur(m,.05*Math.sin(u.t.value*.8))},pick:{tint:"gold",bg:"ring",tilt:[.86,.42],spin:.06,flow:.7,plate:.35,f:m=>{let A=u.t.value;if(m.name==="tray"||m.name==="carrier"||m.name==="block"&&m.i<4)return an;if(m.name==="sub")return Ye(0,-.62,0,1.16);if(m.name==="lid")return Ye(0,.05,0,.74);if(m.name==="block"){let k=m.i-4,[X,Y]=[[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]][k],H=e?1.5:A/1.9,N=Math.floor(H)*3%8,B=N===k?U(Math.min(1,H%1*3.2))*U(Math.min(1,(1-H%1)*3.2)):0;return m.tl=.35+1.5*B,m.hot=B>.3,m.lab=.34+.8*B,Ye(X*1.34,.02+.85*B,Y*1.34,2.32,0,0,0)}let I=m.i%4,w=((m.i>>2)-5)*.35,D=[[2.02,w],[-2.02,w],[w,2.02],[w,-2.02]][I];return Ye(D[0],-.5,D[1],1.1,0,I<2?Math.PI/2:0)}},tasks:{tint:"gold",bg:"valley",tilt:[.5,.3],spin:.06,flow:.6,plate:1,f:m=>{if(m.name==="tray"||m.name==="block")return an;let A=u.t.value;if(m.name==="lid")return Ye(0,.3+.05*Math.sin(A*.8),0,1.22);if(m.name==="carrier")return Ye(0,-.2,0,.95);if(m.name==="sub")return Ye(0,-.74,0,.66);let I=m.i%4,w=((m.i>>2)-5)*.17,D=[[1,w],[-1,w],[w,1],[w,-1]][I];return Ye(D[0],-.62,D[1],.7,0,I<2?Math.PI/2:0)}},helix:{tint:"gold",bg:"ring",tilt:[.16,0],spin:.05,flow:.6,plate:1,f:m=>m.name==="lid"?Ye(0,-2.05,0,.86,0,.785):m.name==="carrier"?Ye(0,-2.32,0,.98,0,.785):m.name==="sub"?Ye(0,-2.62,0,.86,0,.785):m.name==="bit"?(A=>Ye(Math.cos(A)*2.3,-2.55,Math.sin(A)*2.3,.9,0,-A))(m.i/44*6.283-u.t.value*.07):an},grow:{tint:"gold",f:m=>zn(m)},clear:{tint:"teal",f:m=>zn(m)},stars:{tint:"rose",f:m=>zn(m)},calls:{tint:"mint",f:m=>zn(m)},sale:{tint:"gold",f:m=>zn(m)},subs:{tint:"teal",f:m=>zn(m)},halo:{tint:"gold",bg:"horizon",tilt:[.1,0],spin:.05,flow:1,plate:.2,f:m=>{let A=u.t.value;if(m.name==="bit"){let I=m.i/44*6.283+A*.06;return Ye(Math.cos(I)*2.45,.25+Math.sin(I)*2.45,-1.2,1.35,0,0,I)}return m.name==="block"&&m.i<4?(m.face=m.scr=1,m.tl=.85,Ye([-2.02,-2.16,2.5,2.62][m.i],[1.98,.42,1.75,-.35][m.i]+.13*Math.sin(A*.8+m.i*2),-.2,1.35,1.05+.12*Math.sin(A*.6+m.i),.25*Math.cos(A*.5+m.i),0)):an}},trial:{get tint(){return ji>.45&&ji<1.9?"warn":"gold"},bg:"ring",tilt:[.52,.55],spin:.06,flow:.6,plate:.5,f:m=>{if(m.name==="tray")return an;let A=ji,I=U((A-.4-m.seed*7%1*.15)/.45)*(1-U((A-1.7-m.seed*7%1*.2)/.55)),w=ys(m,.05),D=on.slop.f(m);return m.tl=I>.4&&m.edge?m.tl:.7,w.map((k,X)=>X>3?k+(D[X]%6.283-k)*I:k+(D[X]-k)*I)}},shelf:{tint:"teal",bg:"road",tilt:[.2,-.42],spin:.05,flow:.5,plate:.6,f:m=>m.name==="sub"?Ye(0,-1.78,.1,1.3):m.name==="carrier"?Ye(0,-1.6,.1,1.75):m.name==="bit"?(A=>Ye(Math.cos(A)*3.15,-1.85,Math.sin(A)*3.15,1,0,-A))(m.i/44*6.283-u.t.value*.06):an},hours:{tint:"teal",bg:"road",tilt:[.6,.785],spin:0,flow:0,tray:1,wash:.3,f:m=>zn(m)},fork:{tint:"teal",bg:"road",tilt:[.7,.3],spin:0,flow:.9,plate:1,f:m=>{let A=u.t.value;if(m.name==="block"&&m.i<4){let I=m.i%2?1:-1,w=((e?.35:A*.085)+m.i*.25+(m.i>1?.12:0))%1,D=U(w);m.face=m.scr=1,m.tl=.9;let k=Math.min(1,w*7)*Math.min(1,(1-w)*7);return Ye(I*(.7+4.9*D),.25+.55*Math.sin(w*3.14)+.05*Math.sin(A+m.i),1.1,.95*k+.001,1.15,I*-.25,0)}return Ur(m,.05*Math.sin(A*.8))}},build:{tint:"gold",bg:"grid",wash:.1,dim:.95,tilt:[.62,.62],spin:.08,flow:.6,plate:.5,f:m=>{if(m.name==="tray")return an;let A=u.t.value,I=Wn,w=ys(m,.05),D=on.open.f(m),k=m.name==="sub"||m.name==="bit"?0:m.name==="lid"?2:1,X=U((I-k-.1-m.seed*7%1*.18)/.62);m.edge&&(m.tl=.25+.9*X);let Y=[0,.25,.55][k];return[w[0]+(D[0]*1.25-w[0])*(1-X),w[1]+(D[1]+Y-w[1])*(1-X)+(1-X)*.05*Math.sin(A*1.1+m.seed),w[2]+(D[2]*1.25-w[2])*(1-X),D[3]+(w[3]-D[3])*X,w[4],w[5]+(1-X)*(k===2?.35:0),w[6]]}},open:{tint:"gold",bg:"ring",tilt:[.36,.6],spin:0,flow:.8,f:m=>{let A=ys(m,1.02);return m.name==="sub"&&(A[1]=-1.75),m.name==="lid"&&(A[1]=1.95),m.name==="carrier"&&(A[1]=-.72),m.name==="block"&&(A[1]=m.i<4?1.12:.28),m.name==="bit"&&(A[1]=-1.62),A}},stage:{tint:"violet",bg:"grid",wash:.5,tilt:[.2,.78],spin:.05,flow:.9,f:m=>m.name==="tray"?an:m.name==="lid"?Ye(0,-.9,0,1.15):m.name==="block"?(A=>Ye(Math.cos(A)*3.1,-.45+.16*Math.sin(A*3+u.t.value),Math.sin(A)*3.1,.9,0,-A))(m.i/12*6.283+u.t.value*.12):m.name==="bit"?(A=>Ye(Math.cos(A)*4.1,-.7,Math.sin(A)*4.1,1.1,0,-A))(m.i/44*6.283-u.t.value*.08):Ye(0,m.name==="sub"?-1.25:-1.05,0,m.name==="sub"?1.7:1.5)},lane:{tint:"teal",bg:"valley",wash:.5,dim:.6,tilt:[.12,0],spin:0,flow:0,f:m=>an},slop:{tint:"warn",tilt:[.5,.5],spin:0,flow:.35,bg:"ring",wash:.6,f:m=>{let A=u.t.value,I=m.seed*2.4,w=Math.sin(A*(1.5+m.seed%2)+m.seed*9);if(m.name==="tray")return an;m.edge&&(m.tl=Math.sin(A*9+m.seed*30)>.55?1.8:.05);let D={lid:[-.75,1.35,.2,1.05,.55,.3,.5],carrier:[1.35,.1,-.3,.95,-.5,.6,-.55],sub:[-.55,-1.55,-.6,.8,.35,-.4,.28]}[m.name];if(D)return Ye(D[0]+w*.06,D[1]+w*.08,D[2],D[3],D[4]+w*.1,D[5]+A*.06,D[6]+w*.08);let k=m.name==="bit"?3.1:2.5,X=k*(.72+.28*(m.seed*7%1));return Ye(Math.cos(I)*X+w*.08,Math.sin(m.seed*5)*1.9+w*.1,Math.sin(I)*X*.6+.6,1.25,m.seed*3+w*.15,m.seed*5+A*.12,m.seed*2+w*.12)}},load:{tint:"gold",f:m=>{if(m.name!=="block")return zn(m);let A=u.t.value,I=(e?4:Math.max(0,A-_i-.5))*.16%1,w=U((I-.34)/.16)*(1-U((I-.93)/.07)),D=m.i,k=Math.sin(A*2.2)*.035*D*(1-w);m.tl=w>.5?1.3:Math.sin(A*8+D*3)>.2?1.1:.15,m.hot=w<.4;let X=(D%4-1.5)*.83,Y=((D>>2)-1)*1.02,H=.12+D*.15;return Ye(k*1.6+X*w,H+(.13-H)*w,Y*w+k*.6,1.05+.42*w,0,(1-w)*(D*.35)+0,k*.5)}},store:{tint:"gold",f:m=>zn(m)},leads:{tint:"blue",f:m=>zn(m)},reports:{tint:"mint",f:m=>zn(m)},repeat:{tint:"violet",f:m=>zn(m)},rest:{tint:"gold",bg:"grid",wash:.1,dim:.95,plate:0,tilt:[.98,-.5],spin:.1,flow:.35,f:m=>m.name==="block"&&m.i<4?an:ys(m,.04+.03*Math.sin(u.t.value*.9))},quiet:{tint:"gold",bg:"grid",wash:.1,dim:.95,tilt:[.3,.3],spin:0,flow:0,f:m=>an},calm:{tint:"ice",bg:"dock",wash:.35,dim:.6,tilt:[.3,.3],spin:0,flow:0,f:m=>an},match:{tint:"gold",tilt:[.06,0],spin:0,flow:0,bg:"dock",dim:.85,f:m=>zs(m,6)},guide:{tint:"ice",bg:"dock",wash:.35,dim:.66,tilt:[.12,-.4],spin:0,flow:.6,f:m=>m.name==="sub"?Ye(0,-2.3,0,.92,0,.785):m.name==="carrier"?Ye(0,-2.08,0,.98,0,.785):m.name==="bit"?(A=>Ye(Math.cos(A)*2.5,-2.28,Math.sin(A)*2.5,.9,0,-A))(m.i/44*6.283-u.t.value*.07):an},drift:{tint:"blue",bg:"ring",wash:.35,dim:.8,plate:.85,tilt:[.26,.785],spin:0,flow:.7,f:m=>m.name==="sub"?Ye(0,-2.35,0,1.75):m.name==="carrier"?Ye(0,-2.05,0,1.9):m.name==="bit"?(A=>Ye(Math.cos(A)*4.6,-2.3,Math.sin(A)*4.6,1.3,0,-A))(m.i/44*6.283-u.t.value*.07):an},ignite:{tint:"gold",tilt:[.3,.785],spin:.14,flow:1.6,bg:"horizon",plate:.9,f:m=>m.name==="lid"||m.name==="tray"||m.name==="block"&&m.i<4?an:m.name==="carrier"?Ye(0,-1.35,0,1.5):m.name==="sub"?Ye(0,-1.72,0,1.45):m.name==="block"&&m.i<4?(m.face=m.scr=1,m.tl=.8,Ye([-4.7,-1.6,1.5,4.7][m.i],[2.75,3.25,3.3,2.85][m.i]+.12*Math.sin(u.t.value*.8+m.i*2),0,1.15,1.05+.12*Math.sin(u.t.value*.6+m.i),.25*Math.cos(u.t.value*.5+m.i),0)):m.name==="block"?(A=>Ye(Math.cos(A)*3.35,-1.5+.08*Math.sin(u.t.value+A*3),Math.sin(A)*3.35,1,0,-A))((m.i-4)/8*6.283+u.t.value*.1):(A=>Ye(Math.cos(A)*3.9,-1.6,Math.sin(A)*3.9,1.1,0,-A))(m.i/44*6.283-u.t.value*.07)}};for(let m of["load","store","leads","reports","repeat","grow","clear","stars","calls","sale","subs"])Object.assign(on[m],{tilt:[.6,.785],spin:0,flow:0,tray:1,bg:"valley",wash:.45});ut.has("guide")&&wt();let io=performance.now()/1e3,gi=on.core,ln="core",Ui={x:.24,y:0,s:1},_i=0,so=new xe,Fi=new xe,ks=0,es=[.74,.24],xi=Xt(3,0,0),Fr=1,Ms=0,S=!0,z=0,ne=0,Q=-9,ee=null,ue={a:"core",b:"core",w:0,pa:Ui,pb:Ui},$e=(m,A)=>{A&&(Ui=A),m!==ln&&(ln=m,gi=on[m]||on.core,_i=Q=u.t.value,u.wave.value=0,ee||(ue={a:m,b:m,w:0,pa:Ui,pb:Ui}),e&&qt(0))},De=new ni,ke=sn("#ff9a2e"),st=Xt(0,0,0),ht=new rt,St=new rt,Qe=Xt(0,0,0),bt=Xt(0,0,0),Yt=new fn,Vt=new fn,Ft=null,Zt=m=>m(ue.a)*(1-ue.w)+m(ue.b)*ue.w,Ke=m=>m==="slop"?48:m==="fork"?30:m==="rest"?4:22,Pn=m=>m==="slop"?2.2:m==="rest"?.35:1.4,Lt=m=>m==="core"?1:m==="open"?.45:m==="build"?.15+.75*U((Wn-1)/1.7):on[m].plate||.06,Oi=m=>m*m*(3-2*m),yn=m=>m==="rest"?.7:1,ts=1,ri=(m,A,I,w)=>{let D=ln;ln=m,A.face=A.scr=0,A.hot=!1;let k=on[m].f(A);return ln=D,I.set(k[0],k[1],k[2]),De.set(k[4],k[5],k[6]),w.setFromEuler(De),A.face&&w.premultiply(je),A.scr&&I.applyQuaternion(je),k[3]},vi=(m,A,I,w)=>{s===1?w.set(0,-.12*A/Math.max(1,I),Math.max(0,.1+.17*A/I+.5*Math.pow(Math.max(0,(A-I+.95)/.95),2))):s===2?w.set(0,-Math.min(.4,.62/I)*A,.1):w.set(0,-.16*A,0)},Ct=()=>{let m=ue.trip||{a:gi.bg||"grid",b:gi.bg||"grid",w:0,qa:0,qb:0,la:1,lb:1,edge:0,sc:0},A=_t(m.a),I=_t(m.b),w=on[ue.a].wash||0,D=on[ue.b].wash||0,k=.12,X=ue.w;A.ok&&(We.uA0.value=A.t,We.uD0.value=A.d,We.uC0.value.set(...A.c)),I.ok&&(We.uA1.value=I.t,We.uD1.value=I.d,We.uC1.value.set(...I.c)),e?(We.uP0.value.set(0,0,0),We.uP1.value.set(0,0,0)):(vi(A,m.qa,m.la,We.uP0.value),vi(I,m.qb,m.lb,We.uP1.value));let Y=m.two===void 0?m.a===m.b:!m.two,H=w+(D-w)*X;We.uW.value.set(Y?H:w,Y?H:D),We.uEdge.value=m.edge;{let N=m.span&&!e?rn[m.span.i%2]:null;N&&N.ok?(We.uN.value=N,We.uSpan.value.set(m.span.y,(m.span.i%4>1?-1:1)*(r()?.7:1),m.span.o)):We.uSpan.value.z=0}m.za?(We.uR0.value.set(e?0:m.ra,e?1:m.za),We.uR1.value.set(e?0:m.rb,e?1:m.zb)):(We.uR0.value.set(0,1),We.uR1.value.set(0,1)),We.uTrip.value=e?0:m.sc,We.uMix.value=Y?0:A.ok&&I.ok?m.w:A.ok?0:I.ok?1:0},qt=m=>{let A=e?12:m/1e3,I=e?.05:Math.min(.05,Math.max(.001,A-Ms));if(Ms=A,u.t.value=A,vt=Math.min(6,I*60),ee){ue=ee(m,ln),Wn=be("build",3),ji=e?3:be("trial",0),Wn>2.75&&!ne?(ne=1,u.wave.value=0):Wn<2.4&&(ne=0);let le=ue.w<.5?ue.a:ue.b;le!==ln&&(ln=le,gi=on[le],_i=A,u.wave.value=9)}let w=e?1e3:11-7*Math.exp(-Math.max(0,A-Q)*1),D=1-Math.exp(-I*w*.8);Fi.lerp(so,e?1:1-Math.exp(-I*3)),ht.set(ru[on[ue.a].tint]),St.set(ru[on[ue.b].tint]),u.tint.value.lerp(ht.lerp(St,ue.w),D),ht.set(au[on[ue.a].tint]),St.set(au[on[ue.b].tint]),u.tint2.value.lerp(ht.lerp(St,ue.w),D),h.color.copy(u.tint.value),h.intensity+=(Zt(Ke)-h.intensity)*D,c.intensity+=(Zt(Pn)-c.intensity)*D,Re.value+=(Zt(le=>on[le].flow||0)-Re.value)*D,u.wave.value+=I*2.6,We.uDim.value+=(Zt(le=>(on[le].dim||1)*(r()?le==="core"||le==="ignite"?.92:.74:1))-We.uDim.value)*D,Ct(),We.uM.value.copy(Fi),P+=(Zt(Lt)-P)*D,R.material.emissiveIntensity=.12+2.1*P,q.material.emissiveIntensity=.12+1.9*P;let k=2*Math.tan(l.fov*Math.PI/360)*15,X=k*l.aspect,Y=ue.w,H=(le,Pe)=>le+(Pe-le)*Y,N=on[ue.a].tilt,B=on[ue.b].tilt,O=H(ue.pa.x,ue.pb.x)*X,J=H(ue.pa.y,ue.pb.y)*k;ee&&!e?(xi.x+=(O-xi.x)*D,xi.y=J):xi.set(O,J,0),ts+=(Zt(yn)*1-ts)*(1-Math.exp(-I*16)),o.environmentIntensity=e?Zt(yn):ts,Fr+=(H(ue.pa.s,ue.pb.s)-Fr)*D,es[0]+=(H(N[0],B[0])-es[0])*D,es[1]+=(H(N[1],B[1])-es[1])*D,ks+=((e?0:Math.sin(A*.42)*.13)-ks)*D,M.position.copy(xi),M.position.y+=e?0:Math.sin(A*.8)*.07,M.scale.setScalar(Math.max(.001,Fr*(ue.fold??1))),Ze.value=Re.value*Math.pow(ue.fold??1,2),l.position.z=15,M.rotation.set(es[0]-Fi.y*.16,es[1]+ks+Fi.x*.28,0),h.position.set(xi.x-2.4,xi.y-1.4,4.6),je.copy(M.quaternion).invert();let ie=e?0:4*Y*(1-Y),ye=e?1:Math.min(1,Math.max(0,(A-io-.1)/1.5));for(let le of b){let Pe=ri(ue.a,le,Qe,Yt),Xe=le.tl,ct=le.hot,en=le.scr;if(Y>0&&ue.b!==ue.a){let Jt=Xe,xt=ri(ue.b,le,bt,Vt);Qe.lerp(bt,Y),Yt.slerp(Vt,Y),Pe=Pe+(xt-Pe)*Y,Xe=Jt+((le.tl||0)-Jt)*Y,Y>.5&&(ct=le.hot),en=en||le.scr}(en||le.name==="bit")&&(Pe*=1-.96*ie),en&&ue.fold<1&&(Pe*=Math.max(0,(ue.fold-.82)/.18));let Ne=e?1:1-Math.exp(-I*w*(1.15+.5*(le.seed*7%1))*(ye<1?.28+.72*ye:1));le.p1.lerp(Qe,Ne),le.pos.lerp(le.p1,Ne),le.q1.slerp(Yt,Ne),le.q.slerp(le.q1,Ne),le.s1+=(Pe-le.s1)*Ne,le.s+=(le.s1-le.s)*Ne;let zt=le.obj;if(zt.position.copy(le.pos),zt.position.y+=e?0:.02*Math.sin(A*1.3+le.seed),zt.quaternion.copy(le.q),zt.scale.setScalar(Math.max(.001,le.s)),zt.visible=le.s>.012,zt.userData.lab){let Jt=Zt(xt=>xt==="load"?.95:xt==="pick"?le.lab||.4:0);zt.userData.lab.emissiveIntensity+=(Jt-zt.userData.lab.emissiveIntensity)*D}le.edge&&(le.lit+=(Xe-le.lit)*D,le.hotv=(le.hotv||0)+((ct&&(ln==="load"||ln==="pick")?1:0)-(le.hotv||0))*D,le.edge.color.copy(u.tint.value).lerp(ke,le.hotv).multiplyScalar(le.lit*1.6))}for(let le of["lane","match"]){let Pe=lt[le],Xe=ue.free&&ue.free[le];if(!Pe)continue;if(!Xe){Pe.g.visible=!1;continue}let ct=Math.abs(Xe.y)<1.05;Pe.g.visible=ct,ln===le&&!Pe.t0&&(Pe.t0=A),ct||(Pe.t0=0),ct&&(Pe.g.position.set(Xe.x*X,Xe.y*k,0),Pe.g.scale.setScalar(Xe.s),Pe.g.rotation.set((le==="lane"?.12:.06)-Fi.y*.1,Fi.x*.12,0),Pe.tick(e?4:Pe.t0?Math.max(0,A-Pe.t0-.2):0))}for(let le in lt){if(le==="lane"||le==="match")continue;let Pe=lt[le],Xe=(ue.a===le?1-Y:0)+(ue.b===le&&ue.b!==ue.a?Y:0),ct=le==="guide"&&t?Math.min(1,Math.max(0,(Xe-.12)/.5)):Oi(Math.min(1,Math.max(0,t?(Xe-.5)/.46:(Xe-.4)/.6)));Pe.s1=(Pe.s1||0)+(ct-(Pe.s1||0))*D,Pe.s+=(Pe.s1-Pe.s)*D,Pe.g.visible=Pe.s>.012,Pe.g.visible&&(Pe.g.scale.setScalar(le==="guide"&&t?U(Pe.s/.22)*(.62+.38*Pe.s):Math.max(.001,Pe.s)),Pe.tick(e?4:Math.max(0,A-_i-.35),t?Pe.s:1))}let Me=Math.exp(-Math.pow((u.wave.value-.6)*1.4,2));j.userData.rim.color.copy(u.tint.value).multiplyScalar(.9+Me*.7),j.userData.k.emissiveIntensity=.45+.2*Math.sin(A*1.4)+Me*.3+Zt(le=>le==="fork"?.25:0),Ft&&(M.updateMatrixWorld(),Ft((le,Pe,Xe,ct)=>{let en=le==="block"?Z[ct]:b.find(Ne=>Ne.name===le);return st.set(Pe,Xe,le==="block"?0:ct).applyMatrix4(en.obj.matrixWorld).project(l),[(st.x*.5+.5)*innerWidth,(-st.y*.5+.5)*(i.clientHeight||innerHeight)]},ln,ue)),Mn.render()},Mn=new yc(a,new _n(8,8,{type:Sn,samples:devicePixelRatio>1.4?2:4}));Mn.addPass(new Mc(o,l));let Ot=new Ir(new xe(8,8),.55,.7,.82);{let m=Ot.setSize.bind(Ot);Ot.setSize=(A,I)=>m(Math.round(A/2),Math.round(I/2))}Mn.addPass(Ot),Mn.addPass(new Sc);let cn=0,Xn=1,Hs=()=>{let m=innerWidth,A=i.clientHeight||innerHeight,I=Math.min(devicePixelRatio,m<800?1.6:1.75)*Xn;a.setPixelRatio(I),a.setSize(m,A,!1),Mn.setPixelRatio(I),Mn.setSize(m,A),l.aspect=m/A,l.updateProjectionMatrix(),We.uA.value=m/A,We.uWide.value=r()?0:1,he.value.set(m*I,A*I,r()?0:1),F.value=I*A/900,e&&qt(0)};addEventListener("resize",Hs),Hs(),addEventListener("pointermove",m=>so.set(m.clientX/innerWidth*2-1,-(m.clientY/innerHeight*2-1)),{passive:!0}),b.forEach((m,A)=>{let I=zs(m,e?0:9,0,.6);if(!e)m.pos.set(Math.abs(I[0])*.7+2.5,I[1]+1.5,I[2]);else{let w=gi.f(m);m.pos.set(w[0],w[1],w[2])}m.p1.copy(m.pos),m.name==="tray"&&(m.s=m.s1=.001)}),xi.set(Ui.x*10,0,0),Ms=performance.now()/1e3,document.addEventListener("visibilitychange",()=>{S=!document.hidden,S&&!e&&(Ms=performance.now()/1e3,requestAnimationFrame(Dc))});let Ic=0,Lc=0,Su=0,Dc=m=>{S&&(qt(m),Lc++,m-Su>1e3&&(Ic=Lc,Lc=0,Su=m,bu.fps=Ic,m>4e3&&Ic<42&&cn<3&&(cn++,Xn*=.78,cn===3&&(Ot.enabled=!1),Hs())),requestAnimationFrame(Dc))};e?qt(0):requestAnimationFrame(Dc);{let m=[];for(let A in lt){let I=lt[A].g;m.push([I,I.visible]),I.visible=!0}re.visible=!0,o.traverse(A=>{let I=A.material;if(I)for(let w of["map","emissiveMap"])I[w]&&a.initTexture(I[w])}),a.compile(o,l);for(let A in lt)lt[A].g.scale.setScalar(.02);Mn.render(),m.forEach(([A,I])=>A.visible=I)}for(let m of["lane","match"])lt[m]&&o.add(lt[m].g);let bu={scrub:Te,data:Ee,probe(){let m=[];for(let A of["lid","sub","carrier"]){let I=b.find(w=>w.name===A);st.copy(I.pos).applyMatrix4(M.matrixWorld).project(l),m.push((st.x*.5+.5)*innerWidth,(-st.y*.5+.5)*innerHeight,I.s*100)}return m},go:$e,flowing(m){ee=m,e&&qt(0)},redraw(){qt(0)},watch(m){Ft=m},get name(){return ln},bgOf:m=>on[m].bg||"grid",bg:We,lights:{glow:h,key:c,scene:o,lid:j},fps:0,info:a.info};return bu}var Fs=(i,e=document)=>e.querySelector(i),Li=i=>{let e=i.getBoundingClientRect();return{l:e.left,r:e.right,t:e.top+scrollY,b:e.bottom+scrollY,x:e.left+e.width/2,y:e.top+scrollY+e.height/2,w:e.width,h:e.height}},ou=(i,e,t)=>i.map((n,s)=>Math.round(n+(e[s]-n)*t)),mi=(i,e,t,n=1e9)=>{let[s,r]=i[i.length-1],a=Math.min(Math.abs(e-s),Math.max(0,t-r));if(Math.abs(e-s)<1)return i.push([e,t]),i;let o=Math.sign(e-s);return Math.abs(e-s)>a?i.push([s+o*a/2,r+a/2],[e-o*a/2,r+a/2],[e,t]):i.push([s,t-a],[e,t]),i},Tv={"how-we-work":(i,e,t)=>{let n=Li(Fs(".hero")),s=Li(Fs(".duo")),r=Li(Fs(".duo .seat")),a=[...document.querySelectorAll(".duo .path")].map(Li),o=[...document.querySelectorAll(".moves li")].map(Li),l=[...document.querySelectorAll(".terms>div")].map(Li),c=Li(Fs(".choose .lit")),h=Li(Fs(".last")),u=Li(Fs(".last h2")),f=[],d={hero:[[255,217,138],[255,125,79]],teal:[[159,247,228],[74,157,255]],mint:[[180,255,220],[63,208,196]],gold:[[255,224,160],[255,157,85]],ice:[[179,220,255],[141,125,255]]},_=t?11:Math.max(26,l[0].l*.52),v={x:r.x,y:r.y},p=[[t?i/2:i*.715,n.b-e*(t?.02:.14)]];if(t){let T=_;return mi(p,T,c.t-14),p.push([T,v.y-e*.1]),mi(p,v.x-i*.18,v.y-4),f.push({p,c:d.hero,d:d.teal}),p=[[v.x-i*.18,v.y+4]],mi(p,T,Math.min(a[0].t-6,v.y+e*.14)),p.push([T,o[0].t-e*.06]),mi(p,o[0].l+8,o[0].t+15),p.push([o[0].l+8,o[o.length-1].t+15]),mi(p,T,o[o.length-1].b+26),p.push([T,l[l.length-1].b+10]),mi(p,i/2,l[l.length-1].b+e*.13),f.push({p,c:d.teal,d:d.gold}),f}let M=Math.max(c.r+44,r.r-10);mi(p,M,p[0][1]+Math.abs(M-p[0][0])+20),p.push([M,a[0].t-66]),mi(p,v.x+r.w*.2,v.y-r.w*.2),f.push({p,c:d.hero,d:d.teal});for(let[T,x]of a.entries()){let R=T?1:-1,q=[[v.x+R*r.w*.3,v.y+8]];q.push([v.x+R*r.w*.42,v.y+8],[T?x.l:x.r,v.y+8]),f.push({p:q,c:d.teal,d:T?[[74,157,255],[141,125,255]]:d.gold,twig:1})}p=[[v.x,v.y+r.w*.3]],p.push([v.x,s.b+e*.05]),mi(p,o[0].l+8,Math.max(s.b+e*.05+60,o[0].t-150<s.b+e*.12?s.b+e*.13:s.b+e*.14));let b=Li(Fs(".case2 h2"));p.pop(),p.pop();{let T=(s.b+b.t)/2,x=p[p.length-1];for(;p.length>1;)p.pop();p.push([v.x,T-30],[v.x-30,T],[_+30,T],[_,T+30])}p.push([_,o[0].t-26]),mi(p,o[0].l+8,o[0].t+15),p.push([o[0].l+8,o[o.length-1].t+15]),mi(p,_,o[o.length-1].b+34),p.push([_,l[l.length-1].t+24]);let E=(l[l.length-1].b+u.t)/2,L=i*.685;p.push([_,E-34],[_+34,E],[L-30,E],[L,E+30]),f.push({p,c:d.teal,d:d.ice,mid:d.gold});for(let T of l)f.push({p:[[_,T.t],[T.l-10,T.t]],c:d.gold,d:d.gold,twig:1});return f}},Yf=({page:i,still:e,small:t})=>{let n=Tv[i];if(!n)return null;let s=document.createElement("canvas");s.className="trail",s.setAttribute("aria-hidden","true"),document.body.append(s);let r=s.getContext("2d"),a=[],o=-1,l=1,c=0,h=0,u=0,f=g=>{let p=0,M=[0];for(let b=1;b<g.length;b++)p+=Math.hypot(g[b][0]-g[b-1][0],g[b][1]-g[b-1][1]),M.push(p);return M},d=(g,p)=>{let M=1;for(;M<g.o.length-1&&g.o[M]<p;)M++;let b=g.p[M-1],E=g.p[M],L=Math.min(1,Math.max(0,(p-g.o[M-1])/Math.max(.01,g.o[M]-g.o[M-1])));return[b[0]+(E[0]-b[0])*L,b[1]+(E[1]-b[1])*L]},_=(g,p)=>{let M=g.p;if(p<=M[0][1])return p<M[0][1]?0:g.twig?g.n:0;for(let b=1;b<M.length;b++)if(M[b][1]>p){let E=M[b][1]-M[b-1][1];return g.o[b-1]+(g.o[b]-g.o[b-1])*(E>1?(p-M[b-1][1])/E:1)}return g.n},v=(g,p,M,b)=>{r.beginPath();let E=d(g,p);r.moveTo(E[0],E[1]-b);for(let L=1;L<g.o.length;L++)g.o[L]>p&&g.o[L]<M&&r.lineTo(g.p[L][0],g.p[L][1]-b);E=d(g,M),r.lineTo(E[0],E[1]-b)};return{draw(g,p,M,b,E){let L=t();if(o!==E){o=E;let P=a;a=n(M,b,L).map((V,te)=>(V.o=f(V.p),V.n=V.o[V.o.length-1],V.u=P[te]?P[te].u:0,V.top=V.p[0][1],V.bot=V.p[V.p.length-1][1],V))}(c!==M||h!==b)&&(c=M,h=b,l=Math.min(devicePixelRatio||1,1.5),s.width=M*l,s.height=b*l,s.style.width=M+"px",s.style.height=b+"px");let T=Math.min(.05,(g-u)/1e3);u=g,r.setTransform(l,0,0,l,0,0),r.clearRect(0,0,M,b),r.lineJoin=r.lineCap="round";let x=p+b*.64,R=g/1e3,q=0;for(let P of a){let V=e?P.n:Math.max(_(P,x),q++||L?0:b*.11);if(P.u+=(V-P.u)*(e?1:1-Math.exp(-T*(P.twig?5:9))),P.bot<p-60||P.top>p+b+60)continue;let te=r.createLinearGradient(0,P.top-p,0,Math.max(P.top+1,P.bot)-p),W=(Z,j)=>{let ae=P.mid;return`rgba(${ae?Z<.5?ou(P.c[0],ae[0],Z*2):ou(ae[0],P.d[0],Z*2-1):ou(P.c[0],P.d[0],Z)},${j})`};if(P.twig&&P.bot-P.top<2)te.addColorStop(0,W(0,1));else for(let Z=0;Z<=4;Z++)te.addColorStop(Z/4,W(Z/4,Z===0&&!P.twig?0:1));if(r.strokeStyle="rgba(120,150,205,.20)",r.lineWidth=1.5,v(P,0,P.n,p),r.stroke(),!(P.u<2)){if(r.strokeStyle=te,r.globalAlpha=.16,r.lineWidth=L?6:9,v(P,0,P.u,p),r.stroke(),r.globalAlpha=1,r.lineWidth=L?2:2.5,v(P,0,P.u,p),r.stroke(),!e)for(let Z=0,j=Math.max(1,Math.round(P.n/420));Z<j;Z++){let ae=(R*.11*420/P.n*1.6+Z/j)%1*P.n;if(ae>P.u)continue;let K=d(P,ae);K[1]<p-20||K[1]>p+b+20||(r.globalAlpha=.85,r.strokeStyle="#fff",r.lineWidth=2.4,v(P,Math.max(0,ae-26),ae,p),r.stroke(),r.globalAlpha=1)}if(!P.twig&&P.u<P.n-3){let Z=d(P,P.u),j=P.u/P.n,ae=W(j,1).slice(5,-3),K=L?26:38,de=r.createRadialGradient(Z[0],Z[1]-p,0,Z[0],Z[1]-p,K);de.addColorStop(0,"rgba(255,255,255,1)"),de.addColorStop(.13,"rgba(255,255,255,.95)"),de.addColorStop(.2,`rgba(${ae},.65)`),de.addColorStop(1,`rgba(${ae},0)`),r.fillStyle=de,r.fillRect(Z[0]-K,Z[1]-p-K,K*2,K*2)}else if(P.twig){let Z=P.p[P.p.length-1];P.u>P.n-3&&(r.fillStyle="#fff",r.beginPath(),r.arc(Z[0],Z[1]-p,3.2,0,7),r.fill())}}}}}};var Qt=(i,e=document)=>[...e.querySelectorAll(i)],wn=matchMedia("(prefers-reduced-motion:reduce)").matches,wc=new URLSearchParams(location.search),wv={core:{d:{x:.23,y:-.01,s:.92},m:{x:0,y:.268,s:.42}},stage:{d:{x:0,y:-.12,s:1.05},m:{x:0,y:-.08,s:.62}},store:{d:{x:.215,y:.02,s:1.22},m:{x:0,y:.215,s:.52}},slop:{d:{x:.2,y:0,s:1},m:{x:0,y:-.03,s:.52}},lane:{d:{x:0,y:-.015,s:.86},m:{x:0,y:.31,s:.44}},drift:{d:{x:0,y:-.1,s:1.05},m:{x:0,y:0,s:.7}},helix:{d:{x:.215,y:0,s:1.02},m:{x:0,y:0,s:.5}},grow:{d:{x:.225,y:-.05,s:1.1},m:{x:0,y:0,s:.5}},clear:{d:{x:.225,y:-.03,s:1.1},m:{x:0,y:0,s:.5}},stars:{d:{x:.225,y:-.01,s:1.14},m:{x:0,y:0,s:.5}},sale:{d:{x:.225,y:0,s:1.1},m:{x:0,y:0,s:.5}},subs:{d:{x:.225,y:-.01,s:1.12},m:{x:0,y:0,s:.5}},calls:{d:{x:.225,y:.02,s:1.14},m:{x:0,y:0,s:.5}},halo:{d:{x:.2,y:0,s:1},m:{x:0,y:0,s:.5}},trial:{d:{x:.225,y:0,s:.98},m:{x:0,y:0,s:.5}},shelf:{d:{x:.225,y:.02,s:1},m:{x:0,y:0,s:.5}},tasks:{d:{x:.232,y:.02,s:.95},m:{x:0,y:0,s:.5}},hours:{d:{x:.225,y:-.06,s:1},m:{x:0,y:0,s:.5}},leads:{d:{x:.228,y:-.03,s:1.06},m:{x:0,y:.215,s:.52}},pick:{d:{x:.225,y:0,s:.87},m:{x:0,y:0,s:.5}},open:{d:{x:.12,y:0,s:.98},m:{x:0,y:-.03,s:.5}},rest:{d:{x:.235,y:.02,s:1.02},m:{x:0,y:0,s:.6}},guide:{d:{x:.185,y:.03,s:1.14},m:{x:-.02,y:.142,s:.62}},quiet:{d:{x:0,y:0,s:1},m:{x:0,y:0,s:.6}},calm:{d:{x:0,y:0,s:1},m:{x:0,y:0,s:.6}},match:{d:{x:0,y:.1,s:.98},m:{x:0,y:.3,s:.4}},fork:{d:{x:0,y:.055,s:.66,dy:.02},m:{x:0,y:0,s:.42}},build:{d:{x:.235,y:.02,s:1.02},m:{x:0,y:0,s:.6}},ignite:{d:{x:0,y:-.1,s:1},m:{x:0,y:-.2,s:.5}}};await Promise.race([Promise.all([document.fonts.load("700 56px Hanken"),document.fonts.load("500 30px Hanken")]),new Promise(i=>setTimeout(i,900))]).catch(()=>{});var ep=matchMedia("(max-width:860px),(max-width:1100px) and (orientation:portrait)"),Wt=ep.matches,eo=()=>innerWidth<600;addEventListener("resize",()=>{Wt=ep.matches});var tp=+(wc.get("way")||3),Qi=innerWidth,Os=innerHeight,pu=null,Av=(()=>{try{let i=document.createElement("canvas").getContext("webgl2");if(!i)return!0;let e=i.getExtension("WEBGL_debug_renderer_info"),t=String(i.getParameter(e?e.UNMASKED_RENDERER_WEBGL:i.RENDERER));return i.getExtension("WEBGL_lose_context")?.loseContext(),/swiftshader|llvmpipe|softpipe|basic render|software/i.test(t)}catch{return!0}})(),mn;try{if(Av)throw Error("no graphics card");mn=qf(document.getElementById("machine"),{still:wn,WAY:tp,cards:JSON.parse(document.querySelector(".hero").dataset.cards||"null"),keep:document.body.classList.contains("inner"),small:()=>Wt}),document.body.classList.add("live")}catch(i){document.body.classList.add("flat"),console.warn("3D is off:",i.message)}window.machine=mn;var np=i=>{let e=wv[["load","reports","repeat"].includes(i)?"store":i];if(i==="lane"&&!Wt&&pu)return pu;let t=Qi/Os;if(Wt)return i==="match"?{...e.m,s:(eo()?1.5:.735)*t}:{...e.m,y:e.m.y-(i==="core"?Math.max(0,t-.46)*.17:0),s:e.m.s*(1+Math.max(0,t-.46)*1.05)};let n=Math.min(1,t/1.6)*(Qi<1250?.93:1);return n<1&&Math.abs(e.d.x)>.05?{x:e.d.x+.02,y:e.d.y,s:e.d.s*n}:e.d};new IntersectionObserver(i=>document.body.classList.toggle("scrolled",!i[0].isIntersecting),{rootMargin:"-1px 0px 0px 0px",threshold:.93}).observe(document.querySelector(".hero"));var ip="core",vu=document.querySelector(".tab")?"load":"store",Nr=i=>{ip=i,i==="faq"&&(i=Wt?"quiet":"rest"),document.body.dataset.at=i,mn&&to&&mn.go(i,np(i))},to=!1;Nr("core");addEventListener("resize",()=>Nr(ip));var Rv=new IntersectionObserver(i=>i.forEach(e=>{e.target.classList.toggle("in",e.isIntersecting),e.isIntersecting&&Nr(e.target.dataset.cfg==="store"?vu:e.target.dataset.cfg)}),{rootMargin:"-49% 0px -49% 0px"});Qt("main>section").forEach(i=>Rv.observe(i));var Cv=Qt("main>section"),$i=new Lu({lerp:.11,anchors:{offset:-20}}),Pt=[],Bs=0,yu=()=>{Bs++,Qi=innerWidth,Os=innerHeight;{let n=Qt(".steps li").map(s=>{let r=s.getBoundingClientRect();return r.left+r.width/2});n.length>2&&(pu={x:n[1]/Qi-.5,y:-.01,s:Math.min(.92,(n[1]-n[0])*7.48/Os/4.02)})}let i=scrollY,e=n=>{let s=n.getBoundingClientRect();return[s.top+i,s.bottom+i]},t=(n,s)=>(n+s)/2;Pt=Cv.map(n=>{let[s,r]=e(n),a=n.dataset.cfg,o=null;a==="lane"&&(o=t(e(n.querySelector(".lead"))[1],e(n.querySelector(".steps"))[0])),a==="match"&&(o=t(s+88,e(n.querySelector(".case-in"))[0])+14);let l=Qt("h1,h2,h3,p,a,li,img,dd",n).map(e).filter(d=>d[1]-d[0]>4&&d[0]>=s-4&&d[1]<=r+4),c=n.querySelector(".seat"),h=c&&c.offsetHeight>4?c.getBoundingClientRect():null,u=Wt&&c&&c.closest(".pin"),f=u&&e(u);return{s:n,t:s,b:r,seat:h?u?{x:0,y:f[0]+h.height/2,end:f[1]-h.height/2,h:h.height,mv:u.querySelector(".moves")}:{x:(h.left+h.width/2)/Qi-.5,y:h.top+i+h.height/2,h:h.height}:null,c:(s+r)/2,mid:o,wt:a==="match"?s+40:Math.min(...l.map(d=>d[0])),wb:Math.max(...l.map(d=>d[1]))}})};new ResizeObserver(yu).observe(document.querySelector("main"));addEventListener("resize",yu);yu();var mu=i=>{let e=i.dataset.cfg;return e==="store"&&(e=vu),e==="faq"&&(e=Wt?"quiet":"rest"),e},Pv={drift:1,stage:1,ignite:1,core:.6,open:.6,helix:.6,trial:.6,shelf:.6,halo:1,grow:.78,sale:.78,subs:.78,clear:.78,stars:.78,calls:.78,pick:.6,tasks:.6,hours:.6,slop:.6,rest:.6,build:.6,fork:1,guide:.6,load:.6,leads:.6,reports:.6,repeat:.6},sp=(i,e)=>i.end?Math.min(i.end,Math.max(i.y,e+66+i.h/2)):i.y,lu=(i,e,t,n)=>{let s=np(e),r=i.s.dataset,a=Wt?r.my?{...s,y:+r.my,s:r.ms?+r.ms*(1+Math.max(0,Qi/Os-.46)*1.05):s.s}:s:r.x?{...s,x:+r.x,s:+r.s||s.s}:s;if(i.seat)return{x:i.seat.x+(!Wt&&r.x?+r.x:0),y:.5-(sp(i.seat,t-n/2)-(t-n/2))/n+(Wt?+r.my||0:s.dy||0),s:Wt&&r.ms?Math.min(+r.ms*(1+Math.max(0,Qi/Os-.46)*1.05),i.s.classList.contains("hero")?i.seat.h/n*1.32:i.seat.end||r.cap?i.seat.h/n*(+r.cap||1.2):9):!Wt&&r.s?+r.s:a.s};let o=i.mid!=null&&(!Wt||e==="match")?.5-(i.mid-(t-n/2))/n:a.y+(t-i.c)/n*(Wt&&e!=="core"?1:Pv[e]??.22);return{x:a.x,y:o,s:a.s}},Ka=i=>i<=0?0:i>=1?1:i*i*(3-2*i),Iv={core:"horizon",slop:"ring",open:"ring",store:"valley",lane:"road",guide:"under",match:"dock",calm:"under",drift:"ring",stage:"grid",faq:"grid",ignite:"horizon"},Zf=JSON.parse(document.querySelector("main").dataset.spans||'{"0":0,"3":1,"4":2,"7":3}'),Qa=+(wc.get("rise")||.8),Lv=.34,Dv=(i,e)=>{let t=0;for(;t<Pt.length-1&&i>Pt[t+1].t;)t++;let n=b=>b?(Pt[b].t+Pt[b].b)/2:e/2,s=b=>Math.abs(n(b+1)-n(b))/e*Qa,r=b=>({r:(i-n(b))/e*Qa,z:Math.max(b?s(b-1):0,b<Pt.length-1?s(b):0,.7)+Lv}),a=b=>{let E=Math.min(1,1.9/b.z);return b.z*=E,b.r*=E,b},o=b=>.5+(i-(n(b)+n(b+1))/2)/e*Qa,l=t,c=t,h=0,u=t<Pt.length-1?o(t):-9,f=t>0?o(t-1):9;u>-.3?(c=t+1,h=u):f<1.3&&(l=t-1,h=f),wn&&(l=c=t);let d=b=>Pt[b].s.dataset.place||Iv[Pt[b].s.dataset.cfg]||"ring",_=(b,E)=>(Wt&&!wn&&b===0&&d(0)==="horizon"&&(E.r+=eo()?.4:.33,E.z=eo()?1.5:1.42),E),v=a(_(l,r(l))),g=a(_(c,r(c))),p=h===u?t:t-1;return{span:l===c||Zf[p]==null?null:{i:Zf[p],y:(i-(Pt[p].wb+Pt[p+1].wt)/2)/e*1.1,o:1},a:d(l),b:d(c),two:l!==c,w:l===c?0:Math.min(1,Math.max(0,(h+.3)/1.6)),edge:h,ra:v.r,za:v.z,rb:g.r,zb:g.z,qa:v.r/Qa,qb:g.r/Qa,la:1,lb:1,sc:i/e}},Nv=(i,e)=>{if(tp===3)return Dv(i,e);let t=[];for(let u of Pt){let f=mn.bgOf(mu(u.s)),d=t[t.length-1];d&&d.n===f?d.b=u.b:t.push({n:f,t:u.t,b:u.b})}let n=0;for(;n<t.length-1&&i>t[n+1].t;)n++;let s=e*1.06,r=n,a=n,o=0;n<t.length-1&&t[n].b-i<s/2?(a=n+1,o=(i-(t[n].b-s/2))/s):n>0&&i-t[n].t<s/2&&(r=n-1,o=(i-(t[n].t-s/2))/s),wn&&(o<.5?a=r:r=a,o=0);let l=u=>({q:(i-(t[u].t+t[u].b)/2)/e,l:(t[u].b-t[u].t)/2/e+.53}),c=l(r),h=l(a);return{a:t[r].n,b:t[a].n,w:Math.min(1,Math.max(0,o)),qa:c.q,la:c.l,qb:h.q,lb:h.l,edge:.5+(i-(a!==r?t[a].t:i))/e,sc:i/e}};var Uv=Qt("section:not(.hero) .lit").map(i=>({e:i,h:i.closest("h2"),p:-1})),Fv=(i,e)=>{if(!wn)for(let t of Uv){let n=Pt.find(r=>r.s===t.h.closest("section"));if(!n||n.b<i-e*.2||n.t>i+e*1.2)continue;if(t.y===void 0||t.v!==Bs){let r=t.h.getBoundingClientRect();t.y=(r.top+r.bottom)/2+scrollY,t.v=Bs}let s=Math.min(1,Math.max(0,(e*.9-(t.y-i))/(e*.36)));Math.abs(s-t.p)>.004&&(t.p=s,t.e.style.setProperty("--p",s.toFixed(3)))}},cu=Qt("section[data-scrub]").map(i=>({k:i.dataset.scrub,s:i,li:Qt(".moves li,.terms>div,[data-step]",i)})),Jf=-1,Ov=(i,e)=>{if(!mn||!cu.length)return;if(Jf!==Bs){Jf=Bs;for(let n of cu)n.y=n.li.map(s=>{let r=s.getBoundingClientRect();return r.top+scrollY+Math.min(60,r.height/2)})}let t=wn?1e9:i+e*(Wt?.8:.66);for(let n of cu){if(!n.li.length){let a=Pt.find(o=>o.s===n.s);a&&(mn.scrub[n.k]=wn?1:Math.min(1,Math.max(0,Wt&&a.seat?(i+e*.93-a.seat.y)/(e*.42):(i+e*.74-a.t)/(e*.46))));continue}let s=Wt&&Pt.find(a=>a.s===n.s);if(Wt&&!(s.seat&&s.seat.end)){let a=s;mn.scrub[n.k]=n.k==="build"&&a.seat?Math.min(3,Math.max(0,(i+e*.86-a.seat.y)/(e*.46)*3)):void 0,n.li.forEach(o=>o.classList.add("on"));continue}let r=0;for(let a=0;a<n.y.length;a++){let o=n.y[a],l=a<n.y.length-1?n.y[a+1]:o+e*.14;if(t>=l)r=a+1;else{t>o&&(r=a+(t-o)/(l-o));break}}{let a=n.s.dataset;if(a.span&&!Wt){let o=Pt.find(l=>l.s===n.s);r=wn?3:3*Math.min(1,Math.max(0,(i+e*.8-o.t)/((o.b-o.t)*+a.span)))}}n.k==="build"&&n.li.length!==3&&(r=r/n.li.length*3),n.k==="reports"&&n.li.length!==3&&(r=r/n.li.length*3),mn.scrub[n.k]=r,s&&s.seat.mv.style.setProperty("--cut",Math.max(-60,sp(s.seat,i)+s.seat.h/2-(s.seat.y+s.seat.h/2)-18).toFixed(0)+"px"),n.li.forEach((a,o)=>a.classList.toggle("on",t>=n.y[o]))}};Qt("section:not([data-scrub]) :is(.moves li,.terms>div)").forEach(i=>i.classList.add("on"));var Ac=Yf({page:document.body.className.match(/pg-([\w-]+)/)?.[1],still:wn,small:()=>Wt}),Bv=i=>{$i.raf(i);let e=Os,t=$i.scroll+e/2;Fv($i.scroll,e),Ov($i.scroll,e),Ac&&Ac.draw(i,$i.scroll,Qi,e,Bs);let n=b=>Wt&&Pt[b].seat&&Pt[b+1].seat?((Pt[b].seat.end||Pt[b].seat.y)+Pt[b+1].seat.y)/2:Pt[b+1].t,s=0;for(;s<Pt.length-1&&t>n(s);)s++;let r=Wt&&Pt[s].seat,a=e*(r?.2:.8),o=s,l=s,c=0,h=s?n(s-1):Pt[0].t,u=s<Pt.length-1?n(s):Pt[s].b;s<Pt.length-1&&u-t<a/2?(l=s+1,c=Ka((t-(u-a/2))/a)):s>0&&t-h<a/2&&(o=s-1,c=Ka((t-(h-a/2))/a)),wn&&(c<.5?l=o:o=l,c=0);let f=mu(Pt[o].s),d=mu(Pt[l].s),_=lu(Pt[o],f,t,e),v=lu(Pt[l],d,t,e),g=b=>b==="calm"||b==="lane"||b==="match"||b==="quiet",p=1;if(g(f)&&!g(d)?_={...v}:g(d)&&!g(f)?v={..._,y:_.y+.25*c}:o!==l&&(Wt||f==="rest"||f==="drift"&&d!=="stage"&&!1||f==="drift"||f==="stage"||f==="guide"||d==="ignite")&&(p=Ka((Math.abs(2*c-1)-.1)/.9),c<.5?v=_:_=v),o!==l&&!Wt&&Pt[l].seat&&d!=="ignite"&&d!=="halo"){let b=4*c*(1-c)*(d==="fork"?.13:.3);_={..._,y:_.y-b},v={...v,y:v.y-b}}g(f)!==g(d)&&o!==l&&(p=Ka(g(d)?1-1.7*c:1.7*c-.7));let M={};for(let b of Pt){let E=b.s.dataset.cfg;if(b.mid!=null&&(!Wt||E==="match")){let L=M[E]=lu(b,E,t,e);if(E==="match"&&eo()){let T=Math.min(1,Math.max(0,(L.y+.24)/.5))*2,x=Math.min(1,Math.floor(T));M[E]={...L,x:.72*(1-x-Ka((T-x-.18)/.64))}}}}return{a:f,b:d,w:c,fold:p,pa:_,pb:v,free:M,trip:Nv(t,e)}};if(mn){if(mn.flowing(Bv),wn){let i=0;addEventListener("scroll",()=>{i||(i=requestAnimationFrame(()=>{i=0,mn.redraw()}))},{passive:!0})}}else{let i=e=>{$i.raf(e),Ac&&Ac.draw(e,$i.scroll,Qi,Os,Bs),requestAnimationFrame(i)};requestAnimationFrame(i)}var ja=document.querySelector(".morerev"),bc=document.querySelector(".wall");if(ja){let i=ja.textContent;ja.onclick=()=>{bc.hidden=!bc.hidden,ja.setAttribute("aria-expanded",!bc.hidden),ja.textContent=bc.hidden?i:"Show fewer"},document.querySelector(".starnav .prev").onclick=()=>{Ki=(Ki+Di.length-1)%Di.length,Dr(),clearInterval(no)},document.querySelector(".starnav .next").onclick=()=>{Ki=(Ki+1)%Di.length,Dr(),clearInterval(no)}}Qt('a[href^="#letter-"]').forEach(i=>i.addEventListener("click",()=>{let e=document.querySelector(i.getAttribute("href"));e&&(e.open=!0)}));var hu=document.querySelector(".lmore");hu&&(hu.onclick=()=>{document.querySelector(".lib").classList.add("all"),hu.remove()});var Ec=document.querySelector(".lib"),$f=document.querySelector(".hero").dataset.shelf;mn&&$f&&(mn.data.shelf=+$f,mn.data.solo=1);if(Ec){let i=Qt(".chips button",Ec),e=Qt(".arts li",Ec);i.forEach(t=>t.onclick=()=>{let n=t.dataset.k;i.forEach(s=>s.setAttribute("aria-pressed",s===t)),e.forEach(s=>{s.hidden=n!=="-1"&&s.dataset.k!==n}),Ec.classList.toggle("pick",n!=="-1"),mn&&(mn.data.shelf=+n)})}var uu=document.querySelector(".read .body");if(uu){let i=Qt("h2[id]",uu),e=Qt(".rail a"),t=document.createElement("i");t.className="bar",document.querySelector(".top").append(t);let n=()=>{let s=innerHeight*.35,r=-1;i.forEach((o,l)=>{o.getBoundingClientRect().top<s&&(r=l)}),e.forEach((o,l)=>{o.classList.toggle("on",l===r),o.classList.toggle("done",l<r)});let a=uu.getBoundingClientRect();t.style.transform=`scaleX(${Math.min(1,Math.max(0,(s-a.top)/(a.height-innerHeight*.5))).toFixed(4)})`};addEventListener("scroll",n,{passive:!0}),n()}var Kf=[];if(Kf.length&&!wn){let i=document.querySelector(".wall"),e=()=>{let t=i.getBoundingClientRect();if(t.bottom<0||t.top>innerHeight||Wt&&eo())return;let n=(innerHeight/2-(t.top+t.height/2))/innerHeight;Kf.forEach((s,r)=>s.style.transform=Wt&&r>1?"":`translate3d(0,${(n*[-34,46,-18][r]).toFixed(1)}px,0)`)};$i.on("scroll",e),e()}var zv=new IntersectionObserver(i=>i.forEach(e=>{if(!e.isIntersecting)return;let t=Qt("main>section");for(let n=t.indexOf(e.target);n>=0;n--)t[n].classList.add("seen")}),document.body.classList.contains("inner")?{rootMargin:"0px 0px -9% 0px"}:{threshold:.1});Qt("main>section").forEach(i=>zv.observe(i));var Tc=Qt(".tab"),Rc=document.querySelector(".fix"),rp=!wn,gu=(i,e)=>{vu=i,Tc.forEach(t=>{let n=t.dataset.cfg===i;t.classList.toggle("on",n),t.querySelector("button").setAttribute("aria-expanded",n),t.querySelector(".ans").inert=!n}),Rc.classList.contains("in")&&(to=!0,Nr(i),to=!1),e&&(rp=!1,Rc.classList.add("held"))};Tc.forEach((i,e)=>{i.querySelector("button").onclick=()=>gu(i.dataset.cfg,!0),i.querySelector("i").addEventListener("animationend",()=>{rp&&Rc.classList.contains("in")&&gu(Tc[(e+1)%Tc.length].dataset.cfg)})});Rc&&gu("load");var Di=Qt(".big"),Ki=0,Dr=()=>Di.forEach((i,e)=>{let t=(e-Ki+Di.length)%Di.length;i.dataset.s=t===0?"on":t===1?"next":t===Di.length-1?"prev":"off",i.inert=t!==0&&t!==1&&t!==Di.length-1}),no,kv=()=>{clearInterval(no),wn||(no=setInterval(()=>{Ki=(Ki+1)%Di.length,Dr()},7e3))};new IntersectionObserver(i=>{i[0].isIntersecting?(Ki=0,Dr(),kv()):clearInterval(no)},{threshold:.4}).observe(document.querySelector(".star")||document.body);Di.forEach((i,e)=>i.onclick=()=>{Ki=e,Dr()});Dr();matchMedia("(hover:hover)").matches&&Qt(".btn").forEach(i=>i.addEventListener("pointermove",e=>{let t=i.getBoundingClientRect();i.style.setProperty("--px",((e.clientX-t.left)/t.width*100).toFixed(1)+"%"),i.style.setProperty("--py",((e.clientY-t.top)/t.height*100).toFixed(1)+"%")},{passive:!0}));matchMedia("(hover:hover)").matches&&Qt(".doc,.path,.big,.tab,.say2,.arts a").forEach(i=>i.addEventListener("pointermove",e=>{let t=i.getBoundingClientRect();i.style.setProperty("--mx",(e.clientX-t.left).toFixed(0)+"px"),i.style.setProperty("--my",(e.clientY-t.top).toFixed(0)+"px")},{passive:!0}));var du=document.querySelector(".menu"),Qf=document.getElementById("sheet");du.onclick=()=>{let i=Qf.hidden;Qf.hidden=!i,du.setAttribute("aria-expanded",i),du.textContent=i?"Close":"Menu"};var fu=document.querySelector(".star");!wn&&fu&&addEventListener("pointermove",i=>{fu.style.setProperty("--tx",((i.clientX/innerWidth-.5)*9).toFixed(2)+"deg"),fu.style.setProperty("--ty",((.5-i.clientY/innerHeight)*7).toFixed(2)+"deg")},{passive:!0});Qt(".steps li").forEach((i,e)=>{let t=window.__cards&&__cards[e];t&&(t.className="mini",t.setAttribute("aria-hidden","true"),i.firstElementChild.after(t))});var ap=Qt(".ph"),Hv=document.querySelector(".show"),Cc=1,_u=!1,Pc=()=>ap.forEach((i,e)=>{let t=((e-Cc)%3+3)%3;t>1&&(t-=3),i.style.setProperty("--d",t),i.style.setProperty("--a",Math.abs(t)),i.dataset.d=t;let n=i.firstElementChild;_u&&Math.abs(t)<=2&&!wn?(n.src||(n.src=n.dataset.src),n.play().catch(()=>{})):n.pause()});Pc();var Gv=()=>{Cc=(Cc+1)%3,Pc()},xu;new IntersectionObserver(i=>{_u=i[0].isIntersecting,Pc(),clearInterval(xu),_u&&!wn&&(xu=setInterval(Gv,4200))},{threshold:.2}).observe(Hv||document.body);ap.forEach((i,e)=>i.onclick=()=>{Cc=e,Pc(),clearInterval(xu)});var Ni=document.querySelector(".why"),op=Qt(".flip button"),lp,Mu=(i,e)=>{clearTimeout(lp),Ni.dataset.v=i,Ni.dataset.cfg=i,op.forEach(t=>t.setAttribute("aria-pressed",t.dataset.v===i)),Ni.classList.contains("in")&&(to=!0,Nr(i),to=!1)};op.forEach(i=>i.onclick=()=>Mu(i.dataset.v,!0));Ni&&Mu("slop");var jf=!1;Ni&&new MutationObserver(()=>{Ni.classList.contains("in")&&!jf&&(jf=!0,lp=setTimeout(()=>Mu("open"),wn?0:2e3))}).observe(Ni,{attributes:!0,attributeFilter:["class"]});var Vv=Object.fromEntries(Qt(".calls li").map(i=>[i.dataset.p,i]));mn&&mn.watch((i,e,t)=>{if(e!=="open"||!Ni||!Ni.classList.contains("in")||Wt)return;let n=Pt.find(l=>l.s===Ni),s={left:0,top:n.t-$i.scroll},r={lid:i("lid",.76,0,-.2),block:i("block",.25,0,9),bld:i("block",.25,0,3),carrier:i("carrier",1.12,0,-.3),sub:i("sub",1.8,0,-.6)},a=Math.max(...Object.values(r).map(l=>l[0]))+34,o=-1e9;for(let[l,c]of Object.entries(r).sort((h,u)=>h[1][1]-u[1][1])){o=Math.max(o+40,c[1]);let h=Vv[l],u=a-c[0],f=o-c[1],d=Math.hypot(u,f);h.style.transform=`translate(${a-s.left}px,${o-s.top}px)`,h.style.setProperty("--l",d+"px"),h.style.setProperty("--r",Math.atan2(-f,-u)+"rad")}});var Lr=document.querySelector(".calc");if(Lr){let i=Lr.querySelectorAll("input"),e=Lr.querySelectorAll("output"),t=()=>{let s=Math.round(i[0].value*i[1].value*52/12),r=Math.floor(s/60),a=s%60,o=(c,h)=>c+" "+h+(c===1?"":"s"),l=Math.max(1,Math.ceil(s/60/44));i.forEach((c,h)=>{e[h].textContent=c.value,c.style.setProperty("--v",(c.value-c.min)/(c.max-c.min))}),Lr.querySelector("#sum").textContent=r&&a?o(r,"hour")+" "+o(a,"minute"):r?o(r,"hour"):o(a,"minute"),document.getElementById("brick").textContent=l===1?"Each block is one hour.":`Each block is ${l} hours.`,mn&&(mn.data.hours=Math.min(44,Math.max(1,Math.round(s/60/l))),wn&&mn.redraw())};i.forEach(s=>s.oninput=t);let n=Qt(".chips button",Lr);n.forEach(s=>s.onclick=()=>{n.forEach(r=>r.setAttribute("aria-pressed",r===s)),Lr.querySelector("#what").textContent=s.dataset.t}),t()}wc.has("go")&&Nr(wc.get("go"));setTimeout(()=>{Qt("video[data-src]").forEach(i=>{i.src||(i.preload="auto",i.src=i.dataset.src)}),Qt("img[loading=lazy]").forEach(i=>{i.loading="eager",i.decode&&i.decode().catch(()=>{})})},2200);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
