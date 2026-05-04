  // Script de Tema Dark/Light
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;

  themeToggle.addEventListener('click', () => {
    const isDark = body.getAttribute('data-bs-theme') === 'dark';
    body.setAttribute('data-bs-theme', isDark ? 'light' : 'dark');
    themeToggle.innerHTML = isDark ? '<i class="fas fa-moon fa-lg"></i>' : '<i class="fas fa-sun fa-lg"></i>';
  });

  // Filtros de Marca
  const filters = document.querySelectorAll('.filter-check');
  const products = document.querySelectorAll('.product-item');
  const clearBtn = document.getElementById('clear-filters');
  const countDisplay = document.getElementById('product-count');

  function applyFilters() {
    const activeFilters = Array.from(filters).filter(i => i.checked).map(i => i.value);
    let count = 0;
    products.forEach(p => {
      const brand = p.getAttribute('data-marca');
      if (activeFilters.length === 0 || activeFilters.includes(brand)) {
        p.style.display = 'block';
        count++;
      } else {
        p.style.display = 'none';
      }
    });
    countDisplay.innerText = `${count} Produtos encontrados`;
  }

  filters.forEach(f => f.addEventListener('change', applyFilters));
  clearBtn.addEventListener('click', () => {
    filters.forEach(f => f.checked = false);
    applyFilters();
  });
 
  function mostrar(msg) {
    document.getElementById("msg").innerText = msg;
}

function abrir() {
    document.getElementById("overlay").style.display = "flex";
}

function fechar() {
    document.getElementById("overlay").style.display = "none";
}

window.onclick = function(e) {
    if (e.target.id === "overlay") fechar();
};

// TROCAR TABS
function trocar(tab) {
    document.querySelectorAll(".form").forEach(f => f.classList.remove("active"));
    document.querySelectorAll(".tabs button").forEach(b => b.classList.remove("active"));

    document.getElementById(tab).classList.add("active");
    document.getElementById("btn" + tab.charAt(0).toUpperCase() + tab.slice(1)).classList.add("active");
}

// FETCH PADRÃO
async function request(url, data) {
    try {
        const res = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const json = await res.json();
        mostrar(json.mensagem);
    } catch {
        mostrar("Erro no servidor");
    }
}

function registrar() {
    request("/registro", {
        nome: nome.value,
        email: email.value,
        senha: senha.value
    });
}

function login() {
    request("/login", {
        email: loginEmail.value,
        senha: loginSenha.value
    });
}

function esqueci() {
    request("/esqueci", {
        email: emailReset.value
    });
}

function resetar() {
    request("/resetar", {
        token: token.value,
        novaSenha: novaSenha.value
    });
}