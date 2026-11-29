/* =========================================================
   PREÇOS E TEXTOS POR REGIÃO — edite só este arquivo
   Usado por /en-us/ e /en-gb/. O HTML de cada página traz os
   mesmos valores como texto de reserva (para quem abre sem JS e
   para o Google); ao mudar um preço aqui, troque também o
   <meta name="description"> da página correspondente.
   ========================================================= */
window.ROMANNO_REGIONS = {
  us: {
    code: "US",
    locale: "en-US",
    prices: {
      build: "US$699",       // criação do site, pagamento único
      care: "US$149",        // Website Care, por mês
      carePlus: "US$199"     // Website Care Plus, por mês
    },
    form: {
      required: "Please fill in this field.",
      email: "Please enter a valid email address, like name@company.com.",
      url: "Please enter a web address, like yourcompany.com.",
      fixErrors: "Please check the highlighted fields.",
      sending: "Sending…",
      send: "Send my website quote request",
      failed: "We couldn't send your request. Please try again, or email us at ",
      doneTitle: "Thanks, your request was sent.",
      doneText: "We'll reply by email with questions or a quote for your website. Your reference is "
    }
  },
  gb: {
    code: "GB",
    locale: "en-GB",
    prices: {
      build: "£549",         // criação do site, pagamento único
      care: "£119",          // Website Care, por mês
      carePlus: "£159"       // Website Care Plus, por mês
    },
    form: {
      required: "Please fill in this field.",
      email: "Please enter a valid email address, like name@company.co.uk.",
      url: "Please enter a web address, like yourcompany.co.uk.",
      fixErrors: "Please check the highlighted fields.",
      sending: "Sending…",
      send: "Send my website quote request",
      failed: "We couldn't send your enquiry. Please try again, or email us at ",
      doneTitle: "Thank you, your enquiry has been sent.",
      doneText: "We'll reply by email with any questions or a quote for your website. Your reference is "
    }
  }
};
