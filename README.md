Acesse agora: https://projetos-professor-esmael.github.io/Gerador-de-Atividades-Pedagogicas/
# Gerador de Atividades Pedagógicas

Plataforma gratuita para criar atividades pedagógicas em PDF: caça-palavras, cruzadinha, bingo, associação, memória, quiz, palavras embaralhadas, criptograma e desenhos para colorir. Inclui prévia, exemplos prontos, cabeçalho de identificação e gabarito quando aplicável. Compatível com GitHub Pages.

O site roda no navegador, sem cadastro ou servidor. Os dados das atividades ficam salvos localmente no navegador; depois do primeiro carregamento, os recursos disponíveis podem funcionar offline.

## Recursos

- Até 60 palavras, separadas por espaço, vírgula ou nova linha, com remoção de duplicadas.
- Níveis: **Fácil** (horizontal e vertical), **Médio** (inclui diagonal) e **Difícil** (inclui reverso).
- Grade retangular que ocupa toda a folha A4 (mais colunas dos lados e menos espaço em branco), com letras de tamanho fixo. Se as palavras não couberem, as letras diminuem em passos até caber.
- Campos de **Instituição**, **Professor(a)** e **Tema**, impressos no cabeçalho do PDF (salvos apenas no navegador).
- Prévia jogável na tela (toque nas letras para marcar) e botão para mostrar as respostas.
- PDF com cabeçalho, lista de palavras em colunas, grade e página de gabarito, com rodapé indicando o site gerador.
- Desenhos para colorir em arte vetorial (mandala, flor, estrela, coração, notas musicais e microfone), exportáveis em PDF ou PNG.
- Responsivo, com tema claro e escuro automáticos, foco visível no teclado e respeito a `prefers-reduced-motion`.
- PWA: funciona offline depois do primeiro acesso.

## Cruzadinha

Página `cruzadinha.html`, com o mesmo cabeçalho (escola, professor, tema) e rodapé do caça-palavras.

- Entrada: uma palavra por linha no formato `PALAVRA: dica` (dica opcional; sem dica a folha mostra só o número e a quantidade de letras). Até 30 palavras de até 25 letras. Acentos saem da grade.
- O gerador monta centenas de layouts em cerca de 1 segundo e escolhe o que encaixa mais palavras e permite as maiores casas na folha A4, considerando também o espaço que as dicas ocupam.
- PDF: grade numerada, dicas em duas colunas (horizontais e verticais, com a quantidade de letras) e gabarito na página 2. Casas de 5 a 10 mm; a fonte das dicas diminui de 11 pt até 7,5 pt só quando a lista é grande.
- Palavras sem cruzamento possível são listadas na tela; **Embaralhar de novo** tenta outro arranjo.
- Ajustes em `CZ` (`js/cruzadinha.js`): tamanho máximo/mínimo da casa, fontes das dicas e margens.

## Novas atividades

A página `atividades.html` gera bingo, associação, memória, quiz, palavras embaralhadas e criptograma. Cada atividade guarda seu próprio rascunho de lista no navegador. Foram adicionadas dez paletas pastel (cinco claras e cinco escuras).

## Estrutura

```
index.html            página e tutorial
css/style.css         estilos
js/common.js          cabeçalho/rodapé do PDF e utilitários compartilhados
js/app.js             caça-palavras, PDF e desenhos
js/cruzadinha.js      gerador de cruzadinha e PDF
cruzadinha.html       página da cruzadinha
vendor/               jsPDF (MIT), incluído para funcionar offline
sw.js, manifest.*     PWA
.nojekyll             evita processamento do Jekyll
```

## Rodar localmente

Abra o `index.html` direto no navegador ou, para testar o PWA, sirva a pasta:

```bash
python3 -m http.server 8000
```

Acesse http://localhost:8000.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (por exemplo `caca-palavras`).
2. Envie o conteúdo desta pasta para a branch `main`:
   ```bash
   git init && git add . && git commit -m "Primeira versão"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/caca-palavras.git
   git push -u origin main
   ```
3. No repositório, abra **Settings > Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**, branch `main` e pasta `/ (root)`, e clique em **Save**.
5. Em um ou dois minutos o site estará em `https://SEU-USUARIO.github.io/caca-palavras/`.

## Tutorial de uso

1. Digite as palavras (ou clique em **Usar exemplo**).
2. Escolha o nível de dificuldade.
3. Clique em **Gerar caça-palavras**, confira a grade e baixe o PDF.
4. Para pintar, escolha um tema e clique em **Gerar desenho para colorir**; baixe em PDF ou PNG.

## Personalização

- **Cores e fontes:** variáveis no início de `css/style.css`.
- **Novo tema de desenho:** adicione uma função em `THEMES` no `js/app.js` que devolva elementos SVG em um quadro de 100 x 100, e uma opção no `<select id="tema">`.
- **Limite de palavras:** constante `MAX` em `js/app.js`.
- **Atualizar o cache offline:** altere `C = 'cp-v3'` em `sw.js` a cada nova versão.

