/*
  GOOGLE ADS / ANALYTICS
  Antes de publicar, substitua os identificadores no bloco de configuração de cada HTML.
  Os cliques nos botões WhatsApp já disparam o evento whatsapp_click no dataLayer.
*/
document.querySelectorAll('a[data-whatsapp]').forEach(function(link){
  link.addEventListener('click',function(){
    window.dataLayer=window.dataLayer||[];
    window.dataLayer.push({event:'whatsapp_click',property:document.body.dataset.property||'imovel'});
    if(typeof window.gtag==='function'){
      window.gtag('event','whatsapp_click',{event_category:'engagement',event_label:document.body.dataset.property||'imovel'});
    }
  });
});
