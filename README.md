# React

Para criar um projeto utilize `npm create vite@latest`

## Estrutura do projeto

meu-projeto/

├─ public/              # Arquivos estáticos servidos diretamente

│  └─ favicon.ico       # Exemplo de favicon

│  └─ logo.svg          # Exemplo de imagem acessível por URL

├─ src/                 # Código-fonte da aplicação

│  ├─ assets/           # Imagens, ícones, fontes importados no código

│  │  └─ react.svg

│  ├─ App.tsx           # Componente principal da aplicação

│  ├─ main.tsx          # Ponto de entrada, renderiza <App />

│  └─ index.css         # Estilos globais

├─ index.html           # é o arquivo base que o Vite serve e injeta seu app.

├─ .gitignore           # Arquivos/pastas ignorados pelo Git (node_modules, dist)

├─ package.json         # Lista dependências e scripts (npm run dev, build, preview)

├─ vite.config.js       # Configuração do Vite (plugins, paths, etc.)

├─ README.md            # Documentação inicial

└─ node_modules/        # Dependências instaladas


Ou seja, o main.tsx conecta o HTML com o React. Tudo que você escreve dentro de App.tsx aparece dentro do <div id="root"> do index.html