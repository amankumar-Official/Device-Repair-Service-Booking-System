import{a as Ue,b as Xe}from"./chunk-CNK7PREQ.js";import{a as Ge}from"./chunk-WOMJNGM7.js";import{a as Ye,b as Ke}from"./chunk-GQZH72RB.js";import"./chunk-CWY7EDDA.js";import"./chunk-RBT2YZTI.js";import{c as se}from"./chunk-PFN3XONM.js";import"./chunk-2BGXXKQQ.js";import{b as Je,c as qe,d as Ze}from"./chunk-FYOZ3GP7.js";import{a as Ce,c as xe,d as ke,e as Te}from"./chunk-AYQZXHKU.js";import{a as We,b as He,h as ze,i as je,k as Qe,l as $e}from"./chunk-7GCLGJ26.js";import"./chunk-UIH3R4PP.js";import{a as ye,c as vt}from"./chunk-NQ6NFP27.js";import{a as ft}from"./chunk-7LERECL4.js";import"./chunk-GL6QXOK6.js";import{a as Re,b as Le,c as Ae,d as Fe,e as Oe,f as Ve,h as Ne}from"./chunk-5RJKIABC.js";import{A as Ee,C as Be,b as we,f as Ie,g as Me,k as Pe,q as Se,r as De}from"./chunk-4EBLSUGK.js";import{$ as _,$a as u,$b as ht,Aa as E,Ab as pt,Ca as T,Da as w,Ea as qt,F as Vt,Fa as mt,Fc as _t,G as Z,Ga as M,Gc as re,H as Nt,Ha as P,Hc as ut,Hd as he,I as H,Ia as p,Ic as le,Id as _e,Ja as r,Jd as ue,Ka as s,La as I,Mb as ot,Md as ge,N as Wt,Nc as de,O,Ob as x,Pb as rt,Q as c,R as v,S as y,Sa as S,Sd as fe,Td as ve,Ua as h,V as dt,Wa as b,X as Ht,Xa as X,Y as k,Ya as tt,Z as z,Za as et,_a as Q,a as Pt,ab as g,b as St,ba as zt,c as R,ca as Y,d as Dt,da as V,dc as st,e as J,ea as jt,eb as bt,ed as ce,fb as Zt,fd as me,ga as l,gb as C,ha as K,hb as nt,ia as U,ib as d,j as Et,jb as f,jc as te,ka as ct,kb as W,kc as ee,kd as be,l as Bt,ld as pe,mb as at,mc as ne,md as gt,na as Qt,oa as L,ob as Yt,pa as $t,pb as Kt,qa as A,qb as Ut,s as Rt,sa as j,t as Lt,ta as N,tc as ae,u as At,ua as Gt,ub as $,v as q,vb as it,vc as ie,w as Ft,wb as Xt,wc as oe,yb as F,z as Ot,za as Jt,zb as G}from"./chunk-43WUSJ6S.js";var Tt=["*"];function un(a,o){a&1&&tt(0)}var gn=["tabListContainer"],fn=["tabList"],vn=["tabListInner"],yn=["nextPaginator"],Cn=["previousPaginator"],xn=["content"];function kn(a,o){}var Tn=["tabBodyWrapper"],wn=["tabHeader"];function In(a,o){}function Mn(a,o){if(a&1&&N(0,In,0,0,"ng-template",12),a&2){let t=b().$implicit;p("cdkPortalOutlet",t.templateLabel)}}function Pn(a,o){if(a&1&&d(0),a&2){let t=b().$implicit;f(t.textLabel)}}function Sn(a,o){if(a&1){let t=S();r(0,"div",7,2),h("click",function(){let n=v(t),i=n.$implicit,m=n.$index,D=b(),B=bt(1);return y(D._handleClick(i,B,m))})("cdkFocusChange",function(n){let i=v(t).$index,m=b();return y(m._tabFocusChanged(n,i))}),I(2,"span",8)(3,"div",9),r(4,"span",10)(5,"span",11),T(6,Mn,1,1,null,12)(7,Pn,1,1),s()()()}if(a&2){let t=o.$implicit,e=o.$index,n=bt(1),i=b();nt(t.labelClass),C("mdc-tab--active",i.selectedIndex===e),p("id",i._getTabLabelId(t,e))("disabled",t.disabled)("fitInkBarToContent",i.fitInkBarToContent),E("tabIndex",i._getTabIndex(e))("aria-posinset",e+1)("aria-setsize",i._tabs.length)("aria-controls",i._getTabContentId(e))("aria-selected",i.selectedIndex===e)("aria-label",t.ariaLabel||null)("aria-labelledby",!t.ariaLabel&&t.ariaLabelledby?t.ariaLabelledby:null),l(3),p("matRippleTrigger",n)("matRippleDisabled",t.disabled||i.disableRipple),l(3),w(t.templateLabel?6:7)}}function Dn(a,o){a&1&&tt(0)}function En(a,o){if(a&1){let t=S();r(0,"mat-tab-body",13),h("_onCentered",function(){v(t);let n=b();return y(n._removeTabBodyWrapperHeight())})("_onCentering",function(n){v(t);let i=b();return y(i._setTabBodyWrapperHeight(n))})("_beforeCentering",function(n){v(t);let i=b();return y(i._bodyCentered(n))}),s()}if(a&2){let t=o.$implicit,e=o.$index,n=b();nt(t.bodyClass),p("id",n._getTabContentId(e))("content",t.content)("position",t.position)("animationDuration",n.animationDuration)("preserveContent",n.preserveContent),E("tabindex",n.contentTabIndex!=null&&n.selectedIndex===e?n.contentTabIndex:null)("aria-labelledby",n._getTabLabelId(t,e))("aria-hidden",n.selectedIndex!==e)}}var Bn=new O("MatTabContent"),Rn=(()=>{class a{template=c(U);constructor(){}static \u0275fac=function(e){return new(e||a)};static \u0275dir=A({type:a,selectors:[["","matTabContent",""]],features:[$([{provide:Bn,useExisting:a}])]})}return a})(),Ln=new O("MatTabLabel"),an=new O("MAT_TAB"),wt=(()=>{class a extends pe{_closestTab=c(an,{optional:!0});static \u0275fac=(()=>{let t;return function(n){return(t||(t=Y(a)))(n||a)}})();static \u0275dir=A({type:a,selectors:[["","mat-tab-label",""],["","matTabLabel",""]],features:[$([{provide:Ln,useExisting:a}]),j]})}return a})(),on=new O("MAT_TAB_GROUP"),It=(()=>{class a{_viewContainerRef=c(Qt);_closestTabGroup=c(on,{optional:!0});disabled=!1;get templateLabel(){return this._templateLabel}set templateLabel(t){this._setTemplateLabelInput(t)}_templateLabel;_explicitContent=void 0;_implicitContent;textLabel="";ariaLabel;ariaLabelledby;labelClass;bodyClass;id=null;_contentPortal=null;get content(){return this._contentPortal}_stateChanges=new J;position=null;origin=null;isActive=!1;constructor(){c(ee).load(re)}ngOnChanges(t){(t.hasOwnProperty("textLabel")||t.hasOwnProperty("disabled"))&&this._stateChanges.next()}ngOnDestroy(){this._stateChanges.complete()}ngOnInit(){this._contentPortal=new be(this._explicitContent||this._implicitContent,this._viewContainerRef)}_setTemplateLabelInput(t){t&&t._closestTab===this&&(this._templateLabel=t)}static \u0275fac=function(e){return new(e||a)};static \u0275cmp=L({type:a,selectors:[["mat-tab"]],contentQueries:function(e,n,i){if(e&1&&et(i,wt,5)(i,Rn,7,U),e&2){let m;u(m=g())&&(n.templateLabel=m.first),u(m=g())&&(n._explicitContent=m.first)}},viewQuery:function(e,n){if(e&1&&Q(U,7),e&2){let i;u(i=g())&&(n._implicitContent=i.first)}},hostAttrs:["hidden",""],hostVars:1,hostBindings:function(e,n){e&2&&E("id",null)},inputs:{disabled:[2,"disabled","disabled",x],textLabel:[0,"label","textLabel"],ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],labelClass:"labelClass",bodyClass:"bodyClass",id:"id"},exportAs:["matTab"],features:[$([{provide:an,useExisting:a}]),zt],ngContentSelectors:Tt,decls:1,vars:0,template:function(e,n){e&1&&(X(),Gt(0,un,1,0,"ng-template"))},encapsulation:2})}return a})(),yt="mdc-tab-indicator--active",tn="mdc-tab-indicator--no-transition",Ct=class{_items;_currentItem;constructor(o){this._items=o}hide(){this._items.forEach(o=>o.deactivateInkBar()),this._currentItem=void 0}alignToElement(o){let t=this._items.find(n=>n.elementRef.nativeElement===o),e=this._currentItem;if(t!==e&&(e?.deactivateInkBar(),t)){let n=e?.elementRef.nativeElement.getBoundingClientRect?.();t.activateInkBar(n),this._currentItem=t}}},An=(()=>{class a{_elementRef=c(V);_inkBarElement=null;_inkBarContentElement=null;_fitToContent=!1;get fitInkBarToContent(){return this._fitToContent}set fitInkBarToContent(t){this._fitToContent!==t&&(this._fitToContent=t,this._inkBarElement&&this._appendInkBarElement())}activateInkBar(t){let e=this._elementRef.nativeElement;if(!t||!e.getBoundingClientRect||!this._inkBarContentElement){e.classList.add(yt);return}let n=e.getBoundingClientRect(),i=t.width/n.width,m=t.left-n.left;e.classList.add(tn),this._inkBarContentElement.style.setProperty("transform",`translateX(${m}px) scaleX(${i})`),e.getBoundingClientRect(),e.classList.remove(tn),e.classList.add(yt),this._inkBarContentElement.style.setProperty("transform","")}deactivateInkBar(){this._elementRef.nativeElement.classList.remove(yt)}ngOnInit(){this._createInkBarElement()}ngOnDestroy(){this._inkBarElement?.remove(),this._inkBarElement=this._inkBarContentElement=null}_createInkBarElement(){let t=this._elementRef.nativeElement.ownerDocument||document,e=this._inkBarElement=t.createElement("span"),n=this._inkBarContentElement=t.createElement("span");e.className="mdc-tab-indicator",n.className="mdc-tab-indicator__content mdc-tab-indicator__content--underline",e.appendChild(this._inkBarContentElement),this._appendInkBarElement()}_appendInkBarElement(){this._inkBarElement;let t=this._fitToContent?this._elementRef.nativeElement.querySelector(".mdc-tab__content"):this._elementRef.nativeElement;t.appendChild(this._inkBarElement)}static \u0275fac=function(e){return new(e||a)};static \u0275dir=A({type:a,inputs:{fitInkBarToContent:[2,"fitInkBarToContent","fitInkBarToContent",x]}})}return a})();var rn=(()=>{class a extends An{elementRef=c(V);disabled=!1;focus(){this.elementRef.nativeElement.focus()}getOffsetLeft(){return this.elementRef.nativeElement.offsetLeft}getOffsetWidth(){return this.elementRef.nativeElement.offsetWidth}static \u0275fac=(()=>{let t;return function(n){return(t||(t=Y(a)))(n||a)}})();static \u0275dir=A({type:a,selectors:[["","matTabLabelWrapper",""]],hostVars:3,hostBindings:function(e,n){e&2&&(E("aria-disabled",!!n.disabled),C("mat-mdc-tab-disabled",n.disabled))},inputs:{disabled:[2,"disabled","disabled",x]},features:[j]})}return a})(),en={passive:!0},Fn=650,On=100,Vn=(()=>{class a{_elementRef=c(V);_changeDetectorRef=c(ot);_viewportRuler=c(me);_dir=c(ut,{optional:!0});_ngZone=c(z);_platform=c(ht);_sharedResizeObserver=c(We);_injector=c(dt);_renderer=c(ct);_animationsDisabled=st();_eventCleanups;_scrollDistance=0;_selectedIndexChanged=!1;_destroyed=new J;_showPaginationControls=!1;_disableScrollAfter=!0;_disableScrollBefore=!0;_tabLabelCount;_scrollDistanceChanged=!1;_keyManager;_currentTextContent;_stopScrolling=new J;disablePagination=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(t){let e=isNaN(t)?0:t;this._selectedIndex!=e&&(this._selectedIndexChanged=!0,this._selectedIndex=e,this._keyManager&&this._keyManager.updateActiveItem(e))}_selectedIndex=0;selectFocusedIndex=new k;indexFocused=new k;constructor(){this._eventCleanups=this._ngZone.runOutsideAngular(()=>[this._renderer.listen(this._elementRef.nativeElement,"mouseleave",()=>this._stopInterval())])}ngAfterViewInit(){this._eventCleanups.push(this._renderer.listen(this._previousPaginator.nativeElement,"touchstart",()=>this._handlePaginatorPress("before"),en),this._renderer.listen(this._nextPaginator.nativeElement,"touchstart",()=>this._handlePaginatorPress("after"),en))}ngAfterContentInit(){let t=this._dir?this._dir.change:Bt("ltr"),e=this._sharedResizeObserver.observe(this._elementRef.nativeElement).pipe(Ot(32),H(this._destroyed)),n=this._viewportRuler.change(150).pipe(H(this._destroyed)),i=()=>{this.updatePagination(),this._alignInkBarToSelectedTab()};this._keyManager=new ie(this._items).withHorizontalOrientation(this._getLayoutDirection()).withHomeAndEnd().withWrap().skipPredicate(()=>!1),this._keyManager.updateActiveItem(Math.max(this._selectedIndex,0)),K(i,{injector:this._injector}),q(t,n,e,this._items.changes,this._itemsResized()).pipe(H(this._destroyed)).subscribe(()=>{this._ngZone.run(()=>{Promise.resolve().then(()=>{this._scrollDistance=Math.max(0,Math.min(this._getMaxScrollDistance(),this._scrollDistance)),i()})}),this._keyManager?.withHorizontalOrientation(this._getLayoutDirection())}),this._keyManager.change.subscribe(m=>{this.indexFocused.emit(m),this._setTabFocus(m)})}_itemsResized(){return typeof ResizeObserver!="function"?Et:this._items.changes.pipe(Z(this._items),Nt(t=>new Dt(e=>this._ngZone.runOutsideAngular(()=>{let n=new ResizeObserver(i=>e.next(i));return t.forEach(i=>n.observe(i.elementRef.nativeElement)),()=>{n.disconnect()}}))),Vt(1),Ft(t=>t.some(e=>e.contentRect.width>0&&e.contentRect.height>0)))}ngAfterContentChecked(){this._tabLabelCount!=this._items.length&&(this.updatePagination(),this._tabLabelCount=this._items.length,this._changeDetectorRef.markForCheck()),this._selectedIndexChanged&&(this._scrollToLabel(this._selectedIndex),this._checkScrollingControls(),this._alignInkBarToSelectedTab(),this._selectedIndexChanged=!1,this._changeDetectorRef.markForCheck()),this._scrollDistanceChanged&&(this._updateTabScrollPosition(),this._scrollDistanceChanged=!1,this._changeDetectorRef.markForCheck())}ngOnDestroy(){this._eventCleanups.forEach(t=>t()),this._keyManager?.destroy(),this._destroyed.next(),this._destroyed.complete(),this._stopScrolling.complete()}_handleKeydown(t){if(!ae(t))switch(t.keyCode){case 13:case 32:if(this.focusIndex!==this.selectedIndex){let e=this._items.get(this.focusIndex);e&&!e.disabled&&(this.selectFocusedIndex.emit(this.focusIndex),this._itemSelected(t))}break;default:this._keyManager?.onKeydown(t)}}_onContentChanges(){let t=this._elementRef.nativeElement.textContent;t!==this._currentTextContent&&(this._currentTextContent=t||"",this._ngZone.run(()=>{this.updatePagination(),this._alignInkBarToSelectedTab(),this._changeDetectorRef.markForCheck()}))}updatePagination(){this._checkPaginationEnabled(),this._checkScrollingControls(),this._updateTabScrollPosition()}get focusIndex(){return this._keyManager?this._keyManager.activeItemIndex:0}set focusIndex(t){!this._isValidIndex(t)||this.focusIndex===t||!this._keyManager||this._keyManager.setActiveItem(t)}_isValidIndex(t){return this._items?!!this._items.toArray()[t]:!0}_setTabFocus(t){if(this._showPaginationControls&&this._scrollToLabel(t),this._items&&this._items.length){this._items.toArray()[t].focus();let e=this._tabListContainer.nativeElement;this._getLayoutDirection()=="ltr"?e.scrollLeft=0:e.scrollLeft=e.scrollWidth-e.offsetWidth}}_getLayoutDirection(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}_updateTabScrollPosition(){if(this.disablePagination)return;let t=this.scrollDistance,e=this._getLayoutDirection()==="ltr"?-t:t;this._tabList.nativeElement.style.transform=`translateX(${Math.round(e)}px)`,(this._platform.TRIDENT||this._platform.EDGE)&&(this._tabListContainer.nativeElement.scrollLeft=0)}get scrollDistance(){return this._scrollDistance}set scrollDistance(t){this._scrollTo(t)}_scrollHeader(t){let e=this._tabListContainer.nativeElement.offsetWidth,n=(t=="before"?-1:1)*e/3;return this._scrollTo(this._scrollDistance+n)}_handlePaginatorClick(t){this._stopInterval(),this._scrollHeader(t)}_scrollToLabel(t){if(this.disablePagination)return;let e=this._items?this._items.toArray()[t]:null;if(!e)return;let n=this._tabListContainer.nativeElement.offsetWidth,{offsetLeft:i,offsetWidth:m}=e.elementRef.nativeElement,D,B;this._getLayoutDirection()=="ltr"?(D=i,B=D+m):(B=this._tabListInner.nativeElement.offsetWidth-i,D=B-m);let lt=this.scrollDistance,Mt=this.scrollDistance+n;D<lt?this.scrollDistance-=lt-D:B>Mt&&(this.scrollDistance+=Math.min(B-Mt,D-lt))}_checkPaginationEnabled(){if(this.disablePagination)this._showPaginationControls=!1;else{let t=this._tabListInner.nativeElement.scrollWidth,e=this._elementRef.nativeElement.offsetWidth,n=t-e>=5;n||(this.scrollDistance=0),n!==this._showPaginationControls&&(this._showPaginationControls=n,this._changeDetectorRef.markForCheck())}}_checkScrollingControls(){this.disablePagination?this._disableScrollAfter=this._disableScrollBefore=!0:(this._disableScrollBefore=this.scrollDistance==0,this._disableScrollAfter=this.scrollDistance==this._getMaxScrollDistance(),this._changeDetectorRef.markForCheck())}_getMaxScrollDistance(){let t=this._tabListInner.nativeElement.scrollWidth,e=this._tabListContainer.nativeElement.offsetWidth;return t-e||0}_alignInkBarToSelectedTab(){let t=this._items&&this._items.length?this._items.toArray()[this.selectedIndex]:null,e=t?t.elementRef.nativeElement:null;e?this._inkBar.alignToElement(e):this._inkBar.hide()}_stopInterval(){this._stopScrolling.next()}_handlePaginatorPress(t,e){e&&e.button!=null&&e.button!==0||(this._stopInterval(),Lt(Fn,On).pipe(H(q(this._stopScrolling,this._destroyed))).subscribe(()=>{let{maxScrollDistance:n,distance:i}=this._scrollHeader(t);(i===0||i>=n)&&this._stopInterval()}))}_scrollTo(t){if(this.disablePagination)return{maxScrollDistance:0,distance:0};let e=this._getMaxScrollDistance();return this._scrollDistance=Math.max(0,Math.min(e,t)),this._scrollDistanceChanged=!0,this._checkScrollingControls(),{maxScrollDistance:e,distance:this._scrollDistance}}static \u0275fac=function(e){return new(e||a)};static \u0275dir=A({type:a,inputs:{disablePagination:[2,"disablePagination","disablePagination",x],selectedIndex:[2,"selectedIndex","selectedIndex",rt]},outputs:{selectFocusedIndex:"selectFocusedIndex",indexFocused:"indexFocused"}})}return a})(),Nn=(()=>{class a extends Vn{_items;_tabListContainer;_tabList;_tabListInner;_nextPaginator;_previousPaginator;_inkBar;ariaLabel;ariaLabelledby;disableRipple=!1;ngAfterContentInit(){this._inkBar=new Ct(this._items),super.ngAfterContentInit()}_itemSelected(t){t.preventDefault()}static \u0275fac=(()=>{let t;return function(n){return(t||(t=Y(a)))(n||a)}})();static \u0275cmp=L({type:a,selectors:[["mat-tab-header"]],contentQueries:function(e,n,i){if(e&1&&et(i,rn,4),e&2){let m;u(m=g())&&(n._items=m)}},viewQuery:function(e,n){if(e&1&&Q(gn,7)(fn,7)(vn,7)(yn,5)(Cn,5),e&2){let i;u(i=g())&&(n._tabListContainer=i.first),u(i=g())&&(n._tabList=i.first),u(i=g())&&(n._tabListInner=i.first),u(i=g())&&(n._nextPaginator=i.first),u(i=g())&&(n._previousPaginator=i.first)}},hostAttrs:[1,"mat-mdc-tab-header"],hostVars:4,hostBindings:function(e,n){e&2&&C("mat-mdc-tab-header-pagination-controls-enabled",n._showPaginationControls)("mat-mdc-tab-header-rtl",n._getLayoutDirection()=="rtl")},inputs:{ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],disableRipple:[2,"disableRipple","disableRipple",x]},features:[j],ngContentSelectors:Tt,decls:13,vars:10,consts:[["previousPaginator",""],["tabListContainer",""],["tabList",""],["tabListInner",""],["nextPaginator",""],["mat-ripple","",1,"mat-mdc-tab-header-pagination","mat-mdc-tab-header-pagination-before",3,"click","mousedown","touchend","matRippleDisabled"],[1,"mat-mdc-tab-header-pagination-chevron"],[1,"mat-mdc-tab-label-container",3,"keydown"],["role","tablist",1,"mat-mdc-tab-list",3,"cdkObserveContent"],[1,"mat-mdc-tab-labels"],["mat-ripple","",1,"mat-mdc-tab-header-pagination","mat-mdc-tab-header-pagination-after",3,"mousedown","click","touchend","matRippleDisabled"]],template:function(e,n){e&1&&(X(),r(0,"div",5,0),h("click",function(){return n._handlePaginatorClick("before")})("mousedown",function(m){return n._handlePaginatorPress("before",m)})("touchend",function(){return n._stopInterval()}),I(2,"div",6),s(),r(3,"div",7,1),h("keydown",function(m){return n._handleKeydown(m)}),r(5,"div",8,2),h("cdkObserveContent",function(){return n._onContentChanges()}),r(7,"div",9,3),tt(9),s()()(),r(10,"div",10,4),h("mousedown",function(m){return n._handlePaginatorPress("after",m)})("click",function(){return n._handlePaginatorClick("after")})("touchend",function(){return n._stopInterval()}),I(12,"div",6),s()),e&2&&(C("mat-mdc-tab-header-pagination-disabled",n._disableScrollBefore),p("matRippleDisabled",n._disableScrollBefore||n.disableRipple),l(3),C("_mat-animation-noopable",n._animationsDisabled),l(2),E("aria-label",n.ariaLabel||null)("aria-labelledby",n.ariaLabelledby||null),l(5),C("mat-mdc-tab-header-pagination-disabled",n._disableScrollAfter),p("matRippleDisabled",n._disableScrollAfter||n.disableRipple))},dependencies:[_t,ne],styles:[`.mat-mdc-tab-header {
  display: flex;
  overflow: hidden;
  position: relative;
  flex-shrink: 0;
}

.mdc-tab-indicator .mdc-tab-indicator__content {
  transition-duration: var(--mat-tab-animation-duration, 250ms);
}

.mat-mdc-tab-header-pagination {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: none;
  justify-content: center;
  align-items: center;
  min-width: 32px;
  cursor: pointer;
  z-index: 2;
  -webkit-tap-highlight-color: transparent;
  touch-action: none;
  box-sizing: content-box;
  outline: 0;
}
.mat-mdc-tab-header-pagination::-moz-focus-inner {
  border: 0;
}
.mat-mdc-tab-header-pagination .mat-ripple-element {
  opacity: 0.12;
  background-color: var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab-header-pagination-controls-enabled .mat-mdc-tab-header-pagination {
  display: flex;
}

.mat-mdc-tab-header-pagination-before,
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after {
  padding-left: 4px;
}
.mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {
  transform: rotate(-135deg);
}

.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before,
.mat-mdc-tab-header-pagination-after {
  padding-right: 4px;
}
.mat-mdc-tab-header-rtl .mat-mdc-tab-header-pagination-before .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-header-pagination-after .mat-mdc-tab-header-pagination-chevron {
  transform: rotate(45deg);
}

.mat-mdc-tab-header-pagination-chevron {
  border-style: solid;
  border-width: 2px 2px 0 0;
  height: 8px;
  width: 8px;
  border-color: var(--mat-tab-pagination-icon-color, var(--mat-sys-on-surface));
}

.mat-mdc-tab-header-pagination-disabled {
  box-shadow: none;
  cursor: default;
  pointer-events: none;
}
.mat-mdc-tab-header-pagination-disabled .mat-mdc-tab-header-pagination-chevron {
  opacity: 0.4;
}

.mat-mdc-tab-list {
  flex-grow: 1;
  position: relative;
  transition: transform 500ms cubic-bezier(0.35, 0, 0.25, 1);
}
._mat-animation-noopable .mat-mdc-tab-list {
  transition: none;
}

.mat-mdc-tab-label-container {
  display: flex;
  flex-grow: 1;
  overflow: hidden;
  z-index: 1;
  border-bottom-style: solid;
  border-bottom-width: var(--mat-tab-divider-height, 1px);
  border-bottom-color: var(--mat-tab-divider-color, var(--mat-sys-surface-variant));
}
.mat-mdc-tab-group-inverted-header .mat-mdc-tab-label-container {
  border-bottom: none;
  border-top-style: solid;
  border-top-width: var(--mat-tab-divider-height, 1px);
  border-top-color: var(--mat-tab-divider-color, var(--mat-sys-surface-variant));
}

.mat-mdc-tab-labels {
  display: flex;
  flex: 1 0 auto;
}
[mat-align-tabs=center] > .mat-mdc-tab-header .mat-mdc-tab-labels {
  justify-content: center;
}
[mat-align-tabs=end] > .mat-mdc-tab-header .mat-mdc-tab-labels {
  justify-content: flex-end;
}
.cdk-drop-list .mat-mdc-tab-labels, .mat-mdc-tab-labels.cdk-drop-list {
  min-height: var(--mat-tab-container-height, 48px);
}

.mat-mdc-tab::before {
  margin: 5px;
}
@media (forced-colors: active) {
  .mat-mdc-tab[aria-disabled=true] {
    color: GrayText;
  }
}
`],encapsulation:2})}return a})(),Wn=new O("MAT_TABS_CONFIG"),nn=(()=>{class a extends gt{_host=c(xt);_ngZone=c(z);_centeringSub=R.EMPTY;_leavingSub=R.EMPTY;constructor(){super()}ngOnInit(){super.ngOnInit(),this._centeringSub=this._host._beforeCentering.pipe(Z(this._host._isCenterPosition())).subscribe(t=>{this._host._content&&t&&!this.hasAttached()&&this._ngZone.run(()=>{Promise.resolve().then(),this.attach(this._host._content)})}),this._leavingSub=this._host._afterLeavingCenter.subscribe(()=>{this._host.preserveContent||this._ngZone.run(()=>this.detach())})}ngOnDestroy(){super.ngOnDestroy(),this._centeringSub.unsubscribe(),this._leavingSub.unsubscribe()}static \u0275fac=function(e){return new(e||a)};static \u0275dir=A({type:a,selectors:[["","matTabBodyHost",""]],features:[j]})}return a})(),xt=(()=>{class a{_elementRef=c(V);_dir=c(ut,{optional:!0});_ngZone=c(z);_injector=c(dt);_renderer=c(ct);_diAnimationsDisabled=st();_eventCleanups;_initialized=!1;_fallbackTimer;_positionIndex;_dirChangeSubscription=R.EMPTY;_position;_previousPosition;_onCentering=new k;_beforeCentering=new k;_afterLeavingCenter=new k;_onCentered=new k(!0);_portalHost;_contentElement;_content;animationDuration="500ms";preserveContent=!1;set position(t){this._positionIndex=t,this._computePositionAnimationState()}constructor(){if(this._dir){let t=c(ot);this._dirChangeSubscription=this._dir.change.subscribe(e=>{this._computePositionAnimationState(e),t.markForCheck()})}}ngOnInit(){this._bindTransitionEvents(),this._position==="center"&&(this._setActiveClass(!0),K(()=>this._onCentering.emit(this._elementRef.nativeElement.clientHeight),{injector:this._injector})),this._initialized=!0}ngOnDestroy(){clearTimeout(this._fallbackTimer),this._eventCleanups?.forEach(t=>t()),this._dirChangeSubscription.unsubscribe()}_bindTransitionEvents(){this._ngZone.runOutsideAngular(()=>{let t=this._elementRef.nativeElement,e=n=>{n.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.remove("mat-tab-body-animating"),n.type==="transitionend"&&this._transitionDone())};this._eventCleanups=[this._renderer.listen(t,"transitionstart",n=>{n.target===this._contentElement?.nativeElement&&(this._elementRef.nativeElement.classList.add("mat-tab-body-animating"),this._transitionStarted())}),this._renderer.listen(t,"transitionend",e),this._renderer.listen(t,"transitioncancel",e)]})}_transitionStarted(){clearTimeout(this._fallbackTimer);let t=this._position==="center";this._beforeCentering.emit(t),t&&this._onCentering.emit(this._elementRef.nativeElement.clientHeight)}_transitionDone(){this._position==="center"?this._onCentered.emit():this._previousPosition==="center"&&this._afterLeavingCenter.emit()}_setActiveClass(t){this._elementRef.nativeElement.classList.toggle("mat-mdc-tab-body-active",t)}_getLayoutDirection(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}_isCenterPosition(){return this._positionIndex===0}_computePositionAnimationState(t=this._getLayoutDirection()){this._previousPosition=this._position,this._positionIndex<0?this._position=t=="ltr"?"left":"right":this._positionIndex>0?this._position=t=="ltr"?"right":"left":this._position="center",this._animationsDisabled()?this._simulateTransitionEvents():this._initialized&&(this._position==="center"||this._previousPosition==="center")&&(clearTimeout(this._fallbackTimer),this._fallbackTimer=this._ngZone.runOutsideAngular(()=>setTimeout(()=>this._simulateTransitionEvents(),100)))}_simulateTransitionEvents(){this._transitionStarted(),K(()=>this._transitionDone(),{injector:this._injector})}_animationsDisabled(){return this._diAnimationsDisabled||this.animationDuration==="0ms"||this.animationDuration==="0s"}static \u0275fac=function(e){return new(e||a)};static \u0275cmp=L({type:a,selectors:[["mat-tab-body"]],viewQuery:function(e,n){if(e&1&&Q(nn,5)(xn,5),e&2){let i;u(i=g())&&(n._portalHost=i.first),u(i=g())&&(n._contentElement=i.first)}},hostAttrs:[1,"mat-mdc-tab-body"],hostVars:1,hostBindings:function(e,n){e&2&&E("inert",n._position==="center"?null:"")},inputs:{_content:[0,"content","_content"],animationDuration:"animationDuration",preserveContent:"preserveContent",position:"position"},outputs:{_onCentering:"_onCentering",_beforeCentering:"_beforeCentering",_onCentered:"_onCentered"},decls:3,vars:6,consts:[["content",""],["cdkScrollable","",1,"mat-mdc-tab-body-content"],["matTabBodyHost",""]],template:function(e,n){e&1&&(r(0,"div",1,0),N(2,kn,0,0,"ng-template",2),s()),e&2&&C("mat-tab-body-content-left",n._position==="left")("mat-tab-body-content-right",n._position==="right")("mat-tab-body-content-can-animate",n._position==="center"||n._previousPosition==="center")},dependencies:[nn,ce],styles:[`.mat-mdc-tab-body {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  overflow: hidden;
  outline: 0;
  flex-basis: 100%;
}
.mat-mdc-tab-body.mat-mdc-tab-body-active {
  position: relative;
  overflow-x: hidden;
  overflow-y: auto;
  z-index: 1;
  flex-grow: 1;
}
.mat-mdc-tab-group.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body.mat-mdc-tab-body-active {
  overflow-y: hidden;
}

.mat-mdc-tab-body-content {
  height: 100%;
  overflow: auto;
  transform: none;
  visibility: hidden;
}
.mat-tab-body-animating > .mat-mdc-tab-body-content, .mat-mdc-tab-body-active > .mat-mdc-tab-body-content {
  visibility: visible;
}
.mat-tab-body-animating > .mat-mdc-tab-body-content {
  min-height: 1px;
}
.mat-mdc-tab-group-dynamic-height .mat-mdc-tab-body-content {
  overflow: hidden;
}

.mat-tab-body-content-can-animate {
  transition: transform var(--mat-tab-animation-duration) 1ms cubic-bezier(0.35, 0, 0.25, 1);
}
.mat-mdc-tab-body-wrapper._mat-animation-noopable .mat-tab-body-content-can-animate {
  transition: none;
}

.mat-tab-body-content-left {
  transform: translate3d(-100%, 0, 0);
}

.mat-tab-body-content-right {
  transform: translate3d(100%, 0, 0);
}
`],encapsulation:2})}return a})(),sn=(()=>{class a{_elementRef=c(V);_changeDetectorRef=c(ot);_ngZone=c(z);_tabsSubscription=R.EMPTY;_tabLabelSubscription=R.EMPTY;_tabBodySubscription=R.EMPTY;_diAnimationsDisabled=st();_allTabs;_tabBodies;_tabBodyWrapper;_tabHeader;_tabs=new jt;_indexToSelect=0;_lastFocusedTabIndex=null;_tabBodyWrapperHeight=0;color;get fitInkBarToContent(){return this._fitInkBarToContent}set fitInkBarToContent(t){this._fitInkBarToContent=t,this._changeDetectorRef.markForCheck()}_fitInkBarToContent=!1;stretchTabs=!0;alignTabs=null;dynamicHeight=!1;get selectedIndex(){return this._selectedIndex}set selectedIndex(t){this._indexToSelect=isNaN(t)?null:t}_selectedIndex=null;headerPosition="above";get animationDuration(){return this._animationDuration}set animationDuration(t){let e=t+"";this._animationDuration=/^\d+$/.test(e)?t+"ms":e}_animationDuration;get contentTabIndex(){return this._contentTabIndex}set contentTabIndex(t){this._contentTabIndex=isNaN(t)?null:t}_contentTabIndex=null;disablePagination=!1;disableRipple=!1;preserveContent=!1;get backgroundColor(){return this._backgroundColor}set backgroundColor(t){let e=this._elementRef.nativeElement.classList;e.remove("mat-tabs-with-background",`mat-background-${this.backgroundColor}`),t&&e.add("mat-tabs-with-background",`mat-background-${t}`),this._backgroundColor=t}_backgroundColor;ariaLabel;ariaLabelledby;selectedIndexChange=new k;focusChange=new k;animationDone=new k;selectedTabChange=new k(!0);_groupId;_isServer=!c(ht).isBrowser;constructor(){let t=c(Wn,{optional:!0});this._groupId=c(oe).getId("mat-tab-group-"),this.animationDuration=t&&t.animationDuration?t.animationDuration:"500ms",this.disablePagination=t&&t.disablePagination!=null?t.disablePagination:!1,this.dynamicHeight=t&&t.dynamicHeight!=null?t.dynamicHeight:!1,t?.contentTabIndex!=null&&(this.contentTabIndex=t.contentTabIndex),this.preserveContent=!!t?.preserveContent,this.fitInkBarToContent=t&&t.fitInkBarToContent!=null?t.fitInkBarToContent:!1,this.stretchTabs=t&&t.stretchTabs!=null?t.stretchTabs:!0,this.alignTabs=t&&t.alignTabs!=null?t.alignTabs:null}ngAfterContentChecked(){let t=this._indexToSelect=this._clampTabIndex(this._indexToSelect);if(this._selectedIndex!=t){let e=this._selectedIndex==null;if(!e){this.selectedTabChange.emit(this._createChangeEvent(t));let n=this._tabBodyWrapper.nativeElement;n.style.minHeight=n.clientHeight+"px"}Promise.resolve().then(()=>{this._tabs.forEach((n,i)=>n.isActive=i===t),e||(this.selectedIndexChange.emit(t),this._tabBodyWrapper.nativeElement.style.minHeight="")})}this._tabs.forEach((e,n)=>{e.position=n-t,this._selectedIndex!=null&&e.position==0&&!e.origin&&(e.origin=t-this._selectedIndex)}),this._selectedIndex!==t&&(this._selectedIndex=t,this._lastFocusedTabIndex=null,this._changeDetectorRef.markForCheck())}ngAfterContentInit(){this._subscribeToAllTabChanges(),this._subscribeToTabLabels(),this._tabsSubscription=this._tabs.changes.subscribe(()=>{let t=this._clampTabIndex(this._indexToSelect);if(t===this._selectedIndex){let e=this._tabs.toArray(),n;for(let i=0;i<e.length;i++)if(e[i].isActive){this._indexToSelect=this._selectedIndex=i,this._lastFocusedTabIndex=null,n=e[i];break}!n&&e[t]&&Promise.resolve().then(()=>{e[t].isActive=!0,this.selectedTabChange.emit(this._createChangeEvent(t))})}this._changeDetectorRef.markForCheck()})}ngAfterViewInit(){this._tabBodySubscription=this._tabBodies.changes.subscribe(()=>this._bodyCentered(!0))}_subscribeToAllTabChanges(){this._allTabs.changes.pipe(Z(this._allTabs)).subscribe(t=>{this._tabs.reset(t.filter(e=>e._closestTabGroup===this||!e._closestTabGroup)),this._tabs.notifyOnChanges()})}ngOnDestroy(){this._tabs.destroy(),this._tabsSubscription.unsubscribe(),this._tabLabelSubscription.unsubscribe(),this._tabBodySubscription.unsubscribe()}realignInkBar(){this._tabHeader&&this._tabHeader._alignInkBarToSelectedTab()}updatePagination(){this._tabHeader&&this._tabHeader.updatePagination()}focusTab(t){let e=this._tabHeader;e&&(e.focusIndex=t)}_focusChanged(t){this._lastFocusedTabIndex=t,this.focusChange.emit(this._createChangeEvent(t))}_createChangeEvent(t){let e=new kt;return e.index=t,this._tabs&&this._tabs.length&&(e.tab=this._tabs.toArray()[t]),e}_subscribeToTabLabels(){this._tabLabelSubscription&&this._tabLabelSubscription.unsubscribe(),this._tabLabelSubscription=q(...this._tabs.map(t=>t._stateChanges)).subscribe(()=>this._changeDetectorRef.markForCheck())}_clampTabIndex(t){return Math.min(this._tabs.length-1,Math.max(t||0,0))}_getTabLabelId(t,e){return t.id||`${this._groupId}-label-${e}`}_getTabContentId(t){return`${this._groupId}-content-${t}`}_setTabBodyWrapperHeight(t){if(!this.dynamicHeight||!this._tabBodyWrapperHeight){this._tabBodyWrapperHeight=t;return}let e=this._tabBodyWrapper.nativeElement;e.style.height=this._tabBodyWrapperHeight+"px",this._tabBodyWrapper.nativeElement.offsetHeight&&(e.style.height=t+"px")}_removeTabBodyWrapperHeight(){let t=this._tabBodyWrapper.nativeElement;this._tabBodyWrapperHeight=t.clientHeight,t.style.height="",this._ngZone.run(()=>this.animationDone.emit())}_handleClick(t,e,n){e.focusIndex=n,t.disabled||(this.selectedIndex=n)}_getTabIndex(t){let e=this._lastFocusedTabIndex??this.selectedIndex;return t===e?0:-1}_tabFocusChanged(t,e){t&&t!=="mouse"&&t!=="touch"&&(this._tabHeader.focusIndex=e)}_bodyCentered(t){t&&this._tabBodies?.forEach((e,n)=>e._setActiveClass(n===this._selectedIndex))}_animationsDisabled(){return this._diAnimationsDisabled||this.animationDuration==="0"||this.animationDuration==="0ms"}static \u0275fac=function(e){return new(e||a)};static \u0275cmp=L({type:a,selectors:[["mat-tab-group"]],contentQueries:function(e,n,i){if(e&1&&et(i,It,5),e&2){let m;u(m=g())&&(n._allTabs=m)}},viewQuery:function(e,n){if(e&1&&Q(Tn,5)(wn,5)(xt,5),e&2){let i;u(i=g())&&(n._tabBodyWrapper=i.first),u(i=g())&&(n._tabHeader=i.first),u(i=g())&&(n._tabBodies=i)}},hostAttrs:[1,"mat-mdc-tab-group"],hostVars:11,hostBindings:function(e,n){e&2&&(E("mat-align-tabs",n.alignTabs),nt("mat-"+(n.color||"primary")),Zt("--mat-tab-animation-duration",n.animationDuration),C("mat-mdc-tab-group-dynamic-height",n.dynamicHeight)("mat-mdc-tab-group-inverted-header",n.headerPosition==="below")("mat-mdc-tab-group-stretch-tabs",n.stretchTabs))},inputs:{color:"color",fitInkBarToContent:[2,"fitInkBarToContent","fitInkBarToContent",x],stretchTabs:[2,"mat-stretch-tabs","stretchTabs",x],alignTabs:[0,"mat-align-tabs","alignTabs"],dynamicHeight:[2,"dynamicHeight","dynamicHeight",x],selectedIndex:[2,"selectedIndex","selectedIndex",rt],headerPosition:"headerPosition",animationDuration:"animationDuration",contentTabIndex:[2,"contentTabIndex","contentTabIndex",rt],disablePagination:[2,"disablePagination","disablePagination",x],disableRipple:[2,"disableRipple","disableRipple",x],preserveContent:[2,"preserveContent","preserveContent",x],backgroundColor:"backgroundColor",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"]},outputs:{selectedIndexChange:"selectedIndexChange",focusChange:"focusChange",animationDone:"animationDone",selectedTabChange:"selectedTabChange"},exportAs:["matTabGroup"],features:[$([{provide:on,useExisting:a}])],ngContentSelectors:Tt,decls:9,vars:8,consts:[["tabHeader",""],["tabBodyWrapper",""],["tabNode",""],[3,"indexFocused","selectFocusedIndex","selectedIndex","disableRipple","disablePagination","aria-label","aria-labelledby"],["role","tab","matTabLabelWrapper","","cdkMonitorElementFocus","",1,"mdc-tab","mat-mdc-tab","mat-focus-indicator",3,"id","mdc-tab--active","class","disabled","fitInkBarToContent"],[1,"mat-mdc-tab-body-wrapper"],["role","tabpanel",3,"id","class","content","position","animationDuration","preserveContent"],["role","tab","matTabLabelWrapper","","cdkMonitorElementFocus","",1,"mdc-tab","mat-mdc-tab","mat-focus-indicator",3,"click","cdkFocusChange","id","disabled","fitInkBarToContent"],[1,"mdc-tab__ripple"],["mat-ripple","",1,"mat-mdc-tab-ripple",3,"matRippleTrigger","matRippleDisabled"],[1,"mdc-tab__content"],[1,"mdc-tab__text-label"],[3,"cdkPortalOutlet"],["role","tabpanel",3,"_onCentered","_onCentering","_beforeCentering","id","content","position","animationDuration","preserveContent"]],template:function(e,n){e&1&&(X(),r(0,"mat-tab-header",3,0),h("indexFocused",function(m){return n._focusChanged(m)})("selectFocusedIndex",function(m){return n.selectedIndex=m}),M(2,Sn,8,17,"div",4,mt),s(),T(4,Dn,1,0),r(5,"div",5,1),M(7,En,1,10,"mat-tab-body",6,mt),s()),e&2&&(p("selectedIndex",n.selectedIndex||0)("disableRipple",n.disableRipple)("disablePagination",n.disablePagination),Jt("aria-label",n.ariaLabel)("aria-labelledby",n.ariaLabelledby),l(2),P(n._tabs),l(2),w(n._isServer?4:-1),l(),C("_mat-animation-noopable",n._animationsDisabled()),l(2),P(n._tabs))},dependencies:[Nn,rn,te,_t,gt,xt],styles:[`.mdc-tab {
  min-width: 90px;
  padding: 0 24px;
  display: flex;
  flex: 1 0 auto;
  justify-content: center;
  box-sizing: border-box;
  border: none;
  outline: none;
  text-align: center;
  white-space: nowrap;
  cursor: pointer;
  z-index: 1;
  touch-action: manipulation;
}

.mdc-tab__content {
  display: flex;
  align-items: center;
  justify-content: center;
  height: inherit;
  pointer-events: none;
}

.mdc-tab__text-label {
  transition: 150ms color linear;
  display: inline-block;
  line-height: 1;
  z-index: 2;
}

.mdc-tab--active .mdc-tab__text-label {
  transition-delay: 100ms;
}

._mat-animation-noopable .mdc-tab__text-label {
  transition: none;
}

.mdc-tab-indicator {
  display: flex;
  position: absolute;
  top: 0;
  left: 0;
  justify-content: center;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.mdc-tab-indicator__content {
  transition: var(--mat-tab-animation-duration, 250ms) transform cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: left;
  opacity: 0;
}

.mdc-tab-indicator__content--underline {
  align-self: flex-end;
  box-sizing: border-box;
  width: 100%;
  border-top-style: solid;
}

.mdc-tab-indicator--active .mdc-tab-indicator__content {
  opacity: 1;
}

._mat-animation-noopable .mdc-tab-indicator__content, .mdc-tab-indicator--no-transition .mdc-tab-indicator__content {
  transition: none;
}

.mat-mdc-tab-ripple.mat-mdc-tab-ripple {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  pointer-events: none;
}

.mat-mdc-tab {
  -webkit-tap-highlight-color: transparent;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-decoration: none;
  background: none;
  height: var(--mat-tab-container-height, 48px);
  font-family: var(--mat-tab-label-text-font, var(--mat-sys-title-small-font));
  font-size: var(--mat-tab-label-text-size, var(--mat-sys-title-small-size));
  letter-spacing: var(--mat-tab-label-text-tracking, var(--mat-sys-title-small-tracking));
  line-height: var(--mat-tab-label-text-line-height, var(--mat-sys-title-small-line-height));
  font-weight: var(--mat-tab-label-text-weight, var(--mat-sys-title-small-weight));
}
.mat-mdc-tab.mdc-tab {
  flex-grow: 0;
}
.mat-mdc-tab .mdc-tab-indicator__content--underline {
  border-color: var(--mat-tab-active-indicator-color, var(--mat-sys-primary));
  border-top-width: var(--mat-tab-active-indicator-height, 2px);
  border-radius: var(--mat-tab-active-indicator-shape, 0);
}
.mat-mdc-tab:hover .mdc-tab__text-label {
  color: var(--mat-tab-inactive-hover-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab:focus .mdc-tab__text-label {
  color: var(--mat-tab-inactive-focus-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active .mdc-tab__text-label {
  color: var(--mat-tab-active-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active .mdc-tab__ripple::before,
.mat-mdc-tab.mdc-tab--active .mat-ripple-element {
  background-color: var(--mat-tab-active-ripple-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active:hover .mdc-tab__text-label {
  color: var(--mat-tab-active-hover-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active:hover .mdc-tab-indicator__content--underline {
  border-color: var(--mat-tab-active-hover-indicator-color, var(--mat-sys-primary));
}
.mat-mdc-tab.mdc-tab--active:focus .mdc-tab__text-label {
  color: var(--mat-tab-active-focus-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab.mdc-tab--active:focus .mdc-tab-indicator__content--underline {
  border-color: var(--mat-tab-active-focus-indicator-color, var(--mat-sys-primary));
}
.mat-mdc-tab.mat-mdc-tab-disabled {
  opacity: 0.4;
  pointer-events: none;
}
.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__content {
  pointer-events: none;
}
.mat-mdc-tab.mat-mdc-tab-disabled .mdc-tab__ripple::before,
.mat-mdc-tab.mat-mdc-tab-disabled .mat-ripple-element {
  background-color: var(--mat-tab-disabled-ripple-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-tab .mdc-tab__ripple::before {
  content: "";
  display: block;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  opacity: 0;
  pointer-events: none;
  background-color: var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab .mdc-tab__text-label {
  color: var(--mat-tab-inactive-label-text-color, var(--mat-sys-on-surface));
  display: inline-flex;
  align-items: center;
}
.mat-mdc-tab .mdc-tab__content {
  position: relative;
  pointer-events: auto;
}
.mat-mdc-tab:hover .mdc-tab__ripple::before {
  opacity: 0.04;
}
.mat-mdc-tab.cdk-program-focused .mdc-tab__ripple::before, .mat-mdc-tab.cdk-keyboard-focused .mdc-tab__ripple::before {
  opacity: 0.12;
}
.mat-mdc-tab .mat-ripple-element {
  opacity: 0.12;
  background-color: var(--mat-tab-inactive-ripple-color, var(--mat-sys-on-surface));
}
.mat-mdc-tab-group.mat-mdc-tab-group-stretch-tabs > .mat-mdc-tab-header .mat-mdc-tab {
  flex-grow: 1;
}

.mat-mdc-tab-group {
  display: flex;
  flex-direction: column;
  max-width: 100%;
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination {
  background-color: var(--mat-tab-background-color);
}
.mat-mdc-tab-group.mat-tabs-with-background.mat-primary > .mat-mdc-tab-header .mat-mdc-tab .mdc-tab__text-label {
  color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background.mat-primary > .mat-mdc-tab-header .mdc-tab-indicator__content--underline {
  border-color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab__text-label {
  color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background:not(.mat-primary) > .mat-mdc-tab-header .mat-mdc-tab:not(.mdc-tab--active) .mdc-tab-indicator__content--underline {
  border-color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-focus-indicator::before, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron,
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-focus-indicator::before {
  border-color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-ripple-element, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mdc-tab__ripple::before, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-ripple-element, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mdc-tab__ripple::before {
  background-color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header .mat-mdc-tab-header-pagination-chevron, .mat-mdc-tab-group.mat-tabs-with-background > .mat-mdc-tab-header-pagination .mat-mdc-tab-header-pagination-chevron {
  color: var(--mat-tab-foreground-color);
}
.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header {
  flex-direction: column-reverse;
}
.mat-mdc-tab-group.mat-mdc-tab-group-inverted-header .mdc-tab-indicator__content--underline {
  align-self: flex-start;
}

.mat-mdc-tab-body-wrapper {
  position: relative;
  overflow: hidden;
  display: flex;
  transition: height 500ms cubic-bezier(0.35, 0, 0.25, 1);
}
.mat-mdc-tab-body-wrapper._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
`],encapsulation:2})}return a})(),kt=class{index;tab};var ln=(()=>{class a{static \u0275fac=function(e){return new(e||a)};static \u0275mod=$t({type:a});static \u0275inj=Wt({imports:[le]})}return a})();var mn=()=>[10,20,50],zn=()=>[],jn=a=>["/job-cards",a],dn=(a,o)=>o.value,bn=(a,o)=>o.id;function Qn(a,o){if(a&1){let t=S();r(0,"div",4)(1,"mat-icon",3),d(2,"warning_amber"),s(),r(3,"span"),d(4),s(),r(5,"button",16),h("click",function(){v(t);let n=b();return y(n.conflictBanner.set(null))}),d(6,"Dismiss"),s()()}a&2&&(l(4),f(o))}function $n(a,o){if(a&1&&(r(0,"span"),d(1),s()),a&2){let t=b();l(),W("Available Requests (",t.availableTotal(),")")}}function Gn(a,o){if(a&1&&(r(0,"mat-option",13),d(1),s()),a&2){let t=o.$implicit;p("value",t.value),l(),f(t.label)}}function Jn(a,o){a&1&&(r(0,"mat-card",17)(1,"mat-card-content")(2,"p"),d(3,"No open repair requests match your current filters."),s()()())}function qn(a,o){if(a&1&&I(0,"app-photo-gallery",30),a&2){let t=b().$implicit,e=b().$implicit;p("jobNumber",e.jobNumber)("ids",t.photoIds??it(2,zn))}}function Zn(a,o){if(a&1&&(r(0,"li")(1,"strong"),d(2),F(3,"issueCategoryLabel"),s(),r(4,"span"),d(5),s(),T(6,qn,1,3,"app-photo-gallery",30),s()),a&2){let t=o.$implicit;l(2),W("",G(3,3,t.category),":"),l(3),f(t.symptom),l(),w(t.photoIds!=null&&t.photoIds.length?6:-1)}}function Yn(a,o){if(a&1){let t=S();r(0,"mat-card",21)(1,"mat-card-header")(2,"mat-card-title")(3,"span",23),d(4),s(),d(5),s(),r(6,"mat-card-subtitle"),d(7),F(8,"deviceLabel"),s()(),r(9,"mat-card-content",24)(10,"p",25)(11,"mat-icon",3),d(12,"schedule"),s(),r(13,"span"),d(14),F(15,"shopWindow"),s()(),r(16,"h3",26),d(17),s(),r(18,"ul",27),M(19,Zn,7,5,"li",null,qt),s()(),r(21,"mat-card-actions",28)(22,"button",29),h("click",function(){let n=v(t).$implicit,i=b(2);return y(i.acceptVisit(n))}),r(23,"mat-icon",3),d(24,"check_circle"),s(),r(25,"span"),d(26),s()()()()}if(a&2){let t=o.$implicit,e=b(2);l(4),f(t.jobNumber),l(),f(t.deviceBrandModel),l(2),at(" ",G(8,9,t.deviceType)," \xB7 ",t.area,", ",t.city," "),l(7),f(pt(15,11,t.visitStart,t.visitEnd)),l(3),W("Reported Problems (",t.issues.length,")"),l(2),P(t.issues),l(3),p("disabled",e.acceptingJobId()===t.id),l(4),f(e.acceptingJobId()===t.id?"Accepting...":"Accept Visit")}}function Kn(a,o){if(a&1){let t=S();r(0,"div",20),M(1,Yn,27,14,"mat-card",21,bn),s(),r(3,"mat-paginator",22),h("page",function(n){v(t);let i=b();return y(i.onAvailablePageChange(n))}),s()}if(a&2){let t=b();l(),P(t.availableJobs()),l(2),p("length",t.availableTotal())("pageIndex",t.availablePage())("pageSize",t.availableSize())("pageSizeOptions",it(4,mn))}}function Un(a,o){if(a&1&&(r(0,"span"),d(1),s()),a&2){let t=b();l(),W("My Visits (",t.myVisitsTotal(),")")}}function Xn(a,o){if(a&1&&(r(0,"mat-option",13),d(1),s()),a&2){let t=o.$implicit;p("value",t.value),l(),f(t.label)}}function ta(a,o){a&1&&(r(0,"mat-card",17)(1,"mat-card-content")(2,"p"),d(3,"You have no assigned visits matching this filter yet."),s()()())}function ea(a,o){if(a&1&&(r(0,"p",35)(1,"mat-icon",3),d(2,"person"),s(),r(3,"span"),d(4),s()()),a&2){let t=b().$implicit;l(4),W("Contact: ",t.contactName)}}function na(a,o){if(a&1&&I(0,"app-departure-notice",36),a&2){let t=b().$implicit,e=b(2);p("visitStart",t.visitStart)("visitEnd",t.visitEnd)("earliestDepartureTime",t.earliestDepartureTime)("canStartTravel",t.canStartTravel)("nowMs",e.nowMs())}}function aa(a,o){if(a&1){let t=S();r(0,"button",39),h("click",function(){v(t);let n=b().$implicit,i=b(2);return y(i.startTravel(n))}),r(1,"mat-icon",3),d(2,"directions_car"),s(),r(3,"span"),d(4),s()()}if(a&2){let t=b().$implicit,e=b(2);p("disabled",!e.canStartTravelNow(t)||e.startingVisitId()===t.id),l(4),f(e.startingVisitId()===t.id?"Starting...":"Start Travel")}}function ia(a,o){if(a&1&&(r(0,"mat-card",21)(1,"mat-card-header",32)(2,"mat-card-title")(3,"span",23),d(4),s(),d(5),s(),r(6,"mat-card-subtitle"),d(7),F(8,"deviceLabel"),s(),r(9,"div",33),I(10,"app-status-badge",34),s()(),r(11,"mat-card-content",24)(12,"p",25)(13,"mat-icon",3),d(14,"schedule"),s(),r(15,"span"),d(16),F(17,"shopWindow"),s()(),T(18,ea,5,1,"p",35),r(19,"p",35)(20,"mat-icon",3),d(21,"list_alt"),s(),r(22,"span"),d(23),F(24,"inr"),s()(),T(25,na,1,5,"app-departure-notice",36),s(),r(26,"mat-card-actions",28),T(27,aa,5,2,"button",37),r(28,"a",38)(29,"mat-icon",3),d(30,"open_in_new"),s(),r(31,"span"),d(32,"Open Visit"),s()()()()),a&2){let t=o.$implicit,e=b(2);C("tv-job-card--highlighted",e.recentlyAcceptedId()===t.id),l(4),f(t.jobNumber),l(),f(t.deviceBrandModel),l(2),at(" ",G(8,16,t.deviceType)," \xB7 ",t.area,", ",t.city," "),l(3),p("jobStatus",t.status),l(6),f(pt(17,18,t.visitStart,t.visitEnd)),l(2),w(t.contactName?18:-1),l(5),at(" ",t.issueCount," reported ",t.issueCount===1?"issue":"issues"," \xB7 Total ",G(24,21,t.totalCost)," "),l(2),w(t.status==="ACCEPTED"?25:-1),l(2),w(t.status==="ACCEPTED"?27:-1),l(),p("routerLink",Xt(23,jn,t.id))}}function oa(a,o){if(a&1){let t=S();r(0,"div",20),M(1,ia,33,25,"mat-card",31,bn),s(),r(3,"mat-paginator",22),h("page",function(n){v(t);let i=b();return y(i.onMyVisitsPageChange(n))}),s()}if(a&2){let t=b();l(),P(t.myVisits()),l(2),p("length",t.myVisitsTotal())("pageIndex",t.myVisitsPage())("pageSize",t.myVisitsSize())("pageSizeOptions",it(4,mn))}}var cn=class a{fb=c(Ee);jobCardApi=c(ge);notifications=c(ue);destroyRef=c(Ht);deviceTypes=ye;visitStatuses=Object.keys(vt).filter(o=>o!=="OPEN").map(o=>({value:o,label:vt[o]}));selectedTabIndex=_(0);conflictBanner=_(null);acceptingJobId=_(null);startingVisitId=_(null);recentlyAcceptedId=_(null);nowMs=_(Date.now());availableJobs=_([]);availableTotal=_(0);availablePage=_(0);availableSize=_(20);myVisits=_([]);myVisitsTotal=_(0);myVisitsPage=_(0);myVisitsSize=_(20);availableFilterForm=this.fb.group({area:this.fb.control(""),deviceType:this.fb.control("")});myVisitsFilterForm=this.fb.group({status:this.fb.control(""),search:this.fb.control("")});ngOnInit(){this.loadAvailable(!1),this.loadMyVisits(!1),At(1e3).pipe(ft(this.destroyRef)).subscribe(()=>{this.nowMs.set(Date.now())}),typeof window<"u"&&Rt(window,"focus").pipe(ft(this.destroyRef)).subscribe(()=>{this.loadAvailable(!0),this.loadMyVisits(!0)})}applyAvailableFilters(){this.availablePage.set(0),this.loadAvailable(!1)}clearAvailableFilters(){this.availableFilterForm.reset({area:"",deviceType:""}),this.availablePage.set(0),this.loadAvailable(!1)}onAvailablePageChange(o){this.availablePage.set(o.pageIndex),this.availableSize.set(o.pageSize),this.loadAvailable(!1)}applyMyVisitsFilters(){this.myVisitsPage.set(0),this.loadMyVisits(!1)}onMyVisitsPageChange(o){this.myVisitsPage.set(o.pageIndex),this.myVisitsSize.set(o.pageSize),this.loadMyVisits(!1)}canStartTravelNow(o){return Je(o.status,o.visitStart,o.earliestDepartureTime,o.canStartTravel,this.nowMs()).canStartNow}startTravel(o){this.startingVisitId()!==null||!this.canStartTravelNow(o)||(this.conflictBanner.set(null),this.startingVisitId.set(o.id),this.jobCardApi.updateStatus(o.id,{status:"ON_THE_WAY",version:o.version}).subscribe({next:t=>{this.startingVisitId.set(null),this.myVisits.update(e=>e.map(n=>n.id===t.id?St(Pt({},n),{status:t.status,canStartTravel:t.canStartTravel,earliestDepartureTime:t.earliestDepartureTime,version:t.version}):n)),this.notifications.success(`Visit ${t.jobNumber} updated to ON_THE_WAY.`),this.loadMyVisits(!0)},error:()=>{this.startingVisitId.set(null),this.loadMyVisits(!0)}}))}refreshAll(){this.conflictBanner.set(null),this.loadAvailable(!1),this.loadMyVisits(!1)}acceptVisit(o){this.acceptingJobId()===null&&(this.conflictBanner.set(null),this.acceptingJobId.set(o.id),this.jobCardApi.accept(o.id,{version:o.version}).subscribe({next:t=>{this.acceptingJobId.set(null),this.availableJobs.update(e=>e.filter(n=>n.id!==o.id)),this.recentlyAcceptedId.set(t.id),this.notifications.success(`Visit ${t.jobNumber} confirmed and added to My visits.`),this.loadAvailable(!0),this.loadMyVisits(!0),this.selectedTabIndex.set(1)},error:t=>{if(this.acceptingJobId.set(null),t?.status===409){let e=this.notifications.extractErrorMessage(t,"This request is no longer available or overlaps an existing visit.");this.availableJobs.update(n=>n.filter(i=>i.id!==o.id)),this.conflictBanner.set(e),this.loadAvailable(!0),this.loadMyVisits(!0)}}}))}loadAvailable(o){let t=this.availableFilterForm.getRawValue();this.jobCardApi.getAvailable({area:t.area,deviceType:t.deviceType,page:this.availablePage(),size:this.availableSize()},o).subscribe({next:e=>{this.availableJobs.set(e.items),this.availableTotal.set(e.totalElements)},error:()=>{}})}loadMyVisits(o){let t=this.myVisitsFilterForm.getRawValue();this.jobCardApi.list({status:t.status,search:t.search,page:this.myVisitsPage(),size:this.myVisitsSize()},o).subscribe({next:e=>{this.myVisits.set(e.items),this.myVisitsTotal.set(e.totalElements)},error:()=>{}})}static \u0275fac=function(t){return new(t||a)};static \u0275cmp=L({type:a,selectors:[["app-workbench-page"]],decls:58,vars:6,consts:[[1,"tv-page-container","tv-workbench-page"],[1,"tv-workbench-header"],["mat-stroked-button","","type","button",3,"click"],["aria-hidden","true"],["role","alert",1,"tv-conflict-banner"],["animationDuration","150ms","aria-label","Technician job queues",3,"selectedIndexChange","selectedIndex"],["mat-tab-label",""],[1,"tv-tab-body"],[1,"tv-filter-bar",3,"ngSubmit","formGroup"],["appearance","outline"],["matInput","","formControlName","area","placeholder","e.g. Indiranagar"],["formControlName","deviceType","aria-label","Filter by device type"],["value",""],[3,"value"],[1,"tv-filter-actions"],["mat-flat-button","","color","primary","type","submit"],["mat-button","","type","button",3,"click"],["appearance","outlined",1,"tv-empty-card"],["formControlName","status","aria-label","Filter my visits by status"],["matInput","","formControlName","search","placeholder","TV-2026-0001 or ThinkPad"],[1,"tv-cards-grid"],["appearance","outlined",1,"tv-job-card"],[3,"page","length","pageIndex","pageSize","pageSizeOptions"],[1,"tv-job-reference"],[1,"tv-job-card__body"],[1,"tv-window-row"],[1,"tv-symptoms-heading"],[1,"tv-symptoms-list"],["align","end"],["mat-flat-button","","color","primary","type","button",3,"click","disabled"],[3,"jobNumber","ids"],["appearance","outlined",1,"tv-job-card",3,"tv-job-card--highlighted"],[1,"tv-visit-header"],[1,"tv-visit-badge"],[3,"jobStatus"],[1,"tv-meta-row"],[3,"visitStart","visitEnd","earliestDepartureTime","canStartTravel","nowMs"],["mat-stroked-button","","color","primary","type","button","data-testid","workbench-start-travel-btn",3,"disabled"],["mat-flat-button","","color","primary",3,"routerLink"],["mat-stroked-button","","color","primary","type","button","data-testid","workbench-start-travel-btn",3,"click","disabled"]],template:function(t,e){if(t&1&&(r(0,"section",0)(1,"header",1)(2,"div")(3,"h1"),d(4,"Technician Workbench"),s(),r(5,"p"),d(6," Check the location and visit time before accepting a request. Find accepted jobs in My Visits. "),s()(),r(7,"button",2),h("click",function(){return e.refreshAll()}),r(8,"mat-icon",3),d(9,"refresh"),s(),r(10,"span"),d(11,"Refresh"),s()()(),T(12,Qn,7,1,"div",4),r(13,"mat-tab-group",5),Ut("selectedIndexChange",function(i){return Kt(e.selectedTabIndex,i)||(e.selectedTabIndex=i),i}),r(14,"mat-tab"),N(15,$n,2,1,"ng-template",6),r(16,"div",7)(17,"form",8),h("ngSubmit",function(){return e.applyAvailableFilters()}),r(18,"mat-form-field",9)(19,"mat-label"),d(20,"Area Filter"),s(),I(21,"input",10),s(),r(22,"mat-form-field",9)(23,"mat-label"),d(24,"Device Type"),s(),r(25,"mat-select",11)(26,"mat-option",12),d(27,"All Devices"),s(),M(28,Gn,2,2,"mat-option",13,dn),s()(),r(30,"div",14)(31,"button",15),d(32,"Apply"),s(),r(33,"button",16),h("click",function(){return e.clearAvailableFilters()}),d(34,"Clear"),s()()(),T(35,Jn,4,0,"mat-card",17)(36,Kn,4,5),s()(),r(37,"mat-tab"),N(38,Un,2,1,"ng-template",6),r(39,"div",7)(40,"form",8),h("ngSubmit",function(){return e.applyMyVisitsFilters()}),r(41,"mat-form-field",9)(42,"mat-label"),d(43,"Status"),s(),r(44,"mat-select",18)(45,"mat-option",12),d(46,"All My Visits"),s(),M(47,Xn,2,2,"mat-option",13,dn),s()(),r(49,"mat-form-field",9)(50,"mat-label"),d(51,"Search Job # or Model"),s(),I(52,"input",19),s(),r(53,"div",14)(54,"button",15),d(55,"Filter"),s()()(),T(56,ta,4,0,"mat-card",17)(57,oa,4,5),s()()()()),t&2){let n;l(12),w((n=e.conflictBanner())?12:-1,n),l(),Yt("selectedIndex",e.selectedTabIndex),l(4),p("formGroup",e.availableFilterForm),l(11),P(e.deviceTypes),l(7),w(e.availableJobs().length===0?35:36),l(5),p("formGroup",e.myVisitsFilterForm),l(7),P(e.visitStatuses),l(9),w(e.myVisits().length===0?56:57)}},dependencies:[Ge,Be,Pe,we,Ie,Me,De,Se,de,ln,wt,It,sn,Ne,Re,Oe,Ae,Ve,Fe,Le,je,ze,He,$e,Qe,Ke,Ye,se,_e,he,ve,fe,Xe,Ue,qe,Ze,ke,Te,xe,Ce],styles:[".tv-workbench-header[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px}.tv-workbench-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{margin:0 0 4px;font-size:1.7rem;color:#0f2942}.tv-workbench-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:0;color:#475569}.tv-conflict-banner[_ngcontent-%COMP%]{display:flex;align-items:center;gap:10px;padding:10px 14px;margin-bottom:16px;border-radius:8px;background:#fef2f2;border:1px solid #fecaca;color:#991b1b;font-weight:500}.tv-conflict-banner[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{flex:1 1 auto}.tv-tab-body[_ngcontent-%COMP%]{padding-top:16px;display:flex;flex-direction:column;gap:16px}.tv-filter-bar[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:12px;align-items:center}.tv-filter-actions[_ngcontent-%COMP%]{display:flex;gap:8px;padding-bottom:20px}.tv-cards-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:16px}.tv-job-card[_ngcontent-%COMP%]{min-width:0}.tv-job-card--highlighted[_ngcontent-%COMP%]{border-color:#0284c7;box-shadow:0 0 0 2px #0284c729}.tv-visit-header[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px}.tv-visit-header[_ngcontent-%COMP%]     .mat-mdc-card-header-text{flex:1 1 200px;min-width:0}.tv-visit-badge[_ngcontent-%COMP%]{margin-left:auto;flex-shrink:0}.tv-job-card__body[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:8px;padding-top:10px}.tv-window-row[_ngcontent-%COMP%], .tv-meta-row[_ngcontent-%COMP%]{margin:0;display:flex;align-items:center;flex-wrap:wrap;gap:6px;color:#1e293b;font-size:.9rem;overflow-wrap:anywhere}.tv-symptoms-heading[_ngcontent-%COMP%]{margin:6px 0 0;font-size:.88rem;color:#334155}.tv-symptoms-list[_ngcontent-%COMP%]{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:5px;color:#334155;font-size:.88rem}.tv-symptoms-list[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{margin-right:4px;color:#0f3d5e}.tv-empty-card[_ngcontent-%COMP%]{text-align:center;color:#64748b;padding:12px}.tv-job-card[_ngcontent-%COMP%]{overflow-wrap:anywhere}.tv-job-card__body[_ngcontent-%COMP%]{flex:1}.tv-job-reference[_ngcontent-%COMP%]{display:block;color:var(--muted);font-size:.84rem;letter-spacing:.025em;font-weight:400;line-height:1.7}.tv-job-card[_ngcontent-%COMP%]   mat-card-actions[_ngcontent-%COMP%]{padding:14px 16px 16px;margin-top:10px;border-top:1px solid #ecf0f6}.tv-window-row[_ngcontent-%COMP%]{margin:4px 0;padding:10px;border-radius:10px;color:#1943b5;background:#edf3ff;font-weight:700}.tv-window-row[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], .tv-meta-row[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{flex-shrink:0}.tv-symptoms-list[_ngcontent-%COMP%]{line-height:1.5}@media(max-width:600px){.tv-workbench-page[_ngcontent-%COMP%]     .mat-mdc-tab{flex:1 1 0;min-width:0;padding:0 10px;font-size:.86rem}.tv-workbench-page[_ngcontent-%COMP%]     .mdc-tab__text-label{white-space:nowrap}.tv-job-card[_ngcontent-%COMP%]   mat-card-actions[_ngcontent-%COMP%] > *[_ngcontent-%COMP%], .tv-filter-bar[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%]{width:100%}.tv-filter-bar[_ngcontent-%COMP%]{gap:2px}.tv-filter-actions[_ngcontent-%COMP%]{padding-bottom:0;flex-wrap:wrap;width:100%}}"],changeDetection:0})};export{cn as WorkbenchPageComponent};
