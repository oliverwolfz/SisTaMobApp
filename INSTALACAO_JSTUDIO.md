# 📱 Guia de Instalação - SisTa no JStudio

## 🎯 O que é o JStudio?

O **JStudio** é um ambiente de desenvolvimento integrado (IDE) para Android que permite executar aplicações web como se fossem aplicativos nativos. É perfeito para transformar sites em apps móveis.

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter:

- ✅ **Android 5.0+** (API 21 ou superior)
- ✅ **JStudio** instalado no seu dispositivo
- ✅ **Pelo menos 50MB** de espaço livre
- ✅ **Conexão com internet** (apenas para instalação inicial)

## 🚀 Passo a Passo Detalhado

### Etapa 1: Baixar o JStudio
1. Acesse a **Google Play Store**
2. Pesquise por "**JStudio**" ou "**JavaScript IDE**"
3. Instale o aplicativo oficial
4. Abra e conceda as permissões necessárias

### Etapa 2: Preparar os Arquivos do SisTa
1. **Baixe todos os arquivos** do aplicativo SisTa
2. **Organize em uma pasta** no seu dispositivo
3. **Verifique se todos estão presentes**:
   ```
   📁 SisTa/
   ├── 📄 index.html
   ├── 🎨 style.css
   ├── ⚙️ app.js
   ├── 📋 manifest.json
   ├── 🔧 sw.js
   ├── 🖼️ iconsista.svg
   ├── 🖼️ icon-72x72.png
   ├── 🖼️ icon-96x96.png
   ├── 🖼️ icon-128x128.png
   ├── 🖼️ icon-144x144.png
   ├── 🖼️ icon-152x152.png
   ├── 🖼️ icon-192x192.png
   ├── 🖼️ icon-384x384.png
   ├── 🖼️ icon-512x512.png
   ├── 📖 README.md
   ├── ⚙️ jstudio-config.json
   └── 📖 INSTALACAO_JSTUDIO.md
   ```

### Etapa 3: Criar Projeto no JStudio
1. **Abra o JStudio**
2. Toque em "**Novo Projeto**" ou "**New Project**"
3. Escolha "**Web App**" ou "**HTML Project**"
4. Digite o nome: "**SisTa**"
5. Selecione a pasta onde salvou os arquivos
6. Toque em "**Criar**" ou "**Create**"

### Etapa 4: Configurar o Projeto
1. **Defina o arquivo principal**:
   - Vá em **Configurações do Projeto**
   - Defina `index.html` como **Main File**
   
2. **Configure as permissões**:
   - Habilite **JavaScript**
   - Habilite **Local Storage**
   - Habilite **DOM Storage**
   - Habilite **App Cache**

3. **Ajuste a orientação**:
   - Defina como **Portrait** (retrato)
   - Ou deixe **Auto** para ambas

### Etapa 5: Executar o Aplicativo
1. Toque no botão "**Play**" ▶️ ou "**Run**"
2. O aplicativo será aberto no navegador interno
3. Teste todas as funcionalidades:
   - ✅ Adicionar tarefas
   - ✅ Marcar como concluídas
   - ✅ Editar tarefas
   - ✅ Filtrar por status
   - ✅ Verificar estatísticas

### Etapa 6: Instalar na Tela Inicial (Opcional)
1. No navegador interno, toque no **menu** (⋮)
2. Procure por "**Adicionar à tela inicial**"
3. Confirme a instalação
4. O ícone do SisTa aparecerá na tela inicial

## ⚙️ Configurações Avançadas

### Otimização de Performance
```json
{
  "webview_settings": {
    "cache_mode": "LOAD_DEFAULT",
    "javascript_enabled": true,
    "dom_storage_enabled": true,
    "hardware_acceleration": true
  }
}
```

### Permissões Recomendadas
- **INTERNET**: Para recursos online (futuras atualizações)
- **WRITE_EXTERNAL_STORAGE**: Para backup de dados
- **VIBRATE**: Para feedback tátil
- **ACCESS_NETWORK_STATE**: Para detectar conectividade

## 🎨 Personalização

### Alterar Cores do Tema
1. Abra o arquivo `style.css`
2. Procure pelas variáveis de cor:
   ```css
   :root {
     --primary-color: #cf0437;
     --secondary-color: #e91e63;
     --background-color: #ffffff;
   }
   ```
3. Altere os valores hexadecimais
4. Salve e execute novamente

### Modificar Ícone do App
1. Substitua os arquivos `icon-*.png`
2. Mantenha os mesmos nomes e tamanhos
3. Atualize o `manifest.json` se necessário

## 🔧 Solução de Problemas

### ❌ Problema: App não carrega
**Soluções:**
1. Verifique se todos os arquivos estão na pasta correta
2. Confirme que `index.html` está definido como arquivo principal
3. Limpe o cache do JStudio
4. Reinicie o aplicativo

### ❌ Problema: JavaScript não funciona
**Soluções:**
1. Habilite JavaScript nas configurações do projeto
2. Verifique se não há erros no console
3. Teste em um navegador web normal primeiro

### ❌ Problema: Tarefas não são salvas
**Soluções:**
1. Habilite Local Storage nas configurações
2. Verifique permissões de armazenamento
3. Certifique-se de que há espaço disponível

### ❌ Problema: Interface não responsiva
**Soluções:**
1. Verifique a meta tag viewport no HTML
2. Teste em diferentes orientações
3. Limpe o cache do CSS

## 📊 Monitoramento e Debug

### Habilitar Console de Debug
1. Nas configurações do projeto
2. Ative "**Debug Mode**"
3. Ative "**Console Logging**"
4. Use `console.log()` para debug

### Verificar Performance
1. Monitore o uso de memória
2. Observe o tempo de carregamento
3. Teste com muitas tarefas (100+)

## 🔄 Atualizações Futuras

### Como Atualizar o App
1. Baixe a nova versão dos arquivos
2. Substitua os arquivos antigos
3. Execute novamente no JStudio
4. O Service Worker atualizará automaticamente

### Backup de Dados
```javascript
// Exportar tarefas
const backup = localStorage.getItem('sista-tasks');
console.log('Backup:', backup);

// Importar tarefas
localStorage.setItem('sista-tasks', backupData);
```

## 📞 Suporte Técnico

### Logs Úteis para Debug
- **Console do navegador**: Erros JavaScript
- **Logs do JStudio**: Problemas de configuração
- **Logcat Android**: Erros do sistema

### Informações para Suporte
Ao reportar problemas, inclua:
- Versão do Android
- Versão do JStudio
- Modelo do dispositivo
- Passos para reproduzir o erro
- Screenshots ou logs de erro

## 🎉 Pronto!

Agora você tem o **SisTa** funcionando perfeitamente no seu Android através do JStudio! 

### Próximos Passos:
1. 📝 Comece adicionando suas primeiras tarefas
2. 🎯 Explore os filtros e prioridades
3. 📊 Acompanhe suas estatísticas
4. 🚀 Compartilhe com amigos e família

---

**Desenvolvido com ❤️ para JStudio Android** 📱✨

