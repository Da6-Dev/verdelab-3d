<div align="center">
  <img src="cover.png?v=2" alt="VerdeLab 3D Cover" width="100%" />

  <h1>🍃 VerdeLab 3D | Interactive Digital Experience</h1>
  <p><b>3D concept landing page for the fictional botanical beverage brand VerdeLab, showcasing real-time WebGL interactivity with React Three Fiber.</b></p>

  <p>
    <a href="https://da6-dev.github.io/verdelab-3d/" target="_blank">
      <img src="https://img.shields.io/badge/Live%20Demo-2563EB?style=for-the-badge&logo=githubpages&logoColor=white" alt="Live Demo" />
    </a>
    <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
    <img src="https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white" alt="Three.js" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="MIT License" />
  </p>

  <p><a href="README.md">🇧🇷 Ler em Português</a></p>
</div>

---

## 🏗️ 3D Rendering Pipeline

```mermaid
flowchart LR
  CV["HTML5 Canvas 2D\n(Procedural Label)"] --> TX["THREE.CanvasTexture"]
  TX --> M["SodaCan.jsx\n(Mesh + PBR Material)"]
  M --> R3F["React Three Fiber\n(OrbitControls + Lights)"]
  R3F --> UI["React + Tailwind CSS\n(Framer Motion SPA)"]
```

## ✨ Key Features

- **Interactive 3D View:** 360° orbitable can powered by **React Three Fiber**.
- **Procedural Label:** Runtime-generated texture using `THREE.CanvasTexture`.
- **Smooth Motion:** Transitions animated with **Framer Motion**.
- **Responsive SPA:** Built with **Tailwind CSS** and **React Router DOM**.

## 💻 Running Locally

```bash
git clone https://github.com/Da6-Dev/verdelab-3d.git
cd verdelab-3d
npm install
npm run dev
```

## 📄 License

Licensed under the [MIT](LICENSE) License.
