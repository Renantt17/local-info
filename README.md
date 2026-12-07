# Clima & Sol

Aplicação web de previsão meteorológica baseada na localização atual do usuário, desenvolvida inicialmente com HTML, CSS e JavaScript e posteriormente migrada para React.

## Aplicação

O Clima & Sol permite consultar as condições meteorológicas da região do usuário, apresentando temperatura, sensação térmica, umidade, velocidade do vento, previsão para os próximos dias e horários do nascer e pôr do sol.

**Acesse:** https://renantt17.github.io/local-info/

## Funcionalidades

- Identificação da localização atual do usuário.
- Consulta das condições meteorológicas.
- Previsão do tempo para os próximos 5 dias.
- Exibição dos horários do nascer e pôr do sol.
- Ícones representativos das condições climáticas.
- Tema visual dinâmico conforme o período do dia.
- Armazenamento da última consulta com LocalStorage.
- Interface responsiva.

## Tecnologias

- React
- JavaScript
- JSX
- Vite
- HTML5
- CSS3
- Geolocation API
- Fetch API
- LocalStorage

## Organização do projeto

- `src/components/`: componentes da interface.
- `src/App.jsx`: componente principal, estados e lógica da aplicação.
- `src/main.jsx`: ponto de entrada do React.
- `css/style.css`: estilos da aplicação.
- `js/scripts.js`: implementação original em JavaScript puro.

## Conceitos React utilizados

- Componentização.
- Props para comunicação entre componentes.
- `useState` para gerenciamento de estado.
- `useEffect` para efeitos e atualização do tema.
- Renderização condicional.
- Renderização de listas com `map`.
- Consumo de APIs com `fetch` e `async/await`.

## APIs utilizadas

- Open-Meteo: consulta de dados meteorológicos e previsão do tempo.
- BigDataCloud: identificação da localização a partir das coordenadas geográficas.

## Execução local

1. Clone o repositório.
2. Acesse a pasta do projeto.
3. Instale as dependências:

   `npm install`

4. Inicie o servidor:

   `npm run dev`

5. Acesse o endereço apresentado pelo Vite.

## Build de produção

Para gerar a versão de produção:

`npm run build`

## Publicação

A aplicação é publicada no GitHub Pages por meio do GitHub Actions, utilizando a branch `react`.

## Apresentação

**Vídeo:**https://youtu.be/xx4fTHK7fvY