## Solução de problemas

- **Site antigo após atualizar:** troque a versão do cache no `sw.js` ou recarregue com Ctrl+Shift+R.
- **Letras com acento fora do PDF:** desmarque *Manter acentos na grade* em Opções avançadas.
- **Palavra longa demais ou muitas palavras:** as letras diminuem automaticamente; se ainda assim não couber, o site pede para reduzir a lista.
- **Tamanho das letras:** `PG.CELLS` em `js/app.js` (o primeiro valor é o padrão, 6,75 mm de célula e letras de 12 pt).

## Licença

Código sob licença MIT. O jsPDF é distribuído sob licença MIT pelos seus autores.


## Atividades independentes

Além do caça-palavras e da cruzadinha, cada formato possui sua própria página: `bingo.html`, `associacao.html`, `memoria.html`, `quiz.html`, `embaralhadas.html` e `criptograma.html`. Cada página tem modelos editáveis, opções próprias, prévia e exportação em PDF A4 com cabeçalho e gabarito.

Os dados de identificação (escola, professor e tema) e o rascunho de cada lista ficam no armazenamento local do navegador, sem compartilhamento entre atividades. A aparência oferece 15 paletas, incluindo temas claros, escuros e as opções Preto clássico, Rústico, Branco puro, Lilás e Rosa-choque.


## Atualização da interface e recursos pedagógicos (2026)

- Bingo com impressão A4 horizontal e cartelas em largura integral.
- Associação com colunas alinhadas à prévia.
- Quiz, palavras embaralhadas e criptograma em duas colunas no PDF, com divisórias.
- Cinco conjuntos de exemplos por modalidade, incluindo caça-palavras e cruzadinha.
- Campo de apoio para copiar uma instrução de IA e colar listas no formato `PALAVRA: definição ou dica`.
- Assistente pedagógico local com orientação e extração sugerida de conceitos de arquivos TXT, PDF e DOCX. A extração deve ser revisada pelo professor.
- Interface responsiva, navegação com destaque da atividade atual e temas visuais.
- Páginas de direitos autorais e privacidade.

O assistente utiliza bibliotecas carregadas sob demanda por CDN para interpretar PDF e DOCX. O conteúdo do documento é processado no navegador; a aplicação não implementa envio automático do arquivo a um servidor próprio.


## Atualização — novembro de 2026

- Seletor de temas em grade visual de paletas, com amostras de cor e nome no centro.
- Modelos ampliados: 10 bancos por atividade para associação, bingo, memória, quiz, palavras embaralhadas e criptograma; bancos ampliados também para caça-palavras e cruzadinha.
- Atividade nova **Estudo de caso**, com situação-problema, questão norteadora, resposta discursiva e exportação PDF A4.
- Atividade nova **Jogo dos 7 erros**, com duas imagens comparativas, registro de respostas e PDF A4.
- Seletor de temas recolhível (grade 5x3), rodapé institucional, atalho com IA compacto, Jogo dos 7 erros com 10 modelos ilustrados e acessibilidade WCAG 2.1 AA.
- Rodapés sem o link “Abrir gerador”; crédito clicável para o GitHub do Professor Esmael.
- Compatível com hospedagem estática no GitHub Pages; não exige servidor ou banco de dados.


## Formulário de sugestões

A página `sugestoes.html` incorpora o Google Forms de sugestões por `<iframe>` e é linkada no rodapé de todas as páginas ("Enviar sugestão"). Para trocar o formulário, edite o `src` do iframe em `sugestoes.html` (mantenha `?embedded=true`). O formulário exige internet; sem conexão, o site funciona normalmente e a página mostra o link para abrir o formulário em outra aba.

### Aviso de sugestão após gerar PDF

`js/feedback.js` abre uma janela de sugestões logo depois de qualquer PDF (chamada `window.askFeedback()` após cada `d.save`). Ela usa as cores do tema ativo. O usuário pode fechar ("Agora não"), parar os avisos ("Não mostrar este aviso novamente") e, depois de enviar, o aviso não volta.

**Configuração para o formulário próprio (com o tema do site):** o Google não deixa estilizar o formulário incorporado, então o site envia as respostas direto ao Google Forms. Isso precisa dos números dos campos (`entry.N`):

1. No Google Forms, menu ⋮ > *Obter link pré-preenchido*.
2. Preencha **Nome** com `nome`, **E-mail** com `email` e **Sugestões de melhorias** com `sugestao`. Clique em *Obter link* e copie.
3. Cole o link em `PREFILL_LINK` no início de `js/feedback.js`.

Sem essa configuração, a janela mostra o formulário incorporado do Google (fundo branco, sem tema). Se renomear ou recriar perguntas no formulário, refaça os passos.
