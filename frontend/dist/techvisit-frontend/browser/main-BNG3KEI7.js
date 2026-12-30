import{a as re,e as we}from"./chunk-PSTH627M.js";import{b as Ge}from"./chunk-NZBFXSOC.js";import{f as xe}from"./chunk-PFN3XONM.js";import"./chunk-2BGXXKQQ.js";import"./chunk-UIH3R4PP.js";import{a as je,b as He}from"./chunk-7LERECL4.js";import"./chunk-4EBLSUGK.js";import{$ as Z,$a as g,$b as Q,A as Ut,Aa as y,B as Mt,Bc as C,C as Gt,Ca as f,Da as v,Dc as ge,Ec as ue,G as St,Ga as Kt,Gb as Jt,Gc as be,Gd as ze,H as pt,Ha as $t,Hc as fe,Hd as Fe,I as D,Ia as V,Ic as U,Id as Be,Ja as c,Jc as ve,Jd as ft,Ka as l,Kd as T,La as N,Lc as ke,Ma as _t,Mb as $,Mc as Ot,N as R,Na as gt,Nc as ye,Nd as vt,O as z,Oa as rt,Oc as Ce,Od as Ve,Pb as Dt,Pc as Me,Pd as Ne,Q as a,Qc as Se,R as w,Rc as Ae,S as k,Sa as E,Sc as Te,Sd as Qe,Tc as De,Td as Ue,Ua as x,Ub as te,Uc as Oe,V as it,Vb as ee,Vc as G,W as nt,Wa as p,Wb as ct,Wc as Ee,Xa as S,Xc as Ie,Y as q,Ya as m,Yb as ie,Yc as Et,Z as F,Za as j,Zb as ne,Zc as Le,_ as Xt,_a as ot,_b as ae,aa as Wt,ab as u,bc as oe,c as jt,ca as L,cc as se,da as M,dc as bt,dd as Pe,e as I,ea as qt,eb as Tt,ed as Y,fb as K,fd as Re,ga as d,gb as _,gc as lt,ha as At,hb as ut,hd as It,ib as h,ic as ce,jb as st,k as Ht,ka as at,kc as le,m as W,mc as de,nc as me,o as tt,oa as b,oc as he,pa as B,pc as pe,qa as A,sa as O,tc as _e,ub as H,v as mt,w as et,wb as Yt,xa as Zt,y as ht,z as Qt}from"./chunk-43WUSJ6S.js";function Xe(e,o,t,i,n){return e.isAuthenticated()?e.hasAnyRole(n)?!0:(i.error("Access denied: your account role cannot open that screen."),o.createUrlTree([e.defaultLandingRoute()])):o.createUrlTree([t.routes.loginRoute])}function We(e,o){return e.isAuthenticated()?o.createUrlTree([e.defaultLandingRoute()]):!0}function P(...e){return()=>{let o=a(T),t=a(Ot),i=a(G),n=a(ft),r=o.getPendingRestore();return r?r.then(()=>Xe(o,t,i,n,e)):Xe(o,t,i,n,e)}}var Lt=()=>{let e=a(T),o=a(Ot),t=e.getPendingRestore();return t?t.then(()=>We(e,o)):We(e,o)};var qe=[{path:"",pathMatch:"full",title:"TechVisit \u2014 Home Device Repair & Booking",loadComponent:()=>import("./chunk-WTLXTQXV.js").then(e=>e.HomePageComponent)},{path:"home",pathMatch:"full",redirectTo:""},{path:"login",title:"TechVisit \u2014 Sign In or Create Account",canActivate:[Lt],loadComponent:()=>import("./chunk-AEJBC2HB.js").then(e=>e.LoginPageComponent)},{path:"register",title:"TechVisit \u2014 Create Customer Account",canActivate:[Lt],data:{initialMode:"register"},loadComponent:()=>import("./chunk-AEJBC2HB.js").then(e=>e.LoginPageComponent)},{path:"my-requests",title:"TechVisit \u2014 My Repair Requests",canActivate:[P("CUSTOMER")],loadComponent:()=>import("./chunk-ARVGHLZD.js").then(e=>e.MyRequestsPageComponent)},{path:"book",title:"TechVisit \u2014 Book Home Repair",canActivate:[P("CUSTOMER")],loadComponent:()=>import("./chunk-VJGUH45T.js").then(e=>e.BookingPageComponent)},{path:"track",title:"TechVisit \u2014 Track Visit",loadComponent:()=>import("./chunk-MSIITIT6.js").then(e=>e.TrackPageComponent)},{path:"about",title:"TechVisit \u2014 About Us",data:{topic:"about"},loadComponent:()=>import("./chunk-GVY7O36K.js").then(e=>e.InfoPageComponent)},{path:"help",title:"TechVisit \u2014 Help & Feedback",data:{topic:"help"},loadComponent:()=>import("./chunk-GVY7O36K.js").then(e=>e.InfoPageComponent)},{path:"privacy-policy",title:"TechVisit \u2014 Privacy Policy",data:{topic:"privacy"},loadComponent:()=>import("./chunk-GVY7O36K.js").then(e=>e.InfoPageComponent)},{path:"terms",title:"TechVisit \u2014 Terms & Service Policy",data:{topic:"terms"},loadComponent:()=>import("./chunk-GVY7O36K.js").then(e=>e.InfoPageComponent)},{path:"workbench",title:"TechVisit \u2014 Technician Workbench",canActivate:[P("TECHNICIAN")],loadComponent:()=>import("./chunk-4XK27OMC.js").then(e=>e.WorkbenchPageComponent)},{path:"job-cards/new",title:"TechVisit \u2014 Book for Customer",canActivate:[P("ADMIN")],loadComponent:()=>import("./chunk-T62U53SJ.js").then(e=>e.AdminCreateJobPageComponent)},{path:"job-cards/:id",title:"TechVisit \u2014 Job Card Details",canActivate:[P("ADMIN","TECHNICIAN")],loadComponent:()=>import("./chunk-VCAXHLF5.js").then(e=>e.JobCardDetailPageComponent)},{path:"dashboard",title:"TechVisit \u2014 Admin Dashboard",canActivate:[P("ADMIN")],loadComponent:()=>import("./chunk-ILEBZC6T.js").then(e=>e.DashboardPageComponent)},{path:"technicians/:id",title:"TechVisit \u2014 Technician Profile",canActivate:[P("ADMIN")],loadComponent:()=>import("./chunk-JXWQLZON.js").then(e=>e.TechnicianProfilePageComponent)},{path:"inventory",title:"TechVisit \u2014 Spare Parts Inventory",canActivate:[P("ADMIN")],loadComponent:()=>import("./chunk-MKM4FAOJ.js").then(e=>e.InventoryPageComponent)},{path:"**",redirectTo:""}];var Ze=(e,o)=>{let t=a(T),i=a(G),n=t.getAccessToken(),r=i.isProtectedStaffApiRequest(e.url),s=n&&r?e.clone({setHeaders:{Authorization:`Bearer ${n}`}}):e;return o(s).pipe(ht(X=>!(X instanceof ct)||X.status!==401||!r||s.context.get(Et)||s.context.get(Le)||!t.isAuthenticated()?W(()=>X):t.refreshAccessToken(!0).pipe(pt(J=>{if(!J)return W(()=>X);let dt=e.clone({setHeaders:{Authorization:`Bearer ${J.token}`},context:e.context.set(Et,!0)});return o(dt)}))))};var $e=(e,o)=>{let t=a(T),i=a(G),n=a(ft);return o(e).pipe(ht(r=>{if(!(r instanceof ct))return W(()=>r);let s=e.context.get(Ee);return r.error instanceof Blob&&r.error.type.toLowerCase().includes("json")?Ht(r.error.text()).pipe(pt(X=>{let J=X;try{J=JSON.parse(X)}catch{}let dt=new ct({error:J,headers:r.headers,status:r.status,statusText:r.statusText,url:r.url??void 0});return Ke(dt,e.url,s,t,i,n),W(()=>dt)})):(Ke(r,e.url,s,t,i,n),W(()=>r))}))};function Ke(e,o,t,i,n,r){if(e.status===401&&n.isProtectedStaffApiRequest(o)){let s=i.isAuthenticated()||i.consumeExpiredSessionFlag();i.clearSession(),(s||!t)&&(i.redirectToLogin(),r.error("Your session expired or is unauthorized. Please sign in again."));return}if(e.status===403){t||r.error(r.extractErrorMessage(e,"You do not have permission to perform this action."));return}t||r.error(r.extractErrorMessage(e))}var Ye=(e,o)=>{if(e.context.get(Ie))return o(e);let t=a(vt);return t.start(),o(e).pipe(Gt(()=>t.stop()))};var Je={providers:[Xt(),we(),{provide:re,useValue:"en-IN"},Me(qe,Ae(),Se({anchorScrolling:"enabled",scrollPositionRestoration:"enabled"})),ie(ae({cookieName:"XSRF-TOKEN",headerName:"X-XSRF-TOKEN"}),ne([Ye,$e,Ze])),Zt(()=>a(T).restoreSession()),{provide:De,useValue:Te},{provide:Oe,useValue:{homeRoute:"/",loginRoute:"/login",customerDefaultRoute:"/my-requests",adminDefaultRoute:"/dashboard",technicianDefaultRoute:"/workbench"}},{provide:Ve,useValue:[{label:"Track Repair",route:"/track",icon:"track_changes",visibility:"GUEST_ONLY"},{label:"Sign In / Register",route:"/login",icon:"login",visibility:"GUEST_ONLY"},{label:"My Requests",route:"/my-requests",icon:"list_alt",visibility:"CUSTOMER"},{label:"Book Repair",route:"/book",icon:"home_repair_service",visibility:"CUSTOMER"},{label:"Track Repair",route:"/track",icon:"track_changes",visibility:"CUSTOMER"},{label:"Workbench",route:"/workbench",icon:"engineering",visibility:"TECHNICIAN"},{label:"Dashboard",route:"/dashboard",icon:"dashboard",visibility:"ADMIN"},{label:"Book for Customer",route:"/job-cards/new",icon:"add_call",visibility:"ADMIN"},{label:"Inventory",route:"/inventory",icon:"inventory_2",visibility:"ADMIN"}]}]};var mi=["*"],hi=`.mdc-list {
  margin: 0;
  padding: 8px 0;
  list-style-type: none;
}
.mdc-list:focus {
  outline: none;
}

.mdc-list-item {
  display: flex;
  position: relative;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  align-items: stretch;
  cursor: pointer;
  padding-left: 16px;
  padding-right: 16px;
  background-color: var(--mat-list-list-item-container-color, transparent);
  border-radius: var(--mat-list-list-item-container-shape, var(--mat-sys-corner-none));
}
.mdc-list-item.mdc-list-item--selected {
  background-color: var(--mat-list-list-item-selected-container-color);
}
.mdc-list-item:focus {
  outline: 0;
}
.mdc-list-item.mdc-list-item--disabled {
  cursor: auto;
}
.mdc-list-item.mdc-list-item--with-one-line {
  height: var(--mat-list-list-item-one-line-container-height, 48px);
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__start {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-two-lines {
  height: var(--mat-list-list-item-two-line-container-height, 64px);
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-three-lines {
  height: var(--mat-list-list-item-three-line-container-height, 88px);
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--selected::before, .mdc-list-item.mdc-list-item--selected:focus::before, .mdc-list-item:not(.mdc-list-item--selected):focus::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  content: "";
  pointer-events: none;
}

a.mdc-list-item {
  color: inherit;
  text-decoration: none;
}

.mdc-list-item__start {
  fill: currentColor;
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--mat-list-list-item-leading-icon-color, var(--mat-sys-on-surface-variant));
  width: var(--mat-list-list-item-leading-icon-size, 24px);
  height: var(--mat-list-list-item-leading-icon-size, 24px);
  margin-left: 16px;
  margin-right: 32px;
}
[dir=rtl] .mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-left: 32px;
  margin-right: 16px;
}
.mdc-list-item--with-leading-icon:hover .mdc-list-item__start {
  color: var(--mat-list-list-item-hover-leading-icon-color);
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start {
  width: var(--mat-list-list-item-leading-avatar-size, 40px);
  height: var(--mat-list-list-item-leading-avatar-size, 40px);
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start, [dir=rtl] .mdc-list-item--with-leading-avatar .mdc-list-item__start {
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}

.mdc-list-item__end {
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  font-family: var(--mat-list-list-item-trailing-supporting-text-font, var(--mat-sys-label-small-font));
  line-height: var(--mat-list-list-item-trailing-supporting-text-line-height, var(--mat-sys-label-small-line-height));
  font-size: var(--mat-list-list-item-trailing-supporting-text-size, var(--mat-sys-label-small-size));
  font-weight: var(--mat-list-list-item-trailing-supporting-text-weight, var(--mat-sys-label-small-weight));
  letter-spacing: var(--mat-list-list-item-trailing-supporting-text-tracking, var(--mat-sys-label-small-tracking));
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--mat-list-list-item-trailing-icon-color, var(--mat-sys-on-surface-variant));
  width: var(--mat-list-list-item-trailing-icon-size, 24px);
  height: var(--mat-list-list-item-trailing-icon-size, 24px);
}
.mdc-list-item--with-trailing-icon:hover .mdc-list-item__end {
  color: var(--mat-list-list-item-hover-trailing-icon-color);
}
.mdc-list-item.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  color: var(--mat-list-list-item-trailing-supporting-text-color, var(--mat-sys-on-surface-variant));
}
.mdc-list-item--selected.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--mat-list-list-item-selected-trailing-icon-color, var(--mat-sys-primary));
}

.mdc-list-item__content {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  align-self: center;
  flex: 1;
  pointer-events: none;
}
.mdc-list-item--with-two-lines .mdc-list-item__content, .mdc-list-item--with-three-lines .mdc-list-item__content {
  align-self: stretch;
}

.mdc-list-item__primary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  color: var(--mat-list-list-item-label-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-list-list-item-label-text-font, var(--mat-sys-body-large-font));
  line-height: var(--mat-list-list-item-label-text-line-height, var(--mat-sys-body-large-line-height));
  font-size: var(--mat-list-list-item-label-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-list-list-item-label-text-weight, var(--mat-sys-body-large-weight));
  letter-spacing: var(--mat-list-list-item-label-text-tracking, var(--mat-sys-body-large-tracking));
}
.mdc-list-item:hover .mdc-list-item__primary-text {
  color: var(--mat-list-list-item-hover-label-text-color, var(--mat-sys-on-surface));
}
.mdc-list-item:focus .mdc-list-item__primary-text {
  color: var(--mat-list-list-item-focus-label-text-color, var(--mat-sys-on-surface));
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text, .mdc-list-item--with-three-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}

.mdc-list-item__secondary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  display: block;
  margin-top: 0;
  color: var(--mat-list-list-item-supporting-text-color, var(--mat-sys-on-surface-variant));
  font-family: var(--mat-list-list-item-supporting-text-font, var(--mat-sys-body-medium-font));
  line-height: var(--mat-list-list-item-supporting-text-line-height, var(--mat-sys-body-medium-line-height));
  font-size: var(--mat-list-list-item-supporting-text-size, var(--mat-sys-body-medium-size));
  font-weight: var(--mat-list-list-item-supporting-text-weight, var(--mat-sys-body-medium-weight));
  letter-spacing: var(--mat-list-list-item-supporting-text-tracking, var(--mat-sys-body-medium-tracking));
}
.mdc-list-item__secondary-text::before {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-three-lines .mdc-list-item__secondary-text {
  white-space: normal;
  line-height: 20px;
}
.mdc-list-item--with-overline .mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: auto;
}

.mdc-list-item--with-leading-radio.mdc-list-item,
.mdc-list-item--with-leading-checkbox.mdc-list-item,
.mdc-list-item--with-leading-icon.mdc-list-item,
.mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
[dir=rtl] .mdc-list-item--with-leading-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-checkbox.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-icon.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  display: block;
  margin-top: 0;
  line-height: normal;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-trailing-icon.mdc-list-item, [dir=rtl] .mdc-list-item--with-trailing-icon.mdc-list-item {
  padding-left: 0;
  padding-right: 0;
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 16px;
}

.mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  -webkit-user-select: none;
  user-select: none;
  margin-left: 28px;
  margin-right: 16px;
}
[dir=rtl] .mdc-list-item--with-trailing-meta .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 28px;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end {
  display: block;
  line-height: normal;
  align-self: flex-start;
  margin-top: 0;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end::before, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-leading-radio .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 8px;
  margin-right: 24px;
}
[dir=rtl] .mdc-list-item--with-leading-radio .mdc-list-item__start,
[dir=rtl] .mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 24px;
  margin-right: 8px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-item--with-trailing-radio.mdc-list-item,
.mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-left: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, [dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-right: 0;
}
.mdc-list-item--with-trailing-radio .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 24px;
  margin-right: 8px;
}
[dir=rtl] .mdc-list-item--with-trailing-radio .mdc-list-item__end,
[dir=rtl] .mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 8px;
  margin-right: 24px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-three-lines .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-group__subheader {
  margin: 0.75rem 16px;
}

.mdc-list-item--disabled .mdc-list-item__start,
.mdc-list-item--disabled .mdc-list-item__content,
.mdc-list-item--disabled .mdc-list-item__end {
  opacity: 1;
}
.mdc-list-item--disabled .mdc-list-item__primary-text,
.mdc-list-item--disabled .mdc-list-item__secondary-text {
  opacity: var(--mat-list-list-item-disabled-label-text-opacity, 0.3);
}
.mdc-list-item--disabled.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--mat-list-list-item-disabled-leading-icon-color, var(--mat-sys-on-surface));
  opacity: var(--mat-list-list-item-disabled-leading-icon-opacity, 0.38);
}
.mdc-list-item--disabled.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--mat-list-list-item-disabled-trailing-icon-color, var(--mat-sys-on-surface));
  opacity: var(--mat-list-list-item-disabled-trailing-icon-opacity, 0.38);
}

.mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing, [dir=rtl] .mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing {
  padding-left: 0;
  padding-right: 0;
}

.mdc-list-item.mdc-list-item--disabled .mdc-list-item__primary-text {
  color: var(--mat-list-list-item-disabled-label-text-color, var(--mat-sys-on-surface));
}

.mdc-list-item:hover::before {
  background-color: var(--mat-list-list-item-hover-state-layer-color, var(--mat-sys-on-surface));
  opacity: var(--mat-list-list-item-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}

.mdc-list-item.mdc-list-item--disabled::before {
  background-color: var(--mat-list-list-item-disabled-state-layer-color, var(--mat-sys-on-surface));
  opacity: var(--mat-list-list-item-disabled-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}

.mdc-list-item:focus::before {
  background-color: var(--mat-list-list-item-focus-state-layer-color, var(--mat-sys-on-surface));
  opacity: var(--mat-list-list-item-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}

.mdc-list-item--disabled .mdc-radio,
.mdc-list-item--disabled .mdc-checkbox {
  opacity: var(--mat-list-list-item-disabled-label-text-opacity, 0.3);
}

.mdc-list-item--with-leading-avatar .mat-mdc-list-item-avatar {
  border-radius: var(--mat-list-list-item-leading-avatar-shape, var(--mat-sys-corner-full));
  background-color: var(--mat-list-list-item-leading-avatar-color, var(--mat-sys-primary-container));
}

.mat-mdc-list-item-icon {
  font-size: var(--mat-list-list-item-leading-icon-size, 24px);
}

@media (forced-colors: active) {
  a.mdc-list-item--activated::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  a.mdc-list-item--activated [dir=rtl]::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-list-base {
  display: block;
}
.mat-mdc-list-base .mdc-list-item__start,
.mat-mdc-list-base .mdc-list-item__end,
.mat-mdc-list-base .mdc-list-item__content {
  pointer-events: auto;
}

.mat-mdc-list-item,
.mat-mdc-list-option {
  width: 100%;
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-list-item:not(.mat-mdc-list-item-interactive),
.mat-mdc-list-option:not(.mat-mdc-list-item-interactive) {
  cursor: default;
}
.mat-mdc-list-item .mat-divider-inset,
.mat-mdc-list-option .mat-divider-inset {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}
.mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
.mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-left: 72px;
}
[dir=rtl] .mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
[dir=rtl] .mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-right: 72px;
}

.mat-mdc-list-item-interactive::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  content: "";
  opacity: 0;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-list-item > .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-list-item:focus-visible > .mat-focus-indicator::before {
  content: "";
}

.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-line.mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: normal;
}
.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-unscoped-content.mdc-list-item__secondary-text {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

mat-action-list button {
  background: none;
  color: inherit;
  border: none;
  font: inherit;
  outline: inherit;
  -webkit-tap-highlight-color: transparent;
  text-align: start;
}
mat-action-list button::-moz-focus-inner {
  border: 0;
}

.mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-inline-start: var(--mat-list-list-item-leading-icon-start-space, 16px);
  margin-inline-end: var(--mat-list-list-item-leading-icon-end-space, 16px);
}

.mat-mdc-nav-list .mat-mdc-list-item {
  border-radius: var(--mat-list-active-indicator-shape, var(--mat-sys-corner-full));
  --mat-focus-indicator-border-radius: var(--mat-list-active-indicator-shape, var(--mat-sys-corner-full));
}
.mat-mdc-nav-list .mat-mdc-list-item.mdc-list-item--activated {
  background-color: var(--mat-list-active-indicator-color, var(--mat-sys-secondary-container));
}
`,pi=["unscopedContent"],_i=["text"],gi=[[["","matListItemAvatar",""],["","matListItemIcon",""]],[["","matListItemTitle",""]],[["","matListItemLine",""]],"*",[["","matListItemMeta",""]],[["mat-divider"]]],ui=["[matListItemAvatar],[matListItemIcon]","[matListItemTitle]","[matListItemLine]","*","[matListItemMeta]","mat-divider"];var bi=new z("ListOption"),Rt=(()=>{class e{_elementRef=a(M);constructor(){}static \u0275fac=function(i){return new(i||e)};static \u0275dir=A({type:e,selectors:[["","matListItemTitle",""]],hostAttrs:[1,"mat-mdc-list-item-title","mdc-list-item__primary-text"]})}return e})(),fi=(()=>{class e{_elementRef=a(M);constructor(){}static \u0275fac=function(i){return new(i||e)};static \u0275dir=A({type:e,selectors:[["","matListItemLine",""]],hostAttrs:[1,"mat-mdc-list-item-line","mdc-list-item__secondary-text"]})}return e})(),vi=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275dir=A({type:e,selectors:[["","matListItemMeta",""]],hostAttrs:[1,"mat-mdc-list-item-meta","mdc-list-item__end"]})}return e})(),ti=(()=>{class e{_listOption=a(bi,{optional:!0});constructor(){}_isAlignedAtStart(){return!this._listOption||this._listOption?._getTogglePosition()==="after"}static \u0275fac=function(i){return new(i||e)};static \u0275dir=A({type:e,hostVars:4,hostBindings:function(i,n){i&2&&_("mdc-list-item__start",n._isAlignedAtStart())("mdc-list-item__end",!n._isAlignedAtStart())}})}return e})(),xi=(()=>{class e extends ti{static \u0275fac=(()=>{let t;return function(n){return(t||(t=L(e)))(n||e)}})();static \u0275dir=A({type:e,selectors:[["","matListItemAvatar",""]],hostAttrs:[1,"mat-mdc-list-item-avatar"],features:[O]})}return e})(),zt=(()=>{class e extends ti{static \u0275fac=(()=>{let t;return function(n){return(t||(t=L(e)))(n||e)}})();static \u0275dir=A({type:e,selectors:[["","matListItemIcon",""]],hostAttrs:[1,"mat-mdc-list-item-icon"],features:[O]})}return e})(),wi=new z("MAT_LIST_CONFIG"),Pt=(()=>{class e{_isNonInteractive=!0;get disableRipple(){return this._disableRipple}set disableRipple(t){this._disableRipple=C(t)}_disableRipple=!1;get disabled(){return this._disabled()}set disabled(t){this._disabled.set(C(t))}_disabled=Z(!1);_defaultOptions=a(wi,{optional:!0});static \u0275fac=function(i){return new(i||e)};static \u0275dir=A({type:e,hostVars:1,hostBindings:function(i,n){i&2&&y("aria-disabled",n.disabled)},inputs:{disableRipple:"disableRipple",disabled:"disabled"}})}return e})(),ki=(()=>{class e{_elementRef=a(M);_ngZone=a(F);_listBase=a(Pt,{optional:!0});_platform=a(Q);_hostElement;_isButtonElement;_noopAnimations=bt();_avatars;_icons;set lines(t){this._explicitLines=lt(t,null),this._updateItemLines(!1)}_explicitLines=null;get disableRipple(){return this.disabled||this._disableRipple||this._noopAnimations||!!this._listBase?.disableRipple}set disableRipple(t){this._disableRipple=C(t)}_disableRipple=!1;get disabled(){return this._disabled()||!!this._listBase?.disabled}set disabled(t){this._disabled.set(C(t))}_disabled=Z(!1);_subscriptions=new jt;_rippleRenderer=null;_hasUnscopedTextContent=!1;rippleConfig;get rippleDisabled(){return this.disableRipple||!!this.rippleConfig.disabled}constructor(){a(le).load(be);let t=a(ue,{optional:!0});this.rippleConfig=t||{},this._hostElement=this._elementRef.nativeElement,this._isButtonElement=this._hostElement.nodeName.toLowerCase()==="button",this._listBase&&!this._listBase._isNonInteractive&&this._initInteractiveListItem(),this._isButtonElement&&!this._hostElement.hasAttribute("type")&&this._hostElement.setAttribute("type","button")}ngAfterViewInit(){this._monitorProjectedLinesAndTitle(),this._updateItemLines(!0)}ngOnDestroy(){this._subscriptions.unsubscribe(),this._rippleRenderer!==null&&this._rippleRenderer._removeTriggerEvents()}_hasIconOrAvatar(){return!!(this._avatars.length||this._icons.length)}_initInteractiveListItem(){this._hostElement.classList.add("mat-mdc-list-item-interactive"),this._rippleRenderer=new ge(this,this._ngZone,this._hostElement,this._platform,a(it)),this._rippleRenderer.setupTriggerEvents(this._hostElement)}_monitorProjectedLinesAndTitle(){this._ngZone.runOutsideAngular(()=>{this._subscriptions.add(mt(this._lines.changes,this._titles.changes).subscribe(()=>this._updateItemLines(!1)))})}_updateItemLines(t){if(!this._lines||!this._titles||!this._unscopedContent)return;t&&this._checkDomForUnscopedTextContent();let i=this._explicitLines??this._inferLinesFromContent(),n=this._unscopedContent.nativeElement;if(this._hostElement.classList.toggle("mat-mdc-list-item-single-line",i<=1),this._hostElement.classList.toggle("mdc-list-item--with-one-line",i<=1),this._hostElement.classList.toggle("mdc-list-item--with-two-lines",i===2),this._hostElement.classList.toggle("mdc-list-item--with-three-lines",i===3),this._hasUnscopedTextContent){let r=this._titles.length===0&&i===1;n.classList.toggle("mdc-list-item__primary-text",r),n.classList.toggle("mdc-list-item__secondary-text",!r)}else n.classList.remove("mdc-list-item__primary-text"),n.classList.remove("mdc-list-item__secondary-text")}_inferLinesFromContent(){let t=this._titles.length+this._lines.length;return this._hasUnscopedTextContent&&(t+=1),t}_checkDomForUnscopedTextContent(){this._hasUnscopedTextContent=Array.from(this._unscopedContent.nativeElement.childNodes).filter(t=>t.nodeType!==t.COMMENT_NODE).some(t=>!!(t.textContent&&t.textContent.trim()))}static \u0275fac=function(i){return new(i||e)};static \u0275dir=A({type:e,contentQueries:function(i,n,r){if(i&1&&j(r,xi,4)(r,zt,4),i&2){let s;g(s=u())&&(n._avatars=s),g(s=u())&&(n._icons=s)}},hostVars:4,hostBindings:function(i,n){i&2&&(y("aria-disabled",n.disabled)("disabled",n._isButtonElement&&n.disabled||null),_("mdc-list-item--disabled",n.disabled))},inputs:{lines:"lines",disableRipple:"disableRipple",disabled:"disabled"}})}return e})();var ei=(()=>{class e extends ki{_lines;_titles;_meta;_unscopedContent;_itemText;get activated(){return this._activated}set activated(t){this._activated=C(t)}_activated=!1;_getAriaCurrent(){return this._hostElement.nodeName==="A"&&this._activated?"page":null}_hasBothLeadingAndTrailing(){return this._meta.length!==0&&(this._avatars.length!==0||this._icons.length!==0)}static \u0275fac=(()=>{let t;return function(n){return(t||(t=L(e)))(n||e)}})();static \u0275cmp=b({type:e,selectors:[["mat-list-item"],["a","mat-list-item",""],["button","mat-list-item",""]],contentQueries:function(i,n,r){if(i&1&&j(r,fi,5)(r,Rt,5)(r,vi,5),i&2){let s;g(s=u())&&(n._lines=s),g(s=u())&&(n._titles=s),g(s=u())&&(n._meta=s)}},viewQuery:function(i,n){if(i&1&&ot(pi,5)(_i,5),i&2){let r;g(r=u())&&(n._unscopedContent=r.first),g(r=u())&&(n._itemText=r.first)}},hostAttrs:[1,"mat-mdc-list-item","mdc-list-item"],hostVars:13,hostBindings:function(i,n){i&2&&(y("aria-current",n._getAriaCurrent()),_("mdc-list-item--activated",n.activated)("mdc-list-item--with-leading-avatar",n._avatars.length!==0)("mdc-list-item--with-leading-icon",n._icons.length!==0)("mdc-list-item--with-trailing-meta",n._meta.length!==0)("mat-mdc-list-item-both-leading-and-trailing",n._hasBothLeadingAndTrailing())("_mat-animation-noopable",n._noopAnimations))},inputs:{activated:"activated"},exportAs:["matListItem"],features:[O],ngContentSelectors:ui,decls:10,vars:0,consts:[["unscopedContent",""],[1,"mdc-list-item__content"],[1,"mat-mdc-list-item-unscoped-content",3,"cdkObserveContent"],[1,"mat-focus-indicator"]],template:function(i,n){i&1&&(S(gi),m(0),c(1,"span",1),m(2,1),m(3,2),c(4,"span",2,0),x("cdkObserveContent",function(){return n._updateItemLines(!0)}),m(6,3),l()(),m(7,4),m(8,5),N(9,"div",3))},dependencies:[de],encapsulation:2,changeDetection:0})}return e})();var ii=(()=>{class e extends Pt{_isNonInteractive=!1;static \u0275fac=(()=>{let t;return function(n){return(t||(t=L(e)))(n||e)}})();static \u0275cmp=b({type:e,selectors:[["mat-nav-list"]],hostAttrs:["role","navigation",1,"mat-mdc-nav-list","mat-mdc-list-base","mdc-list"],exportAs:["matNavList"],features:[H([{provide:Pt,useExisting:e}]),O],ngContentSelectors:mi,decls:1,vars:0,template:function(i,n){i&1&&(S(),m(0))},styles:[hi],encapsulation:2,changeDetection:0})}return e})();var ni=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=B({type:e});static \u0275inj=R({imports:[me,ve,xe,U,Ge]})}return e})();function Ci(e,o){e&1&&rt(0,"div",2)}var Mi=new z("MAT_PROGRESS_BAR_DEFAULT_OPTIONS");var ri=(()=>{class e{_elementRef=a(M);_ngZone=a(F);_changeDetectorRef=a($);_renderer=a(at);_cleanupTransitionEnd;constructor(){let t=se(),i=a(Mi,{optional:!0});this._isNoopAnimation=t==="di-disabled",t==="reduced-motion"&&this._elementRef.nativeElement.classList.add("mat-progress-bar-reduced-motion"),i&&(i.color&&(this.color=this._defaultColor=i.color),this.mode=i.mode||this.mode)}_isNoopAnimation;get color(){return this._color||this._defaultColor}set color(t){this._color=t}_color;_defaultColor="primary";get value(){return this._value}set value(t){this._value=ai(t||0),this._changeDetectorRef.markForCheck()}_value=0;get bufferValue(){return this._bufferValue||0}set bufferValue(t){this._bufferValue=ai(t||0),this._changeDetectorRef.markForCheck()}_bufferValue=0;animationEnd=new q;get mode(){return this._mode}set mode(t){this._mode=t,this._changeDetectorRef.markForCheck()}_mode="determinate";ngAfterViewInit(){this._ngZone.runOutsideAngular(()=>{this._cleanupTransitionEnd=this._renderer.listen(this._elementRef.nativeElement,"transitionend",this._transitionendHandler)})}ngOnDestroy(){this._cleanupTransitionEnd?.()}_getPrimaryBarTransform(){return`scaleX(${this._isIndeterminate()?1:this.value/100})`}_getBufferBarFlexBasis(){return`${this.mode==="buffer"?this.bufferValue:100}%`}_isIndeterminate(){return this.mode==="indeterminate"||this.mode==="query"}_transitionendHandler=t=>{this.animationEnd.observers.length===0||!t.target||!t.target.classList.contains("mdc-linear-progress__primary-bar")||(this.mode==="determinate"||this.mode==="buffer")&&this._ngZone.run(()=>this.animationEnd.next({value:this.value}))};static \u0275fac=function(i){return new(i||e)};static \u0275cmp=b({type:e,selectors:[["mat-progress-bar"]],hostAttrs:["role","progressbar","aria-valuemin","0","aria-valuemax","100","tabindex","-1",1,"mat-mdc-progress-bar","mdc-linear-progress"],hostVars:10,hostBindings:function(i,n){i&2&&(y("aria-valuenow",n._isIndeterminate()?null:n.value)("mode",n.mode),ut("mat-"+n.color),_("_mat-animation-noopable",n._isNoopAnimation)("mdc-linear-progress--animation-ready",!n._isNoopAnimation)("mdc-linear-progress--indeterminate",n._isIndeterminate()))},inputs:{color:"color",value:[2,"value","value",Dt],bufferValue:[2,"bufferValue","bufferValue",Dt],mode:"mode"},outputs:{animationEnd:"animationEnd"},exportAs:["matProgressBar"],decls:7,vars:5,consts:[["aria-hidden","true",1,"mdc-linear-progress__buffer"],[1,"mdc-linear-progress__buffer-bar"],[1,"mdc-linear-progress__buffer-dots"],["aria-hidden","true",1,"mdc-linear-progress__bar","mdc-linear-progress__primary-bar"],[1,"mdc-linear-progress__bar-inner"],["aria-hidden","true",1,"mdc-linear-progress__bar","mdc-linear-progress__secondary-bar"]],template:function(i,n){i&1&&(_t(0,"div",0),rt(1,"div",1),f(2,Ci,1,0,"div",2),gt(),_t(3,"div",3),rt(4,"span",4),gt(),_t(5,"div",5),rt(6,"span",4),gt()),i&2&&(d(),K("flex-basis",n._getBufferBarFlexBasis()),d(),v(n.mode==="buffer"?2:-1),d(),K("transform",n._getPrimaryBarTransform()))},styles:[`.mat-mdc-progress-bar {
  --mat-progress-bar-animation-multiplier: 1;
  display: block;
  text-align: start;
}
.mat-mdc-progress-bar[mode=query] {
  transform: scaleX(-1);
}
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-dots,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__secondary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__bar-inner.mdc-linear-progress__bar-inner {
  animation: none;
}
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-bar {
  transition: transform 1ms;
}

.mat-progress-bar-reduced-motion {
  --mat-progress-bar-animation-multiplier: 2;
}

.mdc-linear-progress {
  position: relative;
  width: 100%;
  transform: translateZ(0);
  outline: 1px solid transparent;
  overflow-x: hidden;
  transition: opacity 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  height: max(var(--mat-progress-bar-track-height, 4px), var(--mat-progress-bar-active-indicator-height, 4px));
}
@media (forced-colors: active) {
  .mdc-linear-progress {
    outline-color: CanvasText;
  }
}

.mdc-linear-progress__bar {
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto 0;
  width: 100%;
  animation: none;
  transform-origin: top left;
  transition: transform 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  height: var(--mat-progress-bar-active-indicator-height, 4px);
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__bar {
  transition: none;
}
[dir=rtl] .mdc-linear-progress__bar {
  right: 0;
  transform-origin: center right;
}

.mdc-linear-progress__bar-inner {
  display: inline-block;
  position: absolute;
  width: 100%;
  animation: none;
  border-top-style: solid;
  border-color: var(--mat-progress-bar-active-indicator-color, var(--mat-sys-primary));
  border-top-width: var(--mat-progress-bar-active-indicator-height, 4px);
}

.mdc-linear-progress__buffer {
  display: flex;
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto 0;
  width: 100%;
  overflow: hidden;
  height: var(--mat-progress-bar-track-height, 4px);
  border-radius: var(--mat-progress-bar-track-shape, var(--mat-sys-corner-none));
}

.mdc-linear-progress__buffer-dots {
  background-image: radial-gradient(circle, var(--mat-progress-bar-track-color, var(--mat-sys-surface-variant)) calc(var(--mat-progress-bar-track-height, 4px) / 2), transparent 0);
  background-repeat: repeat-x;
  background-size: calc(calc(var(--mat-progress-bar-track-height, 4px) / 2) * 5);
  background-position: left;
  flex: auto;
  transform: rotate(180deg);
  animation: mdc-linear-progress-buffering calc(250ms * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
@media (forced-colors: active) {
  .mdc-linear-progress__buffer-dots {
    background-color: ButtonBorder;
  }
}
[dir=rtl] .mdc-linear-progress__buffer-dots {
  animation: mdc-linear-progress-buffering-reverse calc(250ms * var(--mat-progress-bar-animation-multiplier)) infinite linear;
  transform: rotate(0);
}

.mdc-linear-progress__buffer-bar {
  flex: 0 1 100%;
  transition: flex-basis 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  background-color: var(--mat-progress-bar-track-color, var(--mat-sys-surface-variant));
}

.mdc-linear-progress__primary-bar {
  transform: scaleX(0);
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar {
  left: -145.166611%;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar {
  animation: mdc-linear-progress-primary-indeterminate-translate calc(2s * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar > .mdc-linear-progress__bar-inner {
  animation: mdc-linear-progress-primary-indeterminate-scale calc(2s * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar {
  animation-name: mdc-linear-progress-primary-indeterminate-translate-reverse;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar {
  right: -145.166611%;
  left: auto;
}

.mdc-linear-progress__secondary-bar {
  display: none;
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar {
  left: -54.888891%;
  display: block;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar {
  animation: mdc-linear-progress-secondary-indeterminate-translate calc(2s * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar > .mdc-linear-progress__bar-inner {
  animation: mdc-linear-progress-secondary-indeterminate-scale calc(2s * var(--mat-progress-bar-animation-multiplier)) infinite linear;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar {
  animation-name: mdc-linear-progress-secondary-indeterminate-translate-reverse;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar {
  right: -54.888891%;
  left: auto;
}

@keyframes mdc-linear-progress-buffering {
  from {
    transform: rotate(180deg) translateX(calc(var(--mat-progress-bar-track-height, 4px) * -2.5));
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-translate {
  0% {
    transform: translateX(0);
  }
  20% {
    animation-timing-function: cubic-bezier(0.5, 0, 0.701732, 0.495819);
    transform: translateX(0);
  }
  59.15% {
    animation-timing-function: cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);
    transform: translateX(83.67142%);
  }
  100% {
    transform: translateX(200.611057%);
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-scale {
  0% {
    transform: scaleX(0.08);
  }
  36.65% {
    animation-timing-function: cubic-bezier(0.334731, 0.12482, 0.785844, 1);
    transform: scaleX(0.08);
  }
  69.15% {
    animation-timing-function: cubic-bezier(0.06, 0.11, 0.6, 1);
    transform: scaleX(0.661479);
  }
  100% {
    transform: scaleX(0.08);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-translate {
  0% {
    animation-timing-function: cubic-bezier(0.15, 0, 0.515058, 0.409685);
    transform: translateX(0);
  }
  25% {
    animation-timing-function: cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);
    transform: translateX(37.651913%);
  }
  48.35% {
    animation-timing-function: cubic-bezier(0.4, 0.627035, 0.6, 0.902026);
    transform: translateX(84.386165%);
  }
  100% {
    transform: translateX(160.277782%);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-scale {
  0% {
    animation-timing-function: cubic-bezier(0.205028, 0.057051, 0.57661, 0.453971);
    transform: scaleX(0.08);
  }
  19.15% {
    animation-timing-function: cubic-bezier(0.152313, 0.196432, 0.648374, 1.004315);
    transform: scaleX(0.457104);
  }
  44.15% {
    animation-timing-function: cubic-bezier(0.257759, -0.003163, 0.211762, 1.38179);
    transform: scaleX(0.72796);
  }
  100% {
    transform: scaleX(0.08);
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-translate-reverse {
  0% {
    transform: translateX(0);
  }
  20% {
    animation-timing-function: cubic-bezier(0.5, 0, 0.701732, 0.495819);
    transform: translateX(0);
  }
  59.15% {
    animation-timing-function: cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);
    transform: translateX(-83.67142%);
  }
  100% {
    transform: translateX(-200.611057%);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-translate-reverse {
  0% {
    animation-timing-function: cubic-bezier(0.15, 0, 0.515058, 0.409685);
    transform: translateX(0);
  }
  25% {
    animation-timing-function: cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);
    transform: translateX(-37.651913%);
  }
  48.35% {
    animation-timing-function: cubic-bezier(0.4, 0.627035, 0.6, 0.902026);
    transform: translateX(-84.386165%);
  }
  100% {
    transform: translateX(-160.277782%);
  }
}
@keyframes mdc-linear-progress-buffering-reverse {
  from {
    transform: translateX(-10px);
  }
}
`],encapsulation:2,changeDetection:0})}return e})();function ai(e,o=0,t=100){return Math.max(o,Math.min(t,e))}var oi=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=B({type:e});static \u0275inj=R({imports:[U]})}return e})();var yt=["*"],Ti=["content"],Di=[[["mat-drawer"]],[["mat-drawer-content"]],"*"],Oi=["mat-drawer","mat-drawer-content","*"];function Ei(e,o){if(e&1){let t=E();c(0,"div",1),x("click",function(){w(t);let n=p();return k(n._onBackdropClicked())}),l()}if(e&2){let t=p();_("mat-drawer-shown",t._isShowingBackdrop())}}function Ii(e,o){e&1&&(c(0,"mat-drawer-content"),m(1,2),l())}var Li=[[["mat-sidenav"]],[["mat-sidenav-content"]],"*"],Pi=["mat-sidenav","mat-sidenav-content","*"];function Ri(e,o){if(e&1){let t=E();c(0,"div",1),x("click",function(){w(t);let n=p();return k(n._onBackdropClicked())}),l()}if(e&2){let t=p();_("mat-drawer-shown",t._isShowingBackdrop())}}function zi(e,o){e&1&&(c(0,"mat-sidenav-content"),m(1,2),l())}var Fi=`.mat-drawer-container {
  position: relative;
  z-index: 1;
  color: var(--mat-sidenav-content-text-color, var(--mat-sys-on-background));
  background-color: var(--mat-sidenav-content-background-color, var(--mat-sys-background));
  box-sizing: border-box;
  display: block;
  overflow: hidden;
}
.mat-drawer-container[fullscreen] {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-drawer-container[fullscreen].mat-drawer-container-has-open {
  overflow: hidden;
}
.mat-drawer-container.mat-drawer-container-explicit-backdrop .mat-drawer-side {
  z-index: 3;
}
.mat-drawer-container.ng-animate-disabled .mat-drawer-backdrop,
.mat-drawer-container.ng-animate-disabled .mat-drawer-content, .ng-animate-disabled .mat-drawer-container .mat-drawer-backdrop,
.ng-animate-disabled .mat-drawer-container .mat-drawer-content {
  transition: none;
}

.mat-drawer-backdrop {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  z-index: 3;
  visibility: hidden;
}
.mat-drawer-backdrop.mat-drawer-shown {
  visibility: visible;
  background-color: var(--mat-sidenav-scrim-color, color-mix(in srgb, var(--mat-sys-neutral-variant20) 40%, transparent));
}
.mat-drawer-transition .mat-drawer-backdrop {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: background-color, visibility;
}
@media (forced-colors: active) {
  .mat-drawer-backdrop {
    opacity: 0.5;
  }
}

.mat-drawer-content {
  position: relative;
  z-index: 1;
  display: block;
  height: 100%;
  overflow: auto;
}
.mat-drawer-content.mat-drawer-content-hidden {
  opacity: 0;
}
.mat-drawer-transition .mat-drawer-content {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: transform, margin-left, margin-right;
}

.mat-drawer {
  position: relative;
  z-index: 4;
  color: var(--mat-sidenav-container-text-color, var(--mat-sys-on-surface-variant));
  box-shadow: var(--mat-sidenav-container-elevation-shadow, none);
  background-color: var(--mat-sidenav-container-background-color, var(--mat-sys-surface));
  border-top-right-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-bottom-right-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  width: var(--mat-sidenav-container-width, 360px);
  display: block;
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 3;
  outline: 0;
  box-sizing: border-box;
  overflow-y: auto;
  transform: translate3d(-100%, 0, 0);
}
@media (forced-colors: active) {
  .mat-drawer, [dir=rtl] .mat-drawer.mat-drawer-end {
    border-right: solid 1px currentColor;
  }
}
@media (forced-colors: active) {
  [dir=rtl] .mat-drawer, .mat-drawer.mat-drawer-end {
    border-left: solid 1px currentColor;
    border-right: none;
  }
}
.mat-drawer.mat-drawer-side {
  z-index: 2;
}
.mat-drawer.mat-drawer-end {
  right: 0;
  transform: translate3d(100%, 0, 0);
  border-top-left-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-bottom-left-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
[dir=rtl] .mat-drawer {
  border-top-left-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-bottom-left-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  transform: translate3d(100%, 0, 0);
}
[dir=rtl] .mat-drawer.mat-drawer-end {
  border-top-right-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-bottom-right-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  left: 0;
  right: auto;
  transform: translate3d(-100%, 0, 0);
}
.mat-drawer-transition .mat-drawer {
  transition: transform 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) {
  visibility: hidden;
  box-shadow: none;
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) .mat-drawer-inner-container {
  display: none;
}
.mat-drawer.mat-drawer-opened.mat-drawer-opened {
  transform: none;
}

.mat-drawer-side {
  box-shadow: none;
  border-right-color: var(--mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
}
.mat-drawer-side.mat-drawer-end {
  border-left-color: var(--mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side {
  border-left-color: var(--mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side.mat-drawer-end {
  border-right-color: var(--mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
  border-left: none;
}

.mat-drawer-inner-container {
  width: 100%;
  height: 100%;
  overflow: auto;
}

.mat-sidenav-fixed {
  position: fixed;
}
`;var Bi=new z("MAT_DRAWER_DEFAULT_AUTOSIZE",{providedIn:"root",factory:()=>!1}),Vt=new z("MAT_DRAWER_CONTAINER"),wt=(()=>{class e extends Y{_platform=a(Q);_changeDetectorRef=a($);_container=a(Bt);constructor(){let t=a(M),i=a(Pe),n=a(F);super(t,i,n)}ngAfterContentInit(){this._container._contentMarginChanges.subscribe(()=>{this._changeDetectorRef.markForCheck()})}_shouldBeHidden(){if(this._platform.isBrowser)return!1;let{start:t,end:i}=this._container;return t!=null&&t.mode!=="over"&&t.opened||i!=null&&i.mode!=="over"&&i.opened}static \u0275fac=function(i){return new(i||e)};static \u0275cmp=b({type:e,selectors:[["mat-drawer-content"]],hostAttrs:[1,"mat-drawer-content"],hostVars:6,hostBindings:function(i,n){i&2&&(K("margin-left",n._container._contentMargins.left,"px")("margin-right",n._container._contentMargins.right,"px"),_("mat-drawer-content-hidden",n._shouldBeHidden()))},features:[H([{provide:Y,useExisting:e}]),O],ngContentSelectors:yt,decls:1,vars:0,template:function(i,n){i&1&&(S(),m(0))},encapsulation:2,changeDetection:0})}return e})(),Ft=(()=>{class e{_elementRef=a(M);_focusTrapFactory=a(pe);_focusMonitor=a(ce);_platform=a(Q);_ngZone=a(F);_renderer=a(at);_interactivityChecker=a(he);_doc=a(nt);_container=a(Vt,{optional:!0});_focusTrap=null;_elementFocusedBeforeDrawerWasOpened=null;_eventCleanups;_isAttached=!1;_anchor=null;get position(){return this._position}set position(t){t=t==="end"?"end":"start",t!==this._position&&(this._isAttached&&this._updatePositionInParent(t),this._position=t,this.onPositionChanged.emit())}_position="start";get mode(){return this._mode}set mode(t){this._mode=t,this._updateFocusTrapState(),this._modeChanged.next()}_mode="over";get disableClose(){return this._disableClose}set disableClose(t){this._disableClose=C(t)}_disableClose=!1;get autoFocus(){let t=this._autoFocus;return t??(this.mode==="side"?"dialog":"first-tabbable")}set autoFocus(t){(t==="true"||t==="false"||t==null)&&(t=C(t)),this._autoFocus=t}_autoFocus;get opened(){return this._opened()}set opened(t){this.toggle(C(t))}_opened=Z(!1);_openedVia=null;_animationStarted=new I;_animationEnd=new I;openedChange=new q(!0);_openedStream=this.openedChange.pipe(et(t=>t),tt(()=>{}));openedStart=this._animationStarted.pipe(et(()=>this.opened),Mt(void 0));_closedStream=this.openedChange.pipe(et(t=>!t),tt(()=>{}));closedStart=this._animationStarted.pipe(et(()=>!this.opened),Mt(void 0));_destroyed=new I;onPositionChanged=new q;_content;_modeChanged=new I;_injector=a(it);_changeDetectorRef=a($);constructor(){this.openedChange.pipe(D(this._destroyed)).subscribe(t=>{t?(this._elementFocusedBeforeDrawerWasOpened=this._doc.activeElement,this._takeFocus()):this._isFocusWithinDrawer()&&this._restoreFocus(this._openedVia||"program")}),this._eventCleanups=this._ngZone.runOutsideAngular(()=>{let t=this._renderer,i=this._elementRef.nativeElement;return[t.listen(i,"keydown",n=>{n.keyCode===27&&!this.disableClose&&!_e(n)&&this._ngZone.run(()=>{this.close(),n.stopPropagation(),n.preventDefault()})}),t.listen(i,"transitionend",this._handleTransitionEvent),t.listen(i,"transitioncancel",this._handleTransitionEvent)]}),this._animationEnd.subscribe(()=>{this.openedChange.emit(this.opened)})}_forceFocus(t,i){this._interactivityChecker.isFocusable(t)||(t.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let n=()=>{r(),s(),t.removeAttribute("tabindex")},r=this._renderer.listen(t,"blur",n),s=this._renderer.listen(t,"mousedown",n)})),t.focus(i)}_focusByCssSelector(t,i){let n=this._elementRef.nativeElement.querySelector(t);n&&this._forceFocus(n,i)}_takeFocus(){if(!this._focusTrap)return;let t=this._elementRef.nativeElement;switch(this.autoFocus){case!1:case"dialog":return;case!0:case"first-tabbable":At(()=>{!this._focusTrap.focusInitialElement()&&typeof t.focus=="function"&&t.focus()},{injector:this._injector});break;case"first-heading":this._focusByCssSelector('h1, h2, h3, h4, h5, h6, [role="heading"]');break;default:this._focusByCssSelector(this.autoFocus);break}}_restoreFocus(t){this.autoFocus!=="dialog"&&(this._elementFocusedBeforeDrawerWasOpened?this._focusMonitor.focusVia(this._elementFocusedBeforeDrawerWasOpened,t):this._elementRef.nativeElement.blur(),this._elementFocusedBeforeDrawerWasOpened=null)}_isFocusWithinDrawer(){let t=this._doc.activeElement;return!!t&&this._elementRef.nativeElement.contains(t)}ngAfterViewInit(){this._isAttached=!0,this._position==="end"&&this._updatePositionInParent("end"),this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._updateFocusTrapState())}ngOnDestroy(){this._eventCleanups.forEach(t=>t()),this._focusTrap?.destroy(),this._anchor?.remove(),this._anchor=null,this._animationStarted.complete(),this._animationEnd.complete(),this._modeChanged.complete(),this._destroyed.next(),this._destroyed.complete()}open(t){return this.toggle(!0,t)}close(){return this.toggle(!1)}_closeViaBackdropClick(){return this._setOpen(!1,!0,"mouse")}toggle(t=!this.opened,i){t&&i&&(this._openedVia=i);let n=this._setOpen(t,!t&&this._isFocusWithinDrawer(),this._openedVia||"program");return t||(this._openedVia=null),n}_setOpen(t,i,n){return t===this.opened?Promise.resolve(t?"open":"close"):(this._opened.set(t),this._container?._transitionsEnabled?(this._setIsAnimating(!0),setTimeout(()=>this._animationStarted.next())):setTimeout(()=>{this._animationStarted.next(),this._animationEnd.next()}),this._elementRef.nativeElement.classList.toggle("mat-drawer-opened",t),!t&&i&&this._restoreFocus(n),this._changeDetectorRef.markForCheck(),this._updateFocusTrapState(),new Promise(r=>{this.openedChange.pipe(Ut(1)).subscribe(s=>r(s?"open":"close"))}))}_setIsAnimating(t){this._elementRef.nativeElement.classList.toggle("mat-drawer-animating",t)}_getWidth(){return this._elementRef.nativeElement.offsetWidth||0}_updateFocusTrapState(){this._focusTrap&&(this._focusTrap.enabled=this.opened&&!!this._container?._isShowingBackdrop())}_updatePositionInParent(t){if(!this._platform.isBrowser)return;let i=this._elementRef.nativeElement,n=i.parentNode;t==="end"?(this._anchor||(this._anchor=this._doc.createComment("mat-drawer-anchor"),n.insertBefore(this._anchor,i)),n.appendChild(i)):this._anchor&&this._anchor.parentNode.insertBefore(i,this._anchor)}_handleTransitionEvent=t=>{let i=this._elementRef.nativeElement;t.target===i&&this._ngZone.run(()=>{t.type==="transitionend"&&this._setIsAnimating(!1),this._animationEnd.next(t)})};static \u0275fac=function(i){return new(i||e)};static \u0275cmp=b({type:e,selectors:[["mat-drawer"]],viewQuery:function(i,n){if(i&1&&ot(Ti,5),i&2){let r;g(r=u())&&(n._content=r.first)}},hostAttrs:[1,"mat-drawer"],hostVars:12,hostBindings:function(i,n){i&2&&(y("align",null)("tabIndex",n.mode!=="side"?"-1":null),K("visibility",!n._container&&!n.opened?"hidden":null),_("mat-drawer-end",n.position==="end")("mat-drawer-over",n.mode==="over")("mat-drawer-push",n.mode==="push")("mat-drawer-side",n.mode==="side"))},inputs:{position:"position",mode:"mode",disableClose:"disableClose",autoFocus:"autoFocus",opened:"opened"},outputs:{openedChange:"openedChange",_openedStream:"opened",openedStart:"openedStart",_closedStream:"closed",closedStart:"closedStart",onPositionChanged:"positionChanged"},exportAs:["matDrawer"],ngContentSelectors:yt,decls:3,vars:0,consts:[["content",""],["cdkScrollable","",1,"mat-drawer-inner-container"]],template:function(i,n){i&1&&(S(),c(0,"div",1,0),m(2),l())},dependencies:[Y],encapsulation:2,changeDetection:0})}return e})(),Bt=(()=>{class e{_dir=a(fe,{optional:!0});_element=a(M);_ngZone=a(F);_changeDetectorRef=a($);_animationDisabled=bt();_transitionsEnabled=!1;_allDrawers;_drawers=new qt;_content;_userContent;get start(){return this._start}get end(){return this._end}get autosize(){return this._autosize}set autosize(t){this._autosize=C(t)}_autosize=a(Bi);get hasBackdrop(){return this._drawerHasBackdrop(this._start)||this._drawerHasBackdrop(this._end)}set hasBackdrop(t){this._backdropOverride=t==null?null:C(t)}_backdropOverride=null;backdropClick=new q;_start=null;_end=null;_left=null;_right=null;_destroyed=new I;_doCheckSubject=new I;_contentMargins={left:null,right:null};_contentMarginChanges=new I;get scrollable(){return this._userContent||this._content}_injector=a(it);constructor(){let t=a(Q),i=a(Re);this._dir?.change.pipe(D(this._destroyed)).subscribe(()=>{this._validateDrawers(),this.updateContentMargins()}),i.change().pipe(D(this._destroyed)).subscribe(()=>this.updateContentMargins()),!this._animationDisabled&&t.isBrowser&&this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._element.nativeElement.classList.add("mat-drawer-transition"),this._transitionsEnabled=!0},200)})}ngAfterContentInit(){this._allDrawers.changes.pipe(St(this._allDrawers),D(this._destroyed)).subscribe(t=>{this._drawers.reset(t.filter(i=>!i._container||i._container===this)),this._drawers.notifyOnChanges()}),this._drawers.changes.pipe(St(null)).subscribe(()=>{this._validateDrawers(),this._drawers.forEach(t=>{this._watchDrawerToggle(t),this._watchDrawerPosition(t),this._watchDrawerMode(t)}),(!this._drawers.length||this._isDrawerOpen(this._start)||this._isDrawerOpen(this._end))&&this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),this._ngZone.runOutsideAngular(()=>{this._doCheckSubject.pipe(Qt(10),D(this._destroyed)).subscribe(()=>this.updateContentMargins())})}ngOnDestroy(){this._contentMarginChanges.complete(),this._doCheckSubject.complete(),this._drawers.destroy(),this._destroyed.next(),this._destroyed.complete()}open(){this._drawers.forEach(t=>t.open())}close(){this._drawers.forEach(t=>t.close())}updateContentMargins(){let t=0,i=0;if(this._left&&this._left.opened){if(this._left.mode=="side")t+=this._left._getWidth();else if(this._left.mode=="push"){let n=this._left._getWidth();t+=n,i-=n}}if(this._right&&this._right.opened){if(this._right.mode=="side")i+=this._right._getWidth();else if(this._right.mode=="push"){let n=this._right._getWidth();i+=n,t-=n}}t=t||null,i=i||null,(t!==this._contentMargins.left||i!==this._contentMargins.right)&&(this._contentMargins={left:t,right:i},this._ngZone.run(()=>this._contentMarginChanges.next(this._contentMargins)))}ngDoCheck(){this._autosize&&this._isPushed()&&this._ngZone.runOutsideAngular(()=>this._doCheckSubject.next())}_watchDrawerToggle(t){t._animationStarted.pipe(D(this._drawers.changes)).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),t.mode!=="side"&&t.openedChange.pipe(D(this._drawers.changes)).subscribe(()=>this._setContainerClass(t.opened))}_watchDrawerPosition(t){t.onPositionChanged.pipe(D(this._drawers.changes)).subscribe(()=>{At({read:()=>this._validateDrawers()},{injector:this._injector})})}_watchDrawerMode(t){t._modeChanged.pipe(D(mt(this._drawers.changes,this._destroyed))).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()})}_setContainerClass(t){let i=this._element.nativeElement.classList,n="mat-drawer-container-has-open";t?i.add(n):i.remove(n)}_validateDrawers(){this._start=this._end=null,this._drawers.forEach(t=>{t.position=="end"?(this._end!=null,this._end=t):(this._start!=null,this._start=t)}),this._right=this._left=null,this._dir&&this._dir.value==="rtl"?(this._left=this._end,this._right=this._start):(this._left=this._start,this._right=this._end)}_isPushed(){return this._isDrawerOpen(this._start)&&this._start.mode!="over"||this._isDrawerOpen(this._end)&&this._end.mode!="over"}_onBackdropClicked(){this.backdropClick.emit(),this._closeModalDrawersViaBackdrop()}_closeModalDrawersViaBackdrop(){[this._start,this._end].filter(t=>t&&!t.disableClose&&this._drawerHasBackdrop(t)).forEach(t=>t._closeViaBackdropClick())}_isShowingBackdrop(){return this._isDrawerOpen(this._start)&&this._drawerHasBackdrop(this._start)||this._isDrawerOpen(this._end)&&this._drawerHasBackdrop(this._end)}_isDrawerOpen(t){return t!=null&&t.opened}_drawerHasBackdrop(t){return this._backdropOverride==null?!!t&&t.mode!=="side":this._backdropOverride}static \u0275fac=function(i){return new(i||e)};static \u0275cmp=b({type:e,selectors:[["mat-drawer-container"]],contentQueries:function(i,n,r){if(i&1&&j(r,wt,5)(r,Ft,5),i&2){let s;g(s=u())&&(n._content=s.first),g(s=u())&&(n._allDrawers=s)}},viewQuery:function(i,n){if(i&1&&ot(wt,5),i&2){let r;g(r=u())&&(n._userContent=r.first)}},hostAttrs:[1,"mat-drawer-container"],hostVars:2,hostBindings:function(i,n){i&2&&_("mat-drawer-container-explicit-backdrop",n._backdropOverride)},inputs:{autosize:"autosize",hasBackdrop:"hasBackdrop"},outputs:{backdropClick:"backdropClick"},exportAs:["matDrawerContainer"],features:[H([{provide:Vt,useExisting:e}])],ngContentSelectors:Oi,decls:4,vars:2,consts:[[1,"mat-drawer-backdrop",3,"mat-drawer-shown"],[1,"mat-drawer-backdrop",3,"click"]],template:function(i,n){i&1&&(S(Di),f(0,Ei,1,2,"div",0),m(1),m(2,1),f(3,Ii,2,0,"mat-drawer-content")),i&2&&(v(n.hasBackdrop?0:-1),d(3),v(n._content?-1:3))},dependencies:[wt],styles:[`.mat-drawer-container {
  position: relative;
  z-index: 1;
  color: var(--mat-sidenav-content-text-color, var(--mat-sys-on-background));
  background-color: var(--mat-sidenav-content-background-color, var(--mat-sys-background));
  box-sizing: border-box;
  display: block;
  overflow: hidden;
}
.mat-drawer-container[fullscreen] {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-drawer-container[fullscreen].mat-drawer-container-has-open {
  overflow: hidden;
}
.mat-drawer-container.mat-drawer-container-explicit-backdrop .mat-drawer-side {
  z-index: 3;
}
.mat-drawer-container.ng-animate-disabled .mat-drawer-backdrop,
.mat-drawer-container.ng-animate-disabled .mat-drawer-content, .ng-animate-disabled .mat-drawer-container .mat-drawer-backdrop,
.ng-animate-disabled .mat-drawer-container .mat-drawer-content {
  transition: none;
}

.mat-drawer-backdrop {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  z-index: 3;
  visibility: hidden;
}
.mat-drawer-backdrop.mat-drawer-shown {
  visibility: visible;
  background-color: var(--mat-sidenav-scrim-color, color-mix(in srgb, var(--mat-sys-neutral-variant20) 40%, transparent));
}
.mat-drawer-transition .mat-drawer-backdrop {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: background-color, visibility;
}
@media (forced-colors: active) {
  .mat-drawer-backdrop {
    opacity: 0.5;
  }
}

.mat-drawer-content {
  position: relative;
  z-index: 1;
  display: block;
  height: 100%;
  overflow: auto;
}
.mat-drawer-content.mat-drawer-content-hidden {
  opacity: 0;
}
.mat-drawer-transition .mat-drawer-content {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: transform, margin-left, margin-right;
}

.mat-drawer {
  position: relative;
  z-index: 4;
  color: var(--mat-sidenav-container-text-color, var(--mat-sys-on-surface-variant));
  box-shadow: var(--mat-sidenav-container-elevation-shadow, none);
  background-color: var(--mat-sidenav-container-background-color, var(--mat-sys-surface));
  border-top-right-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-bottom-right-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  width: var(--mat-sidenav-container-width, 360px);
  display: block;
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 3;
  outline: 0;
  box-sizing: border-box;
  overflow-y: auto;
  transform: translate3d(-100%, 0, 0);
}
@media (forced-colors: active) {
  .mat-drawer, [dir=rtl] .mat-drawer.mat-drawer-end {
    border-right: solid 1px currentColor;
  }
}
@media (forced-colors: active) {
  [dir=rtl] .mat-drawer, .mat-drawer.mat-drawer-end {
    border-left: solid 1px currentColor;
    border-right: none;
  }
}
.mat-drawer.mat-drawer-side {
  z-index: 2;
}
.mat-drawer.mat-drawer-end {
  right: 0;
  transform: translate3d(100%, 0, 0);
  border-top-left-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-bottom-left-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
[dir=rtl] .mat-drawer {
  border-top-left-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-bottom-left-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  transform: translate3d(100%, 0, 0);
}
[dir=rtl] .mat-drawer.mat-drawer-end {
  border-top-right-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-bottom-right-radius: var(--mat-sidenav-container-shape, var(--mat-sys-corner-large));
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  left: 0;
  right: auto;
  transform: translate3d(-100%, 0, 0);
}
.mat-drawer-transition .mat-drawer {
  transition: transform 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) {
  visibility: hidden;
  box-shadow: none;
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) .mat-drawer-inner-container {
  display: none;
}
.mat-drawer.mat-drawer-opened.mat-drawer-opened {
  transform: none;
}

.mat-drawer-side {
  box-shadow: none;
  border-right-color: var(--mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
}
.mat-drawer-side.mat-drawer-end {
  border-left-color: var(--mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side {
  border-left-color: var(--mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side.mat-drawer-end {
  border-right-color: var(--mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
  border-left: none;
}

.mat-drawer-inner-container {
  width: 100%;
  height: 100%;
  overflow: auto;
}

.mat-sidenav-fixed {
  position: fixed;
}
`],encapsulation:2,changeDetection:0})}return e})(),kt=(()=>{class e extends wt{static \u0275fac=(()=>{let t;return function(n){return(t||(t=L(e)))(n||e)}})();static \u0275cmp=b({type:e,selectors:[["mat-sidenav-content"]],hostAttrs:[1,"mat-drawer-content","mat-sidenav-content"],features:[H([{provide:Y,useExisting:e}]),O],ngContentSelectors:yt,decls:1,vars:0,template:function(i,n){i&1&&(S(),m(0))},encapsulation:2,changeDetection:0})}return e})(),Nt=(()=>{class e extends Ft{get fixedInViewport(){return this._fixedInViewport}set fixedInViewport(t){this._fixedInViewport=C(t)}_fixedInViewport=!1;get fixedTopGap(){return this._fixedTopGap}set fixedTopGap(t){this._fixedTopGap=lt(t)}_fixedTopGap=0;get fixedBottomGap(){return this._fixedBottomGap}set fixedBottomGap(t){this._fixedBottomGap=lt(t)}_fixedBottomGap=0;static \u0275fac=(()=>{let t;return function(n){return(t||(t=L(e)))(n||e)}})();static \u0275cmp=b({type:e,selectors:[["mat-sidenav"]],hostAttrs:[1,"mat-drawer","mat-sidenav"],hostVars:16,hostBindings:function(i,n){i&2&&(y("tabIndex",n.mode!=="side"?"-1":null)("align",null),K("top",n.fixedInViewport?n.fixedTopGap:null,"px")("bottom",n.fixedInViewport?n.fixedBottomGap:null,"px"),_("mat-drawer-end",n.position==="end")("mat-drawer-over",n.mode==="over")("mat-drawer-push",n.mode==="push")("mat-drawer-side",n.mode==="side")("mat-sidenav-fixed",n.fixedInViewport))},inputs:{fixedInViewport:"fixedInViewport",fixedTopGap:"fixedTopGap",fixedBottomGap:"fixedBottomGap"},exportAs:["matSidenav"],features:[H([{provide:Ft,useExisting:e}]),O],ngContentSelectors:yt,decls:3,vars:0,consts:[["content",""],["cdkScrollable","",1,"mat-drawer-inner-container"]],template:function(i,n){i&1&&(S(),c(0,"div",1,0),m(2),l())},dependencies:[Y],encapsulation:2,changeDetection:0})}return e})(),si=(()=>{class e extends Bt{_allDrawers=void 0;_content=void 0;static \u0275fac=(()=>{let t;return function(n){return(t||(t=L(e)))(n||e)}})();static \u0275cmp=b({type:e,selectors:[["mat-sidenav-container"]],contentQueries:function(i,n,r){if(i&1&&j(r,kt,5)(r,Nt,5),i&2){let s;g(s=u())&&(n._content=s.first),g(s=u())&&(n._allDrawers=s)}},hostAttrs:[1,"mat-drawer-container","mat-sidenav-container"],hostVars:2,hostBindings:function(i,n){i&2&&_("mat-drawer-container-explicit-backdrop",n._backdropOverride)},exportAs:["matSidenavContainer"],features:[H([{provide:Vt,useExisting:e},{provide:Bt,useExisting:e}]),O],ngContentSelectors:Pi,decls:4,vars:2,consts:[[1,"mat-drawer-backdrop",3,"mat-drawer-shown"],[1,"mat-drawer-backdrop",3,"click"]],template:function(i,n){i&1&&(S(Li),f(0,Ri,1,2,"div",0),m(1),m(2,1),f(3,zi,2,0,"mat-sidenav-content")),i&2&&(v(n.hasBackdrop?0:-1),d(3),v(n._content?-1:3))},dependencies:[kt],styles:[Fi],encapsulation:2,changeDetection:0})}return e})(),ci=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=B({type:e});static \u0275inj=R({imports:[It,U,It]})}return e})();var Ni=["*",[["mat-toolbar-row"]]],ji=["*","mat-toolbar-row"],Hi=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275dir=A({type:e,selectors:[["mat-toolbar-row"]],hostAttrs:[1,"mat-toolbar-row"],exportAs:["matToolbarRow"]})}return e})(),li=(()=>{class e{_elementRef=a(M);_platform=a(Q);_document=a(nt);color;_toolbarRows;constructor(){}ngAfterViewInit(){this._platform.isBrowser&&(this._checkToolbarMixedModes(),this._toolbarRows.changes.subscribe(()=>this._checkToolbarMixedModes()))}_checkToolbarMixedModes(){this._toolbarRows.length}static \u0275fac=function(i){return new(i||e)};static \u0275cmp=b({type:e,selectors:[["mat-toolbar"]],contentQueries:function(i,n,r){if(i&1&&j(r,Hi,5),i&2){let s;g(s=u())&&(n._toolbarRows=s)}},hostAttrs:[1,"mat-toolbar"],hostVars:6,hostBindings:function(i,n){i&2&&(ut(n.color?"mat-"+n.color:""),_("mat-toolbar-multiple-rows",n._toolbarRows.length>0)("mat-toolbar-single-row",n._toolbarRows.length===0))},inputs:{color:"color"},exportAs:["matToolbar"],ngContentSelectors:ji,decls:2,vars:0,template:function(i,n){i&1&&(S(Ni),m(0),m(1,1))},styles:[`.mat-toolbar {
  background: var(--mat-toolbar-container-background-color, var(--mat-sys-surface));
  color: var(--mat-toolbar-container-text-color, var(--mat-sys-on-surface));
}
.mat-toolbar, .mat-toolbar h1, .mat-toolbar h2, .mat-toolbar h3, .mat-toolbar h4, .mat-toolbar h5, .mat-toolbar h6 {
  font-family: var(--mat-toolbar-title-text-font, var(--mat-sys-title-large-font));
  font-size: var(--mat-toolbar-title-text-size, var(--mat-sys-title-large-size));
  line-height: var(--mat-toolbar-title-text-line-height, var(--mat-sys-title-large-line-height));
  font-weight: var(--mat-toolbar-title-text-weight, var(--mat-sys-title-large-weight));
  letter-spacing: var(--mat-toolbar-title-text-tracking, var(--mat-sys-title-large-tracking));
  margin: 0;
}
@media (forced-colors: active) {
  .mat-toolbar {
    outline: solid 1px;
  }
}
.mat-toolbar .mat-form-field-underline,
.mat-toolbar .mat-form-field-ripple,
.mat-toolbar .mat-focused .mat-form-field-ripple {
  background-color: currentColor;
}
.mat-toolbar .mat-form-field-label,
.mat-toolbar .mat-focused .mat-form-field-label,
.mat-toolbar .mat-select-value,
.mat-toolbar .mat-select-arrow,
.mat-toolbar .mat-form-field.mat-focused .mat-select-arrow {
  color: inherit;
}
.mat-toolbar .mat-input-element {
  caret-color: currentColor;
}
.mat-toolbar .mat-mdc-button-base.mat-mdc-button-base.mat-unthemed {
  --mat-button-text-label-text-color: var(--mat-toolbar-container-text-color, var(--mat-sys-on-surface));
  --mat-button-outlined-label-text-color: var(--mat-toolbar-container-text-color, var(--mat-sys-on-surface));
}

.mat-toolbar-row, .mat-toolbar-single-row {
  display: flex;
  box-sizing: border-box;
  padding: 0 16px;
  width: 100%;
  flex-direction: row;
  align-items: center;
  white-space: nowrap;
  height: var(--mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-row, .mat-toolbar-single-row {
    height: var(--mat-toolbar-mobile-height, 56px);
  }
}

.mat-toolbar-multiple-rows {
  display: flex;
  box-sizing: border-box;
  flex-direction: column;
  width: 100%;
  min-height: var(--mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-multiple-rows {
    min-height: var(--mat-toolbar-mobile-height, 56px);
  }
}
`],encapsulation:2,changeDetection:0})}return e})();var di=(()=>{class e{static \u0275fac=function(i){return new(i||e)};static \u0275mod=B({type:e});static \u0275inj=R({imports:[U]})}return e})();var Ui=e=>({exact:e}),Gi=(e,o)=>o.route;function Xi(e,o){if(e&1){let t=E();c(0,"button",19),x("click",function(){w(t);let n=p();return k(n.toggleDrawer())}),c(1,"mat-icon",20),h(2,"menu"),l()()}if(e&2){let t=p();y("aria-expanded",t.drawerOpened())}}function Wi(e,o){if(e&1){let t=E();c(0,"nav",21)(1,"a",22),x("click",function(){w(t);let n=p();return k(n.onHomeNavClick())}),h(2,"Home"),l(),c(3,"a",23),h(4,"Services"),l(),c(5,"a",24),h(6,"How it works"),l(),c(7,"a",25),h(8,"FAQs"),l()(),N(9,"span",8)}if(e&2){let t=p();d(),V("routerLink",t.config.routes.homeRoute)}}function qi(e,o){e&1&&(c(0,"span"),h(1,"Logout"),l())}function Zi(e,o){if(e&1){let t=E();c(0,"div",9)(1,"span",26)(2,"span",27),h(3),l()(),c(4,"button",28),x("click",function(){w(t);let n=p();return k(n.onLogout())}),c(5,"mat-icon",20),h(6,"logout"),l(),f(7,qi,2,0,"span"),l()()}if(e&2){let t=o,i=p();d(),y("aria-label","Signed in as "+t.fullName),d(2),st(t.fullName),d(),V("disabled",i.authService.loggingOut()),d(3),v(i.isHandset()?-1:7)}}function Ki(e,o){e&1&&(c(0,"span",10)(1,"span",27),h(2,"Checking session..."),l()())}function $i(e,o){e&1&&(c(0,"nav",11)(1,"a",29)(2,"mat-icon",20),h(3,"location_searching"),l(),h(4,"Track Repair "),l(),c(5,"a",30),h(6," Sign In "),l()())}function Yi(e,o){e&1&&(c(0,"a",12),h(1," Sign In "),l())}function Ji(e,o){e&1&&N(0,"mat-progress-bar",13)}function tn(e,o){if(e&1){let t=E();c(0,"a",31),x("click",function(){w(t);let n=p();return k(n.onMobileHomeNavClick())}),h(1,"Home"),l(),c(2,"a",32),x("click",function(){w(t);let n=p();return k(n.closeDrawerOnMobile())}),h(3,"Services"),l(),c(4,"a",33),x("click",function(){w(t);let n=p();return k(n.closeDrawerOnMobile())}),h(5,"How it works"),l(),c(6,"a",34),x("click",function(){w(t);let n=p();return k(n.closeDrawerOnMobile())}),h(7,"FAQs"),l()}if(e&2){let t=p();V("routerLink",t.config.routes.homeRoute)}}function en(e,o){if(e&1){let t=E();c(0,"a",35),x("click",function(){w(t);let n=p();return k(n.closeDrawerOnMobile())}),c(1,"mat-icon",36),h(2),l(),c(3,"span",37),h(4),l()()}if(e&2){let t=o.$implicit;V("routerLink",t.route)("routerLinkActiveOptions",Yt(4,Ui,t.route==="/")),d(2),st(t.icon),d(2),st(t.label)}}var Ct=class e{scroller=a(te);breakpointObserver=a(oe);config=a(G);authService=a(T);loadingService=a(vt);navigation=a(Ne);isHandset=He(this.breakpointObserver.observe("(max-width: 768px)").pipe(tt(o=>o.matches)),{initialValue:!1});showStaffShell=Jt(()=>this.authService.isAuthenticated());drawerOpened=Z(!1);constructor(){this.scroller.setOffset(()=>[0,this.isHandset()?64:76]),Wt(()=>{if(!this.showStaffShell()){this.drawerOpened.set(!1);return}this.drawerOpened.set(!this.isHandset())}),this.authService.remoteLogout$.pipe(je()).subscribe(()=>{this.drawerOpened.set(!1)})}toggleDrawer(){this.drawerOpened.update(o=>!o)}onDrawerOpenedChange(o){this.drawerOpened.set(o)}closeDrawerOnMobile(){this.isHandset()&&this.drawerOpened.set(!1)}onHomeNavClick(){this.scroller.scrollToPosition([0,0])}onMobileHomeNavClick(){this.closeDrawerOnMobile(),this.onHomeNavClick()}onLogout(){this.authService.loggingOut()||this.authService.logout(!0).subscribe({next:()=>{this.drawerOpened.set(!1)},error:()=>{}})}static \u0275fac=function(t){return new(t||e)};static \u0275cmp=b({type:e,selectors:[["app-root"]],decls:25,vars:12,consts:[["drawer",""],[1,"tv-app-frame"],[1,"tv-toolbar"],[1,"tv-toolbar-inner"],["mat-icon-button","","type","button","aria-label","Toggle navigation menu",1,"tv-menu-btn"],["aria-label","TechVisit Home",1,"tv-brand",3,"routerLink"],["src","/images/mark.svg","width","36","height","40","alt",""],[1,"tv-brand-text"],[1,"tv-toolbar-spacer"],[1,"tv-staff-controls"],["role","status","data-testid","session-restoring-indicator",1,"tv-staff-badge"],["aria-label","Primary navigation",1,"tv-header-actions"],["mat-flat-button","","routerLink","/login",1,"tv-nav-cta","tv-nav-cta-compact"],["mode","indeterminate","aria-label","Loading server request",1,"tv-global-progress"],[1,"tv-sidenav-container"],[1,"tv-sidenav",3,"openedChange","mode","opened"],["mat-list-item","","routerLinkActive","tv-active-drawer",3,"routerLink","routerLinkActiveOptions"],[1,"tv-main-content"],["id","main-content","tabindex","-1"],["mat-icon-button","","type","button","aria-label","Toggle navigation menu",1,"tv-menu-btn",3,"click"],["aria-hidden","true"],["aria-label","Explore TechVisit",1,"tv-sections"],[3,"click","routerLink"],["routerLink","/","fragment","devices"],["routerLink","/","fragment","process"],["routerLink","/","fragment","faq"],[1,"tv-staff-badge"],[1,"tv-staff-name"],["mat-stroked-button","","type","button","aria-label","Logout",1,"tv-logout-btn",3,"click","disabled"],["mat-button","","routerLink","/track","routerLinkActive","tv-active-nav",1,"tv-nav-link"],["mat-flat-button","","routerLink","/login",1,"tv-nav-cta"],["mat-list-item","",3,"click","routerLink"],["mat-list-item","","routerLink","/","fragment","devices",3,"click"],["mat-list-item","","routerLink","/","fragment","process",3,"click"],["mat-list-item","","routerLink","/","fragment","faq",3,"click"],["mat-list-item","","routerLinkActive","tv-active-drawer",3,"click","routerLink","routerLinkActiveOptions"],["matListItemIcon","","aria-hidden","true"],["matListItemTitle",""]],template:function(t,i){if(t&1){let n=E();c(0,"div",1)(1,"mat-toolbar",2)(2,"div",3),f(3,Xi,3,1,"button",4),c(4,"a",5),N(5,"img",6),c(6,"span",7),h(7),l()(),N(8,"span",8),f(9,Wi,10,1),f(10,Zi,8,4,"div",9)(11,Ki,3,0,"span",10)(12,$i,7,0,"nav",11)(13,Yi,2,0,"a",12),l()(),f(14,Ji,1,0,"mat-progress-bar",13),c(15,"mat-sidenav-container",14)(16,"mat-sidenav",15,0),x("openedChange",function(){w(n);let s=Tt(17);return k(i.onDrawerOpenedChange(s.opened))}),c(18,"mat-nav-list"),f(19,tn,8,1),Kt(20,en,5,6,"a",16,Gi),l()(),c(22,"mat-sidenav-content",17)(23,"main",18),N(24,"router-outlet"),l()()()()}if(t&2){let n,r;d(2),_("tv-toolbar-inner--fluid",i.showStaffShell()),d(),v(i.showStaffShell()||i.isHandset()?3:-1),d(),V("routerLink",i.config.routes.homeRoute),d(3),st(i.config.appName),d(2),v(!i.authService.isAuthenticated()&&!i.isHandset()?9:-1),d(),v((n=i.authService.session())?10:i.authService.restoring()?11:i.isHandset()?13:12,n),d(4),v(i.loadingService.isLoading()||i.authService.restoring()?14:-1),d(2),V("mode",i.isHandset()?"over":"side")("opened",i.drawerOpened()),y("aria-label",((r=i.authService.session())==null?null:r.role)==="CUSTOMER"?"Customer navigation drawer":i.showStaffShell()?"Staff navigation drawer":"Navigation drawer"),d(3),v(!i.authService.isAuthenticated()&&i.isHandset()?19:-1),d(),$t(i.navigation.visibleLinks())}},dependencies:[ke,ye,Ce,di,li,ci,Nt,si,kt,ni,ii,ei,zt,Rt,Be,Fe,ze,Ue,Qe,oi,ri],styles:[".tv-app-frame[_ngcontent-%COMP%]{display:flex;flex-direction:column;min-height:100vh;max-width:100%;overflow-x:clip}.tv-toolbar.mat-toolbar[_ngcontent-%COMP%]{position:sticky;top:0;z-index:20;padding:0;height:76px;background-color:#fff;color:#0f172a;border-bottom:1px solid #e2e8f0;box-shadow:0 1px 2px #0f172a0a;max-width:100%;overflow:hidden;--mat-toolbar-container-background-color: #ffffff;--mat-toolbar-container-text-color: #0f172a}.tv-toolbar-inner[_ngcontent-%COMP%]{width:100%;max-width:1264px;margin:0 auto;padding:0 clamp(22px,4vw,42px);display:flex;align-items:center;gap:10px}.tv-toolbar-inner--fluid[_ngcontent-%COMP%]{max-width:none;padding:0 16px}.tv-toolbar.mat-toolbar[_ngcontent-%COMP%]   .tv-menu-btn.mat-mdc-icon-button[_ngcontent-%COMP%]{--mat-icon-button-icon-color: #0f172a;color:#0f172a}.tv-toolbar.mat-toolbar[_ngcontent-%COMP%]   .tv-nav-link.mat-mdc-button[_ngcontent-%COMP%]{--mat-button-text-label-text-color: #334155;color:#334155;font-weight:500;border-radius:8px;height:42px;padding:0 14px}.tv-toolbar.mat-toolbar[_ngcontent-%COMP%]   .tv-nav-link.tv-active-nav[_ngcontent-%COMP%]{--mat-button-text-label-text-color: var(--accent);color:var(--accent);background-color:#eff6ff;font-weight:600}.tv-toolbar.mat-toolbar[_ngcontent-%COMP%]   .tv-nav-cta.mat-mdc-unelevated-button[_ngcontent-%COMP%]{--mat-button-filled-container-color: var(--accent);--mat-button-filled-label-text-color: #ffffff;background-color:var(--accent);color:#fff;font-weight:600;border-radius:8px;height:42px;padding:0 23px}.tv-toolbar.mat-toolbar[_ngcontent-%COMP%]   .tv-logout-btn.mat-mdc-outlined-button[_ngcontent-%COMP%]{--mat-button-outlined-label-text-color: #0f172a;--mat-button-outlined-outline-color: #cbd5e1;color:#0f172a;border-color:#cbd5e1}.tv-brand[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:10px;color:#0f172a;text-decoration:none;font-weight:700;font-size:1.55rem;letter-spacing:-.055em;flex-shrink:0}.tv-sections[_ngcontent-%COMP%]{display:flex;align-items:center;gap:clamp(18px,3vw,40px)}.tv-sections[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{color:#334361;text-decoration:none;font-size:.96rem;font-weight:600;letter-spacing:-.01em;white-space:nowrap}.tv-sections[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover, .tv-sections[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:focus-visible{color:var(--accent)}.tv-brand[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:34px;height:auto}.tv-nav-link[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{color:var(--accent)}.tv-toolbar[_ngcontent-%COMP%]   .tv-header-actions[_ngcontent-%COMP%]   .tv-nav-link[_ngcontent-%COMP%], .tv-toolbar[_ngcontent-%COMP%]   .tv-header-actions[_ngcontent-%COMP%]   .tv-nav-cta[_ngcontent-%COMP%]{font-size:.95rem;letter-spacing:-.01em}.tv-toolbar[_ngcontent-%COMP%]   .tv-nav-cta[_ngcontent-%COMP%]:hover{filter:brightness(.92)}.tv-header-actions[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;flex-shrink:0}.tv-toolbar-spacer[_ngcontent-%COMP%]{flex:1 1 auto}.tv-staff-controls[_ngcontent-%COMP%]{display:flex;align-items:center;gap:8px;flex-shrink:0}.tv-staff-badge[_ngcontent-%COMP%]{display:inline-flex;align-items:center;gap:8px;padding:5px 12px;border-radius:999px;background-color:#f1f5f9;border:1px solid #e2e8f0;font-size:.82rem}.tv-staff-name[_ngcontent-%COMP%]{font-weight:500;color:#0f172a}.tv-toolbar.mat-toolbar[_ngcontent-%COMP%]   .tv-logout-btn.mat-mdc-outlined-button[_ngcontent-%COMP%]:not(:disabled){color:#0f172a;border-color:#cbd5e1}.tv-global-progress[_ngcontent-%COMP%]{position:sticky;top:76px;z-index:19;height:3px}.tv-sidenav-container[_ngcontent-%COMP%]{flex:1 1 auto;background-color:#f6f8fc;max-width:100%}.tv-sidenav[_ngcontent-%COMP%]{width:264px;border-right:1px solid #dbe4ee;padding:8px;background-color:#fff}.tv-active-drawer[_ngcontent-%COMP%]{background-color:#ebf1ff;font-weight:600}.tv-main-content[_ngcontent-%COMP%]{min-height:calc(100vh - 76px);overflow-x:clip}@media(max-width:960px){.tv-toolbar-inner[_ngcontent-%COMP%]{padding:0 18px}.tv-sections[_ngcontent-%COMP%]{gap:14px}.tv-toolbar.mat-toolbar[_ngcontent-%COMP%]   .tv-nav-link.mat-mdc-button[_ngcontent-%COMP%]{padding:0 10px}.tv-toolbar.mat-toolbar[_ngcontent-%COMP%]   .tv-nav-cta.mat-mdc-unelevated-button[_ngcontent-%COMP%]{padding:0 16px}}@media(max-width:768px){.tv-toolbar.mat-toolbar[_ngcontent-%COMP%]{height:64px}.tv-global-progress[_ngcontent-%COMP%]{top:64px}.tv-main-content[_ngcontent-%COMP%]{min-height:calc(100vh - 64px)}.tv-toolbar-inner[_ngcontent-%COMP%]{padding:0 12px 0 8px;gap:6px}.tv-brand[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:28px}.tv-staff-badge[_ngcontent-%COMP%]{padding:4px 8px;font-size:.72rem}}@media(max-width:600px){.tv-brand[_ngcontent-%COMP%]{font-size:1.26rem;gap:7px}.tv-staff-name[_ngcontent-%COMP%]{max-width:140px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tv-toolbar.mat-toolbar[_ngcontent-%COMP%]   .tv-nav-cta-compact.mat-mdc-unelevated-button[_ngcontent-%COMP%]{height:34px;padding:0 12px;font-size:.86rem}.tv-logout-btn[_ngcontent-%COMP%]{min-width:40px;padding:0 8px}.tv-logout-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{margin:0}}@media(max-width:390px){.tv-brand[_ngcontent-%COMP%]{font-size:1.15rem}.tv-staff-name[_ngcontent-%COMP%]{max-width:110px}}"],changeDetection:0})};ee(Ct,Je).catch(e=>console.error(e));
