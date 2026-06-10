// Aguarda o documento carregar completamente
document.addEventListener("DOMContentLoaded", function() {
    
    // Seleciona o botão do WhatsApp
    const btnWhatsapp = document.getElementById("btn-whatsapp");

    // Adiciona um pequeno efeito ou registro ao clicar no botão
    if(btnWhatsapp) {
        btnWhatsapp.addEventListener("click", function() {
            console.log("Um paciente clicou para agendar via WhatsApp!");
            // Aqui futuramente pode ser adicionado um código de rastreio do Facebook ou Google Ads
        });
    }

});