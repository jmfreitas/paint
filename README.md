# Pintar

App de pintura simples para crianças, otimizado para toque. HTML/JS puro, sem dependências.

## Publicar no GitHub Pages

1. Crie um repositório (ex.: `pintar`) e envie todos os arquivos desta pasta para a raiz.
2. No repositório: **Settings → Pages → Source: Deploy from a branch → main / (root)**.
3. Em 1–2 minutos o app fica em `https://SEU-USUARIO.github.io/pintar/`.

## Instalar no Android

Abra o link no Chrome → menu ⋮ → **Adicionar à tela inicial** / **Instalar app**.
Abre em tela cheia e funciona offline.

Para a criança não sair do app: ative **Fixação de app** (Configurações → Segurança → Fixação de app).

## Recursos

- Pincel, borracha, balde de tinta, carimbos (emoji), 3 tamanhos, 12 cores
- Desfazer (até 10 passos)
- Apagar tudo exige segurar o botão ~1 s
- Salvar/compartilhar como PNG
- Desenho salvo automaticamente no aparelho
- Ignora segundo dedo e toques muito largos (palma)

## Atualizar

Ao alterar arquivos, mude `CACHE = 'pintar-v1'` em `sw.js` para `v2`, `v3`… para o celular pegar a versão nova.
