function doPost(e) {
  try {
    const dados = e.parameter;
    const timestamp = new Date();

    // Bloqueia bots com honeypot
    if (dados.honeypot !== "") {
      return ContentService.createTextOutput("Robô detectado!");
    }

    // Proteção contra replay attacks (tempo máximo: 5 minutos)
    const tempoDecorrido = (new Date() - new Date(dados.timestamp)) / 1000;
    if (tempoDecorrido > 300) { 
      return ContentService.createTextOutput("Formulário expirado");
    }

    const corpoEmail = `
      Nova mensagem do site:
      
      Nome: ${dados.nome}
      Email: ${dados.email}
      Telefone: ${dados.telefone}
      Mensagem: ${dados.mensagem}
      
      Enviado em: ${timestamp.toLocaleString()}
    `;

    MailApp.sendEmail({
      to: "tayson.silva99@gmail.com", 
      subject: `Nova mensagem de ${dados.nome.substr(0, 20)}`,
      body: corpoEmail
    });

    // Resposta JSON para o frontend
    const resposta = ContentService.createTextOutput(JSON.stringify({ status: "success" }));
    resposta.setMimeType(ContentService.MimeType.JSON);
    
    // Permite CORS para evitar bloqueios no navegador
    resposta.setHeaders({
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST",
      "Access-Control-Allow-Headers": "Content-Type"
    });

    return resposta;

  } catch (error) {
    console.error(error);

    const erroResposta = ContentService.createTextOutput(JSON.stringify({ status: "error", message: error.message }));
    erroResposta.setMimeType(ContentService.MimeType.JSON);

    erroResposta.setHeaders({
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST",
      "Access-Control-Allow-Headers": "Content-Type"
    });

    return erroResposta;
  }
}
