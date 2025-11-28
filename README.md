# SisTa - Aplicativo Móvel para Gerenciamento de Tarefas

## 📱 Sobre o Aplicativo

O SisTa é um aplicativo móvel de gerenciamento de tarefas desenvolvido especificamente para funcionar no **JStudio** (Android). Ele permite que você organize suas tarefas de forma simples e eficiente, com uma interface otimizada para dispositivos móveis.

## ✨ Funcionalidades

- ✅ **Adicionar tarefas** com diferentes níveis de prioridade
- 🎯 **Filtrar tarefas** por status (todas, pendentes, concluídas)
- ✏️ **Editar tarefas** existentes
- 🗑️ **Excluir tarefas** desnecessárias
- 📊 **Estatísticas** em tempo real
- 💾 **Armazenamento local** - funciona offline
- 📱 **Interface responsiva** otimizada para mobile
- 🎨 **Design moderno** com animações suaves
- 👆 **Gestos touch** - deslize para marcar/excluir
- 🌙 **Suporte ao modo escuro** automático

## 🚀 Como Instalar no JStudio

### Passo 1: Preparar os Arquivos
1. Baixe todos os arquivos do aplicativo
2. Certifique-se de que todos os arquivos estão na mesma pasta:
   - `index.html`
   - `style.css`
   - `app.js`
   - `manifest.json`
   - `sw.js`
   - `iconsista.svg`
   - Todos os arquivos `icon-*.png`

### Passo 2: Configurar no JStudio
1. Abra o **JStudio** no seu Android
2. Crie um novo projeto ou abra um existente
3. Copie todos os arquivos para a pasta do projeto
4. Configure o arquivo principal como `index.html`

### Passo 3: Executar o Aplicativo
1. Execute o projeto no JStudio
2. O aplicativo será aberto no navegador interno
3. Para melhor experiência, adicione à tela inicial do Android

## 📋 Estrutura dos Arquivos

```
sista-mobile-app/
├── index.html          # Página principal do aplicativo
├── style.css           # Estilos otimizados para mobile
├── app.js              # Lógica do aplicativo
├── manifest.json       # Configuração PWA
├── sw.js               # Service Worker para funcionamento offline
├── iconsista.svg       # Ícone vetorial
├── icon-72x72.png      # Ícones em diferentes tamanhos
├── icon-96x96.png
├── icon-128x128.png
├── icon-144x144.png
├── icon-152x152.png
├── icon-192x192.png
├── icon-384x384.png
├── icon-512x512.png
└── README.md           # Este arquivo
```

## 🎯 Como Usar

### Adicionar Tarefa
1. Digite a descrição da tarefa no campo de texto
2. Selecione a prioridade (Baixa 🟢, Média 🟡, Alta 🔴)
3. Toque no botão "+" ou pressione Enter

### Gerenciar Tarefas
- **Marcar como concluída**: Toque no círculo ao lado da tarefa
- **Editar**: Toque no ícone de lápis
- **Excluir**: Toque no ícone de lixeira
- **Gestos**: Deslize para direita (concluir) ou esquerda (excluir)

### Filtrar Tarefas
Use os botões no topo para filtrar:
- **Todas**: Mostra todas as tarefas
- **Pendentes**: Apenas tarefas não concluídas
- **Concluídas**: Apenas tarefas finalizadas

## 🔧 Recursos Técnicos

### PWA (Progressive Web App)
- Funciona offline após o primeiro carregamento
- Pode ser instalado na tela inicial do Android
- Recebe atualizações automáticas
- Interface nativa-like

### Armazenamento Local
- Todas as tarefas são salvas no dispositivo
- Não requer conexão com internet
- Dados persistem entre sessões
- Backup/restore manual disponível

### Compatibilidade
- ✅ Android 5.0+ (API 21+)
- ✅ Chrome, Firefox, Edge
- ✅ JStudio WebView
- ✅ Modo retrato e paisagem
- ✅ Diferentes tamanhos de tela

## 🎨 Personalização

### Cores do Tema
O aplicativo usa as seguintes cores principais:
- **Primária**: #cf0437 (Vermelho SisTa)
- **Secundária**: #e91e63 (Rosa)
- **Fundo**: Gradiente azul/roxo
- **Texto**: #333 (modo claro) / #fff (modo escuro)

### Modificar Estilos
Para personalizar a aparência, edite o arquivo `style.css`:
- Altere as variáveis de cor no início do arquivo
- Modifique os gradientes e sombras
- Ajuste tamanhos de fonte e espaçamentos

## 🐛 Solução de Problemas

### Aplicativo não carrega
1. Verifique se todos os arquivos estão na mesma pasta
2. Certifique-se de que o JStudio tem permissão para acessar arquivos
3. Tente limpar o cache do navegador

### Tarefas não são salvas
1. Verifique se o navegador suporta localStorage
2. Certifique-se de que há espaço de armazenamento disponível
3. Tente recarregar a página

### Interface não responsiva
1. Verifique se a meta tag viewport está presente
2. Teste em diferentes orientações
3. Limpe o cache do CSS

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique este README primeiro
2. Teste em um navegador web normal
3. Consulte a documentação do JStudio
4. Reporte bugs com detalhes específicos

## 🔄 Atualizações

### Versão 1.0.0
- Lançamento inicial
- Funcionalidades básicas de gerenciamento de tarefas
- Interface otimizada para mobile
- Suporte PWA completo

### Próximas Versões
- Sincronização em nuvem
- Notificações push
- Temas personalizáveis
- Categorias de tarefas
- Lembretes com data/hora

---

**Desenvolvido especificamente para JStudio Android** 📱✨

