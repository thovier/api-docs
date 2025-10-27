/**
 * Holdprint API Documentation - Interactive Features
 * Navigation, syntax highlighting, and interactivity
 */

// ========================================
// Menu Loader (Centralizado)
// ========================================

class MenuLoader {
  constructor() {
    this.loadMenu();
  }

  getMenuHTML() {
    // Menu HTML centralizado - edite apenas aqui para atualizar todos os HTMLs
    return `<aside class="sidebar">
  <div class="sidebar-header">
    <a href="index.html" class="logo">
      <div class="logo-icon">&lt;/&gt;</div>
      Holdprint API
    </a>
  </div>

  <nav class="nav-menu">
    <div class="nav-section">
      <h3 class="nav-section-title">Primeiros Passos</h3>
      <ul class="nav-list">
        <li class="nav-item">
          <a href="index.html" class="nav-link">Introdução</a>
        </li>
      </ul>
    </div>

    <div class="nav-section">
      <h3 class="nav-section-title">Endpoints</h3>
      <ul class="nav-list">
        <li class="nav-item">
          <div class="nav-group" data-group="customers">
            <div class="nav-group-title">
              <span>Clientes</span>
              <svg class="nav-group-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </div>
            <ul class="nav-sublist">
              <li class="nav-item">
                <a href="customers-list.html" class="nav-link">Listagem</a>
              </li>
            </ul>
          </div>
        </li>

        <li class="nav-item">
          <div class="nav-group" data-group="suppliers">
            <div class="nav-group-title">
              <span>Fornecedores</span>
              <svg class="nav-group-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </div>
            <ul class="nav-sublist">
              <li class="nav-item">
                <a href="suppliers-list.html" class="nav-link">Listagem</a>
              </li>
            </ul>
          </div>
        </li>

        <li class="nav-item">
          <div class="nav-group" data-group="expenses">
            <div class="nav-group-title">
              <span>Contas a Pagar</span>
              <svg class="nav-group-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </div>
            <ul class="nav-sublist">
              <li class="nav-item">
                <a href="expenses-list.html" class="nav-link">Listagem</a>
              </li>
            </ul>
          </div>
        </li>

        <li class="nav-item">
          <div class="nav-group" data-group="incomes">
            <div class="nav-group-title">
              <span>Contas a Receber</span>
              <svg class="nav-group-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </div>
            <ul class="nav-sublist">
              <li class="nav-item">
                <a href="incomes-list.html" class="nav-link">Listagem</a>
              </li>
            </ul>
          </div>
        </li>

        <li class="nav-item">
          <div class="nav-group" data-group="budgets">
            <div class="nav-group-title">
              <span>Orçamentos</span>
              <svg class="nav-group-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </div>
            <ul class="nav-sublist">
              <li class="nav-item">
                <a href="budgets-list.html" class="nav-link">Listagem</a>
              </li>
            </ul>
          </div>
        </li>

        <li class="nav-item">
          <div class="nav-group" data-group="jobs">
            <div class="nav-group-title">
              <span>Jobs</span>
              <svg class="nav-group-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </div>
            <ul class="nav-sublist">
              <li class="nav-item">
                <a href="jobs-list.html" class="nav-link">Listagem</a>
              </li>
            </ul>
          </div>
        </li>
      </ul>
    </div>
  </nav>
</aside>`;
  }

  loadMenu() {
    const container = document.getElementById('sidebar-container');
    if (container) {
      container.innerHTML = this.getMenuHTML();
      this.initializeAfterMenuLoad();
    }
  }

  initializeAfterMenuLoad() {
    new NavigationManager();
    new SearchManager();
  }
}

// ========================================
// Navigation Menu Management
// ========================================

class NavigationManager {
  constructor() {
    this.initializeNavigation();
    this.highlightActiveLink();
  }

  initializeNavigation() {
    // Handle nav group expansion
    document.querySelectorAll('.nav-group-title').forEach(title => {
      title.addEventListener('click', (e) => {
        const group = e.currentTarget.closest('.nav-group');
        group.classList.toggle('expanded');

        // Save state to localStorage
        const groupId = group.dataset.group;
        if (groupId) {
          const isExpanded = group.classList.contains('expanded');
          localStorage.setItem(`nav-group-${groupId}`, isExpanded);
        }
      });
    });

    // Restore expanded state from localStorage
    document.querySelectorAll('.nav-group').forEach(group => {
      const groupId = group.dataset.group;
      if (groupId) {
        const isExpanded = localStorage.getItem(`nav-group-${groupId}`) === 'true';
        if (isExpanded) {
          group.classList.add('expanded');
        }
      }
    });
  }

