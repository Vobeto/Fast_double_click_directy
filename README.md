# Fast_double_click_directy
Desafio "Fast Double Click" de avaliação técnica - Directy

Objetivo do desafio

O desafio é composto por duas paginas, uma pagina principal e uma pagina de históricos e registros salvos.

Na pagina principal, temos um botao com o texto INICIAR, quando clicamos nesse botao o tempo irá comecar a contar, e seu texto irá mudar para PARAR, quando clicamos em PARAR, o tempo é finalizado e mostrado na tela o tempo de intervalo entre um clique e outro, além de salvar na pagina de histórico

Na página de histórico temos ao final da página todos os registros dos cliques, contendo o intervalo, dia e hora exata em que o registro foi feito, e temos outros 3 botões que nos fornecem a opcao de limpar filtros, filtrarmos por ordem decrescente, filtrarmos por ordem crescente, alem de filtrar pelo horario e tambem filtrar pelo menor e maior intervalo, contendo sempre a opcao de buscar registos de acordo com o intervalo de datas que o proprio usuario desejar

Instalacao e funcionamento

Neste projeto temos que INSTALAR: node.js 18, npm 9 (já vem ao instalar o node)

Passo 1: Instalar e rodar backend
  Baixar os arquivos do projeto
  Abrir um TERMINAL e acessar a pasta do backend e instalar dependencias de projetos node usando os comandos
    cd backend
    npm install
  Após instalações, deve-se executar o seguinte comando no mesmo terminal para iniciar o backend
    node server.js
  Esse comando vai inicializar o nosso backend 
  LEMBRE-SE DE SEMPRE DEIXAR ESSE TERMINAL ABERTO E RODANDO
  Se tudo estiver certo, no terminal irá aparecer a mensagem 'Backend rodando em http://localhost:3001'

Passo 2: Instalar e rodar o frontend
  Abrir um SEGUNDO TERMINAL e navegar a até a pasta do frontend com o seguinte comando
    cd frontend
  Ao acessar a pasta do frontend, deve-se instalar as dependencias para rodar o frontend do projeto
    npm install
  Após instalar as dependencias, basta rodar o frontend com o comando
    npm start
  A pagina da web irá abrir automaticamente na url http://localhost:3000

O BACKEND DEVE SER INICIALIZADO ANTES DO FRONTEND, CASO CONTRÁRIO, PODE OCORRER DE NÃO SALVAR REGISTROS
LEMBRE-SE DE SEMPRE DEIXAR OS DOIS TERMINAIS RODANDO (BACKEND E FRONTEND)
  
