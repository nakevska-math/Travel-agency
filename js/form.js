// Enquiry form: validation and demo confirmation message
{
const form=document.getElementById('form'),done=document.getElementById('done');
form.addEventListener('submit',e=>{
  e.preventDefault();
  const n=form.elements.name.value.trim(),m=form.elements.email.value.trim();
  if(!n||!/^\S+@\S+\.\S+$/.test(m)){done.style.color='var(--coral)';done.textContent='Please add your name and a valid email address.';return}
  done.style.color='';
  done.textContent=`Thanks, ${n}! This is a demo form, so nothing was sent — on the live site your enquiry would go to the team here.`;
  form.reset();
});
}
