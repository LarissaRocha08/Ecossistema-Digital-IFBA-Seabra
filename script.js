const people = {
  fulano: {
    name: "Fulano de Tal",
    role: "Coordenador de Projeto",
    type: "Professor",
    email: "fulano@ifba.edu.br",
    initials: "FT",
    areas: ["Tecnologia", "Educação", "Pesquisa"],
    bio: "Coordenador de projetos e professor do IFBA Campus Seabra, atuando no desenvolvimento de soluções inovadoras para a educação e a comunidade.",
    projects: [
      {
        name: "Horta Escolar Sustentável",
        description: "Projeto de extensão para promoção da sustentabilidade.",
        icon: "♧",
        date: "08/05/2025",
        team: "3 pessoas",
        category: "Extensão",
      },
      {
        name: "Segurança Digital IFBA",
        description: "Estudo e implementação de soluções em cibersegurança.",
        icon: "▣",
        date: "05/05/2025",
        team: "4 pessoas",
        category: "Pesquisa",
      },
    ],
    collaborators: [
      ["Maria Silva", "Professora", "MS"],
      ["João Pereira", "Professor", "JP"],
      ["Ana Souza", "Discente", "AS"],
      ["Carlos Oliveira", "Técnico", "CO"],
    ],
  },
  maria: {
    name: "Maria Silva",
    role: "Professora e desenvolvedora",
    type: "Professor",
    email: "maria@ifba.edu.br",
    initials: "MS",
    areas: ["Desenvolvimento", "Educação"],
    bio: "Docente e colaboradora em iniciativas de desenvolvimento de soluções educacionais.",
    projects: [
      {
        name: "Horta Escolar Sustentável",
        description: "Projeto de extensão para promoção da sustentabilidade.",
        icon: "♧",
        date: "08/05/2025",
        team: "3 pessoas",
        category: "Extensão",
      },
    ],
    collaborators: [
      ["Fulano de Tal", "Professor", "FT"],
      ["Ana Souza", "Discente", "AS"],
    ],
  },
  joao: {
    name: "João Pereira",
    role: "Professor e pesquisador",
    type: "Professor",
    email: "joao@ifba.edu.br",
    initials: "JP",
    areas: ["Pesquisa", "Tecnologia"],
    bio: "Professor e pesquisador colaborador do ecossistema digital.",
    projects: [
      {
        name: "Segurança Digital IFBA",
        description: "Estudo e implementação de soluções em cibersegurança.",
        icon: "▣",
        date: "05/05/2025",
        team: "4 pessoas",
        category: "Pesquisa",
      },
    ],
    collaborators: [
      ["Fulano de Tal", "Professor", "FT"],
      ["Carlos Oliveira", "Técnico", "CO"],
    ],
  },
  ana: {
    name: "Ana Souza",
    role: "Professora e orientadora",
    type: "Professor",
    email: "ana@ifba.edu.br",
    initials: "AS",
    areas: ["Educação", "Pesquisa"],
    bio: "Atua na orientação de estudantes e no desenvolvimento de projetos acadêmicos.",
    projects: [
      {
        name: "Horta Escolar Sustentável",
        description: "Projeto de extensão para promoção da sustentabilidade.",
        icon: "♧",
        date: "08/05/2025",
        team: "3 pessoas",
        category: "Extensão",
      },
    ],
    collaborators: [
      ["Maria Silva", "Professora", "MS"],
      ["Larissa Rocha", "Discente", "LR"],
    ],
  },
  carlos: {
    name: "Carlos Oliveira",
    role: "Professor e pesquisador",
    type: "Professor",
    email: "carlos@ifba.edu.br",
    initials: "CO",
    areas: ["Pesquisa", "Sistemas"],
    bio: "Professor participante de projetos de pesquisa e inovação.",
    projects: [
      {
        name: "Segurança Digital IFBA",
        description: "Estudo e implementação de soluções em cibersegurança.",
        icon: "▣",
        date: "05/05/2025",
        team: "4 pessoas",
        category: "Pesquisa",
      },
    ],
    collaborators: [
      ["João Pereira", "Professor", "JP"],
      ["Marcos Santos", "Técnico", "MS"],
    ],
  },
  pedro: {
    name: "Pedro Santos",
    role: "Estudante de TI",
    type: "Discente",
    email: "pedro@ifba.edu.br",
    initials: "PS",
    areas: ["Suporte", "Tecnologia"],
    bio: "Estudante colaborador em atividades de tecnologia e suporte.",
    projects: [
      {
        name: "Suporte TI",
        description:
          "Apoio aos serviços e atendimento de tecnologia do campus.",
        icon: "▣",
        date: "12/06/2025",
        team: "2 pessoas",
        category: "Tecnologia",
      },
    ],
    collaborators: [["Marcos Santos", "Técnico", "MS"]],
  },
  larissa: {
    name: "Larissa Rocha",
    role: "Estudante de ADS",
    type: "Discente",
    email: "larissa@ifba.edu.br",
    initials: "LR",
    areas: ["Desenvolvimento", "Sistemas"],
    bio: "Estudante de Análise e Desenvolvimento de Sistemas e colaboradora em projetos digitais.",
    projects: [
      {
        name: "Portal de Projetos",
        description: "Organização e divulgação das iniciativas do campus.",
        icon: "▱",
        date: "10/06/2025",
        team: "3 pessoas",
        category: "Desenvolvimento",
      },
    ],
    collaborators: [
      ["Maria Silva", "Professora", "MS"],
      ["Fulano de Tal", "Professor", "FT"],
    ],
  },
  gabriel: {
    name: "Gabriel Lima",
    role: "Estudante de Engenharia",
    type: "Discente",
    email: "gabriel@ifba.edu.br",
    initials: "GL",
    areas: ["Pesquisa", "Tecnologia"],
    bio: "Estudante colaborador em iniciativas de pesquisa e inovação.",
    projects: [
      {
        name: "Segurança Digital IFBA",
        description: "Estudo e implementação de soluções em cibersegurança.",
        icon: "▣",
        date: "05/05/2025",
        team: "4 pessoas",
        category: "Pesquisa",
      },
    ],
    collaborators: [["João Pereira", "Professor", "JP"]],
  },
  raquel: {
    name: "Raquel Mendes",
    role: "Estudante de Informática",
    type: "Discente",
    email: "raquel@ifba.edu.br",
    initials: "RM",
    areas: ["Educação", "Desenvolvimento"],
    bio: "Estudante participante de projetos de tecnologia educacional.",
    projects: [
      {
        name: "Portal de Projetos",
        description: "Organização e divulgação das iniciativas do campus.",
        icon: "▱",
        date: "10/06/2025",
        team: "3 pessoas",
        category: "Desenvolvimento",
      },
    ],
    collaborators: [["Larissa Rocha", "Discente", "LR"]],
  },
  matheus: {
    name: "Matheus Carvalho",
    role: "Estudante de TI",
    type: "Discente",
    email: "matheus@ifba.edu.br",
    initials: "MC",
    areas: ["Tecnologia", "Suporte"],
    bio: "Estudante colaborador em atividades de tecnologia do campus.",
    projects: [
      {
        name: "Suporte TI",
        description:
          "Apoio aos serviços e atendimento de tecnologia do campus.",
        icon: "▣",
        date: "12/06/2025",
        team: "2 pessoas",
        category: "Tecnologia",
      },
    ],
    collaborators: [["Pedro Santos", "Discente", "PS"]],
  },
  marcos: {
    name: "Marcos Santos",
    role: "Técnico de TI",
    type: "Técnico",
    email: "marcos@ifba.edu.br",
    initials: "MS",
    areas: ["Infraestrutura", "Suporte"],
    bio: "Técnico responsável pelo apoio à infraestrutura e aos serviços digitais.",
    projects: [
      {
        name: "Suporte TI",
        description:
          "Apoio aos serviços e atendimento de tecnologia do campus.",
        icon: "▣",
        date: "12/06/2025",
        team: "2 pessoas",
        category: "Tecnologia",
      },
    ],
    collaborators: [["Pedro Santos", "Discente", "PS"]],
  },
};

