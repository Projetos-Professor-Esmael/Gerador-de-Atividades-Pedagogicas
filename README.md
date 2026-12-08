Acesse aqui: https://projetos-professor-esmael.github.io/Gerador-de-Atividades-Pedagogicas/

# Educa: Gerador de Atividades Pedagógicas

Aplicação web que gera atividades prontas para imprimir em **PDF A4**, com folha do aluno e página de gabarito. Tudo roda no navegador: não há servidor, cadastro ou envio de dados.

Projeto do Professor Esmael.

## O que a ferramenta faz

O professor escolhe a atividade, digita (ou usa um exemplo) o conteúdo, ajusta as opções e vê a prévia em tempo real. O botão "Imprimir / Salvar em PDF" exporta cada folha da prévia como uma página A4.

### As 27 atividades

#### Atividades Gerais (18)

| Atividade | Como digitar o conteúdo |
|---|---|
| Caça-palavras | `PALAVRA: dica` por linha, ou palavras separadas por vírgula |
| Cruzadinha | `PALAVRA: dica` por linha (de 5 a 20 palavras) |
| Bingo | termos separados por vírgula ou um por linha |
| Associação | `Coluna A : Coluna B` por linha |
| Memória | `Carta 1 : Carta 2` por linha |
| Quiz | enunciado, alternativas `A) B) C) D)` e `*` na correta |
| Embaralhadas | `PALAVRA: dica` por linha |
| Criptograma | uma frase por linha (até 6) |
| Estudo de caso | texto, linha `PERGUNTAS` e uma pergunta por linha (`Pergunta \| resposta esperada`) |
| Colorir | legenda opcional; o desenho vem das opções |
| Verdadeiro ou falso | `Afirmação \| V` ou `Afirmação \| F \| correção` |
| Lacunas | frases com a palavra escondida entre colchetes: `O [Sol] é uma estrela.` |
| Sequência | título na primeira linha, passos na ordem certa abaixo; linha em branco separa sequências |
| Matemática | só um título opcional; as contas são sorteadas (adição, subtração, multiplicação, divisão ou mistas) |
| Labirinto | mensagem opcional; o labirinto é gerado e o gabarito mostra o caminho |
| Sudoku infantil | opcional; escolha grades **4x4** ou **6x6** (com números ou ícones) e nível de dificuldade |
| Tabuada | informe o multiplicador (ou intervalo) para gerar a tabela completa, para preencher ou mista |
| Caligrafia | letras, sílabas, palavras ou frases por linha para gerar pautas com tracejado pontilhado |

#### Atividades Adaptadas - TEA (9)

Projetadas com comunicação objetiva, baixo ruído visual, previsibilidade e ícones de apoio integrados, divididas por etapa escolar:

| Nível | Atividade | Como digitar o conteúdo |
|---|---|---|
| **Fund. I** | **Rotina Visual** (novo) | `Etapa : ícone` por linha (ex: `Escovar : escova`) |
| **Fund. I** | **Emoções e Expressões** (novo) | `Situação \| Emoção` por linha (ex: `Ganhei um abraço \| Feliz`) |
| **Fund. I** | **Sombra e Objeto** (novo) | `Objeto : ícone` por linha (ex: `Maçã : maca`) |
| **Fund. II** | **Mapa Mental Visual** (novo) | tema na 1ª linha; abaixo, `Ramo : palavra-chave : ícone` por linha |
| **Fund. II** | **Situação Social** (novo) | `Contexto \| Ação esperada \| Ação inadequada` por linha |
| **Fund. II** | **Passo a Passo** (novo) | `Número. Verbo curto : ícone` por linha (ex: `1. Separar : frasco`) |
| **Médio** | **Roteiro de Estudo** (novo) | `Tempo \| Ação : ícone` por linha (ex: `20 min \| Ler : livro`) |
| **Médio** | **Causa e Efeito** (novo) | `Causa : ícone -> Efeito : ícone` por linha |
| **Médio** | **Planejamento Diário** (novo) | `Turno \| Tarefa : ícone` por linha (ex: `Manhã \| Agenda : calendario`) |

