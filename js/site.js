(function(){var t=document.getElementById('tg'),n=document.getElementById('nv');t.onclick=function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o)};
var f=document.getElementById('ef');if(!f)return;var st=document.getElementById('fs');function er(i,m){document.getElementById(i.id+'-e').textContent=m;i.setAttribute('aria-invalid',m?'true':'false');return !m}
f.addEventListener('submit',function(e){e.preventDefault();var ok=true,d=f.elements,v;ok=er(d.name,d.name.value.trim()?'':'Please enter your name.')&&ok;
v=d.phone.value.replace(/[\s-]/g,'');ok=er(d.phone,/^(\+91|0)?[6-9][0-9]{9}$/.test(v)?'':'Enter a valid 10-digit mobile number.')&&ok;
v=d.email.value.trim();ok=er(d.email,!v||/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)?'':'Enter a valid email address.')&&ok;
ok=er(d.message,d.message.value.trim()?'':'Please describe your requirement.')&&ok;
if(!ok){st.className='bad';st.textContent='Please correct the highlighted fields.';return}
var m='Enquiry for Crystal Cabins\nName: '+d.name.value.trim()+'\nPhone: '+d.phone.value.trim()+'\nEmail: '+(d.email.value.trim()||'-')+'\nCabin type: '+d.product.value+'\nCity/State: '+(d.city.value.trim()||'-')+'\nRequirement: '+d.message.value.trim();
st.className='ok';st.textContent='Thank you. WhatsApp is opening so you can send your enquiry. You can also call 7715039900.';window.open('https://wa.me/917715039900?text='+encodeURIComponent(m),'_blank','noopener')})})();