const modal = document.getElementById("profileModal");
const closeModal = () => {
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
};
function openProfile(id) {
  const person = people[id];
  if (!person || !modal) return;
  document.getElementById("modalName").textContent = person.name;
  document.getElementById("modalRole").textContent = person.role;
  document.getElementById("modalEmail").textContent = person.email;
  document.getElementById("modalType").textContent = person.type;
  document.getElementById("modalInitials").textContent = person.initials;
  document.getElementById("modalBio").textContent = person.bio;
  document.getElementById("modalAreas").innerHTML = person.areas
    .map((a) => `<span>${a}</span>`)
    .join("");
  document.getElementById("modalProjects").innerHTML = person.projects.length
    ? person.projects
        .map(
          (p) => `
    <article class="project-row">
      <div class="project-icon" aria-hidden="true">${p.icon}</div>
      <div><h4>${p.name}</h4><p>${p.description}</p><div class="project-meta"><span>▣ Atualizado em: ${p.date}</span><span>♟ Equipe: ${p.team}</span><span>◆ ${p.category}</span></div></div>
      <span class="project-arrow" aria-hidden="true">→</span>
    </article>`,
        )
        .join("")
    : `<p class="empty-state">Nenhum projeto vinculado a esta pessoa.</p>`;
  document.getElementById("modalCollaborators").innerHTML = person.collaborators
    .map(
      (c) => `
    <div class="collaborator"><div class="mini-avatar">${c[2]}</div><strong>${c[0]}</strong><small>${c[1]}</small></div>`,
    )
    .join("");
  document.getElementById("collaboratorCount").textContent =
    `${person.collaborators.length} pessoas`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  const close = modal.querySelector(".modal-close");
  if (close) close.focus();
}

