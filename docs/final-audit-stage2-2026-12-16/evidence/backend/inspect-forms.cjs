const {readFileSync}=require('node:fs');
const {join,resolve}=require('node:path');
const {parseHTML}=require('linkedom');
const release=resolve(process.env.REGISTRATION_QA_RELEASE||'.');
const expected=['course','site','schedule','parent','phone','email','consent','rules','website'];
const paths=['inscriere-cursuri-pro-erudio','inscriere-cursuri-pentru-copii-si-adolescenti'];
const rows=paths.map(path=>{
  const doc=parseHTML(readFileSync(join(release,'dist',path,'index.html'),'utf8')).document;
  const form=doc.querySelector('form.course-registration-form');
  const fields=[...form.querySelectorAll('input,select')].map(e=>e.getAttribute('name'));
  const api=form.getAttribute('action');
  const button=form.querySelector('button[type=submit]');
  const notice=form.querySelector('noscript');
  const fallback=notice?.innerHTML||'';
  return {path,api,method:form.getAttribute('method'),encType:form.getAttribute('enctype')||'application/x-www-form-urlencoded',
    actualHeading:form.querySelector('.registration-welcome')?.firstElementChild?.localName,fields,
    normalContract:api==='/api/registration.php'&&form.getAttribute('method')==='post'&&fields.join('|')===expected.join('|'),
    ssrSubmitDisabled:button.hasAttribute('disabled'),hasNoscriptContact:fallback.includes('/contact/'),
    noJsFallback:button.hasAttribute('disabled')&&fallback.includes('/contact/')?'PASS':'FAIL'};
});
console.log(JSON.stringify({normalContract:rows.every(r=>r.normalContract)?'PASS':'FAIL',noJsFallback:rows.every(r=>r.noJsFallback==='PASS')?'PASS':'FAIL',rows},null,2));
