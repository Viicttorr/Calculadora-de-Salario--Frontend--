# 💻 Calculadora de Salario --Frontend-- (React + Bootstrap)

Aplicación web desarrollada en **React** con **Bootstrap** como parte de la Evaluación Sumativa 3 de Frontend.  
El proyecto consiste en un **formulario interactivo** para calcular la **Renta Líquida** de colaboradores, aplicando validaciones y operaciones sobre datos almacenados en **arreglos**.

---

## 🚀 Funcionalidades principales

- **Formulario de ingreso de datos**:
  - Nombre
  - Apellido
  - Renta Bruta
  - 7% Salud (cálculo automático: `renta_bruta * 0.07`)
  - AFP (cálculo automático: `renta_bruta * 0.13`)
  - Renta Líquida (cálculo automático: `renta_bruta - salud - afp`)
  - Fecha de ingreso
  - Antigüedad laboral

- **Operaciones CRUD**:
  - Crear nuevas entradas
  - Modificar datos existentes
  - Eliminar registros
  - Listar todas las tareas en pantalla

- **Validaciones**:
  - No permite valores nulos
  - Mensajes de error mostrados en pantalla

- **Diseño con Bootstrap**:
  - Interfaz clara, responsiva y legible
  - Uso de componentes reutilizables

---

## 🎯 Objetivos de aprendizaje

1. Desarrollar una aplicación web con **React**.  
2. Almacenar y gestionar datos en **arreglos**.  
3. Implementar operaciones CRUD en frontend.  
4. Aplicar validaciones y retroalimentación visual.  
5. Usar **Bootstrap** para mejorar la experiencia de usuario.  
6. Mantener código claro, eficiente y legible:
   - Variables descriptivas
   - Funciones claras
   - Componentes reutilizables

---

## 🛠️ Tecnologías utilizadas

- **React**
- **Bootstrap**
- **Node.js**
- **JavaScript (ES6+)**
- **HTML5 / CSS3**

---

## 📂 Estructura del proyecto

- `/src/components/` → Componentes de React (Formulario, Lista, etc.).  
- `/src/App.js` → Lógica principal de la aplicación.  
- `/src/index.html` → Punto de entrada del proyecto.  
- `/public/` → Archivos estáticos e ícono de la aplicación.  

---

## ⚙️ Instalación y ejecución

1. Clonar el repositorio.
2. Instalar Node.js.
3. Instalar dependencias:
   - npm install
4. Ejecutar la aplicación:
   - npm run dev
5. Abrir en navegador:
   - http://localhost:xxxx/

---

## 👨‍💻 Actividad demostrada
- Creación de formulario con React y Bootstrap.
- Cálculo automático de renta líquida.
- Validaciones de campos obligatorios.
- Operaciones CRUD sobre datos en arreglos.
- Interfaz clara y responsiva.

---

## 📜 Licencia
Este proyecto se distribuye bajo la licencia MIT.
Puedes usarlo, modificarlo y compartirlo libremente, siempre mencionando la autoría original.
