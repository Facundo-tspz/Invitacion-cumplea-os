# Especificaciones del Proyecto: Invitación de Cumpleaños Web Animada

## 1. Contexto del Proyecto

* **Tipo de producto:** Página web interactiva (tarjeta de invitación digital animada).
* **Destinataria:** Mujer (celebración de cumpleaños).
* **Enfoque de diseño:** Estética femenina, delicada, elegante y moderna, centrada en una paleta de rosa pastel con alto contraste para garantizar legibilidad en dispositivos móviles.
* **Experiencia de usuario (UX) y Animaciones:**
  * Diseño *mobile-first* (pensado principalmente para abrirse desde enlaces compartidos por WhatsApp o redes sociales).
  * Animaciones fluidas y sutiles: entradas suaves al hacer scroll (*fade-in* y desplazamiento ligero), elementos decorativos con flotación lenta y microinteracciones en botones (ej. confirmar asistencia, ver ubicación, agendar evento).
  * Evitar efectos visualmente saturados o parpadeos bruscos que dificulten la lectura de los datos del evento.
* **Secciones clave esperadas:**
  * Portada con animación de apertura, nombre de la homenajeada y edad/motivo.
  * Fecha, hora y cuenta regresiva.
  * Ubicación con enlace directo a mapa.
  * Código de vestimenta (*dress code*) o detalles adicionales.
  * Botón/formulario de confirmación de asistencia (RSVP).

---

## 2. Paleta de Colores Principal (Rosa Pastel & Borgoña Elegante)

Esta paleta equilibra la suavidad del rosa pastel con tonos profundos para textos y botones, cumpliendo con estándares de accesibilidad y contraste.

| Rol en la interfaz | Nombre del color | Código HEX | Uso recomendado |
| :--- | :--- | :--- | :--- |
| **Fondo principal** | Rosa pastel suave | `#FCE8EE` | Fondo base de la página y secciones generales. |
| **Superficie / Tarjeta** | Blanco crema cálido | `#FFFDF9` | Contenedores de información, tarjetas de fecha/lugar y formularios. |
| **Color primario** | Rosa empolvado | `#E598B0` | Bordes decorativos, ilustraciones, divisores y acentos animados. |
| **Acento / CTA** | Frambuesa / Vino suave | `#9E3B5B` | Botones principales (RSVP, Ver mapa), íconos activos y títulos destacados. |
| **Texto principal** | Ciruela oscuro | `#3A1E28` | Tipografía de cuerpo, horarios, direcciones y textos de lectura crítica. |
| **Texto secundario** | Malva grisáceo oscuro | `#6E4B57` | Subtítulos, etiquetas auxiliares y notas al pie. |

---

## 3. Paletas Alternativas (Opcionales)

### Variante A: Rosa Pastel & Champagne Dorado (Festiva y luminosa)
* **Fondo principal:** `#F9E4EC` (Rosa pastel perla)
* **Superficie / Tarjeta:** `#FFFBF5` (Marfil claro)
* **Color primario:** `#F2A7C3` (Rosa chicle pastel)
* **Acento / Destellos:** `#B8862D` (Dorado antiguo para marcos, partículas o detalles festivos)
* **Texto principal:** `#2E2629` (Carbón cálido)

### Variante B: Rosa Pastel & Verde Salvia (Fresca y orgánica)
* **Fondo principal:** `#FBEBF0` (Rosa pastel muy claro)
* **Superficie / Tarjeta:** `#FDFCFA` (Blanco hueso)
* **Color primario:** `#EE9EB8` (Rosa pastel)
* **Acento / CTA:** `#4A6B5D` (Verde salvia oscuro)
* **Texto principal:** `#29302D` (Gris grafito)

---

## 4. Variables CSS de Referencia

```css
:root {
  --bg-primary: #FCE8EE;
  --bg-surface: #FFFDF9;
  --color-primary: #E598B0;
  --color-accent: #9E3B5B;
  --text-primary: #3A1E28;
  --text-secondary: #6E4B57;
}
```