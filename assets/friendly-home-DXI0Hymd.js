import{c as u,r as d}from"./index-Ujko24yd.js";/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=u("MessageSquare",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]]);function v(o){const s=d.useRef(null);return d.useEffect(()=>{const i=s.current,t=window.matchMedia("(prefers-reduced-motion: reduce)");if(!i||t.matches||!("IntersectionObserver"in window))return;const c=i.querySelectorAll(o),r=()=>c.forEach(e=>e.removeAttribute("data-friendly-reveal")),n=new IntersectionObserver(e=>{e.forEach(a=>{a.isIntersecting&&(a.target.setAttribute("data-friendly-reveal","visible"),n.unobserve(a.target))})},{threshold:.01});return c.forEach(e=>{e.getBoundingClientRect().top>window.innerHeight&&(e.setAttribute("data-friendly-reveal","waiting"),n.observe(e))}),t.addEventListener("change",r),()=>{n.disconnect(),r(),t.removeEventListener("change",r)}},[o]),s}export{f as M,v as u};
