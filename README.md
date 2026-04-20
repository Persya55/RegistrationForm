# 📱 Registration Form - React Native

Un formulario de registro avanzado construido con **React Native (Expo)** y **TypeScript**, enfocado en la validación de datos en tiempo real y en la mejor experiencia de usuario para garantizar la integridad de los datos de entrada.

## ✨ Características y Retos Completados

* **Validaciones en Tiempo Real:** Todos los campos se validan en vivo mientras el usuario interactúa con ellos o modifica el texto utilizando `useEffect`.
* **Archivos Separados:** La lógica de validación ha sido limpiamente abstraída en el archivo `src/utils/validators.ts` para mejorar la escalabilidad y mantenibilidad.
* **Indicador Dinámico de Contraseña:** Un medidor visual detecta la fortaleza (Débil, Media o Fuerte) basándose en la longitud mínima, mayúsculas, y caracteres especiales.
* **Feedbacks Visuales:**
    * Mensajes de error puntuales de color rojo debajo de los respectivos campos.
    * Íconos representativos automáticos (✅ y ❌) de acuerdo a la validez de la respectiva validación para ofrecer un buen UX.
* **Seguridad y Accesibilidad:** Se implementó compatibilidad para ocultar o subir el scroll usando `KeyboardAvoidingView` frente al teclado nativo en los móviles.

## 📷 Captura de Pantalla

Demostración del la interfaz con sus marcadores e indicador:

![Captura del formulario completado](C:\Users\USUARIO\.gemini\antigravity\brain\3ff25ec3-ba7a-4654-8842-2d8fe4ccd9cf\registration_form_screenshot_1776660156789.png)

## 🚀 Inicio Rápido

1. Ingresa a la carpeta del proyecto:
   ```bash
   cd moviles/RegistrationForm
   ```
2. Instala cualquier dependencia faltante y arranca el entorno:
   ```bash
   npm start
   ```
