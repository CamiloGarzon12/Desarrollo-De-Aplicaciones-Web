# 🌿 El Gusano de la Guayaba - Plataforma Educativa

Página web educativa moderna sobre el gusano de la guayaba (*Carmenta theobromae*), diseñada para estudiantes, agricultores y personas interesadas en aprender sobre plagas agrícolas que afectan cultivos frutales.

![Plataforma Educativa](https://img.shields.io/badge/Educación-Agrícola-green)
![React](https://img.shields.io/badge/React-18.3.1-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.12-cyan)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue)

---

## 📋 Contenido del Proyecto

Esta plataforma educativa incluye:

✅ **Sección Hero** - Introducción impactante con llamado a la acción  
✅ **Información General** - Descripción científica del insecto  
✅ **Ciclo de Vida** - Timeline visual con las 4 etapas de desarrollo  
✅ **Daños al Cultivo** - Síntomas, identificación e impacto económico  
✅ **Métodos de Control** - Estrategias culturales, biológicas, químicas e integradas  
✅ **Recursos Educativos** - Guías, manuales y consejos agrícolas  
✅ **Formulario de Contacto** - Para consultas y dudas  
✅ **Footer Completo** - Enlaces, recursos y redes sociales  

---

## 🚀 Guía de Instalación Paso a Paso

### **Paso 1: Requisitos Previos**

Antes de comenzar, asegúrate de tener instalado en tu computadora:

#### **Node.js (versión 18 o superior)**
1. Ve a [https://nodejs.org/](https://nodejs.org/)
2. Descarga la versión **LTS** (recomendada)
3. Ejecuta el instalador y sigue las instrucciones
4. Verifica la instalación abriendo una terminal y escribiendo:
   ```bash
   node --version
   npm --version
   ```
   Deberías ver los números de versión instalados.

#### **Visual Studio Code (recomendado)**
1. Ve a [https://code.visualstudio.com/](https://code.visualstudio.com/)
2. Descarga el instalador para tu sistema operativo
3. Instala el programa siguiendo las instrucciones

---

### **Paso 2: Descargar el Proyecto**

#### **Opción A: Descargar ZIP**
1. Descarga el archivo ZIP del proyecto
2. Descomprímelo en una carpeta de tu preferencia, ejemplo:
   - **Windows**: `C:\Proyectos\guayaba-educacion`
   - **Mac/Linux**: `~/Proyectos/guayaba-educacion`

#### **Opción B: Clonar con Git (si tienes Git instalado)**
```bash
git clone [URL-del-repositorio]
cd guayaba-educacion
```

---

### **Paso 3: Abrir el Proyecto en Visual Studio Code**

1. Abre **Visual Studio Code**
2. En el menú superior, selecciona:
   - **Archivo** → **Abrir Carpeta** (Windows)
   - **File** → **Open Folder** (Mac/Linux)
3. Navega hasta la carpeta donde descomprimiste el proyecto
4. Haz clic en **Seleccionar carpeta**
5. Espera a que VS Code cargue todos los archivos del proyecto

---

### **Paso 4: Abrir la Terminal Integrada**

1. En Visual Studio Code, ve al menú:
   - **Ver** → **Terminal** (o presiona **Ctrl + `** en Windows/Linux)
   - **View** → **Terminal** (o presiona **Cmd + `** en Mac)
2. Se abrirá una terminal en la parte inferior de VS Code
3. Verifica que estás en la carpeta correcta del proyecto

---

### **Paso 5: Instalar las Dependencias**

En la terminal que acabas de abrir, escribe el siguiente comando y presiona **Enter**:

```bash
npm install
```

**¿Qué hace este comando?**
- Descarga e instala todas las librerías y herramientas necesarias para el proyecto
- Este proceso puede tomar **2-5 minutos** dependiendo de tu conexión a internet
- Verás muchas líneas de texto mientras se descargan los paquetes

**Espera hasta que veas** el símbolo del prompt de nuevo (ejemplo: `C:\Proyectos\guayaba-educacion>`)

---

### **Paso 6: Iniciar el Servidor de Desarrollo**

Una vez que termine la instalación, escribe este comando en la terminal:

```bash
npm run dev
```

**¿Qué hace este comando?**
- Inicia un servidor local de desarrollo
- Compila el proyecto y lo prepara para visualizarse en el navegador

**Verás un mensaje similar a:**
```
  VITE v6.3.5  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

---

### **Paso 7: Abrir en el Navegador**

1. Abre tu navegador web favorito (Chrome, Firefox, Edge, Safari)
2. En la barra de direcciones, escribe:
   ```
   http://localhost:5173
   ```
3. Presiona **Enter**
4. **¡Listo!** 🎉 Deberías ver la página educativa sobre el gusano de la guayaba funcionando

---

## 🎨 Estructura del Proyecto

```
guayaba-educacion/
│
├── src/                          # Código fuente
│   ├── app/
│   │   ├── components/           # Componentes React
│   │   │   ├── HeroSection.tsx           # Sección principal/hero
│   │   │   ├── InfoGeneralSection.tsx    # Información general
│   │   │   ├── CicloVidaSection.tsx      # Ciclo de vida del insecto
│   │   │   ├── DanosSection.tsx          # Daños al cultivo
│   │   │   ├── ControlSection.tsx        # Métodos de control
│   │   │   ├── RecursosSection.tsx       # Recursos educativos
│   │   │   ├── ContactoSection.tsx       # Formulario de contacto
│   │   │   └── Footer.tsx                # Pie de página
│   │   │
│   │   └── App.tsx               # Componente principal
│   │
│   ├── styles/                   # Estilos CSS
│   └── index.html                # HTML base
│
├── package.json                  # Configuración y dependencias
├── vite.config.ts                # Configuración de Vite
├── tsconfig.json                 # Configuración de TypeScript
└── README.md                     # Este archivo
```

---

## 🛠️ Comandos Disponibles

Una vez que el proyecto está configurado, puedes usar estos comandos en la terminal:

| Comando | Descripción |
|---------|-------------|
| `npm install` | Instala todas las dependencias del proyecto |
| `npm run dev` | Inicia el servidor de desarrollo (modo local) |
| `npm run build` | Crea la versión optimizada para producción |
| `npm run preview` | Previsualiza la versión de producción localmente |

---

## ⚡ Modo de Desarrollo

### **Ver Cambios en Tiempo Real**

1. Deja el servidor corriendo (`npm run dev` debe estar activo)
2. Abre cualquier archivo `.tsx` en la carpeta `src/app/components/`
3. Realiza cambios en el código
4. Guarda el archivo (**Ctrl + S** o **Cmd + S**)
5. El navegador se actualizará **automáticamente** con tus cambios ✨

### **Detener el Servidor**

Para detener el servidor de desarrollo:
1. Ve a la terminal donde está corriendo
2. Presiona **Ctrl + C**
3. Si te pregunta, escribe **S** o **Y** y presiona **Enter**

---

## 🎯 Características Técnicas

- ⚛️ **React 18.3.1** - Framework moderno de JavaScript
- 🎨 **Tailwind CSS 4.1.12** - Framework de estilos utility-first
- 📱 **Diseño Responsive** - Se adapta a móviles, tablets y escritorio
- 🚀 **Vite** - Build tool ultrarrápido
- 🎭 **TypeScript** - Tipado estático para mayor seguridad
- 🎪 **Lucide React** - Iconos modernos y ligeros
- ♿ **Accesible** - Cumple con estándares de accesibilidad web

---

## 🐛 Solución de Problemas Comunes

### **Error: "npm no se reconoce como comando"**

**Problema:** Node.js no está instalado correctamente.

**Solución:**
1. Verifica que Node.js esté instalado: abre una terminal nueva y escribe `node --version`
2. Si no funciona, descarga e instala Node.js desde [nodejs.org](https://nodejs.org/)
3. Reinicia Visual Studio Code después de instalar Node.js

---

### **Error al ejecutar `npm install`**

**Problema:** Errores durante la instalación de dependencias.

**Solución:**
1. Cierra Visual Studio Code
2. Elimina la carpeta `node_modules` (si existe)
3. Elimina el archivo `package-lock.json` (si existe)
4. Abre VS Code nuevamente
5. Ejecuta `npm install` otra vez

---

### **El navegador muestra una página en blanco**

**Problema:** El servidor no está corriendo o hay un error en el código.

**Solución:**
1. Verifica que el comando `npm run dev` esté corriendo en la terminal
2. Revisa la terminal en busca de mensajes de error
3. Asegúrate de estar accediendo a `http://localhost:5173`
4. Intenta refrescar la página con **Ctrl + F5** (o **Cmd + Shift + R** en Mac)

---

### **Puerto 5173 ya está en uso**

**Problema:** Ya hay otro proceso usando ese puerto.

**Solución:**
1. Cierra otras instancias del proyecto que puedan estar corriendo
2. O usa el puerto alternativo que Vite sugiere automáticamente (ejemplo: 5174)

---

## 📚 Recursos Adicionales

### **Aprender más sobre las tecnologías usadas:**

- [Documentación de React](https://react.dev/)
- [Documentación de Tailwind CSS](https://tailwindcss.com/docs)
- [Guía de Vite](https://vitejs.dev/guide/)
- [TypeScript para principiantes](https://www.typescriptlang.org/docs/)

### **Tutoriales en español:**

- [React desde cero](https://es.react.dev/learn)
- [Tailwind CSS en español](https://tailwindcss.com/)

---

## 🌐 Despliegue en Producción

Para compartir tu proyecto en internet:

### **Opción 1: Netlify (Gratis y fácil)**
1. Crea una cuenta en [Netlify](https://www.netlify.com/)
2. Arrastra la carpeta `dist` (después de ejecutar `npm run build`)
3. Tu sitio estará en línea en segundos

### **Opción 2: Vercel (Gratis y fácil)**
1. Crea una cuenta en [Vercel](https://vercel.com/)
2. Conecta tu repositorio de GitHub
3. Vercel desplegará automáticamente

---

## 📝 Personalización

Para personalizar el contenido:

1. **Cambiar textos:** Edita los archivos `.tsx` en `src/app/components/`
2. **Cambiar colores:** Modifica las clases de Tailwind (busca clases como `bg-green-600`, `text-blue-500`)
3. **Cambiar imágenes:** Reemplaza las URLs de Unsplash por tus propias imágenes
4. **Agregar secciones:** Crea nuevos componentes en la carpeta `components/`

---

## 📧 Soporte y Contacto

Si tienes preguntas o necesitas ayuda:

- 📧 Email: consultas@guayabainfo.com
- 🐛 Reportar problemas: [Abrir un issue]
- 💬 Dudas sobre el proyecto: [Iniciar discusión]

---

## 📄 Licencia

Este proyecto es de código abierto y tiene fines educativos.

---

## ✨ Agradecimientos

- Imágenes proporcionadas por [Unsplash](https://unsplash.com/)
- Iconos de [Lucide Icons](https://lucide.dev/)
- Construido con ❤️ para la educación agrícola

---

## 🎓 Propósito Educativo

Esta plataforma tiene fines estrictamente educativos e informativos sobre el manejo integrado de plagas en cultivos de guayaba. Para diagnósticos específicos y recomendaciones personalizadas, consulte con profesionales agronómicos certificados.

---

**¡Gracias por usar esta plataforma educativa! 🌿🐛📚**

---

*Última actualización: Marzo 2026*
