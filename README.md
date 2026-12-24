<div align="center">
  <img src="cover.png?v=2" alt="VerdeLab 3D Cover" width="100%" />

  <h1>🍃 VerdeLab 3D | Experiência Digital Interativa</h1>
  <p><b>Landing page conceitual em 3D para a marca fictícia de bebidas botânicas VerdeLab, demonstrando interatividade WebGL em tempo real com React Three Fiber.</b></p>

  <p>
    <a href="https://da6-dev.github.io/verdelab-3d/" target="_blank">
      <img src="https://img.shields.io/badge/Live%20Demo-2563EB?style=for-the-badge&logo=githubpages&logoColor=white" alt="Live Demo" />
    </a>
    <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
    <img src="https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white" alt="Three.js" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="MIT License" />
    <a href="https://github.com/Da6-Dev/verdelab-3d/actions/workflows/deploy.yml"><img src="https://github.com/Da6-Dev/verdelab-3d/actions/workflows/deploy.yml/badge.svg" alt="Deploy" /></a>
  </p>
  <p><a href="README.en.md">🇺🇸 Read in English</a></p>
</div>

---

## 🏗️ Pipeline de Renderização 3D

```mermaid
flowchart LR
  CV["HTML5 Canvas 2D"] --> TX["THREE.CanvasTexture"]
  TX --> M["SodaCan.jsx"]
  M --> R3F["React Three Fiber"]
  R3F --> UI["React + Tailwind SPA"]
```

## 🚀 Sobre o Projeto

Aplicação web conceitual desenvolvida para portfólio, demonstrando habilidades em **Front-end Avançado** ao unir design responsivo com elementos 3D interativos.

A aplicação renderiza uma lata 3D com **textura procedural gerada via Canvas**, permitindo explorar o produto em 360 graus diretamente no navegador — sem depender de arquivos externos de marca.

### ✨ Funcionalidades Principais

* **Visualização 3D Interativa:** Renderização com **React Three Fiber** e controles de órbita.
* **Rótulo Procedural:** Textura gerada em runtime com `THREE.CanvasTexture`.
* **Animações Fluidas:** Transições de página e elementos animados com **Framer Motion**.
* **Design Responsivo:** Layout adaptável para Mobile e Desktop com **Tailwind CSS**.
* **Roteamento SPA:** Navegação com **React Router DOM**.

---

## 💻 Como Rodar o Projeto

Pré-requisitos: [Node.js](https://nodejs.org/) instalado.

```bash
git clone https://github.com/Da6-Dev/verdelab-3d.git
cd verdelab-3d
npm install
npm run dev
```

O projeto estará disponível em `http://localhost:5173`.

---

## 📂 Estrutura de Pastas

```text
src/
├── assets/         # SVGs estáticos
├── components/     # Navbar, Footer e componentes reutilizáveis
├── pages/          # Páginas da aplicação (Home, About, Products...)
├── SodaCan.jsx     # Modelo 3D da lata com textura procedural
├── App.jsx         # Rotas e layout principal
└── main.jsx        # Ponto de entrada
```

---

## 📝 Licença

Este projeto é um conceito de portfólio sob a licença [MIT](LICENSE).

---

Desenvolvido por **Davi Passos** — [LinkedIn](https://www.linkedin.com/in/davipsss/) | [GitHub](https://github.com/Da6-Dev) | [Demo ao vivo](https://da6-dev.github.io/verdelab-3d/)