### Cabeçalho e Planejamento Pedagógico (BNCC)

Todas as atividades aceitam gabarito, o botão **Embaralhar** (que gera uma nova versão com o mesmo conteúdo) e um cabeçalho completo composto por:

* **Identificação padrão:** Instituição, professor, disciplina, tema, nome do aluno, turma e data.
* **Metadados pedagógicos opcionais:** Campos para **Habilidade** (ex: código BNCC), **Objeto de Conhecimento** e **Expectativa de Aprendizagem**. Esses campos possuem **renderização condicional**: só aparecem impressos no cabeçalho do PDF se forem preenchidos; caso fiquem em branco, são omitidos automaticamente para manter a folha limpa.

### Lote e compartilhamento

* **Exportação em lote (Caderno de Atividades):** Adicione várias atividades diferentes a uma fila de impressão e gere um único arquivo PDF A4 sequencial, com numeração de páginas e gabaritos agrupados ao final.
* **Compartilhamento por link:** O botão **Compartilhar** codifica a atividade, o conteúdo, os metadados pedagógicos e as opções escolhidas diretamente nos parâmetros da URL. Ao abrir o link, a atividade é carregada pronta para imprimir, sem depender de servidor ou banco de dados.

### Exemplos

* **Temas gerais:** Há **9 temas de exemplo** (Natureza, Animais, Escola, Alimentos, Universo, Corpo humano, Brasil, Matemática e Profissões) para as atividades regulares. Cada clique em **Usar exemplo** gira o conteúdo do tema escolhido, entregando novas seleções de palavras, perguntas, afirmações, frases e sequências.
* **Exemplos curriculares (TEA):** Cada uma das 9 atividades adaptadas conta com **pelo menos 1 exemplo pronto das principais disciplinas do seu respectivo nível escolar** (como Alfabetização, Matemática, Ciências, História, Geografia, Biologia, Física, Química e Sociologia), permitindo que o professor aplique conteúdos curriculares reais em um clique.

## Como usar

1. Baixe ou clone o repositório.
2. Abra o `index.html` no navegador (duplo clique funciona; não precisa de servidor).
3. Escolha a atividade (ou filtre pelo modo adaptado TEA), preencha o conteúdo ou clique em **Usar exemplo** e confira a prévia.
4. Preencha o cabeçalho e, se desejar, inclua **Habilidade**, **Objeto de Conhecimento** e **Expectativa de Aprendizagem** para exibi-los no topo da folha.
5. Opcionalmente, adicione a atividade ao **Lote** para montar um caderno completo ou clique em **Compartilhar** para copiar o link direto.
6. Clique em **Imprimir / Salvar em PDF**, escolha "Salvar como PDF", papel **A4** e margens **Nenhuma**.

Para publicar na internet, basta enviar a pasta ao GitHub Pages, Netlify ou qualquer hospedagem estática.

## Temas de cor

Seis temas vivos: Verde, Lilás, Azul, Rosa, Laranja e Escuro. Cada atividade ainda tem uma cor própria nos botões de seleção. As paletas ficam na camada de **View** (`js/view/theme.js`) e a aplicação visual em `css/theme.css`. Para criar um tema novo, acrescente uma entrada em `THEMES` e um botão em `index.html` com `data-theme="nome"`.

## Arquitetura (MVC)

O projeto saiu de um único arquivo de 1.100 linhas para uma estrutura estritamente organizada no padrão **Model-View-Controller (MVC)**. Cada camada tem responsabilidades isoladas, impedindo que regras de negócio se misturem com a manipulação do DOM ou a renderização das folhas A4.

