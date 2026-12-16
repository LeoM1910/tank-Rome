import{E as X,at as It,_ as yr,B as U,S as ta,X as xr,au as pr,ai as Me,Q,av as _n,n as m,e as it,aw as Qe,ax as jt,ay as Mr,ar as Rt,az as Pn,U as Ve,aA as Ke,aB as gr,R as ea,am as na,aC as oa,T as lt,P as at,aD as dn,ap as he,aq as Xn,L as fo,aE as wr,aF as vr,p as yn,aG as sa,aH as br,O as Po,aI as Do,aJ as Ir,d as Tr,c as Ar,aa,ab as Ro,J as os,aK as ss,aL as ho,aM as In,ac as Er,V as No,K as Cr,M as ra,N as zr,aN as uo,aO as Sr,aP as eo,H as _r,aQ as ko,aR as la,aS as Dn,ak as Pr,al as Yn,aT as ca,aU as Rn,aV as yo,v as xo,q as as,t as po,x as Dr,aW as rs,z as Rr,aX as ls,aY as cs,I as is,F as Nr,G as fs,aZ as hs,a_ as us,a$ as kr,b0 as Wr,b1 as ds,b2 as ys,b3 as Or,b4 as xs,b5 as Mo,b6 as ia,b7 as zn,ag as Ur,b8 as no,b9 as oo,ba as Br,bb as Lr,bc as ps}from"./index-DLyd1RIb.js";function xn(e){let t=2166136261;for(let n=0;n<e.length;n+=1)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function fa(e){return{s:e>>>0||2654435769}}function Jt(e){e.s=e.s+1831565813>>>0;let t=e.s;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Mt(e,t){return Math.floor(Jt(e)*t)}function ha(e,t){return xn(`tank-turmoil:${e}:${t}`)}function ua(e,t){const{cols:n,rows:o}=yr(e),a=fa(t),s=new Uint8Array((n+1)*o).fill(1),r=new Uint8Array(n*(o+1)).fill(1),l=(u,p)=>u*o+p,i=(u,p)=>p*n+u,c=new Uint8Array(n*o),h=Mt(a,n*o);c[h]=1;const d=[h];for(;d.length>0;){const u=d[d.length-1],p=u%n,y=(u-p)/n,M=[];if(y>0&&!c[u-n]&&M.push(0),p<n-1&&!c[u+1]&&M.push(1),y<o-1&&!c[u+n]&&M.push(2),p>0&&!c[u-1]&&M.push(3),M.length===0){d.pop();continue}const g=M[Mt(a,M.length)];g===0?(r[i(p,y)]=0,c[u-n]=1,d.push(u-n)):g===1?(s[l(p+1,y)]=0,c[u+1]=1,d.push(u+1)):g===2?(r[i(p,y+1)]=0,c[u+n]=1,d.push(u+n)):(s[l(p,y)]=0,c[u-1]=1,d.push(u-1))}const f=(u,p)=>{const y=[];return s[l(u,p)]===0&&y.push(0),s[l(u+1,p)]===0&&y.push(1),r[i(u,p)]===0&&y.push(2),r[i(u,p+1)]===0&&y.push(3),y};for(let u=0;u<o;u+=1)for(let p=0;p<n;p+=1){if(f(p,u).length!==1||Jt(a)>.85)continue;const M=[];if(u>0&&s[l(p,u)]===1&&M.push(0),p<n-1&&s[l(p+1,u)]===1&&M.push(1),u>0&&r[i(p,u)]===1&&M.push(2),u<o-1&&r[i(p,u+1)]===1&&M.push(3),M.length===0)continue;const g=M[Mt(a,M.length)];g===0?s[l(p,u)]=0:g===1?s[l(p+1,u)]=0:g===2?r[i(p,u)]=0:r[i(p,u+1)]=0}for(let u=1;u<n;u+=1)for(let p=0;p<o;p+=1)s[l(u,p)]===1&&Jt(a)<.15&&(s[l(u,p)]=0);for(let u=1;u<o;u+=1)for(let p=0;p<n;p+=1)r[i(p,u)]===1&&Jt(a)<.15&&(r[i(p,u)]=0);const x={cols:n,rows:o,cell:X,width:n*X,height:o*X,vWalls:s,hWalls:r,boxes:new Float32Array(0)};return x.boxes=da(x),x}function da(e){const t=[],n=It/2;for(let o=0;o<=e.cols;o+=1)for(let a=0;a<e.rows;a+=1)e.vWalls[o*e.rows+a]!==0&&t.push(o*X-n,a*X,It,X);for(let o=0;o<=e.rows;o+=1)for(let a=0;a<e.cols;a+=1)e.hWalls[o*e.cols+a]!==0&&t.push(a*X,o*X-n,X,It);return Float32Array.from(t)}function mr(e){e.boxes=da(e)}function Pe(e,t){return t.orientation===0?e.vWalls[t.x*e.rows+t.y]!==0:e.hWalls[t.y*e.cols+t.x]!==0}function Qn(e,t){return t.orientation===0?t.x>0&&t.x<e.cols&&t.y>=0&&t.y<e.rows:t.y>0&&t.y<e.rows&&t.x>=0&&t.x<e.cols}function ya(e,t,n){Qn(e,t)&&(t.orientation===0?e.vWalls[t.x*e.rows+t.y]=n?1:0:e.hWalls[t.y*e.cols+t.x]=n?1:0,mr(e))}function Ms(e,t,n,o=0){let a=null,s=1/0;const r=It/2,l=i=>{if(!Qn(e,i)||!Pe(e,i))return;const c=ge(e,i),h=Math.max(c.bx,Math.min(t,c.bx+c.bw)),d=Math.max(c.by,Math.min(n,c.by+c.bh));if(Math.hypot(t-h,n-d)>o+r)return;const x=Math.hypot(t-c.cx,n-c.cy);x<s&&(s=x,a=i)};for(let i=1;i<e.cols;i+=1)for(let c=0;c<e.rows;c+=1)l({orientation:0,x:i,y:c});for(let i=1;i<e.rows;i+=1)for(let c=0;c<e.cols;c+=1)l({orientation:1,x:c,y:i});return a}function ge(e,t){const n=It/2;if(t.orientation===0){const r=t.x*X,l=t.y*X,i=l+X;return{x1:r,y1:l,x2:r,y2:i,cx:r,cy:(l+i)/2,bx:r-n,by:l,bw:It,bh:X}}const o=t.y*X,a=t.x*X,s=a+X;return{x1:a,y1:o,x2:s,y2:o,cx:(a+s)/2,cy:o,bx:a,by:o-n,bw:X,bh:It}}function Fr(e,t,n,o,a=X+It){const s=Math.cos(o),r=Math.sin(o),l=Math.abs(s)>=Math.abs(r),i=[],c=1e-4;if(Math.abs(s)>c)for(let h=1;h<e.cols;h+=1){const d=(h*X-t)/s;if(d<c||d>a)continue;const f=n+r*d;if(f<-c||f>e.height+c)continue;const x=Math.max(0,Math.min(e.rows-1,Math.floor(f/X)));i.push({wall:{orientation:0,x:h,y:x},t:d,preferred:l})}if(Math.abs(r)>c)for(let h=1;h<e.rows;h+=1){const d=(h*X-n)/r;if(d<c||d>a)continue;const f=t+s*d;if(f<-c||f>e.width+c)continue;const x=Math.max(0,Math.min(e.cols-1,Math.floor(f/X)));i.push({wall:{orientation:1,x,y:h},t:d,preferred:!l})}return i.sort((h,d)=>Math.abs(h.t-d.t)>.01?h.t-d.t:h.preferred!==d.preferred?h.preferred?-1:1:h.wall.orientation-d.wall.orientation),i[0]?.wall??null}const je=U+4,gs=new WeakMap;function xa(e,t,n,o){if(o>je||o<0||!(t>=0&&t<=e.width&&n>=0&&n<=e.height))return;let a=gs.get(e);if(a?.boxes!==e.boxes){const l=Math.floor(e.width/X)+1,i=Math.floor(e.height/X)+1,c=new Array(l*i),h=e.boxes;for(let d=0;d<h.length;d+=4){const f=Math.max(0,Math.floor((h[d]-je)/X)),x=Math.min(l-1,Math.floor((h[d]+h[d+2]+je)/X)),u=Math.max(0,Math.floor((h[d+1]-je)/X)),p=Math.min(i-1,Math.floor((h[d+1]+h[d+3]+je)/X));for(let y=u;y<=p;y++)for(let M=f;M<=x;M++)(c[y*l+M]??=[]).push(d)}a={boxes:h,index:{stride:l,cells:c}},gs.set(e,a)}const{stride:s,cells:r}=a.index;return r[Math.floor(n/X)*s+Math.floor(t/X)]??$r}const $r=[];function B(e,t,n,o){const a=e.boxes,s=a.length>=32?xa(e,t,n,o):void 0,r=s?.length??a.length/4,l=o*o;for(let i=0;i<r;i++){const c=s?s[i]:i*4,h=a[c],d=a[c+1],f=a[c+2],x=a[c+3],u=t<h?h:t>h+f?h+f:t,p=n<d?d:n>d+x?d+x:n,y=t-u,M=n-p;if(y*y+M*M<l)return!0}return!1}function Hr(e,t,n,o){const a=e.boxes,s=o+.5,r=o+It/2,l=o*2+It,i=[t],c=[n];for(let p=0;p<a.length;p+=4){const y=a[p],M=a[p+1],g=a[p+2],w=a[p+3],I=t<y?y-t:t>y+g?t-y-g:0,A=n<M?M-n:n>M+w?n-M-w:0;I>l||A>l||(i.push(y-s,y+g+s),c.push(M-s,M+w+s))}let h=t,d=n,f=1/0;const x=e.width-r,u=e.height-r;for(let p=0;p<i.length;p+=1){const y=i[p];if(!(y<r||y>x))for(let M=0;M<c.length;M+=1){const g=c[M];if(g<r||g>u)continue;const w=y-t,I=g-n,A=w*w+I*I;A<1e-9||A>=f||B(e,y,g,o)||(f=A,h=y,d=g)}}return f<1/0?{x:h,y:d}:null}function an(e,t,n,o,a=2.5){let s=t,r=n,l=!1;const i=e.boxes;for(let c=0;c<4;c+=1){let h=0,d=0,f=0,x=!1;const u=i.length>=32?xa(e,s,r,o):void 0,p=u?.length??i.length/4;for(let g=0;g<p;g++){const w=u?u[g]:g*4,I=i[w],A=i[w+1],T=i[w+2],O=i[w+3],H=s<I?I:s>I+T?I+T:s,C=r<A?A:r>A+O?A+O:r,E=s-H,D=r-C,N=E*E+D*D;if(N>=o*o)continue;const v=Math.sqrt(N);if(v<1e-6){const b=s-I,_=I+T-s,S=r-A,P=A+O-r,R=Math.min(b,_,S,P);let z=0,k=0;R===b?z=-1:R===_?z=1:R===S?k=-1:k=1;const L=R+o;L>h&&(h=L,d=z,f=k,x=!0)}else{const b=o-v;b>h&&(h=b,d=E/v,f=D/v,x=!0)}}if(!x)break;const y=h+.5;if(B(e,s+d*y,r+f*y,o)){const g=Hr(e,s,r,o);if(g){const w=g.x-s,I=g.y-r,A=Math.hypot(w,I),T=Math.min(A,a);if(T>1e-6){s+=w/A*T,r+=I/A*T,l=!0;continue}}}const M=Math.min(y,a);s+=d*M,r+=f*M,l=!0}return{x:s,y:r,hit:l}}function Gr(e,t,n,o,a,s){const l=Math.hypot(o,a)||1,i=o/l,c=a/l;for(let h=4;h<=s;h+=4){const d=t+i*h,f=n+c*h;if(d<0||f<0||d>e.width||f>e.height)return{x:d,y:f,hit:!0,dist:h};if(B(e,d,f,1))return{x:d,y:f,hit:!0,dist:h}}return{x:t+i*s,y:n+c*s,hit:!1,dist:s}}function pt(e,t,n,o,a){const s=Math.hypot(o-t,a-n);if(s<1)return!0;const r=Gr(e,t,n,o-t,a-n,s);return!r.hit||r.dist>=s-2}function mt(e,t,n){return{x:t*X+X/2,y:n*X+X/2}}function Vn(e,t,n){const o=[];return e.vWalls[t*e.rows+n]===0&&o.push({x:-1,y:0}),e.vWalls[(t+1)*e.rows+n]===0&&o.push({x:1,y:0}),e.hWalls[n*e.cols+t]===0&&o.push({x:0,y:-1}),e.hWalls[(n+1)*e.cols+t]===0&&o.push({x:0,y:1}),o.length===0?[{x:0,y:0}]:o}function Nn(e,t){const n=t%e.cols,o=(t-n)/e.cols;let a=0;return e.vWalls[n*e.rows+o]===0&&(a+=1),e.vWalls[(n+1)*e.rows+o]===0&&(a+=1),e.hWalls[o*e.cols+n]===0&&(a+=1),e.hWalls[(o+1)*e.cols+n]===0&&(a+=1),a}function pa(e,t,n){if(n.filter(l=>l===0||l===1).length!==n.length)return Wo(e,t,n.length);const a=(l,i)=>{let c=[];for(let f=0;f<e.cols*e.rows;f+=1){const u=(f%e.cols+.5)*X;(l===0?u>=e.width/2:u<e.width/2)||Nn(e,f)<2||c.push(f)}if(c.length<i){c=[];for(let f=0;f<e.cols*e.rows;f+=1){const u=(f%e.cols+.5)*X;(l===0?u>=e.width/2:u<e.width/2)||c.push(f)}}const h=[];let d=c[Mt(t,Math.max(1,c.length))]??0;for(let f=0;f<40&&Nn(e,d)<3&&c.length>0;f+=1)d=c[Mt(t,c.length)];for(h.push(d);h.length<Math.min(i,c.length);){let f=-1,x=-1;for(const u of c){if(h.includes(u))continue;const p=u%e.cols,y=(u-p)/e.cols;let M=1/0;for(const g of h){const w=g%e.cols,I=(g-w)/e.cols;M=Math.min(M,Math.hypot(p-w,y-I))}M>x&&(x=M,f=u)}if(f<0)break;h.push(f)}return h},s={0:a(0,n.filter(l=>l===0).length),1:a(1,n.filter(l=>l===1).length)},r={0:0,1:0};return n.map(l=>{const i=l??0,c=s[i][r[i]]??0;r[i]+=1;const h=c%e.cols,d=(c-h)/e.cols,f=mt(e,h,d);return{x:f.x,y:f.y,angle:0}})}function Wo(e,t,n){const o=e.cols*e.rows;let a=Mt(t,o);for(let r=0;r<40&&Nn(e,a)<3;r+=1)a=Mt(t,o);const s=[a];for(;s.length<Math.min(n,o);){let r=-1,l=-1;for(let i=0;i<o;i+=1){if(s.includes(i)||Nn(e,i)<2)continue;const c=i%e.cols,h=(i-c)/e.cols;let d=1/0;for(const f of s){const x=f%e.cols,u=(f-x)/e.cols;d=Math.min(d,Math.hypot(c-x,h-u))}d>l&&(l=d,r=i)}s.push(r)}return s.map((r,l)=>{const i=r%e.cols,c=(r-i)/e.cols,h=mt(e,i,c);return{x:h.x,y:h.y,angle:l*Math.PI*2/Math.max(1,n)}})}function Kr(e,t,n,o){for(let s=0;s<60;s+=1){const r=Mt(t,e.cols),l=Mt(t,e.rows),i=mt(e,r,l);if(B(e,i.x,i.y,U))continue;let c=!0;for(const h of n)if(Math.hypot(h.x-i.x,h.y-i.y)<o){c=!1;break}if(c)return i}return mt(e,Mt(t,e.cols),Mt(t,e.rows))}function me(e){return`${e.orientation}:${e.x}:${e.y}`}function ws(e,t){return`${Math.round(e*1e3)}:${Math.round(t*1e3)}`}function kn(e,t){const n=ge(e,t);return[ws(n.x1,n.y1),ws(n.x2,n.y2)]}function Xr(e){const t=[];for(let n=1;n<e.cols;n+=1)for(let o=0;o<e.rows;o+=1){const a={orientation:0,x:n,y:o};Pe(e,a)&&t.push(a)}for(let n=1;n<e.rows;n+=1)for(let o=0;o<e.cols;o+=1){const a={orientation:1,x:o,y:n};Pe(e,a)&&t.push(a)}return t}function Wn(e,t){const n=Xr(e),o=new Map;for(const i of n)for(const c of kn(e,i)){const h=o.get(c)??[];h.push(i),o.set(c,h)}const a=new Set(n.map(me)),s=t.filter(i=>a.has(me(i))&&Qn(e,i)).map(i=>({...i})),r=new Set,l=[];for(;s.length>0;){const i=s.shift(),c=me(i);if(!r.has(c)){r.add(c),l.push(i);for(const h of kn(e,i))for(const d of o.get(h)??[])r.has(me(d))||s.push(d)}}return l}function Yr(e,t){const n=new Map(t.map(a=>[me(a),a])),o=[];for(;n.size>0;){const a=n.entries().next().value,s=Wn(e,[a[1]]);for(const r of s)n.delete(me(r));s.length>0&&o.push(s)}return o}function Ma(e,t,n){const o=new Set(kn(e,t));return kn(e,n).some(a=>o.has(a))}function Oo(e,t,n){return t.taken||t.fall>0?!1:t.weapon==="shield"?e.shield<ta:n[t.weapon]>=n[e.weapon]}function Uo(e,t,n,o){const a=Math.cos(o),s=Math.sin(o),r=[];a>1e-5&&r.push((e.width-t)/a),a<-1e-5&&r.push(-t/a),s>1e-5&&r.push((e.height-n)/s),s<-1e-5&&r.push(-n/s);const l=Math.min(...r.filter(i=>i>=0));return{x:t+a*l,y:n+s*l}}function Hi(e,t,n,o,a){const s=Uo(e,t,n,o),r=Math.max(0,Math.min(1,a));return{x:t+(s.x-t)*r,y:n+(s.y-n)*r}}function ga(e,t,n,o,a=16,s=(r,l)=>B(e,r,l,1)){let r=Math.cos(o),l=Math.sin(o),i=t,c=n,h=0;const d=[{x:i,y:c}],f=2,x=Math.ceil((e.width+e.height)*2/f);for(let u=0;u<x;u+=1){const p=i+r*f,y=c+l*f;if(p<0||y<0||p>e.width||y>e.height){d.push({x:Math.max(0,Math.min(e.width,p)),y:Math.max(0,Math.min(e.height,y))});break}const M=s(p,c),g=s(i,y);if(!M&&!g){i=p,c=y;continue}if(M&&g?(r=-r,l=-l):M?r=-r:l=-l,d.push({x:i,y:c}),h+=1,h>=a||(i+=r*1.5,c+=l*1.5,i<0||c<0||i>e.width||c>e.height||s(i,c)))break}return d.length===1&&d.push({x:i,y:c}),d}function pn(e,t,n,o,a){const s=ga(e,t,n,o,xr,a);return Vr(s,Qr(s)*pr)}function Qr(e){let t=0;for(let n=1;n<e.length;n+=1)t+=Math.hypot(e[n].x-e[n-1].x,e[n].y-e[n-1].y);return t}function Vr(e,t){if(e.length===0)return[];if(e.length===1||t<=0)return[{...e[0]}];const n=[{...e[0]}];let o=t;for(let a=1;a<e.length;a+=1){const s=e[a-1],r=e[a],l=Math.hypot(r.x-s.x,r.y-s.y);if(l<=1e-6)continue;if(o>=l){n.push({...r}),o-=l;continue}const i=o/l;n.push({x:s.x+(r.x-s.x)*i,y:s.y+(r.y-s.y)*i});break}return n}function Ne(e,t,n,o,a,s,r){const l=a-n,i=s-o,c=l*l+i*i;if(c<1e-4)return Math.hypot(e-n,t-o)<=r;const h=Math.max(0,Math.min(1,((e-n)*l+(t-o)*i)/c));return Math.hypot(e-(n+l*h),t-(o+i*h))<=r}function Ft(e,t,n,o){for(let a=1;a<e.length;a+=1)if(Ne(t,n,e[a-1].x,e[a-1].y,e[a].x,e[a].y,o))return!0;return!1}function Bo(e,t,n,o){let a=!1;for(let s=1;s<e.length;s+=1){const r=e[s-1],l=e[s];if(!a){if(Math.hypot(r.x-t,r.y-n)<=o)continue;a=!0}if(Ne(t,n,r.x,r.y,l.x,l.y,o))return!0}return!1}function We(e,t,n){return e.mode==="coop"&&t.team!==null&&t.team===n.team}function G(e,t,n){if(e.mode!=="coop"||t<0||n<0)return!1;if(t===n)return!0;const o=e.tanks[t],a=e.tanks[n];return!!(o&&a&&We(e,o,a))}function be(e,t,n){return n.slot!==t.slot&&!We(e,t,n)}function Mn(e,t,n){return t!==n&&!G(e,t,n)}function V(e,t,n,o){if(t<0)return!1;const a=e.tanks[t];if(!a)return!1;for(const s of e.smokes){if(s.dead)continue;const r=e.tanks[s.owner];if(s.owner!==t&&!(a.team!==null&&r?.team===a.team)&&(Math.hypot(a.x-s.x,a.y-s.y)<=s.radius||Math.hypot(n-s.x,o-s.y)<=s.radius))return!0}return!1}function et(e,t,n){return n.cloak<=0&&!n.turretCloaked&&be(e,t,n)&&!V(e,t.slot,n.x,n.y)}function qn(e,t){const n=e.tanks.filter(r=>r.alive&&et(e,t,r));if(n.length===0)return null;if(e.mode!=="coop"){let r=null,l=1/0;for(const i of n){const c=Math.hypot(i.x-t.x,i.y-t.y);c<l&&(r=i,l=c)}return r}const o=e.tanks.filter(r=>r.alive&&r.team===t.team),a=o.reduce((r,l)=>r+l.x,0)/Math.max(1,o.length),s=o.reduce((r,l)=>r+l.y,0)/Math.max(1,o.length);return n.slice().sort((r,l)=>{const i=r.shield,c=l.shield;if(i!==c)return i-c;const h=Math.hypot(r.x-a,r.y-s),d=Math.hypot(l.x-a,l.y-s);return Math.abs(h-d)>.001?h-d:r.slot-l.slot})[0]??null}const qr=60,Z=1/qr,Ut=80,ht=14;function vs(e,t=0,n=0){const a=Math.max(0,Math.min(5,Number.isFinite(n)?n:0))*Math.max(0,t);return Math.min(Math.hypot(e.width,e.height),120+a)}const Ye=130,Zr=90,kt=3.8,pe=3.5,jr=.35,Jr=2,wa=.5,tl=36,el=tl,go=.8,nl=120,wo=264,ol=86400,Lo=320,ee={shell:{id:"shell",name:"普通弹",cooldown:.45,speed:128,life:3.5,count:1,spread:0,ammo:-1,homingTurn:0,rate:0,color:"#ffffff",desc:"无限弹药，撞墙反弹"},fragment:{id:"fragment",name:"散弹",cooldown:1.2,speed:112,life:7,count:10,spread:Math.PI*2/3,ammo:2,homingTurn:0,rate:0,color:"#ffd166",desc:"一次三发扇形，压住走廊"},homing:{id:"homing",name:"跟踪导弹",cooldown:1.5,speed:128,life:10,count:1,spread:0,ammo:1,homingTurn:8,trackSpeed:156,rate:0,color:"#ff7ad9",desc:"先弹墙 2 秒，再按迷宫最短路径追踪最近坦克"},gatling:{id:"gatling",name:"加特林",cooldown:1/12,speed:136,life:7,count:1,spread:.03,ammo:10,homingTurn:0,rate:12,color:"#ffa14a",desc:"10 发按住连发，散布越来越大，会过热"},laser:{id:"laser",name:"激光",cooldown:2,speed:0,life:0,count:1,spread:0,ammo:1,homingTurn:0,warmup:wa,rate:0,color:"#100de5",desc:"单发贯穿全屏，武器在手时始终显示半程瞄准线"},sray:{id:"sray",name:"S射线",cooldown:1.8,speed:0,life:0,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#28e7ff",desc:"瞬间多次反射，命中路径上的所有坦克"},split:{id:"split",name:"爆裂弹",cooldown:1.5,speed:128,life:7,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#ffae42",desc:"单发爆裂榴弹，再按开火提前引爆，向四周抛出碎片"},ricochet:{id:"ricochet",name:"反弹弹",cooldown:1,speed:Lo,life:ol,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#ff63d7",desc:"出膛即最高速，碰墙不再加速；命中坦克前不会消失"},shield:{id:"shield",name:"护盾",cooldown:0,speed:0,life:0,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#6fe9ff",desc:"拾取叠加一层护盾，最多 5 层，每层抵挡一次伤害"},mine:{id:"mine",name:"地雷",cooldown:.65,speed:0,life:0,count:1,spread:0,ammo:3,homingTurn:0,rate:0,color:"#ff7b5c",desc:"在车后布雷，布防后被坦克碰触才会爆炸"},invisibility:{id:"invisibility",name:"隐身",cooldown:0,speed:0,life:0,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#b58cff",desc:"按开火进入 5 秒隐身，期间可继续射击"},frost:{id:"frost",name:"霜降",cooldown:0,speed:0,life:0,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#8fe8ff",desc:"按开火令所有敌方坦克减速 50%，持续 3 秒，最多累计 9 秒"},freeze:{id:"freeze",name:"冰封",cooldown:0,speed:0,life:0,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#4d7dff",desc:"按开火冰封所有敌方坦克 1 秒，最多累计 3 秒"},sprint:{id:"sprint",name:"疾跑",cooldown:0,speed:0,life:0,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#7dff9b",desc:"按开火获得 3 秒 150% 移速，最多累计 9 秒"},blink:{id:"blink",name:"闪现",cooldown:0,speed:0,life:0,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#d49bff",desc:"按开火沿朝向瞬移 120px，并自动修正到最近安全落点"},smoke:{id:"smoke",name:"烟雾弹",cooldown:0,speed:0,life:0,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#c7d0d6",desc:"原地释放大型烟雾，遮挡敌方视野"},collapse:{id:"collapse",name:"坍缩",cooldown:0,speed:0,life:0,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#8f7cff",desc:"缩小坦克体积，持续 7.5 秒"},remoteMissile:{id:"remoteMissile",name:"遥控导弹",cooldown:1,speed:128,life:10.5,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#ff7043",desc:"遥控导弹飞行，期间坦克不能移动"},turret:{id:"turret",name:"炮台",cooldown:.8,speed:0,life:0,count:1,spread:0,ammo:2,homingTurn:0,rate:0,color:"#59c7ff",desc:"在身后放置自动炮台"},nuke:{id:"nuke",name:"核弹",cooldown:1,speed:128,life:7,count:1,spread:0,ammo:2,homingTurn:0,rate:0,color:"#d8ff4f",desc:"撞墙反弹并撞掉敌方弹丸的重型弹"},trueDamage:{id:"trueDamage",name:"真伤弹",cooldown:.45,speed:128,life:7,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#111318",desc:"无视护盾击杀坦克，并直接摧毁敌方炮台"},expansion:{id:"expansion",name:"膨胀",cooldown:0,speed:0,life:0,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#ff9f43",desc:"令敌方坦克体积变大 7.5 秒"},demolition:{id:"demolition",name:"爆破",cooldown:0,speed:0,life:0,count:1,spread:0,ammo:2,homingTurn:0,rate:0,color:"#ff6b4a",desc:"爆破前方一格墙段，共两发"},fortify:{id:"fortify",name:"修筑",cooldown:0,speed:0,life:0,count:1,spread:0,ammo:2,homingTurn:0,rate:0,color:"#65d9b3",desc:"修筑前方一格墙体，共两发"},firePool:{id:"firePool",name:"火池",cooldown:2,speed:90,life:30,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#ff6b35",desc:"向前推进的火池，不伤害自己与队友，范围内敌人每 2 秒受击"},electricArc:{id:"electricArc",name:"电弧",cooldown:1,speed:0,life:0,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#9ff6ff",desc:"沿连通内部墙体放电，贴墙敌人每 2 秒受击"},puppet:{id:"puppet",name:"傀儡",cooldown:.35,speed:0,life:0,count:1,spread:0,ammo:2,homingTurn:0,rate:0,color:"#d8b36a",desc:"召唤简易傀儡，自动追击最近敌方坦克或炮台"}},bs=1.2,Kt={THINK_INTERVAL:.3,INTERCEPT_ITERS:3,BANK_SCAN:72,BANK_MAX_FLIGHT:1.5,DODGE_WINDOW:1.2,CONF_K:{shell:15,fragment:6,homing:999,gatling:12,laser:999,sray:999,split:8,ricochet:999,shield:999,mine:999,invisibility:999,frost:999,freeze:999,sprint:999,blink:999,smoke:999,collapse:999,remoteMissile:999,turret:999,nuke:999,trueDamage:999,expansion:999,demolition:999,fortify:999,firePool:999,electricArc:999,puppet:999},RANGE:{shell:250,fragment:190,homing:320,gatling:230,laser:420,sray:320,split:240,ricochet:360,shield:240,mine:160,invisibility:0,frost:360,freeze:300,sprint:240,blink:180,smoke:0,collapse:0,remoteMissile:360,turret:300,nuke:320,trueDamage:280,expansion:0,demolition:0,fortify:0,firePool:280,electricArc:260,puppet:120}};function bt(e,t,n){return e<t?t:e>n?n:e}function rt(e,t){let n=e-t;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n}function sl(){return{kind:"awakened",path:[],pathAt:-1,aimX:0,aimY:0,think:0,bankAngle:null,bankFlight:0,lastX:0,lastY:0,stuckTicks:0,detourUntil:-1,detourDir:0,lastDodgeDir:0,threats:[],stuck:0,dodgeUntil:0,dodgeSide:1,reverseUntil:0,targetSlot:-1,goalKind:"enemy"}}function so(e,t,n){const{maze:o}=e,a=Math.min(o.cols-1,Math.max(0,Math.floor(t/Ut)));return Math.min(o.rows-1,Math.max(0,Math.floor(n/Ut)))*o.cols+a}function va(e,t){const{maze:n}=e,o=t%n.cols,a=(t-o)/n.cols,s=[];return o>0&&n.vWalls[o*n.rows+a]===0&&s.push(t-1),o<n.cols-1&&n.vWalls[(o+1)*n.rows+a]===0&&s.push(t+1),a>0&&n.hWalls[a*n.cols+o]===0&&s.push(t-n.cols),a<n.rows-1&&n.hWalls[(a+1)*n.cols+o]===0&&s.push(t+n.cols),s}function Fe(e,t,n,o,a,s){const r=Math.hypot(o-t,a-n),l=Math.max(1,Math.ceil(r/8)),i=gt(e);for(let c=1;c<=l;c+=1){const h=c/l,d=t+(o-t)*h,f=n+(a-n)*h;if(Xt(e,i,d,f,s))return!1}return!0}const Is=new WeakMap;function gt(e){const t=Is.get(e);if(t)return t;const n=new Map,o=e.boxes;for(let s=0;s<o.length;s+=4){const r=o[s],l=o[s+1],i=o[s+2],c=o[s+3],h=Math.max(0,Math.floor(r/Ut)),d=Math.floor((r+i)/Ut),f=Math.max(0,Math.floor(l/Ut)),x=Math.floor((l+c)/Ut);for(let u=h;u<=d;u+=1)for(let p=f;p<=x;p+=1){const y=u*1e4+p;let M=n.get(y);M||(M=[],n.set(y,M)),M.push(s)}}const a={cells:n};return Is.set(e,a),a}function Xt(e,t,n,o,a){if(n>=0&&n<=e.width&&o>=0&&o<=e.height)return B(e,n,o,a);const s=e.boxes,r=Math.max(0,Math.floor((n-a)/Ut)),l=Math.floor((n+a)/Ut),i=Math.max(0,Math.floor((o-a)/Ut)),c=Math.floor((o+a)/Ut);for(let h=r;h<=l;h+=1)for(let d=i;d<=c;d+=1){const f=t.cells.get(h*1e4+d);if(f)for(const x of f){const u=s[x],p=s[x+1],y=s[x+2],M=s[x+3],g=n<u?u:n>u+y?u+y:n,w=o<p?p:o>p+M?p+M:o,I=n-g,A=o-w;if(I*I+A*A<a*a)return!0}}return!1}function Wt(e,t,n,o,a,s){const r=Math.hypot(a-n,s-o);if(r<1)return!0;const l=4,i=(a-n)/r,c=(s-o)/r;for(let h=l;h<=r;h+=l){const d=n+i*h,f=o+c*h;if(d<0||f<0||d>e.width||f>e.height||Xt(e,t,d,f,1))return!1}return!0}function On(e,t){const n=[];for(const o of e.tanks)!o.alive||!et(e,t,o)||n.push({x:o.x,y:o.y,vx:Math.cos(o.angle)*o.speed,vy:Math.sin(o.angle)*o.speed,slot:o.slot});return n}function al(e,t,n,o){let a=Math.hypot(n.x-e,n.y-t)/o;for(let s=0;s<Kt.INTERCEPT_ITERS;s+=1){const r=n.x+n.vx*a,l=n.y+n.vy*a;a=Math.hypot(r-e,l-t)/o}return{x:n.x+n.vx*a,y:n.y+n.vy*a,t:a}}function Ts(e,t,n){let o=t.angle+Math.PI,a=-1/0;for(let s=0;s<9;s+=1){const r=t.angle+(s-4)*(Math.PI*2/9);let l=0;for(let c=6;c<=60;c+=6){const h=t.x+Math.cos(r)*c,d=t.y+Math.sin(r)*c;if(B(e.maze,h,d,ht+1))break;l=c}let i=l;if(n){const c=Math.atan2(t.y-n.y,t.x-n.x);i+=(1-Math.abs(rt(r,c))/Math.PI)*8}i>a&&(a=i,o=r)}return o}function rl(e,t,n){if(t.cloak>0||!be(e,t,n))return!1;const o=Math.cos(t.angle),a=Math.sin(t.angle),s=n.x-t.x,r=n.y-t.y,l=s*o+r*a;if(l<=0||l>560||Math.abs(s*a-r*o)>ht+10)return!1;if(l<180)return!0;const c=gt(e.maze);return Wt(e.maze,c,t.x,t.y,n.x,n.y)}const As=new WeakMap;function mo(e,t){const{maze:n}=e,{x:o,y:a,angle:s}=t,r=As.get(t);if(r&&r.maze===n&&r.x===o&&r.y===a&&r.angle===s)return r.points;const l=o+Math.cos(s)*(U+4),i=a+Math.sin(s)*(U+4),c=B(n,l,i,Q),h=gt(n),d=pn(n,c?o:l,c?a:i,s,(f,x)=>Xt(n,h,f,x,1));return As.set(t,{maze:n,x:o,y:a,angle:s,points:d}),d}function Fo(e,t,n,o){const a=_n+U;for(const s of e.tanks){if(!s.alive||s.slot===n.slot||G(e,t.owner,s.slot)||s.cloak>0&&be(e,n,s))continue;const r=Math.cos(s.angle)*s.speed,l=Math.sin(s.angle)*s.speed,i=t.x-s.x,c=t.y-s.y,h=Math.min(o,Math.max(t.arm,(i*r+c*l)/(r*r+l*l||1))),d=s.x+r*h,f=s.y+l*h;if(Math.hypot(t.x-d,t.y-f)<=a&&(Math.hypot(i,c)<=a||pt(e.maze,s.x,s.y,d,f)))return Me+U}return a}const Es=new WeakMap,xt=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y),we=(e,t)=>Math.atan2(t.y-e.y,t.x-e.x);function te(e,t,n){return Wt(e.maze,gt(e.maze),t.x,t.y,n.x,n.y)}function rn(e,t,n,o){const a=it[t.weapon];if(t.weapon==="split"&&t.ammo===0||t.ammo===0)return 1/0;const s=xt(t,n),r=Math.max(0,Math.abs(rt(we(t,n),t.angle))-.12);if(!t.isBot&&r>.25)return 1/0;let l=0;if(t.weapon==="laser")l=t.laserCharge||a.warmup||0;else if(t.weapon==="sray"){if(r>.35||!Ft(mo(e,t),n.x,n.y,U+Q))return 1/0}else{const i=a.speed*Qe(t.sprinting);if(i<=0||!te(e,t,n)||(l=Math.max(0,s-2*U)/i,l>=a.life))return 1/0}return Math.max(t.frozen,t.cool,t.overheat,o*.35,r/Rt)+l}function ll(e,t,n){if(!(t.frozen<=0&&t.cool<=.24&&t.shield>0)){for(const o of e.bullets){if(o.dead||o.life<=0||G(e,o.owner,t.slot)||V(e,t.slot,o.x,o.y))continue;const a=t.x-o.x,s=t.y-o.y,r=(a*o.vx+s*o.vy)/(o.vx**2+o.vy**2||1);if(r<=0||r>Math.min(.45,o.life)||Math.hypot(a-o.vx*r,s-o.vy*r)>U+Q)continue;const l=n.find(i=>i.slot===o.owner);if(l&&te(e,o,t))return l}return n.find(o=>xt(o,t)<210&&Math.abs(rt(we(o,t),o.angle))<.18&&rn(e,o,t,o.utilityQueue.length)<.95&&(t.frozen>0||t.cool>.24||t.speed<-20))}}function cl(e,t,n){if(t.utilityQueue.length||t.ammo===0||t.weapon!=="shell"&&t.weapon!=="gatling")return;const o=it[t.weapon].speed*Qe(t.sprinting);let a;for(const s of e.bullets){if(s.dead||G(e,s.owner,n.slot)||V(e,n.slot,s.x,s.y)||s.kind==="ricochet"||s.kind==="split"||s.kind==="homing")continue;const r=Math.cos(n.angle)*n.speed,l=Math.sin(n.angle)*n.speed,i=s.vx-r,c=s.vy-l,h=n.x-s.x,d=n.y-s.y,f=Math.hypot(i,c);if(f<=0)continue;const x=(h*i+d*c)/(f*f),u=Math.hypot(h-i*x,d-c*x),p=U+Q;if(u>p)continue;const y=x-Math.sqrt(p*p-u*u)/f;if(!(y<=.09||y>Math.min(.52,s.life,a?.deadline??1/0))&&te(e,s,{x:s.x+s.vx*y,y:s.y+s.vy*y}))for(let M=3*m;M<y-m;M+=m){const g={x:s.x+s.vx*M,y:s.y+s.vy*M},w=we(t,g),I=Math.abs(rt(w,t.angle))/Rt;if(Math.max(0,t.cool-m,t.overheat-m,I-m)+Math.max(0,xt(t,g)-U-4)/o<=M+m&&te(e,t,g)){a={bullet:s,angle:w,deadline:y};break}}}return a}function il(e,t,n,o){const{bullet:a,deadline:s}=n;if(a.dead||t.cool>m||t.overheat>m||t.fireHeld&&it[t.weapon].rate===0)return!1;const r=Math.cos(o),l=Math.sin(o),i={x:t.x+r*(U+4),y:t.y+l*(U+4)},c=te(e,t,i)?i:t,h=it[t.weapon].speed*Qe(t.sprinting),d=r*h-a.vx,f=l*h-a.vy,x=a.x-c.x,u=a.y-c.y,p=(x*d+u*f)/(d*d+f*f||1);if(p<0||p>=s-m||Math.hypot(x-d*p,u-f*p)>Q*1.7)return!1;const y={x:a.x+a.vx*p,y:a.y+a.vy*p};return te(e,c,y)&&te(e,a,y)}function Je(e,t,n,o){return t.utilityQueue.length>Number(o)||!t.isBot&&!t.fireHeld&&t.cool<=m&&t.laserCharge<=0?1/0:rn(e,t,n,0)+(o?m:0)}function fl(e,t,n,o){const a=we(o,n);if(Math.abs(rt(we(o,t),a))>.58)return;const s=Math.max(92,Math.min(168,xt(o,t)));let r,l=115;for(const i of[-1,1]){const c=a+i*.68,h={x:o.x+s*Math.cos(c),y:o.y+s*Math.sin(c)},d=xt(t,h);d<24||d>=l||xt(h,n)<54||h.x<U||h.y<U||h.x>e.maze.width-U||h.y>e.maze.height-U||!Fe(e.maze,t.x,t.y,h.x,h.y,U+1)||!te(e,h,o)||e.mines.some(f=>!f.dead&&!G(e,f.owner,t.slot)&&xt(f,h)<=U+Me)||(r=h,l=d)}return r}function hl(e,t,n,o){const a=new Set;for(const s of e.crates){if(s.taken||s.fall>0)continue;const r=t.filter(d=>!a.has(d.slot)&&d.frozen<=m&&xt(d,s)<215&&te(e,d,s)&&(d.isBot||xt(d,s)<45||d.speed>12&&Math.abs(rt(we(d,s),d.angle))<.5));if(r.length<2)continue;let l,i=1/0;const c=n.filter(d=>xt(d,s)<240&&te(e,d,s)).sort((d,f)=>xt(d,s)-xt(f,s))[0],h=c?xt(c,s):1/0;for(const d of r){const f=o.orders.get(d.slot);if(f&&f.role!=="engage")continue;const x=xt(d,s),u=x/Qe(d.sprinting)+(d.isBot?0:-60)+(Pn[d.weapon]>Pn[s.weapon]&&s.weapon!=="shield"?55:0);x<=h+45&&u<i&&(l=d,i=u)}if(l){if(o.crates.set(s.id,l.slot),a.add(l.slot),c){const d=r.filter(f=>f!==l&&o.orders.get(f.slot)?.role==="engage"&&rn(e,f,c,f.utilityQueue.length)<=1.2).sort((f,x)=>xt(f,c)-xt(x,c))[0];d&&ba(o,d,l,c)}}else h<1/0&&o.crates.set(s.id,-1)}}function ba(e,t,n,o){e.orders.set(t.slot,{target:o,role:"cover",partner:n.slot})}function $o(e,t){if(e.mode!=="coop"||t.team===null||t.aiKind!=="alpha")return;let n=Es.get(e);n||Es.set(e,n=new Map);const o=n.get(t.team);if(o?.tick===e.tick&&o.round===e.round)return o;const a=e.tanks.filter(f=>f.alive&&We(e,t,f));if(a.length<2)return;const s=a.filter(f=>f.isBot&&f.aiKind==="alpha"&&f.frozen<=m),r=e.tanks.filter(f=>f.alive&&et(e,t,f)),l={tick:e.tick,round:e.round,orders:new Map,crates:new Map,control:new Map};n.set(t.team,l);const i=new Map(a.map(f=>[f.slot,new Map(r.map(x=>[x.slot,rn(e,f,x,f.utilityQueue.length)]))])),c=(f,x)=>i.get(f.slot)?.get(x.slot)??1/0,h=e.players===4&&a.every(f=>f.isBot);for(const f of a)if(!(f.isBot||!s.length))for(const x of s){const u=cl(e,x,f);if(!u)continue;const p=r.find(y=>y.slot===u.bullet.owner)??null;l.orders.set(x.slot,{target:p,role:"cover",partner:f.slot,intercept:u});break}for(const f of a){const x=ll(e,f,r);if(!x)continue;const u=s.filter(p=>p!==f&&!l.orders.has(p.slot)&&c(p,x)<=1.15).sort((p,y)=>c(p,x)-c(y,x))[0];u&&ba(l,u,f,x)}if(h){let f,x=1/0;for(const u of r){if(u.frozen<.12)continue;const p=s.filter(M=>!l.orders.get(M.slot)?.intercept&&Je(e,M,u,!1)+.05<u.frozen);if(!p.length)continue;const y=Math.min(...p.map(M=>Je(e,M,u,!1)))+.27*u.shield;y<x&&(x=y,f=u)}if(f)for(const u of s)!l.orders.get(u.slot)?.intercept&&Je(e,u,f,!1)+.05<f.frozen&&l.orders.set(u.slot,{target:f,role:"finish"})}const d=new Map;for(const f of s){if(l.orders.has(f.slot))continue;let x=null,u=1/0;for(const p of r){const y=xt(f,p),M=c(f,p),g=a.filter(T=>T!==f&&xt(T,f)<340&&c(T,p)<1.65),w=d.get(p.slot)??[],I=a.length>2&&w.length>=2&&M>.6,A=(Number.isFinite(M)?M:2.1+y/260)+p.shield*.32-Math.min(2,g.length)*.39+(I?.85:0)-(o?.round===e.round&&o.orders.get(f.slot)?.target===p?.13:0);A<u&&(x=p,u=A)}if(l.orders.set(f.slot,{target:x,role:"engage"}),x){const p=d.get(x.slot)??[];p.push(f),d.set(x.slot,p)}}for(const f of r){const x=d.get(f.slot);if(!x?.length)continue;const p=a.filter(y=>c(y,f)<1.35&&(x.includes(y)||xt(y,f)<265&&Math.abs(rt(we(y,f),y.angle))<.38)).sort((y,M)=>c(y,f)-c(M,f))[0];if(p)for(const y of x){if(y===p||xt(y,p)>230||xt(y,f)>245)continue;const M=fl(e,y,p,f);if(M){l.orders.set(y.slot,{target:f,role:"crossfire",waypoint:M,partner:p.slot}),x.includes(p)&&l.orders.set(p.slot,{target:f,role:"pressure",partner:y.slot});break}}}if(hl(e,a,r,l),h){const f=o?.round===e.round?o.freezeChain:void 0;if(f&&f.until>=e.tick&&f.target.alive&&f.target.cloak<=0){const x=s.find(u=>u.slot===f.caster&&u.utilityQueue.length===1&&u.utilityQueue[0]==="freeze");if(x&&f.target.frozen>.2&&(l.freezeChain=f,x.utilityCooldown<=m&&Je(e,x,f.target,!0)<f.target.frozen+jt-.1))return l.control.set("freeze",x.slot),l}if(!l.freezeChain){const x=s.find(p=>p.utilityCooldown<=m&&p.utilityQueue.length===2&&p.utilityQueue.every(y=>y==="freeze")),u=x&&r.find(p=>p.frozen<=.2&&rn(e,x,p,0)+.35+m<2*jt-.22);if(x&&u)return l.freezeChain={caster:x.slot,target:u,until:e.tick+Mr},l.control.set("freeze",x.slot),l}}for(const f of["freeze","frost"]){const x=f==="freeze"?jt-.1:1.35,u=s.find(p=>p.utilityQueue[0]===f&&p.utilityCooldown<=m&&r.some(y=>y.frozen<=.2&&(f==="freeze"||y.frosted<=.7)&&(h&&f==="freeze"?a.some(M=>Je(e,M,y,M===p)<=x):a.some(M=>M!==p&&M.utilityQueue.length===0&&c(M,y)<=x))));if(u){l.control.set(f,u.slot);break}}return l}function vo(e,t){return $o(e,t)?.orders.get(t.slot)}function ul(e,t,n){const o=$o(e,t)?.crates.get(n.id);return o===void 0||o===t.slot}function dl(e,t,n){const o=$o(e,t);if(!o)return;const a=o.control.get(n);if(a!==void 0)return a===t.slot;if(o.control.size>0||e.tanks.some(r=>r.alive&&et(e,t,r)&&(r.frozen>.2||n==="frost"&&r.frosted>.7)))return!1;if(n==="freeze"&&e.players===4&&!e.tanks.some(r=>r.alive&&!r.isBot&&We(e,t,r)))return e.tanks.some(r=>r.alive&&et(e,t,r)&&r.laserCharge>0&&r.laserCharge<.25&&Math.abs(rt(r.angle,we(r,t)))<.12)}const bo=new WeakSet,Ho=new WeakMap;function ve(e){return e==="invisibility"||e==="frost"||e==="freeze"||e==="sprint"||e==="blink"||e==="smoke"||e==="collapse"||e==="expansion"||e==="demolition"||e==="fortify"||e==="electricArc"||e==="puppet"}function Go(e){return e==="frost"||e==="freeze"||e==="sprint"||e==="blink"||e==="smoke"||e==="collapse"||e==="expansion"||e==="demolition"||e==="fortify"||e==="electricArc"||e==="puppet"}function Ee(e,t){return Math.atan2(Math.sin(e-t),Math.cos(e-t))}function ae(e,t){return e.tanks.filter(n=>n.alive&&et(e,t,n))}function yl(e,t){let n=null;for(const o of ae(e,t)){const a=Math.hypot(o.x-t.x,o.y-t.y);(!n||a<n.distance)&&(n={enemy:o,distance:a})}return n}function $e(e,t,n){const o=Math.hypot(t.x-n.x,t.y-n.y);if(o>420)return!1;const a=Math.atan2(t.y-n.y,t.x-n.x),s=Math.atan2(U+Q,Math.max(1,o))+.035;return Math.abs(Ee(a,n.angle))>s?!1:n.weapon==="laser"||n.laserCharge>0||pt(e.maze,n.x,n.y,t.x,t.y)}function xl(e,t,n,o,a,s){const r=a-n,l=s-o,i=r*r+l*l;if(i<=1e-4)return Math.hypot(e-n,t-o);const c=Math.max(0,Math.min(1,((e-n)*r+(t-o)*l)/i));return Math.hypot(e-(n+r*c),t-(o+l*c))}function He(e,t,n={x:t.x,y:t.y}){const o=U+Q+2;for(const a of e.bullets){if(a.dead||a.life<=0||G(e,a.owner,t.slot)||V(e,t.slot,a.x,a.y))continue;let s=a.x,r=a.y,l=a.vx,i=a.vy;if(Math.hypot(n.x-s,n.y-r)<=o)return!0;const c=Math.ceil(.45/m);for(let h=0;h<c*m;h+=m){const d=s,f=r,x=s+l*m,u=r+i*m,p=B(e.maze,x,r,Q),y=B(e.maze,s,u,Q);if(p?l=-l:s=x,y?i=-i:r=u,xl(n.x,n.y,d,f,s,r)<=o)return!0}}return!1}function pl(e,t,n,o){const a=(x,u)=>{const p=Math.min(e.maze.cols-1,Math.max(0,Math.floor(x/e.maze.cell)));return Math.min(e.maze.rows-1,Math.max(0,Math.floor(u/e.maze.cell)))*e.maze.cols+p},s=a(t.x,t.y),r=a(n,o);if(s===r)return!0;const l=e.maze.cols*e.maze.rows,i=new Uint8Array(l),c=new Int32Array(l);let h=0,d=0;c[d]=s,d+=1,i[s]=1;const f=x=>{const u=x%e.maze.cols,p=(x-u)/e.maze.cols,y=M=>{M<0||M>=l||i[M]||(i[M]=1,c[d]=M,d+=1)};e.maze.vWalls[u*e.maze.rows+p]===0&&y(x-1),e.maze.vWalls[(u+1)*e.maze.rows+p]===0&&y(x+1),e.maze.hWalls[p*e.maze.cols+u]===0&&y(x-e.maze.cols),e.maze.hWalls[(p+1)*e.maze.cols+u]===0&&y(x+e.maze.cols)};for(;h<d;){const x=c[h];if(h+=1,x===r)return!0;f(x)}return!1}function Ml(e,t){const n=t.x+Math.cos(t.angle)*Ke,o=t.y+Math.sin(t.angle)*Ke,a=U+It/2,s=(c,h)=>{if(c<a||h<a||c>e.maze.width-a||h>e.maze.height-a||B(e.maze,c,h,U+.5))return!1;for(const d of e.tanks)if(!(!d.alive||!be(e,t,d))&&Math.hypot(c-d.x,h-d.y)<U*2+1)return!1;return!0};if(s(n,o))return{x:n,y:o};const r=8;for(let c=r;c<=Ke;c+=r)for(let h=0;h<16;h+=1){const d=h/16*Math.PI*2,f=n+Math.cos(d)*c,x=o+Math.sin(d)*c;if(s(f,x))return{x:f,y:x}}const l=[];for(let c=0;c<e.maze.rows;c+=1)for(let h=0;h<e.maze.cols;h+=1){const d=(h+.5)*e.maze.cell,f=(c+.5)*e.maze.cell;l.push({x:d,y:f,distance:Math.hypot(d-n,f-o)})}l.sort((c,h)=>c.distance-h.distance);const i=l.find(c=>s(c.x,c.y));return i?{x:i.x,y:i.y}:null}function gl(e){const t=e.ai;return!!(t&&(t.stuck>0||t.stuckTicks>0||t.path.length===0))}function wl(e,t,n,o){if(t.utilityQueue[0]===n&&(n==="freeze"||n==="frost")&&!Ho.has(e)){const y=dl(e,t,n);if(y!==void 0)return y}const a=ae(e,t),s=y=>Math.hypot(y.x-t.x,y.y-t.y),r=(y,M)=>Ft(mo(e,y),M.x,M.y,U+Q),l=y=>t.weapon==="laser"||(t.weapon==="sray"?r(t,y):pt(e.maze,t.x,t.y,y.x,y.y)),i=(y,M)=>y.frozen<=m&&y.utilityQueue.length===0&&(y.laserCharge>0||y.cool<=.15&&y.overheat<=.15&&y.ammo!==0)&&(y.weapon==="sray"?r(y,M):(y.weapon==="laser"||it[y.weapon].speed>0)&&$e(e,M,y)),c=it[t.weapon],h=y=>Math.abs(Ee(t.angle,Math.atan2(y.y-t.y,y.x-t.x)))<=.25;if(n==="invisibility")return t.cloak>.8?o:e.bullets.some(y=>!y.dead&&y.kind==="homing"&&y.homingTarget===t.slot&&!G(e,y.owner,t.slot))||t.speed>8&&e.crates.some(y=>!y.taken&&y.fall<=0&&Math.hypot(y.x-t.x,y.y-t.y)<=180&&Math.abs(Ee(t.angle,Math.atan2(y.y-t.y,y.x-t.x)))<Math.PI/4&&pt(e.maze,t.x,t.y,y.x,y.y)&&a.some(M=>Math.hypot(M.x-y.x,M.y-y.y)<180&&pt(e.maze,M.x,M.y,y.x,y.y)))?!0:o||a.some(y=>i(y,t)||s(y)<=360&&Math.abs(t.speed)>8&&h(y)&&l(y));if(n==="frost"){if(o)return!0;const y=a.filter(M=>M.frosted<=1&&M.frozen<=.5);return y.some(M=>s(M)<=260&&l(M))||y.filter(M=>s(M)<=360).length>=2&&y.some(M=>s(M)<=360&&l(M))}if(n==="freeze"){const y=Math.max(0,t.utilityQueue.length-1)*.35+m,M=Math.max(y,t.cool,t.overheat),g=c.speed*(t.sprinting>M?Ve:1);return a.some(w=>{if(i(w,t))return!0;const I=t.weapon==="sray"?0:t.weapon==="laser"?t.laserCharge||c.warmup||0:g>0?Math.max(0,s(w)-U*2)/g:1/0;return w.frozen<=m&&M+I<jt&&(t.weapon==="sray"||h(w))&&l(w)})||o}if(n==="expansion")return o||a.some(y=>s(y)<=420&&l(y));if(n==="sprint"){if(o)return!0;if(Math.abs(t.speed)<=8||t.sprinting>.8)return!1;const y=t.angle+(t.speed<0?Math.PI:0),M=I=>Math.abs(Ee(y,Math.atan2(I.y-t.y,I.x-t.x)))<Math.PI/3,g=t.x+Math.cos(y)*36,w=t.y+Math.sin(y)*36;return B(e.maze,g,w,U)||!pt(e.maze,t.x,t.y,g,w)?!1:a.some(I=>s(I)>100&&M(I)||s(I)<=220&&!M(I)&&i(I,t))||e.crates.some(I=>!I.taken&&I.fall<=0&&M(I)&&Math.hypot(I.x-t.x,I.y-t.y)<=240&&pt(e.maze,t.x,t.y,I.x,I.y))}const d=He(e,t),f=a.some(y=>i(y,t)),x=(t.ai?.stuckTicks??0)>=8||(t.ai?.detourUntil??0)>e.time,u=a.filter(y=>s(y)<=180&&Math.abs(Ee(t.angle,Math.atan2(y.y-t.y,y.x-t.x)))<=Math.PI/3);if(!d&&!f&&!o&&u.length===0)return!1;const p=ka(e,t);return Math.hypot(p.x-t.x,p.y-t.y)<32||a.some(y=>i(y,p))||e.mines.some(y=>!y.dead&&y.arm<=m&&!G(e,y.owner,t.slot)&&!V(e,t.slot,y.x,y.y)&&Math.hypot(p.x-y.x,p.y-y.y)<=Me+U)||He(e,t,p)?!1:d||f||o&&a.some(y=>(t.weapon==="laser"||pt(e.maze,p.x,p.y,y.x,y.y))&&Math.abs(Ee(t.angle,Math.atan2(y.y-p.y,y.x-p.x)))<=.25)||u.some(y=>{const M=Math.hypot(y.x-p.x,y.y-p.y);return M>=s(y)?!1:x||M>=48&&!$e(e,t,y)&&pt(e.maze,p.x,p.y,y.x,y.y)})}function Io(e,t,n,o=!1){if(!t.alive||t.frozen>0||!ve(n)||t.weapon===n&&t.ammo<=0)return!1;const a=yl(e,t);if(n==="puppet"||n==="demolition"||n==="fortify"||n==="electricArc")return!0;if(n==="smoke")return a&&a.distance<=420||He(e,t)?!0:ae(e,t).some(s=>$e(e,t,s));if(n==="collapse")return He(e,t)?!0:ae(e,t).some(s=>Math.hypot(s.x-t.x,s.y-t.y)<=260&&$e(e,t,s));if(t.aiKind==="alpha")return wl(e,t,n,o);if(n==="frost"){if(a&&a.distance<=360)return!0;let s=0;for(const r of ae(e,t))Math.hypot(r.x-t.x,r.y-t.y)<=420&&(s+=1);return s>=2}if(n==="freeze"){if(a&&a.distance<=300)return!0;for(const s of ae(e,t))if($e(e,t,s))return!0;return!1}if(n==="expansion")return a&&a.distance<=420?!0:ae(e,t).filter(s=>Math.hypot(s.x-t.x,s.y-t.y)<=420).length>=2;if(n==="sprint"){if(a&&a.distance>220&&Math.abs(t.speed)>8)return!0;for(const s of e.crates)if(!(s.taken||s.fall>0)&&!(Math.hypot(s.x-t.x,s.y-t.y)>300)&&pl(e,t,s.x,s.y))return!0;return!1}if(n==="blink"){if(!Ml(e,t))return!1;for(const s of ae(e,t)){if(Math.hypot(s.x-t.x,s.y-t.y)>180)continue;const l=Math.atan2(s.y-t.y,s.x-t.x);if(Math.abs(Ee(l,t.angle))<=Math.PI/3&&gl(t))return!0}return He(e,t)}if(a&&a.distance<=500||He(e,t))return!0;for(const s of ae(e,t))if($e(e,t,s))return!0;return!1}const Ia=580,Ta=15e3,vl=420;function Aa(e){return e==="coop"?vl:Ia}function Gi(e,t){return{remaining:Aa(t),timeMs:e}}const Ea=(e,t,n)=>Math.max(t,Math.min(n,e));function Ge(e,t){return Math.atan2(Math.sin(e-t),Math.cos(e-t))}function Cs(e){let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}function Yt(e,t,n){return e.mode==="coop"&&n&&t.team!==null&&t.team===n.team}function bl(e,t){let n,o=1/0;for(const a of e.tanks){if(!a.alive||(a.cloak??0)>0||a.slot===t.slot||Yt(e,t,a)||V(e,t.slot,a.x,a.y))continue;const s=(a.x-t.x)**2+(a.y-t.y)**2;s>=o||(o=s,n=a)}return n}function To(e,t){if(e.mode==="coop"){const n=e.tanks[t.ai?.targetSlot];if(n?.alive&&n.cloak<=0&&n.slot!==t.slot&&!Yt(e,t,n)&&!V(e,t.slot,n.x,n.y))return n}if(e.mode!=="coop"&&e.players>2){const n=e.tanks[t.ai?.targetSlot];if(n?.alive&&n.slot!==t.slot&&(n.cloak??0)<=0&&!V(e,t.slot,n.x,n.y))return n}return bl(e,t)}const ct=(e,t,n="base",o="base")=>({ticks:e,throttle:t,steer:n,fire:o}),ao=[{name:"baseline",lead:[],mate:[]},{name:"advance-aim",lead:[ct(24,1,"aim")],mate:[]},{name:"reverse-aim",lead:[ct(24,-1,"aim")],mate:[ct(24,1,"aim")]},{name:"stop-fire",lead:[ct(12,0,"aim","aimed"),ct(12,1,"aim")],mate:[]},{name:"left-then-aim",lead:[ct(12,1,"left"),ct(12,1,"aim","aimed")],mate:[ct(12,1,"right"),ct(12,1,"aim")]},{name:"right-then-aim",lead:[ct(12,1,"right"),ct(12,1,"aim","aimed")],mate:[ct(12,1,"left"),ct(12,1,"aim")]},{name:"reverse-then-push",lead:[ct(12,-1,"aim","hold"),ct(12,1,"aim","aimed")],mate:[ct(24,0,"aim")]},{name:"push-then-reverse",lead:[ct(12,1,"aim","aimed"),ct(12,-1,"aim")],mate:[]},{name:"hold-then-fire",lead:[ct(12,void 0,"base","hold"),ct(12,void 0,"aim","aimed")],mate:[]},{name:"left-cover",lead:[ct(9,1,"left","aimed"),ct(15,-1,"aim","aimed")],mate:[ct(24,0,"aim","aimed")]},{name:"right-cover",lead:[ct(9,1,"right","aimed"),ct(15,-1,"aim","aimed")],mate:[ct(24,0,"aim","aimed")]}];function zs(e,t){const n=[];for(const o of e){if(t>=o.ticks){t-=o.ticks;continue}n.push({...o,ticks:o.ticks-t}),t=0}return n}function ro(e,t){for(const n of e){if(t<n.ticks)return n;t-=n.ticks}return null}function lo(e,t,n,o,a,s){if(!o||Ga.has(n)||t.weapon!=="shell"||t.frosted>0||t.sprinting>0||t.cloak>0)return n;const r={...n};o.throttle!==void 0&&(r.throttle=o.throttle),o.steer==="left"&&(r.steer=-1),o.steer==="right"&&(r.steer=1);const l=To(e,t);if(l?.sprinting>0||l?.frozen>0||e.tanks.some(i=>i.alive&&i.slot!==t.slot&&i.cloak<=0&&!Yt(e,t,i)&&(i.laserCharge>0||i.weapon==="sray"&&i.ammo!==0&&i.cool<=.12))||o.steer==="aim"&&l&&e.mode!=="coop"&&e.players>2&&!Wt(e.maze,gt(e.maze),t.x,t.y,l.x,l.y))return n;if(o.steer==="aim"&&l&&(r.steer=Ea(Ge(Math.atan2(l.y-t.y,l.x-t.x),t.angle)/(s.TURN_SPEED*a),-1,1)),o.fire==="hold"&&(r.fire=!1),o.fire!=="hold"&&l&&(o.fire==="aimed"||Math.abs(r.steer-n.steer)>=.2)){const i=Math.atan2(l.y-t.y,l.x-t.x),c=Math.hypot(l.x-t.x,l.y-t.y),h=t.angle+r.steer*s.TURN_SPEED*a;r.fire=n.fire&&Math.abs(r.steer-n.steer)<.2||Math.abs(Ge(i,h))<Math.atan2(s.TANK_RADIUS+s.BULLET_RADIUS,c)}return s.WEAPONS[t.weapon].rate===0&&t.fireHeld&&(r.fire=!1),Ss(e,t,r,a,s)&&!Ss(e,t,n,a,s)?n:r}function Ss(e,t,n,o,a){if(e.mines.length===0&&e.bullets.length===0)return!1;const s=t.angle+n.steer*a.TURN_SPEED*o,r=Math.cos(s),l=Math.sin(s),i=n.throttle*(n.throttle<0?a.BACK_SPEED:a.FORWARD_SPEED),c=a.TANK_RADIUS+a.BULLET_RADIUS;for(let h=1;h<=3;h++){const d=h*o,f=t.x+r*i*d,x=t.y+l*i*d;if(e.mines.some(u=>!u.dead&&!V(e,t.slot,u.x,u.y)&&u.arm<=d&&!(e.mode==="coop"&&(u.owner===t.slot||Yt(e,t,e.tanks[u.owner])))&&Math.hypot(f-u.x,x-u.y)<=Fo(e,u,t,3*o))||e.bullets.some(u=>!u.dead&&!V(e,t.slot,u.x,u.y)&&u.life>d&&!Yt(e,t,e.tanks[u.owner])&&(u.owner!==t.slot||u.bounced&&u.safe<=d)&&Math.hypot(f-u.x-u.vx*d,x-u.y-u.vy*d)<=c))return!0}return!1}function Il(e){return JSON.stringify([e.tick,e.round,e.mode,e.tanks.map(t=>[t.slot,t.team,t.x,t.y,t.angle,t.speed,t.alive,t.weapon,t.ammo,t.cool,t.shield,t.laserCharge,t.cloak,t.frosted,t.frozen,t.sprinting,t.utilityQueue]),e.bullets.map(t=>[t.id,t.x,t.y,t.vx,t.vy,t.kind,t.life,t.speedScale]),e.crates.map(t=>[t.id,t.x,t.y,t.weapon,t.taken]),e.mines.map(t=>[t.id,t.x,t.y,t.owner,t.arm,t.dead]),e.turrets.map(t=>[t.id,t.x,t.y,t.owner,t.angle,t.weapon,t.hits,t.cool,t.dead]),e.puppets.map(t=>[t.id,t.owner,t.team,t.x,t.y,t.angle,t.hp,t.cool,t.dead]),e.wallEdits.map(t=>[t.orientation,t.x,t.y,t.present])])}function _s(e,t,n,o){const a=e.tanks[[...t][0]];if(e.tanks.some(r=>r.alive&&!t.has(r.slot)&&!Yt(e,a,r)&&((r.cloak??0)>0||V(e,a.slot,r.x,r.y))))throw Error("隐藏敌人必须回退，不能复制其真实位置");const s={};for(const r of Object.keys(e))["rng","seed","tanks","bullets","crates","mines","events","stats","teamScores","consumedHitTokens"].includes(r)||(s[r]=e[r]);return s.seed=0,s.consumedHitTokens=new Set(e.consumedHitTokens),s.rng={s:o||1},s.events=[],s.stats={...e.stats,seats:e.stats.seats.map(r=>({...r})),deathPoints:e.stats.deathPoints.map(r=>[...r]),fastest:e.stats.fastest?{...e.stats.fastest}:null},s.teamScores=e.teamScores?[...e.teamScores]:null,s.bullets=e.bullets.map(r=>({...r})),s.crates=e.crates.map(r=>({...r})),s.mines=e.mines.map(r=>({...r})),s.turrets=e.turrets.map(r=>({...r})),s.puppets=e.puppets.map(r=>({...r})),s.smokes=e.smokes.map(r=>({...r})),s.firePools=e.firePools.map(r=>({...r})),s.electricArcs=e.electricArcs.map(r=>({...r,walls:r.walls.map(l=>({...l})),tankContactCooldowns:new Map(r.tankContactCooldowns??[]),turretContactCooldowns:new Map(r.turretContactCooldowns??[]),puppetContactCooldowns:new Map(r.puppetContactCooldowns??[])})),s.wallEdits=e.wallEdits.map(r=>({...r})),s.disableWallEdits=!0,s.tanks=e.tanks.map(r=>{const l={};for(const i of Object.keys(r))i!=="ai"&&i!=="aiKind"&&i!=="utilityQueue"&&(l[i]=r[i]);return l.utilityQueue=[...r.utilityQueue],l.aiKind="alpha",l.isBot=!0,l.ai=t.has(r.slot)?structuredClone(r.ai??n.makeAi("alpha")):n.makeAi("alpha"),l}),s.claimHumanHits=!1,s}function Tl(e,t,n){const o=e.tanks[n[0]],a=u=>n.includes(u.slot)||Yt(e,o,u),s=u=>!a(u)&&!Yt(e,o,u),r=t.tanks.filter(a),l=t.tanks.filter(s);if(t.phase==="result"||t.phase==="matchEnd")return t.winner<0&&t.winnerTeam<0?0:(t.mode==="coop"?t.winnerTeam===o.team:n.includes(t.winner))?1:-1;if(!r.some(u=>u.alive))return-1;const i=e.tanks.filter(a),c=e.tanks.filter(s),h=(i.filter(u=>u.alive).length-r.filter(u=>u.alive).length)/i.length,d=(c.filter(u=>u.alive).length-l.filter(u=>u.alive).length)/c.length,f=u=>u.reduce((p,y)=>p+(y.alive?y.shield:0),0),x=(f(r)-f(i))/i.length-(f(l)-f(c))/c.length;return .4*(d-h)+.05*x}function Al({engine:e,ai:t,rules:n,controlled:o,mode:a="mean",interval:s=12,screenTicks:r=30,evalTicks:l=115,frameWork:i=Ia,secondWork:c=Ta,planDelay:h}){const d=n.DT,f=new Map,x=new Map;let u,p,y=-1,M=0,g;const w=[],I={searches:0,rolloutTicks:0,changed:0,chosen:{},traces:[],ms:0,maxFrameWork:0,maxSecondWork:0,frameLimited:0,secondLimited:0,partial:0,discarded:0};function A(v,b){return v.tanks.some(_=>_.alive&&_.slot!==b.slot&&!Yt(v,b,_)&&((_.cloak??0)>0||V(v,b.slot,_.x,_.y)))}function T(v,b,_,S){if(S&&(b.weapon!=="shell"||b.fireHeld))return{throttle:S.throttle,steer:S.steer,fire:!1};const P=To(v,b);if(!P)return{throttle:S?.throttle??0,steer:S?.steer??0,fire:!1};const R=Math.hypot(P.x-b.x,P.y-b.y),z=Math.atan2(P.y-b.y,P.x-b.x);let k=z,L=_==="press"?R>90?1:0:R>175?1:R<95?-1:0;if(_==="guard"&&R<340&&(L=R<85?-1:0),_==="baseline"&&b.cool>.15)for(const nt of v.bullets){if(nt.dead||nt.owner===b.slot||Yt(v,b,v.tanks[nt.owner]))continue;const dt=b.x-nt.x,K=b.y-nt.y,j=nt.vx**2+nt.vy**2,ft=(dt*nt.vx+K*nt.vy)/(j||1);if(ft<=0||ft>.55||Math.hypot(dt-nt.vx*ft,K-nt.vy*ft)>n.TANK_RADIUS+6)continue;const yt=Math.atan2(nt.vy,nt.vx)+Math.PI/2;k=Math.abs(Ge(yt,b.angle))<Math.PI/2?yt:yt-Math.PI,L=1;break}const F=Ea(Ge(k,b.angle)/(n.TURN_SPEED*d),-1,1),$=b.weapon==="shell"&&!b.fireHeld&&Math.abs(Ge(z,b.angle+F*n.TURN_SPEED*d))<Math.atan2(n.TANK_RADIUS+n.BULLET_RADIUS,R);return{throttle:S?.throttle??L,steer:S?.steer??F,fire:$}}function*O(v,b,_,S,P,R,z,k,L){const F=new Set(b);yield 8;let $;try{$=_s(v,F,t,z)}catch(j){if(!(j instanceof Error)||!j.message.includes("隐藏敌人必须回退"))throw j;return I.discarded++,0}e.searchWorlds.add($);const nt=$.tick+1,dt=new Array($.tanks.length);e.botControllers.set($,$.tanks.map(j=>{const ft=F.has(j.slot),_t=ft||Yt($,$.tanks[_],j)?"baseline":P;return(ot,vt)=>{let Pt;if(_t==="baseline"){const Bt=dt[vt.slot];if(!Bt||ot.tick-Bt.tick>=8||vt.weapon!==Bt.weapon)Pt=Ya(ot,vt,!0),dt[vt.slot]={tick:ot.tick,weapon:vt.weapon,input:Pt};else{const Oe=vt.weapon==="shell"?!vt.fireHeld:n.WEAPONS[vt.weapon].rate>0;Pt=Bt.input.fire&&Oe?{throttle:Bt.input.throttle,steer:Bt.input.steer,fire:!0}:T(ot,vt,_t,Bt.input)}}else Pt=T(ot,vt,_t);if(!ft)return Pt;const Ie=ot.tick-nt;if(Ie<L){if(!k)return Pt;const Bt=vt.slot===k.leader?k.candidate.lead:k.candidate.mate;return lo(ot,vt,Pt,ro(Bt,ot.tick-k.start),d,n)}const wn=vt.slot===_?S.lead:S.mate;return lo(ot,vt,Pt,ro(wn,Ie-L),d,n)}}));const K=new Map;for(let j=0;j<R+L&&$.phase==="fight";j++){const ft=$.tanks.reduce((_t,ot)=>_t+Number(ot.alive),0),yt=$.bullets.length;if(yield Math.min(i,1+Math.floor(Math.max(0,ft-2)/2)+Math.floor(yt/10)+Math.floor(yt*yt/400)),e.stepSim($,K,d),e.takeEvents($),I.rolloutTicks++,A($,$.tanks[b[0]])||$.mode!=="coop"&&!$.tanks[_].alive)break}return Tl(v,$,b)}function H(){p&&I.discarded++,p=void 0,f.clear(),x.clear()}function C(v,b){const _=b.tanks[v.leader],S=b.tanks[v.enemy],P=v.snapshot.tanks[v.leader],R=v.snapshot.tanks[v.enemy];return b.round===v.round&&_?.alive&&_.weapon==="shell"&&S?.alive&&(S.cloak??0)<=0&&Math.hypot(_.x-P.x,_.y-P.y)<=32&&Math.hypot(S.x-R.x,S.y-R.y)<=64&&v.slots.every(z=>b.tanks[z]?.alive&&!Os(b,b.tanks[z]))}function E(v,b,_=0){const S=p;let P=_;M+=_,b&&(b.remaining-=_);const R=performance.now();for(;!S.step.done;){const F=S.step.value;if(F>c-M){I.secondLimited++;break}if(F>i-P||b&&F>b.remaining){I.frameLimited++;break}P+=F,M+=F,b&&(b.remaining-=F),S.step=S.search.next()}if(P){const F=w.at(-1);F?.time===g?F.spent+=P:w.push({time:g,spent:P})}if(I.maxFrameWork=Math.max(I.maxFrameWork,b?i-b.remaining:P),I.maxSecondWork=Math.max(I.maxSecondWork,M),I.ms+=performance.now()-R,v.tick+1<S.start||(p=void 0,S.step.done||I.partial++,!S.baseline))return;const z=[...S.results].sort((F,$)=>$.value-F.value),k=z[0]?.value>S.baseline.value+.02?z[0]:S.baseline,L=v.tanks[S.enemy];f.set(S.key,{start:S.start,round:S.round,leader:S.leader,mate:S.slots.find(F=>F!==S.leader),candidate:k.candidate,target:{slot:L.slot,x:L.x,y:L.y,tick:v.tick}}),I.searches++,I.changed+=k.candidate.name!=="baseline"?1:0,I.chosen[k.candidate.name]=(I.chosen[k.candidate.name]??0)+1,I.traces.length<12&&I.traces.push({tick:v.tick,round:v.round,slots:S.slots,selected:k.candidate.name,values:z.map(F=>({name:F.candidate.name,value:F.value,scenarios:F.values}))})}function D(v,b){if(a==="baseline"||v.phase!=="fight"||y===v.tick)return;y=v.tick;const _=b?.timeMs??Math.floor(v.tick*1e3/n.TICK_HZ);for(g=Math.max(g??_,_);w.length&&w[0].time<=g-1e3;)M-=w.shift().spent;if([...o].some(L=>v.tanks[L]?.alive&&A(v,v.tanks[L]))){H();return}if(p){if(C(p,v)){E(v,b);return}I.discarded++,f.delete(p.key),p=void 0}const S=8;if(b&&b.remaining<S||c-M<S)return;const P=new Map;for(const L of o){const F=v.tanks[L];if(!F?.alive||Os(v,F))continue;const $=v.mode==="coop"?"team-"+F.team:"slot-"+L;P.has($)||P.set($,[]),P.get($).push(L)}const R=[...P],z=R.findIndex(([L])=>L===u),k=[...R.slice(z+1),...R.slice(0,z+1)];for(const[L,F]of k){const $=f.get(L),nt=x.get(L);if(nt?.round===v.round&&v.tick-nt.tick<(a.startsWith("fixed:")?24:s))continue;const dt=F.map(q=>{const ut=v.tanks[q],Ct=vo(v,ut);return{slot:q,enemy:Ct&&Ct.role!=="engage"?null:Ct?.target??To(v,ut)}}).filter(q=>q.enemy).sort((q,ut)=>Math.hypot(q.enemy.x-v.tanks[q.slot].x,q.enemy.y-v.tanks[q.slot].y)-Math.hypot(ut.enemy.x-v.tanks[ut.slot].x,ut.enemy.y-v.tanks[ut.slot].y)),K=dt[0];if(!K)continue;const j=v.tanks[K.slot],ft=v.mode==="coop"?dt.find(q=>q.slot!==K.slot&&q.enemy.slot===K.enemy.slot&&Math.hypot(v.tanks[q.slot].x-j.x,v.tanks[q.slot].y-j.y)<245):void 0,yt=ft?[K.slot,ft.slot]:[K.slot],_t=Math.hypot(K.enemy.x-j.x,K.enemy.y-j.y)<380,ot=v.bullets.some(q=>!q.dead&&Math.hypot(q.x-j.x,q.y-j.y)<220);if(j.weapon!=="shell"||!_t&&!ot){f.delete(L);continue}if(a.startsWith("fixed:")){const q=ao.find(ut=>ut.name===a.slice(6));if(!q)throw Error("Unknown fixed policy: "+a);f.set(L,{start:v.tick+1,round:v.round,leader:K.slot,mate:ft?.slot,candidate:q}),I.changed++,I.chosen[q.name]=(I.chosen[q.name]??0)+1;continue}const vt=Cs(Il(v)),Pt=_s(v,new Set(yt),t,vt),Ie=v.tanks.reduce((q,ut)=>q+Number(ut.alive),0),wn=v.mode!=="coop"&&v.players>2,Bt=wn&&Ie===2,Oe=h??(wn?Bt?2:3:4),vn=$?.round===v.round&&yt.includes($.leader)?$:void 0,jo=[...ao];if(vn?.leader===K.slot&&vn.mate===ft?.slot){const q=v.tick+Oe+1-$.start,ut=zs($.candidate.lead,q),Ct=zs($.candidate.mate,q);(ut.length||Ct.length)&&jo.push({name:"continue-plan",lead:ut,mate:Ct})}const Ze=a==="single"?["baseline"]:["baseline","press","guard"],ar=Ze.map((q,ut)=>Cs(vt+":"+ut)),rr=Math.atan2(j.y-K.enemy.y,j.x-K.enemy.x),lr=K.enemy.speed>n.FORWARD_SPEED/2&&Math.abs(Ge(rr,K.enemy.angle))<.45,Jo=Ze.length===1?[1]:lr?[.25,.55,.2]:[1/3,1/3,1/3],cr=Ie>3||v.bullets.length>12,ir=Ie>=6,fr=v.bullets.length>12,to=ir||fr,ts=v.mode!=="coop"&&Ie>2&&ot,hr=to?60:v.mode==="coop"?94:ts?82:104,ur=Math.min(l,cr?hr:Bt?96:l),Te={key:L,round:v.round,start:v.tick+Oe+1,slots:yt,leader:K.slot,enemy:K.enemy.slot,snapshot:Pt,baseline:void 0,results:[],search:void 0,step:void 0};function*es(q,ut=-1/0){const Ct=[];let Ue=0,bn=1;for(let $t=0;$t<Ze.length;$t++){const Ht=yield*O(Pt,yt,K.slot,q,Ze[$t],ur,ar[$t],vn,Oe);Ct.push(Ht),Ue+=Jo[$t]*Ht,bn-=Jo[$t];const Gt=Ue+bn,ns=a==="robust"?.7*Gt+.3*Math.min(...Ct):Gt;if(Ct.length<Ze.length&&ns<ut-1e-12)return{candidate:q,values:Ct,value:-1/0,pruned:!0,upper:ns}}return{candidate:q,values:Ct,value:a==="robust"?.7*Ue+.3*Math.min(...Ct):Ue}}function*dr(){const q=yield*es(ao[0]);if(Te.baseline=q,Te.results.push(q),q.value>=1)return;const ut=[];for(const Ht of jo.slice(1)){const Gt=yield*O(Pt,yt,K.slot,Ht,"press",to?Math.min(r,24):r,vt,vn,Oe);ut.push({candidate:Ht,value:Gt})}ut.sort((Ht,Gt)=>Gt.value-Ht.value);const Ct=Math.floor(Pt.tick/s)%ut.length,Ue=[...ut.slice(Ct),...ut.slice(0,Ct)].sort((Ht,Gt)=>Gt.value-Ht.value),bn=to?1:Pt.mode==="coop"||ts?2:3;let $t=q.value;for(const{candidate:Ht}of Ue.slice(0,bn)){if($t>=1)break;const Gt=yield*es(Ht,$t);Te.results.push(Gt),$t=Math.max($t,Gt.value)}}x.set(L,{round:v.round,tick:v.tick}),Te.search=dr(),Te.step=Te.search.next(),p=Te,E(v,b,S),u=L;break}}function N(v,b){const _=t.aiThink(v,b);if(A(v,b))return _;const S=v.mode==="coop"?"team-"+b.team:"slot-"+b.slot,P=f.get(S);if(!P||P.round!==v.round||!v.tanks[P.leader]?.alive||b.slot!==P.leader&&b.slot!==P.mate)return _;const R=vo(v,b);if(R&&(R.role!=="engage"||P.target&&R.target?.slot!==P.target.slot))return _;if(P.target){const k=v.tanks[P.target.slot],L=36+(v.tick-P.target.tick)*n.FORWARD_SPEED*n.SPRINT_SPEED_MULTIPLIER*d;if(!k?.alive||Math.hypot(k.x-P.target.x,k.y-P.target.y)>L)return f.delete(S),_}const z=b.slot===P.leader?P.candidate.lead:P.candidate.mate;return lo(v,b,_,ro(z,v.tick-P.start),d,n)}return{prepare:D,input:N,cancel:H,stats:I}}const Ce=new WeakMap,co=new WeakMap;function El(e,t){if(bo.has(e))return;if(e.phase!=="fight"){Ce.get(e)?.cancel();return}const n=e.tanks.filter(s=>s.isBot&&s.aiKind==="alpha"&&s.utilityQueue.length===0&&!Go(s.weapon)).map(s=>s.slot);if(!n.length){Ce.get(e)?.cancel(),Ce.delete(e),co.delete(e);return}const o=n.join(",");let a=Ce.get(e);(!a||co.get(e)!==o)&&(a?.cancel(),a=Al({engine:{stepSim:yc,takeEvents:xc,botControllers:Ho,searchWorlds:bo},ai:{aiThink:un,makeAi:Jn},rules:gr,controlled:new Set(n),mode:"robust",frameWork:Aa(e.mode),secondWork:Ta}),Ce.set(e,a),co.set(e,o)),a.prepare(e,t)}function Cl(e,t){return t.utilityQueue.length>0||Go(t.weapon)?un(e,t):!bo.has(e)&&Ce.has(e)?Ce.get(e).input(e,t):un(e,t)}function Ca(e,t,n,o,a){const s=Math.hypot(e.vx,e.vy);if(s<=1e-4)return;const r=a&&a>0?Math.max(s-260*o,a):s,l=Math.atan2(t.y-e.y,t.x-e.x);let i=Math.atan2(e.vy,e.vx),c=l-i;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;const h=Math.max(0,n)*o;i+=Math.max(-h,Math.min(h,c)),e.vx=Math.cos(i)*r,e.vy=Math.sin(i)*r}function Un(e,t){const n=Math.max(0,Math.min(e.cols-1,Math.floor(t.x/e.cell))),o=Math.max(0,Math.min(e.rows-1,Math.floor(t.y/e.cell)));return{cx:n,cy:o,index:o*e.cols+n}}function zl(e,t){const n=e.cols*e.rows,o=new Int32Array(n);o.fill(-1);const{index:a}=Un(e,t);o[a]=0;const s=[a];for(let r=0;r<s.length;r+=1){const l=s[r],i=l%e.cols,c=(l-i)/e.cols;for(const h of Vn(e,i,c)){const d=i+h.x,f=c+h.y;if(d<0||f<0||d>=e.cols||f>=e.rows)continue;const x=f*e.cols+d;o[x]>=0||(o[x]=o[l]+1,s.push(x))}}return o}function Sl(e,t,n){const o=zl(n,e);let a=null,s=1/0,r=1/0;for(const l of t){if(!l.alive)continue;const i=Un(n,l),c=o[i.index],h=Math.hypot(l.x-e.x,l.y-e.y),d=c<0?1/0:c;(d<s||d===s&&h<r)&&(a=l,s=d,r=h)}return a?.slot??null}function _l(e,t,n){const o=Un(n,e),a=Un(n,t);if(o.index===a.index)return{x:t.x,y:t.y};const s=n.cols*n.rows,r=new Int32Array(s);r.fill(-1),r[o.index]=o.index;const l=[o.index];for(let d=0;d<l.length;d+=1){const f=l[d];if(f===a.index)break;const x=f%n.cols,u=(f-x)/n.cols;for(const p of Vn(n,x,u)){const y=x+p.x,M=u+p.y;if(y<0||M<0||y>=n.cols||M>=n.rows)continue;const g=M*n.cols+y;r[g]>=0||(r[g]=f,l.push(g))}}if(r[a.index]<0)return{x:t.x,y:t.y};let i=a.index;for(;r[i]!==o.index;)i=r[i];const c=i%n.cols,h=(i-c)/n.cols;return{x:(c+.5)*n.cell,y:(h+.5)*n.cell}}const tn={throttle:0,steer:0,fire:!1};function wt(e,t,n){return e<t?t:e>n?n:e}function tt(e){const t=(e.collapsed??0)>0?wr:1,n=(e.expanded??0)>0?vr:1;return U*t*n}function za(e,t,n,o){const a=Math.max(o.bx,Math.min(e,o.bx+o.bw)),s=Math.max(o.by,Math.min(t,o.by+o.bh));return Math.hypot(e-a,t-s)<n}function Pl(e,t,n,o){const a=t.x,s=t.y,r=Fr(e,a,s,t.angle,X+It);if(!r||!Qn(e,r))return{action:n,wall:r,valid:!1,reason:"none"};if(n==="electricArc")return Pe(e,r)?{action:n,wall:r,valid:!0,reason:"valid"}:{action:n,wall:r,valid:!1,reason:"empty"};if(n==="demolition")return Pe(e,r)?{action:n,wall:r,valid:!0,reason:"valid"}:{action:n,wall:r,valid:!1,reason:"empty"};if(Pe(e,r))return{action:n,wall:r,valid:!1,reason:"occupied"};const l=ge(e,r);return o.some(i=>za(i.x,i.y,i.radius,l))?{action:n,wall:r,valid:!1,reason:"entity"}:{action:n,wall:r,valid:!0,reason:"valid"}}function Sa(e,t,n){const o=[...e.tanks.filter(a=>a.alive).map(a=>({x:a.x,y:a.y,radius:tt(a)})),...e.turrets.filter(a=>!a.dead).map(a=>({x:a.x,y:a.y,radius:lt+1})),...e.puppets.filter(a=>!a.dead).map(a=>({x:a.x,y:a.y,radius:at+1})),...e.crates.filter(a=>!a.taken).map(a=>({x:a.x,y:a.y,radius:yn+1}))];return Pl(e.maze,t,n,o)}function _a(e,t,n){const o=e.wallEdits.find(a=>a.orientation===t.orientation&&a.x===t.x&&a.y===t.y);o?o.present=n:e.wallEdits.push({...t,present:n})}function Dl(e,t,n){if(e.disableWallEdits){W(e,{t:"wallDeny",x:t.x,y:t.y,wall:null,slot:t.slot,reason:"none"});return}const o=Sa(e,t,n),a=o.wall?ge(e.maze,o.wall):null,s=a?.cx??t.x,r=a?.cy??t.y;if(!o.valid||!o.wall){W(e,{t:"wallDeny",x:s,y:r,wall:o.wall,slot:t.slot,reason:o.reason});return}const l=n==="fortify";if(ya(e.maze,o.wall,l),_a(e,o.wall,l),Ol(e,o.wall,l),l){const i=ge(e.maze,o.wall);for(const c of e.bullets)c.dead||za(c.x,c.y,qt(c.kind),i)&&(c.dead=!0);e.bullets=e.bullets.filter(c=>!c.dead),W(e,{t:"wallBuild",x:s,y:r,wall:o.wall,slot:t.slot})}else W(e,{t:"wallBreak",x:s,y:r,wall:o.wall,slot:t.slot})}function ce(e,t){return e.orientation===t.orientation&&e.x===t.x&&e.y===t.y}function Sn(e){const t=new Set;return e.filter(n=>{const o=`${n.orientation}:${n.x}:${n.y}`;return t.has(o)?!1:(t.add(o),!0)})}function Pa(e,t,n){return t===n||G(e,t,n)}function Rl(e,t,n){return e.electricArcs.some(o=>!o.dead&&Pa(e,t,o.owner)&&o.walls.some(a=>ce(a,n)))}function Nl(e,t){const n=e.tankContactCooldowns??new Map;for(const[s,r]of t.tankContactCooldowns??[]){const l=n.get(s);n.set(s,l===void 0?r:Math.min(l,r))}e.tankContactCooldowns=n;const o=e.turretContactCooldowns??new Map;for(const[s,r]of t.turretContactCooldowns??[]){const l=o.get(s);o.set(s,l===void 0?r:Math.min(l,r))}e.turretContactCooldowns=o;const a=e.puppetContactCooldowns??new Map;for(const[s,r]of t.puppetContactCooldowns??[]){const l=a.get(s);a.set(s,l===void 0?r:Math.min(l,r))}e.puppetContactCooldowns=a,e.damageCool=Math.min(e.damageCool,t.damageCool)}function kl(e,t,n){const o=[];let a=null;for(const s of e.electricArcs){if(s.dead)continue;const r=s.walls.some(c=>ce(c,n)),l=s.walls.some(c=>ce(c,n)||Ma(e.maze,c,n));if(Pa(e,t,s.owner)&&(r||l)){a?(a.walls=Sn([...a.walls,...s.walls]),Nl(a,s)):a={...s,owner:t,walls:Sn(s.walls),tankContactCooldowns:new Map(s.tankContactCooldowns),turretContactCooldowns:new Map(s.turretContactCooldowns),puppetContactCooldowns:new Map(s.puppetContactCooldowns)};continue}if(r){const c=s.walls.filter(h=>!ce(h,n));c.length>0&&o.push({...s,walls:c});continue}o.push(s)}return a||(a={id:e.nextId,owner:t,walls:[],damageCool:0,tankContactCooldowns:new Map,turretContactCooldowns:new Map,puppetContactCooldowns:new Map,dead:!1},e.nextId+=1),a.walls=Sn([...a.walls,n]),o.push(a),e.electricArcs=o,W(e,{t:"electricArcCast",id:a.id,owner:a.owner,walls:a.walls.map(s=>({...s}))}),a}function Wl(e,t){if(e.disableWallEdits){W(e,{t:"wallDeny",x:t.x,y:t.y,wall:null,slot:t.slot,reason:"none"});return}const n=Sa(e,t,"electricArc"),o=n.wall?ge(e.maze,n.wall):null,a=o?.cx??t.x,s=o?.cy??t.y;if(!n.valid||!n.wall){W(e,{t:"wallDeny",x:a,y:s,wall:n.wall,slot:t.slot,reason:n.reason});return}const r=Wn(e.maze,[n.wall]);e.electricArcs=e.electricArcs.filter(i=>i.dead?!1:!i.walls.some(c=>r.some(h=>ce(c,h))));const l={id:e.nextId,owner:t.slot,walls:r,damageCool:0,tankContactCooldowns:new Map,turretContactCooldowns:new Map,puppetContactCooldowns:new Map,dead:!1};e.nextId+=1,e.electricArcs.push(l),W(e,{t:"electricArcCast",id:l.id,owner:l.owner,walls:l.walls.map(i=>({...i}))})}function Ol(e,t,n){const o=[];for(const s of e.electricArcs){if(s.dead)continue;let r;if(n){const l=s.walls.some(i=>ce(i,t)||Ma(e.maze,i,t));r=Wn(e.maze,l?[...s.walls,t]:s.walls)}else if(s.walls.some(l=>ce(l,t))){const l=s.walls.filter(f=>!ce(f,t)),i=Yr(e.maze,l);if(i.length===0)continue;const c=Math.min(...i.map(f=>f.length)),h=i.filter(f=>f.length===c);r=h[Mt(e.rng,h.length)]??i[0]}else r=Wn(e.maze,s.walls);r.length!==0&&o.push({...s,walls:r})}const a=[];for(const s of o){const r=a.find(h=>h.walls.some(d=>s.walls.some(f=>ce(d,f))));if(!r){a.push(s);continue}r.walls=Sn([...r.walls,...s.walls]),r.damageCool=Math.min(r.damageCool,s.damageCool);const l=r.tankContactCooldowns??new Map;for(const[h,d]of s.tankContactCooldowns??[]){const f=l.get(h);l.set(h,f===void 0?d:Math.min(f,d))}r.tankContactCooldowns=l;const i=r.turretContactCooldowns??new Map;for(const[h,d]of s.turretContactCooldowns??[]){const f=i.get(h);i.set(h,f===void 0?d:Math.min(f,d))}r.turretContactCooldowns=i;const c=r.puppetContactCooldowns??new Map;for(const[h,d]of s.puppetContactCooldowns??[]){const f=c.get(h);c.set(h,f===void 0?d:Math.min(f,d))}r.puppetContactCooldowns=c}e.electricArcs=a}function ne(e){let t=e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function W(e,t){const n={...t,tick:e.tick};e.events.length<300||e.events.shift(),e.events.push(n)}function Da(e){const t=[...e.tanks.filter(r=>r.alive).map(r=>({x:r.x,y:r.y})),...e.crates.filter(r=>!r.taken).map(r=>({x:r.x,y:r.y})),...e.turrets.filter(r=>!r.dead).map(r=>({x:r.x,y:r.y})),...e.puppets.filter(r=>!r.dead).map(r=>({x:r.x,y:r.y}))],n=Kr(e.maze,e.rng,t,70),o=e.nextId,a=e.crateWeaponPool.length>0?e.crateWeaponPool:na,s=a[Mt(e.rng,a.length)];e.crates.push({id:o,x:n.x,y:n.y,fall:0,weapon:s,expire:e.crateExpireSeconds,taken:!1}),e.nextId+=1,W(e,{t:"crate",x:n.x,y:n.y,crateId:o})}function Ra(e,t){e.round=t,e.stats.roundStartAt=e.time;const n=ha(e.seed,t);e.maze=ua(e.players,n),e.spawns=e.mode==="coop"?pa(e.maze,e.rng,e.tanks.map(r=>r.team)):Wo(e.maze,e.rng,e.players),e.bullets=[],e.crates=[],e.mines=[],e.smokes=[],e.turrets=[],e.puppets=[],e.firePools=[],e.electricArcs=[],e.wallEdits=[],e.winner=-1,e.winnerTeam=-1;const o=e.maze.width/2,a=e.maze.height/2;for(const r of e.tanks){const l=e.spawns[r.slot%e.spawns.length];r.x=l.x,r.y=l.y;const i=Math.floor(l.x/e.maze.cell),c=Math.floor(l.y/e.maze.cell),h=Vn(e.maze,i,c),d=Math.atan2(a-l.y,o-l.x);let f=d,x=-1/0;for(const u of h){const p=Math.atan2(u.y,u.x);let y=p-d;for(;y>Math.PI;)y-=Math.PI*2;for(;y<-Math.PI;)y+=Math.PI*2;const M=Math.cos(y)+.25;M>x&&(x=M,f=p)}r.angle=f,r.speed=0,r.alive=!0,r.weapon="shell",r.ammo=-1,r.cool=0,r.fireHeld=!1,r.utilityPressLock=!1,r.laserCharge=0,r.laserShot=0,r.shield=0,r.cloak=0,r.frosted=0,r.frozen=0,r.sprinting=0,r.collapsed=0,r.expanded=0,r.turretFrosted=0,r.turretSprinting=!1,r.turretCloaked=!1,r.utilityQueue=[],r.utilityCooldown=0,r.spread=0,r.heat=0,r.overheat=0,r.wreck=!1,r.ai&&(r.ai.path=[],r.ai.pathAt=-1)}const s=Do(e.players,e.crateRefreshRate);for(let r=0;r<s.start;r+=1)Da(e);e.crateTimer=s.interval,e.phase="freeze",e.countdown=e.mode==="coop"?Ir:oa,W(e,{t:"roundStart",round:t,seed:n})}function Ki(e){const t=fa(xn(`tank-turmoil-ai:${e.seed}`)),n=Math.max(2,e.slots),o=e.mode??"ffa",a=Array.from({length:n},(c,h)=>o==="coop"?e.teams?.[h]??h%2:null);if(o==="coop"){const c=a.filter(d=>d===0).length,h=a.filter(d=>d===1).length;if(c<1||h<1||c>5||h>5)throw new Error("合作模式每队必须有 1–5 辆坦克")}const s=ua(n,ha(e.seed,1)),r=o==="coop"?pa(s,t,a):Wo(s,t,n),l=[];for(let c=0;c<n;c+=1){const h=e.botSlots.includes(c),d=h?e.botSlots.indexOf(c):-1,f=d>=0?e.botModes?.[d]??"original":"original";l.push({slot:c,team:a[c],x:r[c].x,y:r[c].y,angle:r[c].angle,speed:0,alive:!0,score:0,weapon:"shell",ammo:-1,cool:0,fireHeld:!1,utilityPressLock:!1,laserCharge:0,laserShot:0,shield:0,cloak:0,frosted:0,frozen:0,sprinting:0,collapsed:0,expanded:0,turretFrosted:0,turretSprinting:!1,turretCloaked:!1,utilityQueue:[],utilityCooldown:0,spread:0,heat:0,overheat:0,isBot:h,ai:h?Jn(f):null,aiKind:f,wreckX:0,wreckY:0,wreck:!1})}const i={tick:0,time:0,phase:"freeze",round:0,countdown:oa,seed:e.seed,maze:s,tanks:l,bullets:[],crates:[],mines:[],smokes:[],turrets:[],puppets:[],firePools:[],electricArcs:[],wallEdits:[],events:[],crateWeaponPool:e.crateWeaponPool?.slice()??na.slice(),crateRefreshRate:Math.max(.5,Math.min(3,e.crateRefreshRate??3)),turretRangeGrowthRate:Math.max(0,Math.min(5,e.turretRangeGrowthRate??3)),turretRangeGrowthSeconds:Math.max(0,Math.min(120,e.turretRangeGrowthSeconds??Ar)),crateExpireSeconds:Math.max(1,Math.min(120,e.crateExpireSeconds??Tr)),targetScore:e.targetScore,mode:o,teamScores:o==="coop"?[0,0]:null,winnerTeam:-1,winner:-1,crateTimer:Do(n,e.crateRefreshRate??3).interval,nextId:1,rng:t,spawns:r,players:n,claimHumanHits:!!e.claimHumanHits,consumedHitTokens:new Set,training:!!e.training,stats:{seats:Array.from({length:n},()=>({kills:0,deaths:0,suicides:0,shots:0,pickups:0,bankKills:0,aliveMs:0,move:0,hits:0,shieldAbsorbed:0,turretHits:0})),deathPoints:[],bounces:0,roundStartAt:0,fastest:null}};return Ra(i,1),i}function Xe(e,t,n,o,a,s=U){for(const r of a){if(!r.alive)continue;const l=e-r.x,i=t-r.y,c=l*l+i*i,h=s+(r.radius??U),d=h*h;if(c>=d)continue;const f=n-r.x,x=o-r.y,u=f*f+x*x;if(!(u<d&&c>u+1e-4))return!0}return!1}function Na(e){const{maze:t,x:n,y:o,angle:a,blockers:s}=e,r=e.radius??U,l=r+It/2,i=n+Math.cos(a)*Ke,c=o+Math.sin(a)*Ke,h=(u,p)=>u>=l&&p>=l&&u<=t.width-l&&p<=t.height-l&&!B(t,u,p,r)&&!Xe(u,p,u,p,s,r);if(h(i,c))return{x:i,y:c};const d=8;for(let u=d;u<=Ke;u+=d)for(let p=0;p<16;p+=1){const y=p/16*Math.PI*2,M=i+Math.cos(y)*u,g=c+Math.sin(y)*u;if(h(M,g))return{x:M,y:g}}const f=[];for(let u=0;u<t.rows;u+=1)for(let p=0;p<t.cols;p+=1){const y=(p+.5)*t.cell,M=(u+.5)*t.cell;f.push({x:y,y:M,d:Math.hypot(y-i,M-c)})}f.sort((u,p)=>u.d-p.d);const x=f.find(u=>h(u.x,u.y));return x?{x:x.x,y:x.y}:{x:n,y:o}}function ka(e,t){const n=[...e.tanks.filter(o=>o.alive&&be(e,t,o)).map(o=>({x:o.x,y:o.y,alive:!0,radius:tt(o)})),...e.turrets.filter(o=>!o.dead&&Mn(e,o.owner,t.slot)).map(o=>({x:o.x,y:o.y,alive:!0,radius:lt})),...e.puppets.filter(o=>!o.dead).map(o=>({x:o.x,y:o.y,alive:!0,radius:at}))];return Na({maze:e.maze,x:t.x,y:t.y,angle:t.angle,blockers:n,radius:tt(t)})}function Ul(e,t,n){const o=[...e.tanks.filter(a=>a.alive).map(a=>({x:a.x,y:a.y,alive:!0,radius:tt(a)})),...e.turrets.filter(a=>a!==t&&!a.dead).map(a=>({x:a.x,y:a.y,alive:!0,radius:lt})),...e.puppets.filter(a=>!a.dead).map(a=>({x:a.x,y:a.y,alive:!0,radius:at}))];return Na({maze:e.maze,x:t.x,y:t.y,angle:n,blockers:o,radius:lt})}function Bl(e,t){let n=null,o=1/0;for(const a of e.tanks){if(!a.alive||a.slot===t.owner||G(e,t.owner,a.slot)||a.cloak>0||a.turretCloaked||V(e,t.owner,a.x,a.y))continue;const s=Math.hypot(a.x-t.x,a.y-t.y);s<o&&(o=s,n=a)}return n}function Zn(e,t,n,o,a=U,s=Q){const r=a+4+Math.max(0,s-Q),l=t+Math.cos(o)*r,i=n+Math.sin(o)*r;return B(e,l,i,s)?{x:t,y:n}:{x:l,y:i}}function Ll(e,t,n){const o=Zn(e,t.x,t.y,t.angle,tt(t),n);if(!B(e,o.x,o.y,n))return{...o,angle:t.angle};const a=[tt(t)+n+3,tt(t)+n+11,tt(t)+n+19],s=[0,.45,-.45,.9,-.9,1.35,-1.35,1.8,-1.8,2.35,-2.35,Math.PI];for(const r of a)for(const l of s){const i=t.angle+l,c=t.x+Math.cos(i)*r,h=t.y+Math.sin(i)*r;if(!B(e,c,h,n))return{x:c,y:h,angle:i}}return{...o,angle:t.angle}}function qt(e){return e==="nuke"?Po:Q}function Wa(e,t,n,o,a=[]){if(t.cool=Math.max(0,t.cool-o),t.overheat=Math.max(0,t.overheat-o),(t.frozen??0)>0){t.speed=0;return}const s=wt(n.steer,-1,1);if(n.aimX!==void 0&&n.aimY!==void 0){const f=n.aimX-t.x,x=n.aimY-t.y;f*f+x*x>9&&(t.angle=Math.atan2(x,f))}else s!==0&&(t.angle=ne(t.angle+s*Rt*o));const r=tt(t),l=r+It/2;if(B(e.maze,t.x,t.y,r)){const f=an(e.maze,t.x,t.y,r,2.5);t.x=wt(f.x,l,e.maze.width-l),t.y=wt(f.y,l,e.maze.height-l)}const i=wt(n.throttle,-1,1),c=((t.frosted??0)>0?dn:1)*((t.sprinting??0)>0?Ve:1)*(t.turretSprinting?sa:1)*((t.turretFrosted??0)>0?br:1);let h=i>0?i*he*c:i<0?i*Xn*c:0;if(Math.abs(h)>.01){const f=Math.cos(t.angle)*h*o,x=Math.sin(t.angle)*h*o,u=t.x,p=t.y;if(!B(e.maze,u+f,p+x,r)&&!Xe(u+f,p+x,u,p,a,r))t.x=u+f,t.y=p+x;else{let y=!1;!B(e.maze,u+f,p,r)&&!Xe(u+f,p,u,p,a,r)&&(t.x=u+f,y=!0),!B(e.maze,t.x,p+x,r)&&!Xe(t.x,p+x,u,p,a,r)&&(t.y=p+x,y=!0),y||(Math.abs(h)>60&&e.events&&e.events.push({t:"bump",x:t.x,y:t.y,slot:-1}),h=0)}}const d=an(e.maze,t.x,t.y,r,2.5);t.x=wt(d.x,l,e.maze.width-l),t.y=wt(d.y,l,e.maze.height-l),t.speed=h}function Zt(e,t,n,o,a,s,r){if(n<e-r&&a<e-r||n>e+r&&a>e+r||o<t-r&&s<t-r||o>t+r&&s>t+r)return!1;const l=a-n,i=s-o,c=l*l+i*i;if(c<1e-4)return Math.hypot(e-n,t-o)<=r;let h=((e-n)*l+(t-o)*i)/c;h=wt(h,0,1);const d=n+l*h,f=o+i*h;return Math.hypot(e-d,t-f)<=r}function Oa(e,t){return`${e}:${t}`}function oe(e,t,n,o,a,s,r=!1,l=!1,i){if(!t.alive||!r&&G(e,n,t.slot))return;o!==void 0&&e.consumedHitTokens.add(Oa(o,t.slot));const c=o!==void 0?e.bullets.find(M=>M.id===o):void 0,h=i??c?.bounced,d=e.stats.seats[n];if(d&&(d.hits+=1,n!==t.slot&&c?.origin==="turret"&&(d.turretHits+=1)),t.shield>0&&!l){t.shield=Math.max(0,t.shield-1),d&&n!==t.slot&&(d.shieldAbsorbed+=1),W(e,{t:"shieldHit",x:t.x,y:t.y,slot:t.slot,layers:t.shield,bullet:o});return}const f=l&&t.shield>0?t.shield:void 0;t.alive=!1,t.frosted=0,t.frozen=0,t.sprinting=0,t.collapsed=0,t.expanded=0,t.turretFrosted=0,t.turretSprinting=!1,t.turretCloaked=!1,t.utilityQueue=[],t.utilityCooldown=0,t.wreck=!0,t.wreckX=t.x,t.wreckY=t.y;const x=e.stats.seats,u=x[t.slot];if(u&&(u.deaths+=1),e.stats.deathPoints.push([t.slot,Math.max(0,Math.min(1,t.x/Math.max(1,e.maze.width))),Math.max(0,Math.min(1,t.y/Math.max(1,e.maze.height))),e.round]),e.stats.deathPoints.length>240&&e.stats.deathPoints.shift(),n===t.slot)u&&(u.suicides+=1);else{const M=x[n];M&&(M.kills+=1,h&&(M.bankKills+=1))}const p=Math.max(0,(e.time-e.stats.roundStartAt)*1e3);(!e.stats.fastest||p<e.stats.fastest.ms)&&(e.stats.fastest={slot:n,ms:p,round:e.round});const y={t:"kill",x:t.x,y:t.y,killer:n,victim:t.slot,bullet:o,shot:a,weapon:s??c?.kind};h!==void 0&&(y.bank=h),f!==void 0&&(y.shield=f),W(e,y)}function en(e,t){if(t.dead)return;t.dead=!0,W(e,{t:"splitBlast",x:t.x,y:t.y,id:t.id,owner:t.owner});const n=e.tanks[t.owner];n&&n.weapon==="split"&&n.ammo===0&&(n.weapon="shell",n.ammo=-1);for(let o=0;o<hs;o+=1){const a=Math.PI*2/hs,s=o*a+(Jt(e.rng)-.5)*a*.7,r=t.speedScale??1,l=(us+Jt(e.rng)*(kr-us))*r;e.bullets.push({id:e.nextId,kind:"splitShard",owner:t.owner,shot:t.shot,x:t.x,y:t.y,vx:Math.cos(s)*l,vy:Math.sin(s)*l,life:Wr,bounced:!0,safe:0,homingTarget:null,speedScale:r,origin:t.origin,turretWeapon:t.turretWeapon,dead:!1}),e.nextId+=1}}function qe(e,t,n){return t.owner===n||t.team!==null&&e.tanks[n]?.team===t.team?!0:G(e,t.owner,n)}function Ao(e,t,n){return!(t<at||n<at||t>e.maze.width-at||n>e.maze.height-at||B(e.maze,t,n,at)||e.tanks.some(o=>o.alive&&Math.hypot(o.x-t,o.y-n)<tt(o)+at+1)||e.turrets.some(o=>!o.dead&&Math.hypot(o.x-t,o.y-n)<lt+at+1)||e.puppets.some(o=>!o.dead&&Math.hypot(o.x-t,o.y-n)<at*2+1))}function ml(e,t){const n=e.puppets.filter(s=>s.owner===t.slot&&!s.dead).length%2===0?1:-1,o=[t.angle+n*Math.PI/2,t.angle-n*Math.PI/2,t.angle+Math.PI,t.angle],a=[oo,oo+12,oo+24];for(const s of a)for(const r of o){const l=t.x+Math.cos(r)*s,i=t.y+Math.sin(r)*s;if(Ao(e,l,i))return{x:l,y:i}}for(let s=0;s<e.maze.rows;s+=1)for(let r=0;r<e.maze.cols;r+=1){const l=r*e.maze.cell+e.maze.cell/2,i=s*e.maze.cell+e.maze.cell/2;if(Ao(e,l,i))return{x:l,y:i}}return null}function Ua(e,t,n,o,a,s){const r={id:e.nextId,owner:t,team:n,x:o,y:a,angle:s,hp:Br,cool:0,coolMax:Mo,dead:!1};return e.nextId+=1,e.puppets.push(r),W(e,{t:"puppetSpawn",x:r.x,y:r.y,id:r.id,owner:r.owner}),r}function Ba(e,t){const n=ml(e,t);return n?(Ua(e,t.slot,t.team,n.x,n.y,t.angle),!0):!1}function Fl(e,t,n){const o=lt+at+5,a=Math.max(o,n);for(let s=0;s<48;s+=1){const r=Jt(e.rng)*Math.PI*2,l=o+Math.sqrt(Jt(e.rng))*(a-o),i=t.x+Math.cos(r)*l,c=t.y+Math.sin(r)*l;if(!Ao(e,i,c))continue;const h=e.tanks[t.owner];return Ua(e,t.owner,h?.team??null,i,c,Jt(e.rng)*Math.PI*2),!0}return!1}function jn(e,t,n=1){t.dead||(t.hp=Math.max(0,t.hp-n),W(e,{t:"puppetHit",x:t.x,y:t.y,id:t.id,owner:t.owner,hp:t.hp}),t.hp<=0&&(t.dead=!0,W(e,{t:"puppetDestroy",x:t.x,y:t.y,id:t.id,owner:t.owner})))}function $l(e,t){return e.tanks.filter(n=>n.alive).map(n=>({x:n.x,y:n.y,alive:!0,radius:tt(n)})).concat(e.turrets.filter(n=>!n.dead&&Mn(e,n.owner,t.owner)).map(n=>({x:n.x,y:n.y,alive:!0,radius:lt}))).concat(e.puppets.filter(n=>n!==t&&!n.dead).map(n=>({x:n.x,y:n.y,alive:!0,radius:at})))}function Ps(e,t,n){const o=Math.max(0,Math.min(e.maze.cols-1,Math.floor(t/e.maze.cell)));return Math.max(0,Math.min(e.maze.rows-1,Math.floor(n/e.maze.cell)))*e.maze.cols+o}function Hl(e,t,n,o,a){const{cols:s,rows:r}=e.maze,l=Ps(e,o,a),i=Ps(e,t,n);if(l===i)return[];const c=new Int32Array(s*r).fill(-1),h=[l];c[l]=l;for(let f=0;f<h.length&&c[i]<0;f+=1){const x=h[f],u=x%s,p=(x-u)/s;for(const y of Vn(e.maze,u,p)){if(y.x===0&&y.y===0)continue;const M=u+y.x,g=p+y.y;if(M<0||g<0||M>=s||g>=r)continue;const w=g*s+M;if(c[w]===-1&&(c[w]=x,h.push(w),w===i))break}}if(c[i]<0)return[];const d=[];for(let f=i;f!==l;f=c[f]){if(f<0)return[];d.push(f)}return d.reverse()}function Gl(e,t,n,o,a){const s=pt(e.maze,t.x,t.y,n,o);let r=n,l=o;if(!s){const g=Hl(e,n,o,t.x,t.y);if(g.length>0){const w=g[0],I=w%e.maze.cols,A=(w-I)/e.maze.cols;r=I*e.maze.cell+e.maze.cell/2,l=A*e.maze.cell+e.maze.cell/2}}const i=Math.atan2(l-t.y,r-t.x),c=ne(i-t.angle);t.angle=ne(t.angle+wt(c,-xs*a,xs*a));const h=Math.hypot(n-t.x,o-t.y);if(s&&h<=uo)return;const d=Math.hypot(r-t.x,l-t.y),f=Math.min(Lr*a,Math.max(0,d-at-2)),x=$l(e,t),u=(g,w)=>{const I=t.x+g,A=t.y+w;return B(e.maze,I,A,at)||Xe(I,A,t.x,t.y,x,at)?!1:(t.x=I,t.y=A,!0)},p=Math.cos(t.angle)*f,y=Math.sin(t.angle)*f;if(u(p,y))return;const M=t.id%2===0?1:-1;for(const g of[Math.PI/2,1.05,2.1])for(const w of[M,-M]){const I=t.angle+w*g;if(u(Math.cos(I)*f,Math.sin(I)*f))return}Math.abs(p)>1e-4&&u(p,0)||Math.abs(y)>1e-4&&u(0,y)}function Kl(e,t){const n=it.shell,o=Zn(e.maze,t.x,t.y,t.angle,at,Q);e.bullets.push({id:e.nextId++,kind:"shell",owner:t.owner,x:o.x,y:o.y,vx:Math.cos(t.angle)*n.speed,vy:Math.sin(t.angle)*n.speed,life:n.life,bounced:!1,safe:No,origin:"puppet",dead:!1}),W(e,{t:"shoot",x:o.x,y:o.y,k:"puppet",slot:t.owner}),t.cool=Mo,t.coolMax=Mo}function Xl(e,t){for(const n of e.puppets){if(n.dead)continue;n.cool=Math.max(0,n.cool-t);let o=null,a=null,s=null,r=1/0;for(const h of e.tanks){if(!h.alive||qe(e,n,h.slot)||h.cloak>0||h.turretCloaked||V(e,n.owner,h.x,h.y))continue;const d=Math.hypot(h.x-n.x,h.y-n.y);d<r&&(r=d,o=h,a=null,s=null)}for(const h of e.turrets){if(h.dead||Qt(e,n.owner,h)||(h.cloak??0)>0||V(e,n.owner,h.x,h.y))continue;const d=Math.hypot(h.x-n.x,h.y-n.y);d<r&&(r=d,a=h,o=null,s=null)}for(const h of e.puppets){if(h===n||h.dead||h.owner===n.owner||n.team!==null&&h.team===n.team||V(e,n.owner,h.x,h.y))continue;const d=Math.hypot(h.x-n.x,h.y-n.y);d<r&&(r=d,s=h,o=null,a=null)}const l=o??a??s;if(!l){n.targetKind=void 0,n.targetId=void 0;continue}n.targetKind=o?"tank":a?"turret":"puppet",n.targetId=o?o.slot:a?.id??s?.id;const i=pt(e.maze,n.x,n.y,l.x,l.y);if((!i||r>uo||Math.abs(ne(Math.atan2(l.y-n.y,l.x-n.x)-n.angle))>.18)&&Gl(e,n,l.x,l.y,t),!i||r>uo||n.cool>0)continue;Math.abs(ne(Math.atan2(l.y-n.y,l.x-n.x)-n.angle))<=.18&&Kl(e,n)}e.puppets=e.puppets.filter(n=>!n.dead)}function Yl(e,t,n){if(n==="puppet"){if(Eo(e,t,"puppet"))return;Ba(e,t);return}if((n==="freeze"||n==="frost"||n==="sprint"||n==="blink"||n==="smoke"||n==="invisibility")&&Eo(e,t,n)||(n==="demolition"||n==="electricArc")&&Vl(e,t,n))return;if(n==="electricArc"){Wl(e,t);return}if(n==="demolition"||n==="fortify"){Dl(e,t,n);return}if(n==="smoke"){const r={id:e.nextId,x:t.x,y:t.y,owner:t.slot,radius:po,life:xo,dead:!1};e.nextId+=1,e.smokes.push(r),W(e,{t:"smoke",x:r.x,y:r.y,id:r.id,owner:r.owner,radius:r.radius,duration:xo});return}if(n==="collapse"){t.collapsed=ls,W(e,{t:"collapse",x:t.x,y:t.y,slot:t.slot,duration:ls});return}if(n==="expansion"){for(const r of e.tanks)!r.alive||r.slot===t.slot||G(e,t.slot,r.slot)||(r.expanded=cs,$a(e,r));W(e,{t:"expansion",x:t.x,y:t.y,slot:t.slot,duration:cs});return}if(n==="invisibility"){t.cloak=is,W(e,{t:"cloak",x:t.x,y:t.y,slot:t.slot,duration:is});return}if(n==="frost"){for(const r of e.tanks)!r.alive||r.slot===t.slot||G(e,t.slot,r.slot)||(r.frosted=Math.min(la,r.frosted+Dn));W(e,{t:"frost",x:t.x,y:t.y,slot:t.slot,duration:Dn});return}if(n==="freeze"){for(const r of e.tanks)!r.alive||r.slot===t.slot||G(e,t.slot,r.slot)||(r.frozen=Math.min(ko,r.frozen+jt));W(e,{t:"freeze",x:t.x,y:t.y,slot:t.slot,duration:jt});return}if(n==="sprint"){t.sprinting=Math.min(Nr,t.sprinting+fs),W(e,{t:"sprint",x:t.x,y:t.y,slot:t.slot,duration:fs});return}const o=ka(e,t),a=t.x,s=t.y;t.x=o.x,t.y=o.y,t.speed=0,W(e,{t:"blink",x1:a,y1:s,x2:t.x,y2:t.y,slot:t.slot})}function Ql(e,t){const n=tt(t)+lt+.75;return e.turrets.filter(o=>!o.dead&&Qt(e,t.slot,o)&&Math.hypot(o.x-t.x,o.y-t.y)<=n).sort((o,a)=>Math.hypot(o.x-t.x,o.y-t.y)-Math.hypot(a.x-t.x,a.y-t.y))}function La(e,t,n){const o=Ql(e,t);return o.find(a=>a.weapon!==n)??o[0]??null}function Eo(e,t,n){const o=La(e,t,n);return o?(gn(e,o,n),o.cool=n==="puppet"?Rn:0,!0):!1}function ma(e,t){let n=null,o=1/0;for(const a of e.turrets){if(a.dead||!Qt(e,t.slot,a))continue;const s=Math.hypot(a.x-t.x,a.y-t.y);if(s>Rr)continue;const r=Math.atan2(a.y-t.y,a.x-t.x);Math.abs(ne(r-t.angle))>.22||!pt(e.maze,t.x,t.y,a.x,a.y)||s<o&&(o=s,n=a)}return n}function Xi(e,t,n="demolition"){const o=n==="blink"?La(e,t,n):ma(e,t);return o?{action:n,x:o.x,y:o.y,id:o.id,owner:o.owner}:null}function Vl(e,t,n){const o=ma(e,t);return o?(gn(e,o,n),!0):!1}function Ae(e,t,n=0,o=!0){let a=o?t.utilityQueue.shift()??null:null,s=!1;if(o&&!a&&ve(t.weapon)&&(a=t.weapon,s=!0,t.weapon="shell",t.ammo=-1),o&&a&&ve(a)){if(!(a==="puppet"?Eo(e,t,"puppet")||Ba(e,t):(Yl(e,t,a),!0))){s?(t.weapon=a,t.ammo=it[a].ammo):t.utilityQueue.unshift(a);return}const u=e.stats.seats[t.slot];u&&(u.shots+=1);return}if(!o&&t.utilityQueue.length>0)return;if(t.weapon==="split"){const x=e.bullets.find(u=>u.kind==="split"&&u.owner===t.slot&&!u.dead);if(x){en(e,x),t.weapon="shell",t.ammo=-1,t.cool=Math.max(t.cool,.25);return}}if(t.cool>0||t.overheat>0){t.weapon==="shell"&&e.bullets.filter(u=>!u.dead&&u.kind==="shell"&&u.owner===t.slot&&!u.origin).length>=os&&(t.isBot?t.fireHeld=!1:W(e,{t:"shellCap",x:t.x,y:t.y,slot:t.slot}));return}if(t.ammo===0&&(t.weapon="shell",t.ammo=-1,t.spread=0),t.weapon==="shell"&&e.bullets.filter(u=>!u.dead&&u.kind==="shell"&&u.owner===t.slot&&!u.origin).length>=os){t.isBot?t.fireHeld=!1:W(e,{t:"shellCap",x:t.x,y:t.y,slot:t.slot});return}const r=it[t.weapon],l=t.weapon==="nuke"?Po:Q;let i=Zn(e.maze,t.x,t.y,t.angle,tt(t),l),c=t.angle;if(t.weapon==="nuke"){const x=Ll(e.maze,t,l);i={x:x.x,y:x.y},c=x.angle}const h=i.x,d=i.y;if(t.weapon==="shield"){t.weapon="shell",t.ammo=-1;return}else if(t.weapon==="mine"){const x=t.angle+Math.PI,u=t.x+Math.cos(x)*ss,p=t.y+Math.sin(x)*ss,y={id:e.nextId,x:u,y:p,owner:t.slot,arm:ho,age:0,life:-1,dead:!1};e.nextId+=1,e.mines.push(y),t.cool=r.cooldown,W(e,{t:"mine",x:y.x,y:y.y,id:y.id,owner:t.slot}),W(e,{t:"shoot",x:y.x,y:y.y,k:"mine",slot:t.slot,shot:n})}else if(t.weapon==="turret"){const x=t.angle+Math.PI,u=lt+It/2,p=[In,In+8,In+16,In+24],y=[0,.35,-.35,.7,-.7,1.05,-1.05,1.4,-1.4];let M=0,g=0,w=!1;for(const A of p){for(const T of y){const O=t.x+Math.cos(x+T)*A,H=t.y+Math.sin(x+T)*A;if(!(!(O>=u&&H>=u&&O<=e.maze.width-u&&H<=e.maze.height-u)||B(e.maze,O,H,lt))&&!e.tanks.some(E=>E.alive&&Math.hypot(E.x-O,E.y-H)<=tt(E)+lt+1)&&!e.turrets.some(E=>!E.dead&&Math.hypot(E.x-O,E.y-H)<=lt*2+1)&&!e.crates.some(E=>!E.taken&&E.fall<=0&&Math.hypot(E.x-O,E.y-H)<=lt+yn)){M=O,g=H,w=!0;break}}if(w)break}if(!w)return;const I={id:e.nextId,x:M,y:g,owner:t.slot,angle:t.angle,weapon:"shell",spawnedAt:e.time,hits:0,immune:0,cool:0,coolMax:Yn("shell"),laserCharge:0,dead:!1};e.nextId+=1,e.turrets.push(I),t.cool=r.cooldown,W(e,{t:"turretPlace",x:I.x,y:I.y,id:I.id,owner:I.owner}),W(e,{t:"shoot",x:I.x,y:I.y,k:"turret",slot:t.slot,shot:n})}else if(t.weapon==="firePool"){const x={id:e.nextId,x:h,y:d,vx:Math.cos(c)*ds,vy:Math.sin(c)*ds,owner:t.slot,radius:Er,damageCool:0,dead:!1};e.nextId+=1,e.firePools.push(x),t.cool=r.cooldown,W(e,{t:"firePoolLaunch",id:x.id,x:x.x,y:x.y,owner:x.owner,angle:c}),W(e,{t:"shoot",x:x.x,y:x.y,k:"firePool",slot:t.slot,shot:n})}else if(t.weapon==="laser"){const x=Uo(e.maze,h,d,t.angle),u=e.nextId;e.nextId+=1;for(const p of e.tanks)!p.alive||p.slot===t.slot||G(e,t.slot,p.slot)||Ne(p.x,p.y,h,d,x.x,x.y,tt(p)+Q)&&oe(e,p,t.slot,u,n,"laser");for(const p of e.turrets)p.dead||Qt(e,t.slot,p)||Ne(p.x,p.y,h,d,x.x,x.y,lt+Q)&&ke(e,p);Jl(e,t.slot,h,d,x.x,x.y,"laser"),W(e,{t:"laser",id:u,x1:h,y1:d,x2:x.x,y2:x.y,slot:t.slot,shot:n}),W(e,{t:"shoot",x:h,y:d,k:"laser",slot:t.slot,shot:n}),t.cool=r.cooldown}else if(t.weapon==="sray"){const x=pn(e.maze,h,d,t.angle),u=e.nextId;e.nextId+=1;const p=new Set;for(const y of e.tanks)!y.alive||p.has(y.slot)||G(e,t.slot,y.slot)||!(y.slot===t.slot?Bo(x,y.x,y.y,tt(y)+Q):Ft(x,y.x,y.y,tt(y)+Q))||(p.add(y.slot),oe(e,y,t.slot,u,n,"sray"));for(const y of e.turrets)y.dead||Qt(e,t.slot,y)||Ft(x,y.x,y.y,lt+Q)&&ke(e,y);tc(e,t.slot,x,"sray"),W(e,{t:"ray",id:u,slot:t.slot,points:x,shot:n}),W(e,{t:"shoot",x:h,y:d,k:"sray",slot:t.slot,shot:n}),t.cool=r.cooldown}else{const x=Math.max(1,r.count),u=Qe(t.sprinting)*(t.turretSprinting?sa:1);for(let p=0;p<x;p+=1){let y=c;x>1&&(y+=(p-(x-1)/2)/((x-1)/2)*(r.spread/2)),t.weapon==="gatling"&&(y+=(Jt(e.rng)*2-1)*t.spread);const M={id:e.nextId,kind:t.weapon==="shell"?"shell":t.weapon,owner:t.slot,shot:n,x:h,y:d,vx:Math.cos(y)*r.speed*u,vy:Math.sin(y)*r.speed*u,life:r.life,bounced:!1,safe:No,homingTarget:null,speedScale:u,dead:!1};e.nextId+=1,e.bullets.push(M),M.kind==="remoteMissile"&&W(e,{t:"remoteLaunch",x:M.x,y:M.y,slot:t.slot,bullet:M.id,shot:n})}W(e,{t:"shoot",x:h,y:d,k:t.weapon,slot:t.slot,shot:n}),t.cool=r.cooldown,t.weapon==="gatling"&&(t.heat+=r.cooldown,t.spread=Math.min(Cr,t.spread+.014),t.heat>=ra&&(t.overheat=zr,t.heat=0))}r.ammo>0&&(t.ammo-=1,t.ammo<=0&&t.weapon!=="split"&&(t.weapon="shell",t.ammo=-1,t.spread=0,t.heat=0));const f=e.stats.seats[t.slot];f&&(f.shots+=1)}function Fa(e,t,n,o=0,a=ea,s=Q,r=!1){let l=n,i=!1,c=!1,h=0,d=!1,f=0;for(;l>1e-6&&f<128;){f+=1;const u=(Math.abs(t.vx)+Math.abs(t.vy))*l<3.2-1e-9?l:Math.min(l,3.2/Math.hypot(t.vx,t.vy)),p=t.vx*u,y=t.vy*u,M=()=>{if(o<=0)return;const g=Math.hypot(t.vx,t.vy);if(g<=1e-4)return;const I=Math.min(a,g+o)/g;t.vx*=I,t.vy*=I};if(!B(e,t.x+p,t.y,s))t.x+=p;else{if(r)return d=!0,{bx:!0,by:c,hits:h+1,stopped:d,wallX:t.x+p,wallY:t.y};t.vx=-t.vx,i=!0,h+=1,M()}if(!B(e,t.x,t.y+y,s))t.y+=y;else{if(r)return d=!0,{bx:i,by:!0,hits:h+1,stopped:d,wallX:t.x,wallY:t.y+y};t.vy=-t.vy,c=!0,h+=1,M()}l-=u}return{bx:i,by:c,hits:h,stopped:d}}function ql(e,t,n,o,a,s,r,l){const i=(x,u,p,y,M,g)=>(p-x)*(g-u)-(y-u)*(M-x);if(Math.max(Math.min(e,n),Math.min(a,r))>Math.min(Math.max(e,n),Math.max(a,r))||Math.max(Math.min(t,o),Math.min(s,l))>Math.min(Math.max(t,o),Math.max(s,l)))return!1;const c=i(e,t,n,o,a,s),h=i(e,t,n,o,r,l),d=i(a,s,r,l,e,t),f=i(a,s,r,l,n,o);return c*h<=0&&d*f<=0}function Ds(e,t,n,o){const a=qt(e.kind)+qt(n.kind);return Math.min(t.x,e.x)-Math.max(o.x,n.x)>a||Math.min(o.x,n.x)-Math.max(t.x,e.x)>a||Math.min(t.y,e.y)-Math.max(o.y,n.y)>a||Math.min(o.y,n.y)-Math.max(t.y,e.y)>a?!1:ql(t.x,t.y,e.x,e.y,o.x,o.y,n.x,n.y)?!0:Zt(e.x,e.y,o.x,o.y,n.x,n.y,a)||Zt(n.x,n.y,t.x,t.y,e.x,e.y,a)||Zt(t.x,t.y,o.x,o.y,n.x,n.y,a)||Zt(o.x,o.y,t.x,t.y,e.x,e.y,a)}function Rs(e,t){if(!t.dead){t.dead=!0,W(e,{t:"mineBlast",x:t.x,y:t.y,id:t.id,owner:t.owner,radius:Me});for(const n of e.tanks)!n.alive||G(e,t.owner,n.slot)||Math.hypot(n.x-t.x,n.y-t.y)>Me+tt(n)||oe(e,n,t.owner,void 0,void 0,"mine");for(const n of e.puppets)n.dead||qe(e,n,t.owner)||Math.hypot(n.x-t.x,n.y-t.y)>Me+at||jn(e,n,1)}}function $a(e,t){const n=tt(t),o=n+It/2;let a=an(e.maze,t.x,t.y,n,2.5);t.x=wt(a.x,o,e.maze.width-o),t.y=wt(a.y,o,e.maze.height-o);for(const s of e.turrets){if(s.dead||!Mn(e,s.owner,t.slot))continue;const r=t.x-s.x,l=t.y-s.y,i=Math.hypot(r,l),c=n+lt+.5;if(i>=c)continue;const h=i>.001?r/i:1,d=i>.001?l/i:0,f=wt(s.x+h*c,o,e.maze.width-o),x=wt(s.y+d*c,o,e.maze.height-o);B(e.maze,f,x,n)||(t.x=f,t.y=x)}for(let s=0;s<2&&B(e.maze,t.x,t.y,n);s+=1)a=an(e.maze,t.x,t.y,n,2.5),t.x=wt(a.x,o,e.maze.width-o),t.y=wt(a.y,o,e.maze.height-o)}function Zl(e,t){for(const n of e.smokes){if(n.dead)continue;n.life=Math.max(0,n.life-t);const o=xo-n.life;n.radius=Math.min(as,po+(as-po)*Math.min(1,o/Dr)),n.life<=0&&(n.dead=!0)}e.smokes=e.smokes.filter(n=>!n.dead)}const jl={fragment:"fragment",gatling:"gatling",homing:"homing",split:"split",nuke:"nuke",ricochet:"ricochet",trueDamage:"trueDamage"};function Qt(e,t,n){return t===n.owner||G(e,t,n.owner)}function gn(e,t,n){t.dead||t.weapon===n||(t.weapon=n,t.cool=n==="puppet"?Rn:0,t.coolMax=Yn(n),t.laserCharge=0,t.ammo=n==="laser"?ia:void 0,t.cloak=0,t.cloakCycle=n==="smoke"?zn:void 0,t.blinkCool=n==="blink"?ca:void 0,W(e,{t:"turretUpgrade",x:t.x,y:t.y,id:t.id,owner:t.owner,weapon:n}))}function ke(e,t,n=!1){if(!t.dead){if(n){t.hits=ys,t.immune=0,t.dead=!0,W(e,{t:"turretHit",x:t.x,y:t.y,id:t.id,owner:t.owner,hits:t.hits,immune:t.immune}),W(e,{t:"turretDestroy",x:t.x,y:t.y,id:t.id,owner:t.owner});return}t.immune<=0&&(t.hits+=1,t.immune=Or),W(e,{t:"turretHit",x:t.x,y:t.y,id:t.id,owner:t.owner,hits:t.hits,immune:t.immune}),t.hits>=ys&&(t.dead=!0,W(e,{t:"turretDestroy",x:t.x,y:t.y,id:t.id,owner:t.owner}))}}function Jl(e,t,n,o,a,s,r){for(const l of e.turrets)l.dead||!Qt(e,t,l)||Ne(l.x,l.y,n,o,a,s,lt+Q)&&gn(e,l,r)}function tc(e,t,n,o){for(const a of e.turrets)a.dead||!Qt(e,t,a)||Ft(n,a.x,a.y,lt+Q)&&gn(e,a,o)}function ec(e){return Yn(e)}function Ns(e,t){const n=t.weapon;if(!(t.weapon==="invisibility"||t.weapon==="sprint"||t.weapon==="puppet")){if(t.weapon==="freeze"||t.weapon==="frost"){t.cool=t.weapon==="freeze"?yo:0;return}if(t.weapon==="laser"){const o=Uo(e.maze,t.x,t.y,t.angle),a=e.nextId;e.nextId+=1;for(const s of e.tanks)s.alive&&Ne(s.x,s.y,t.x,t.y,o.x,o.y,tt(s)+Q)&&oe(e,s,t.owner,a,0,"laser",!0);for(const s of e.turrets)s===t||s.dead||Ne(s.x,s.y,t.x,t.y,o.x,o.y,lt+Q)&&ke(e,s);W(e,{t:"laser",x1:t.x,y1:t.y,x2:o.x,y2:o.y,id:a,slot:t.owner,shot:0}),t.laserCharge=0,t.ammo=Math.max(0,(t.ammo??ia)-1),t.ammo<=0&&(t.weapon="shell",t.ammo=void 0,W(e,{t:"turretDegrade",x:t.x,y:t.y,id:t.id,owner:t.owner,weapon:"shell"}))}else if(t.weapon==="sray"){const o=pn(e.maze,t.x,t.y,t.angle),a=e.nextId;e.nextId+=1;for(const s of e.tanks)!s.alive||s.slot===t.owner||G(e,t.owner,s.slot)||Ft(o,s.x,s.y,tt(s)+Q)&&oe(e,s,t.owner,a,0,"sray");for(const s of e.turrets)s===t||s.dead||Qt(e,t.owner,s)||Ft(o,s.x,s.y,lt+Q)&&ke(e,s);W(e,{t:"ray",points:o,id:a,slot:t.owner,shot:0})}else{const o=t.weapon==="demolition"||t.weapon==="smoke"||t.weapon==="electricArc"||t.weapon==="blink"?it.shell:it[t.weapon],a=o.speed,s=Math.max(1,o.count),r=t.weapon==="nuke"?Po:Q,l=Zn(e.maze,t.x,t.y,t.angle,lt,r),i=t.weapon==="electricArc"?"electricArcShot":t.weapon==="shell"||t.weapon==="demolition"||t.weapon==="smoke"||t.weapon==="blink"?"shell":t.weapon;for(let c=0;c<s;c+=1){let h=t.angle;s>1&&(h+=(c-(s-1)/2)/((s-1)/2)*(o.spread/2)),e.bullets.push({id:e.nextId,kind:i,owner:t.owner,shot:0,x:l.x,y:l.y,vx:Math.cos(h)*a,vy:Math.sin(h)*a,life:o.life,bounced:!1,safe:0,homingTarget:null,speedScale:1,origin:"turret",turretWeapon:t.weapon,dead:!1}),e.nextId+=1}}t.coolMax=ec(t.weapon),t.cool=t.coolMax,t.laserCharge=0,W(e,{t:"turretFire",x:t.x,y:t.y,id:t.id,owner:t.owner}),W(e,{t:"shoot",x:t.x,y:t.y,k:n,slot:t.owner,shot:0})}}function Co(e){for(const t of e.tanks)t.turretFrosted=0,t.turretSprinting=!1,t.turretCloaked=!1;for(const t of e.turrets){if(t.dead)continue;const n=t.weapon==="invisibility"?aa:Ro(e.maze,e.time-(t.spawnedAt??0),e.turretRangeGrowthRate,e.turretRangeGrowthSeconds);for(const o of e.tanks){if(!o.alive||Math.hypot(o.x-t.x,o.y-t.y)>n)continue;const a=o.slot===t.owner||G(e,t.owner,o.slot);t.weapon==="frost"&&!a&&(o.turretFrosted=Math.max(o.turretFrosted,.025)),t.weapon==="sprint"&&a&&(o.turretSprinting=!0),t.weapon==="invisibility"&&a&&(o.turretCloaked=!0)}}}function nc(e,t){for(const n of e.turrets){if(n.dead||n.weapon!=="smoke")continue;const o=n.cloakCycle??zn;(n.cloak??0)>0?(n.cloak=Math.max(0,(n.cloak??0)-t),n.cloakCycle=zn):(n.cloakCycle=Math.max(0,o-t),(n.cloakCycle??0)<=1e-6&&(n.cloak=Ur,n.cloakCycle=zn))}}function oc(e,t){nc(e,t),Co(e);for(const n of e.turrets){if(n.dead)continue;n.cool=Math.max(0,n.cool-t),n.immune=Math.max(0,n.immune-t),n.coolMax??=Yn(n.weapon);const o=n.weapon==="invisibility"?aa:Ro(e.maze,e.time-(n.spawnedAt??0),e.turretRangeGrowthRate,e.turretRangeGrowthSeconds);if(n.weapon==="blink"&&(n.blinkCool=Math.max(0,(n.blinkCool??0)-t),n.blinkCool<=0)){const f=Bl(e,n);if(f){const x=Math.atan2(f.y-n.y,f.x-n.x),u=Ul(e,n,x),p=n.x,y=n.y;n.x=u.x,n.y=u.y,n.blinkCool=ca,W(e,{t:"blink",x1:p,y1:y,x2:n.x,y2:n.y,slot:n.owner})}}if(n.weapon==="puppet"){n.cool<=0&&Fl(e,n,o)&&(n.cool=Rn,n.coolMax=Rn);continue}if(n.weapon==="invisibility"||n.weapon==="sprint"||n.weapon==="frost")continue;if(n.weapon==="freeze"){if(n.cool<=0){for(const f of e.tanks)!f.alive||f.slot===n.owner||G(e,n.owner,f.slot)||Math.hypot(f.x-n.x,f.y-n.y)>o||(f.frozen=Math.min(ko,f.frozen+jt),W(e,{t:"freeze",x:f.x,y:f.y,slot:f.slot,duration:jt}));n.cool=yo,n.coolMax=yo}continue}if(n.weapon==="laser"&&(n.laserCharge??0)>0){n.laserCharge=Math.max(0,(n.laserCharge??0)-t),(n.laserCharge??0)<=1e-6&&Ns(e,n);continue}let a=null,s=null,r=null;const l=n.weapon==="laser"||n.weapon==="homing"||n.weapon==="demolition"||n.weapon==="electricArc"||n.weapon==="ricochet"||n.weapon==="sray";let i=o;for(const f of e.puppets){if(f.dead||f.owner===n.owner||G(e,n.owner,f.owner))continue;const x=Math.hypot(f.x-n.x,f.y-n.y);x>i||V(e,n.owner,f.x,f.y)||!l&&!pt(e.maze,n.x,n.y,f.x,f.y)||(i=x,r=f)}if(!r){i=o;for(const f of e.tanks){if(!f.alive||f.slot===n.owner||f.cloak>0||f.turretCloaked||G(e,n.owner,f.slot))continue;const x=Math.hypot(f.x-n.x,f.y-n.y);x>i||V(e,n.owner,f.x,f.y)||!l&&!pt(e.maze,n.x,n.y,f.x,f.y)||(i=x,a=f)}}if(!r&&!a){i=o;for(const f of e.turrets){if(f===n||f.dead||(f.cloak??0)>0||Qt(e,n.owner,f))continue;const x=Math.hypot(f.x-n.x,f.y-n.y);if(!(x>i||V(e,n.owner,f.x,f.y))){if(n.weapon==="sray"){const u=Math.atan2(f.y-n.y,f.x-n.x),p=pn(e.maze,n.x,n.y,u);if(!Ft(p,f.x,f.y,lt+Q))continue}else if(!l&&!pt(e.maze,n.x,n.y,f.x,f.y))continue;i=x,s=f}}}const c=r??a??s;if(!c)continue;let d=Math.atan2(c.y-n.y,c.x-n.x)-n.angle;for(;d>Math.PI;)d-=Math.PI*2;for(;d<-Math.PI;)d+=Math.PI*2;if(n.angle=ne(n.angle+wt(d,-Rt*t,Rt*t)),!(Math.abs(d)>.12||n.cool>0)){if(n.weapon==="laser"){n.laserCharge=fo;continue}Ns(e,n)}}Co(e),e.turrets=e.turrets.filter(n=>!n.dead)}function sc(e,t){for(const n of e.firePools)if(!n.dead){if(n.x+=n.vx*t,n.y+=n.vy*t,n.damageCool=Math.max(0,n.damageCool-t),n.x<-n.radius||n.x>e.maze.width+n.radius||n.y<-n.radius||n.y>e.maze.height+n.radius){n.dead=!0;continue}if(!(n.damageCool>0)){for(const o of e.tanks)!o.alive||o.slot===n.owner||G(e,n.owner,o.slot)||Math.hypot(o.x-n.x,o.y-n.y)>n.radius+tt(o)||(W(e,{t:"firePoolHit",id:n.id,x:o.x,y:o.y,owner:n.owner,target:"tank"}),oe(e,o,n.owner,n.id,0,"firePool"));for(const o of e.turrets)o.dead||Qt(e,n.owner,o)||Math.hypot(o.x-n.x,o.y-n.y)>n.radius+lt||(W(e,{t:"firePoolHit",id:n.id,x:o.x,y:o.y,owner:n.owner,target:"turret"}),ke(e,o));for(const o of e.puppets)o.dead||qe(e,o,n.owner)||Math.hypot(o.x-n.x,o.y-n.y)>n.radius+at||(W(e,{t:"firePoolHit",id:n.id,x:o.x,y:o.y,owner:n.owner,target:"puppet"}),jn(e,o,1));n.damageCool=Pr}}e.firePools=e.firePools.filter(n=>!n.dead)}function ac(e,t){for(const n of e.electricArcs){if(n.dead)continue;if(n.walls=n.walls.filter(u=>Pe(e.maze,u)),n.walls.length===0){n.dead=!0;continue}const o=n.tankContactCooldowns??new Map,a=n.turretContactCooldowns??new Map,s=n.puppetContactCooldowns??new Map;n.tankContactCooldowns=o,n.turretContactCooldowns=a,n.puppetContactCooldowns=s;const r=(u,p,y)=>n.walls.some(M=>{const g=ge(e.maze,M);return Zt(u,p,g.x1,g.y1,g.x2,g.y2,y+It/2+1)}),l=u=>{W(e,{t:"electricArcHit",id:n.id,x:u.x,y:u.y,owner:n.owner,target:"tank"}),oe(e,u,n.owner,n.id,0,"electricArc"),o.set(u.slot,no)},i=u=>{W(e,{t:"electricArcHit",id:n.id,x:u.x,y:u.y,owner:n.owner,target:"turret"}),ke(e,u),a.set(u.id,no)},c=u=>{W(e,{t:"electricArcHit",id:n.id,x:u.x,y:u.y,owner:n.owner,target:"puppet"}),jn(e,u,1),s.set(u.id,no)},h=new Set;for(const u of e.tanks){if(!u.alive||u.slot===n.owner||G(e,n.owner,u.slot)||!r(u.x,u.y,tt(u)))continue;h.add(u.slot);const p=o.get(u.slot);if(p===void 0)l(u);else{const y=Math.max(0,p-t);y<=1e-6?l(u):o.set(u.slot,y)}}for(const u of o.keys())h.has(u)||o.delete(u);const d=new Set;for(const u of e.turrets){if(u.dead||Qt(e,n.owner,u)||!r(u.x,u.y,lt))continue;d.add(u.id);const p=a.get(u.id);if(p===void 0)i(u);else{const y=Math.max(0,p-t);y<=1e-6?i(u):a.set(u.id,y)}}for(const u of a.keys())d.has(u)||a.delete(u);const f=new Set;for(const u of e.puppets){if(u.dead||qe(e,u,n.owner)||!r(u.x,u.y,at))continue;f.add(u.id);const p=s.get(u.id);if(p===void 0)c(u);else{const y=Math.max(0,p-t);y<=1e-6?c(u):s.set(u.id,y)}}for(const u of s.keys())f.has(u)||s.delete(u);const x=[...o.values(),...a.values(),...s.values()];n.damageCool=x.length>0?Math.min(...x):0}e.electricArcs=e.electricArcs.filter(n=>!n.dead)}function rc(e,t){for(const n of e.mines)if(!n.dead&&(n.arm=Math.max(0,n.arm-t),n.age=(n.age??0)+t,!(n.arm>0))){for(const o of e.tanks)if(!(!o.alive||G(e,n.owner,o.slot))&&!(Math.hypot(o.x-n.x,o.y-n.y)>_n+tt(o))){Rs(e,n);break}if(!n.dead){for(const o of e.puppets)if(!(o.dead||qe(e,o,n.owner))&&!(Math.hypot(o.x-n.x,o.y-n.y)>_n+at)){Rs(e,n);break}}}e.mines=e.mines.filter(n=>!n.dead)}function ie(e,t,n){t.dead||(t.dead=!0,W(e,{t:"remoteEnd",x:t.x,y:t.y,slot:t.owner,bullet:t.id,reason:n}))}function lc(e,t,n,o,a,s){let r=null,l=1/0;for(const i of e.tanks){if(!i.alive||i.slot===t.owner&&t.safe>0||!Zt(i.x,i.y,n,o,a,s,tt(i)+qt(t.kind))||!pt(e.maze,n,o,i.x,i.y))continue;const c=Math.hypot(i.x-n,i.y-o);c<l&&(l=c,r=i)}return r}function cc(e,t,n){for(const o of e.bullets){if(o.dead||o.kind!=="remoteMissile")continue;if(!e.tanks[o.owner]?.alive){ie(e,o,"ownerDead");continue}const s=t.get(o.owner)??tn;o.safe>0&&(o.safe=Math.max(0,o.safe-n));const r=Sr*(o.speedScale??1),l=s.aimX!==void 0&&s.aimY!==void 0?Math.atan2(s.aimY-o.y,s.aimX-o.x):null;if(l!==null){const d=Math.atan2(o.vy,o.vx),f=wt(ne(l-d),-eo*n,eo*n),x=d+f;o.vx=Math.cos(x)*r,o.vy=Math.sin(x)*r}else if(s.steer!==0){const d=ne(Math.atan2(o.vy,o.vx)+wt(s.steer,-1,1)*eo*n);o.vx=Math.cos(d)*r,o.vy=Math.sin(d)*r}const i=o.x+o.vx*n,c=o.y+o.vy*n,h=lc(e,o,o.x,o.y,i,c);if(h){o.x=h.x,o.y=h.y,ie(e,o,"hit"),oe(e,h,o.owner,o.id,o.shot,o.kind,!0,!1,o.bounced);continue}if(B(e.maze,i,c,Q)){o.x=i,o.y=c,ie(e,o,"wall");continue}o.x=i,o.y=c,o.life-=n,o.life<=0&&ie(e,o,"expire")}}function ic(e,t,n){const o=n??new Map;if(!n)for(const s of e.bullets)o.set(s.id,{x:s.x,y:s.y});let a=3;for(const s of e.bullets){if(s.dead)continue;if(s.kind==="homing")if(it.homing.life-s.life>=_r||s.origin==="turret"&&s.turretWeapon==="homing"){const f=Sl(s,e.tanks.filter(u=>u.slot!==s.owner&&u.cloak<=0&&!u.turretCloaked&&!G(e,s.owner,u.slot)&&!V(e,s.owner,u.x,u.y)),e.maze);s.homingTarget=f;const x=f===null?null:e.tanks[f];if(x){const u=_l(s,x,e.maze);Ca(s,u,it.homing.homingTurn,t,it.homing.trackSpeed*(s.speedScale??1))}}else s.homingTarget=null;if(s.kind==="remoteMissile")continue;const r=s.speedScale??1,l=Fa(e.maze,s,t,s.kind==="ricochet"?it.ricochet.speed*.5*r:0,ea*r,qt(s.kind),s.kind==="fragment"),i=s.origin==="turret"&&s.turretWeapon==="demolition"&&(l.bx||l.by)?Ms(e.maze,s.x,s.y,qt(s.kind)+2):null,c=s.kind==="electricArcShot"&&(l.bx||l.by)?(()=>{const h=Ms(e.maze,s.x,s.y,qt(s.kind)+2);return h&&!Rl(e,s.owner,h)?h:null})():null;if(l.stopped){s.x=l.wallX??s.x,s.y=l.wallY??s.y,s.dead=!0,W(e,{t:"fragmentEnd",x:s.x,y:s.y,owner:s.owner,bullet:s.id,shot:s.shot});continue}if((l.bx||l.by)&&(s.bounced=!0,!i&&!c&&(e.stats.bounces+=1)),(l.bx||l.by)&&!i&&!c&&a>0&&(a-=1,W(e,{t:"bounce",x:s.x,y:s.y,owner:s.owner})),i){if(e.disableWallEdits){s.dead=!0;continue}ya(e.maze,i,!1),_a(e,i,!1);const h=ge(e.maze,i);W(e,{t:"wallBreak",x:h.cx,y:h.cy,wall:i,slot:s.owner}),s.dead=!0;continue}if(c){e.disableWallEdits||kl(e,s.owner,c),s.dead=!0;continue}s.kind==="splitShard"&&(l.bx||l.by)&&(s.dead=!0),!s.dead&&(s.kind!=="splitShard"&&(s.life-=t),s.safe>0&&(s.safe-=t),s.kind!=="splitShard"&&s.life<=0&&(s.kind==="split"?en(e,s):s.dead=!0))}for(let s=0;s<e.bullets.length;s+=1){const r=e.bullets[s];if(r.dead)continue;const l=o.get(r.id)??{x:r.x,y:r.y};for(let i=s+1;i<e.bullets.length;i+=1){const c=e.bullets[i];if(c.dead||c.owner===r.owner||G(e,r.owner,c.owner))continue;const h=r.kind==="trueDamage",d=c.kind==="trueDamage";if(h||d){const y=o.get(c.id)??{x:c.x,y:c.y};if(!Ds(r,l,c,y))continue;const M=h?r:c,g=h?c:r;if(h&&d?(r.dead=!0,c.dead=!0):g.kind==="nuke"?M.dead=!0:g.dead=!0,W(e,{t:"clash",x:(r.x+c.x)/2,y:(r.y+c.y)/2,owner:r.owner,a:r.id,b:c.id,shotA:r.shot,shotB:c.shot}),h&&!r.dead||r.kind==="nuke"&&!r.dead)continue;break}if(!(r.kind==="nuke"||c.kind==="nuke")&&(r.kind==="splitShard"||c.kind==="splitShard")||(r.kind==="remoteMissile"||c.kind==="remoteMissile")&&r.kind!=="nuke"&&c.kind!=="nuke")continue;const x=o.get(c.id)??{x:c.x,y:c.y};if(!Ds(r,l,c,x))continue;if(r.kind==="nuke"||c.kind==="nuke"){if(r.kind==="nuke"&&c.kind==="nuke")r.dead=!0,c.dead=!0;else{const y=r.kind==="nuke"?r:c,M=r.kind==="nuke"?c:r;if(M.dead=!0,y.dead)break}if(W(e,{t:"clash",x:(r.x+c.x)/2,y:(r.y+c.y)/2,owner:r.owner,a:r.id,b:c.id,shotA:r.shot,shotB:c.shot}),r.kind==="nuke"&&c.kind!=="nuke")continue;break}const u=r.kind==="ricochet"?r:c.kind==="ricochet"?c:null,p=u===r?c:r;u?p.dead=!0:(r.kind==="split"?en(e,r):r.dead=!0,c.kind==="split"?en(e,c):c.dead=!0),W(e,{t:"clash",x:(r.x+c.x)/2,y:(r.y+c.y)/2,owner:r.owner,a:r.id,b:c.id,shotA:r.shot,shotB:c.shot});break}}for(const s of e.bullets){if(s.dead)continue;const r=o.get(s.id)??{x:s.x,y:s.y};for(const l of e.turrets){if(l.dead||!Zt(l.x,l.y,r.x,r.y,s.x,s.y,lt+qt(s.kind)))continue;if(s.owner===l.owner||G(e,s.owner,l.owner)){const c=s.origin==="turret"?void 0:jl[s.kind];if(c){gn(e,l,c),s.kind==="remoteMissile"?ie(e,s,"hit"):s.dead=!0;break}continue}ke(e,l,s.kind==="trueDamage"),s.kind==="remoteMissile"?ie(e,s,"wall"):s.dead=!0;break}}for(const s of e.bullets){if(s.dead)continue;const r=o.get(s.id)??{x:s.x,y:s.y};for(const l of e.puppets){const i=l.owner===s.owner&&s.origin===void 0;if(!(l.dead||qe(e,l,s.owner)&&!i)&&Zt(l.x,l.y,r.x,r.y,s.x,s.y,at+qt(s.kind))){jn(e,l,s.kind==="trueDamage"?Math.max(1,l.hp):1),s.kind==="remoteMissile"?ie(e,s,"hit"):s.dead=!0;break}}}for(const s of e.bullets){if(s.dead)continue;const r=o.get(s.id)??{x:s.x,y:s.y},l=s.kind==="remoteMissile",i=s.origin==="turret",c=s.origin==="puppet";for(const h of e.tanks)if(h.alive&&!(l&&h.slot===s.owner&&s.safe>0)&&!((i||c)&&h.slot===s.owner)&&!(!l&&(i||c)&&G(e,s.owner,h.slot))&&!(!l&&G(e,s.owner,h.slot))&&!(!l&&h.slot===s.owner&&(!s.bounced||s.safe>0))&&Zt(h.x,h.y,r.x,r.y,s.x,s.y,tt(h)+qt(s.kind))){if(s.kind==="freezeShot"||s.kind==="frostShot"){s.dead=!0,h.shield>0?(h.shield=Math.max(0,h.shield-1),W(e,{t:"shieldHit",x:h.x,y:h.y,slot:h.slot,layers:h.shield,bullet:s.id})):s.kind==="freezeShot"?(h.frozen=Math.min(ko,h.frozen+jt),W(e,{t:"freeze",x:h.x,y:h.y,slot:h.slot,duration:jt})):(h.frosted=Math.min(la,h.frosted+Dn),W(e,{t:"frost",x:h.x,y:h.y,slot:h.slot,duration:Dn}));break}s.kind==="split"?en(e,s):l?ie(e,s,"hit"):s.dead=!0,oe(e,h,s.owner,s.id,s.shot,s.kind,l,s.kind==="trueDamage",s.bounced);break}}e.bullets=e.bullets.filter(s=>!s.dead),e.puppets=e.puppets.filter(s=>!s.dead)}function Ko(e,t,n){if(n.weapon==="shield")t.shield=Math.min(ta,t.shield+1);else if(ve(n.weapon)){ve(t.weapon)&&(t.utilityQueue.push(t.weapon),t.weapon="shell",t.ammo=-1);const a=Math.max(1,it[n.weapon].ammo);for(let s=0;s<a;s+=1)t.utilityQueue.push(n.weapon)}else t.weapon=n.weapon,t.ammo=it[n.weapon].ammo,t.spread=0,t.heat=0,t.overheat=0,t.laserCharge=0,t.laserShot=0;const o=e.stats.seats[t.slot];o&&(o.pickups+=1),n.taken=!0,W(e,{t:"pickup",x:n.x,y:n.y,slot:t.slot,k:n.weapon,crateId:n.id})}function fc(e,t){for(const n of e.crates)n.taken||n.expire===void 0||(n.expire=Math.max(0,n.expire-t),n.expire<=1e-6&&(n.taken=!0));if(e.crates=e.crates.filter(n=>!n.taken),e.crateTimer-=t,e.crateTimer<=0){const n=Do(e.players,e.crateRefreshRate);e.crates.filter(a=>!a.taken).length<n.max?(Da(e),e.crateTimer=n.interval):e.crateTimer=2}for(const n of e.crates)if(!n.taken){if(n.fall>0){n.fall-=t;continue}for(const o of e.tanks)if(o.alive&&!(e.claimHumanHits&&!o.isBot)&&!(Math.hypot(o.x-n.x,o.y-n.y)>yn)){Ko(e,o,n);break}}e.crates=e.crates.filter(n=>!n.taken)}function hc(e){const t=(a,s,r)=>{const l=tt(a);return s<l||r<l||s>e.maze.width-l||r>e.maze.height-l||B(e.maze,s,r,l)?!1:(a.x=s,a.y=r,!0)},n=(a,s,r)=>s<at||r<at||s>e.maze.width-at||r>e.maze.height-at||B(e.maze,s,r,at)?!1:(a.x=s,a.y=r,!0),o=(a,s,r,l,i,c,h,d)=>{let f=l-a,x=i-s;const u=Math.hypot(f,x);let p=u;const y=r+c;if(p>=y)return;p<.001&&(f=1,x=0,p=1);const M=f/p,g=x/p,w=y-u+.05;d(l+M*w,i+g*w)||h(a-M*w,s-g*w)||(d(l+M*w*.5,i+g*w*.5),h(a-M*w*.5,s-g*w*.5))};for(const a of e.tanks)if(a.alive)for(const s of e.puppets)s.dead||o(a.x,a.y,tt(a),s.x,s.y,at,(r,l)=>t(a,r,l),(r,l)=>n(s,r,l));for(let a=0;a<e.puppets.length;a+=1){const s=e.puppets[a];if(!s.dead)for(let r=a+1;r<e.puppets.length;r+=1){const l=e.puppets[r];l.dead||o(s.x,s.y,at,l.x,l.y,at,(i,c)=>n(s,i,c),(i,c)=>n(l,i,c))}}}function uc(e){const t=e.tanks.filter(o=>o.alive),n=.9;for(let o=0;o<t.length;o+=1)for(let a=o+1;a<t.length;a+=1){const s=t[o],r=t[a];if(We(e,s,r))continue;const l=r.x-s.x,i=r.y-s.y,c=Math.hypot(l,i),h=tt(s)+tt(r);if(c>=h||c===0)continue;const d=Math.min((h-c)/2,n),f=l/c*d,x=i/c*d,u=(p,y,M)=>{const g=tt(p);B(e.maze,p.x+y,p.y+M,g)||(p.x+=y,p.y+=M);const w=an(e.maze,p.x,p.y,g,1.5);p.x=w.x,p.y=w.y};u(s,-f,-x),u(r,f,x)}for(const o of t){for(const r of e.turrets){if(r.dead||!Mn(e,r.owner,o.slot))continue;const l=tt(o),i=o.x-r.x,c=o.y-r.y,h=Math.hypot(i,c),d=l+lt;if(h>=d||h===0)continue;const f=d-h,x=i/h,u=c/h;B(e.maze,o.x+x*f,o.y+u*f,l)||(o.x+=x*f,o.y+=u*f)}const s=tt(o)+It/2;o.x=wt(o.x,s,e.maze.width-s),o.y=wt(o.y,s,e.maze.height-s)}}function Ha(e){if(e.training)return;const t=e.tanks.filter(o=>o.alive);if(e.mode==="coop"){const o=new Set(t.map(r=>r.team).filter(r=>r!==null));if(o.size>1)return;const a=o.size===1?[...o][0]:-1,s=a>=0?t.find(r=>r.team===a)?.slot??-1:-1;if(e.winnerTeam=a,e.winner=s,a===0||a===1){e.teamScores&&(e.teamScores[a]+=1);for(const r of e.tanks)r.team===a&&(r.score+=1)}e.phase="result",e.countdown=rs;for(const r of e.bullets)r.dead=!0;e.bullets=[],e.mines=[],e.smokes=[],e.turrets=[],e.puppets=[],W(e,{t:"roundEnd",winner:s,team:a===0||a===1?a:void 0});return}if(t.length>1)return;const n=t.length===1?t[0].slot:-1;e.winnerTeam=-1,e.winner=n,n>=0&&(e.tanks[n].score+=1),e.phase="result",e.countdown=rs;for(const o of e.bullets)o.dead=!0;e.bullets=[],e.mines=[],e.smokes=[],e.turrets=[],e.puppets=[],W(e,{t:"roundEnd",winner:n})}function dc(e,t,n,o){if(!(!t.alive||e.phase!=="fight")){for(const a of e.crates)if(!(a.taken||a.fall>0)&&Zt(a.x,a.y,n,o,t.x,t.y,yn)){Ko(e,t,a),a.taken=!0;return}}}function Yi(e,t,n,o,a,s){const r=e.tanks[n];if(!r?.alive||e.phase!=="fight")return s&&(s.reason="phase-or-tank"),!1;const l=e.crates.find(f=>f.id===t&&!f.taken);if(!l)return s&&(s.reason="crate-missing"),!1;const i=a??r,c=a?he:U*2;if(o&&(!Number.isFinite(o.x)||!Number.isFinite(o.y)||Math.hypot(o.x-i.x,o.y-i.y)>c))return s&&(s.reason="contact-lead"),!1;const h=o?.x??i.x,d=o?.y??i.y;return Math.hypot(h-l.x,d-l.y)>yn?(s&&(s.reason="contact-range"),!1):(Ko(e,r,l),e.crates=e.crates.filter(f=>f.id!==t),!0)}function Qi(e,t,n,o=-1,a=!1,s=!1,r){const l=e.tanks[n],i=Oa(t,n);if(!l?.alive||e.phase!=="fight"||e.consumedHitTokens.has(i))return!1;const c=e.bullets.find(u=>u.id===t&&!u.dead);if(!c&&!a)return!1;const h=c?.owner??o,d=c?.kind==="remoteMissile"||s;if(!d&&G(e,h,n))return!1;e.consumedHitTokens.add(i);const f=c?.kind??r,x=c?.bounced;return c&&(c.kind==="remoteMissile"?ie(e,c,"hit"):c.dead=!0,e.bullets=e.bullets.filter(u=>u.id!==t)),oe(e,l,h,t,c?.shot,f,d,f==="trueDamage",x),Ha(e),!0}function yc(e,t,n,o){if(El(e,o),e.tick+=1,e.time+=n,e.phase==="freeze"){e.countdown-=n,e.countdown<=0&&(e.phase="fight");return}if(e.phase==="result"){if(e.countdown-=n,e.countdown<=0){const r=e.winner,l=e.winnerTeam,i=l===0||l===1?e.teamScores?.[l]??0:0,c=e.mode==="coop"?(l===0||l===1)&&i>=e.targetScore?l:-1:r>=0&&e.tanks[r].score>=e.targetScore?r:-1;c>=0?(e.phase="matchEnd",W(e,{t:"matchEnd",winner:r,team:e.mode==="coop"?c:void 0})):Ra(e,e.round+1)}return}if(e.phase==="matchEnd")return;Co(e);const a=new Map;for(const r of e.tanks){if(!r.alive)continue;r.cloak>0&&(r.cloak=Math.max(0,r.cloak-n)),r.frosted>0&&(r.frosted=Math.max(0,r.frosted-n)),r.frozen>0&&(r.frozen=Math.max(0,r.frozen-n)),r.sprinting>0&&(r.sprinting=Math.max(0,r.sprinting-n)),r.collapsed>0&&(r.collapsed=Math.max(0,r.collapsed-n),r.collapsed===0&&$a(e,r)),r.expanded>0&&(r.expanded=Math.max(0,r.expanded-n)),r.turretFrosted>0&&(r.turretFrosted=Math.max(0,r.turretFrosted-n)),r.utilityCooldown>0&&(r.utilityCooldown=Math.max(0,r.utilityCooldown-n));const l=r.isBot&&r.frozen>0?tn:r.isBot?(Ho.get(e)?.[r.slot]??(r.aiKind==="alpha"&&r.utilityQueue.length>0?Qa:Ui))(e,r):t.get(r.slot)??tn,i=e.bullets.find(w=>!w.dead&&w.kind==="remoteMissile"&&w.owner===r.slot),c=!!i;let h=l;if(r.isBot&&i&&e.tanks.length>1){let w=null,I=1/0;for(const A of e.tanks){if(!A.alive||!et(e,r,A))continue;const T=Math.hypot(A.x-i.x,A.y-i.y);T<I&&(I=T,w=A)}w&&(h={throttle:1,steer:0,fire:!1,aimX:w.x,aimY:w.y})}a.set(r.slot,r.frozen>0?tn:h);const d=r.frozen>0||c?tn:l,f=d.fire,x=r.frozen>0?!1:d.firePressed??(f&&!r.fireHeld);x&&(r.utilityPressLock=!1);const u=!r.isBot&&x&&r.frozen<=0&&(r.utilityQueue[0]==="blink"||r.utilityQueue.length===0&&r.weapon==="blink");r.fireHeld=r.frozen>0||c?!1:f;const p=r.x,y=r.y,M=[...e.tanks.filter(w=>w!==r&&!We(e,r,w)).map(w=>({x:w.x,y:w.y,alive:w.alive,radius:tt(w)})),...e.turrets.filter(w=>!w.dead&&Mn(e,w.owner,r.slot)).map(w=>({x:w.x,y:w.y,alive:!0,radius:lt})),...e.puppets.filter(w=>!w.dead).map(w=>({x:w.x,y:w.y,alive:!0,radius:at}))];if(!r.isBot&&d.pose&&!c){const w=d.pose,I=u?r.x:w.x,A=u?r.y:w.y,T=Number.isFinite(I)&&Number.isFinite(A)&&Number.isFinite(w.angle),O=tt(r),C=T&&I>=O&&A>=O&&I<=e.maze.width-O&&A<=e.maze.height-O&&!B(e.maze,I,A,O),E=T&&!Xe(I,A,r.x,r.y,M,O);if(C&&E&&r.frozen<=0){const D=(r.frosted>0?dn:1)*(r.sprinting>0?Ve:1);r.x=I,r.y=A,r.angle=ne(w.angle),r.speed=d.throttle>0?d.throttle*he*D:d.throttle<0?d.throttle*Xn*D:0}else if(r.frozen<=0)Wa(e,r,l,n,M);else r.speed=0;r.cool=Math.max(0,r.cool-n),r.overheat=Math.max(0,r.overheat-n),r.weapon==="gatling"&&!d.fire&&(r.heat=Math.max(0,r.heat-n*1.5),r.spread=Math.max(0,r.spread-n*.5))}else Wa(e,r,d,n,M);if(r.weapon==="gatling"&&!d.fire&&(r.heat=Math.max(0,r.heat-n*1.5),r.spread=Math.max(0,r.spread-n*.5)),(!e.claimHumanHits||r.isBot)&&dc(e,r,p,y),r.frozen<=0){const w=r.utilityQueue[0];r.isBot?!!w&&r.utilityCooldown<=0&&Io(e,r,w,f)?(Ae(e,r,d.seq??0),r.utilityCooldown=.35,r.aiKind==="alpha"&&(r.fireHeld=!1)):w?r.aiKind==="alpha"&&(r.fireHeld=!1):ve(r.weapon)?Io(e,r,r.weapon)&&Ae(e,r,d.seq??0):r.laserCharge>0?(r.laserCharge=Math.max(0,r.laserCharge-n),r.laserCharge<=1e-6&&Ae(e,r,r.laserShot,!1)):(it[r.weapon].rate>0&&f||x)&&(r.weapon==="laser"?r.cool<=0&&r.overheat<=0&&(r.laserCharge=fo,r.laserShot=d.seq??0):Ae(e,r,d.seq??0,!1)):w||ve(r.weapon)?x&&(Ae(e,r,d.seq??0),r.utilityPressLock=!0):r.laserCharge>0?(r.laserCharge=Math.max(0,r.laserCharge-n),r.laserCharge<=1e-6&&Ae(e,r,r.laserShot,!1)):r.utilityPressLock||(it[r.weapon].rate>0&&f||x)&&(r.weapon==="laser"?r.cool<=0&&r.overheat<=0&&(r.laserCharge=fo,r.laserShot=d.seq??0):Ae(e,r,d.seq??0,!1))}const g=e.stats.seats[r.slot];g&&(g.aliveMs+=n*1e3,g.move+=Math.abs(r.speed)*n)}for(let r=0;r<2;r+=1)uc(e),hc(e);Xl(e,n);const s=new Map;for(const r of e.bullets)s.set(r.id,{x:r.x,y:r.y});cc(e,a,n),ic(e,n,s),sc(e,n),oc(e,n),ac(e,n),rc(e,n),Zl(e,n),fc(e,n),Ha(e)}function xc(e){const t=e.events;return e.events=[],t}const ks=new WeakMap,Be=new WeakMap,Ga=new WeakSet,fe=(e,t)=>Math.hypot(e.x-t.x,e.y-t.y),Ws=Me+U+8;function Os(e,t){return e.mines.length>0&&Be.has(t)}function ln(e,t,n,o=!1){const a=n.x-t.x,s=n.y-t.y,r=a*a+s*s;for(const{mine:l,radius:i}of e){const c=t.x-l.x,h=t.y-l.y,d=c*a+h*s;if(o&&c*c+h*h<=i*i&&d>=-1e-6&&r>0)continue;const f=bt(-d/(r||1),0,1);if((c+a*f)**2+(h+s*f)**2<=i*i)return!1}return!0}function pc(e,t){const n=[];for(const a of e.mines){if(a.dead||G(e,a.owner,t.slot)||fe(t,a)>520)continue;const s=a.arm<=.65?Fo(e,a,t,.65):_n+U;n.push({mine:a,radius:s+8})}return n}const sn=(e,t)=>({x:(t%e.cols+.5)*e.step,y:(Math.floor(t/e.cols)+.5)*e.step});function Mc(e,t,n){let o=ks.get(e);o||ks.set(e,o=new Map);const a=o.get(n);if(a)return a;const s=e.walk.slice(),r=e.links.slice(),l=new Set;for(const{mine:c,radius:h}of t){const d=h+e.step*2,f=Math.max(0,Math.floor((c.x-d)/e.step)),x=Math.min(e.cols-1,Math.floor((c.x+d)/e.step)),u=Math.max(0,Math.floor((c.y-d)/e.step)),p=Math.min(e.rows-1,Math.floor((c.y+d)/e.step));for(let y=u;y<=p;y++)for(let M=f;M<=x;M++){const g=y*e.cols+M;l.add(g),fe(sn(e,g),c)<=h&&(s[g]=0)}}for(const c of l){const h=sn(e,c);r[c]=s[c]?e.links[c].filter(d=>s[d]&&ln(t,h,sn(e,d))):[]}const i={...e,walk:s,links:r,fields:new Map,fieldLimit:12};return o.size>=4&&o.delete(o.keys().next().value),o.set(n,i),i}function Us(e,t,n,o=()=>!0){const a=e.step,s=Math.floor(t.x/a),r=Math.floor(t.y/a),l=Math.ceil(n/a);let i=-1,c=n;for(let h=Math.max(0,r-l);h<=Math.min(e.rows-1,r+l);h++)for(let d=Math.max(0,s-l);d<=Math.min(e.cols-1,s+l);d++){const f=h*e.cols+d;if(!e.walk[f])continue;const x=sn(e,f),u=fe(t,x);u>=c||!o(f,x)||(i=f,c=u)}return i}function Bn(e,t,n,o){return ln(t,n,o,!0)&&Fe(e.maze,n.x,n.y,o.x,o.y,U+.5)}function Bs(e,t,n,o,a,s,r){const l=Mc(s,o,a),i=Us(l,n,116),c={key:a,goal:n,x:n.x,y:n.y,points:[],waypoint:0};if(i<0)return c;const h=r(l,i),d=Us(l,t,118,(f,x)=>h.distance[f]!==65535&&Bn(e,o,t,x));if(d<0)return c;for(let f=d;f>=0;f=h.next[f])c.points.push(sn(l,f));return c}function Ls(e,t,n,o){for(;o.waypoint<o.points.length&&fe(t,o.points[o.waypoint])<8;)o.waypoint++;const a=o.waypoint,s=o.points[a];if(!s||!Bn(e,n,t,s))return null;for(let r=a+1;r<o.points.length&&fe(t,o.points[r])<105;r++)Bn(e,n,t,o.points[r])&&(o.waypoint=r);return o.points[o.waypoint]}function gc(e,t,n,o,a,s,r){if(!e.mines.length||!n)return Be.delete(t),null;const l=a+(o.throttle<0?Math.PI:0),i=Math.min(158,Math.max(34,fe(t,n))),c={x:t.x+Math.cos(l)*i,y:t.y+Math.sin(l)*i},h=Be.get(t);if(!h&&(!o.throttle||!e.mines.some(T=>!T.dead&&!G(e,T.owner,t.slot)&&fe(t,T)<=i+Ws&&!ln([{mine:T,radius:Ws}],t,c))))return null;const d=pc(e,t),f=d.map(({mine:T,radius:O})=>[T.id,T.x,T.y,O].join(":")).join("|"),x=h?.key===f&&h.goal===n&&Math.hypot(h.x-n.x,h.y-n.y)<64;if(!f||!x&&(!o.throttle||ln(d,t,c))||x&&h.points.length&&Bn(e,d,t,n))return Be.delete(t),null;let u=x?h:Bs(e,t,n,d,f,s(e.maze),r),p=Ls(e,t,d,u);if(!p&&x&&u.waypoint<u.points.length&&(u=Bs(e,t,n,d,f,s(e.maze),r),p=Ls(e,t,d,u)),Be.set(t,u),!p)return{heading:t.angle,steer:0,throttle:0,hazards:d};const y=Math.atan2(p.y-t.y,p.x-t.x),M=Math.abs(rt(y,t.angle)),g=fe(t,p),w=M/Rt+g/he>(Math.PI-M)/Rt+g/Xn+.14,I=y+(w?Math.PI:0),A=rt(I,t.angle);return{heading:I,steer:bt(A/(Rt*m),-1,1),throttle:Math.abs(A)<=.2?w?-1:1:0,hazards:d}}function wc(e,t,n,o){if(!o.throttle||n.every(({mine:r,radius:l})=>fe(t,r)>l+5))return;const a={...t},s=e.tanks.filter(r=>r!==t&&!We(e,t,r));Wa({maze:e.maze},a,o,m,s),ln(n,t,a,!0)||(o.throttle=0)}const ze={shell:0,fragment:2,homing:2,gatling:5,laser:38,sray:25,split:13,ricochet:23,shield:18,mine:1,invisibility:4,frost:5,freeze:6,sprint:3,blink:4,smoke:4,collapse:3,remoteMissile:3,turret:3,nuke:4,trueDamage:7,expansion:5,demolition:5,fortify:4};function Xo(e){return ee[e.weapon].speed*Qe(e.sprinting)}function vc(e,t){if(e.mode==="coop")return qn(e,t);let n=null,o=1/0;for(const a of e.tanks){if(!a.alive||!et(e,t,a))continue;const s=Math.hypot(a.x-t.x,a.y-t.y),r=Math.abs(rt(Math.atan2(a.y-t.y,a.x-t.x),t.angle)),l=e.players>2&&Wt(e.maze,gt(e.maze),t.x,t.y,a.x,a.y),i=s+(a.shield>0?450:0)+55*r-(l?300:0);i<o&&(o=i,n=a)}return n}const ms=new WeakMap;function Fs(e,t){let n=ms.get(e.maze);n||(n=new Map,ms.set(e.maze,n));const o=n.get(t);if(o)return o;const a=new Int16Array(e.maze.cols*e.maze.rows).fill(-1),s=[t];a[t]=0;for(let r=0;r<s.length;r++)for(const l of va(e,s[r]))a[l]===-1&&(a[l]=a[s[r]]+1,s.push(l));return n.set(t,a),a}const $s=new WeakMap;function zo(e){let t=$s.get(e);if(t)return t;const n=Ut/5,o=Math.round(e.width/n),a=Math.round(e.height/n),s=new Uint8Array(o*a),r=gt(e);for(let i=0;i<a;i++)for(let c=0;c<o;c++)s[i*o+c]=!Xt(e,r,(c+.5)*n,(i+.5)*n,ht+1);const l=Array.from(s,()=>[]);for(let i=0;i<s.length;i++){if(!s[i])continue;const c=i%o,h=Math.floor(i/o);for(let d=-1;d<=1;d++)for(let f=-1;f<=1;f++){if(!f&&!d||c+f<0||c+f>=o||h+d<0||h+d>=a)continue;const x=i+f+d*o;s[x]&&s[i+f]&&s[i+d*o]&&l[i].push(x)}}return t={step:n,cols:o,rows:a,walk:s,links:l,fields:new Map},$s.set(e,t),t}function Ln(e,t,n){const o=bt(Math.floor(t/e.step),0,e.cols-1),a=bt(Math.floor(n/e.step),0,e.rows-1),s=a*e.cols+o;if(e.walk[s])return s;let r=1/0,l=-1;for(let i=Math.max(0,a-2);i<=Math.min(e.rows-1,a+2);i++)for(let c=Math.max(0,o-2);c<=Math.min(e.cols-1,o+2);c++){if(!e.walk[i*e.cols+c])continue;const h=((c+.5)*e.step-t)**2+((i+.5)*e.step-n)**2;h<r&&(r=h,l=i*e.cols+c)}return l}function So(e,t){const n=e.fields.get(t);if(n)return n;const o=new Uint16Array(e.walk.length).fill(65535),a=new Int32Array(e.walk.length).fill(-1),s=[[t]];o[t]=0;for(let l=0;l<s.length;l++)for(const i of s[l]||[])if(o[i]===l)for(const c of e.links[i]){const h=Math.abs(c-i),d=l+(h===1||h===e.cols?10:14);d>=o[c]||(o[c]=d,a[c]=i,(s[d]??=[]).push(c))}const r={distance:o,next:a};return e.fields.size>=(e.fieldLimit??96)&&e.fields.delete(e.fields.keys().next().value),e.fields.set(t,r),r}function bc(e,t,n=!1){if(!e.crates.length)return null;let o=null,a=1/0;for(const s of e.crates){if(V(e,t.slot,s.x,s.y)||!Oo(t,s,ze)||n&&!ul(e,t,s))continue;const r=zo(e.maze),l=Ln(r,s.x,s.y);if(l<0)continue;const i=So(r,l),c=u=>{const p=Ln(r,u.x,u.y);if(p<0)return 1/0;const y=i.next[p];if(y<0)return p===l?Math.hypot(u.x-s.x,u.y-s.y):1/0;const M=(y%r.cols+.5)*r.step,g=(Math.floor(y/r.cols)+.5)*r.step;return Math.hypot(u.x-M,u.y-g)+i.distance[y]*r.step/10},h=u=>c(u)*(u.frosted>0?1/dn:1)/(u.sprinting>0?Ve:1)+u.frozen*Ye,d=h(t);let f=1/0;for(const u of e.tanks)u.alive&&et(e,t,u)&&(f=Math.min(f,h(u)));const x=(d+20)*(f+Ut<d?1.8:1)/ze[s.weapon];x<a&&(a=x,o=s)}return o}function Se(e,t,n=t.angle){const o=Math.cos(n),a=Math.sin(n),s=t.x+o*(ht+4),r=t.y+a*(ht+4);return Xt(e,gt(e),s,r,pe)?{x:t.x,y:t.y}:{x:s,y:r}}function Ka(e,t,n,o,a=1){if(o==="ricochet")return Fa(e,n,Z,ee.ricochet.speed*.5*a,Lo*a).hits>0;const s=n.x+n.vx*Z,r=n.y+n.vy*Z,l=Xt(e,t,s,n.y,pe);l?n.vx=-n.vx:n.x=s;const i=Xt(e,t,n.x,r,pe);return i?n.vy=-n.vy:n.y=r,l||i}function mn(e,t,n,o,a,s){const r=a-n,l=s-o,i=bt(((e-n)*r+(t-o)*l)/(r*r+l*l||1),0,1);return(e-n-i*r)**2+(t-o-i*l)**2}function Fn(e,t,n,o,a,s,r,l,i=!0){const c=gt(e),h={x:t,y:n,vx:Math.cos(o)*a,vy:Math.sin(o)*a},d=a/ee[r.weapon].speed;let f=!1;for(let x=1;x<=l;x++){const u=h.x,p=h.y;f=Ka(e,c,h,r.weapon,d)||f;const y=x*Z;if(i&&f&&y>=jr&&mn(r.x,r.y,u,p,h.x,h.y)<=At**2)return null;for(const M of s){const g=M.x+M.vx*y,w=M.y+M.vy*y;if(mn(g,w,u,p,h.x,h.y)<=At**2)return{angle:o,flight:y,victim:M.slot,bounced:f}}}return null}function Ic(e,t,n){const o=ee[t.weapon];if(o.speed<=0)return null;const a=On(e,t);if(a.length===0)return null;const s=a.find(d=>d.slot===n.slot)??a[0],r=t.weapon==="shell"?[0,1,.42][Math.floor(e.time/o.cooldown)%3]:1;s.vx*=r,s.vy*=r;const l=Xo(t),i=al(t.x,t.y,s,l),c=Math.atan2(i.y-t.y,i.x-t.x),h=Se(e.maze,t,c);return Fn(e.maze,h.x,h.y,c,l,a,t,Math.ceil(Math.min(i.t+.15,o.life)/Z),e.mode!=="coop")}function Tc(e,t){const n=ee[t.weapon];if(n.speed<=0)return null;const o=On(e,t);if(o.length===0)return null;const a=Math.min(Math.round(Kt.BANK_MAX_FLIGHT/Z),Math.round(n.life/Z)),s=Xo(t);let r=null;for(let l=0;l<Kt.BANK_SCAN;l+=1){const i=l/Kt.BANK_SCAN*Math.PI*2,c=Se(e.maze,t,i),h=Fn(e.maze,c.x,c.y,i,s,o,t,a,e.mode!=="coop");h&&(!r||h.flight<r.flight)&&(r=h)}return r}const Ac=new WeakMap,Ec=new WeakMap,Yo=Math.ceil(Kt.DODGE_WINDOW/Z),Xa=Math.min(Yo,18),At=ht+pe;function Cc(e,t,n,o){const a=so(e,t.x,t.y),s=Fs(e,a);let r=1/0,l=1/0,i;for(const h of e.tanks){if(!h.alive||h.cloak>0||G(e,n,h.slot))continue;const d=s[so(e,h.x,h.y)],f=Math.hypot(h.x-t.x,h.y-t.y);d>=0&&(d<r||d===r&&f<l)&&(i=h,r=d,l=f)}if(!i)return;let c=i;if(r>0){const h=so(e,i.x,i.y),d=Fs(e,h),f=va(e,a).find(x=>d[x]===r-1);f!==void 0&&(c=mt(e.maze,f%e.maze.cols,Math.floor(f/e.maze.cols)))}Ca(t,c,ee.homing.homingTurn,Z,ee.homing.trackSpeed*o)}function zc(e,t,n=!1){const o=[],a=gt(e.maze),s=n?Ec:Ac,r=n?Xa:Yo;for(const l of e.bullets){if(G(e,l.owner,t.slot)||l.dead||V(e,t.slot,l.x,l.y))continue;const i=l.speedScale??1,c=l.kind==="ricochet"?Lo*i:l.kind==="homing"?Math.max(ee.homing.trackSpeed*i,Math.hypot(l.vx,l.vy)):Math.hypot(l.vx,l.vy),h=t.sprinting>0?Ye*Ve:Ye,d=l.kind==="split"?wo*i*go:0;if(Math.hypot(l.x-t.x,l.y-t.y)>(c+h)*Kt.DODGE_WINDOW+At+d)continue;let f=s.get(l),x=f?e.tick-f.tick:-1;const u=l.kind==="homing";if(!f||x<0||f.x[x]!==l.x||f.y[x]!==l.y||(u?x!==0:x>30)){f={tick:e.tick,x:[l.x],y:[l.y],firstBounce:l.bounced?0:1/0};const M={x:l.x,y:l.y,vx:l.vx,vy:l.vy},g=Math.min(r+(u?0:30),Math.ceil(l.life/Z)-1);for(let w=1;w<=g;w++){if(u&&ee.homing.life-l.life+(w-1)*Z>=Jr&&Cc(e,M,l.owner,i),Ka(e.maze,a,M,l.kind,i)){if(l.kind==="splitShard")break;f.firstBounce=Math.min(f.firstBounce,w)}f.x.push(M.x),f.y.push(M.y)}s.set(l,f),x=0}const p=l.owner===t.slot?Math.max(1,f.firstBounce-x,Math.ceil(l.safe/Z)):1,y=Math.min(r,f.x.length-1-x);p<=y&&o.push({track:f,start:p,end:y,offset:x,blastReach:l.owner===t.slot?0:d})}return o}function Hs(e,t,n){const o=Se(e.maze,t,n),a=gt(e.maze),s=pn(e.maze,o.x,o.y,n,(r,l)=>Xt(e.maze,a,r,l,1));return(e.mode==="coop"||!Bo(s,t.x,t.y,At))&&e.tanks.some(r=>et(e,t,r)&&r.alive&&Ft(s,r.x,r.y,At))}function Gs(e,t,n,o,a=!1,s=!1){const r=a?Xa:Yo,l=r*Z,i=s?[]:e.mines.filter(T=>!T.dead&&T.arm<=l&&!G(e,T.owner,t.slot)&&!V(e,t.slot,T.x,T.y)&&Math.hypot(T.x-t.x,T.y-t.y)<180).map(T=>({mine:T,danger:Fo(e,T,t,l)})),c=e.tanks.filter(T=>T.alive&&T.laserCharge>0&&T.utilityQueue.length===0&&et(e,t,T)),h=e.tanks.filter(T=>T.alive&&T.weapon==="sray"&&T.ammo!==0&&T.utilityQueue.length===0&&T.frozen+Math.max(T.cool,T.overheat)<=.12&&et(e,t,T));if(!c.length&&!h.length&&!i.length&&!e.bullets.length)return n;const d=zc(e,t,a);if(!c.length&&!h.length&&!d.length&&!i.length)return n;const f=gt(e.maze);let x=1/0;if(d.length&&!a)for(const T of e.tanks)!T.alive||T.frozen>0||!et(e,t,T)||(T.utilityQueue[0]==="freeze"&&T.utilityCooldown<=.15?x=Math.min(x,Math.max(2,Math.ceil(T.utilityCooldown/Z)+1)):T.utilityQueue.length===0&&e.crates.some(O=>!O.taken&&O.fall<=0&&O.weapon==="freeze"&&Math.hypot(O.x-T.x,O.y-T.y)<=46&&Wt(e.maze,f,T.x,T.y,O.x,O.y))&&(x=Math.min(x,9)));const u=h.map(T=>({points:mo(e,T),tick:Math.max(1,Math.ceil((T.frozen+Math.max(T.cool,T.overheat))/Z))})),p=kt*Z;function y(T,O,H,C=1/0){let{x:E,y:D,angle:N}=t,v=E,b=D,_=1/0,S=1/0;const P=T*(T<0?Zr:Ye)*Z;for(let R=1;R<=r;R++){if(P!==0&&R<=C){const z=(R-1)*Z,k=P*(t.frosted>z?dn:1)*(t.sprinting>z?Ve:1);N+=R===1?H*p:bt(rt(O,N),-p,p);const L=E+Math.cos(N)*k,F=D+Math.sin(N)*k;Xt(e.maze,f,L,F,ht)?(Xt(e.maze,f,L,D,ht)||(E=L),Xt(e.maze,f,E,F,ht)||(D=F)):(E=L,D=F)}for(const z of c){if(R!==Math.ceil((z.laserCharge+z.frozen-1e-6)/Z))continue;const k=E-z.x,L=D-z.y;if(k*Math.cos(z.angle)+L*Math.sin(z.angle)<0)continue;const F=Math.abs(k*Math.sin(z.angle)-L*Math.cos(z.angle));_=Math.min(_,F*F),F<=At&&(S=Math.min(S,R))}for(const z of u)R===z.tick&&Ft(z.points,E,D,At)&&(_=0,S=Math.min(S,R));for(const{mine:z,danger:k}of i){if(z.arm>R*Z)continue;const L=Math.hypot(E-z.x,D-z.y)-k;_=Math.min(_,Math.max(0,L+At)**2),L<=0&&(S=Math.min(S,R))}R===x&&(v=E,b=D);for(const z of d){if(R<z.start||R>z.end)continue;const k=z.offset+R,L=mn(E,D,z.track.x[k-1],z.track.y[k-1],z.track.x[k],z.track.y[k]);if(_=Math.min(_,L),L<=At*At&&(S=Math.min(S,R)),R>=x){const F=mn(v,b,z.track.x[k-1],z.track.y[k-1],z.track.x[k],z.track.y[k]);_=Math.min(_,F),F<=At*At&&(S=Math.min(S,R))}z.blastReach&&R%4===1&&L<(z.blastReach*.55)**2&&Wt(e.maze,f,z.track.x[k],z.track.y[k],E,D)&&(_=Math.min(_,L*.09))}}return Number.isFinite(S)?-200+S+Math.sqrt(_)*.1:Math.min(64,Math.sqrt(_))}const M=y(n.throttle,o,n.steer);if(M>=At+6)return n;let g=M+1,w=n,I=o;const A=a?[o,t.angle-1.2,t.angle+1.2]:[o,t.angle,t.angle-.65,t.angle+.65,t.angle-1.55,t.angle+1.55,t.angle+Math.PI];for(const T of A){const O=rt(T,t.angle),H=bt(O/p,-1,1),C=Math.abs(rt(T,o))*1.2,E=Math.abs(rt(T,t.ai?.lastDodgeDir??o))*.6;for(const D of[1,-1,0]){if(D===0&&T!==o)continue;let N=T===o&&D===n.throttle&&H===n.steer?M:y(D,T,H);!a&&N<At+6&&D!==0&&(N=Math.max(N,y(D,T,H,16)));const v=N-C-E;v>g&&(g=v,I=T,w={throttle:D,steer:H,fire:n.fire&&Math.abs(H-n.steer)<.2})}}return t.ai&&(t.ai.lastDodgeDir=I),w}function Ks(e,t,n){const o=n.x-t.x,a=n.y-t.y,s=Math.hypot(o,a),r=t.speedScale??1,l=wo*r*go+At;if(s>=l)return 0;const i=Math.min(go,s/((wo+nl)*r/2)),c=n.x+Math.cos(n.angle)*n.speed*i,h=n.y+Math.sin(n.angle)*n.speed*i,d=gt(e.maze);let f=0;for(const[x,u,p]of[[n.x,n.y,1],[c,h,.85]])Wt(e.maze,d,t.x,t.y,x,u)&&(f=Math.max(f,p*(1-Math.hypot(x-t.x,u-t.y)/l)));return f}function Sc(e,t,n){let o=0;for(const s of e.tanks)s.alive&&et(e,t,s)&&(o=Math.max(o,Ks(e,n,s)));if(o<.43)return!1;const a=e.mode==="coop"?0:Ks(e,n,t);return a<.32&&o-a>.36}function Ya(e,t,n=!1){const o=t.ai??=sl();o.kind="strengthened";const a=n?void 0:vo(e,t),s=a?.target?.alive&&a.target.cloak<=0?a.target:vc(e,t);o.targetSlot=s?.slot??-1,o.lootRound!==e.round&&(o.lootRound=e.round,o.roundBegan=e.time);const r=t.weapon==="shell"&&e.time-o.roundBegan>30&&Math.floor((e.time-o.roundBegan)/5+t.slot*.7)%3===0;let l=!a||a.role==="engage"?bc(e,t,!!a):null;l&&ze[l.weapon]<4&&(l=null);const i=ee[t.weapon],c=Xo(t),h=t.weapon==="split"&&t.ammo===0?e.bullets.find(v=>v.kind==="split"&&v.owner===t.slot&&!v.dead):null;Math.hypot(t.x-o.lastX,t.y-o.lastY)<1.5?o.stuckTicks+=1:(o.stuckTicks=0,o.lastX=t.x,o.lastY=t.y),o.stuckTicks>18&&e.time>=o.detourUntil&&(o.detourUntil=e.time+.5,o.detourDir=Ts(e,t,s),o.stuckTicks=0);const d=l?Math.hypot(l.x-t.x,l.y-t.y):1/0,f=s?Math.hypot(s.x-t.x,s.y-t.y):1/0,x=l!==null&&(l.weapon==="shield"||ze[l.weapon]>ze[t.weapon]||d<120),u=l?.weapon==="shield"&&d<=Ut*1.5&&Fe(e.maze,t.x,t.y,l.x,l.y,ht+1),p=e.time-o.pathAt>Kt.THINK_INTERVAL;p&&(o.pathAt=e.time,o.bankAngle=null,o.bankFlight=0);let y=null;if(s){if(t.weapon==="laser")y={angle:Math.atan2(s.y-t.y,s.x-t.x),flight:0,victim:s.slot};else if(t.weapon==="sray"){if(t.cool<=.3){const v=kt*Z,b=Math.atan2(s.y-t.y,s.x-t.x),_=bt(rt(b,t.angle),-v,v),S=[t.angle,t.angle+_,t.angle+v,t.angle-v,t.angle+v*.5,t.angle-v*.5,o.bankAngle,b],P=e.tick%23/23,R=n?0:12;for(let z=0;z<R;z++){const k=(z+P)*(Math.PI*2/R);S.push(t.angle+k)}for(const z of S)if(z!==null&&Hs(e,t,z)){o.bankAngle=z,y={angle:z,flight:0,victim:s.slot};break}}}else if(t.weapon==="turret")Math.hypot(s.x-t.x,s.y-t.y)<=vs(e.maze,e.time,e.turretRangeGrowthRate)&&(y={angle:Math.atan2(s.y-t.y,s.x-t.x),flight:0,victim:s.slot});else if(i.speed>0&&!h){if(!n&&t.weapon==="ricochet"&&t.cool<=Z){const v=Se(e.maze,t);y=Fn(e.maze,v.x,v.y,t.angle,c,On(e,t),t,Math.ceil(Kt.BANK_MAX_FLIGHT/Z),e.mode!=="coop")}if(n?Wt(e.maze,gt(e.maze),t.x,t.y,s.x,s.y)&&(y={angle:Math.atan2(s.y-t.y,s.x-t.x),flight:f/c,victim:s.slot}):y??=Ic(e,t,s),!n&&!y&&p&&f<(c+Ye)*Kt.BANK_MAX_FLIGHT)y=Tc(e,t),y&&(o.bankAngle=y.angle,o.bankFlight=y.flight);else if(!n&&!y&&o.bankAngle!==null){const v=Se(e.maze,t,o.bankAngle),b=Fn(e.maze,v.x,v.y,o.bankAngle,c,On(e,t),t,Math.ceil(Math.min(o.bankFlight+.16,i.life)/Z),e.mode!=="coop");b?y=b:o.bankAngle=null}}}let M=!1;if(s&&y&&t.cool<=Z&&t.overheat<=Z){const v=Math.abs(rt(y.angle,t.angle)),b=c>0?c*y.flight:f;let _;switch(t.weapon){case"fragment":_=.14;break;case"gatling":_=.05+t.spread*.8;break;case"laser":_=.004;break;case"homing":_=.35;break;default:_=Math.atan2(ht+pe,Math.max(24,b))*.9}const S=t.weapon!=="fragment"||b<340,P=t.weapon!=="gatling"||t.heat<bs*.8,R=e.tanks[y.victim],z=Math.abs(R.speed)*y.flight<=(ht+pe)*Kt.CONF_K[t.weapon];M=v<=kt*Z+_&&S&&P&&z}function g(v,b,_=s){const S=t.cool<=Z&&t.overheat<=Z,P=t.weapon==="shell"||t.weapon==="gatling"&&t.heat<bs*.8,R=n?null:gc(e,t,_,v,b,zo,So);R&&(v={throttle:R.throttle,steer:R.steer,fire:v.fire},b=R.heading,o.stuckTicks=0,o.detourUntil=Math.min(o.detourUntil,e.time));const z=Gs(e,t,v,b,n,!!R);if(R&&(wc(e,t,R.hazards,z),Ga.add(z)),h)return z.fire=!t.fireHeld&&Sc(e,t,h),z;if(!s||!S)return z;const k=t.angle+z.steer*kt*Z,L=Math.atan2(s.y-t.y,s.x-t.x),F=Math.abs(rt(k,L));if(a?.role==="finish"&&c>0){const $=Se(e.maze,t,k),nt=s.x-$.x,dt=s.y-$.y,K=nt*Math.cos(k)+dt*Math.sin(k),j=Math.abs(nt*Math.sin(k)-dt*Math.cos(k));return z.fire=(i.rate>0||!t.fireHeld)&&K>0&&j<At*.9&&(K-At)/c<s.frozen&&Wt(e.maze,gt(e.maze),$.x,$.y,s.x,s.y),z}if(t.weapon==="laser")z.fire=!t.laserCharge&&F<wa*kt*.85;else if(t.weapon==="sray")z.fire=Hs(e,t,k),z.fire&&z!==v&&z.throttle!==0&&(z.fire=!1),z.fire&&(z.throttle=0);else if(t.weapon==="ricochet")z.fire=z.fire||!y||F<.12;else if(t.weapon==="split"&&!z.fire)z.fire=f>150&&f<490&&F<.23&&Wt(e.maze,gt(e.maze),t.x,t.y,s.x,s.y);else if(t.weapon==="turret")z.fire=!t.fireHeld&&f<=vs(e.maze,e.time,e.turretRangeGrowthRate);else if(t.weapon==="mine"){const $=z.throttle*Ye*ho*(t.frosted>ho?dn:1),nt=Math.cos(k),dt=Math.sin(k),K=t.x-nt*22,j=t.y-dt*22,ft=el+ht,yt=e.tanks.some(ot=>ot.alive&&et(e,t,ot)&&(ot.x-t.x)*nt+(ot.y-t.y)*dt<0&&Math.hypot(ot.x-K,ot.y-j)<=ft+65&&Wt(e.maze,gt(e.maze),ot.x,ot.y,K,j)),_t=l&&Math.hypot(l.x-K,l.y-j)<=ft&&Math.hypot(l.x-s.x,l.y-s.y)<=ft+65;z.fire=(yt||!!_t)&&$+22>Me+ht+4&&Fe(e.maze,t.x,t.y,t.x+nt*$,t.y+dt*$,ht)&&!B(e.maze,K,j,pe+2)&&!e.mines.some(ot=>!ot.dead&&Math.hypot(ot.x-K,ot.y-j)<78)}else if(!z.fire&&P&&f<700){const $=f<120?.72:.24;F<$&&Wt(e.maze,gt(e.maze),t.x,t.y,s.x,s.y)&&(z.fire=!0)}if(!z.fire&&(t.weapon==="shell"||t.weapon==="gatling")){const $=Se(e.maze,t,k),nt=Math.cos(k)*c,dt=Math.sin(k)*c;for(const K of e.bullets){if(K.owner===t.slot||K.dead||K.kind==="ricochet"||G(e,K.owner,t.slot)||V(e,t.slot,K.x,K.y))continue;const j=K.x-$.x,ft=K.y-$.y,yt=nt-K.vx,_t=dt-K.vy,ot=(j*yt+ft*_t)/(yt*yt+_t*_t||1);if(ot>0&&ot<.3&&Math.hypot(j-ot*yt,ft-ot*_t)<pe*2){z.fire=!0;break}}}return t.weapon==="split"&&f<90&&(z.fire=!1),i.rate===0&&t.fireHeld&&(z.fire=!1),z}if(a?.intercept){const v=a.intercept.angle,b=bt(rt(v,t.angle)/(kt*Z),-1,1),_=Gs(e,t,{throttle:0,steer:b,fire:!1},v,n);return _.fire=_.throttle===0&&il(e,t,a.intercept,t.angle+_.steer*kt*Z),_}if(a?.role==="finish"&&s){const v=Math.atan2(s.y-t.y,s.x-t.x),b=bt(rt(v,t.angle)/(kt*Z),-1,1);return g({throttle:0,steer:b,fire:M},v)}if(e.time<o.detourUntil&&!y){const v=rt(o.detourDir,t.angle);return g({throttle:.8,steer:bt(v/.35,-1,1),fire:M},o.detourDir,x?l:s)}if(t.weapon==="mine"&&s&&!x&&f<150&&Wt(e.maze,gt(e.maze),t.x,t.y,s.x,s.y)){const v=Ts(e,t,s),b=rt(v,t.angle);return g({throttle:Math.abs(b)<1.2?1:-.35,steer:bt(b/(kt*Z),-1,1),fire:!1},v)}const w=y&&y.flight<=.36&&(s?.weapon==="laser"||s?.weapon==="sray");if(a?.waypoint&&!w&&!M&&!t.laserCharge){const v=Math.atan2(a.waypoint.y-t.y,a.waypoint.x-t.x),b=rt(v,t.angle);return g({throttle:Math.abs(b)<1.05?1:.25,steer:bt(b/(kt*Z),-1,1),fire:!1},v)}const I=!w&&x&&s&&(f>170||r)&&(l.weapon==="shield"||ze[l.weapon]>ze[t.weapon]);if(y&&s&&(!u||t.laserCharge>0||f<85)&&(!I||t.weapon==="laser"||t.weapon==="sray")){if(t.weapon!=="laser"&&s.cool<.12&&rl(e,s,t)&&t.cool>.2&&t.overheat<=0){const R=t.x-s.x,z=t.y-s.y,k=Math.hypot(R,z)||1,L=-z/k,F=R/k,$=!B(e.maze,t.x+L*30,t.y+F*30,ht),nt=!B(e.maze,t.x-L*30,t.y-F*30,ht),dt=$&&!nt?1:!$&&nt?-1:Math.sign(Math.sin(e.time*1.7+t.slot))||1,K=Math.atan2(F*dt,L*dt),j=rt(K,t.angle),ft=bt(j/(kt*Z),-1,1),yt=Math.abs(j)<1.2?1:.4;return g({throttle:yt,steer:ft,fire:M},K)}const v=rt(y.angle,t.angle),b=bt(v/(kt*Z),-1,1),_=s.cool>.35||Math.abs(rt(s.angle,Math.atan2(t.y-s.y,t.x-s.x)))>.9,S=Kt.RANGE[t.weapon]*(t.shield>0||s.cool>.18||_?.04:.25);let P;if(f<S*.7)P=B(e.maze,t.x-Math.cos(t.angle)*(ht+20),t.y-Math.sin(t.angle)*(ht+20),ht)?.4:-1;else if(f<S){const R=(xn(`${t.slot}:${Math.floor(e.time*1.3)}`)/4294967296-.5)*1.6;P=Math.sin(e.time*(2.2+Math.abs(R))+R*6.28)*.75}else f<S*1.3?P=.7:P=1;return Math.abs(v)>1.2&&(P*=.55),(a?.role==="pressure"||a?.role==="cover")&&f>=95&&(P=Math.min(P,.45)),g({throttle:P,steer:b,fire:M},y.angle)}const A=x&&l?l:s;let T=A?.x??t.x,O=A?.y??t.y;if(A&&!Fe(e.maze,t.x,t.y,T,O,ht+1)){const v=zo(e.maze),b=Ln(v,t.x,t.y),_=Ln(v,T,O);if(b>=0&&_>=0){const S=So(v,_);let P=b;for(let R=0;R<22&&P>=0;R++,P=S.next[P]){const z=(P%v.cols+.5)*v.step,k=(Math.floor(P/v.cols)+.5)*v.step;if(!Fe(e.maze,t.x,t.y,z,k,ht+.5))break;T=z,O=k}}}const H=Math.atan2(O-t.y,T-t.x),C=rt(H,t.angle),E=bt(C/(kt*Z),-1,1),D=B(e.maze,t.x+Math.cos(t.angle)*(ht+12),t.y+Math.sin(t.angle)*(ht+12),ht),N=Math.abs(C)<1?1:D?bt(1-Math.abs(C)/1.5,.12,1):bt(1-Math.abs(C)/1.5,.3,1);return g({throttle:N,steer:E,fire:M},H,A)}function QaOld(e,t){const n=Ya(e,t);return t.ai&&(t.ai.kind="alpha"),n}const _c={THINK_INTERVAL:.3,INTERCEPT_ITERS:3,BANK_SCAN:72,BANK_MAX_FLIGHT:1.5,DODGE_LOOKAHEAD:.55,DODGE_MARGIN:10,DODGE_RANGE:400,DODGE_RANGE_FULL:900,BULLET_LIFE_CAP:3.5,DODGE_CANDIDATES:12,DODGE_WINDOW:1.2,DODGE_POOL_MAX:6,DODGE_LEAD:1.4,CONF_K:{shell:15,fragment:6,homing:999,gatling:12,laser:999},DANGER_COST:2.5,WAYPOINT_CAPTURE:26,WAYPOINT_SIDE_GRACE:45,RANGE:{shell:250,fragment:190,homing:320,gatling:230,laser:420}},St={..._c,THINK_INTERVAL:.35,DODGE_WINDOW:.35,BANK_SCAN:8,CONF_K:ps.CONF_K,RANGE:ps.RANGE};function re(e,t,n){return e<t?t:e>n?n:e}function Et(e,t){let n=e-t;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n}let Pc=class{items=[];push(t,n){this.items.push({i:t,f:n});let o=this.items.length-1;for(;o>0;){const a=o-1>>1;if(this.items[a].f<=this.items[o].f)break;const s=this.items[a];this.items[a]=this.items[o],this.items[o]=s,o=a}}pop(){if(this.items.length===0)return;const t=this.items[0],n=this.items.pop();if(this.items.length>0){this.items[0]=n;let o=0;for(;;){const a=o*2+1,s=a+1;let r=o;if(a<this.items.length&&this.items[a].f<this.items[r].f&&(r=a),s<this.items.length&&this.items[s].f<this.items[r].f&&(r=s),r===o)break;const l=this.items[r];this.items[r]=this.items[o],this.items[o]=l,o=r}}return t}get size(){return this.items.length}};function Dc(){return{kind:"strengthened",splitBombId:-1,splitPrevMin:1/0,lastMineAt:-99,stuck:0,dodgeUntil:0,dodgeSide:1,reverseUntil:0,targetSlot:-1,goalKind:"enemy",path:[],pathAt:-1,aimX:0,aimY:0,think:0,bankAngle:null,bankFlight:0,lastX:0,lastY:0,stuckTicks:0,detourUntil:-1,detourDir:0,lastDodgeDir:0,threats:[]}}function Tn(e,t,n){const{maze:o}=e,a=Math.min(o.cols-1,Math.max(0,Math.floor(t/X)));return Math.min(o.rows-1,Math.max(0,Math.floor(n/X)))*o.cols+a}function Rc(e,t){const{maze:n}=e,o=t%n.cols,a=(t-o)/n.cols,s=[];return o>0&&n.vWalls[o*n.rows+a]===0&&s.push(t-1),o<n.cols-1&&n.vWalls[(o+1)*n.rows+a]===0&&s.push(t+1),a>0&&n.hWalls[a*n.cols+o]===0&&s.push(t-n.cols),a<n.rows-1&&n.hWalls[(a+1)*n.cols+o]===0&&s.push(t+n.cols),s}function Nc(e,t,n,o){const a=e.maze.cols*e.maze.rows;if(t<0||n<0||t>=a||n>=a)return[];if(t===n)return[t];const s=new Float64Array(a).fill(1/0),r=new Int32Array(a).fill(-1),l=new Uint8Array(a),i=n%e.maze.cols,c=(n-i)/e.maze.cols,h=p=>{const y=p%e.maze.cols,M=(p-y)/e.maze.cols;return Math.abs(y-i)+Math.abs(M-c)},d=p=>o&&o.has(p)?1+St.DANGER_COST:1,f=new Pc;for(s[t]=0,f.push(t,h(t));f.size>0;){const p=f.pop();if(!(!p||l[p.i])){if(p.i===n)break;l[p.i]=1;for(const y of Rc(e,p.i)){if(y<0||y>=a||l[y])continue;const M=s[p.i]+d(y);M<s[y]&&(s[y]=M,r[y]=p.i,f.push(y,M+h(y)))}}}if(r[n]===-1)return[];const x=[];let u=n;for(;u!==-1&&(x.push(u),u!==t);)u=r[u];return x.reverse(),x}function kc(e,t){const n=new Set,o=se(e.maze);for(const a of e.tanks){if(!a.alive||!et(e,t,a))continue;const s=Math.cos(a.angle),r=Math.sin(a.angle);for(let l=8;l<=560;l+=8){const i=a.x+s*l,c=a.y+r*l;if(i<0||c<0||i>e.maze.width||c>e.maze.height||Ot(e.maze,o,i,c,1))break;const h=Math.floor(i/X),d=Math.floor(c/X);h>=0&&d>=0&&h<e.maze.cols&&d<e.maze.rows&&n.add(d*e.maze.cols+h)}}return n}function Wc(e,t,n,o,a,s){const r=Math.hypot(o-t,a-n),l=Math.max(1,Math.ceil(r/8)),i=se(e);for(let c=1;c<=l;c+=1){const h=c/l,d=t+(o-t)*h,f=n+(a-n)*h;if(Ot(e,i,d,f,s))return!1}return!0}function Va(e,t){if(e.mode==="coop")return qn(e,t);let n=null,o=1/0;for(const a of e.tanks){if(!a.alive||!et(e,t,a))continue;const s=Math.hypot(a.x-t.x,a.y-t.y),r=Math.abs(Et(Math.atan2(a.y-t.y,a.x-t.x),t.angle)),l=e.players>2&&cn(e.maze,se(e.maze),t.x,t.y,a.x,a.y),i=s+55*r-(l?300:0);i<o&&(o=i,n=a)}return n}function Oc(e,t){let n=null,o=1/0;for(const a of e.crates){if(V(e,t.slot,a.x,a.y)||!Oo(t,a,Pn))continue;const s=Math.hypot(a.x-t.x,a.y-t.y)/(1+Pn[a.weapon]*.25);s<o&&(o=s,n=a)}return n}const de=20,nn=U+6,Xs=new WeakMap;function se(e){const t=Xs.get(e);if(t)return t;const n=Math.ceil(e.width/de)+1,o=Math.ceil(e.height/de)+1,a=Array.from({length:n*o},()=>[]),s=e.boxes;for(let l=0;l<s.length;l+=4){const i=Math.max(0,Math.floor((s[l]-nn)/de)),c=Math.min(n-1,Math.floor((s[l]+s[l+2]+nn)/de)),h=Math.max(0,Math.floor((s[l+1]-nn)/de)),d=Math.min(o-1,Math.floor((s[l+1]+s[l+3]+nn)/de));for(let f=h;f<=d;f++)for(let x=i;x<=c;x++)a[f*n+x].push(l)}const r={stride:n,rows:o,cells:a};return Xs.set(e,r),r}function Ot(e,t,n,o,a){const s=Math.floor(n/de),r=Math.floor(o/de);if(a>nn||s<0||r<0||s>=t.stride||r>=t.rows)return B(e,n,o,a);const l=e.boxes;for(const i of t.cells[r*t.stride+s]){const c=Math.max(l[i]-n,0,n-(l[i]+l[i+2])),h=Math.max(l[i+1]-o,0,o-(l[i+1]+l[i+3]));if(c*c+h*h<a*a)return!0}return!1}function cn(e,t,n,o,a,s){const r=Math.hypot(a-n,s-o);if(r<1)return!0;const l=4,i=(a-n)/r,c=(s-o)/r;for(let h=l;h<=r;h+=l){const d=n+i*h,f=o+c*h;if(d<0||f<0||d>e.width||f>e.height||Ot(e,t,d,f,1))return!1}return!0}function Qo(e,t){const n=[];for(const o of e.tanks)!o.alive||!et(e,t,o)||n.push({x:o.x,y:o.y,vx:Math.cos(o.angle)*o.speed,vy:Math.sin(o.angle)*o.speed,slot:o.slot});return n}function qa(e,t,n,o){let a=Math.hypot(n.x-e,n.y-t)/o;for(let s=0;s<St.INTERCEPT_ITERS;s+=1){const r=n.x+n.vx*a,l=n.y+n.vy*a;a=Math.hypot(r-e,l-t)/o}return{x:n.x+n.vx*a,y:n.y+n.vy*a,t:a}}function $n(e,t,n=t.angle){const o=Math.cos(n),a=Math.sin(n),s=t.x+o*(U+4),r=t.y+a*(U+4);return Ot(e,se(e),s,r,Q)?{x:t.x,y:t.y}:{x:s,y:r}}function Vo(e,t,n,o,a,s,r,l){const i=se(e);let c=Math.cos(o)*a,h=Math.sin(o)*a,d=t,f=n,x=!1;for(let u=1;u<=l;u+=1){const p=c*m,y=h*m;Ot(e,i,d+p,f,Q)?(c=-c,x=!0):d+=p,Ot(e,i,d,f+y,Q)?(h=-h,x=!0):f+=y;const M=u*m;if(x&&M>=No&&(d-r.x)**2+(f-r.y)**2<=le**2)return null;for(const g of s){const w=g.x+g.vx*M,I=g.y+g.vy*M;if((d-w)**2+(f-I)**2<=le**2)return{angle:o,flight:M,victim:g.slot,bounced:x}}}return null}function Uc(e,t,n){const o=it[t.weapon];if(t.weapon==="turret")return Math.hypot(n.x-t.x,n.y-t.y)>Ro(e.maze,e.time,e.turretRangeGrowthRate)?null:{angle:Math.atan2(n.y-t.y,n.x-t.x),flight:0,victim:n.slot,bounced:!1};if(o.speed<=0)return null;const a=Qo(e,t);if(a.length===0)return null;const s=a.find(c=>c.slot===n.slot)??a[0],r=qa(t.x,t.y,s,o.speed),l=Math.atan2(r.y-t.y,r.x-t.x),i=$n(e.maze,t,l);return Vo(e.maze,i.x,i.y,l,o.speed,a,t,Math.ceil(Math.min(r.t+.15,o.life)/m))}function Bc(e,t){const n=it[t.weapon];if(n.speed<=0)return null;const o=Qo(e,t);if(o.length===0)return null;const a=Math.min(Math.round(St.BANK_MAX_FLIGHT/m),Math.round(n.life/m));let s=null;for(let r=0;r<St.BANK_SCAN;r+=1){const l=r/St.BANK_SCAN*Math.PI*2,i=$n(e.maze,t,l),c=Vo(e.maze,i.x,i.y,l,n.speed,o,t,a);c&&(!s||c.flight<s.flight)&&(s=c)}return s}const Ys=new WeakMap,Qs=Math.ceil(St.DODGE_WINDOW/m),le=U+Q;function Za(e,t,n,o,a,s,r){const l=t.tanks[n];if(!l)return;let i=1/0,c=0,h=0;for(const u of t.tanks){if(!u.alive||!et(t,l,u))continue;const p=(u.slot===a?s:u.x)-e.x,y=(u.slot===a?r:u.y)-e.y,M=p*p+y*y;M<i&&(i=M,c=p,h=y)}if(i===1/0)return;const d=Math.atan2(e.vy,e.vx),f=it.homing.homingTurn*m,x=d+re(Et(Math.atan2(h,c),d),-f,f);e.vx=o*Math.cos(x),e.vy=o*Math.sin(x)}function Lc(e,t,n){const o=Ys.get(t),a=o?e.tick-o.tick:-1;if(t.kind!=="homing"&&o&&o.x[a]===t.x&&o.y[a]===t.y&&(o.expired||o.x.length>a+n))return o;const s={expired:!1,tick:e.tick,x:[t.x],y:[t.y],firstBounce:t.bounced?0:1/0},r=se(e.maze);let{x:l,y:i,vx:c,vy:h,life:d}=t;const f=t.kind==="homing",x=Math.hypot(c,h),u=f?n:n+30;for(let p=1;p<=u;p++){if(d-=m,d<=0){s.expired=!0;break}if(f){const g={x:l,y:i,vx:c,vy:h};Za(g,e,t.owner,x,-1,0,0),c=g.vx,h=g.vy}const y=l+c*m,M=i+h*m;if(Ot(e.maze,r,y,i,Q)){if(f)break;c=-c,s.firstBounce=Math.min(s.firstBounce,p)}else l=y;if(Ot(e.maze,r,l,M,Q)){if(f)break;h=-h,s.firstBounce=Math.min(s.firstBounce,p)}else i=M;s.x.push(l),s.y.push(i)}return f||Ys.set(t,s),s}function mc(e,t,n,o=!0){const a=[];for(const s of e.bullets){if(s.dead||G(e,s.owner,t.slot)||s.kind==="homing"&&(!o||s.owner===t.slot)||V(e,t.slot,s.x,s.y))continue;const r=(Math.hypot(s.vx,s.vy)+he)*Math.min(s.life,n*m)+le+St.DODGE_MARGIN;if((s.x-t.x)**2+(s.y-t.y)**2>r*r)continue;const l=Lc(e,s,n),i=e.tick-l.tick,c=s.owner===t.slot?Math.max(1,l.firstBounce-i,Math.ceil(s.safe/m)):1,h=Math.min(n,l.x.length-i-1);c<=h&&a.push({bullet:s,track:l,offset:i,start:c,end:h})}return a}function An(e,t,n,o){if(!e.bullets.length)return n;const a=mc(e,t,Qs,!1),s=e.bullets.filter(f=>f.kind==="homing"&&!f.dead&&f.owner!==t.slot&&!G(e,f.owner,t.slot)&&!V(e,t.slot,f.x,f.y)&&Math.hypot(f.x-t.x,f.y-t.y)<=(Math.hypot(f.vx,f.vy)+he)*Math.min(f.life,St.DODGE_WINDOW)+le);if(!a.length&&!s.length)return n;const r=se(e.maze);function l(f,x,u){let{x:p,y,angle:M}=t,g=1/0,w=1/0;const I=s.map(T=>({...T,speed:Math.hypot(T.vx,T.vy)})),A=f*(f<0?Xn:he);for(let T=1;T<=Qs;T++){const O=Rt*m;M+=T===1?u*O:re(Et(x,M),-O,O);const H=p+Math.cos(M)*A*m,C=y+Math.sin(M)*A*m;Ot(e.maze,r,H,C,U)?(Ot(e.maze,r,H,y,U)||(p=H),Ot(e.maze,r,p,C,U)||(y=C)):(p=H,y=C);for(const E of I){if(E.life-=m,E.dead||E.life<=0)continue;Za(E,e,E.owner,E.speed,t.slot,p,y);const D=E.x+E.vx*m,N=E.y+E.vy*m;if(Ot(e.maze,r,D,E.y,Q)||Ot(e.maze,r,D,N,Q)){E.dead=!0;continue}E.x=D,E.y=N;const v=(p-D)**2+(y-N)**2;g=Math.min(g,v),v<=le*le&&(w=Math.min(w,T))}for(const E of a){if(T<E.start||T>E.end)continue;const D=p-E.track.x[E.offset+T],N=y-E.track.y[E.offset+T],v=D*D+N*N;g=Math.min(g,v),v<=le*le&&(w=Math.min(w,T))}}return Number.isFinite(w)?-200+w+Math.sqrt(g)*.1:Math.min(64,Math.sqrt(g))}const i=l(n.throttle,o,n.steer);if(i>=le+St.DODGE_MARGIN)return n;let c=i+2,h=n,d=o;for(const f of[o,t.angle,t.angle-.65,t.angle+.65,t.angle-1.55,t.angle+1.55,t.angle+Math.PI]){const x=Et(f,t.angle),u=re(x/(Rt*m),-1,1);for(const p of[1,-1,0]){if(p===0&&f!==o)continue;const M=l(p,f,u)-Math.abs(Et(f,o))*2-Math.abs(Et(f,t.ai?.lastDodgeDir??o))*.6;M>c&&(c=M,d=f,h={throttle:p,steer:u,fire:n.fire&&Math.abs(u-n.steer)<.2})}}return t.ai&&(t.ai.lastDodgeDir=d),h}function Fc(e,t,n){let o=t.angle+Math.PI,a=-1/0;for(let s=0;s<9;s+=1){const r=t.angle+(s-4)*(Math.PI*2/9);let l=0;for(let c=6;c<=60;c+=6){const h=t.x+Math.cos(r)*c,d=t.y+Math.sin(r)*c;if(B(e.maze,h,d,U+1))break;l=c}let i=l;if(n){const c=Math.atan2(t.y-n.y,t.x-n.x);i+=(1-Math.abs(Et(r,c))/Math.PI)*8}i>a&&(a=i,o=r)}return o}function $c(e,t,n){if(t.cloak>0||!be(e,t,n))return!1;const o=Math.cos(t.angle),a=Math.sin(t.angle),s=n.x-t.x,r=n.y-t.y,l=s*o+r*a;if(l<=0||l>560||Math.abs(s*a-r*o)>U+10)return!1;if(l<180)return!0;const c=se(e.maze);return cn(e.maze,c,t.x,t.y,n.x,n.y)}function Hc(e,t){const n=t.ai??=Dc();n.kind="strengthened";const o=Va(e,t);n.targetSlot=o?.slot??-1;const a=Oc(e,t),s=it[t.weapon];Math.hypot(t.x-n.lastX,t.y-n.lastY)<1.5?n.stuckTicks+=1:(n.stuckTicks=0,n.lastX=t.x,n.lastY=t.y),n.stuckTicks>18&&e.time>=n.detourUntil&&(n.detourUntil=e.time+.5,n.detourDir=Fc(e,t,o),n.path=[],n.stuckTicks=0);const r=a?Math.hypot(a.x-t.x,a.y-t.y):1/0,l=o?Math.hypot(o.x-t.x,o.y-t.y):1/0,i=a!==null&&(t.weapon==="shell"||r<180||r<l*.85),c=e.time-n.pathAt>St.THINK_INTERVAL;if(c){n.pathAt=e.time;const A=Tn(e,t.x,t.y),T=i&&a?Tn(e,a.x,a.y):o?Tn(e,o.x,o.y):-1;n.path=T>=0?Nc(e,A,T,kc(e,t)):[],n.bankAngle=null,n.bankFlight=0}let h=null;if(o){const A=se(e.maze),T=$n(e.maze,t);if(t.weapon==="laser")cn(e.maze,A,t.x,t.y,o.x,o.y)&&(h={angle:Math.atan2(o.y-t.y,o.x-t.x),flight:0,victim:o.slot,bounced:!1});else if(t.weapon==="homing"){const O=qa(T.x,T.y,{x:o.x,y:o.y,vx:Math.cos(o.angle)*o.speed,vy:Math.sin(o.angle)*o.speed,slot:o.slot},s.speed);l<800&&cn(e.maze,A,T.x,T.y,o.x,o.y)&&(h={angle:Math.atan2(O.y-T.y,O.x-T.x),flight:O.t,victim:o.slot,bounced:!1})}else if(h=Uc(e,t,o),!h&&c&&l<s.speed*St.BANK_MAX_FLIGHT+he*St.BANK_MAX_FLIGHT)h=Bc(e,t),h&&(n.bankAngle=h.angle,n.bankFlight=h.flight);else if(!h&&n.bankAngle!==null){const O=$n(e.maze,t,n.bankAngle),H=Vo(e.maze,O.x,O.y,n.bankAngle,s.speed,Qo(e,t),t,Math.ceil(Math.min(n.bankFlight+.16,s.life)/m));H?h=H:n.bankAngle=null}}let d=!1;if(o&&h&&t.cool<=m&&t.overheat<=m){const A=Math.abs(Et(h.angle,t.angle)),T=s.speed>0?s.speed*h.flight:l;let O;switch(t.weapon){case"fragment":O=.14;break;case"gatling":O=.05+t.spread*.8;break;case"laser":O=Math.atan2(U,Math.max(1,T))*.95;break;case"homing":O=.35;break;default:O=Math.atan2(U+Q,Math.max(24,T))*.9}const H=t.weapon!=="fragment"||T<340,C=t.weapon!=="gatling"||t.heat<ra*.8,E=e.tanks[h.victim],D=Math.abs(E.speed)*h.flight<=(U+Q)*St.CONF_K[t.weapon];d=A<=Rt*m+O&&H&&C&&D}if(e.time<n.detourUntil&&!h){const A=Et(n.detourDir,t.angle);return An(e,t,{throttle:.8,steer:re(A/.35,-1,1),fire:d},n.detourDir)}if(h&&o){if($c(e,o,t)&&t.cool>.2&&t.overheat<=0){const E=t.x-o.x,D=t.y-o.y,N=Math.hypot(E,D)||1,v=-D/N,b=E/N,_=!B(e.maze,t.x+v*30,t.y+b*30,U),S=!B(e.maze,t.x-v*30,t.y-b*30,U),P=_&&!S?1:!_&&S?-1:Math.sign(Math.sin(e.time*1.7+t.slot))||1,R=Math.atan2(b*P,v*P),z=Et(R,t.angle),k=re(z/(Rt*m),-1,1),L=Math.abs(z)<1.2?1:.4;return An(e,t,{throttle:L,steer:k,fire:d},R)}const A=Et(h.angle,t.angle),T=re(A/(Rt*m),-1,1),O=o.cool>.35||Math.abs(Et(o.angle,Math.atan2(t.y-o.y,t.x-o.x)))>.9,H=St.RANGE[t.weapon]*(O?.46:.78);let C;if(l<H*.7)C=B(e.maze,t.x-Math.cos(t.angle)*(U+20),t.y-Math.sin(t.angle)*(U+20),U)?.4:-1;else if(l<H){const E=(xn(`${t.slot}:${Math.floor(e.time*1.3)}`)/4294967296-.5)*1.6;C=Math.sin(e.time*(2.2+Math.abs(E))+E*6.28)*.75}else l<H*1.3?C=.7:C=1;return Math.abs(A)>.9&&(C*=.3),An(e,t,{throttle:C,steer:T,fire:d},h.angle)}const f=Tn(e,t.x,t.y);for(;n.path.length>0&&n.path[0]===f;)n.path.shift();let x=t.x,u=t.y,p=!1;for(;n.path.length>0;){const A=n.path[0],T=A%e.maze.cols,O=(A-T)/e.maze.cols,H=mt(e.maze,T,O),C=Math.hypot(H.x-t.x,H.y-t.y),E=Math.abs(Et(Math.atan2(H.y-t.y,H.x-t.x),t.angle));if(C<St.WAYPOINT_CAPTURE||C<St.WAYPOINT_SIDE_GRACE&&E>1){n.path.shift();continue}x=H.x,u=H.y,p=!0;break}if(p&&n.path.length>1&&Math.abs(Et(Math.atan2(u-t.y,x-t.x),t.angle))<.9){const T=n.path[1],O=T%e.maze.cols,H=(T-O)/e.maze.cols,C=mt(e.maze,O,H);Wc(e.maze,t.x,t.y,C.x,C.y,U+4)&&(x=C.x,u=C.y)}p||(i&&a?(x=a.x,u=a.y):o&&(x=o.x,u=o.y));const y=Math.atan2(u-t.y,x-t.x),M=Et(y,t.angle),g=re(M/.5,-1,1),I=B(e.maze,t.x+Math.cos(t.angle)*(U+12),t.y+Math.sin(t.angle)*(U+12),U)?re(1-Math.abs(M)/1.5,.12,1):re(1-Math.abs(M)/1.5,.3,1);return An(e,t,{throttle:I,steer:g,fire:d},y)}function Gc(e,t){const n=Hc(e,t),o=Va(e,t);if(!o)return n;const a=t.angle+n.steer*Rt*m,s=Math.atan2(o.y-t.y,o.x-t.x),r=Math.hypot(o.x-t.x,o.y-t.y),l=cn(e.maze,se(e.maze),t.x,t.y,o.x,o.y);if(t.weapon==="sray")n.fire=l&&Math.abs(Et(s,a))<Math.atan2(U,r)*.8,n.fire&&(n.throttle=0);else if(t.weapon==="split"){const i=e.bullets.find(c=>c.owner===t.slot&&c.kind==="split"&&!c.dead);if(i){const c=e.mode==="coop"||Math.hypot(i.x-t.x,i.y-t.y)>175;n.fire=c&&Math.hypot(i.x-o.x,i.y-o.y)<85}else n.fire=l&&r>175&&r<420&&Math.abs(Et(s,a))<.15}else t.weapon==="mine"&&(n.fire=n.throttle>.5&&r>170&&!e.mines.some(i=>!i.dead&&Math.hypot(i.x-t.x,i.y-t.y)<100));return it[t.weapon].rate===0&&t.fireHeld&&(n.fire=!1),n}const Kc=60,J=1/Kc,st=80,Y=14;function Xc(e,t=0,n=0){const a=Math.max(0,Math.min(5,Number.isFinite(n)?n:0))*Math.max(0,t);return Math.min(Math.hypot(e.width,e.height),120+a)}const Hn=130,Yc=90,ye=3.8,Nt=3.5,Qc=.35,ja=.5,Vc=36,qo=Vc,qc=1,Gn=Y+qo+qc,Zc=86400,jc=320,Jc=20,De={shell:{id:"shell",name:"普通弹",cooldown:.45,speed:128,life:3.5,count:1,spread:0,ammo:-1,homingTurn:0,rate:0,color:"#ffffff",desc:"无限弹药，撞墙反弹"},fragment:{id:"fragment",name:"散弹",cooldown:1.2,speed:112,life:7,count:10,spread:Math.PI*2/3,ammo:2,homingTurn:0,rate:0,color:"#ffd166",desc:"一次三发扇形，压住走廊"},homing:{id:"homing",name:"跟踪导弹",cooldown:1.5,speed:128,life:10,count:1,spread:0,ammo:1,homingTurn:8,trackSpeed:156,rate:0,color:"#ff7ad9",desc:"先弹墙 2 秒，再按迷宫最短路径追踪最近坦克"},gatling:{id:"gatling",name:"加特林",cooldown:1/12,speed:136,life:7,count:1,spread:.03,ammo:10,homingTurn:0,rate:12,color:"#ffa14a",desc:"10 发按住连发，散布越来越大，会过热"},laser:{id:"laser",name:"激光",cooldown:2,speed:0,life:0,count:1,spread:0,ammo:1,homingTurn:0,warmup:ja,rate:0,color:"#100de5",desc:"单发贯穿全屏，武器在手时始终显示半程瞄准线"},sray:{id:"sray",name:"S射线",cooldown:1.8,speed:0,life:0,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#28e7ff",desc:"瞬间多次反射，命中路径上的所有坦克"},split:{id:"split",name:"爆裂弹",cooldown:1.5,speed:128,life:7,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#ffae42",desc:"单发爆裂榴弹，再按开火提前引爆，向四周抛出碎片"},ricochet:{id:"ricochet",name:"反弹弹",cooldown:1,speed:jc,life:Zc,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#ff63d7",desc:"出膛即最高速，碰墙不再加速；命中坦克前不会消失"},shield:{id:"shield",name:"护盾",cooldown:0,speed:0,life:0,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#6fe9ff",desc:"拾取叠加一层护盾，最多 5 层，每层抵挡一次伤害"},mine:{id:"mine",name:"地雷",cooldown:.65,speed:0,life:0,count:1,spread:0,ammo:3,homingTurn:0,rate:0,color:"#ff7b5c",desc:"在车后布雷，布防后被坦克碰触才会爆炸"},invisibility:{id:"invisibility",name:"隐身",cooldown:0,speed:0,life:0,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#b58cff",desc:"按开火进入 5 秒隐身，期间可继续射击"},frost:{id:"frost",name:"霜降",cooldown:0,speed:0,life:0,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#8fe8ff",desc:"按开火令所有敌方坦克减速 50%，持续 3 秒，最多累计 9 秒"},freeze:{id:"freeze",name:"冰封",cooldown:0,speed:0,life:0,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#4d7dff",desc:"按开火冰封所有敌方坦克 1 秒，最多累计 3 秒"},sprint:{id:"sprint",name:"疾跑",cooldown:0,speed:0,life:0,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#7dff9b",desc:"按开火获得 3 秒 150% 移速，最多累计 9 秒"},blink:{id:"blink",name:"闪现",cooldown:0,speed:0,life:0,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#d49bff",desc:"按开火沿朝向瞬移 120px，并自动修正到最近安全落点"},smoke:{id:"smoke",name:"烟雾弹",cooldown:0,speed:0,life:0,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#c7d0d6",desc:"原地释放大型烟雾，遮挡敌方视野"},collapse:{id:"collapse",name:"坍缩",cooldown:0,speed:0,life:0,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#8f7cff",desc:"缩小坦克体积，持续 7.5 秒"},remoteMissile:{id:"remoteMissile",name:"遥控导弹",cooldown:1,speed:128,life:10.5,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#ff7043",desc:"遥控导弹飞行，期间坦克不能移动"},turret:{id:"turret",name:"炮台",cooldown:.8,speed:0,life:0,count:1,spread:0,ammo:2,homingTurn:0,rate:0,color:"#59c7ff",desc:"在身后放置自动炮台"},nuke:{id:"nuke",name:"核弹",cooldown:1,speed:128,life:7,count:1,spread:0,ammo:2,homingTurn:0,rate:0,color:"#d8ff4f",desc:"撞墙反弹并撞掉敌方弹丸的重型弹"},trueDamage:{id:"trueDamage",name:"真伤弹",cooldown:.45,speed:128,life:7,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#111318",desc:"无视护盾击杀坦克，并直接摧毁敌方炮台"},expansion:{id:"expansion",name:"膨胀",cooldown:0,speed:0,life:0,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#ff9f43",desc:"令敌方坦克体积变大 7.5 秒"},demolition:{id:"demolition",name:"爆破",cooldown:0,speed:0,life:0,count:1,spread:0,ammo:2,homingTurn:0,rate:0,color:"#ff6b4a",desc:"爆破前方一格墙段，共两发"},fortify:{id:"fortify",name:"修筑",cooldown:0,speed:0,life:0,count:1,spread:0,ammo:2,homingTurn:0,rate:0,color:"#65d9b3",desc:"修筑前方一格墙体，共两发"},firePool:{id:"firePool",name:"火池",cooldown:2,speed:90,life:30,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#ff6b35",desc:"向前推进的火池，不伤害自己与队友，范围内敌人每 2 秒受击"},electricArc:{id:"electricArc",name:"电弧",cooldown:1,speed:0,life:0,count:1,spread:0,ammo:1,homingTurn:0,rate:0,color:"#9ff6ff",desc:"沿连通内部墙体放电，贴墙敌人每 2 秒受击"},puppet:{id:"puppet",name:"傀儡",cooldown:.35,speed:0,life:0,count:1,spread:0,ammo:3,homingTurn:0,rate:0,color:"#d8b36a",desc:"召唤简易傀儡，自动追击最近敌方坦克或炮台"}},ti=1.2,zt={THINK_INTERVAL:.3,INTERCEPT_ITERS:3,BANK_SCAN:72,BANK_MAX_FLIGHT:1.5,DODGE_MARGIN:10,DODGE_WINDOW:1.2,CONF_K:{shell:15,fragment:18,homing:999,gatling:36,laser:999,sray:999,split:999,ricochet:999,shield:999,mine:999,invisibility:999,frost:999,freeze:999,sprint:999,blink:999,smoke:999,collapse:999,remoteMissile:999,turret:999,nuke:999,trueDamage:999,expansion:999,demolition:999,fortify:999,firePool:999,electricArc:999,puppet:999},DANGER_COST:2.5,WAYPOINT_CAPTURE:26,WAYPOINT_SIDE_GRACE:45,RANGE:{shell:250,fragment:190,homing:320,gatling:230,laser:420,sray:320,split:240,ricochet:360,shield:240,mine:160,invisibility:0,frost:360,freeze:300,sprint:240,blink:180,smoke:0,collapse:0,remoteMissile:360,turret:300,nuke:320,trueDamage:280,expansion:0,demolition:0,fortify:0,firePool:280,electricArc:260,puppet:120}},ei={TEAM_FOCUS:!0},Ja={shell:0,fragment:2,homing:3,gatling:3,laser:4,sray:4,split:4,ricochet:4,shield:3,mine:2,invisibility:4,frost:5,freeze:6,sprint:3,blink:4,smoke:4,collapse:3,remoteMissile:3,turret:3,nuke:4,trueDamage:6,expansion:5,demolition:5,fortify:4,firePool:5,electricArc:6,puppet:5};function ni(e,t,n){const o=n.x-t.x,a=n.y-t.y,s=Math.hypot(o,a)||1,r=Math.min(he*.35,Math.max(0,s-2*U)),l=t.x+o/s*r,i=t.y+a/s*r;for(const c of e.tanks){if(!c.alive||c.slot===n.slot||!et(e,t,c))continue;const h=it[c.weapon];if(h.speed<=0&&!["laser","sray"].includes(c.weapon)||c.cool>.35&&c.laserCharge<=0)continue;const d=Math.cos(c.angle),f=Math.sin(c.angle),x=(l-c.x)*d+(i-c.y)*f,u=Math.abs((l-c.x)*f-(i-c.y)*d),p=h.speed>0?h.speed*.7+2*U:600;if(x>0&&x<p&&u<U+Q+8&&pt(e.maze,c.x,c.y,l,i))return!0}for(const c of e.bullets){if(c.dead||c.owner===n.slot||c.owner===t.slot||G(e,c.owner,t.slot))continue;const h=c.vx*c.vx+c.vy*c.vy;if(!h)continue;const d=Math.max(0,Math.min(.6,((l-c.x)*c.vx+(i-c.y)*c.vy)/h));if(Math.hypot(c.x+c.vx*d-l,c.y+c.vy*d-i)<U+Q+8&&pt(e.maze,c.x,c.y,l,i))return!0}return!1}const Vs=new WeakMap;function oi(e){let t=Vs.get(e);if(t)return t;const n=st/5,o=Math.round(e.width/n),a=Math.round(e.height/n),s=new Uint8Array(o*a),r=ue(e);for(let i=0;i<a;i+=1)for(let c=0;c<o;c+=1)s[i*o+c]=Dt(e,r,(c+.5)*n,(i+.5)*n,Y+1)?0:1;const l=Array.from(s,()=>[]);for(let i=0;i<s.length;i+=1){if(!s[i])continue;const c=i%o,h=Math.floor(i/o);for(let d=-1;d<=1;d+=1)for(let f=-1;f<=1;f+=1){if(!f&&!d||c+f<0||c+f>=o||h+d<0||h+d>=a)continue;const x=i+f+d*o;s[x]&&s[i+f]&&s[i+d*o]&&l[i].push(x)}}return t={step:n,cols:o,rows:a,walk:s,links:l,fields:new Map},Vs.set(e,t),t}function qs(e,t,n){const o=Math.max(0,Math.min(e.cols-1,Math.floor(t/e.step))),a=Math.max(0,Math.min(e.rows-1,Math.floor(n/e.step))),s=a*e.cols+o;if(e.walk[s])return s;let r=1/0,l=-1;for(let i=Math.max(0,a-2);i<=Math.min(e.rows-1,a+2);i+=1)for(let c=Math.max(0,o-2);c<=Math.min(e.cols-1,o+2);c+=1){if(!e.walk[i*e.cols+c])continue;const h=((c+.5)*e.step-t)**2+((i+.5)*e.step-n)**2;h<r&&(r=h,l=i*e.cols+c)}return l}function si(e,t){const n=e.fields.get(t);if(n)return n;const o=new Uint16Array(e.walk.length).fill(65535),a=new Int32Array(e.walk.length).fill(-1),s=[[t]];o[t]=0;for(let l=0;l<s.length;l+=1)for(const i of s[l]??[])if(o[i]===l)for(const c of e.links[i]){const h=Math.abs(c-i),d=l+(h===1||h===e.cols?10:14);d>=o[c]||(o[c]=d,a[c]=i,(s[d]??=[]).push(c))}const r={distance:o,next:a};if(e.fields.size>=32){const l=e.fields.keys().next().value;l!==void 0&&e.fields.delete(l)}return e.fields.set(t,r),r}function Le(e,t){let n=e-t;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n}function tr(e,t,n){return e<t?t:e>n?n:e}function ai(e,t,n,o,a,s){let r=o,l=a,i=s;if(!n)return{x:r,y:l,why:i};let c=null,h=null;{const d=e.tanks.filter(f=>f.alive&&et(e,t,f)&&f.slot!==n.slot);for(const f of d){if(Math.hypot(f.x-n.x,f.y-n.y)>=260)continue;c={x:(f.x+n.x)/2,y:(f.y+n.y)/2};const u=Math.abs(Le(Math.atan2(t.y-n.y,t.x-n.x),n.angle))<.9,p=Math.abs(Le(Math.atan2(t.y-f.y,t.x-f.x),f.angle))<.9;if(u||p){c=null;break}const y=Math.abs(Le(Math.atan2(f.y-n.y,f.x-n.x),n.angle))<.9,M=Math.abs(Le(Math.atan2(n.y-f.y,n.x-f.x),f.angle))<.9;y&&(h=f),M&&(h=n);break}}if(h)r=h.x,l=h.y,i="hunt";else if(c){const d=Math.atan2(t.y-c.y,t.x-c.x);let f=t.x,x=t.y,u=-1/0;for(let p=0;p<8;p+=1){const y=d+(p%2===0?1:-1)*Math.ceil(p/2)*.5,M=t.x+Math.cos(y)*180,g=t.y+Math.sin(y)*180;if(M<Y||g<Y||M>e.maze.width-Y||g>e.maze.height-Y||B(e.maze,M,g,Y))continue;const w=Math.hypot(M-c.x,g-c.y);w>u&&(u=w,f=M,x=g)}r=f,l=x,i="avoid"}else{const d=Math.abs(Le(Math.atan2(t.y-n.y,t.x-n.x),n.angle))<1.05,f=Math.hypot(n.x-t.x,n.y-t.y);if(d&&f>200){const x=n.angle+Math.PI,u=n.x+Math.cos(x)*st*1.2,p=n.y+Math.sin(x)*st*1.2;B(e.maze,u,p,Y)||(r=u,l=p,i="flank")}}if(e.mines.some(f=>!f.dead&&f.arm<=0&&!V(e,t.slot,f.x,f.y)&&Math.hypot(f.x-r,f.y-l)<46)){const f=Math.atan2(l-t.y,r-t.x);for(const x of[st,st*2]){const u=r+Math.cos(f+Math.PI/2)*x,p=l+Math.sin(f+Math.PI/2)*x;if(!B(e.maze,u,p,Y)&&!e.mines.some(y=>!y.dead&&!V(e,t.slot,y.x,y.y)&&Math.hypot(y.x-u,y.y-p)<46))return{x:u,y:p,why:"avoid"}}}return{x:r,y:l,why:i}}function ri(e,t,n,o){if(!n||n.laserCharge<=0)return null;const a=Math.cos(n.angle),s=Math.sin(n.angle),r=t.x-n.x,l=t.y-n.y;if(r*a+l*s<=0||Math.abs(r*s-l*a)>Y+14)return null;const c=-s,h=a;if(Math.floor(e.time/.24)%4===3)return{throttle:0,steer:0,fire:o};const f=Math.floor(e.time/.48)%2===0?1:-1,x=Math.atan2(h*f,c*f),u=Le(x,t.angle),p=tr(u/.35,-1,1);return{throttle:Math.abs(u)<1.2?1:.4,steer:p,fire:o}}function li(e,t,n){const o=De.split,a=52;let s=null,r=1/0;for(let l=0;l<24;l+=1){const i=l/24*Math.PI*2;let c=t.x+Math.cos(t.angle)*(Y+4),h=t.y+Math.sin(t.angle)*(Y+4),d=Math.cos(i)*o.speed,f=Math.sin(i)*o.speed;const x=Math.round(o.life/J);for(let u=1;u<=x;u+=1){const p=d*J,y=f*J;B(e.maze,c+p,h,3)?d=-d:c+=p,B(e.maze,c,h+y,3)?f=-f:h+=y;const M=u*J,g=M<=.6?1:.55,w=n.x+Math.cos(n.angle)*n.speed*M*g,I=n.y+Math.sin(n.angle)*n.speed*M*g,A=Math.hypot(c-w,h-I);if(M>=x*.25&&Math.hypot(c-t.x,h-t.y)<200)break;if(A<=Y+4||u>=x*.6&&A<=a){M<r&&(r=M,s={angle:i,flight:M});break}}}return s}function ci(e,t,n){if(!n)return null;const o=e.maze.cols,a=e.maze.rows,s=(y,M)=>{let g=0;return y>0&&e.maze.vWalls[y*a+M]===0&&(g+=1),y<o-1&&e.maze.vWalls[(y+1)*a+M]===0&&(g+=1),M>0&&e.maze.hWalls[M*o+y]===0&&(g+=1),M<a-1&&e.maze.hWalls[(M+1)*o+y]===0&&(g+=1),g},r=(y,M)=>({x:y*st+st/2,y:M*st+st/2}),l=[],i=Math.min(o-1,Math.max(0,Math.floor(n.x/st))),c=Math.min(a-1,Math.max(0,Math.floor(n.y/st))),h=(y,M)=>{const g=t.x-n.x,w=t.y-n.y;return y*g+M*w>0?.8:0},d=(y,M)=>(1-tr(Math.hypot(y-t.x,M-t.y)/400,0,1))*.4;for(let y=-1;y<=1;y+=1)for(let M=-1;M<=1;M+=1){if(Math.abs(y)+Math.abs(M)!==1)continue;const g=i+y,w=c+M;if(g<0||w<0||g>=o||w>=a)continue;const I=r(g,w),A=s(g,w)<=2?4:2;l.push({x:I.x,y:I.y,v:A+h(y,M)+d(I.x,I.y)})}const f=n.angle+Math.PI,x=Math.floor((n.x+Math.cos(f)*st*1.5)/st),u=Math.floor((n.y+Math.sin(f)*st*1.5)/st);if(x>=0&&u>=0&&x<o&&u<a){const y=r(x,u);B(e.maze,y.x,y.y,Y)||l.push({x:y.x,y:y.y,v:3.2+d(y.x,y.y)})}let p=null;for(const y of l)e.mines.some(M=>!M.dead&&Math.hypot(M.x-y.x,M.y-y.y)<160)||(!p||y.v>p.v)&&(p=y);return p?{x:p.x,y:p.y}:null}function ii(e,t,n){if(e.mode!=="coop")return null;const o=e.tanks.filter(d=>d.alive&&et(e,t,d));if(o.length===0)return null;const a=e.tanks.filter(d=>d.alive&&d.slot!==t.slot&&!be(e,t,d)),s=450,r=o.filter(d=>Math.hypot(d.x-t.x,d.y-t.y)<s),l=a.filter(d=>Math.hypot(d.x-t.x,d.y-t.y)<s),i=(d,f)=>{const x=f?f.x-d.x:d.x-t.x,u=f?f.y-d.y:d.y-t.y,p=Math.hypot(x,u)||1,y=-u/p,M=x/p,g=[{x:d.x+y*st*1.2,y:d.y+M*st*1.2},{x:d.x-y*st*1.2,y:d.y-M*st*1.2}];let w=g[0],I=1/0;for(const A of g){if(B(e.maze,A.x,A.y,Y))continue;const T=Math.hypot(A.x-t.x,A.y-t.y);T<I&&(I=T,w=A)}return w};if(r.length===1)return null;if(r.length>=2&&l.length===0){if(a.length>0){let u=a[0],p=1/0;for(const y of a){const M=Math.hypot(y.x-t.x,y.y-t.y);M<p&&(p=M,u=y)}return i(u,null)}let d=0,f=0;for(const u of r)d+=u.x,f+=u.y;d/=r.length,f/=r.length;const x=Math.atan2(t.y-f,t.x-d);return{x:t.x+Math.cos(x)*st*2,y:t.y+Math.sin(x)*st*2}}let c=null,h=null;for(const d of a){for(const f of o)if(Math.hypot(d.x-f.x,d.y-f.y)<420){c=f,h=d;break}if(c)break}if(c&&h){const d=c;if(Math.hypot(t.x-d.x,t.y-d.y)<450)return null;const f=a.filter(u=>Math.hypot(u.x-d.x,u.y-d.y)<520).length+1,x=o.filter(u=>Math.hypot(u.x-d.x,u.y-d.y)<520).length;if(f>=x&&Math.hypot(t.x-d.x,t.y-d.y)>300){const u=d.angle+Math.PI;return{x:d.x+Math.cos(u)*st*1.2,y:d.y+Math.sin(u)*st*1.2}}return i(h,d)}return null}function fi(e,t){let n=e-t;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return Math.abs(n)}function hi(e,t){const{maze:n}=e,o=Math.min(n.cols-1,Math.max(0,Math.floor(t.x/st))),a=Math.min(n.rows-1,Math.max(0,Math.floor(t.y/st)));let s=0;return o>0&&n.vWalls[o*n.rows+a]===0&&(s+=1),o<n.cols-1&&n.vWalls[(o+1)*n.rows+a]===0&&(s+=1),a>0&&n.hWalls[a*n.cols+o]===0&&(s+=1),a<n.rows-1&&n.hWalls[(a+1)*n.cols+o]===0&&(s+=1),s}function ui(e,t,n){const o=(t.x+n.x)/2,a=(t.y+n.y)/2,s=n.x-t.x,r=n.y-t.y,l=Math.hypot(s,r)||1,i=-r/l*44,c=s/l*44,h=B(e.maze,o+i,a+c,Y),d=B(e.maze,o-i,a-c,Y);return h&&d}function di(e,t){const n=t.x-Math.cos(t.angle)*40,o=t.y-Math.sin(t.angle)*40;return B(e.maze,n,o,4)}function yi(e,t,n,o){const a=Math.hypot(n.x-t.x,n.y-t.y),s=hi(e,n),r=ui(e,t,n),l=di(e,n),i=fi(Math.atan2(t.y-n.y,t.x-n.x),n.angle);switch(o){case"sray":return r?1:s<=2&&a<320||a<160?.9:a>350?.3:.55;case"laser":return s<=1?1:r?.95:Math.abs(n.speed)<30?.85:a>420?.45:.4;case"homing":return i>2.3?.9:s>=3&&a>250?.7:r||s<=1?.3:.5;case"split":return s<=1?1:l?.8:a<180?.85:.3;case"fragment":return r&&a<300?1:a<220?.75:.3;default:return 1}}function xi(e,t){let n=e-t;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return Math.abs(n)}function pi(e,t){if(e.mode==="coop"&&ei.TEAM_FOCUS){const a=qn(e,t);if(a)return a}let n=null,o=-1/0;for(const a of e.tanks){if(!a.alive||!et(e,t,a))continue;const s=Math.hypot(a.x-t.x,a.y-t.y),r=yi(e,t,a,t.weapon)*30;let l=1/0;for(const f of e.tanks)!f.alive||!et(e,t,f)||f.slot===a.slot||(l=Math.min(l,Math.hypot(f.x-a.x,f.y-a.y)));const i=Math.min(l,400)/400*20,c=xi(Math.atan2(t.y-a.y,t.x-a.x),a.angle)<.6&&s<500?25:0,h=a.shield>0?22:0,d=r+i+c-h-Math.min(s,600)/600*15;d>o&&(o=d,n=a)}return n}function Vt(e,t,n){return e<t?t:e>n?n:e}function Tt(e,t){let n=e-t;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n}let Mi=class{items=[];push(t,n){this.items.push({i:t,f:n});let o=this.items.length-1;for(;o>0;){const a=o-1>>1;if(this.items[a].f<=this.items[o].f)break;const s=this.items[a];this.items[a]=this.items[o],this.items[o]=s,o=a}}pop(){if(this.items.length===0)return;const t=this.items[0],n=this.items.pop();if(this.items.length>0){this.items[0]=n;let o=0;for(;;){const a=o*2+1,s=a+1;let r=o;if(a<this.items.length&&this.items[a].f<this.items[r].f&&(r=a),s<this.items.length&&this.items[s].f<this.items[r].f&&(r=s),r===o)break;const l=this.items[r];this.items[r]=this.items[o],this.items[o]=l,o=r}}return t}get size(){return this.items.length}};function gi(){return{kind:"awakened",stuck:0,dodgeUntil:0,dodgeSide:1,reverseUntil:0,goalKind:"enemy",splitBombId:-1,splitPrevMin:1/0,lastMineAt:-99,targetSlot:-1,path:[],pathAt:-1,aimX:0,aimY:0,think:0,bankAngle:null,bankFlight:0,lastX:0,lastY:0,stuckTicks:0,detourUntil:-1,detourDir:0,lastDodgeDir:0,threats:[]}}function En(e,t,n){const{maze:o}=e,a=Math.min(o.cols-1,Math.max(0,Math.floor(t/st)));return Math.min(o.rows-1,Math.max(0,Math.floor(n/st)))*o.cols+a}function wi(e,t){const{maze:n}=e,o=t%n.cols,a=(t-o)/n.cols,s=[];return o>0&&n.vWalls[o*n.rows+a]===0&&s.push(t-1),o<n.cols-1&&n.vWalls[(o+1)*n.rows+a]===0&&s.push(t+1),a>0&&n.hWalls[a*n.cols+o]===0&&s.push(t-n.cols),a<n.rows-1&&n.hWalls[(a+1)*n.cols+o]===0&&s.push(t+n.cols),s}function vi(e,t,n,o,a){const s=e.maze.cols*e.maze.rows,r=l=>{if(t<0||n<0||t>=s||n>=s)return[];if(t===n)return[t];const i=new Float64Array(s).fill(1/0),c=new Int32Array(s).fill(-1),h=new Uint8Array(s),d=n%e.maze.cols,f=(n-d)/e.maze.cols,x=g=>{const w=g%e.maze.cols,I=(g-w)/e.maze.cols;return Math.abs(w-d)+Math.abs(I-f)},u=g=>o&&o.has(g)?1+zt.DANGER_COST:1,p=new Mi;for(i[t]=0,p.push(t,x(t));p.size>0;){const g=p.pop();if(!(!g||h[g.i])){if(g.i===n)break;h[g.i]=1;for(const w of wi(e,g.i)){if(w<0||w>=s||h[w]||l&&l.has(w)&&w!==n)continue;const I=i[g.i]+u(w);I<i[w]&&(i[w]=I,c[w]=g.i,p.push(w,I+x(w)))}}}if(c[n]===-1)return[];const y=[];let M=n;for(;M!==-1&&(y.push(M),M!==t);)M=c[M];return y.reverse(),y};if(a&&a.size>0){const l=r(a);if(l.length>0)return l}return r()}function bi(e,t){const n=new Set,o=ue(e.maze);for(const a of e.tanks){if(!a.alive||!et(e,t,a))continue;const s=Math.cos(a.angle),r=Math.sin(a.angle);for(let l=8;l<=560;l+=8){const i=a.x+s*l,c=a.y+r*l;if(i<0||c<0||i>e.maze.width||c>e.maze.height||Dt(e.maze,o,i,c,1))break;const h=Math.floor(i/st),d=Math.floor(c/st);h>=0&&d>=0&&h<e.maze.cols&&d<e.maze.rows&&n.add(d*e.maze.cols+h)}}return n}function Ii(e,t,n,o,a,s){const r=Math.hypot(o-t,a-n),l=Math.max(1,Math.ceil(r/8)),i=ue(e);for(let c=1;c<=l;c+=1){const h=c/l,d=t+(o-t)*h,f=n+(a-n)*h;if(Dt(e,i,d,f,s))return!1}return!0}function Ti(e,t,n){let o=Ja[n]??1;if(o<=0)return 0;const a=e.tanks.find(r=>r.alive&&et(e,t,r)&&t.ai&&r.slot===t.ai.targetSlot)??e.tanks.find(r=>r.alive&&et(e,t,r));if(!a)return o;const s=r=>r==="gatling"||r==="fragment";return a.weapon==="laser"&&(s(n)||n==="shell")?o*=1.5:a.weapon==="homing"&&s(n)?o*=1.3:a.weapon==="ricochet"&&(s(n)||n==="shell")&&(o*=1.25),o}function Ai(e,t){let n=null,o=1/0;for(const a of e.crates){if(V(e,t.slot,a.x,a.y)||!Oo(t,a,Ja))continue;const s=oi(e.maze),r=qs(s,a.x,a.y);if(r<0)continue;const l=si(s,r),i=f=>{const x=qs(s,f.x,f.y);if(x<0)return 1/0;const u=l.next[x];if(u<0)return x===r?Math.hypot(f.x-a.x,f.y-a.y):1/0;const p=(u%s.cols+.5)*s.step,y=(Math.floor(u/s.cols)+.5)*s.step;return Math.hypot(f.x-p,f.y-y)+l.distance[u]*s.step/10},c=i(t);if(!Number.isFinite(c))continue;let h=1/0;for(const f of e.tanks)!f.alive||!et(e,t,f)||(h=Math.min(h,i(f)));const d=(c+20)*(h+st<c?1.8:1)/Ti(e,t,a.weapon);d<o&&(o=d,n=a)}return n}const xe=20,on=Y+6,Zs=new WeakMap;function ue(e){const t=Zs.get(e);if(t)return t;const n=Math.ceil(e.width/xe)+1,o=Math.ceil(e.height/xe)+1,a=Array.from({length:n*o},()=>[]),s=e.boxes;for(let l=0;l<s.length;l+=4){const i=Math.max(0,Math.floor((s[l]-on)/xe)),c=Math.min(n-1,Math.floor((s[l]+s[l+2]+on)/xe)),h=Math.max(0,Math.floor((s[l+1]-on)/xe)),d=Math.min(o-1,Math.floor((s[l+1]+s[l+3]+on)/xe));for(let f=h;f<=d;f++)for(let x=i;x<=c;x++)a[f*n+x].push(l)}const r={stride:n,rows:o,cells:a};return Zs.set(e,r),r}function Dt(e,t,n,o,a){const s=Math.floor(n/xe),r=Math.floor(o/xe);if(a>on||s<0||r<0||s>=t.stride||r>=t.rows)return B(e,n,o,a);const l=e.boxes;for(const i of t.cells[r*t.stride+s]){const c=Math.max(l[i]-n,0,n-(l[i]+l[i+2])),h=Math.max(l[i+1]-o,0,o-(l[i+1]+l[i+3]));if(c*c+h*h<a*a)return!0}return!1}function _o(e,t,n,o,a,s){const r=Math.hypot(a-n,s-o);if(r<1)return!0;const l=4,i=(a-n)/r,c=(s-o)/r;for(let h=l;h<=r;h+=l){const d=n+i*h,f=o+c*h;if(d<0||f<0||d>e.width||f>e.height||Dt(e,t,d,f,1))return!1}return!0}function fn(e,t){const n=[];for(const o of e.tanks)!o.alive||!et(e,t,o)||n.push({x:o.x,y:o.y,vx:Math.cos(o.angle)*o.speed,vy:Math.sin(o.angle)*o.speed,slot:o.slot});return n}function er(e,t,n,o){let a=Math.hypot(n.x-e,n.y-t)/o;for(let s=0;s<zt.INTERCEPT_ITERS;s+=1){const r=n.x+n.vx*a,l=n.y+n.vy*a;a=Math.hypot(r-e,l-t)/o}return{x:n.x+n.vx*a,y:n.y+n.vy*a,t:a}}function _e(e,t,n=t.angle){const o=Math.cos(n),a=Math.sin(n),s=t.x+o*(Y+4),r=t.y+a*(Y+4);return Dt(e,ue(e),s,r,Nt)?{x:t.x,y:t.y}:{x:s,y:r}}function Kn(e,t,n,o,a,s,r,l){const i=ue(e);let c=Math.cos(o)*a,h=Math.sin(o)*a,d=t,f=n,x=!1;for(let u=1;u<=l;u+=1){const p=c*J,y=h*J;Dt(e,i,d+p,f,Nt)?(c=-c,x=!0):d+=p,Dt(e,i,d,f+y,Nt)?(h=-h,x=!0):f+=y;const M=u*J;if(x&&M>=Qc&&(d-r.x)**2+(f-r.y)**2<=Lt**2)return null;for(const g of s){const w=g.x+g.vx*M,I=g.y+g.vy*M;if((d-w)**2+(f-I)**2<=Lt**2)return{angle:o,flight:M,victim:g.slot,bounced:x}}}return null}function Ei(e,t,n){const o=De[t.weapon];if(t.weapon==="turret")return Math.hypot(n.x-t.x,n.y-t.y)>Xc(e.maze,e.time,e.turretRangeGrowthRate)?null:{angle:Math.atan2(n.y-t.y,n.x-t.x),flight:0,victim:n.slot,bounced:!1};if(o.speed<=0)return null;const a=fn(e,t);if(a.length===0)return null;const s=a.find(c=>c.slot===n.slot)??a[0],r=er(t.x,t.y,s,o.speed),l=Math.atan2(r.y-t.y,r.x-t.x),i=_e(e.maze,t,l);return Kn(e.maze,i.x,i.y,l,o.speed,a,t,Math.ceil(Math.min(r.t+.15,o.life)/J))}function Ci(e,t,n){const o=_e(e.maze,t),a=ga(e.maze,o.x,o.y,n,Jc);if(Bo(a,t.x,t.y,Y+Nt))return null;for(const s of fn(e,t))if(Ft(a,s.x,s.y,Y+Nt)||Ft(a,s.x+s.vx*.2,s.y+s.vy*.2,Y+Nt))return{angle:n,flight:0,victim:s.slot,bounced:a.length>2};return null}function zi(e,t){const n=t.x-Math.cos(t.angle)*Gn,o=t.y-Math.sin(t.angle)*Gn;return!e.mines.some(a=>!a.dead&&Math.hypot(a.x-n,a.y-o)<qo*2)}function Si(e,t){const n=De[t.weapon];if(n.speed<=0)return null;const o=fn(e,t);if(o.length===0)return null;const a=Math.min(Math.round(zt.BANK_MAX_FLIGHT/J),Math.round(n.life/J));let s=null;for(let r=0;r<zt.BANK_SCAN;r+=1){const l=r/zt.BANK_SCAN*Math.PI*2,i=_e(e.maze,t,l),c=Kn(e.maze,i.x,i.y,l,n.speed,o,t,a);c&&(!s||c.flight<s.flight)&&(s=c)}return s}const js=new WeakMap,Js=Math.ceil(zt.DODGE_WINDOW/J),Lt=Y+Nt;function nr(e,t,n,o,a,s,r){const l=t.tanks[n];if(!l)return;let i=1/0,c=0,h=0;for(const u of t.tanks){if(!u.alive||!et(t,l,u))continue;const p=(u.slot===a?s:u.x)-e.x,y=(u.slot===a?r:u.y)-e.y,M=p*p+y*y;M<i&&(i=M,c=p,h=y)}if(i===1/0)return;const d=Math.atan2(e.vy,e.vx),f=De.homing.homingTurn*J,x=d+Vt(Tt(Math.atan2(h,c),d),-f,f);e.vx=o*Math.cos(x),e.vy=o*Math.sin(x)}function _i(e,t,n){const o=js.get(t),a=o?e.tick-o.tick:-1;if(t.kind!=="homing"&&o&&o.x[a]===t.x&&o.y[a]===t.y&&(o.expired||o.x.length>a+n))return o;const s={expired:!1,tick:e.tick,x:[t.x],y:[t.y],firstBounce:t.bounced?0:1/0},r=ue(e.maze);let{x:l,y:i,vx:c,vy:h,life:d}=t;const f=t.kind==="homing",x=Math.hypot(c,h),u=f?n:n+30;for(let p=1;p<=u;p++){if(d-=J,d<=0){s.expired=!0;break}if(f){const g={x:l,y:i,vx:c,vy:h};nr(g,e,t.owner,x,-1,0,0),c=g.vx,h=g.vy}const y=l+c*J,M=i+h*J;if(Dt(e.maze,r,y,i,Nt)){if(f)break;c=-c,s.firstBounce=Math.min(s.firstBounce,p)}else l=y;if(Dt(e.maze,r,l,M,Nt)){if(f)break;h=-h,s.firstBounce=Math.min(s.firstBounce,p)}else i=M;s.x.push(l),s.y.push(i)}return f||js.set(t,s),s}function Pi(e,t,n,o,a,s){const r=a-n,l=s-o,i=Math.max(0,Math.min(1,((e-n)*r+(t-o)*l)/(r*r+l*l||1))),c=e-(n+r*i),h=t-(o+l*i);return c*c+h*h}function Di(e,t,n,o=!0){const a=[];for(const s of e.bullets){if(s.dead||s.kind==="homing"&&(!o||s.owner===t.slot)||G(e,s.owner,t.slot)||V(e,t.slot,s.x,s.y))continue;const r=(Math.hypot(s.vx,s.vy)+Hn)*Math.min(s.life,n*J)+Lt+zt.DODGE_MARGIN;if((s.x-t.x)**2+(s.y-t.y)**2>r*r)continue;const l=_i(e,s,n),i=e.tick-l.tick,c=s.owner===t.slot&&s.kind==="split"&&s.life<=.6,h=s.owner===t.slot&&!c?Math.max(1,l.firstBounce-i,Math.ceil(s.safe/J)):1,d=Math.min(n,l.x.length-i-1);h<=d&&a.push({bullet:s,track:l,offset:i,start:h,end:d})}return a}function Cn(e,t,n,o){const a=e.mines.filter(u=>!u.dead&&!G(e,u.owner,t.slot)&&!V(e,t.slot,u.x,u.y)&&Math.hypot(u.x-t.x,u.y-t.y)<180),s=e.tanks.filter(u=>u.alive&&u.laserCharge>0&&et(e,t,u)),r=Di(e,t,Js,!1),l=e.bullets.filter(u=>u.kind==="homing"&&!u.dead&&u.owner!==t.slot&&!G(e,u.owner,t.slot)&&!V(e,t.slot,u.x,u.y)&&Math.hypot(u.x-t.x,u.y-t.y)<=(Math.hypot(u.vx,u.vy)+Hn)*Math.min(u.life,zt.DODGE_WINDOW)+Lt);if(!r.length&&!l.length&&!a.length&&!s.length)return n;const i=ue(e.maze);function c(u,p,y,M=1/0){let{x:g,y:w,angle:I}=t,A=1/0,T=1/0;const O=l.map(C=>({...C,speed:Math.hypot(C.vx,C.vy)})),H=u*(u<0?Yc:Hn);for(let C=1;C<=Js;C++){const E=ye*J;I+=C===1?y*E:Vt(Tt(p,I),-E,E);const D=C>M?0:H*J,N=g+Math.cos(I)*D,v=w+Math.sin(I)*D;Dt(e.maze,i,N,v,Y)?(Dt(e.maze,i,N,w,Y)||(g=N),Dt(e.maze,i,g,v,Y)||(w=v)):(g=N,w=v);for(const b of s){if(C!==Math.ceil((b.laserCharge-1e-6)/J))continue;const _=g-b.x,S=w-b.y;if(_*Math.cos(b.angle)+S*Math.sin(b.angle)<0)continue;const P=Math.abs(_*Math.sin(b.angle)-S*Math.cos(b.angle));A=Math.min(A,P*P),P<=Lt&&(T=Math.min(T,C))}for(const b of a){if(b.arm>C*J)continue;const _=Math.hypot(g-b.x,w-b.y)-qo-Y;A=Math.min(A,Math.max(0,_+Lt)**2),_<=0&&(T=Math.min(T,C))}for(const b of O){if(b.life-=J,b.dead||b.life<=0)continue;nr(b,e,b.owner,b.speed,t.slot,g,w);const _=b.x+b.vx*J,S=b.y+b.vy*J;if(Dt(e.maze,i,_,b.y,Nt)||Dt(e.maze,i,_,S,Nt)){b.dead=!0;continue}b.x=_,b.y=S;const P=(g-_)**2+(w-S)**2;A=Math.min(A,P),P<=Lt*Lt&&(T=Math.min(T,C))}for(const b of r){if(C<b.start||C>b.end)continue;const _=Pi(g,w,b.track.x[b.offset+C-1],b.track.y[b.offset+C-1],b.track.x[b.offset+C],b.track.y[b.offset+C]);A=Math.min(A,_),_<=Lt*Lt&&(T=Math.min(T,C))}}return Number.isFinite(T)?-200+T+Math.sqrt(A)*.1:Math.min(64,Math.sqrt(A))}const h=c(n.throttle,o,n.steer);if(h>=Lt+6)return n;let d=h+1,f=n,x=o;for(const u of[o,t.angle,t.angle-.65,t.angle+.65,t.angle-1.55,t.angle+1.55,t.angle+Math.PI]){const p=Tt(u,t.angle),y=Vt(p/(ye*J),-1,1);for(const M of[1,-1,0]){if(M===0&&u!==o)continue;let g=c(M,u,y);g<Lt+6&&M!==0&&(g=Math.max(g,c(M,u,y,16)));const w=g-Math.abs(Tt(u,o))*1.2-Math.abs(Tt(u,t.ai?.lastDodgeDir??o))*.6;w>d&&(d=w,x=u,f={throttle:M,steer:y,fire:n.fire&&Math.abs(y-n.steer)<.2})}}return t.ai&&(t.ai.lastDodgeDir=x),f}function Ri(e,t,n){let o=t.angle+Math.PI,a=-1/0;for(let s=0;s<9;s+=1){const r=t.angle+(s-4)*(Math.PI*2/9);let l=0;for(let c=6;c<=60;c+=6){const h=t.x+Math.cos(r)*c,d=t.y+Math.sin(r)*c;if(B(e.maze,h,d,Y+1))break;l=c}let i=l;if(n){const c=Math.atan2(t.y-n.y,t.x-n.x);i+=(1-Math.abs(Tt(r,c))/Math.PI)*8}i>a&&(a=i,o=r)}return o}function io(e,t,n){if(t.cloak>0||!be(e,t,n)||G(e,t.slot,n.slot))return!1;const o=Math.cos(t.angle),a=Math.sin(t.angle),s=n.x-t.x,r=n.y-t.y,l=s*o+r*a;if(l<=0||l>560||Math.abs(s*a-r*o)>Y+10)return!1;if(l<180)return!0;const c=ue(e.maze);return _o(e.maze,c,t.x,t.y,n.x,n.y)}function Ni(e,t){const n=t.ai??gi(),o=pi(e,t),a=o&&o.cloak<=0?o:qn(e,t);n.targetSlot=a?.slot??-1;const s=Ai(e,t),r=De[t.weapon];Math.hypot(t.x-n.lastX,t.y-n.lastY)<1.5?n.stuckTicks+=1:(n.stuckTicks=0,n.lastX=t.x,n.lastY=t.y),n.stuckTicks>18&&e.time>=n.detourUntil&&(n.detourUntil=e.time+.5,n.detourDir=Ri(e,t,a),n.path=[],n.stuckTicks=0);const l=s?Math.hypot(s.x-t.x,s.y-t.y):1/0,i=a?Math.hypot(a.x-t.x,a.y-t.y):1/0,c=s!==null&&(s.weapon==="mine"&&i<340||s.weapon==="laser"&&i<350&&a!==null&&(a.weapon==="shell"||a.weapon==="gatling"||a.weapon==="fragment")),h=a!==null&&(a.weapon==="laser"||a.weapon==="sray")&&i<420,d=s!==null&&!c&&!h&&(t.weapon==="shell"||l<180||l<i*.85),f=e.time-n.pathAt>zt.THINK_INTERVAL;if(f){n.pathAt=e.time;const C=En(e,t.x,t.y);let E=-1;if(d&&s)E=En(e,s.x,s.y);else if(a){const v=ii(e,t)??ai(e,t,a,a.x,a.y,"enemy");E=En(e,v.x,v.y)}const D=bi(e,t),N=new Set;for(const v of e.mines){if(v.dead||V(e,t.slot,v.x,v.y))continue;const b=Math.min(e.maze.cols-1,Math.max(0,Math.floor(v.x/st))),_=Math.min(e.maze.rows-1,Math.max(0,Math.floor(v.y/st)));N.add(_*e.maze.cols+b)}n.path=E>=0?vi(e,C,E,D,N):[],n.bankAngle=null,n.bankFlight=0}let x=null;if(a){const C=ue(e.maze),E=_e(e.maze,t);if(t.weapon==="laser")_o(e.maze,C,t.x,t.y,a.x,a.y)&&(x={angle:Math.atan2(a.y-t.y,a.x-t.x),flight:0,victim:a.slot,bounced:!1});else if(t.weapon==="homing"){const D=er(E.x,E.y,{x:a.x,y:a.y,vx:Math.cos(a.angle)*a.speed,vy:Math.sin(a.angle)*a.speed,slot:a.slot},r.speed);i<800&&_o(e.maze,C,E.x,E.y,a.x,a.y)&&(x={angle:Math.atan2(D.y-E.y,D.x-E.x),flight:D.t,victim:a.slot,bounced:!1})}else if(t.weapon==="split"){const D=li(e,t,a);D&&(x={angle:D.angle,flight:D.flight,victim:a.slot,bounced:!1})}else if(t.weapon==="sray"){if(t.cool<=.3){const D=ye*J,N=Math.atan2(a.y-t.y,a.x-t.x),v=Vt(Tt(N,t.angle),-D,D),b=[t.angle,t.angle+v,t.angle+D,t.angle-D,t.angle+D*.5,t.angle-D*.5,...n.bankAngle!==null?[n.bankAngle]:[],N],_=e.tick%23/23;for(let S=0;S<12;S+=1)b.push(t.angle+(S+_)*(Math.PI*2/12));for(const S of b)if(Ci(e,t,S)){n.bankAngle=S,x={angle:S,flight:0,victim:a.slot,bounced:!0};break}}}else if(x=Ei(e,t,a),!x&&f&&i<r.speed*zt.BANK_MAX_FLIGHT+Hn*zt.BANK_MAX_FLIGHT)x=Si(e,t),x&&(n.bankAngle=x.angle,n.bankFlight=x.flight);else if(!x&&n.bankAngle!==null){const D=_e(e.maze,t,n.bankAngle),N=Kn(e.maze,D.x,D.y,n.bankAngle,r.speed,fn(e,t),t,Math.ceil(Math.min(n.bankFlight+.16,r.life)/J));N?x=N:n.bankAngle=null}}if(t.weapon==="ricochet"&&a&&t.cool<=J){const C=_e(e.maze,t);x=Kn(e.maze,C.x,C.y,t.angle,De.ricochet.speed,fn(e,t),t,Math.ceil(zt.BANK_MAX_FLIGHT/J))??x??{angle:Math.atan2(a.y-C.y,a.x-C.x),flight:Math.hypot(a.x-C.x,a.y-C.y)/De.ricochet.speed,victim:a.slot,bounced:!1}}t.weapon==="split"&&i<90&&(x=null);let u=!1;if(a&&x&&t.cool<=J&&t.overheat<=J&&!(t.weapon==="laser"&&t.laserCharge>0)){const C=Math.abs(Tt(x.angle,t.angle)),E=r.speed>0?r.speed*x.flight:i;let D;switch(t.weapon){case"fragment":D=.22;break;case"gatling":D=.05+t.spread*.8;break;case"laser":D=ja*ye*.85;break;case"homing":D=.35;break;case"sray":D=ye*J+.02;break;default:D=Math.atan2(Y+Nt,Math.max(24,E))*.9}const N=t.weapon!=="fragment"||E<340,v=t.weapon!=="gatling"||t.heat<ti*.8,b=e.tanks[x.victim],_=Math.abs(b.speed)*x.flight<=(Y+Nt)*zt.CONF_K[t.weapon];u=C<=ye*J+D&&N&&v&&_}if(t.weapon==="split"){const C=e.bullets.find(E=>E.kind==="split"&&E.owner===t.slot&&!E.dead);if(C){let E=1/0;for(const N of e.tanks)!N.alive||!et(e,t,N)||(E=Math.min(E,Math.hypot(C.x-N.x,C.y-N.y)));if(n.splitBombId!==C.id)n.splitBombId=C.id,n.splitPrevMin=E,u=!1;else{const N=Math.hypot(C.x-t.x,C.y-t.y),v=.3,b=C.x+C.vx*v,_=C.y+C.vy*v;let S=1/0;for(const R of e.tanks){if(!R.alive||!et(e,t,R))continue;const z=R.x+Math.cos(R.angle)*R.speed*v,k=R.y+Math.sin(R.angle)*R.speed*v;S=Math.min(S,Math.hypot(b-z,_-k))}const P=N>150&&(E<70||S<75||E>n.splitPrevMin+.5||C.life<.35||N<190)||C.life<.5&&N>110;n.splitPrevMin=Math.min(n.splitPrevMin,E),u=P}}else n.splitBombId!==-1&&(n.splitBombId=-1,n.splitPrevMin=1/0)}if(!u&&(t.weapon==="shell"||t.weapon==="gatling")&&t.cool<=J&&t.overheat<=J&&e.bullets.length>0){const C=_e(e.maze,t),E=Math.cos(t.angle)*r.speed,D=Math.sin(t.angle)*r.speed;for(const N of e.bullets){if(N.owner===t.slot||N.dead||N.kind==="ricochet"||G(e,N.owner,t.slot)||V(e,t.slot,N.x,N.y))continue;const v=N.x-C.x,b=N.y-C.y,_=E-N.vx,S=D-N.vy,P=(v*_+b*S)/(_*_+S*S||1);if(P>0&&P<.3&&Math.hypot(v-P*_,b-P*S)<Nt*2){u=!0;break}}}if(t.weapon==="shield"&&t.cool<=0&&(e.bullets.some(C=>C.dead===!1&&C.owner!==t.slot&&!G(e,C.owner,t.slot)&&!V(e,t.slot,C.x,C.y)&&Math.hypot(C.x-t.x,C.y-t.y)<420)||a&&io(e,a,t)&&a.weapon!=="shield"&&a.weapon!=="mine")&&(u=!0),t.weapon==="mine"&&a&&t.cool<=0&&zi(e,t)){let C=!1;const E=ci(e,t,a);if(E){const D=t.x-Math.cos(t.angle)*Gn,N=t.y-Math.sin(t.angle)*Gn;C=Math.hypot(D-E.x,N-E.y)<30}else if(i<280){const D=Math.atan2(a.y-t.y,a.x-t.x);C=Math.abs(Tt(D,t.angle))>.85}if(!C&&i>200&&i<500){const D=Math.atan2(a.y-t.y,a.x-t.x),N=Math.abs(Tt(D,t.angle))<.5,v=Math.cos(Math.atan2(t.y-a.y,t.x-a.x)-a.angle)>.3;N&&v&&(C=!0)}C&&e.time-n.lastMineAt>2.5&&Math.floor(e.time*4)%2===0&&(u=!0,n.lastMineAt=e.time)}const p=ri(e,t,a,u);if(p)return p;if(e.time<n.detourUntil&&!x){const C=Tt(n.detourDir,t.angle);return Cn(e,t,{throttle:.8,steer:Vt(C/.35,-1,1),fire:u},n.detourDir)}if(x&&a){if(a.cool<.12&&io(e,a,t)&&t.cool>.2&&t.overheat<=0){const P=t.x-a.x,R=t.y-a.y,z=Math.hypot(P,R)||1,k=-R/z,L=P/z,F=!B(e.maze,t.x+k*30,t.y+L*30,Y),$=!B(e.maze,t.x-k*30,t.y-L*30,Y),nt=F&&!$?1:!F&&$?-1:Math.sign(Math.sin(e.time*1.7+t.slot))||1,dt=Math.atan2(L*nt,k*nt),K=Tt(dt,t.angle),j=Vt(K/(ye*J),-1,1),ft=Math.abs(K)<1.2?1:.4;return Cn(e,t,{throttle:ft,steer:j,fire:u},dt)}const C=Tt(x.angle,t.angle),E=Vt(C/(ye*J),-1,1),D=a.cool>.18||Math.abs(Tt(a.angle,Math.atan2(t.y-a.y,t.x-a.x)))>.9||t.shield>0,N=e.mode==="coop"&&e.tanks.some(P=>P.alive&&P.slot!==t.slot&&io(e,a,P)),v=a.weapon==="homing"?.5:a.weapon==="ricochet"?.65:1,b=(a.weapon==="laser"?.5:1)*(N?.55:1),_=Math.max(Y*2+4,zt.RANGE[t.weapon]*(D?.04:.25)*b*v);let S;if(i<_*.7)S=B(e.maze,t.x-Math.cos(t.angle)*(Y+20),t.y-Math.sin(t.angle)*(Y+20),Y)?.4:-1;else if(i<_){const P=(xn(`${t.slot}:${Math.floor(e.time*1.3)}`)/4294967296-.5)*1.6;S=Math.sin(e.time*(2.2+Math.abs(P))+P*6.28)*.75}else i<_*1.3?S=.7:S=1;return Math.abs(C)>.9&&(S*=.3),S>0&&ni(e,t,a)&&(S=0),Cn(e,t,{throttle:S,steer:E,fire:u},x.angle)}const y=En(e,t.x,t.y);for(;n.path.length>0&&n.path[0]===y;)n.path.shift();let M=t.x,g=t.y,w=!1;for(;n.path.length>0;){const C=n.path[0],E=C%e.maze.cols,D=(C-E)/e.maze.cols,N=mt(e.maze,E,D),v=Math.hypot(N.x-t.x,N.y-t.y),b=Math.abs(Tt(Math.atan2(N.y-t.y,N.x-t.x),t.angle));if(v<zt.WAYPOINT_CAPTURE||v<zt.WAYPOINT_SIDE_GRACE&&b>1){n.path.shift();continue}M=N.x,g=N.y,w=!0;break}if(w&&n.path.length>1&&Math.abs(Tt(Math.atan2(g-t.y,M-t.x),t.angle))<.9)for(let E=Math.min(n.path.length-1,8);E>=1;E-=1){const D=n.path[E],N=D%e.maze.cols,v=(D-N)/e.maze.cols,b=mt(e.maze,N,v);if(Ii(e.maze,t.x,t.y,b.x,b.y,Y+4)){M=b.x,g=b.y;break}}w||(d&&s?(M=s.x,g=s.y):a&&(M=a.x,g=a.y));const I=Math.atan2(g-t.y,M-t.x),A=Tt(I,t.angle),T=Vt(A/.5,-1,1),H=B(e.maze,t.x+Math.cos(t.angle)*(Y+12),t.y+Math.sin(t.angle)*(Y+12),Y)?Vt(1-Math.abs(A)/1.5,.12,1):Vt(1-Math.abs(A)/1.5,.3,1);return Cn(e,t,{throttle:H,steer:T,fire:u},I)}const ki=.35;class Wi{items=[];push(t,n){this.items.push({i:t,f:n});let o=this.items.length-1;for(;o>0;){const a=o-1>>1;if(this.items[a].f<=this.items[o].f)break;const s=this.items[a];this.items[a]=this.items[o],this.items[o]=s,o=a}}pop(){if(this.items.length===0)return;const t=this.items[0],n=this.items.pop();if(this.items.length>0){this.items[0]=n;let o=0;for(;;){const a=o*2+1,s=a+1;let r=o;if(a<this.items.length&&this.items[a].f<this.items[r].f&&(r=a),s<this.items.length&&this.items[s].f<this.items[r].f&&(r=s),r===o)break;const l=this.items[r];this.items[r]=this.items[o],this.items[o]=l,o=r}}return t}get size(){return this.items.length}}function Jn(e="original"){return{kind:e,lastMineAt:-99,path:[],pathAt:-1,aimX:0,aimY:0,think:0,bankAngle:null,bankFlight:0,lastX:0,lastY:0,stuckTicks:0,detourUntil:-1,detourDir:0,lastDodgeDir:0,threats:[],splitBombId:-1,splitPrevMin:1/0,stuck:0,dodgeUntil:0,dodgeSide:1,reverseUntil:0,targetSlot:-1,goalKind:"enemy"}}function Re(e,t,n){const{maze:o}=e,a=Math.min(o.cols-1,Math.max(0,Math.floor(t/X)));return Math.min(o.rows-1,Math.max(0,Math.floor(n/X)))*o.cols+a}function Oi(e,t){const{maze:n}=e,o=t%n.cols,a=(t-o)/n.cols,s=[];return n.vWalls[o*n.rows+a]===0&&s.push(t-1),n.vWalls[(o+1)*n.rows+a]===0&&s.push(t+1),n.hWalls[a*n.cols+o]===0&&s.push(t-n.cols),n.hWalls[(a+1)*n.cols+o]===0&&s.push(t+n.cols),s}function Zo(e,t,n){const o=e.maze.cols*e.maze.rows;if(t<0||n<0||t>=o||n>=o)return[];if(t===n)return[t];const a=new Float64Array(o).fill(1/0),s=new Int32Array(o).fill(-1),r=new Uint8Array(o),l=n%e.maze.cols,i=(n-l)/e.maze.cols,c=x=>{const u=x%e.maze.cols,p=(x-u)/e.maze.cols;return Math.abs(u-l)+Math.abs(p-i)},h=new Wi;for(a[t]=0,h.push(t,c(t));h.size>0;){const x=h.pop();if(!(!x||r[x.i])){if(x.i===n)break;r[x.i]=1;for(const u of Oi(e,x.i)){if(u<0||u>=o||r[u])continue;const p=a[x.i]+1;p<a[u]&&(a[u]=p,s[u]=x.i,h.push(u,p+c(u)))}}}if(s[n]===-1)return[];const d=[];let f=n;for(;f!==-1&&(d.push(f),f!==t);)f=s[f];return d.reverse(),d}function or(e,t){let n=null,o=1/0;for(const a of e.tanks){if(!a.alive||!et(e,t,a))continue;const s=Math.hypot(a.x-t.x,a.y-t.y);s<o&&(o=s,n=a)}return n}function sr(e,t){let n=null,o=1/0;for(const a of e.crates){if(V(e,t.slot,a.x,a.y)||a.taken||a.fall>0)continue;const s=Math.hypot(a.x-t.x,a.y-t.y);s<o&&(o=s,n={x:a.x,y:a.y})}return n}function hn(e,t){let n=e-t;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n}function UiLegacy(e,t){return t.utilityQueue.length>0||Go(t.weapon)?un(e,t):t.aiKind==="alpha"?Cl(e,t):un(e,t)}function unLegacy(e,t){let n;t.aiKind==="strengthened"?n=Gc(e,t):t.aiKind==="alpha"?n=Qa(e,t):t.aiKind==="awakened"?n=Ni(e,t):n=t.aiKind==="elite"?Fi(e,t):Bi(e,t);const o=t.utilityQueue[0]??(ve(t.weapon)?t.weapon:null);if(o&&(n={...n,fire:Io(e,t,o)}),e.tanks.some(s=>s.alive&&s.slot!==t.slot&&s.cloak<=0&&!G(e,t.slot,s.slot)&&V(e,t.slot,s.x,s.y))&&Math.abs(n.throttle)<.05&&t.frozen<=0){const s=e.smokes.find(l=>{if(l.dead||l.owner===t.slot)return!1;const i=e.tanks[l.owner];return t.team!==null&&i?.team===t.team?!1:Math.hypot(t.x-l.x,t.y-l.y)<=l.radius}),r=s?Math.atan2(t.y-s.y,t.x-s.x):t.angle+Math.PI*.45;n={...n,throttle:.7,steer:Math.max(-1,Math.min(1,hn(r,t.angle)/.5))}}return n}function Bi(e,t){const n=t.ai??Jn("original");n.kind="original";const o=or(e,t);n.targetSlot=o?.slot??-1;const a=sr(e,t),s=n.lastX!==0?Math.hypot(t.x-n.lastX,t.y-n.lastY):1/0,r=o!==null&&Math.hypot(o.x-t.x,o.y-t.y)<U*4;if(n.stuckTicks=r&&s<1.5?n.stuckTicks+1:0,n.lastX=t.x,n.lastY=t.y,n.stuckTicks>=2&&(n.reverseUntil=e.time+.55,n.dodgeSide=Mt(e.rng,2)===0?-1:1,n.stuckTicks=0),e.time<n.reverseUntil)return{throttle:-1,steer:n.dodgeSide,fire:!1};let l=!1,i=1;for(const g of e.bullets){if(g.owner===t.slot||G(e,g.owner,t.slot)||V(e,t.slot,g.x,g.y))continue;const w=t.x-g.x,I=t.y-g.y,A=Math.hypot(w,I);if(A>110||A<1)continue;if((g.vx*w+g.vy*I)/(Math.hypot(g.vx,g.vy)*A)>.86){l=!0,i=g.vx*I-g.vy*w>0?-1:1;break}}const c=a!==null&&(!o||Math.hypot(a.x-t.x,a.y-t.y)<Math.hypot(o.x-t.x,o.y-t.y)-60);if(e.time-n.pathAt>ki||n.path.length===0){n.pathAt=e.time;const g=Re(e,t.x,t.y),w=c&&a?Re(e,a.x,a.y):o?Re(e,o.x,o.y):-1;n.path=w>=0?Zo(e,g,w):[],o&&(n.aimX=o.x+(Mt(e.rng,60)-30),n.aimY=o.y+(Mt(e.rng,60)-30))}if(l)return{throttle:-1,steer:i,fire:!1};let h=t.x,d=t.y,f=!1;for(;n.path.length>0;){const g=n.path[0],w=g%e.maze.cols,I=(g-w)/e.maze.cols,A=mt(e.maze,w,I);if(Math.hypot(A.x-t.x,A.y-t.y)<14&&n.path.length>1){n.path.shift();continue}h=A.x,d=A.y,f=!0;break}f||(c&&a?(h=a.x,d=a.y):o&&(h=o.x,d=o.y));const x=Math.atan2(d-t.y,h-t.x),u=hn(x,t.angle),p=Math.max(-1,Math.min(1,u/.5)),y=Math.abs(u)<1?1:.4;let M=!1;if(o&&t.cool<=0&&t.overheat<=0){const g=Math.atan2(n.aimY-t.y,n.aimX-t.x),w=Math.abs(hn(g,t.angle)),I=Math.hypot(n.aimX-t.x,n.aimY-t.y);w<I/260&&pt(e.maze,t.x,t.y,n.aimX,n.aimY)&&Mt(e.rng,100)<85&&(M=!0)}return{throttle:y,steer:p,fire:M}}function Li(e,t){let n=null;for(const o of e.bullets){if(o.dead||G(e,o.owner,t.slot)||V(e,t.slot,o.x,o.y))continue;let a=o.x,s=o.y,r=o.vx,l=o.vy,i=1/0,c=0;for(let d=1;d<=42;d+=1){const f=a+r*m,x=s+l*m,u=B(e.maze,f,s,1),p=B(e.maze,a,x,1);u?r=-r:a=f,p?l=-l:s=x;const y=Math.hypot(t.x-a,t.y-s);y<i&&(i=y,c=d*m)}if(i>U+17||c>.62)continue;const h=o.vx*(t.y-o.y)-o.vy*(t.x-o.x)>0?-1:1;(!n||c<n.time)&&(n={time:c,distance:i,side:h})}return n}function mi(e,t){const n=Re(e,t.x,t.y);let o=null;for(const a of e.tanks){if(!a.alive||!et(e,t,a))continue;const s=Zo(e,n,Re(e,a.x,a.y));(!o||s.length>0&&(o.path.length===0||s.length<o.path.length))&&(o={tank:a,path:s})}return o}function Fi(e,t){const n=t.ai??Jn("elite");n.kind="elite",n.targetSlot=-1;const o=Li(e,t);if(o)return n.dodgeUntil=Math.max(n.dodgeUntil,e.time+Math.min(.38,o.time+.16)),n.dodgeSide=o.side,{throttle:o.time<.18?-1:1,steer:o.side,fire:!1};if(e.time<n.dodgeUntil)return{throttle:1,steer:n.dodgeSide,fire:!1};if(e.time<n.reverseUntil)return{throttle:-1,steer:n.dodgeSide,fire:!1};let a=or(e,t);n.targetSlot=a?.slot??-1;const s=sr(e,t);if(e.time-n.pathAt>.12){const u=mi(e,t);a=u?.tank??a,n.targetSlot=a?.slot??-1;const p=Re(e,t.x,t.y);let y=u?.path??[],M="enemy";if(s&&a){const I=Zo(e,p,Re(e,s.x,s.y));I.length>0&&(t.weapon==="shell"||I.length<y.length+2)&&(y=I,M="crate")}const g=Math.hypot(t.x-n.lastX,t.y-n.lastY),w=n.lastX!==0&&g<2.5&&y.length>1;if(n.stuck=w?n.stuck+1:0,w&&(n.reverseUntil=e.time+.5,n.dodgeSide=Mt(e.rng,2)===0?-1:1),n.lastX=t.x,n.lastY=t.y,n.pathAt=e.time,n.path=y,n.goalKind=M,n.targetSlot=a?.slot??-1,a){const I=it[t.weapon].speed,A=I>0?Math.min(.7,Math.hypot(a.x-t.x,a.y-t.y)/I):0;n.aimX=a.x+Math.cos(a.angle)*a.speed*A+(Mt(e.rng,20)-10),n.aimY=a.y+Math.sin(a.angle)*a.speed*A+(Mt(e.rng,20)-10)}}const r=n.path;let l=t.x,i=t.y;for(;r.length>0;){const u=r[0],p=u%e.maze.cols,y=(u-p)/e.maze.cols,M=mt(e.maze,p,y);if(Math.hypot(M.x-t.x,M.y-t.y)<16&&r.length>1){r.shift();continue}if(l=M.x,i=M.y,r.length>1){const g=r[1],w=g%e.maze.cols,I=(g-w)/e.maze.cols,A=mt(e.maze,w,I);pt(e.maze,t.x,t.y,A.x,A.y)&&(l=A.x,i=A.y,r.shift())}break}r.length===0&&n.goalKind==="crate"&&s?(l=s.x,i=s.y):r.length===0&&a&&(l=a.x,i=a.y);const c=Math.atan2(i-t.y,l-t.x),h=hn(c,t.angle),d=Math.max(-1,Math.min(1,h/.36)),f=Math.abs(h)>2.15?-.85:Math.abs(h)>.95?.55:1;let x=!1;if(a&&t.cool<=0&&t.overheat<=0){const u=Math.atan2(n.aimY-t.y,n.aimX-t.x),p=Math.abs(hn(u,t.angle)),y=Math.hypot(n.aimX-t.x,n.aimY-t.y);pt(e.maze,t.x,t.y,n.aimX,n.aimY)&&p<Math.max(.06,16/Math.max(50,y))&&Mt(e.rng,100)<96&&(x=!0)}return{throttle:f,steer:d,fire:x}}export{Gi as A,yc as B,Xi as C,be as D,Mn as E,Sa as F,Qi as G,We as H,Yi as I,Wa as a,Sl as b,B as c,Ca as d,qt as e,tt as f,pt as g,ge as h,ve as i,Na as j,Zn as k,Uo as l,Fa as m,_l as n,mr as o,Ft as p,Hi as q,Ll as r,ya as s,ga as t,Ne as u,ua as v,Pl as w,ha as x,Pe as y,Ki as z};


/* __TANK_FORT_AI_STRATEGY_LAYER__ entry points */
function Qa(e,t){return __tfaiApply(e,t,QaOld(e,t))}
function un(e,t){return __tfaiApply(e,t,unLegacy(e,t))}
function Ui(e,t){return __tfaiApply(e,t,UiLegacy(e,t))}

/* __TANK_FORT_AI_STRATEGY_LAYER__ */
/*
 * Tank Fort · 战术 AI 扩展层
 *
 * 这是追加到 ai-CTuJcFfW.js 末尾的源码，运行在 AI 模块的同一个词法作用域内。
 * 它不替换旧 AI 的寻路、闪避和弹道搜索，只在其输入结果上做一层“战术决策”：
 *   - 爆破 / 电弧：优先升级己方炮台，否则寻找真正有价值的墙段；
 *   - 修筑：只在能挡住敌车、敌弹或保护己方炮台时释放；
 *   - 傀儡：优先贴近炮台升级，否则作为推进单位召唤；
 *   - 炮台：旋转车体寻找墙角、掩体和交火覆盖更好的落点；
 *   - 火池：穿过墙体瞄准预判位置，优先覆盖敌方密集方向；
 *   - 真伤弹：优先拆炮台、打带盾目标，并安全地升级己方炮台。
 *
 * 只对顶配、觉悟和 αTank 生效；原始版与精良版保持原行为，便于对比与回归。
 */

const __tfaiTick = 1 / 60;
const __tfaiTurn = 3.8;
const __tfaiMarked = new WeakSet();
const __tfaiPlans = new WeakMap();
const __tfaiHazardState = new WeakMap();
const __tfaiSiegeState = new WeakMap();
const __tfaiMoveState = new WeakMap();
const __tfaiVeteran = new Set(["strengthened", "awakened", "alpha"]);
const __tfaiUtilitySet = new Set([
  "demolition",
  "fortify",
  "electricArc",
  "puppet",
]);
const __tfaiSupportUpgradeSet = new Set([
  "invisibility",
  "frost",
  "freeze",
  "sprint",
  "blink",
  "smoke",
]);
const __tfaiAttackSet = new Set(["turret", "firePool", "trueDamage"]);
const __tfaiSiegeWeapons = new Set([
  "shell", "fragment", "gatling", "laser", "sray", "split",
  "ricochet", "nuke", "trueDamage", "firePool",
]);
const __tfaiProfiles = Object.freeze({
  strengthened: {
    name: "strengthened",
    method: "rules",
    interval: 1.2,
    emergencyGap: 0.45,
    wallReach: 105,
    upgradeReach: 72,
    leadTargets: false,
    turretReposition: false,
    switchMargin: 0,
    horizon: 0,
    hazardHorizon: 0.45,
  },
  awakened: {
    name: "awakened",
    method: "utility",
    interval: 0.6,
    emergencyGap: 0.22,
    wallReach: 255,
    upgradeReach: 165,
    leadTargets: true,
    turretReposition: true,
    switchMargin: 6,
    horizon: 0.9,
    hazardHorizon: 0.65,
  },
  alpha: {
    name: "alpha",
    method: "lookahead",
    interval: 0.3,
    emergencyGap: 0.1,
    wallReach: 360,
    upgradeReach: 180,
    leadTargets: true,
    turretReposition: true,
    switchMargin: 8,
    horizon: 2.4,
    hazardHorizon: 0.85,
  },
});
const __tfaiCratePriority = Object.freeze({
  shield: 25,
  turret: 28,
  puppet: 25,
  freeze: 22,
  electricArc: 21,
  trueDamage: 21,
  firePool: 19,
  demolition: 18,
  frost: 16,
  invisibility: 16,
  smoke: 15,
  sprint: 14,
  blink: 14,
  nuke: 17,
  ricochet: 17,
  laser: 17,
  sray: 18,
  homing: 15,
  split: 15,
  gatling: 14,
  fragment: 13,
  mine: 13,
  expansion: 13,
  collapse: 12,
  fortify: 12,
  remoteMissile: 12,
});
const __tfaiGunUpgradeSet = new Set([
  "fragment",
  "gatling",
  "homing",
  "split",
  "nuke",
  "ricochet",
  "laser",
  "sray",
  "trueDamage",
]);
const __tfaiGrowthTurretActions = new Set([
  "puppet",
  "smoke",
  "invisibility",
  "sprint",
]);
const __tfaiCombatTurretActions = new Set([
  "freeze",
  "frost",
  "trueDamage",
  "electricArc",
  "demolition",
  "fragment",
  "gatling",
  "homing",
  "split",
  "nuke",
  "ricochet",
  "laser",
  "sray",
]);

function __tfaiClamp(value, low, high) {
  return Math.max(low, Math.min(high, value));
}

function __tfaiHoldingTurret(t) {
  return t.weapon === "turret" && (t.ammo ?? 0) > 0;
}

function __tfaiCratePreservesTurret(weapon) {
  // 游戏拾取规则：护盾直接加层；实用武器进入独立队列；只有主武器箱会覆盖
  // tank.weapon。因此携带炮台时只有“会覆盖主武器”的箱子是禁区。
  return weapon === "shield" || ve(weapon);
}

function __tfaiAngleDelta(a, b) {
  let delta = a - b;
  while (delta > Math.PI) delta -= Math.PI * 2;
  while (delta < -Math.PI) delta += Math.PI * 2;
  return delta;
}

function __tfaiDebugEnabled() {
  return (
    typeof globalThis !== "undefined" &&
    typeof globalThis.location !== "undefined" &&
    String(globalThis.location.search).includes("aiDebug=1")
  );
}

function __tfaiRecord(e, t, kind, action, reason, result, base) {
  if (!__tfaiDebugEnabled() || bo.has(e)) return;
  const root = globalThis;
  const debug =
    root.__TANK_FORT_AI_DEBUG__ ??
    (root.__TANK_FORT_AI_DEBUG__ = {
      layer: "tactical-v2",
      states: {},
      actions: {},
      reasons: {},
      shots: {},
      last: null,
    });
  const stateKey = `${t.aiKind}:${kind}`;
  const actionKey = `${t.aiKind}:${kind}:${action}:${reason}`;
  debug.states[stateKey] = (debug.states[stateKey] ?? 0) + 1;
  debug.actions[actionKey] = (debug.actions[actionKey] ?? 0) + 1;
  debug.reasons[reason] = (debug.reasons[reason] ?? 0) + 1;
  if (result.fire && !(base && base.fire)) {
    debug.shots[kind] = (debug.shots[kind] ?? 0) + 1;
  }
  debug.last = {
    tick: e.tick,
    bot: t.slot,
    kind,
    action,
    reason,
    fire: !!result.fire,
  };
}

function __tfaiDone(e, t, kind, action, reason, base, patch) {
  const result = { ...base, ...patch };
  __tfaiMarked.add(result);
  __tfaiRecord(e, t, kind, action, reason, result, base);
  return result;
}

function __tfaiReady(t) {
  return (
    t.frozen <= 0 &&
    (t.cool ?? 0) <= __tfaiTick &&
    (t.overheat ?? 0) <= __tfaiTick &&
    (t.utilityCooldown ?? 0) <= __tfaiTick
  );
}

function __tfaiSteer(t, targetAngle) {
  const delta = __tfaiAngleDelta(targetAngle, t.angle);
  return __tfaiClamp(delta / (__tfaiTurn * __tfaiTick), -1, 1);
}

function __tfaiAfterSteer(t, steer, targetAngle) {
  return Math.abs(
    __tfaiAngleDelta(
      targetAngle,
      t.angle + steer * __tfaiTurn * __tfaiTick,
    ),
  );
}

function __tfaiHostiles(e, t) {
  return e.tanks.filter(
    (other) => other.alive && other.slot !== t.slot && be(e, t, other),
  );
}

function __tfaiVisibleHostiles(e, t) {
  return e.tanks.filter(
    (other) => other.alive && other.slot !== t.slot && et(e, t, other),
  );
}

function __tfaiOwnTurrets(e, t) {
  return e.turrets.filter((turret) => !turret.dead && Qt(e, t.slot, turret));
}

function __tfaiHostileTurrets(e, t) {
  return e.turrets.filter((turret) => !turret.dead && !Qt(e, t.slot, turret));
}

/* ── 新版场地武器与炮台范围威胁 ───────────────────────────────────── */

function __tfaiOwnedBy(e, t, owner) {
  return owner === t.slot || G(e, owner, t.slot);
}

function __tfaiCollectHazards(e, t) {
  const pools = (e.firePools ?? []).filter(
    (pool) => !pool.dead && !__tfaiOwnedBy(e, t, pool.owner),
  );
  const arcs = [];
  for (const arc of e.electricArcs ?? []) {
    if (arc.dead || __tfaiOwnedBy(e, t, arc.owner)) continue;
    for (const wall of arc.walls ?? []) {
      arcs.push(__tfaiWallGeometry(e, wall));
    }
  }
  const auras = [];
  const lasers = [];
  const armedFirePools = [];
  for (const enemy of e.tanks) {
    if (!enemy.alive || enemy.slot === t.slot || !be(e, t, enemy)) continue;
    if (__tfaiResourceHead(enemy) !== "firePool") continue;
    armedFirePools.push({
      x: enemy.x,
      y: enemy.y,
      owner: enemy.slot,
    });
  }
  for (const turret of __tfaiHostileTurrets(e, t)) {
    if (turret.weapon === "freeze" || turret.weapon === "frost") {
      const age = Math.max(0, e.time - (turret.spawnedAt ?? e.time));
      auras.push({
        x: turret.x,
        y: turret.y,
        radius: Xc(e.maze, age, e.turretRangeGrowthRate) * 0.96,
        weapon: turret.weapon,
      });
    } else if (turret.weapon === "laser" && (turret.laserCharge > 0 || turret.cool > 0.9)) {
      lasers.push(turret);
    }
  }
  return { pools, arcs, auras, lasers, armedFirePools };
}

function __tfaiHazardsPresent(hazards) {
  return (
    hazards.pools.length > 0 ||
    hazards.arcs.length > 0 ||
    hazards.auras.length > 0 ||
    hazards.lasers.length > 0 ||
    hazards.armedFirePools.length > 0
  );
}

function __tfaiHazardRiskAt(e, t, hazards, x, y, time) {
  let risk = 0;
  const tankRadius = tt(t);
  for (const pool of hazards.pools) {
    const px = pool.x + (pool.vx ?? 0) * time;
    const py = pool.y + (pool.vy ?? 0) * time;
    const gap =
      Math.hypot(x - px, y - py) -
      (pool.radius ?? 20) -
      tankRadius -
      7;
    if (gap <= 0) risk += 900 + (-gap + 1) * 90;
    else if (gap < 30) risk += (30 - gap) * 6;
  }
  for (const geom of hazards.arcs) {
    const gap =
      __tfaiPointWallDistance(x, y, geom) -
      tankRadius -
      It / 2 -
      6;
    if (gap <= 0) risk += 760 + (-gap + 1) * 80;
    else if (gap < 26) risk += (26 - gap) * 5;
  }
  for (const aura of hazards.auras) {
    const gap = Math.hypot(x - aura.x, y - aura.y) - (aura.radius - tankRadius);
    if (gap <= 0) risk += aura.weapon === "freeze" ? 520 : 190;
    else if (gap < 24) risk += (24 - gap) * 2;
  }
  for (const turret of hazards.lasers) {
    if (!pt(e.maze, turret.x, turret.y, x, y)) continue;
    const dx = x - turret.x;
    const dy = y - turret.y;
    const lateral = Math.abs(
      dx * Math.sin(turret.angle) - dy * Math.cos(turret.angle),
    );
    if (lateral <= tankRadius + 10) risk += 620 * (turret.laserCharge > 0 ? 1 : 0.55);
  }
  for (const enemy of hazards.armedFirePools) {
    // 对手手里的火池和已经落地的火池是两种威胁。这里约束的是“还没交”的牌：
    // 进入爆发半径后，第一跳可能在来不及开出掩体前命中；邻接缓冲区用于让车体
    // 提前转向并拉开，而不是等火池出现后再从边缘往外挤。
    const poolRadius = Number.isFinite(Er) ? Er : 78;
    const moveSpeed = Number.isFinite(ds) ? ds : 90;
    const cooldown = Number.isFinite(Pr) ? Pr : 2;
    const burstRadius = poolRadius + tankRadius + 20;
    const buffer = Math.max(38, moveSpeed * Math.min(0.62, cooldown * 0.31));
    const distance = Math.hypot(x - enemy.x, y - enemy.y);
    const gap = distance - burstRadius;
    if (gap <= 0) {
      risk += 760 + (-gap + 1) * 34;
    } else if (gap < buffer) {
      risk += (buffer - gap) * (roleRushGuard(t) ? 5.4 : 8.2);
    }
  }
  return risk;
}

function roleRushGuard(t) {
  return (t.shield ?? 0) >= 2 && (t.weapon === "firePool" || t.weapon === "gatling");
}

function __tfaiCurrentHazardRisk(e, t) {
  const hazards = __tfaiCollectHazards(e, t);
  if (!__tfaiHazardsPresent(hazards)) return 0;
  return __tfaiHazardRiskAt(e, t, hazards, t.x, t.y, 0);
}

function __tfaiHazardDodge(e, t, input, profile) {
  const hazards = __tfaiCollectHazards(e, t);
  if (!__tfaiHazardsPresent(hazards)) return null;
  const hazardState =
    __tfaiHazardState.get(t) ?? { steer: 0, throttle: 0, until: -1 };
  __tfaiHazardState.set(t, hazardState);
  const ticks = Math.max(18, Math.ceil(profile.hazardHorizon / __tfaiTick));
  const forwardSpeed = 130;
  const reverseSpeed = 90;
  const maze = e.maze;

  function simulate(throttle, steer) {
    let x = t.x;
    let y = t.y;
    let angle = t.angle;
    let risk = 0;
    let closest = Infinity;
    for (let index = 1; index <= ticks; index += 1) {
      angle += steer * __tfaiTurn * __tfaiTick;
      const speed = throttle > 0 ? forwardSpeed * throttle : reverseSpeed * throttle;
      const nx = x + Math.cos(angle) * speed * __tfaiTick;
      const ny = y + Math.sin(angle) * speed * __tfaiTick;
      if (!B(maze, nx, y, U)) x = nx;
      if (!B(maze, x, ny, U)) y = ny;
      const stepRisk = __tfaiHazardRiskAt(
        e,
        t,
        hazards,
        x,
        y,
        index * __tfaiTick,
      );
      risk += stepRisk;
      closest = Math.min(closest, stepRisk);
      if (risk > 5000) break;
    }
    return { risk, closest, throttle, steer };
  }

  const baseline = simulate(input.throttle ?? 0, input.steer ?? 0);
  if (baseline.risk <= 0) {
    if (e.time >= hazardState.until) {
      hazardState.steer = 0;
      hazardState.throttle = 0;
    }
    return null;
  }
  const candidates = [{ throttle: input.throttle ?? 0, steer: input.steer ?? 0, bias: 0 }];
  for (const throttle of [0, 1, -1]) {
    candidates.push({ throttle, steer: 0, bias: 3 });
    for (const desired of [
      t.angle - 1.25,
      t.angle + 1.25,
      t.angle - 0.65,
      t.angle + 0.65,
      t.angle + Math.PI,
      t.angle + 1.75,
      t.angle - 1.75,
    ]) {
      candidates.push({
        throttle,
        steer: __tfaiSteer(t, desired),
        bias: 9,
      });
    }
  }
  let best = baseline;
  let bestScore = baseline.risk;
  for (const candidate of candidates) {
    const result = simulate(candidate.throttle, candidate.steer);
    const continuity =
      e.time < hazardState.until &&
      Math.sign(candidate.steer) === Math.sign(hazardState.steer) &&
      Math.sign(candidate.throttle) === Math.sign(hazardState.throttle)
        ? -18
        : 0;
    const score = result.risk + candidate.bias + continuity;
    if (score < bestScore) {
      bestScore = score;
      best = { ...result, bias: candidate.bias };
    }
  }
  if (bestScore >= baseline.risk - 1) return null;
  hazardState.steer = best.steer;
  hazardState.throttle = best.throttle;
  hazardState.until = e.time + 0.38;
  return {
    throttle: best.throttle,
    steer: best.steer,
    fire: false,
  };
}

function __tfaiSameWall(a, b) {
  return (
    !!a &&
    !!b &&
    a.orientation === b.orientation &&
    a.x === b.x &&
    a.y === b.y
  );
}

function __tfaiWallGeometry(e, wall) {
  return ge(e.maze, wall);
}

function __tfaiPointWallDistance(x, y, geom) {
  const dx = Math.max(geom.bx - x, 0, x - (geom.bx + geom.bw));
  const dy = Math.max(geom.by - y, 0, y - (geom.by + geom.bh));
  return Math.hypot(dx, dy);
}

/*
 * 墙体编辑类技能只认“垂直于墙面、紧邻墙段的合法施工格”，并且射线第一堵墙
 * 必须正好是目标。单纯朝墙心开车会在斜角或隔壁格被墙挡住，点击解析到另一段
 * 墙，于是一直空点。这里枚举墙两侧的邻格并用游戏自己的 Sa() 逐格验证：
 * 站在该格中心、正对墙段时，实际点击结果必须 valid 且 wall 完全一致。
 */
function __tfaiWallStances(e, t, wall, action) {
  if (!wall || !Qn(e.maze, wall)) return [];
  const geom = __tfaiWallGeometry(e, wall);
  const cells = [];
  if (wall.orientation === 0) {
    cells.push(
      { col: wall.x - 1, row: wall.y, side: -1 },
      { col: wall.x, row: wall.y, side: 1 },
    );
  } else {
    cells.push(
      { col: wall.x, row: wall.y - 1, side: -1 },
      { col: wall.x, row: wall.y, side: 1 },
    );
  }
  const stances = [];
  for (const cell of cells) {
    if (
      cell.col < 0 ||
      cell.row < 0 ||
      cell.col >= e.maze.cols ||
      cell.row >= e.maze.rows
    ) {
      continue;
    }
    const point = mt(e.maze, cell.col, cell.row);
    if (B(e.maze, point.x, point.y, tt(t) + 1)) continue;
    const angle = Math.atan2(geom.cy - point.y, geom.cx - point.x);
    const preview = { ...t, x: point.x, y: point.y, angle };
    const resolved = Sa(e, preview, action);
    if (!resolved.valid || !resolved.wall || !__tfaiSameWall(resolved.wall, wall)) {
      continue;
    }
    stances.push({
      point,
      cell: En(e, point.x, point.y),
      angle,
      side: cell.side,
    });
  }
  return stances;
}

function __tfaiBestWallStance(e, t, wall, action) {
  const stances = __tfaiWallStances(e, t, wall, action);
  if (!stances.length) return null;
  const hazards = __tfaiCollectHazards(e, t);
  const hostileTurrets = __tfaiHostileTurrets(e, t).map((turret) => ({
    turret,
    range: __tfaiTurretRange(e, turret),
  }));
  let best = null;
  let bestScore = -Infinity;
  for (const stance of stances) {
    const travel = Math.hypot(stance.point.x - t.x, stance.point.y - t.y);
    let risk = 0;
    if (__tfaiHazardsPresent(hazards)) {
      risk += Math.min(80, __tfaiHazardRiskAt(e, t, hazards, stance.point.x, stance.point.y, 0) * 0.09);
    }
    for (const { turret, range } of hostileTurrets) {
      const distance = Math.hypot(stance.point.x - turret.x, stance.point.y - turret.y);
      if (distance < range + 16) risk += 40 + (range + 16 - distance) * 0.2;
    }
    for (const enemy of __tfaiHostiles(e, t)) {
      const distance = Math.hypot(stance.point.x - enemy.x, stance.point.y - enemy.y);
      if (distance < tt(enemy) + U + 6) risk += 180;
      else if (distance < 115) risk += (115 - distance) * 0.5;
    }
    const facing = Math.abs(__tfaiAngleDelta(stance.angle, t.angle));
    const score = -travel * 0.2 - facing * 2.2 - risk;
    if (score > bestScore) {
      bestScore = score;
      best = { ...stance, travel, facing, risk, score };
    }
  }
  return best;
}

function __tfaiSegmentHitsWall(x1, y1, x2, y2, geom, pad = 3) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const distance = Math.hypot(dx, dy);
  const steps = Math.max(2, Math.ceil(distance / 6));
  const minX = geom.bx - pad;
  const maxX = geom.bx + geom.bw + pad;
  const minY = geom.by - pad;
  const maxY = geom.by + geom.bh + pad;
  for (let step = 1; step < steps; step += 1) {
    const ratio = step / steps;
    const x = x1 + dx * ratio;
    const y = y1 + dy * ratio;
    if (x >= minX && x <= maxX && y >= minY && y <= maxY) return true;
  }
  return false;
}

function __tfaiApproachPoint(e, t, geom) {
  const distance = U + It / 2 + 8;
  const points =
    geom.x1 === geom.x2
      ? [
          { x: geom.cx - distance, y: geom.cy },
          { x: geom.cx + distance, y: geom.cy },
        ]
      : [
          { x: geom.cx, y: geom.cy - distance },
          { x: geom.cx, y: geom.cy + distance },
        ];
  const valid = points.filter(
    (point) =>
      point.x >= U &&
      point.y >= U &&
      point.x <= e.maze.width - U &&
      point.y <= e.maze.height - U &&
      !B(e.maze, point.x, point.y, U + 1) &&
      pt(e.maze, t.x, t.y, point.x, point.y),
  );
  valid.sort(
    (a, b) => Math.hypot(a.x - t.x, a.y - t.y) - Math.hypot(b.x - t.x, b.y - t.y),
  );
  return valid[0] ?? null;
}

function __tfaiDriveToWall(e, t, base, wall, action, reason) {
  const geom = __tfaiWallGeometry(e, wall);
  const desired = Math.atan2(geom.cy - t.y, geom.cx - t.x);
  const delta = __tfaiAngleDelta(desired, t.angle);
  const steer = __tfaiSteer(t, desired);
  const distance = Math.hypot(geom.cx - t.x, geom.cy - t.y);
  const throttle =
    Math.abs(delta) < 0.9 ? (distance > U + It / 2 + 12 ? 0.9 : 0.25) : 0.22;
  return __tfaiDone(e, t, action, action, reason, base, {
    throttle,
    steer,
    fire: false,
  });
}

function __tfaiApproachWallStance(e, t, base, wall, stance, action, reason) {
  if (!wall || !stance) return null;
  const distance = Math.hypot(stance.point.x - t.x, stance.point.y - t.y);
  if (distance > 10) {
    return __tfaiMoveAlongPath(
      e,
      t,
      base,
      stance.point,
      action,
      reason,
    );
  }
  const geom = __tfaiWallGeometry(e, wall);
  const desired = Math.atan2(geom.cy - t.y, geom.cx - t.x);
  return __tfaiDone(e, t, action, "align-wall", "face-target-wall-perpendicularly", base, {
    throttle: 0,
    steer: __tfaiSteer(t, desired),
    fire: false,
  });
}

/* ── 墙段评估：爆破 ───────────────────────────────────────────────── */

function __tfaiDemolitionValue(e, t, wall) {
  if (!Pe(e.maze, wall) || !Qn(e.maze, wall)) return -Infinity;
  const geom = __tfaiWallGeometry(e, wall);
  let value = 0;
  const enemies = __tfaiVisibleHostiles(e, t);
  for (const enemy of enemies) {
    const radius = tt(enemy);
    const near = __tfaiPointWallDistance(enemy.x, enemy.y, geom);
    const crossing = __tfaiSegmentHitsWall(
      t.x,
      t.y,
      enemy.x,
      enemy.y,
      geom,
      3,
    );
    if (crossing) {
      value += 92;
      const facing = Math.abs(
        __tfaiAngleDelta(enemy.angle, Math.atan2(t.y - enemy.y, t.x - enemy.x)),
      );
      if (t.shield <= 0 && facing < 0.65 && Math.hypot(enemy.x - t.x, enemy.y - t.y) < 240) {
        value -= 30;
      }
    }
    if (near <= radius + 22) value += 66;
    else if (near < 100) value += (100 - near) * 0.28;
  }
  for (const turret of __tfaiHostileTurrets(e, t)) {
    if (__tfaiSegmentHitsWall(t.x, t.y, turret.x, turret.y, geom, 3)) {
      value += turret.weapon === "shell" ? 62 : 88;
    }
    if (__tfaiPointWallDistance(turret.x, turret.y, geom) < lt + 24) value += 45;
  }
  for (const friendly of __tfaiOwnTurrets(e, t)) {
    if (
      enemies.some((enemy) =>
        __tfaiSegmentHitsWall(friendly.x, friendly.y, enemy.x, enemy.y, geom, 3),
      )
    ) {
      value -= 52;
    }
  }
  for (const enemy of e.tanks.filter((tank) => tank.alive && be(e, t, tank))) {
    const cell = En(e, enemy.x, enemy.y);
    const exits = Oi(e, cell);
    if (exits.length < 1 || exits.length > 2) continue;
    const col = cell % e.maze.cols;
    const row = Math.floor(cell / e.maze.cols);
    for (const neighbor of exits) {
      const ncol = neighbor % e.maze.cols;
      const nrow = Math.floor(neighbor / e.maze.cols);
      const edge =
        ncol === col + 1
          ? { orientation: 0, x: col + 1, y: row }
          : ncol === col - 1
            ? { orientation: 0, x: col, y: row }
            : nrow === row + 1
              ? { orientation: 1, x: col, y: row + 1 }
              : { orientation: 1, x: col, y: row };
      if (__tfaiSameWall(edge, wall)) value -= exits.length === 1 ? 110 : 74;
    }
  }
  return value;
}

/* ── 墙段评估：电弧 ───────────────────────────────────────────────── */

function __tfaiArcValue(e, t, wall) {
  if (Rl(e, t.slot, wall)) return -Infinity;
  const component = Wn(e.maze, [wall]);
  if (!component.length) return -Infinity;
  const geometries = component.map((part) => __tfaiWallGeometry(e, part));
  let value = Math.min(18, component.length * 0.7);
  const enemies = __tfaiVisibleHostiles(e, t);
  for (const enemy of enemies) {
    const radius = tt(enemy);
    const predicted = {
      x: enemy.x + Math.cos(enemy.angle) * enemy.speed * 0.55,
      y: enemy.y + Math.sin(enemy.angle) * enemy.speed * 0.55,
    };
    let nearest = Infinity;
    let predictedNearest = Infinity;
    for (const geom of geometries) {
      nearest = Math.min(
        nearest,
        __tfaiPointWallDistance(enemy.x, enemy.y, geom),
      );
      predictedNearest = Math.min(
        predictedNearest,
        __tfaiPointWallDistance(predicted.x, predicted.y, geom),
      );
    }
    if (nearest <= radius + 5) value += 145;
    else if (nearest < 98) value += (98 - nearest) * 1.05;
    if (predictedNearest <= radius + 8) value += 82;
    else if (predictedNearest < 86) value += (86 - predictedNearest) * 0.5;
  }
  for (const turret of __tfaiHostileTurrets(e, t)) {
    let nearest = Infinity;
    for (const geom of geometries) {
      nearest = Math.min(
        nearest,
        __tfaiPointWallDistance(turret.x, turret.y, geom),
      );
    }
    if (nearest < lt + 24) value += turret.weapon === "shell" ? 38 : 58;
  }
  return value;
}

function __tfaiWallValue(e, t, wall, action) {
  return action === "electricArc"
    ? __tfaiArcValue(e, t, wall)
    : __tfaiDemolitionValue(e, t, wall);
}

function __tfaiBestWallMove(e, t, action, maxDistance) {
  const threshold = action === "electricArc" ? 58 : 62;
  let best = null;
  let bestScore = -Infinity;
  for (const wall of Xr(e.maze)) {
    const value = __tfaiWallValue(e, t, wall, action);
    if (!Number.isFinite(value) || value < threshold) continue;
    const stance = __tfaiBestWallStance(e, t, wall, action);
    if (!stance || stance.travel > maxDistance) continue;
    const score =
      value * 0.72 +
      stance.score -
      stance.travel * 0.15 -
      stance.risk;
    if (score > bestScore) {
      bestScore = score;
      best = {
        wall,
        stance,
        value,
        distance: stance.travel,
        score,
      };
    }
  }
  return best;
}

/* ── 升级己方炮台 ─────────────────────────────────────────────────── */

function __tfaiUpgradeCandidate(e, t, action) {
  let best = null;
  let bestScore = -Infinity;
  const overlap = tt(t) + lt + 0.75;
  const profile = __tfaiProfile(t);
  const state = __tfaiAssessGameState(e, t);
  for (const turret of __tfaiOwnTurrets(e, t)) {
    if (turret.weapon === action) continue;
    const distance = Math.hypot(turret.x - t.x, turret.y - t.y);
    const role = __tfaiTurretActionRole(action);
    const roleScore = __tfaiTurretRoleScore(e, t, turret, action, state);
    // 升级是一个“回防并强化已有资产”的任务，不再要求炮台恰好落在技能射程里。
    // 射界暂时被墙挡住并不代表不可达；移动层会绕路。这里只比较用途匹配与奔赴成本。
    const score =
      roleScore +
      (distance <= profile.upgradeReach ? 8 : 0) -
      distance * 0.045 -
      (turret.weapon === "shell" ? 0 : 2);
    if (score > bestScore) {
      bestScore = score;
      best = { turret, distance, score, role };
    }
  }
  return best
    ? {
        turret: best.turret,
        distance: best.distance,
        overlap,
        score: best.score,
        role: best.role,
      }
    : null;
}

function __tfaiTurretActionRole(action) {
  if (__tfaiGrowthTurretActions.has(action) || action === "puppet") {
    return "growth";
  }
  if (
    __tfaiCombatTurretActions.has(action) ||
    __tfaiGunUpgradeSet.has(action)
  ) {
    return "combat";
  }
  return null;
}

function __tfaiPreferredTurretRole(e, t, explicit = null) {
  if (explicit === "growth" || explicit === "combat") return explicit;
  const queued = [...t.utilityQueue, t.weapon];
  for (const action of queued) {
    const role = __tfaiTurretActionRole(action);
    if (role) return role;
  }
  const state = __tfaiAssessGameState(e, t);
  return state.posture === "develop" || state.posture === "recover"
    ? "growth"
    : "combat";
}

function __tfaiClearance(e, t, angle, limit = 52) {
  const radius = tt(t);
  for (let distance = 8; distance <= limit; distance += 5) {
    const x = t.x + Math.cos(angle) * distance;
    const y = t.y + Math.sin(angle) * distance;
    if (x <= radius || y <= radius || x >= e.maze.width - radius || y >= e.maze.height - radius) {
      return distance - 5;
    }
    if (B(e.maze, x, y, radius + 0.75)) return distance - 5;
  }
  return limit;
}

function __tfaiRouteContext(e, t) {
  return {
    enemies: __tfaiHostiles(e, t),
    hostileTurrets: __tfaiHostileTurrets(e, t).map((turret) => ({
      turret,
      range: __tfaiTurretRange(e, turret),
    })),
    ownTurrets: __tfaiOwnTurrets(e, t).map((turret) => ({
      turret,
      range: __tfaiTurretRange(e, turret),
    })),
    hazards: __tfaiCollectHazards(e, t),
  };
}

function __tfaiRouteCellRisk(e, t, cell, kind, context) {
  const point = mt(
    e.maze,
    cell % e.maze.cols,
    Math.floor(cell / e.maze.cols),
  );
  let risk = 0;
  for (const enemy of context.enemies) {
    const distance = Math.hypot(point.x - enemy.x, point.y - enemy.y);
    if (distance >= 250) continue;
    const proximity = 1 - distance / 250;
    // 追近对手以交火/投火池是主动目标；其他赶路才应绕开对手的拦截范围。
    const weight = kind === "firePool" ? 0.12 : 1;
    risk += proximity * proximity * 13 * weight;
    if (
      weight > 0.5 &&
      distance < 210 &&
      pt(e.maze, point.x, point.y, enemy.x, enemy.y)
    ) {
      risk += proximity * 4;
    }
  }
  for (const { turret, range } of context.hostileTurrets) {
    const distance = Math.hypot(point.x - turret.x, point.y - turret.y);
    if (distance < range + 18) {
      risk += 12 + ((range + 18 - distance) / Math.max(1, range)) * 18;
    }
  }
  if (__tfaiHazardsPresent(context.hazards)) {
    risk += Math.min(
      42,
      __tfaiHazardRiskAt(e, t, context.hazards, point.x, point.y, 0) * 0.055,
    );
  }
  if (__tfaiHoldingTurret(t)) {
    for (const crate of e.crates) {
      if (
        crate.taken ||
        crate.fall > 0 ||
        crate.weapon === "turret" ||
        __tfaiCratePreservesTurret(crate.weapon)
      ) {
        continue;
      }
      if (Math.hypot(point.x - crate.x, point.y - crate.y) <= tt(t) + yn + 22) {
        // 自动接触拾取会直接覆盖主武器炮台；携带期间把其他箱子当作必须绕开的禁区。
        risk += 240;
      }
    }
  }
  let protectedByOwnZone = false;
  for (const { turret, range } of context.ownTurrets) {
    if (Math.hypot(point.x - turret.x, point.y - turret.y) <= range * 0.92) {
      protectedByOwnZone = true;
      break;
    }
  }
  return { risk, protectedByOwnZone };
}

function __tfaiPlanRoute(e, t, objective, kind) {
  const start = En(e, t.x, t.y);
  const goal = En(e, objective.x, objective.y);
  if (start === goal) return [start];
  const count = e.maze.cols * e.maze.rows;
  if (start < 0 || goal < 0 || start >= count || goal >= count) return [];
  const context = __tfaiRouteContext(e, t);
  const costs = new Float64Array(count);
  costs.fill(Infinity);
  costs[start] = 0;
  const previous = new Int32Array(count);
  previous.fill(-1);
  const visited = new Uint8Array(count);
  for (let iteration = 0; iteration < count; iteration += 1) {
    let current = -1;
    let best = Infinity;
    for (let cell = 0; cell < count; cell += 1) {
      if (!visited[cell] && costs[cell] < best) {
        best = costs[cell];
        current = cell;
      }
    }
    if (current < 0) break;
    if (current === goal) break;
    visited[current] = 1;
    for (const neighbor of Oi(e, current)) {
      if (neighbor < 0 || neighbor >= count || visited[neighbor]) continue;
      const currentColumn = current % e.maze.cols;
      const neighborColumn = neighbor % e.maze.cols;
      // 边界墙缺失的测试场地也不能从最左格穿到上一行最右格。
      if (
        (neighbor === current - 1 && currentColumn === 0) ||
        (neighbor === current + 1 && neighborColumn === 0)
      ) {
        continue;
      }
      const evaluation = __tfaiRouteCellRisk(e, t, neighbor, kind, context);
      // 基础步长为 1；危险、敌炮台覆盖和未交出的火池会增加这条路线的代价。
      // 己方控制区只提供小幅优惠，不能为了绕远路永远不离开基地。
      const step =
        1 +
        evaluation.risk -
        (evaluation.protectedByOwnZone ? 0.08 : 0);
      const candidate = best + Math.max(0.35, step);
      if (candidate < costs[neighbor]) {
        costs[neighbor] = candidate;
        previous[neighbor] = current;
      }
    }
  }
  if (previous[goal] < 0 && goal !== start) return [];
  const route = [];
  for (let cell = goal; cell >= 0; cell = previous[cell]) {
    route.push(cell);
    if (cell === start) break;
  }
  route.reverse();
  return route[0] === start ? route : [];
}

function __tfaiMoveAlongPath(e, t, base, objective, kind, reason) {
  if (!objective || He(e, t)) return null;
  const now = e.time;
  const state = __tfaiMoveState.get(t) ?? {
    key: "",
    route: [],
    replanAt: -1,
    reverseUntil: -1,
    nextEscapeAt: -1,
    driveSince: -1,
    driveX: t.x,
    driveY: t.y,
    nextProgressAt: -1,
  };
  __tfaiMoveState.set(t, state);
  const goalKey = `${kind}:${Math.round(objective.x / 18)}:${Math.round(objective.y / 18)}`;
  if (state.key !== goalKey) {
    state.key = goalKey;
    state.route = [];
    state.replanAt = -1;
    state.reverseUntil = -1;
    state.nextEscapeAt = -1;
    state.driveSince = -1;
    state.nextProgressAt = -1;
  }
  const currentCell = En(e, t.x, t.y);
  if (
    state.replanAt <= now ||
    !state.route.includes(currentCell)
  ) {
    state.route = __tfaiPlanRoute(e, t, objective, kind);
    state.replanAt = now + 0.3;
  }
  let goal = { x: objective.x, y: objective.y };
  if (state.route.length > 1) {
    const index = state.route.indexOf(currentCell);
    const nextCell = state.route[Math.min(state.route.length - 1, Math.max(1, index + 1))];
    goal = mt(
      e.maze,
      nextCell % e.maze.cols,
      Math.floor(nextCell / e.maze.cols),
    );
  } else if (state.route.length === 0 && !pt(e.maze, t.x, t.y, objective.x, objective.y)) {
    return null;
  }
  const desired = Math.atan2(goal.y - t.y, goal.x - t.x);
  const delta = __tfaiAngleDelta(desired, t.angle);

  const front = __tfaiClearance(e, t, t.angle, 54);
  const rear = __tfaiClearance(e, t, t.angle + Math.PI, 42);
  const startRecovery = () => {
    state.nextEscapeAt = now + 0.9;
    state.replanAt = -1;
    state.driveSince = -1;
    state.nextProgressAt = -1;
    if (rear >= 16) {
      state.reverseUntil = now + 0.3;
      return __tfaiDone(e, t, kind, "unstick", "reverse-away-from-wall", base, {
        throttle: -0.9,
        steer: 0,
        fire: false,
      });
    }
    const left = __tfaiClearance(e, t, t.angle - 1.05, 48);
    const right = __tfaiClearance(e, t, t.angle + 1.05, 48);
    const side = left >= right ? -1 : 1;
    return __tfaiDone(e, t, kind, "unstick", "turn-in-place-clear-of-wall", base, {
      throttle: 0,
      steer: side,
      fire: false,
    });
  };

  if (now < state.reverseUntil) {
    return __tfaiDone(e, t, kind, "unstick", "reverse-away-from-wall", base, {
      throttle: -0.9,
      steer: 0,
      fire: false,
    });
  }

  // 大角度差时先在原地转向。带油门硬转会让车头斜着顶住墙角，越转越卡。
  if (Math.abs(delta) > 0.38) {
    state.driveSince = -1;
    state.nextProgressAt = -1;
    return __tfaiDone(e, t, kind, "turn", "rotate-before-advance", base, {
      throttle: 0,
      steer: __tfaiSteer(t, desired),
      fire: false,
    });
  }

  // 路径给的是格子中心，但车体有半径；出口稍窄或车头偏斜时仍可能被墙卡住。
  // 前向探针失败时绝不继续给正油门。
  if (front < 17) {
    if (now >= state.nextEscapeAt) return startRecovery();
    const left = __tfaiClearance(e, t, t.angle - 1.05, 48);
    const right = __tfaiClearance(e, t, t.angle + 1.05, 48);
    return __tfaiDone(e, t, kind, "turn", "wait-for-clear-front", base, {
      throttle: 0,
      steer: left >= right ? -1 : 1,
      fire: false,
    });
  }

  if (state.driveSince < 0) {
    state.driveSince = now;
    state.driveX = t.x;
    state.driveY = t.y;
    state.nextProgressAt = now + 0.28;
  } else if (now >= state.nextProgressAt) {
    const moved = Math.hypot(t.x - state.driveX, t.y - state.driveY);
    if (moved < 1.5 && now >= state.nextEscapeAt) {
      return startRecovery();
    }
    if (moved >= 1.5) {
      state.driveX = t.x;
      state.driveY = t.y;
    }
    state.nextProgressAt = now + 0.24;
  }

  return __tfaiDone(e, t, kind, "move", reason, base, {
    throttle: Math.abs(delta) < 0.16 ? 0.95 : 0.42,
    steer: __tfaiSteer(t, desired),
    fire: false,
  });
}

function __tfaiUpgradeTravel(e, t, base, action, candidate = null) {
  const target = candidate ?? __tfaiUpgradeCandidate(e, t, action);
  if (!target) return null;
  const nearest = __tfaiVisibleHostiles(e, t).reduce(
    (best, enemy) => Math.min(best, Math.hypot(enemy.x - t.x, enemy.y - t.y)),
    Infinity,
  );
  if (nearest < 108) return null;
  return __tfaiMoveAlongPath(
    e,
    t,
    base,
    target.turret,
    "upgradeTravel",
    `return-to-${action}-turret`,
  );
}

function __tfaiSegmentEnemyBlocks(tank, turret, enemies, radius) {
  const vx = turret.x - tank.x;
  const vy = turret.y - tank.y;
  const lengthSquared = vx * vx + vy * vy;
  if (lengthSquared < 1e-6) return false;
  return enemies.some((enemy) => {
    const px = enemy.x - tank.x;
    const py = enemy.y - tank.y;
    const along = (px * vx + py * vy) / lengthSquared;
    if (along <= 0.02 || along >= 0.99) return false;
    const closestX = tank.x + vx * along;
    const closestY = tank.y + vy * along;
    return Math.hypot(enemy.x - closestX, enemy.y - closestY) <= radius;
  });
}

/*
 * 散射、加特林、爆裂、核弹、反弹、跟踪、激光、S射线和真伤弹都能直接命中己方
 * 炮台并把它升级。旧逻辑只定义了这个集合，却从未让这些武器对准炮台。
 * 这里只在弹道无墙、且不会先打到敌人的稳定窗口开火；换线前先走到可射击位置。
 */
function __tfaiGunUpgrade(e, t, base, action) {
  const plan = __tfaiActivePlan(t);
  if (
    !plan ||
    plan.mode !== "upgradeTurret" ||
    plan.sourceKind !== action ||
    t.utilityQueue.length > 0 ||
    t.ammo <= 0
  ) {
    return __tfaiDone(e, t, "gunUpgrade", "hold", "not-current-upgrade", base, {
      fire: false,
    });
  }
  const candidate = __tfaiUpgradeCandidate(e, t, action);
  if (!candidate) {
    return __tfaiDone(e, t, "gunUpgrade", "hold", "no-turret", base, {
      fire: false,
    });
  }
  const turret = candidate.turret;
  const dx = turret.x - t.x;
  const dy = turret.y - t.y;
  const distance = Math.hypot(dx, dy);
  const clear =
    pt(e.maze, t.x, t.y, turret.x, turret.y) &&
    !__tfaiSegmentEnemyBlocks(
      t,
      turret,
      __tfaiHostiles(e, t),
      lt + tt(t) + 8,
    );
  if (!clear) {
    return (
      __tfaiUpgradeTravel(e, t, base, action, candidate) ??
      __tfaiDone(e, t, "gunUpgrade", "hold", "blocked-firing-line", base, {
        throttle: 0,
        steer: 0,
        fire: false,
      })
    );
  }
  const desired = Math.atan2(dy, dx);
  const steer = __tfaiSteer(t, desired);
  const after = __tfaiAfterSteer(t, steer, desired);
  const tolerance = Math.min(
    0.16,
    Math.max(0.018, Math.atan2(lt + 4, Math.max(34, distance)) * 0.78),
  );
  const ready = __tfaiReady(t) && (t.ammo ?? 0) > 0;
  return __tfaiDone(
    e,
    t,
    "gunUpgrade",
    ready && after <= tolerance ? "empower" : "aim",
    ready && after <= tolerance ? "feed-weapon-to-turret" : "line-up-own-turret",
    base,
    {
      throttle: 0,
      steer,
      fire: ready && after <= tolerance,
    },
  );
}

function __tfaiAimUpgrade(e, t, base, action, candidate) {
  if (!candidate) return null;
  const target = candidate.turret;
  const desired = Math.atan2(target.y - t.y, target.x - t.x);
  const diff = Math.abs(__tfaiAngleDelta(desired, t.angle));
  const ready = __tfaiReady(t);
  if (ready && diff <= 0.2) {
    return __tfaiDone(e, t, action, "upgrade", "aligned-turret", base, {
      fire: true,
    });
  }
  if (He(e, t)) {
    return __tfaiDone(e, t, action, "dodge", "incoming-fire", base, {
      fire: false,
    });
  }
  return __tfaiDone(e, t, action, "upgrade", "aim-turret", base, {
    throttle: 0,
    steer: __tfaiSteer(t, desired),
    fire: false,
  });
}

/* ── 爆破 / 电弧 ───────────────────────────────────────────────────── */

function __tfaiSiegeUtility(e, t, base, action) {
  const plan = __tfaiActivePlan(t);
  if (!plan || (plan.mode !== action && plan.mode !== "upgradeTurret")) {
    return __tfaiDone(e, t, action, "hold", "plan-defers-item", base, {
      fire: false,
    });
  }
  if (plan.mode === "upgradeTurret") {
    const upgrade = __tfaiUpgradeCandidate(e, t, action);
    const profile = __tfaiProfile(t);
    if (upgrade && upgrade.distance <= profile.upgradeReach + 1) {
      const aimedUpgrade = __tfaiAimUpgrade(e, t, base, action, upgrade);
      if (aimedUpgrade) return aimedUpgrade;
    }
  }

  const actual = Sa(e, t, action);
  if (actual.valid && actual.wall) {
    const value = __tfaiWallValue(e, t, actual.wall, action);
    const threshold = action === "electricArc" ? 58 : 62;
    if (
      plan.mode === action &&
      __tfaiReady(t) &&
      value >= threshold &&
      (!plan.wall || __tfaiSameWall(actual.wall, plan.wall))
    ) {
      return __tfaiDone(e, t, action, "cast", "valuable-wall", base, {
        throttle: 0,
        steer: 0,
        fire: true,
      });
    }
  }

  if (He(e, t)) {
    return __tfaiDone(e, t, action, "dodge", "incoming-fire", base, {
      fire: false,
    });
  }

  let wall = plan.mode === action ? plan.wall : null;
  let stance = plan.mode === action && plan.approach
    ? { point: plan.approach, angle: 0 }
    : null;
  if (plan.mode === action && (!wall || !stance)) {
    const choice = wall
      ? { wall, stance: __tfaiBestWallStance(e, t, wall, action) }
      : __tfaiBestWallMove(e, t, action, __tfaiProfile(t).wallReach);
    if (choice) {
      wall = choice.wall;
      stance = choice.stance ?? stance;
    }
  }
  if (wall && stance) {
    const move = __tfaiApproachWallStance(
      e,
      t,
      base,
      wall,
      stance,
      action,
      "move-to-valid-wall-action-cell",
    );
    if (move) return move;
  }

  return __tfaiDone(e, t, action, "hold", "no-valuable-wall", base, {
    throttle: 0,
    steer: 0,
    fire: false,
  });
}

/* ── 修筑 ─────────────────────────────────────────────────────────── */

function __tfaiFortifyValue(e, t, geom) {
  let value = 0;
  const enemies = __tfaiVisibleHostiles(e, t);
  for (const enemy of enemies) {
    if (__tfaiSegmentHitsWall(t.x, t.y, enemy.x, enemy.y, geom, 3)) {
      value += 82;
    }
    if (__tfaiPointWallDistance(enemy.x, enemy.y, geom) < tt(enemy) + 26) {
      value += 28;
    }
  }
  for (const turret of __tfaiOwnTurrets(e, t)) {
    if (
      enemies.some(
        (enemy) =>
          pt(e.maze, enemy.x, enemy.y, turret.x, turret.y) &&
          __tfaiSegmentHitsWall(enemy.x, enemy.y, turret.x, turret.y, geom, 3),
      )
    ) {
      value += 76;
    }
  }
  for (const bullet of e.bullets) {
    if (
      bullet.dead ||
      bullet.life <= 0 ||
      bullet.owner === t.slot ||
      G(e, bullet.owner, t.slot)
    ) {
      continue;
    }
    const seconds = Math.min(0.58, bullet.life);
    if (
      __tfaiSegmentHitsWall(
        bullet.x,
        bullet.y,
        bullet.x + bullet.vx * seconds,
        bullet.y + bullet.vy * seconds,
        geom,
        4,
      )
    ) {
      value += 110;
    }
  }
  return value;
}

function __tfaiFortify(e, t, base) {
  const plan = __tfaiActivePlan(t);
  if (!plan || plan.mode !== "fortify") {
    return __tfaiDone(e, t, "fortify", "hold", "plan-defers-item", base, {
      fire: false,
    });
  }
  const actual = Sa(e, t, "fortify");
  if (plan.wall) {
    if (
      actual.valid &&
      __tfaiSameWall(actual.wall, plan.wall) &&
      __tfaiReady(t)
    ) {
      return __tfaiDone(e, t, "fortify", "build", plan.reason, base, {
        throttle: Math.min(base.throttle ?? 0, -0.32),
        fire: true,
      });
    }
    if (!He(e, t) && plan.approach) {
      const move = __tfaiApproachWallStance(
        e,
        t,
        base,
        plan.wall,
        { point: plan.approach },
        "fortify",
        "move-to-valid-fortify-cell",
      );
      if (move) return move;
    }
  }
  if (actual.valid && actual.wall) {
    const value = __tfaiFortifyValue(e, t, __tfaiWallGeometry(e, actual.wall));
    if (value >= 62 && __tfaiReady(t)) {
      return __tfaiDone(e, t, "fortify", "build", "blocks-threat", base, {
        throttle: Math.min(base.throttle ?? 0, -0.32),
        fire: true,
      });
    }
  }
  return __tfaiDone(e, t, "fortify", "hold", "no-cover-value", base, {
    fire: false,
  });
}

/* ── 傀儡 ─────────────────────────────────────────────────────────── */

function __tfaiPuppet(e, t, base) {
  const plan = __tfaiActivePlan(t);
  const carryFallback =
    plan?.mode === "carry" &&
    plan.carriedKind === "puppet" &&
    (He(e, t) ||
      base.fire ||
      __tfaiVisibleHostiles(e, t).some(
        (enemy) => Math.hypot(enemy.x - t.x, enemy.y - t.y) < 170,
      ));
  if (
    !plan ||
    (plan.mode !== "puppet" && plan.mode !== "upgradeTurret" && !carryFallback)
  ) {
    return __tfaiDone(e, t, "puppet", "hold", "plan-defers-item", base, {
      fire: false,
    });
  }
  const upgrade = __tfaiUpgradeCandidate(e, t, "puppet");
  const profile = __tfaiProfile(t);
  if (plan.mode === "upgradeTurret" && upgrade && upgrade.distance <= profile.upgradeReach + 1) {
    const ready = __tfaiReady(t);
    if (upgrade.distance <= upgrade.overlap && ready) {
      return __tfaiDone(e, t, "puppet", "upgrade", "turret-overlap", base, {
        fire: true,
      });
    }
    if (!He(e, t) && upgrade.distance <= profile.upgradeReach) {
      const turret = upgrade.turret;
      const approach = __tfaiMoveAlongPath(
        e,
        t,
        base,
        turret,
        "puppet",
        "approach-turret-for-upgrade",
      );
      if (approach) return approach;
    }
  }
  if ((plan.mode === "puppet" || carryFallback) && __tfaiReady(t)) {
    return __tfaiDone(e, t, "puppet", "deploy", carryFallback ? "fallback-secondary-site" : "push-with-puppet", base, {
      fire: true,
    });
  }
  return __tfaiDone(e, t, "puppet", "hold", "cooldown", base, {
    fire: false,
  });
}

/* ── 辅助技能贴炮台升级 ───────────────────────────────────────────── */

function __tfaiSupportUpgrade(e, t, base, action) {
  const plan = __tfaiActivePlan(t);
  if (!plan || plan.mode !== "upgradeTurret" || !__tfaiReady(t)) return null;
  const candidate = __tfaiUpgradeCandidate(e, t, action);
  if (!candidate) return null;
  const { turret, distance, overlap } = candidate;
  const profile = __tfaiProfile(t);
  if (distance > profile.upgradeReach) return null;
  const hostile = __tfaiVisibleHostiles(e, t);
  const nearestEnemy = hostile.reduce(
    (best, enemy) =>
      Math.min(best, Math.hypot(enemy.x - t.x, enemy.y - t.y)),
    Infinity,
  );
  const unsafe = He(e, t) || nearestEnemy < 105;
  if (distance <= overlap) {
    if (unsafe) return null;
    return __tfaiDone(
      e,
      t,
      action,
      "upgrade",
      "turret-overlap",
      base,
      { fire: true },
    );
  }
  if (
    unsafe ||
    distance > 165
  ) {
    return null;
  }
  return __tfaiMoveAlongPath(
    e,
    t,
    base,
    turret,
    action,
    "approach-turret-for-upgrade",
  );
}

/* ── 炮台落点 ─────────────────────────────────────────────────────── */

function __tfaiPreviewTurret(e, t, heading) {
  const back = heading + Math.PI;
  const clearance = lt + It / 2;
  const distances = [In, In + 8, In + 16, In + 24];
  const offsets = [0, 0.35, -0.35, 0.7, -0.7, 1.05, -1.05, 1.4, -1.4];
  for (const distance of distances) {
    for (const offset of offsets) {
      const angle = back + offset;
      const x = t.x + Math.cos(angle) * distance;
      const y = t.y + Math.sin(angle) * distance;
      if (
        x < clearance ||
        y < clearance ||
        x > e.maze.width - clearance ||
        y > e.maze.height - clearance ||
        B(e.maze, x, y, lt)
      ) {
        continue;
      }
      if (
        e.tanks.some(
          (tank) =>
            tank.alive && Math.hypot(tank.x - x, tank.y - y) <= tt(tank) + lt + 1,
        ) ||
        e.turrets.some(
          (turret) =>
            !turret.dead && Math.hypot(turret.x - x, turret.y - y) <= lt * 2 + 1,
        ) ||
        e.crates.some(
          (crate) =>
            !crate.taken &&
            crate.fall <= 0 &&
            Math.hypot(crate.x - x, crate.y - y) <= lt + yn,
        )
      ) {
        continue;
      }
      return { x, y };
    }
  }
  return null;
}

/*
 * 新炮台从 0 岁开始只有基础射程，不能拿全局时间 e.time 当作它的成长时间。
 * 落点价值由四部分组成：
 *   1. 真实交火覆盖：以敌方当前位置、前方出口、向己方移动的路径、资源点和
 *      路口作为加权样本，必须在该炮台实际射界与无遮挡射线下才算覆盖；
 *   2. 布防质量：敌方炮台覆盖区是重罚项；掩体看车体周围墙体，而不是只看
 *      “离墙近”；与己炮台距离适中形成交叉火力，过近则视为重复布防；
 *   3. 武器用途：傀儡/烟雾等成长炮台藏在我方控制区；冰冻、加特林、激光、
 *      电弧、真伤等压制炮台前出到能封住敌人来路的位置；
 *   4. 奔赴成本：同一份价值下不绕远路，第二座尽量补足第一座的射界盲区。
 */
function __tfaiTurretSiteCoverage(
  e,
  t,
  spot,
  role,
  range,
  enemies,
  ownTurrets,
) {
  const weights = new Map();
  const add = (cell, weight) => {
    if (!Number.isInteger(cell) || cell < 0 || cell >= e.maze.cols * e.maze.rows) {
      return;
    }
    weights.set(cell, Math.max(weights.get(cell) ?? 0, weight));
  };
  for (const enemy of enemies) {
    const cell = En(e, enemy.x, enemy.y);
    add(cell, 10);
    for (const exit of Oi(e, cell)) add(exit, 4.8);
    const path = Zo(e, cell, En(e, t.x, t.y));
    for (let index = 1; index < Math.min(path.length, 13); index += 1) {
      add(path[index], Math.max(1.25, 5.8 - index * 0.36));
    }
  }
  for (const crate of e.crates) {
    if (crate.taken || crate.fall > 0) continue;
    const weight = Math.min(5.2, 1.8 + (__tfaiCratePriority[crate.weapon] ?? 12) * 0.12);
    add(En(e, crate.x, crate.y), weight);
  }
  const ownCell = En(e, t.x, t.y);
  for (const exit of Oi(e, ownCell)) add(exit, role === "growth" ? 3.2 : 2.2);

  let raw = 0;
  let covered = 0;
  let unique = 0;
  const existing = ownTurrets.map((turret) => ({
    turret,
    range: __tfaiTurretRange(e, turret),
  }));
  for (let cell = 0; cell < e.maze.cols * e.maze.rows; cell += 1) {
    const exits = Oi(e, cell);
    const corridor =
      exits.length >= 3 ? 1.15 : exits.length <= 1 ? 0.55 : exits.length === 2 ? 0.38 : 0;
    if (corridor > 0) {
      weights.set(cell, Math.max(weights.get(cell) ?? 0, corridor));
    }
  }
  for (const [cell, weight] of weights) {
    const point = mt(
      e.maze,
      cell % e.maze.cols,
      Math.floor(cell / e.maze.cols),
    );
    if (Math.hypot(point.x - spot.x, point.y - spot.y) > range) continue;
    if (!pt(e.maze, spot.x, spot.y, point.x, point.y)) continue;
    raw += weight;
    const alreadyCovered = existing.some(
      ({ turret, range: oldRange }) =>
        Math.hypot(point.x - turret.x, point.y - turret.y) <= oldRange &&
        pt(e.maze, turret.x, turret.y, point.x, point.y),
    );
    if (!alreadyCovered) {
      covered += weight;
      unique += weight;
    } else {
      covered += weight * 0.32;
    }
  }
  // 交叉火力有价值，但第二座炮台首先应该补盲，而不是复制第一座的射界。
  return {
    covered: raw > 0 ? covered / Math.sqrt(raw) : 0,
    unique: raw > 0 ? unique / Math.sqrt(raw) : 0,
  };
}

function __tfaiTurretSpotScore(e, t, spot, role = null) {
  if (!spot) return -Infinity;
  const state = __tfaiAssessGameState(e, t);
  const turretRole = __tfaiPreferredTurretRole(e, t, role);
  const enemies = __tfaiHostiles(e, t);
  const ownTurrets = __tfaiOwnTurrets(e, t);
  const hostileTurrets = __tfaiHostileTurrets(e, t);

  let walls = 0;
  for (const radius of [lt + 13, lt + 28]) {
    for (let index = 0; index < 12; index += 1) {
      const angle = (index / 12) * Math.PI * 2;
      const x = spot.x + Math.cos(angle) * radius;
      const y = spot.y + Math.sin(angle) * radius;
      if (
        x <= 0 ||
        y <= 0 ||
        x >= e.maze.width ||
        y >= e.maze.height ||
        B(e.maze, x, y, lt * 0.65)
      ) {
        walls += 1;
      }
    }
  }
  const cover = walls === 0 ? -10 : 27 - Math.abs(walls - 4) * 2.4;

  let nearest = Infinity;
  let visible = 0;
  let directThreat = 0;
  for (const enemy of enemies) {
    const distance = Math.hypot(enemy.x - spot.x, enemy.y - spot.y);
    nearest = Math.min(nearest, distance);
    if (
      distance <= 245 &&
      pt(e.maze, spot.x, spot.y, enemy.x, enemy.y)
    ) {
      visible += 1;
      directThreat = Math.max(directThreat, 1 - distance / 245);
    }
  }

  // 初始射程不是 e.time 的函数；按刚落地后很短一段成长窗口评估最可靠。
  const range = Xc(e.maze, 1.5, e.turretRangeGrowthRate ?? 0);
  const lanes = __tfaiTurretSiteCoverage(
    e,
    t,
    spot,
    turretRole,
    range,
    enemies,
    ownTurrets,
  );
  const coverage =
    turretRole === "growth"
      ? Math.min(22, lanes.covered * 3.6 + lanes.unique * 1.3)
      : Math.min(42, lanes.covered * 5.2 + lanes.unique * 4.6);

  let hostileCoveragePenalty = 0;
  let insideHostile = 0;
  for (const turret of hostileTurrets) {
    const oldRange = __tfaiTurretRange(e, turret);
    const distance = Math.hypot(spot.x - turret.x, spot.y - turret.y);
    if (distance < oldRange + lt + 13) {
      insideHostile += 1;
      hostileCoveragePenalty -=
        (turretRole === "growth" ? 58 : 39) *
        (1 - Math.min(1, distance / (oldRange + lt + 13)) + 0.35);
    }
  }
  if (insideHostile >= 2) hostileCoveragePenalty -= 24;
  hostileCoveragePenalty = Math.max(-105, hostileCoveragePenalty);

  const hazards = __tfaiCollectHazards(e, t);
  const hazardPenalty = __tfaiHazardsPresent(hazards)
    ? Math.min(
        turretRole === "growth" ? 48 : 32,
        __tfaiHazardRiskAt(e, t, hazards, spot.x, spot.y, 0) * 0.22,
      )
    : 0;

  let coveredByOwnZone = false;
  for (const turret of ownTurrets) {
    if (
      Math.hypot(spot.x - turret.x, spot.y - turret.y) <=
      __tfaiTurretRange(e, turret) + 18
    ) {
      coveredByOwnZone = true;
      break;
    }
  }
  if (
    (e.puppets ?? []).some(
      (puppet) =>
        !puppet.dead &&
        __tfaiOwnedBy(e, t, puppet.owner) &&
        Math.hypot(spot.x - puppet.x, spot.y - puppet.y) <= 115,
    )
  ) {
    coveredByOwnZone = true;
  }

  let crossfire = 0;
  for (const turret of ownTurrets) {
    const distance = Math.hypot(turret.x - spot.x, turret.y - spot.y);
    if (distance < lt * 2 + 12) crossfire -= 18;
    else if (distance < 92) crossfire -= 9;
    else if (distance <= 235) crossfire += turretRole === "growth" ? 4 : 9;
  }

  let roleScore = 0;
  if (turretRole === "growth") {
    roleScore += nearest > 270 ? 18 : nearest > 225 ? 10 : nearest < 175 ? -28 : 0;
    if (directThreat > 0) roleScore -= 12 + directThreat * 24;
    if (coveredByOwnZone) roleScore += 12;
    roleScore -= Math.max(0, 72 - Math.min(
      spot.x,
      spot.y,
      e.maze.width - spot.x,
      e.maze.height - spot.y,
    )) * 0.11;
  } else {
    roleScore += nearest > 115 && nearest < 410 ? 13 : nearest <= 96 ? -24 : 0;
    if (visible > 0) roleScore += 7;
    // 交战炮台应该逼住路线，但不应无遮拦地站在对手枪口下。
    if (nearest < 210 && directThreat > 0.55 && walls < 3) roleScore -= 15;
  }
  return (
    cover +
    coverage +
    crossfire +
    roleScore +
    hostileCoveragePenalty -
    hazardPenalty
  );
}

function __tfaiChooseTurretHeading(e, t, role = null) {
  let best = null;
  const samples = 24;
  for (let index = 0; index <= samples; index += 1) {
    const turn = (index / samples) * Math.PI * 2;
    const heading = t.angle + turn;
    const spot = __tfaiPreviewTurret(e, t, heading);
    const raw = __tfaiTurretSpotScore(e, t, spot, role);
    if (!Number.isFinite(raw)) continue;
    const total = raw - Math.abs(__tfaiAngleDelta(heading, t.angle)) * 1.7;
    if (!best || total > best.total) {
      best = { heading, spot, raw, total };
    }
  }
  return best;
}

function __tfaiTurret(e, t, base) {
  const plan = __tfaiActivePlan(t);
  const carryFallback =
    plan?.mode === "carry" &&
    plan.carriedKind === "turret" &&
    (He(e, t) ||
      base.fire ||
      e.time - plan.createdAt >= 8);
  if (!plan || (plan.mode !== "turret" && !carryFallback)) {
    return __tfaiDone(e, t, "turret", "hold", "plan-defers-item", base, {
      fire: false,
    });
  }
  const profile = __tfaiProfile(t);
  const role = plan.turretRole ?? null;
  const arrivingBaseTurret = new Set([
    "arrive-base-turret",
    "carry-deadline-drop",
    "fallback-secondary-site",
  ]).has(plan.reason);
  const currentSpot = __tfaiPreviewTurret(e, t, t.angle);
  const currentRaw = __tfaiTurretSpotScore(e, t, currentSpot, role);
  const ready = __tfaiReady(t);
  const immediateDanger = He(e, t);
  const areaDanger = __tfaiCurrentHazardRisk(e, t);
  const danger = immediateDanger || areaDanger > 0;
  if (
    ready &&
    currentSpot &&
    (arrivingBaseTurret ||
      currentRaw >= 18 ||
      (currentRaw >= -3 && base.fire && danger) ||
      (carryFallback && currentRaw >= -14))
  ) {
    return __tfaiDone(e, t, "turret", "place", "corner-and-coverage", base, {
      fire: true,
    });
  }
  const choice = __tfaiChooseTurretHeading(e, t, role);
  if (
    profile.turretReposition &&
    choice &&
    !danger &&
    choice.raw > Math.max(currentRaw + 4, 5) &&
    Math.abs(__tfaiAngleDelta(choice.heading, t.angle)) > 0.16
  ) {
    return __tfaiDone(e, t, "turret", "reposition", "search-cover", base, {
      throttle: 0,
      steer: __tfaiSteer(t, choice.heading),
      fire: false,
    });
  }
  return __tfaiDone(
    e,
    t,
    "turret",
    danger ? "dodge" : "hold",
    currentSpot ? "wait-for-cover" : "no-free-spot",
    base,
    { fire: false },
  );
}

/* ── 火池 ─────────────────────────────────────────────────────────── */

function __tfaiIntercept(origin, target, projectileSpeed, fallbackTime = 0) {
  let time = fallbackTime;
  let x = target.x;
  let y = target.y;
  for (let index = 0; index < 4; index += 1) {
    x = target.x + Math.cos(target.angle) * target.speed * time;
    y = target.y + Math.sin(target.angle) * target.speed * time;
    time = Math.min(1.62, Math.hypot(x - origin.x, y - origin.y) / projectileSpeed);
  }
  x = target.x + Math.cos(target.angle) * target.speed * time;
  y = target.y + Math.sin(target.angle) * target.speed * time;
  return { x, y, time };
}

function __tfaiFirePoolCommitRange(enemy) {
  const radius = Number.isFinite(Er) ? Er : 78;
  return radius + tt(enemy) + 32;
}

function __tfaiFirePool(e, t, base) {
  const plan = __tfaiActivePlan(t);
  if (!plan || plan.mode !== "firePool") {
    return __tfaiDone(e, t, "firePool", "hold", "plan-defers-item", base, {
      fire: false,
    });
  }
  const profile = __tfaiProfile(t);
  const enemies = __tfaiVisibleHostiles(e, t);
  if (!enemies.length) {
    return __tfaiDone(e, t, "firePool", "hold", "no-visible-target", base, {
      fire: false,
    });
  }
  let target = null;
  let targetAngle = 0;
  let targetDistance = Infinity;
  let bestScore = -Infinity;
  for (const enemy of enemies) {
    const lead = profile.leadTargets
      ? __tfaiIntercept(t, enemy, it.firePool.speed, 0.2)
      : { x: enemy.x, y: enemy.y, time: 0 };
    const angle = Math.atan2(lead.y - t.y, lead.x - t.x);
    const ux = Math.cos(angle);
    const uy = Math.sin(angle);
    let cluster = 0;
    for (const other of enemies) {
      const ox = other.x - t.x;
      const oy = other.y - t.y;
      const along = ox * ux + oy * uy;
      const across = Math.abs(ox * uy - oy * ux);
      if (along > 0 && along < 680 && across < 46) cluster += 1;
    }
    const distance = Math.hypot(lead.x - t.x, lead.y - t.y);
    const facing = Math.abs(__tfaiAngleDelta(angle, t.angle));
    const commit = __tfaiFirePoolCommitRange(enemy);
    const inWindow = distance <= commit;
    const score =
      (inWindow ? 92 : 0) +
      cluster * 21 +
      Math.min(16, enemy.shield * 7) -
      Math.max(0, distance - commit) * 0.19 -
      distance * 0.008 -
      facing * 7;
    if (score > bestScore) {
      bestScore = score;
      target = enemy;
      targetAngle = angle;
      targetDistance = distance;
    }
  }
  if (!target) {
    return __tfaiDone(e, t, "firePool", "hold", "no-target", base, {
      fire: false,
    });
  }
  const ready = __tfaiReady(t);
  const commit = __tfaiFirePoolCommitRange(target);
  if (targetDistance > commit) {
    // 火池的伤害是离散跳伤，远距离先交技能通常只得到一枚能绕开的火团。
    // 持牌靠近到能覆盖第一跳的窗口再发，期间不把火池当作远程消耗品。
    return (
      __tfaiMoveAlongPath(
        e,
        t,
        base,
        { x: target.x, y: target.y },
        "firePool",
        "approach-into-commit-window",
      ) ??
      __tfaiDone(e, t, "firePool", "hold", "unable-to-close-distance", base, {
        fire: false,
      })
    );
  }
  const tolerance = Math.atan2(18, Math.max(34, targetDistance)) + 0.025;
  if (He(e, t)) {
    const after = __tfaiAfterSteer(t, base.steer, targetAngle);
    return __tfaiDone(e, t, "firePool", "dodge", "incoming-fire", base, {
      fire: ready && after <= tolerance,
    });
  }
  const steer = __tfaiSteer(t, targetAngle);
  const after = __tfaiAfterSteer(t, steer, targetAngle);
  return __tfaiDone(
    e,
    t,
    "firePool",
    after <= tolerance ? "commit" : "aim-close",
    after <= tolerance ? "close-range-first-burn" : "turn-and-enter-window",
    base,
    {
      throttle: after <= tolerance ? 0 : 0.08,
      steer,
      fire: ready && after <= tolerance,
    },
  );
}

/* ── 真伤弹 ───────────────────────────────────────────────────────── */

function __tfaiTrueDamage(e, t, base) {
  const plan = __tfaiActivePlan(t);
  if (!plan || (plan.mode !== "trueDamage" && plan.mode !== "upgradeTurret")) {
    return __tfaiDone(e, t, "trueDamage", "hold", "plan-defers-item", base, {
      fire: false,
    });
  }
  const enemies = __tfaiVisibleHostiles(e, t);
  const nearestEnemy = enemies.reduce(
    (best, enemy) => {
      const distance = Math.hypot(enemy.x - t.x, enemy.y - t.y);
      return distance < best ? distance : best;
    },
    Infinity,
  );
  const upgrade = __tfaiUpgradeCandidate(e, t, "trueDamage");

  if (
    plan.mode === "upgradeTurret" &&
    upgrade &&
    nearestEnemy > 105 &&
    !He(e, t)
  ) {
    const turret = upgrade.turret;
    const turretDistance = Math.hypot(turret.x - t.x, turret.y - t.y);
    const clear = !enemies.some(
      (enemy) =>
        Math.hypot(enemy.x - turret.x, enemy.y - turret.y) < 110 ||
        (Math.hypot(enemy.x - t.x, enemy.y - t.y) < turretDistance + 36 &&
          Ne(
            enemy.x,
            enemy.y,
            t.x,
            t.y,
            turret.x,
            turret.y,
            tt(enemy) + 9,
          )),
    );
    if (clear) {
      const desired = Math.atan2(turret.y - t.y, turret.x - t.x);
      const steer = __tfaiSteer(t, desired);
      const after = __tfaiAfterSteer(t, steer, desired);
      const tolerance = Math.atan2(lt + 2, Math.max(28, upgrade.distance)) * 0.92;
      const ready = __tfaiReady(t);
      return __tfaiDone(
        e,
        t,
        "trueDamage",
        ready && after <= tolerance ? "upgrade" : "aim-upgrade",
        ready && after <= tolerance ? "empower-turret" : "line-up-turret",
        base,
        {
          throttle: after <= tolerance ? 0 : 0.08,
          steer,
          fire: ready && after <= tolerance,
        },
      );
    }
  }

  let best = null;
  let bestScore = -Infinity;
  for (const enemy of enemies) {
    if (!pt(e.maze, t.x, t.y, enemy.x, enemy.y)) continue;
    const initial = Math.hypot(enemy.x - t.x, enemy.y - t.y) / it.trueDamage.speed;
    const aim = __tfaiIntercept(t, enemy, it.trueDamage.speed, initial);
    const distance = Math.hypot(aim.x - t.x, aim.y - t.y);
    const facing = Math.abs(
      __tfaiAngleDelta(Math.atan2(aim.y - t.y, aim.x - t.x), t.angle),
    );
    const score =
      58 +
      Math.min(45, Math.max(0, enemy.shield) * 23) +
      (enemy.weapon !== "shell" ? 9 : 0) -
      distance * 0.018 -
      facing * 2;
    if (score > bestScore) {
      bestScore = score;
      best = { x: aim.x, y: aim.y, distance, radius: tt(enemy) };
    }
  }
  for (const turret of __tfaiHostileTurrets(e, t)) {
    if (!pt(e.maze, t.x, t.y, turret.x, turret.y)) continue;
    const distance = Math.hypot(turret.x - t.x, turret.y - t.y);
    const facing = Math.abs(
      __tfaiAngleDelta(Math.atan2(turret.y - t.y, turret.x - t.x), t.angle),
    );
    const score =
      93 +
      (turret.weapon !== "shell" ? 38 : 0) -
      distance * 0.025 -
      facing * 2;
    if (score > bestScore) {
      bestScore = score;
      best = {
        x: turret.x,
        y: turret.y,
        distance,
        radius: lt,
      };
    }
  }
  if (!best) {
    return __tfaiDone(e, t, "trueDamage", "hold", "no-clear-shot", base, {
      fire: false,
    });
  }
  const angle = Math.atan2(best.y - t.y, best.x - t.x);
  const ready = __tfaiReady(t);
  const tolerance = Math.atan2(best.radius + 2.5, Math.max(24, best.distance)) * 0.92;
  if (He(e, t)) {
    const after = __tfaiAfterSteer(t, base.steer, angle);
    return __tfaiDone(e, t, "trueDamage", "dodge", "incoming-fire", base, {
      fire: ready && after <= tolerance,
    });
  }
  const steer = __tfaiSteer(t, angle);
  const after = __tfaiAfterSteer(t, steer, angle);
  return __tfaiDone(
    e,
    t,
    "trueDamage",
    after <= tolerance ? "shoot" : "aim",
    after <= tolerance ? "priority-target" : "track-target",
    base,
    {
      throttle: after <= tolerance ? 0.05 : 0.12,
      steer,
      fire: ready && after <= tolerance,
    },
  );
}

/* ── 高层局势判断：规则 / 评分 / 有限推演 ─────────────────────────── */

function __tfaiProfile(t) {
  return __tfaiProfiles[t.aiKind] ?? __tfaiProfiles.strengthened;
}

function __tfaiActivePlan(t) {
  return __tfaiPlans.get(t)?.plan ?? null;
}

function __tfaiResourceHead(t) {
  if (t.utilityQueue[0]) return t.utilityQueue[0];
  if (ve(t.weapon)) return t.weapon;
  // 这些是主武器栏里的可消耗弹种，不是游戏原生的“实用武器队列”，
  // 但它们命中己方炮台同样完成升级，必须参与资源识别和计划有效性校验。
  if (__tfaiGunUpgradeSet.has(t.weapon) && (t.ammo ?? 0) > 0) {
    return t.weapon;
  }
  if (t.weapon === "firePool" && (t.ammo ?? 0) > 0) return t.weapon;
  return null;
}

function __tfaiPreviewClicks(t, count = 3) {
  const preview = [];
  const queue = [...t.utilityQueue];
  let weapon = t.weapon;
  let ammo = t.ammo;
  for (let index = 0; index < count; index += 1) {
    let kind;
    let source;
    if (queue.length > 0) {
      kind = queue.shift();
      source = "queue";
    } else if (ve(weapon) && ammo > 0) {
      kind = weapon;
      source = "weapon";
      weapon = "shell";
      ammo = -1;
    } else {
      kind = weapon === "split" && ammo === 0 ? "detonate-split" : weapon;
      source = "weapon";
      if (!ve(kind)) ammo = Math.max(-1, ammo - (ammo > 0 ? 1 : 0));
    }
    preview.push({ click: index + 1, kind, source, queueAfter: queue.length });
  }
  return preview;
}

function __tfaiNearestHostile(e, t) {
  let best = null;
  let distance = Infinity;
  for (const enemy of __tfaiVisibleHostiles(e, t)) {
    const candidate = Math.hypot(enemy.x - t.x, enemy.y - t.y);
    if (candidate < distance) {
      distance = candidate;
      best = enemy;
    }
  }
  return best ? { enemy: best, distance } : null;
}

function __tfaiEnemyAimingAt(enemy, target) {
  if (!enemy || !target || Math.abs(enemy.speed) < 8) return false;
  const facing = Math.abs(
    __tfaiAngleDelta(
      enemy.angle,
      Math.atan2(target.y - enemy.y, target.x - enemy.x),
    ),
  );
  return facing < 0.62;
}

function __tfaiPlanSignature(e, t) {
  const turrets = __tfaiOwnTurrets(e, t)
    .map((turret) => `${turret.id}:${turret.weapon}`)
    .sort()
    .join(",");
  const enemies = __tfaiVisibleHostiles(e, t)
    .map((enemy) => `${enemy.slot}:${enemy.frozen > 0.12 ? 1 : 0}`)
    .sort()
    .join(",");
  return [
    t.weapon,
    t.ammo,
    t.utilityQueue[0] ?? "",
    t.utilityQueue.length,
    t.shield,
    turrets,
    enemies,
  ].join("|");
}

function __tfaiPlanValid(e, t, plan) {
  if (!plan) return false;
  if (plan.sourceKind && __tfaiResourceHead(t) !== plan.sourceKind) return false;
  if (
    plan.mode === "carry" &&
    plan.goal &&
    Math.hypot(plan.goal.x - t.x, plan.goal.y - t.y) <= 22
  ) {
    return false;
  }
  if (
    plan.mode === "roam" &&
    plan.goal &&
    Math.hypot(plan.goal.x - t.x, plan.goal.y - t.y) <= 26
  ) {
    return false;
  }
  if (
    plan.mode === "loot" &&
    !e.crates.some(
      (crate) => crate.id === plan.crateId && !crate.taken && crate.fall <= 0,
    )
  ) {
    return false;
  }
  if (plan.targetSlot !== undefined && plan.targetSlot >= 0) {
    const target = e.tanks[plan.targetSlot];
    if (!target?.alive || target.cloak > 0) return false;
  }
  if (plan.targetTurretId !== undefined) {
    const turret = e.turrets.find(
      (candidate) => candidate.id === plan.targetTurretId && !candidate.dead,
    );
    if (!turret) return false;
    if (plan.mode === "upgradeTurret" && turret.weapon === plan.sourceKind) return false;
  }
  if (plan.wall) {
    if (plan.mode === "fortify") {
      if (!Qn(e.maze, plan.wall) || Pe(e.maze, plan.wall)) return false;
    } else if (!Pe(e.maze, plan.wall)) {
      return false;
    }
  }
  return true;
}

function __tfaiTurretPower(turret) {
  if (turret.weapon === "shell") return 12;
  if (turret.weapon === "puppet" || turret.weapon === "gatling" || turret.weapon === "freeze" || turret.weapon === "trueDamage") {
    return 26;
  }
  return 20;
}

function __tfaiAssessGameState(e, t) {
  const enemies = __tfaiHostiles(e, t);
  const ownTurrets = __tfaiOwnTurrets(e, t);
  const enemyTurrets = __tfaiHostileTurrets(e, t);
  const ownPuppets = (e.puppets ?? []).filter(
    (puppet) => !puppet.dead && __tfaiOwnedBy(e, t, puppet.owner),
  );
  const enemyPuppets = (e.puppets ?? []).filter(
    (puppet) => !puppet.dead && !__tfaiOwnedBy(e, t, puppet.owner),
  );
  let ownPower = t.shield * 22;
  ownPower += ownTurrets.reduce((sum, turret) => sum + __tfaiTurretPower(turret), 0);
  ownPower += ownPuppets.length * 12;
  let enemyPower = 0;
  for (const enemy of enemies) {
    enemyPower += Math.max(0, enemy.shield) * 17;
  }
  enemyPower += enemyTurrets.reduce((sum, turret) => sum + __tfaiTurretPower(turret), 0);
  enemyPower += enemyPuppets.length * 11;

  let coveredByOwnZone = false;
  let enemiesInOwnZones = 0;
  for (const enemy of enemies) {
    if (
      ownTurrets.some((turret) => {
        const age = Math.max(0, e.time - (turret.spawnedAt ?? e.time));
        return (
          Math.hypot(enemy.x - turret.x, enemy.y - turret.y) <=
          Xc(e.maze, age, e.turretRangeGrowthRate) * 0.92
        );
      }) ||
      ownPuppets.some((puppet) => Math.hypot(enemy.x - puppet.x, enemy.y - puppet.y) <= 115)
    ) {
      enemiesInOwnZones += 1;
    }
  }
  for (const turret of ownTurrets) {
    const age = Math.max(0, e.time - (turret.spawnedAt ?? e.time));
    if (
      Math.hypot(t.x - turret.x, t.y - turret.y) <=
      Xc(e.maze, age, e.turretRangeGrowthRate)
    ) {
      coveredByOwnZone = true;
    }
  }
  if (
    ownPuppets.some(
      (puppet) => Math.hypot(t.x - puppet.x, t.y - puppet.y) <= 125,
    )
  ) {
    coveredByOwnZone = true;
  }
  const edge = ownPower - enemyPower;
  const posture =
    t.shield <= 0 && edge < 8
      ? "recover"
      : edge <= -12 || (ownTurrets.length === 0 && ownPuppets.length === 0 && t.shield <= 1)
        ? "develop"
        : edge >= 14 || enemiesInOwnZones > 0
          ? "pressure"
          : "trade";
  return {
    ownPower,
    enemyPower,
    edge,
    posture,
    ownTurrets,
    ownPuppets,
    coveredByOwnZone,
    enemiesInOwnZones,
  };
}

function __tfaiTurretRoleScore(e, t, turret, action, state) {
  const enemies = __tfaiHostiles(e, t);
  const nearest = enemies.reduce(
    (best, enemy) =>
      Math.min(best, Math.hypot(enemy.x - turret.x, enemy.y - turret.y)),
    Infinity,
  );
  const exposed = enemies.some(
    (enemy) =>
      Math.hypot(enemy.x - turret.x, enemy.y - turret.y) < 260 &&
      pt(e.maze, enemy.x, enemy.y, turret.x, turret.y),
  );
  if (__tfaiGrowthTurretActions.has(action) || action === "puppet") {
    let score = 0;
    if (nearest > 240) score += 16;
    else if (nearest < 150) score -= 22;
    if (!exposed) score += 11;
    else score -= 15;
    if (state.posture === "develop" || state.posture === "recover") score += 7;
    return score;
  }
  if (__tfaiCombatTurretActions.has(action)) {
    let score = 0;
    if (nearest < 310) score += 12;
    if (nearest < 125) score -= 10;
    if (exposed) score += 8;
    if (state.posture === "pressure" || state.posture === "trade") score += 7;
    return score;
  }
  return 0;
}

function __tfaiAssessLocalCombat(e, t, gameState = __tfaiAssessGameState(e, t)) {
  const radius = 310;
  const enemies = __tfaiHostiles(e, t).filter(
    (enemy) => Math.hypot(enemy.x - t.x, enemy.y - t.y) <= radius,
  );
  const hostileTurrets = __tfaiHostileTurrets(e, t);
  const threateningTurrets = hostileTurrets.filter((turret) => {
    const age = Math.max(0, e.time - (turret.spawnedAt ?? e.time));
    return (
      Math.hypot(t.x - turret.x, t.y - turret.y) <=
        Xc(e.maze, age, e.turretRangeGrowthRate) * 0.95 ||
      (turret.weapon === "freeze" || turret.weapon === "frost") &&
        Math.hypot(t.x - turret.x, t.y - turret.y) <=
          Xc(e.maze, age, e.turretRangeGrowthRate)
    );
  });
  const enemyPuppets = (e.puppets ?? []).filter(
    (puppet) =>
      !puppet.dead &&
      !__tfaiOwnedBy(e, t, puppet.owner) &&
      Math.hypot(puppet.x - t.x, puppet.y - t.y) <= radius,
  );
  const ownSupport =
    gameState.ownTurrets.reduce((sum, turret) => {
      const age = Math.max(0, e.time - (turret.spawnedAt ?? e.time));
      return (
        sum +
        (Math.hypot(t.x - turret.x, t.y - turret.y) <=
        Xc(e.maze, age, e.turretRangeGrowthRate)
          ? __tfaiTurretPower(turret) * 0.72
          : 0)
      );
    }, 0) +
    gameState.ownPuppets.filter(
      (puppet) => Math.hypot(t.x - puppet.x, t.y - puppet.y) <= 155,
    ).length *
      9;
  const escapeCards = t.utilityQueue.filter((item) =>
    ["blink", "sprint", "smoke", "invisibility", "freeze"].includes(item),
  ).length;
  const areaRisk = __tfaiCurrentHazardRisk(e, t);
  let ownScore =
    24 +
    t.shield * 22 +
    ownSupport +
    Math.min(2, escapeCards) * 9 +
    (gameState.coveredByOwnZone ? 9 : 0);
  let enemyScore =
    enemies.length * 23 +
    enemies.reduce((sum, enemy) => sum + enemy.shield * 12, 0) +
    threateningTurrets.length * 27 +
    enemyPuppets.length * 5 +
    (areaRisk > 0 ? 24 : 0);
  const exposedPuppets = enemyPuppets.filter(
    (puppet) =>
      !hostileTurrets.some(
        (turret) => Math.hypot(puppet.x - turret.x, puppet.y - turret.y) < 145,
      ),
  );
  const protectedPuppets = enemyPuppets.length - exposedPuppets.length;
  const delta = ownScore - enemyScore;
  const verdict =
    threateningTurrets.length > 0 && t.shield <= 1 && ownScore < enemyScore + 20
      ? "avoid"
      : delta >= 10
        ? "favorable"
        : delta >= -12
          ? "contested"
          : "unfavorable";
  return {
    verdict,
    ownScore,
    enemyScore,
    delta,
    enemies,
    threateningTurrets,
    enemyPuppets,
    exposedPuppets,
    protectedPuppets,
    areaRisk,
  };
}

function __tfaiSafeDevelopCell(e, t) {
  const enemies = __tfaiHostiles(e, t);
  const hostileTurrets = __tfaiHostileTurrets(e, t);
  const hazards = __tfaiCollectHazards(e, t);
  let best = null;
  let bestScore = -Infinity;
  for (let row = 0; row < e.maze.rows; row += 1) {
    for (let col = 0; col < e.maze.cols; col += 1) {
      const point = mt(e.maze, col, row);
      if (B(e.maze, point.x, point.y, U + 6)) continue;
      let nearest = 520;
      for (const enemy of enemies) {
        nearest = Math.min(nearest, Math.hypot(enemy.x - point.x, enemy.y - point.y));
      }
      let safety = nearest;
      for (const turret of hostileTurrets) {
        const age = Math.max(0, e.time - (turret.spawnedAt ?? e.time));
        const range = Xc(e.maze, age, e.turretRangeGrowthRate);
        const distance = Math.hypot(point.x - turret.x, point.y - turret.y);
        if (distance < range + 45) safety -= (range + 45 - distance) * 1.2;
      }
      if (__tfaiHazardsPresent(hazards)) {
        safety -= __tfaiHazardRiskAt(e, t, hazards, point.x, point.y, 0) * 0.18;
      }
      safety -= Math.hypot(point.x - t.x, point.y - t.y) * 0.035;
      if (safety > bestScore) {
        bestScore = safety;
        best = point;
      }
    }
  }
  return best;
}

/*
 * 无迫近威胁、也没有明确高价值目标时使用的主动发育锚点。
 * 它不再直接返回“离敌人最远的角落”，而是在可安全到达的交汇路口、
 * 资源可达方向、己方炮台保护圈之间选一个可执行位置；到达后会换下一个，
 * 因此不会把同一个点当成长期发呆位置，更不会把 idle 当成合法计划。
 */
function __tfaiDevelopmentCell(e, t) {
  const enemies = __tfaiHostiles(e, t);
  const hostileTurrets = __tfaiHostileTurrets(e, t);
  const ownTurrets = __tfaiOwnTurrets(e, t);
  const hazards = __tfaiCollectHazards(e, t);
  const crates = e.crates.filter((crate) => !crate.taken && crate.fall <= 0);
  const centerX = e.maze.width / 2;
  const centerY = e.maze.height / 2;
  let best = null;
  let bestScore = -Infinity;
  for (let row = 0; row < e.maze.rows; row += 1) {
    for (let col = 0; col < e.maze.cols; col += 1) {
      const point = mt(e.maze, col, row);
      if (B(e.maze, point.x, point.y, U + 6)) continue;
      const travel = Math.hypot(point.x - t.x, point.y - t.y);
      if (travel < 34) continue;
      let nearestEnemy = 500;
      for (const enemy of enemies) {
        nearestEnemy = Math.min(
          nearestEnemy,
          Math.hypot(point.x - enemy.x, point.y - enemy.y),
        );
      }
      let score = Math.min(nearestEnemy, 390) * 0.46;
      for (const turret of hostileTurrets) {
        const distance = Math.hypot(point.x - turret.x, point.y - turret.y);
        const range = __tfaiTurretRange(e, turret);
        if (distance < range + 52) {
          score -= 120 + (range + 52 - distance) * 1.3;
        }
      }
      if (__tfaiHazardsPresent(hazards)) {
        score -= Math.min(
          140,
          __tfaiHazardRiskAt(e, t, hazards, point.x, point.y, 0) * 0.2,
        );
      }
      const exits = Oi(e, En(e, point.x, point.y)).length;
      score += exits >= 3 ? 27 : exits === 2 ? 12 : exits === 1 ? -8 : 0;
      const centerDistance = Math.hypot(point.x - centerX, point.y - centerY);
      score += Math.max(0, 17 - centerDistance / 34);
      if (crates.length > 0) {
        let nearestCrate = Infinity;
        for (const crate of crates) {
          nearestCrate = Math.min(
            nearestCrate,
            Math.hypot(point.x - crate.x, point.y - crate.y),
          );
        }
        score += Math.max(0, 21 - nearestCrate / 19);
      }
      if (ownTurrets.length > 0) {
        const nearestTurret = ownTurrets.reduce(
          (value, turret) =>
            Math.min(value, Math.hypot(point.x - turret.x, point.y - turret.y)),
          Infinity,
        );
        score += nearestTurret >= 72 && nearestTurret <= 185 ? 18 : 0;
      }
      score -= travel * 0.058;
      if (score > bestScore) {
        bestScore = score;
        best = { ...point, score };
      }
    }
  }
  return best;
}

function __tfaiDeployPrimaryGoal(e, t, kind) {
  const secondTurret = kind === "turret" && t.ammo === 1;
  const role =
    kind === "puppet"
      ? "growth"
      : secondTurret
        ? "combat"
        : __tfaiPreferredTurretRole(e, t);
  let best = null;
  let bestScore = -Infinity;
  for (let row = 0; row < e.maze.rows; row += 1) {
    for (let col = 0; col < e.maze.cols; col += 1) {
      const point = mt(e.maze, col, row);
      if (B(e.maze, point.x, point.y, U + 6)) continue;
      const occupied =
        e.turrets.some(
          (turret) =>
            !turret.dead &&
            Math.hypot(turret.x - point.x, turret.y - point.y) < lt * 2 + 8,
        ) ||
        e.tanks.some(
          (tank) =>
            tank.alive &&
            Math.hypot(tank.x - point.x, tank.y - point.y) < tt(tank) + lt + 7,
        ) ||
        e.crates.some(
          (crate) =>
            !crate.taken &&
            crate.fall <= 0 &&
            Math.hypot(crate.x - point.x, crate.y - point.y) < lt + yn + 12,
        );
      if (occupied) continue;
      const travel = Math.hypot(point.x - t.x, point.y - t.y);
      const score =
        __tfaiTurretSpotScore(e, t, point, role) -
        travel * (role === "growth" ? 0.052 : 0.046);
      if (score > bestScore) {
        bestScore = score;
        best = point;
      }
    }
  }
  return best;
}

function __tfaiRemoteCoversExit(e, t, cell) {
  const point = mt(e.maze, cell % e.maze.cols, Math.floor(cell / e.maze.cols));
  for (const turret of __tfaiOwnTurrets(e, t)) {
    const age = Math.max(0, e.time - (turret.spawnedAt ?? e.time));
    if (
      Math.hypot(point.x - turret.x, point.y - turret.y) <=
      Xc(e.maze, age, e.turretRangeGrowthRate) * 0.95
    ) {
      return true;
    }
  }
  return (e.puppets ?? []).some(
    (puppet) =>
      !puppet.dead &&
      __tfaiOwnedBy(e, t, puppet.owner) &&
      Math.hypot(point.x - puppet.x, point.y - puppet.y) <= 115,
  );
}

function __tfaiContainmentOpportunity(e, t) {
  for (const enemy of e.tanks.filter((tank) => tank.alive && be(e, t, tank))) {
    const cell = En(e, enemy.x, enemy.y);
    const exits = Oi(e, cell);
    if (exits.length === 1) {
      const point = mt(e.maze, exits[0] % e.maze.cols, Math.floor(exits[0] / e.maze.cols));
      return { goal: point, enemySlot: enemy.slot, exits: 1 };
    }
    if (exits.length === 2) {
      for (const exit of exits) {
        if (!__tfaiRemoteCoversExit(e, t, exit)) continue;
        const other = exits.find((candidate) => candidate !== exit);
        const point = mt(e.maze, other % e.maze.cols, Math.floor(other / e.maze.cols));
        return { goal: point, enemySlot: enemy.slot, exits: 2, coveredExit: exit };
      }
    }
  }
  return null;
}

function __tfaiContainmentTarget(e, t, maxDistance) {
  let best = null;
  for (const enemy of e.tanks.filter((tank) => tank.alive && be(e, t, tank))) {
    const cell = En(e, enemy.x, enemy.y);
    const exits = Oi(e, cell);
    if (exits.length < 1 || exits.length > 2) continue;
    const col = cell % e.maze.cols;
    const row = Math.floor(cell / e.maze.cols);
    for (const neighbor of exits) {
      const ncol = neighbor % e.maze.cols;
      const nrow = Math.floor(neighbor / e.maze.cols);
      let wall;
      if (ncol === col + 1) wall = { orientation: 0, x: col + 1, y: row };
      else if (ncol === col - 1) wall = { orientation: 0, x: col, y: row };
      else if (nrow === row + 1) wall = { orientation: 1, x: col, y: row + 1 };
      else if (nrow === row - 1) wall = { orientation: 1, x: col, y: row };
      else continue;
      if (!Qn(e.maze, wall) || Pe(e.maze, wall)) continue;
      const stance = __tfaiBestWallStance(e, t, wall, "fortify");
      if (!stance) continue;
      const approach = stance.point;
      const distance = stance.travel;
      if (distance > maxDistance) continue;
      const value =
        (exits.length === 1 ? 138 : 94) +
        (enemy.shield <= 0 ? 12 : 0) -
        distance * 0.055 +
        (enemy.frozen > 0.12 ? 16 : 0);
      if (!best || value > best.value) {
        best = {
          wall,
          approach,
          distance,
          value,
          enemySlot: enemy.slot,
          exits: exits.length,
        };
      }
    }
  }
  return best;
}

function __tfaiLootOpportunity(e, t) {
  const holdingTurret = __tfaiHoldingTurret(t);
  const gameState = __tfaiAssessGameState(e, t);
  let best = null;
  let bestScore = -Infinity;
  for (const crate of e.crates) {
    if (crate.taken || crate.fall > 0) continue;
    if (crate.weapon === "shield" && t.shield >= 5) continue;
    const preservesTurret =
      holdingTurret && __tfaiCratePreservesTurret(crate.weapon);
    if (holdingTurret && !preservesTurret) continue;
    const currentWeight = Ja[t.weapon] ?? 0;
    const crateWeight = Ja[crate.weapon] ?? 2;
    const strategicValue = __tfaiCratePriority[crate.weapon] ?? 12;
    if (
      !preservesTurret &&
      crate.weapon !== "shield" &&
      crateWeight < currentWeight &&
      t.utilityQueue.length === 0
    ) {
      continue;
    }
    const distance = Math.hypot(crate.x - t.x, crate.y - t.y);
    const ownSpeed = Math.max(70, Math.abs(t.speed) + 95);
    let enemyDistance = Infinity;
    let racer = null;
    for (const enemy of __tfaiHostiles(e, t)) {
      const candidateDistance = Math.hypot(enemy.x - crate.x, enemy.y - crate.y);
      if (candidateDistance < enemyDistance) {
        enemyDistance = candidateDistance;
        racer = enemy;
      }
    }
    const advantage = enemyDistance - distance;
    const ownEta = distance / ownSpeed;
    const enemyEta = enemyDistance / Math.max(70, Math.abs(racer?.speed ?? 0) + 108);
    const raceGap = enemyEta - ownEta;
    const contest = Math.abs(raceGap) <= 0.22 && Number.isFinite(enemyEta);
    const tooSlow = raceGap < -0.28;
    let score =
      29 +
      strategicValue * 1.8 -
      distance * 0.082 +
      Math.min(18, Math.max(-18, raceGap * 12));
    let decision = "combat";
    if (crate.weapon === "shield") {
      score += t.shield <= 1 ? 35 : t.shield >= 3 ? -10 : 18;
      decision = "recover";
    }
    if (crate.weapon === "turret") {
      score += gameState.ownTurrets.length === 0 ? 24 : 3;
      decision = "develop";
    }
    if (crate.weapon === "puppet") {
      score += gameState.ownPuppets.length === 0 ? 20 : 4;
      decision = "develop";
    }
    if (["frost", "sprint", "smoke", "invisibility"].includes(crate.weapon)) {
      if (gameState.posture === "develop" || gameState.posture === "recover") score += 9;
      decision = "develop";
    }
    if (["freeze", "electricArc", "trueDamage", "firePool", "gatling", "laser"].includes(crate.weapon)) {
      if (gameState.posture === "pressure" || gameState.posture === "trade") score += 9;
      decision = "combat";
    }
    if (typeof crate.expire === "number" && crate.expire <= 5) score += 22;
    if (t.weapon === "shell") score += 10;
    if (t.utilityQueue.length > 0) score += 4;
    if (pt(e.maze, t.x, t.y, crate.x, crate.y)) score += 5;
    if (advantage < -34) score -= 18;
    if (tooSlow) score -= 30;
    if (contest) score += t.shield > 0 ? 8 : 3;
    if (holdingTurret) {
      // 允许顺路拿护盾/即时技能，但评分封顶，低于必须先兑现的炮台部署计划。
      score = Math.min(score, 86);
    }
    const favorable =
      (crate.weapon === "shield" || crateWeight >= currentWeight || t.weapon === "shell") &&
      !tooSlow &&
      (raceGap > -0.18 || crate.weapon === "shield") &&
      distance < 520;
    if (score > bestScore) {
      bestScore = score;
      best = {
        mode: "loot",
        score,
        priority: favorable ? 80 : 8,
        reason: `crate-${crate.weapon}`,
        crateId: crate.id,
        x: crate.x,
        y: crate.y,
        distance,
        favorable,
        eta: ownEta,
        enemyEta,
        raceGap,
        contest,
        tooSlow,
        racerSlot: racer?.slot ?? -1,
        crateValue: strategicValue,
        decision,
        preservesTurret,
      };
    }
  }
  return best;
}

function __tfaiCollectOpportunities(e, t) {
  const profile = __tfaiProfile(t);
  const opportunities = [];
  const visible = __tfaiVisibleHostiles(e, t);
  const nearestInfo = __tfaiNearestHostile(e, t);
  const nearestDistance = nearestInfo?.distance ?? Infinity;
  const immediateDanger = He(e, t);
  const areaDanger = __tfaiCurrentHazardRisk(e, t);
  const danger = immediateDanger || areaDanger > 0;
  const aimedThreat = visible.some((enemy) => __tfaiEnemyAimingAt(enemy, t));
  const resource = __tfaiResourceHead(t);
  const gameState = __tfaiAssessGameState(e, t);
  const localCombat = __tfaiAssessLocalCombat(e, t, gameState);
  const lootOpportunity = __tfaiLootOpportunity(e, t);

  if (
    danger ||
    (nearestDistance < 105 && t.shield <= 0 && aimedThreat)
  ) {
    opportunities.push({
      mode: "survive",
      score: 112 + (danger ? 18 : 0) - Math.min(22, nearestDistance * 0.08),
      priority: 100,
      reason: areaDanger > 0
        ? "area-weapon-threat"
        : immediateDanger
          ? "incoming-fire"
          : "close-aimed-threat",
      targetSlot: nearestInfo?.enemy.slot ?? -1,
    });
  }
  if (
    __tfaiActivePlan(t)?.mode === "siegeTurret" &&
    (danger || nearestDistance < 155 || localCombat.verdict === "avoid")
  ) {
    const retreatGoal = __tfaiSafeDevelopCell(e, t);
    opportunities.push({
      mode: "retreat",
      goal: retreatGoal,
      score: 132,
      priority: 99,
      reason: "interrupt-siege-and-escape",
      targetSlot: nearestInfo?.enemy.slot ?? -1,
    });
  }

  const frozen = visible
    .filter((enemy) => enemy.frozen > 0.12 && Math.hypot(enemy.x - t.x, enemy.y - t.y) < 430)
    .sort(
      (a, b) =>
        Math.hypot(a.x - t.x, a.y - t.y) - Math.hypot(b.x - t.x, b.y - t.y),
    )[0];
  if (frozen && resource !== "fortify" && localCombat.verdict !== "avoid") {
    opportunities.push({
      mode: "finish",
      score: 93 + Math.min(12, frozen.frozen * 8) - Math.hypot(frozen.x - t.x, frozen.y - t.y) * 0.018,
      priority: 94,
      reason: "frozen-window",
      targetSlot: frozen.slot,
    });
  }

  const upgradeAction =
    resource &&
    (__tfaiUtilitySet.has(resource) ||
      __tfaiSupportUpgradeSet.has(resource) ||
      __tfaiGunUpgradeSet.has(resource))
      ? resource
      : null;
  let upgradeCandidate = null;
  if (upgradeAction && upgradeAction !== "fortify") {
    const candidate = __tfaiUpgradeCandidate(e, t, upgradeAction);
    upgradeCandidate = candidate;
    if (candidate) {
      const nearby = candidate.distance <= profile.upgradeReach + 1;
      const unsafe =
        danger ||
        nearestDistance < (profile.name === "strengthened" ? 120 : 105) ||
        (upgradeAction === "trueDamage" && nearestDistance <= 105);
      // 近处直接做；较远时只在当前没有交火压力的情况下回防。
      const worthTravel =
        nearby || (!danger && nearestDistance > 132 && candidate.distance <= 760);
      if (worthTravel && !(unsafe && !nearby)) {
        const overlapBonus = candidate.distance <= candidate.overlap ? 11 : 0;
        const supportBonus = candidate.turret.weapon === "shell" ? 0 : 7;
        const roleScore = __tfaiTurretRoleScore(
          e,
          t,
          candidate.turret,
          upgradeAction,
          gameState,
        );
        opportunities.push({
          mode: "upgradeTurret",
          score:
            83 +
            overlapBonus +
            supportBonus -
            candidate.distance * 0.042 -
            (unsafe ? 30 : 0) +
            roleScore,
          priority: unsafe || roleScore < -12 ? 36 : nearby ? 93 : 88,
          reason: nearby
            ? `${upgradeAction}-empower-nearby-turret`
            : `travel-to-${upgradeAction}-turret`,
          targetTurretId: candidate.turret.id,
          sourceKind: upgradeAction,
          targetSlot: -1,
          distance: candidate.distance,
          unsafe,
          roleScore,
          nearby,
        });
      }
    }
  }

  if (resource === "demolition" || resource === "electricArc") {
    const threshold = resource === "electricArc" ? 58 : 62;
    const actual = Sa(e, t, resource);
    let wallCandidate = null;
    if (actual.valid && actual.wall) {
      const value = __tfaiWallValue(e, t, actual.wall, resource);
      if (Number.isFinite(value) && value >= threshold) {
        wallCandidate = {
          wall: actual.wall,
          value,
          distance: 0,
          direct: true,
        };
      }
    }
    if (!wallCandidate && profile.wallReach > 0) {
      const choice = __tfaiBestWallMove(e, t, resource, profile.wallReach);
      if (choice && choice.stance) {
        wallCandidate = {
          wall: choice.wall,
          approach: choice.stance.point,
          value: choice.value,
          distance: choice.distance,
          direct: false,
        };
      }
    }
    if (wallCandidate) {
      const terrainScore =
        43 +
        wallCandidate.value * 0.32 -
        wallCandidate.distance * 0.065 +
        (wallCandidate.direct ? 12 : 0) -
        (danger ? 30 : 0);
      opportunities.push({
        mode: resource,
        score: terrainScore,
        priority: wallCandidate.direct ? 88 : 82,
        reason: wallCandidate.direct ? "wall-already-open" : "seek-valuable-wall",
        wall: wallCandidate.wall,
        approach: wallCandidate.approach,
        sourceKind: resource,
        targetSlot: -1,
        distance: wallCandidate.distance,
        terrainValue: wallCandidate.value,
      });
    }
  }

  if (resource === "fortify") {
    const actual = Sa(e, t, "fortify");
    let added = false;
    if (actual.valid && actual.wall) {
      const value = __tfaiFortifyValue(e, t, __tfaiWallGeometry(e, actual.wall));
      if (value >= 62) {
        added = true;
        opportunities.push({
          mode: "fortify",
          score: 52 + value * 0.42 + (danger ? 24 : 0),
          priority: danger ? 96 : 86,
          reason: danger ? "emergency-wall" : "cut-line-or-save-turret",
          sourceKind: "fortify",
          targetSlot: -1,
        });
      }
    }
    if (!added) {
      const contain = __tfaiContainmentTarget(
        e,
        t,
        profile.name === "strengthened" ? 170 : profile.wallReach,
      );
      if (contain) {
        opportunities.push({
          mode: "fortify",
          score:
            54 +
            contain.value * 0.42 -
            contain.distance * 0.05 +
            (contain.exits === 1 ? 8 : 0),
          priority: contain.exits === 1 ? 91 : 84,
          reason:
            contain.exits === 1
              ? "seal-last-enemy-exit"
              : "compress-cornered-enemy",
          wall: contain.wall,
          approach: contain.approach,
          sourceKind: "fortify",
          targetSlot: contain.enemySlot,
        });
      }
    }
  }

  if (resource === "puppet") {
    const goal = __tfaiDeployPrimaryGoal(e, t, "puppet");
    const carry = goal && Math.hypot(goal.x - t.x, goal.y - t.y) > 58;
    if (carry && !danger && nearestDistance > 155 && !upgradeCandidate) {
      opportunities.push({
        mode: "carry",
        carriedKind: "puppet",
        goal,
        score: 79,
        priority: 85,
        reason: "carry-puppet-to-development-site",
        sourceKind: "puppet",
        targetSlot: -1,
      });
    } else {
      opportunities.push({
        mode: "puppet",
        score:
          52 +
          (visible.length ? 9 : 0) +
          (nearestDistance < 430 ? 6 : 0) -
          (danger ? 12 : 0),
        priority: danger ? 72 : 80,
        reason: visible.length ? "screen-the-fight" : "build-forward-pressure",
        sourceKind: "puppet",
        targetSlot: nearestInfo?.enemy.slot ?? -1,
      });
    }
  }

  if (
    t.weapon === "turret" &&
    t.ammo > 0 &&
    t.utilityQueue.length === 0
  ) {
    const turretRole =
      gameState.posture === "develop" || gameState.posture === "recover"
        ? "growth"
        : "combat";
    const current = __tfaiPreviewTurret(e, t, t.angle);
    const currentScore = __tfaiTurretSpotScore(e, t, current, turretRole);
    const choice = __tfaiChooseTurretHeading(e, t, turretRole);
    const shouldConsider =
      currentScore >= 18 ||
      (profile.turretReposition && choice && choice.raw > 5);
    const primaryGoal = __tfaiDeployPrimaryGoal(e, t, "turret");
    const carryPlan = __tfaiActivePlan(t);
    const carryAge =
      carryPlan?.mode === "carry" && carryPlan.carriedKind === "turret"
        ? e.time - carryPlan.createdAt
        : 0;
    const forcedDrop =
      current &&
      (carryAge >= 8 ||
        !primaryGoal ||
        danger ||
        nearestDistance < 170);
    const needsTravel =
      primaryGoal &&
      Math.hypot(primaryGoal.x - t.x, primaryGoal.y - t.y) > 30 &&
      !danger &&
      nearestDistance > 145;
    if (forcedDrop) {
      opportunities.push({
        mode: "turret",
        score: 112,
        priority: 99,
        reason: carryAge >= 8
          ? "carry-deadline-drop"
          : !primaryGoal
            ? "no-better-site-place-now"
            : danger || nearestDistance < 170
              ? "emergency-secondary-site"
              : "fallback-secondary-site",
        sourceKind: "turret",
        turretRole,
        targetSlot: -1,
        heading: t.angle,
        spotScore: currentScore,
      });
    } else if (needsTravel) {
      opportunities.push({
        mode: "carry",
        carriedKind: "turret",
        turretRole,
        goal: primaryGoal,
        score: 94,
        priority: 97,
        reason: `carry-turret-to-${turretRole}-site`,
        sourceKind: "turret",
        targetSlot: -1,
      });
    } else if (
      primaryGoal &&
      Math.hypot(primaryGoal.x - t.x, primaryGoal.y - t.y) <= 42 &&
      current
    ) {
      opportunities.push({
        mode: "turret",
        score: 94,
        priority: 96,
        reason: "arrive-base-turret",
        sourceKind: "turret",
        turretRole,
        targetSlot: -1,
        heading: t.angle,
        spotScore: currentScore,
      });
    } else if (shouldConsider) {
      const targetHeading =
        profile.turretReposition && choice && choice.raw > currentScore + 4
          ? choice.heading
          : t.angle;
      const spotScore = Math.max(currentScore, choice?.raw ?? currentScore);
      opportunities.push({
        mode: "turret",
        score: 50 + spotScore * 0.82 - (danger ? 28 : 0),
        priority: currentScore >= 18 ? 84 : 78,
        reason: currentScore >= 18 ? "current-spot-ready" : "move-to-better-cover",
        sourceKind: "turret",
        turretRole,
        targetSlot: -1,
        heading: targetHeading,
        spotScore,
      });
    }
  }

  if (
    __tfaiSiegeWeapons.has(t.weapon) &&
    t.utilityQueue.length === 0 &&
    __tfaiHostileTurrets(e, t).length > 0 &&
    !danger &&
    nearestDistance > 175 &&
    localCombat.verdict !== "avoid" &&
    localCombat.verdict !== "unfavorable" &&
    !(
      lootOpportunity?.favorable &&
      !lootOpportunity.tooSlow &&
      lootOpportunity.crateValue >= 20
    )
  ) {
    const target = __tfaiHostileTurrets(e, t)
      .slice()
      .sort(
        (a, b) =>
          Math.hypot(a.x - t.x, a.y - t.y) - Math.hypot(b.x - t.x, b.y - t.y),
      )[0];
    opportunities.push({
      mode: "siegeTurret",
      targetTurretId: target.id,
      targetSlot: -1,
      sourceKind: t.weapon,
      score: 104 + (target.weapon === "shell" ? 0 : 8),
      priority: 93,
      reason: "outrange-and-break-turret",
    });
  }

  if (
    t.weapon === "firePool" &&
    t.ammo > 0 &&
    t.utilityQueue.length === 0 &&
    visible.length > 0
  ) {
    const shield = Math.max(0, ...visible.map((enemy) => enemy.shield));
    const fireTarget = nearestInfo?.enemy ?? visible[0];
    const commit = __tfaiFirePoolCommitRange(fireTarget);
    const inWindow = nearestDistance <= commit;
    opportunities.push({
      mode: "firePool",
      score: inWindow
        ? 96 + shield * 2 + visible.length * 3 - nearestDistance * 0.025
        : 59 +
          visible.length * 3 +
          shield * 1.5 -
          Math.max(0, nearestDistance - commit) * 0.035,
      priority: inWindow ? (danger ? 79 : 95) : danger ? 68 : 81,
      reason: inWindow
        ? "close-range-commit-now"
        : "seek-close-range-firepool-window",
      sourceKind: "firePool",
      targetSlot: fireTarget.slot,
      commitRange: commit,
      inWindow,
    });
  }

  if (
    t.weapon === "trueDamage" &&
    t.ammo > 0 &&
    t.utilityQueue.length === 0 &&
    (visible.length > 0 || __tfaiHostileTurrets(e, t).length > 0)
  ) {
    const shield = Math.max(0, ...visible.map((enemy) => enemy.shield));
    const turretCount = __tfaiHostileTurrets(e, t).length;
    opportunities.push({
      mode: "trueDamage",
      score:
        67 +
        Math.min(32, shield * 8) +
        turretCount * 12 -
        nearestDistance * 0.018,
      priority: turretCount > 0 ? 87 : 84,
      reason: turretCount > 0 ? "break-turret-or-shield" : "bypass-shield-pressure",
      sourceKind: "trueDamage",
      targetSlot: nearestInfo?.enemy.slot ?? -1,
    });
  }

  if (visible.length > 0) {
    const priorityTarget = pi(e, t) ?? nearestInfo?.enemy ?? visible[0];
    const targetDistance = Math.hypot(priorityTarget.x - t.x, priorityTarget.y - t.y);
    const lowShield = priorityTarget.shield <= 0;
    const exposedShieldless =
      lowShield &&
      targetDistance < 340 &&
      pt(e.maze, t.x, t.y, priorityTarget.x, priorityTarget.y) &&
      localCombat.verdict === "favorable" &&
      !__tfaiHostileTurrets(e, t).some((turret) => {
        const age = Math.max(0, e.time - (turret.spawnedAt ?? e.time));
        return (
          Math.hypot(priorityTarget.x - turret.x, priorityTarget.y - turret.y) <=
          Xc(e.maze, age, e.turretRangeGrowthRate)
        );
      }) &&
      localCombat.verdict !== "avoid";
    if (exposedShieldless) {
      opportunities.push({
        mode: "finish",
        score: 104 - targetDistance * 0.022 + (t.shield > 0 ? 7 : 0),
        priority: 98,
        reason: "enemy-exposed-without-shield",
        targetSlot: priorityTarget.slot,
      });
    }
    const outranged =
      t.weapon === "fragment" && targetDistance > 240
        ? true
        : t.weapon === "gatling" && targetDistance > 430;
    if (
      t.shield <= 0 &&
      ((nearestDistance < 135 && aimedThreat && outranged) ||
        localCombat.verdict === "unfavorable" ||
        localCombat.verdict === "avoid")
    ) {
      const avoidPenalty =
        localCombat.verdict === "avoid" ? 26 : localCombat.verdict === "unfavorable" ? 15 : 0;
      opportunities.push({
        mode: "kite",
        score: 68 + (135 - Math.min(135, nearestDistance)) * 0.14 + avoidPenalty,
        priority: localCombat.verdict === "avoid" ? 92 : 82,
        reason:
          localCombat.verdict === "avoid"
            ? "avoid-enemy-defended-zone"
            : "bad-local-fight-without-shield",
        targetSlot: priorityTarget.slot,
        targetDistance,
      });
    }
    opportunities.push({
      mode: "engage",
      score:
        53 +
        (lowShield ? 5 : 0) -
        targetDistance * 0.025 +
        (t.shield > 0 ? 4 : 0) -
        (danger ? 20 : 0) +
        (localCombat.verdict === "favorable"
          ? 10
          : localCombat.verdict === "contested"
            ? -3
            : localCombat.verdict === "unfavorable"
              ? -22
              : -36),
      priority:
        danger || localCombat.verdict === "avoid" || localCombat.verdict === "unfavorable"
          ? 34
          : localCombat.verdict === "favorable"
            ? 74
            : 68,
      reason: `local-${localCombat.verdict}`,
      targetSlot: priorityTarget.slot,
      targetDistance,
    });
  }
  const containment = __tfaiContainmentOpportunity(e, t);
  if (
    containment &&
    localCombat.verdict !== "avoid" &&
    !danger
  ) {
    opportunities.push({
      mode: "contain",
      goal: containment.goal,
      enemySlot: containment.enemySlot,
      exits: containment.exits,
      score: containment.exits === 1 ? 112 : 105,
      priority: containment.exits === 1 ? 97 : 95,
      reason:
        containment.exits === 1
          ? "occupy-dead-end-exit"
          : "pincer-two-controlled-exits",
      targetSlot: containment.enemySlot,
    });
  }

  const loot = lootOpportunity;
  // 明确抢不到的资源不构成移动任务；否则会为了一个注定消失的箱子持续追跑。
  if (loot && !loot.tooSlow) opportunities.push(loot);
  if (
    (gameState.posture === "develop" || gameState.posture === "recover") &&
    localCombat.verdict !== "favorable" &&
    (!loot || loot.score < 58)
  ) {
    const goal = __tfaiSafeDevelopCell(e, t);
    if (goal) {
      opportunities.push({
        mode: "roam",
        score: 63 + (gameState.posture === "recover" ? 7 : 0),
        priority: 79,
        reason: "roam-and-develop-away-from-pressure",
        goal,
        x: goal.x,
        y: goal.y,
        targetSlot: -1,
      });
    }
  }
  const hasExecutableDevelopment = opportunities.some((item) => {
    if (__tfaiTaskOf(item) !== "develop") return false;
    if (item.mode === "upgradeTurret" && item.unsafe) return false;
    return true;
  });
  if (!hasExecutableDevelopment || (!loot && !danger)) {
    const goal = __tfaiDevelopmentCell(e, t);
    if (goal) {
      opportunities.push({
        mode: "roam",
        score:
          66 +
          (gameState.posture === "develop" || gameState.posture === "recover"
            ? 8
            : 3) +
          (hasExecutableDevelopment ? -7 : 0),
        priority: hasExecutableDevelopment ? 77 : 86,
        reason: hasExecutableDevelopment
          ? "reposition-for-next-development-window"
          : "proactive-development-anchor",
        goal: { x: goal.x, y: goal.y },
        x: goal.x,
        y: goal.y,
        targetSlot: -1,
        fallbackDevelopment: !hasExecutableDevelopment,
      });
    }
  }
  return opportunities;
}

function __tfaiPickByRules(opportunities) {
  return opportunities
    .slice()
    .sort((a, b) => {
      if (a.priority !== b.priority) return b.priority - a.priority;
      return b.score - a.score;
    })[0];
}

function __tfaiTaskOf(opportunity) {
  if (["finish", "siegeTurret", "contain", "engage", "trueDamage", "firePool", "demolition", "electricArc"].includes(opportunity.mode)) {
    return "kill";
  }
  if (["loot", "roam", "carry", "turret", "puppet", "upgradeTurret", "fortify"].includes(opportunity.mode)) {
    return "develop";
  }
  return "safety";
}

function __tfaiArbitrateTasks(e, t, opportunities) {
  const safety = opportunities
    .filter((item) => __tfaiTaskOf(item) === "safety" && item.priority >= 90)
    .sort((a, b) => b.priority - a.priority)[0];
  if (safety) {
    return {
      task: "safety",
      pKill: 0,
      pDevelop: 0,
      reason: safety.reason,
      pool: [safety],
    };
  }
  if (__tfaiHoldingTurret(t)) {
    const reserved = opportunities
      .filter(
        (item) =>
          item.mode === "turret" ||
          (item.mode === "carry" && item.carriedKind === "turret") ||
          (item.mode === "loot" && item.preservesTurret === true),
      )
      .sort(
        (a, b) =>
          (b.mode === "turret" ? b.priority + 20 : b.priority) -
            (a.mode === "turret" ? a.priority + 20 : a.priority) ||
          b.score - a.score,
      );
    if (reserved.length) {
      return {
        task: "develop",
        pKill: 0,
        pDevelop: 1,
        reason: "reserved-unspent-turret",
        alternative: "deploy-before-any-loot-or-combat",
        bonusKill: 0,
        bonusDevelop: 0,
        pool: reserved,
      };
    }
  }
  const killItems = opportunities.filter((item) => __tfaiTaskOf(item) === "kill");
  const developItems = opportunities.filter((item) => __tfaiTaskOf(item) === "develop");
  const best = (items) => items.slice().sort((a, b) => b.score - a.score)[0];
  const k = best(killItems);
  const d = best(developItems);
  const norm = (value) => __tfaiClamp(((value ?? 0) - 40) / 60, 0, 1);
  let killScore = norm(k?.score);
  let developScore = norm(d?.score);
  let bonusKill = 0;
  let bonusDevelop = 0;
  const killReason = k?.reason ?? "no-kill-window";
  const developReason = d?.reason ?? "no-development-action";
  if (["enemy-exposed-without-shield", "frozen-window"].includes(k?.reason)) bonusKill += 0.4;
  if (["pincer-two-controlled-exits", "occupy-dead-end-exit"].includes(k?.reason)) bonusKill += 0.36;
  if (k?.mode === "siegeTurret") bonusKill += 0.27;
  if (["firePool", "trueDamage"].includes(k?.mode)) bonusKill += 0.3;
  if (["demolition", "electricArc"].includes(k?.mode)) bonusKill += 0.22;
  if (k?.mode === "engage" && k?.reason === "local-favorable") bonusKill += 0.18;
  if (d?.mode === "loot" && d.decision === "recover" && t.shield <= 1) bonusDevelop += 0.38;
  if (d?.mode === "loot" && d.decision === "develop") bonusDevelop += 0.32;
  if (d?.mode === "carry" && d.carriedKind === "turret") bonusDevelop += 0.24;
  if (d?.mode === "roam") bonusDevelop += d.fallbackDevelopment ? 0.16 : 0.06;
  if (d?.mode === "upgradeTurret") bonusDevelop += 0.15;
  const current = __tfaiActivePlan(t);
  const planState = __tfaiPlans.get(t);
  const roundAge = Math.max(0, e.time - (planState?.roundStartedAt ?? e.time));
  const livingEnemies = e.tanks.filter((tank) => tank.alive && be(e, t, tank)).length;
  const decisiveKill =
    ["enemy-exposed-without-shield", "frozen-window", "pincer-two-controlled-exits", "occupy-dead-end-exit"].includes(k?.reason) ||
    k?.mode === "siegeTurret";
  if (roundAge < 6 && !decisiveKill) bonusDevelop += 0.08;
  if (livingEnemies <= 2 && t.shield > 0 && k) bonusKill += 0.08;
  const state = __tfaiAssessGameState(e, t);
  if (state.posture === "pressure" && k) bonusKill += 0.07;
  const inertia =
    current?.primaryTask === "kill"
      ? 0.08
      : current?.primaryTask === "develop"
        ? -0.08
        : 0;
  const theta = 0.05;
  const tau = 0.06;
  const margin =
    killScore + bonusKill - (developScore + bonusDevelop) - theta + inertia;
  const pKill = 1 / (1 + Math.exp(-margin / tau));
  const pDevelop = 1 - pKill;
  const task = pKill >= 0.5 ? "kill" : "develop";
  let pool = task === "kill" ? killItems : developItems;
  if (!pool.length) pool = task === "kill" ? developItems : killItems;
  return {
    task: pool.length && __tfaiTaskOf(pool[0]) !== task ? __tfaiTaskOf(pool[0]) : task,
    pKill,
    pDevelop,
    reason: task === "kill" ? killReason : developReason,
    alternative: task === "kill" ? developReason : killReason,
    bonusKill,
    bonusDevelop,
    pool,
  };
}

function __tfaiLookaheadValue(e, t, opportunity, all, profile) {
  let value = opportunity.score;
  const sequence = [opportunity.mode];
  const remaining = opportunity.sourceKind ? t.utilityQueue.slice(1) : [];

  if (opportunity.mode === "upgradeTurret" && remaining.length > 0) {
    const followUps = remaining.filter(
      (item) =>
        __tfaiUtilitySet.has(item) ||
        __tfaiSupportUpgradeSet.has(item) ||
        item === "trueDamage",
    );
    value += Math.min(2, followUps.length) * 7.5;
    for (const item of followUps.slice(0, 2)) sequence.push(`upgrade:${item}`);
  }
  if (
    opportunity.mode === "fortify" &&
    remaining[0] === "electricArc" &&
    opportunity.targetSlot !== undefined
  ) {
    value += 10;
    sequence.push("electrify:new-wall");
  }
  if (opportunity.mode === "puppet" && __tfaiOwnTurrets(e, t).length > 0) {
    value += 4;
    sequence.push("support-turret");
  }
  if (
    (opportunity.mode === "firePool" || opportunity.mode === "trueDamage") &&
    opportunity.targetSlot !== undefined
  ) {
    const target = e.tanks[opportunity.targetSlot];
    if (target?.frozen > 0.12 || target?.frosted > 0.3) {
      value += 12;
      sequence.push("hit-slowed-target");
    }
    if (target?.shield > 0 && opportunity.mode === "trueDamage") {
      value += 6;
      sequence.push("strip-shield");
    }
  }

  if (opportunity.mode === "upgradeTurret") {
    const travel = (opportunity.distance ?? 0) / 125 + 0.24;
    let arrival = Infinity;
    for (const enemy of __tfaiVisibleHostiles(e, t)) {
      const distance = Math.hypot(enemy.x - t.x, enemy.y - t.y);
      arrival = Math.min(arrival, Math.max(0, (distance - 92) / 142));
    }
    if (arrival < travel + 0.65) {
      value -= Math.min(22, (travel + 0.65 - arrival) * 24);
      sequence.push("boss-arrives-during-setup");
    }
  }
  if (opportunity.mode === "loot") {
    const horizonAdvantage = opportunity.favorable ? 4 : -8;
    value += horizonAdvantage;
    if (opportunity.eta <= profile.horizon * 0.65) {
      sequence.push("arrive-within-horizon");
    }
  }
  if (
    opportunity.mode === "survive" &&
    t.utilityQueue.some((item) =>
      ["blink", "smoke", "invisibility", "freeze", "sprint"].includes(item),
    )
  ) {
    value += 8;
    sequence.push("spend-escape-card");
  }
  return { ...opportunity, score: value, sequence };
}

function __tfaiChoosePlan(e, t, opportunities, profile) {
  const arbitration = __tfaiArbitrateTasks(e, t, opportunities);
  const pool = arbitration.pool.length ? arbitration.pool : opportunities;
  let selected;
  if (profile.method === "rules") {
    selected = __tfaiPickByRules(pool);
  } else if (profile.method === "utility") {
    selected = pool
      .slice()
      .sort((a, b) => b.score - a.score)[0];
  } else {
    const ranked = pool
      .map((opportunity) =>
        __tfaiLookaheadValue(e, t, opportunity, pool, profile),
      )
      .sort((a, b) => b.score - a.score);
    selected = ranked[0];
  }
  return {
    ...selected,
    sequence: selected.sequence ?? [selected.mode],
    method: profile.method,
    primaryTask: arbitration.task,
    confidence: {
      kill: Math.round(arbitration.pKill * 1000) / 1000,
      develop: Math.round(arbitration.pDevelop * 1000) / 1000,
      reason: arbitration.reason,
      alternative: arbitration.alternative,
      bonusKill: arbitration.bonusKill,
      bonusDevelop: arbitration.bonusDevelop,
    },
  };
}

function __tfaiRecordPlan(e, t, plan, profile, trigger) {
  if (!__tfaiDebugEnabled() || bo.has(e)) return;
  const root = globalThis;
  const debug =
    root.__TANK_FORT_AI_DEBUG__ ??
    (root.__TANK_FORT_AI_DEBUG__ = {
      layer: "tactical-v2",
      states: {},
      actions: {},
      reasons: {},
      shots: {},
      plans: {},
      planModes: {},
      last: null,
    });
  debug.plans ??= {};
  debug.planModes ??= {};
  const key = `${t.aiKind}:${profile.method}`;
  debug.plans[key] = {
    interval: profile.interval,
    horizon: profile.horizon,
    evaluations: (debug.plans[key]?.evaluations ?? 0) + 1,
    lastMode: plan.mode,
    lastScore: Math.round(plan.score * 10) / 10,
    lastSequence: plan.sequence,
    lastTrigger: trigger,
  };
  const modeKey = `${t.aiKind}:${plan.mode}`;
  debug.planModes[modeKey] = (debug.planModes[modeKey] ?? 0) + 1;
}

function __tfaiUpdatePlan(e, t) {
  const profile = __tfaiProfile(t);
  const state =
    __tfaiPlans.get(t) ??
    {
      round: -1,
      plan: null,
      score: -Infinity,
      lastAt: -Infinity,
      nextAt: -Infinity,
      signature: "",
    };
  __tfaiPlans.set(t, state);
  const now = e.time;
  const signature = __tfaiPlanSignature(e, t);
  if (state.round !== e.round) {
    state.round = e.round;
    state.plan = null;
    state.score = -Infinity;
    state.lastAt = -Infinity;
    state.signature = "";
    state.nextAt = now + profile.interval;
    state.roundStartedAt = now;
  }
  const turretReservationInterrupt =
    __tfaiHoldingTurret(t) &&
    t.utilityQueue.length === 0 &&
    state.plan &&
    state.plan.mode !== "turret" &&
    state.plan.mode !== "carry";
  if (turretReservationInterrupt) {
    // 行走中刚碰到炮台箱时，旧计划可能仍是 loot/engage。该帧立即解除锁定，
    // 防止按旧目标继续滑进下一只箱子，把尚未放置的炮台覆盖掉。
    state.plan.lockedUntil = -Infinity;
    state.nextAt = now;
  }
  if (
    state.plan?.goal &&
    ["roam", "carry", "retreat"].includes(state.plan.mode) &&
    now - state.plan.createdAt > 0.48
  ) {
    const remaining = Math.hypot(
      state.plan.goal.x - t.x,
      state.plan.goal.y - t.y,
    );
    if (state.progressPlan !== state.plan) {
      state.progressPlan = state.plan;
      state.progressBest = remaining;
      state.progressAt = now;
    } else if (remaining < state.progressBest - 2.5) {
      state.progressBest = remaining;
      state.progressAt = now;
    } else if (now - state.progressAt > 0.9) {
      // 目标仍“有效”但车体没有靠近，继续锁住只会转圈；立刻释放并重判。
      state.plan.lockedUntil = -Infinity;
      state.nextAt = now;
    }
  }
  const nearestThreat = __tfaiNearestHostile(e, t)?.distance ?? Infinity;
  const siegeInterrupted =
    state.plan?.mode === "siegeTurret" &&
    (He(e, t) ||
      __tfaiCurrentHazardRisk(e, t) > 0 ||
      nearestThreat < 155 ||
      __tfaiAssessLocalCombat(e, t).verdict === "avoid");
  if (
    state.plan &&
    state.plan.lockedUntil > now &&
    __tfaiPlanValid(e, t, state.plan) &&
    !He(e, t) &&
    !siegeInterrupted
  ) {
    return state.plan;
  }
  const emergency = He(e, t) || signature !== state.signature;
  const periodic = now >= state.nextAt;
  const sinceLast = now - state.lastAt;
  const early =
    emergency &&
    state.plan &&
    sinceLast >= profile.emergencyGap &&
    (now >= state.nextAt || !__tfaiPlanValid(e, t, state.plan) || He(e, t) || signature !== state.signature);
  if (state.plan && now < state.nextAt && !early) return state.plan;

  const opportunities = __tfaiCollectOpportunities(e, t);
  let next = __tfaiChoosePlan(e, t, opportunities, profile);
  const trigger = !state.plan ? "initial" : emergency ? "event" : "timer";
  if (
    state.plan &&
    __tfaiPlanValid(e, t, state.plan) &&
    profile.switchMargin > 0 &&
    !siegeInterrupted &&
    !turretReservationInterrupt &&
    next.mode !== state.plan.mode &&
    next.score < state.score + profile.switchMargin
  ) {
    next = {
      ...state.plan,
      score: Math.max(next.score, state.score - 1),
      carriedOver: true,
      sequence: state.plan.sequence ?? [state.plan.mode],
      method: profile.method,
    };
  }
  const clicks = __tfaiPreviewClicks(t, 3);
  const lockSeconds =
    next.mode === "carry"
      ? next.carriedKind === "turret"
        ? 8.5
        : 6
      : {
          contain: 9,
          siegeTurret: 12,
          fortify: 8,
          demolition: 8,
          electricArc: 8,
          turret: 1.2,
          puppet: 1.5,
          upgradeTurret: 6,
          loot: 4,
        }[next.mode] ?? 0;
  next = {
    ...next,
    clicks,
    clickKind: next.sourceKind ?? clicks[0]?.kind ?? t.weapon,
    createdAt: now,
    interval: profile.interval,
    horizon: profile.horizon,
    method: profile.method,
    lockedUntil: now + lockSeconds,
  };
  state.plan = next;
  state.score = next.score;
  state.lastAt = now;
  state.signature = signature;
  const jitter =
    (((Math.abs(t.slot) * 0.173 + Math.abs(e.round) * 0.037) % 1) - 0.5) *
    profile.interval *
    0.08;
  state.nextAt = now + profile.interval + jitter;
  __tfaiRecordPlan(e, t, next, profile, trigger);
  return next;
}

function __tfaiLootMove(e, t, base, plan) {
  if (
    !plan ||
    !["loot", "roam", "carry", "contain", "retreat"].includes(plan.mode) ||
    He(e, t)
  ) {
    return null;
  }
  if (
    __tfaiVisibleHostiles(e, t).some(
      (enemy) => Math.hypot(enemy.x - t.x, enemy.y - t.y) < 105,
    )
  ) {
    return null;
  }
  let objective = plan.goal;
  if (plan.mode === "loot") {
    const crate = e.crates.find(
      (candidate) =>
        candidate.id === plan.crateId && !candidate.taken && candidate.fall <= 0,
    );
    if (!crate) return null;
    objective = { x: crate.x, y: crate.y };
  }
  if (!objective) return null;
  return __tfaiMoveAlongPath(
    e,
    t,
    base,
    objective,
    plan.mode,
    plan.reason,
  );
}

function __tfaiTurretRange(e, turret) {
  const age = Math.max(0, e.time - (turret.spawnedAt ?? e.time));
  return Xc(e.maze, age, e.turretRangeGrowthRate);
}

function __tfaiFindSiegeAngle(e, turret, origin, weapon, tank) {
  const direct = Math.atan2(turret.y - origin.y, turret.x - origin.x);
  if (
    weapon === "laser" ||
    weapon === "firePool" ||
    pt(e.maze, origin.x, origin.y, turret.x, turret.y)
  ) {
    return direct;
  }
  if (weapon === "sray") {
    for (let step = 0; step < 96; step += 1) {
      const angle = direct + ((step % 2 === 0 ? 1 : -1) * Math.ceil(step / 2) * Math.PI * 2) / 96;
      const path = ga(e.maze, origin.x, origin.y, angle, 14);
      if (Ft(path, turret.x, turret.y, lt + 3)) return angle;
    }
    return null;
  }
  const meta = it[weapon];
  if (!meta || meta.speed <= 0) return null;
  const target = [{ x: turret.x, y: turret.y, vx: 0, vy: 0, slot: -9999 }];
  const maxSteps = Math.ceil(Math.min(meta.life, 6) / J);
  const start = _e(e.maze, tank);
  for (let step = 0; step < 72; step += 1) {
    const angle = direct + ((step % 2 === 0 ? 1 : -1) * Math.ceil(step / 2) * Math.PI * 2) / 72;
    if (Kn(e.maze, start.x, start.y, angle, meta.speed, target, tank, maxSteps)) {
      return angle;
    }
  }
  return null;
}

function __tfaiSiegeRetreatGoal(e, t, turret) {
  const safe = __tfaiTurretRange(e, turret) + 62;
  let best = null;
  let bestDist = Infinity;
  for (let row = 0; row < e.maze.rows; row += 1) {
    for (let col = 0; col < e.maze.cols; col += 1) {
      const point = mt(e.maze, col, row);
      const fromTurret = Math.hypot(point.x - turret.x, point.y - turret.y);
      if (fromTurret < safe || B(e.maze, point.x, point.y, U + 5)) continue;
      if (!pt(e.maze, point.x, point.y, turret.x, turret.y)) continue;
      const travel = Math.hypot(point.x - t.x, point.y - t.y);
      if (travel < bestDist) {
        bestDist = travel;
        best = point;
      }
    }
  }
  return best;
}

function __tfaiSiegeTurret(e, t, base, plan) {
  const turret = e.turrets.find((candidate) => candidate.id === plan.targetTurretId && !candidate.dead);
  if (!turret) return base;
  const state = __tfaiSiegeState.get(t) ?? {};
  __tfaiSiegeState.set(t, state);
  if (state.turretId !== turret.id) {
    state.turretId = turret.id;
    state.goal = null;
    state.angle = null;
  }
  const range = __tfaiTurretRange(e, turret);
  const distance = Math.hypot(t.x - turret.x, t.y - turret.y);
  if (distance < range + 46) {
    state.goal ??= __tfaiSiegeRetreatGoal(e, t, turret);
    const goal = state.goal ?? { x: t.x - (turret.x - t.x), y: t.y - (turret.y - t.y) };
    const away = Math.atan2(goal.y - t.y, goal.x - t.x);
    const faceTurret = Math.abs(__tfaiAngleDelta(Math.atan2(turret.y - t.y, turret.x - t.x), t.angle));
    if (faceTurret < 0.45) {
      return __tfaiDone(e, t, "siegeTurret", "retreat", "leave-turret-range", base, {
        throttle: -1,
        steer: __tfaiSteer(t, Math.atan2(turret.y - t.y, turret.x - t.x)),
        fire: false,
      });
    }
    return __tfaiDone(e, t, "siegeTurret", "retreat", "find-safe-range", base, {
      throttle: 1,
      steer: __tfaiSteer(t, away),
      fire: false,
    });
  }
  state.goal = null;
  if (!state.angle || e.time - state.at > 0.22) {
    state.angle = __tfaiFindSiegeAngle(e, turret, _e(e.maze, t), t.weapon, t);
    state.at = e.time;
  }
  if (state.angle === null) {
    return __tfaiDone(e, t, "siegeTurret", "hold", "no-direct-or-bank-shot", base, {
      throttle: 0,
      steer: 0,
      fire: false,
    });
  }
  const steer = __tfaiSteer(t, state.angle);
  const after = __tfaiAfterSteer(t, steer, state.angle);
  const tolerance = Math.atan2(lt + 4, Math.max(32, distance)) * 0.9;
  const canDamage = t.weapon === "trueDamage" || (turret.immune ?? 0) <= J;
  return __tfaiDone(
    e,
    t,
    "siegeTurret",
    after <= tolerance ? "siege" : "aim",
    after <= tolerance ? "lock-body-and-fire" : "turn-only-outside-range",
    base,
    {
      throttle: 0,
      steer,
      fire: __tfaiReady(t) && canDamage && after <= tolerance,
    },
  );
}

function __tfaiUtility(e, t, base, action) {
  if (action === "puppet") return __tfaiPuppet(e, t, base);
  if (action === "fortify") return __tfaiFortify(e, t, base);
  return __tfaiSiegeUtility(e, t, base, action);
}

function __tfaiApply(e, t, input) {
  if (!input || __tfaiMarked.has(input)) return input;
  __tfaiMarked.add(input);
  if (
    !t ||
    !t.isBot ||
    !t.alive ||
    t.frozen > 0 ||
    !__tfaiVeteran.has(t.aiKind)
  ) {
    return input;
  }
  const utility = __tfaiResourceHead(t);
  // 搜索推演会创建大量临时世界；它们复用克隆时的计划，不重复做完整局势扫描。
  const plan = bo.has(e) ? __tfaiActivePlan(t) : __tfaiUpdatePlan(e, t);
  const hazardDodge = __tfaiHazardDodge(e, t, input, __tfaiProfile(t));
  if (hazardDodge) {
    return __tfaiDone(e, t, "hazard", "dodge", "new-weapon-area", input, hazardDodge);
  }
  if (!plan) return input;
  if (plan.mode === "loot" && !plan.contest) {
    const lootMove = __tfaiLootMove(e, t, input, plan);
    if (lootMove) return lootMove;
  }
  if (plan.mode === "roam" || plan.mode === "retreat") {
    const roamMove = __tfaiLootMove(e, t, input, plan);
    if (roamMove) return roamMove;
  }
  if (plan.mode === "carry") {
    const carryMove = __tfaiLootMove(e, t, input, plan);
    if (carryMove) return carryMove;
  }
  if (plan.mode === "contain") {
    const containMove = __tfaiLootMove(e, t, input, plan);
    if (containMove) return containMove;
    return input;
  }
  if (plan.mode === "siegeTurret") {
    return __tfaiSiegeTurret(e, t, input, plan);
  }
  if (plan.mode === "upgradeTurret" && utility) {
    const action = plan.sourceKind ?? utility;
    if (
      utility === action &&
      __tfaiGunUpgradeSet.has(action) &&
      action !== "trueDamage"
    ) {
      return __tfaiGunUpgrade(e, t, input, action);
    }
    const target = __tfaiUpgradeCandidate(e, t, action);
    if (target && target.distance > __tfaiProfile(t).upgradeReach + 1) {
      const travel = __tfaiUpgradeTravel(e, t, input, action, target);
      if (travel) return travel;
      return __tfaiDone(
        e,
        t,
        "upgradeTravel",
        "hold",
        "enemy-interrupts-upgrade-approach",
        input,
        { fire: false },
      );
    }
  }
  if (utility && __tfaiSupportUpgradeSet.has(utility)) {
    const upgraded = __tfaiSupportUpgrade(e, t, input, utility);
    if (upgraded) return upgraded;
  }
  if (utility && __tfaiUtilitySet.has(utility)) {
    return __tfaiUtility(e, t, input, utility);
  }
  if (t.utilityQueue.length === 0 && __tfaiAttackSet.has(t.weapon)) {
    if (t.weapon === "turret") return __tfaiTurret(e, t, input);
    if (t.weapon === "firePool") return __tfaiFirePool(e, t, input);
    return __tfaiTrueDamage(e, t, input);
  }
  return input;
}

/* 测试与诊断钩子；不影响正常对局。 */
const __tfaiInspect = Object.freeze({
  version: "2026.12.16-ai-strategy-15",
  applies: (tank) => __tfaiVeteran.has(tank?.aiKind),
  apply: __tfaiApply,
  previewTurret: __tfaiPreviewTurret,
  turretScore: __tfaiTurretSpotScore,
  wallValue: __tfaiWallValue,
  supportUpgrade: __tfaiSupportUpgrade,
  gunUpgrade: __tfaiGunUpgrade,
  upgradeCandidate: __tfaiUpgradeCandidate,
  deployGoal: __tfaiDeployPrimaryGoal,
  developmentCell: __tfaiDevelopmentCell,
  firePoolCommitRange: __tfaiFirePoolCommitRange,
  collectOpportunities: __tfaiCollectOpportunities,
  resourceHead: __tfaiResourceHead,
  planRoute: __tfaiPlanRoute,
  clearance: __tfaiClearance,
  moveAlongPath: __tfaiMoveAlongPath,
  wallStances: __tfaiWallStances,
  bestWallMove: __tfaiBestWallMove,
  updatePlan: __tfaiUpdatePlan,
  activePlan: __tfaiActivePlan,
  profiles: __tfaiProfiles,
  debugEnabled: __tfaiDebugEnabled,
  previewClicks: __tfaiPreviewClicks,
  assessGameState: __tfaiAssessGameState,
  assessLocalCombat: __tfaiAssessLocalCombat,
  containmentTarget: __tfaiContainmentTarget,
});

export { __tfaiInspect as __tankFortAI };
