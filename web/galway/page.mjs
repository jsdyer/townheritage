for(const button of document.querySelectorAll('button')){
 button.addEventListener('click',async()=>{
  const field=button.parentElement.querySelector('textarea'),status=button.nextElementSibling;
  try{await navigator.clipboard.writeText(field.value);status.textContent='Copied';}
  catch{field.focus();field.select();status.textContent='Text selected. Use Copy on your device.';}
 });
}