index.html              estrutura base da interface, cabeçalho e modais
css/
style.css             componentes, folha A4, cabeçalho condicional, grades e cards TEA
theme.css             cores vivas e tema escuro
js/
core/
utils.js            utilitários gerais, localStorage e aleatoriedade com semente
model/                CAMADA DE DADOS E REGRAS DE NEGÓCIO
activities.js       definição das 10 atividades originais
activities-new.js   definição das 8 atividades recentes (Sudoku, Tabuada, Caligrafia, etc.)
activities-tea.js   definição das 9 atividades adaptadas (TEA) por nível escolar
banks.js            exemplos originais (5 temas)
banks-extra.js      exemplos ampliados, 4 temas novos e bancos visuais TEA
banks-tea.js        bancos de exemplos disciplinares por nível (Fund. I, Fund. II e Médio)
examples.js         gerador de exemplos por atividade
parsers.js          leitura e validação do texto digitado (originais)
parsers-new.js      leitura e validação do texto digitado (recentes)
parsers-tea.js      leitura e mapeamento de ícones das atividades TEA
batch.js            gerenciamento de estado da fila do caderno de atividades (lote)
share.js            serialização e desserialização do estado da atividade para URL
state.js            estado central da aplicação (incluindo identificação (instituição, professor, disciplina, tema, aluno, turma e data) e metadados BNCC)
view/                 CAMADA DE APRESENTAÇÃO E RENDERIZAÇÃO
layout.js           motor de páginas A4 (cabeçalho condicional, paginação, fluxo e lote)
algorithms.js       geração de grades (caça-palavras, cruzadinha, labirinto e Sudoku)
art.js              ilustrações SVG para colorir, Sudoku e suporte visual TEA
builders.js         construtores HTML das atividades originais
builders-new.js     construtores HTML das atividades recentes
builders-tea.js     construtores HTML das 9 atividades adaptadas (layout limpo e lúdico)
theme.js            paletas de cores e aplicação visual de tema
controller/           CAMADA DE CONTROLE E EVENTOS
controller.js       orquestração de eventos, leitura do formulário, atualização da prévia e inicialização

### Fluxo de dados no MVC

* **Geração de atividade:** O **Controller** (`controller.js`) captura as entradas do usuário, aciona o **Model** (`parsers` e `state`) para validar e estruturar os dados, e repassa o resultado limpo para a **View** (`BUILD[atividade]` e `layout.js`) renderizar a prévia em A4.
* **Exportação em lote:** O **Controller** envia a configuração atual para o **Model** (`batch.js`), que armazena a fila no `localStorage`. Na impressão, a **View** (`layout.js`) consome a lista do Model e agrupa todas as folhas dos alunos seguidas pelos respectivos gabaritos.
* **Compartilhamento por link:** O **Controller** solicita ao **Model** (`share.js`) a codificação do `state.js` em parâmetros de URL. Ao abrir um link compartilhado, o Controller lê a URL na inicialização, hidrata o Model e instrui a View a renderizar a atividade pronta.

### Por que scripts comuns e não módulos ES

Módulos ES (`import`/`export`) não carregam quando o `index.html` é aberto por duplo clique (protocolo `file://`), e abrir sem servidor é um requisito do projeto. Por isso os arquivos são scripts clássicos carregados em ordem (Core $\rightarrow$ Model $\rightarrow$ View $\rightarrow$ Controller) no `index.html`. Se o projeto crescer, o caminho natural é migrar para módulos ES com Vite, mantendo a mesma separação MVC.

## Como criar uma nova atividade

Seguindo o padrão MVC, a criação de uma atividade respeita a separação entre dados e visualização em quatro passos:

1. **Model (Definição)** em `js/model/activities-new.js` (ou `activities-tea.js`): registre os metadados e opções em `ACT.minha={name, icon, max, unit, label, hint, ph, options:[...]}` e `ORDER.push('minha')`.
2. **Model (Parser)** em `js/model/parsers-new.js` (ou `parsers-tea.js`): crie a função pura `parseMinha(texto)` para tratar os dados e defina `COUNT.minha=...` para o contador do formulário.
3. **Model (Exemplos)** em `js/model/examples.js` (e `banks-tea.js`, se for adaptada): adicione `EXAMPLES.minha=(banco, variacao, opcoes)=>texto`.
4. **View (Builder)** em `js/view/builders-new.js` (ou `builders-tea.js`): implemente `BUILD.minha=function(texto, opcoes){...}` utilizando os dados já tratados pelo parser. Use `flow([...blocos], 'student')` para a folha do aluno e `flow([...], 'key')` para o gabarito. Retorne `true`, ou `fail('mensagem')` se faltar conteúdo.