  highlightActiveLink() {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';

    document.querySelectorAll('.nav-link').forEach(link => {
      const linkPath = link.getAttribute('href');
      if (linkPath === currentPath) {
        link.classList.add('active');

        // Expand parent group if nested
        const parentGroup = link.closest('.nav-group');
        if (parentGroup) {
          parentGroup.classList.add('expanded');
        }
      }
    });
  }
}

// ========================================
// Code Block Features
// ========================================

class CodeBlockManager {
  constructor() {
    this.initializeCopyButtons();
    this.initializeSyntaxHighlighting();
  }

  initializeCopyButtons() {
    document.querySelectorAll('.copy-button').forEach(button => {
      button.addEventListener('click', async (e) => {
        const codeBlock = e.currentTarget.closest('.code-block-wrapper').querySelector('code');
        const text = codeBlock.textContent;

        try {
          await navigator.clipboard.writeText(text);

          // Visual feedback
          const originalText = button.textContent;
          button.textContent = 'Copiado!';
          button.style.backgroundColor = 'rgba(16, 185, 129, 0.2)';
          button.style.borderColor = '#10b981';
          button.style.color = '#10b981';

          setTimeout(() => {
            button.textContent = originalText;
            button.style.backgroundColor = '';
            button.style.borderColor = '';
            button.style.color = '';
          }, 2000);
        } catch (err) {
          console.error('Failed to copy code:', err);
          button.textContent = 'Erro';
          setTimeout(() => {
            button.textContent = 'Copiar';
          }, 2000);
        }
      });
    });
  }

  initializeSyntaxHighlighting() {
    // Simple syntax highlighting for JSON
    document.querySelectorAll('code.language-json').forEach(block => {
      const highlighted = this.highlightJSON(block.textContent);
      block.innerHTML = highlighted;
    });

    // Simple syntax highlighting for HTTP
    document.querySelectorAll('code.language-http').forEach(block => {
      const highlighted = this.highlightHTTP(block.textContent);
      block.innerHTML = highlighted;
    });

    // Simple syntax highlighting for bash/shell
    document.querySelectorAll('code.language-bash, code.language-shell').forEach(block => {
      const highlighted = this.highlightBash(block.textContent);
      block.innerHTML = highlighted;
    });
  }

  highlightJSON(code) {
    return code
      .replace(/(".*?")(\s*:)/g, '<span style="color: #93c5fd">$1</span>$2') // Keys
      .replace(/:\s*(".*?")/g, ': <span style="color: #86efac">$1</span>') // String values
      .replace(/:\s*(\d+\.?\d*)/g, ': <span style="color: #fbbf24">$1</span>') // Numbers
      .replace(/:\s*(true|false|null)/g, ': <span style="color: #c084fc">$1</span>') // Booleans/null
      .replace(/([{}\[\],])/g, '<span style="color: #cbd5e1">$1</span>'); // Brackets
  }

  highlightHTTP(code) {
    return code
      .replace(/^(GET|POST|PUT|DELETE|PATCH)\s/gm, '<span style="color: #60a5fa; font-weight: bold">$1</span> ')
      .replace(/^([A-Z][\w-]+):/gm, '<span style="color: #93c5fd">$1</span>:')
      .replace(/(https?:\/\/[^\s]+)/g, '<span style="color: #86efac">$1</span>');
  }

