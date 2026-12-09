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

- 7 apontadores: caneta de feltro, caneta, lápis, lápis de cera, marcador, aguarela, spray
  (toca no primeiro botão para abrir o painel; cada opção mostra uma amostra do traço)
- Misturar cores (botão azul/amarelo no painel): liga/desliga para todos os apontadores e para o balde.
  Ligado, azul + amarelo = verde, como tinta a sério (modelo Kubelka-Munk simplificado)
- Borracha, balde de tinta, carimbos (emoji), 3 tamanhos, 12 cores
- Desfazer (até 10 passos)
- Apagar tudo exige manter o botão premido ~1 s
- Guardar/partilhar como PNG
- Desenho e preferências gravados automaticamente no aparelho
- Ignora o segundo dedo e toques muito largos (palma); com caneta stylus, a pressão altera a espessura

## Atualizar

Ao alterar arquivos, mude `CACHE = 'pintar-v1'` em `sw.js` para `v2`, `v3`… para o celular pegar a versão nova.