O CSS específico da nova folha entra no fim de `css/style.css`.



## Organização personalizada da interface

A área de trabalho permite adaptar a disposição do painel de personalização e da prévia A4:

- **Recolher personalização:** oculta a lateral esquerda para ampliar a área da prévia. O botão muda para **Mostrar personalização**, permitindo restaurar o painel.
- **Mover a prévia:** quatro controles posicionam a prévia à esquerda, à direita, acima ou abaixo do painel de personalização. Nas posições laterais, os dois painéis dividem a largura disponível; nas posições superior e inferior, ocupam a largura da área de trabalho em sequência.
- **Posição inicial:** quando não existe preferência salva, a prévia permanece à direita, como no layout padrão.
- **Preferências salvas:** a posição escolhida e o estado recolhido/expandido da lateral são armazenados no `localStorage` do navegador. A disposição permanece após atualizar ou reabrir o site no mesmo navegador e aparelho, até que o usuário a altere ou limpe os dados locais.
- **Telas menores:** em celulares e telas estreitas, os painéis são organizados verticalmente para evitar sobreposição; os controles continuam disponíveis.

Essas preferências são apenas de visualização. Não alteram o conteúdo da atividade, o cabeçalho, a prévia impressa ou o PDF.

## Privacidade e armazenamento

Nada sai do navegador para servidores externos. Rascunhos, fila de lote, opções, tema e dados de identificação ficam no `localStorage` do próprio aparelho (gerenciados pela camada **Model**). Nos links compartilhados, todos os dados da atividade viajam codificados na própria URL. As únicas requisições externas são as fontes do Google e a biblioteca de ícones Lucide (CDN); sem internet a ferramenta funciona normalmente, apenas com a fonte e os ícones padrão.

## Requisitos

Navegador atual (Chrome, Edge, Firefox ou Safari de 2023 em diante). Os temas usam `color-mix()` do CSS.

## Verificações técnicas desta versão

- Sintaxe dos arquivos JavaScript verificada.
- Bancos curriculares dos 39 componentes verificados quanto à geração e leitura de seis questões de Quiz e seis perguntas de Estudo de caso.
- Conferida a presença dos comandos de progressão cognitiva nos enunciados: Identifique, Explique, Aplique, Analise, Compare e Avalie/Justifique.
- A prévia fixa foi configurada para telas maiores; em telas menores, o layout retorna ao fluxo vertical.

A validação visual final de impressão, rolagem e responsividade deve ser feita nos navegadores de destino. No Bingo, a quantidade de termos precisa ser suficiente para preencher a cartela selecionada; se o tamanho for aumentado sem atualizar a lista, o sistema pode orientar a inclusão de mais itens.

## Guia de atividades por área e disciplina

O guia curricular permite selecionar uma área do conhecimento e um componente curricular, consultar conteúdos e objetivos de aprendizagem, visualizar uma situação contextualizada e escolher formatos recomendados. Os formatos apresentados são recomendações específicas para a disciplina selecionada, não uma lista genérica de todas as atividades.

Ao clicar em **Selecionar formato**, o Educa carrega o exemplo curricular no gerador, atualiza a atividade selecionada e preenche o campo Disciplina. O professor pode editar o conteúdo antes de gerar a prévia ou o PDF. O botão **Atividades por área e disciplina**, ao lado de **Adaptadas · TEA**, leva diretamente ao guia curricular.

### Questões para o Ensino Médio e Taxonomia de Bloom

Os exemplos curriculares de **Quiz** e **Estudo de caso** incluem comandos alinhados a uma progressão cognitiva inspirada na Taxonomia de Bloom: **identifique**, **explique**, **aplique**, **analise**, **compare** e **avalie/justifique**. Os comandos aparecem dentro dos enunciados e são relacionados à disciplina e à situação contextualizada.

- **Identifique:** localizar o problema e as informações relevantes.
- **Explique:** relacionar conceitos ao contexto.
- **Aplique:** utilizar conhecimentos para propor um procedimento.
- **Analise:** examinar relações, causas, efeitos e evidências.
- **Compare:** confrontar interpretações ou alternativas por critérios.
- **Avalie e justifique:** defender uma conclusão com conceitos e evidências.