document
  .querySelectorAll(".profile-open")
  .forEach((btn) =>
    btn.addEventListener("click", () => openProfile(btn.dataset.person)),
  );
if (modal) {
  modal.querySelector(".modal-close").addEventListener("click", closeModal);
  modal.querySelector(".modal-done").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });
}

const search = document.getElementById("peopleSearch");
const filters = document.querySelectorAll(".filter-chip");
let activeFilter = "Todos";
function filterPeople() {
  if (!search) return;
  const term = search.value.trim().toLocaleLowerCase("pt-BR");
  document.querySelectorAll(".person-card").forEach((card) => {
    const type = card.dataset.type;
    const content = (
      card.dataset.search +
      " " +
      card.textContent
    ).toLocaleLowerCase("pt-BR");
    card.hidden =
      (activeFilter !== "Todos" && type !== activeFilter) ||
      !content.includes(term);
  });
  document.querySelectorAll(".people-group").forEach((group) => {
    const visible = [...group.querySelectorAll(".person-card")].some(
      (card) => !card.hidden,
    );
    group.hidden = !visible;
  });
}
filters.forEach((btn) =>
  btn.addEventListener("click", () => {
    activeFilter = btn.dataset.filter;
    filters.forEach((item) => item.classList.toggle("selected", item === btn));
    filterPeople();
  }),
);
if (search) search.addEventListener("input", filterPeople);

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const opened = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(opened));
    menuToggle.setAttribute(
      "aria-label",
      opened ? "Fechar menu" : "Abrir menu",
    );
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.querySelector(".header-search input");
  const searchButton = document.querySelector(".header-search button");
  const cards = document.querySelectorAll(".system-card");
  const systemGrid = document.querySelector(".system-grid");

  if (!searchInput || !systemGrid || cards.length === 0) {
    console.error("Busca: campo ou cards não encontrados.");
    return;
  }

  function filtrarSistemas() {
    const termo = searchInput.value
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    let encontrados = 0;

    cards.forEach((card) => {
      const conteudo = card.textContent
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

      const corresponde = conteudo.includes(termo);

      card.hidden = !corresponde;

      if (corresponde) encontrados++;
    });

    let mensagem = systemGrid.querySelector(".search-empty");

    if (encontrados === 0) {
      if (!mensagem) {
        mensagem = document.createElement("p");
        mensagem.className = "search-empty";
        mensagem.textContent = "Nenhum sistema encontrado.";
        systemGrid.appendChild(mensagem);
      }
    } else if (mensagem) {
      mensagem.remove();
    }
  }

  searchInput.addEventListener("input", filtrarSistemas);

  searchButton?.addEventListener("click", filtrarSistemas);
});