  highlightBash(code) {
    return code
      .replace(/^(#.*$)/gm, '<span style="color: #64748b; font-style: italic">$1</span>')
      .replace(/\b(curl|git|npm|dotnet|docker)\b/g, '<span style="color: #60a5fa; font-weight: bold">$1</span>');
  }
}

// ========================================
// Try It Feature
// ========================================

class TryItManager {
  constructor() {
    this.initializeTryItButtons();
  }

  initializeTryItButtons() {
    document.querySelectorAll('.try-it-button').forEach(button => {
      button.addEventListener('click', (e) => {
        const endpoint = e.currentTarget.dataset.endpoint;
        const method = e.currentTarget.dataset.method || 'GET';

        this.showTryItModal(endpoint, method);
      });
    });
  }

  showTryItModal(endpoint, method) {
    // Create modal for testing the endpoint
    const modal = document.createElement('div');
    modal.className = 'try-it-modal';
    modal.innerHTML = `
      <div class="try-it-modal-content">
        <div class="try-it-modal-header">
          <h3>Testar Endpoint</h3>
          <button class="close-modal">&times;</button>
        </div>
        <div class="try-it-modal-body">
          <div class="form-group">
            <label>API Key</label>
            <input type="text" id="api-key-input" placeholder="Insira sua API Key" class="form-control">
          </div>
          <div class="form-group">
            <label>URL</label>
            <div class="endpoint-display">
              <span class="method-badge badge-${method.toLowerCase()}">${method}</span>
              <code>${endpoint}</code>
            </div>
          </div>
          <div class="form-group">
            <label>Parâmetros (Query String)</label>
            <textarea id="params-input" class="form-control" rows="3" placeholder='{"page": 1, "pageSize": 20}'></textarea>
          </div>
          <button class="btn-primary" id="execute-request">Executar Requisição</button>
          <div id="response-output" class="response-output" style="display: none;">
            <h4>Resposta:</h4>
            <pre><code id="response-code"></code></pre>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    // Close modal handlers
    modal.querySelector('.close-modal').addEventListener('click', () => {
      modal.remove();
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });

    // Execute request handler
    modal.querySelector('#execute-request').addEventListener('click', async () => {
      const apiKey = modal.querySelector('#api-key-input').value;
      const paramsText = modal.querySelector('#params-input').value;

      if (!apiKey) {
        alert('Por favor, insira sua API Key');
        return;
      }

      let params = {};
      if (paramsText.trim()) {
        try {
          params = JSON.parse(paramsText);
        } catch (e) {
          alert('Parâmetros inválidos. Use formato JSON válido.');
          return;
        }
      }

      const queryString = new URLSearchParams(params).toString();
      const fullUrl = `${endpoint}${queryString ? '?' + queryString : ''}`;

      try {
        const response = await fetch(fullUrl, {
          method: method,
          headers: {
            'x-api-key': apiKey,
            'Content-Type': 'application/json'
          }
        });

        const data = await response.json();
        const responseOutput = modal.querySelector('#response-output');
        const responseCode = modal.querySelector('#response-code');

        responseCode.textContent = JSON.stringify(data, null, 2);
        responseOutput.style.display = 'block';

        // Apply JSON highlighting
        const codeManager = new CodeBlockManager();
        responseCode.innerHTML = codeManager.highlightJSON(responseCode.textContent);
      } catch (error) {
        alert(`Erro ao executar requisição: ${error.message}`);
      }
    });
  }
}

// ========================================
// Smooth Scrolling for Anchor Links
// ========================================

class ScrollManager {
  constructor() {
    this.initializeSmoothScroll();
  }

  initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = anchor.getAttribute('href').substring(1);
        const target = document.getElementById(targetId);

        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });

          // Update URL without scrolling
          history.pushState(null, '', `#${targetId}`);
        }
      });
    });
  }
}

// ========================================
// Mobile Menu Toggle
// ========================================

class MobileMenuManager {
  constructor() {
    this.createMenuToggle();
  }

  createMenuToggle() {
    // Create hamburger menu for mobile
    const toggle = document.createElement('button');
    toggle.className = 'mobile-menu-toggle';
    toggle.innerHTML = '☰';
    toggle.setAttribute('aria-label', 'Toggle navigation menu');

    document.body.appendChild(toggle);

    toggle.addEventListener('click', () => {
      const sidebar = document.querySelector('.sidebar');
      sidebar.classList.toggle('open');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      const sidebar = document.querySelector('.sidebar');
      if (sidebar.classList.contains('open') &&
          !sidebar.contains(e.target) &&
          !toggle.contains(e.target)) {
        sidebar.classList.remove('open');
      }
    });
  }
}

// ========================================
// Search Functionality
// ========================================

class SearchManager {
  constructor() {
    this.initializeSearch();
  }

  initializeSearch() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      this.filterNavigation(query);
    });
  }

  filterNavigation(query) {
    const navItems = document.querySelectorAll('.nav-item');

    navItems.forEach(item => {
      const link = item.querySelector('.nav-link');
      const text = link.textContent.toLowerCase();

      if (query === '' || text.includes(query)) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });

    // Expand groups that have visible items
    if (query !== '') {
      document.querySelectorAll('.nav-group').forEach(group => {
        const visibleItems = group.querySelectorAll('.nav-item[style="display: block;"]');
        if (visibleItems.length > 0) {
          group.classList.add('expanded');
        }
      });
    }
  }
}

// ========================================
// Initialization
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  // Primeiro carregar o menu, depois inicializar os outros managers
  new MenuLoader();

  // Managers que não dependem do menu
  new CodeBlockManager();
  new TryItManager();
  new ScrollManager();
  new MobileMenuManager();

  console.log('Holdprint API Documentation initialized successfully');
});

// ========================================
// Utility Functions
// ========================================

/**
 * Format date to ISO 8601 string
 */
function formatDate(date) {
  return new Date(date).toISOString();
}

/**
 * Generate example API key (for demonstration)
 */
function generateExampleApiKey() {
  return 'sk_' + Math.random().toString(36).substring(2, 15) +
         Math.random().toString(36).substring(2, 15);
}

/**
 * Build query string from object
 */
function buildQueryString(params) {
  return Object.keys(params)
    .filter(key => params[key] !== null && params[key] !== undefined)
    .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
    .join('&');
}