As respostas esperadas do Estudo de caso orientam a correção sem impor uma única redação possível. O professor deve revisar a adequação conceitual, o nível de complexidade e a pertinência dos exemplos antes da aplicação.

### Preparação para ENEM e vestibulares

A área de revisão para ENEM e vestibulares reúne componentes e conteúdos recorrentes em provas, com situações contextualizadas e propostas de leitura, interpretação, análise de dados, resolução de problemas e argumentação. Essa área funciona como um recorte de preparação para exames e, por isso, retoma disciplinas já presentes nas áreas do conhecimento; não representa uma nova área curricular independente.

### Recomendações de atividades

O guia exibe apenas os formatos recomendados para a disciplina escolhida, com uma explicação objetiva do propósito de cada formato. A ação de seleção informa claramente qual atividade será carregada. Formatos de revisão de vocabulário, associação de conceitos, questões objetivas e situações-problema são indicados conforme a natureza do conteúdo. As atividades adaptadas para TEA continuam disponíveis no filtro próprio e podem ser usadas como apoio quando houver adequação pedagógica.

### Prévia persistente

Em telas maiores, a prévia A4 permanece fixa na área visível enquanto o professor percorre as opções na coluna esquerda. Em telas menores, o layout volta ao fluxo vertical para preservar a usabilidade em tablets e celulares.


## Organização da área de trabalho

O painel de personalização pode ser recolhido para ampliar a área da prévia. Quando recolhido, uma seta flutuante **Personalização** permanece visível na borda esquerda da tela para restaurar o painel. A preferência de recolher/expandir é salva no navegador (`localStorage`). Em telas pequenas, a interface se reorganiza verticalmente para evitar sobreposição.

## Redimensionamento e compartilhamento do PDF

A prévia possui oito alças de redimensionamento (quatro laterais e quatro nos cantos), permitindo ajustar largura e altura arrastando como em um editor de imagens. O botão **Restaurar tamanho** remove os ajustes e retorna às dimensões automáticas. As dimensões escolhidas são guardadas no navegador.

O botão **Compartilhar** abre opções para baixar o PDF no computador, compartilhar pelo menu nativo do dispositivo, abrir o Google Drive, preparar o WhatsApp ou abrir uma nova mensagem no Gmail. A opção **Link da atividade** preserva o compartilhamento original por URL, incluindo conteúdo e configurações. Em navegadores compatíveis, o menu nativo pode enviar o próprio arquivo PDF. Nos demais casos, o Educa baixa o PDF e abre o destino escolhido; por segurança, o usuário precisa anexar o arquivo manualmente no Drive, WhatsApp ou Gmail antes de enviar. A geração do arquivo PDF utiliza a biblioteca html2pdf.js carregada por CDN, portanto requer conexão com a internet para carregar essa biblioteca.


## Atualização: layout, compartilhamento e rodapé

- **Margens estreitas** (28/34/20 px, cerca de 7/9/5 mm) em todas as folhas A4.
- **Caça-palavras com até 60 palavras**: grade de até 26x26 e banco de palavras em 4 colunas (15 por coluna), sempre em uma página.
- **Preenchimento automático da folha**: atividades de texto e exercícios são ampliadas (até 1,5x) para ocupar a página; grades calculam o maior tamanho de célula possível.
- **Rodapé**: "Acesse o site aqui:" com QR code (`js/core/site.js`). Para trocar o endereço, altere `SITE_URL` e `SITE_QR` nesse arquivo.
- **Compartilhar**: o PDF, o link (conteúdo, opções, cabeçalho, BNCC, gabarito e semente do embaralhamento) e uma mensagem editável seguem juntos em qualquer destino. WhatsApp, Gmail e Drive não aceitam anexo automático, então o PDF é baixado para ser anexado.
- **Links novos** são comprimidos: só abrem no site depois que esta versão for publicada.
- **Interface**: passos 1 a 3, guia por disciplina recolhível, gabarito em um único controle, "lote" renomeado para "caderno", "Embaralhar" renomeado para "Nova versão".
