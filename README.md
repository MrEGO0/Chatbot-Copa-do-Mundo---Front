# Mundial AI — Frontend

Interface estática em HTML, CSS e JavaScript. Sem frameworks. Histórico local no navegador; Nova conversa limpa o histórico. Markdown é convertido por Marked e sanitizado por DOMPurify, carregados via CDN; sem CDN, a resposta aparece como texto simples.

## Local
Com o backend rodando na porta 8000, execute neste diretório `python -m http.server 5500` e abra http://localhost:5500. A constante API_URL no início de js/script.js aponta para localhost:8000.

## Publicação
Crie um repositório vazio copa-do-mundo-frontend. Ajuste API_URL para a URL HTTPS real do Render, sem barra final. Execute `git init`, `git add .`, `git commit -m "Initial frontend"`, `git branch -M main`, `git remote add origin URL_DO_SEU_REPOSITORIO`, `git push -u origin main`. No GitHub, Settings > Pages > Deploy from a branch > main > / (root) > Save. Copie a origem do site e configure ALLOWED_ORIGINS no Render (sem caminho do repositório). Netlify ou Render Static Sites: conecte o repositório, sem build, diretório de publicação raiz. Nunca coloque chaves no JavaScript.

## Validação
Abra a página publicada, confira API online, clique nas seis sugestões, teste Enter e Shift+Enter, copiar resposta, recarregar a página, Nova conversa, desconectar o backend e tentar novamente. Use as ferramentas do navegador para testar 375px e desktop. Teste Markdown com tabela, lista e conteúdo HTML malicioso: scripts, imagens e atributos não devem ser renderizados. Verifique console e rede para falhas de CORS. Os testes visuais e de produção ainda precisam ser executados.

## Visual 2.0
Cenário de estádio e ícones SVG locais, menu móvel com Escape e overlay, cards temáticos e suporte a movimento reduzido. API e histórico preservados. Testar visualmente em 375px e desktop.
