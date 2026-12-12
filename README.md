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
- 📷 Câmara → contornos: mostra a câmara por cima do desenho (ténue); ao tirar a foto, desenha os contornos
  numa camada própria, por cima da pintura (como num livro de colorir). ➖/➕ ajustam a quantidade de linhas,
  ✅ aceita, 🔁 tira outra. Tudo é processado no aparelho; a foto não é enviada nem guardada.
  O balde usa os contornos como limite e fecha pequenas falhas nas linhas.
- Stickers: tocar outra vez no mesmo sticker roda-o 90°; depois de 4 voltas fica espelhado (e continua a rodar).
  Ao sair dos stickers, todos voltam à forma original
- Borracha com 3 modos (toca outra vez na 🧽): apaga tudo, só a pintura (🎨) ou só os contornos (✏️)
- Balde de tinta, carimbos (emoji), 3 tamanhos, 12 cores
- Desfazer (até 10 passos)
- Apagar tudo (pintura e contornos) exige manter o botão premido ~1 s
- Guardar/partilhar como PNG
- Desenho, contornos e preferências gravados automaticamente no aparelho (IndexedDB)
- Ignora o segundo dedo e toques muito largos (palma); com caneta stylus, a pressão altera a espessura

## Atualizar

1. A cada alteração, muda **`APP_VERSION`** no início do script em `index.html` (ex.: `1.7.0` → `1.7.1`). É o único sítio.
2. Faz commit e push. O GitHub Pages publica em 1–2 minutos.
3. No telemóvel, a app deteta a nova versão quando abre ou quando volta a ficar visível:
   - se ainda não desenhaste nada desde que abriste, atualiza sozinha;
   - se já desenhaste, aparece em cima **"✨ Nova versão — toca para atualizar"**. O desenho é guardado e volta depois.

**Toque longo no 💾** abre os detalhes: versão, se funciona sem internet, link do repositório,
**Procurar atualização** e **Forçar atualização** (limpa a cache da app e recarrega; o desenho mantém-se).
