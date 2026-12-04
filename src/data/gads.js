// Google Ads tag + conversions restored from the old WordPress site (ITRS 2026-12-04).
// Same account AW-11157636862 and the same conversion labels the old site fired.
export const GADS_ID = 'AW-11157636862';
export const GADS_QUOTE = 'AW-11157636862/h4m9CIW9_MAZEP6NsMgp'; // quote form confirmed sent (old Gravity Forms confirmation)
export const GADS_CONTACT = 'AW-11157636862/s204CNGLkYIaEP6NsMgp'; // old Divi contact form 'Thanks for contacting us' (no contact form on the new site)
export const GADS_PHONE = 'AW-11157636862/TaPQCKvc9u0YEP6NsMgp'; // tel: link click, enhanced conversion with hashed phone

// Head snippet: gtag loader + config + tel: click conversion (same logic as the old site, E.164 fixed for +1 hrefs).
export const gadsHead = `<script async src="https://www.googletagmanager.com/gtag/js?id=${GADS_ID}"></script>`
  + `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GADS_ID}');`
  + `document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href^="tel:"]');if(!a)return;`
  + `var d=a.getAttribute('href').replace(/\\D/g,'');var p=d.length===11&&d.charAt(0)==='1'?'+'+d:'+1'+d;`
  + `var send=function(h){gtag('event','conversion',h?{send_to:'${GADS_PHONE}',user_data:{phone_number:h}}:{send_to:'${GADS_PHONE}'});};`
  + `try{crypto.subtle.digest('SHA-256',new TextEncoder().encode(p)).then(function(b){send(Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,'0');}).join(''));},function(){send();});}catch(_){send();}});</script>`;

// Fired only on the quote handler's real success page (mail accepted by Graph), never on click or honeypot.
export const gadsQuoteConversion = `<script>gtag('event','conversion',{send_to:'${GADS_QUOTE}'});</script>`;
