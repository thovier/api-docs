# Documentação da API Holdprint

Esta pasta contém a documentação completa da API Holdprint, desenvolvida com HTML, CSS e JavaScript seguindo o design do Pagar.me com tema azul marinho.

## 📁 Estrutura de Arquivos

```
api-docs/
├── index.html              # Página principal (Introdução)
├── budgets-list.html       # Orçamentos > Listagem
├── jobs-list.html          # Jobs > Listagem
├── expenses-list.html      # Contas a Pagar > Listagem
├── incomes-list.html       # Contas a Receber > Listagem
├── assets/
│   ├── style.css          # Estilos customizados (tema azul marinho)
│   └── script.js          # Funcionalidades interativas
└── README.md              # Este arquivo

```

## 🎨 Design e Características

### Cores do Tema

A documentação utiliza um esquema de cores baseado em **azul marinho**, substituindo o verde original do Pagar.me:

- **Primary Navy**: `#1e3a8a` (azul marinho principal)
- **Dark Navy**: `#0f172a` (azul marinho escuro)
- **Light Navy**: `#3b82f6` (azul claro para acentos)
- **Navy Hover**: `#1e40af` (azul para estados hover)

### Funcionalidades

- ✅ **Navegação lateral expansível** com hierarquia de seções
- ✅ **Menu responsivo** para dispositivos móveis
- ✅ **Syntax highlighting** para exemplos de código
- ✅ **Botão de copiar código** em todos os blocos de código
- ✅ **Layout responsivo** adaptável a diferentes tamanhos de tela
- ✅ **Smooth scrolling** para navegação interna
- ✅ **Estado persistente** do menu (localStorage)

## 📖 Endpoints Documentados

### 1. Orçamentos
- **Endpoint**: `GET /api-key/budgets/data`
- **Arquivo**: [budgets-list.html](budgets-list.html)
- **Descrição**: Consulta dados de orçamentos com propostas, itens e produtos
- **Filtro padrão**: Sem filtro (retorna todos os orçamentos)

### 2. Jobs
- **Endpoint**: `GET /api-key/jobs/data`
- **Arquivo**: [jobs-list.html](jobs-list.html)
- **Descrição**: Consulta dados de jobs com informações de custos, produção, tasks e feedstocks
- **Filtro padrão**: Mês corrente

### 3. Contas a Pagar (Expenses)
- **Endpoint**: `GET /api-key/expenses/data`
- **Arquivo**: [expenses-list.html](expenses-list.html)
- **Descrição**: Consulta despesas com classificações contábeis e centros de custo
- **Filtro padrão**: Mês corrente

### 4. Contas a Receber (Incomes)
- **Endpoint**: `GET /api-key/incomes/data`
- **Arquivo**: [incomes-list.html](incomes-list.html)
- **Descrição**: Consulta receitas com classificações contábeis e centros de receita
- **Filtro padrão**: Mês corrente

## 🚀 Como Usar

### Visualização Local

Para visualizar a documentação localmente, você pode:

1. **Abrir diretamente no navegador**:
   - Abra o arquivo `index.html` no seu navegador
   - Navegue pelas seções usando o menu lateral

2. **Usar um servidor HTTP local** (recomendado para melhor experiência):
   ```bash
   # Usando Python
   cd api-docs
   python -m http.server 8000
   # Acesse: http://localhost:8000

   # Usando Node.js (http-server)
   npm install -g http-server
   http-server api-docs -p 8000
   # Acesse: http://localhost:8000
   ```

### Deploy em Servidor Web

Para disponibilizar a documentação em produção:

1. Faça upload de toda a pasta `api-docs` para o servidor web
2. Configure o servidor para servir arquivos estáticos
3. Aponte para `index.html` como página inicial
4. **Não é necessário** Node.js, PHP ou qualquer backend

### Integração com GitHub Pages

```bash
# 1. Criar branch gh-pages
git checkout -b gh-pages

# 2. Mover conteúdo de api-docs para raiz (ou configurar subpasta)
# Opção A: Documentação na raiz
mv api-docs/* .

# Opção B: Documentação em subpasta
# (configurar GitHub Pages para servir de /api-docs)

# 3. Commit e push
git add .
git commit -m "Add API documentation"
git push origin gh-pages

# 4. Configurar GitHub Pages nas configurações do repositório
# Settings > Pages > Source: gh-pages branch
```

## 🔧 Personalização

### Alterar Cores

Edite as variáveis CSS em [assets/style.css](assets/style.css):

```css
:root {
  --primary-navy: #1e3a8a;     /* Cor primária */
  --dark-navy: #0f172a;        /* Cor escura */
  --light-navy: #3b82f6;       /* Cor clara */
  /* ... outras variáveis */
}
```

### Adicionar Novos Endpoints

1. Crie um novo arquivo HTML (ex: `new-endpoint.html`)
2. Copie a estrutura de um arquivo existente
3. Atualize o conteúdo com as informações do endpoint
4. Adicione o link no menu de todos os arquivos HTML:

```html
<li class="nav-item">
  <a href="new-endpoint.html" class="nav-link">Novo Endpoint</a>
</li>
```

### Modificar JavaScript

Funcionalidades interativas em [assets/script.js](assets/script.js):

- `NavigationManager`: Gerencia expansão/colapso do menu
- `CodeBlockManager`: Syntax highlighting e botão de copiar
- `TryItManager`: Funcionalidade "Testar Endpoint" (placeholder)
- `MobileMenuManager`: Menu mobile responsivo

## 📱 Compatibilidade

A documentação é compatível com:

- ✅ Chrome/Edge (últimas versões)
- ✅ Firefox (últimas versões)
- ✅ Safari (últimas versões)
- ✅ Dispositivos móveis (iOS e Android)

## 📝 Manutenção

### Atualizar Documentação

Quando os endpoints mudarem:

1. Atualize o arquivo HTML correspondente
2. Verifique se os exemplos de código estão corretos
3. Atualize a estrutura de dados se necessário
4. Teste localmente antes de fazer deploy

### Versionamento

Recomendações para versionamento da documentação:

- Mantenha a versão da API no footer de cada página
- Considere criar pastas versionadas (ex: `v1/`, `v2/`)
- Use tags Git para marcar releases da documentação

## 🔒 Segurança

- **Não exponha API Keys reais** nos exemplos
- Use sempre placeholders como `sua_api_key_aqui`
- Implemente HTTPS quando em produção
- Configure CORS adequadamente no servidor

## 📊 Analytics (Opcional)

Para rastrear uso da documentação, adicione no `<head>` de cada HTML:

```html
<!-- Google Analytics ou similar -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🤝 Contribuindo

Para contribuir com melhorias na documentação:

1. Mantenha o padrão visual existente
2. Siga a estrutura de arquivos estabelecida
3. Teste em diferentes navegadores
4. Documente alterações significativas

## 📞 Suporte

Para dúvidas sobre a documentação ou API:

- **Equipe de Desenvolvimento**: Holdprint
- **Versão da Documentação**: 1.0
- **Data de Criação**: Outubro 2025

---

**Desenvolvido com base no design do Pagar.me** ❤️ **com tema azul marinho** 🔵
