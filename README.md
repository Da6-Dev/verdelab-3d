<p align="center">
  <img src="cover.png" alt="verdelab-3d cover" width="100%" />
</p>

# 🍃 VerdeLab 3D | Experiência Digital Interativa

> Landing page conceitual em 3D para a marca fictícia de bebidas botânicas **VerdeLab**, demonstrando interatividade WebGL em tempo real com React Three Fiber.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Three.js](https://img.shields.io/badge/Three.js-black?style=for-the-badge&logo=three.js&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)

---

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

Este projeto é um conceito de portfólio sob licença MIT.

---

Desenvolvido por **Davi Passos** — [LinkedIn](https://www.linkedin.com/in/davipsss/) | [GitHub](https://github.com/Da6-Dev)
