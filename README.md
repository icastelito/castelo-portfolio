# Meu Portfólio Pessoal

Este é meu portfólio pessoal, criado com uma estética inspirada nos anos 2000. Desenvolvi este projeto usando React, TypeScript, Vite e FakeApi.

## Sobre o Projeto

Este portfólio foi pensado para mostrar meus trabalhos e habilidades enquanto remete aos primeiros sites da internet, mas sem perder a funcionalidade e profissionalismo dos dias de hoje. O site funciona bem em qualquer dispositivo, seja no computador, tablet ou celular.

Usei TypeScript para manter o código mais organizado e seguro. Durante o desenvolvimento, utilizei o FakeApi para gerenciar os dados, mas quando o site está no ar, ele usa dados fixos para garantir que tudo funcione mesmo sem servidor.

Também inclui um painel administrativo que uso apenas durante o desenvolvimento para gerenciar o conteúdo, e um sistema de navegação fluido entre as páginas.

## Tecnologias Utilizadas

Para construir este portfólio, escolhi usar React 19 junto com TypeScript e Vite. Para a navegação entre páginas, usei o React Router DOM. O visual foi criado com CSS puro, usando variáveis customizadas para facilitar mudanças futuras. Durante o desenvolvimento, uso o JSON Server com Axios para simular uma API real, e o projeto já foi desenvolvido preparado para ser publicado na Vercel.

## Como Está Organizado

O código está organizado de forma simples e clara. Na pasta "components" ficam os pedaços reutilizáveis do site, como cabeçalho e rodapé. As páginas principais estão em "pages", os hooks customizados em "hooks", os serviços de comunicação com a API em "services", as definições de tipos TypeScript em "types", e os arquivos de imagem e outros recursos em "assets".

```
src/
├── components/          # Partes reutilizáveis do site
├── pages/              # Páginas principais
├── hooks/              # Funcionalidades customizadas
├── services/           # Comunicação com API
├── types/              # Tipos do TypeScript
└── assets/             # Imagens e recursos
```

## Como Rodar o Projeto

Se você quiser testar este projeto localmente, primeiro precisa instalar as dependências com "npm install".

Para rodar com a API de desenvolvimento completa, use "npm run dev:full". Isso vai iniciar tanto o frontend quanto a FakeApi.

Se preferir rodar apenas o frontend, use "npm run dev".

Para fazer uma versão de produção, use "npm run build" seguido de "npm run preview".

## Conteúdo do Site

O portfólio contém informações sobre meus projetos, habilidades técnicas, experiência profissional e dados pessoais para contato. Todos esses dados ficam armazenados em um arquivo chamado "db.json" durante o desenvolvimento.

## Configuração

Durante o desenvolvimento, a API roda localmente na porta 3001, e posso acessar um painel administrativo em "/admin" para gerenciar o conteúdo. Os dados são salvos automaticamente pelo JSON Server.

Quando o site está publicado, ele usa dados fixos para garantir que tudo funcione perfeitamente, e o painel administrativo fica desabilitado por segurança. O formulário de contato também funciona de forma simulada por hora.

## Personalizando o Visual

Se você quiser mudar as cores do site, pode editar as variáveis CSS no arquivo "src/index.css". Lá você encontra as cores principais, secundárias e de destaque que uso em todo o projeto.

Para mudar o conteúdo, durante o desenvolvimento você pode editar o arquivo "db.json" ou usar o painel administrativo. Para mudanças na versão publicada, você precisa atualizar os dados fixos no arquivo "src/hooks/useData.ts".

## Páginas do Site

O portfólio tem cinco páginas principais:

**Home**: A página inicial onde me apresento e mostro alguns projetos em destaque.

**Projetos**: Aqui você encontra todos os meus trabalhos, com opções para filtrar por tipo ou tecnologia.

**Sobre**: Uma página mais pessoal onde falo sobre mim, minhas habilidades e experiência profissional.

**Contato**: Um formulário para entrar em contato comigo, junto com minhas informações de contato.

**Admin**: Um painel especial que só funciona durante o desenvolvimento, onde posso gerenciar todo o conteúdo do site.

## Publicando o Site

Este projeto já está preparado para ser publicado na Vercel, que é minha plataforma recomendada. O processo é bem simples: ou você conecta seu repositório GitHub no painel da Vercel para deploy automático, ou usa o comando "vercel --prod" no terminal.

Se preferir usar outra plataforma, é só rodar "npm run build" e fazer upload da pasta "dist" que será criada.

## Segurança

Pensei na segurança desde o início: o painel administrativo só funciona durante o desenvolvimento, dados sensíveis não ficam expostos na versão final, e o formulário de contato tem validação própria.

## Contribuições

Se você quiser contribuir com melhorias, fico feliz em receber! É só fazer um fork do projeto, criar uma nova branch para sua funcionalidade, fazer os commits necessários, dar push para sua branch e abrir um Pull Request.

## Usando como template

Sinta-se à vontade para usar este projeto como template para seu próprio portfólio! Basta copiar o repositório e seguir as instruções de configuração. Recomendo uma mudança na paleta de cores para dar uma identidade única ao seu portfólio.


## Entre em Contato

Se quiser conversar sobre este projeto ou qualquer outra coisa relacionada a desenvolvimento, você pode me encontrar no GitHub, LinkedIn ou enviar um email. Todos os links estão no próprio portfólio!

Desenvolvido com muito carinho e café.
