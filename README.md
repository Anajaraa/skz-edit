# Skz| Edit — Portfólio

Landing page em HTML, CSS e JavaScript puros para portfólio de edição de vídeo.

## Estrutura de arquivos

```
portfolioskz/
├── index.html      # estrutura da página (seções)
├── style.css        # estilos (tema escuro + laranja)
├── script.js         # conteúdo dinâmico (portfólio, stats, clientes, redes sociais) e interações
├── icon.png          # foto de perfil/avatar
└── hero-bg.jpg        # imagem de fundo da seção inicial (hero)
```

Não há build nem dependências — basta abrir o `index.html` no navegador (ou usar uma extensão tipo *Live Server*) para visualizar o site.

## Seções da página

1. **Header** — logo, nome e menu de navegação (Início, Trabalhos, Sobre, Contato).
2. **Hero** — imagem de fundo (`hero-bg.jpg`), avatar (`icon.png`), nome e botões de ação.
3. **Trabalhos** — grid com os projetos/edições do portfólio.
4. **Sobre mim** — foto, texto de apresentação e estatísticas (anos de experiência, projetos, criadores atendidos).
5. **Já trabalhei com** — lista de criadores/canais.
6. **Contato** — botões para as redes sociais (X, Instagram, TikTok, YouTube).
7. **Footer** — créditos de desenvolvimento.

Todo o conteúdo dessas seções (exceto o hero e o "sobre mim", que ficam no `index.html`) é gerado a partir de listas no início do arquivo `script.js`, então dá pra atualizar o site sem mexer em HTML.

## Como adicionar vídeos ao portfólio

Abra o `script.js` e edite o array `portfolioItems`, no topo do arquivo:

```js
const portfolioItems = [
  { title: "Projeto 1", category: "Edição Dinâmica", videoUrl: "", cover: "" },
  ...
];
```

Para cada projeto, preencha:

- **`title`** — nome do vídeo/projeto (aparece no card).
- **`category`** — rótulo pequeno acima do título (ex: `"Motion Graphics"`, `"Storytelling"`, `"Short-Form"`).
- **`videoUrl`** — link do vídeo (YouTube, TikTok, etc). Enquanto estiver vazio (`""`), o card aparece como **"Em breve"** e não é clicável.
- **`cover`** — caminho ou URL da imagem de capa do vídeo. Pode deixar vazio (`""`):
  - Se `videoUrl` for um link do **YouTube**, a miniatura oficial do vídeo é usada automaticamente (sem precisar de arquivo de imagem).
  - Caso contrário, o card mostra um ícone de play como placeholder.

Exemplo já preenchido (miniatura automática do YouTube):

```js
{
  title: "Gameplay Edit",
  category: "Edição Dinâmica",
  videoUrl: "https://www.youtube.com/watch?v=XXXXXXX",
  cover: "",
}
```

Se quiser usar uma capa própria em vez da miniatura automática, basta preencher `cover` com o caminho da imagem. Para imagens locais, crie uma pasta (por exemplo `capas/`) dentro de `portfolioskz/`, coloque as imagens lá e referencie o caminho relativo no campo `cover` — esse valor sempre tem prioridade sobre a miniatura automática.

Para adicionar mais projetos, basta copiar um item do array e colar dentro dos colchetes `[ ]`. Não há limite de quantidade — o grid se ajusta automaticamente.

## Como editar outras informações

Ainda no `script.js`:

- **`clientItems`** — nomes exibidos em "Já trabalhei com".
- **`socialLinks`** — links das redes sociais exibidos em "Contato" e no rodapé. Os ícones disponíveis são `"x"`, `"instagram"`, `"tiktok"` e `"youtube"`.

## Trocar imagens

- **`icon.png`** — foto de perfil usada no header, hero e seção "Sobre mim". Basta substituir o arquivo mantendo o mesmo nome (idealmente uma imagem quadrada).
- **`hero-bg.jpg`** — imagem de fundo da seção inicial. Basta substituir o arquivo mantendo o mesmo nome (recomendado: imagem larga, orientação horizontal).

## Publicando o site

Por ser um site 100% estático, pode ser hospedado gratuitamente em serviços como **GitHub Pages**, **Netlify** ou **Vercel** — basta enviar os arquivos desta pasta sem nenhuma configuração extra.
