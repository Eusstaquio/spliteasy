# SplitEasy

**SplitEasy** es una aplicación web para dividir gastos compartidos entre amigos, compañeros de piso o de viaje. Creas un grupo, apuntas quién pagó qué, y la app te dice cuánto debe cada persona, sin hojas de cálculo ni cuentas a mano.

> Estado: ✅ versión 1 funcionando en local. Este proyecto se está construyendo desde cero, paso a paso.

---

## 🎯 Objetivo

Cuando varias personas comparten gastos (una cena, un viaje, el alquiler), siempre aparece la misma pregunta: *"¿quién le debe cuánto a quién?"*. SplitEasy responde a esa pregunta de la forma más simple posible:

1. **Sin registro**: no hace falta crear una cuenta. Un grupo es accesible con su enlace.
2. **Rápido de usar**: añadir un gasto debe tomar menos de 10 segundos.
3. **Claro**: en todo momento se ve el balance de cada persona.

Además, el proyecto tiene un objetivo personal: aprender a construir una aplicación full-stack completa con buenas prácticas (tipado, base de datos, commits pequeños y una evolución por versiones).

## 💡 Inspiración

La idea está inspirada en [Spliit](https://github.com/spliit-app/spliit), una alternativa open source a Splitwise. SplitEasy **no es un fork**: todo el código está escrito desde cero, con un alcance más pequeño y su propio diseño.

---

## ✅ Versión 1

La v1 es deliberadamente pequeña: lo mínimo para que la app sea útil de verdad.

- [x] **Crear un grupo** con un nombre y una lista de participantes.
- [x] **Añadir gastos** con descripción, importe y quién lo pagó. El gasto se reparte **a partes iguales** entre todos los participantes del grupo.
- [x] **Ver la lista de gastos** del grupo.
- [x] **Ver los balances**: cuánto ha pagado cada persona, cuánto le corresponde pagar y, por tanto, cuánto debe o le deben.

Ejemplo: Ana, Luis y Marta van a cenar. Ana paga 30 €. A cada uno le corresponden 10 €, así que Luis y Marta le deben 10 € a Ana.

## 🗺️ Roadmap (versiones futuras)

### Versión 2: mejoras de uso
- Editar y borrar gastos.
- Registrar **reembolsos** (los pagos que se hacen para saldar deudas).
- Sugerir **quién paga a quién** para saldar todo con el mínimo de transferencias.
- Elegir **qué participantes** entran en cada gasto (no siempre son todos).
- Indicar **"quién soy"** al abrir un grupo.
- Compartir el grupo por enlace y marcar grupos como **favoritos**.
- **Buscar** gastos.
- **Categorías** de gastos (comida, transporte, alojamiento…).

### Versión 3: funciones avanzadas
- Repartos **desiguales** (por porcentajes, por partes o por importes exactos).
- App instalable en el móvil (**PWA**).
- **Traducciones** a varios idiomas.

### Versión 4: servicios externos
- **Adjuntar imágenes** a los gastos (tickets, facturas) con almacenamiento en la nube.
- **Escanear tickets con IA** para rellenar el gasto automáticamente.
- **Gastos recurrentes** (alquiler, suscripciones).
- **Importar** datos desde Splitwise.

---

## 🛠️ Stack tecnológico

| Pieza | Tecnología | Por qué |
|---|---|---|
| Framework | [Next.js](https://nextjs.org/) (App Router) | Frontend y backend en un solo proyecto. |
| Lenguaje | [TypeScript](https://www.typescriptlang.org/) | Errores detectados antes de ejecutar el código. |
| Base de datos | [SQLite](https://www.sqlite.org/) | Un solo archivo, sin servidores ni Docker. |
| ORM | [Prisma](https://www.prisma.io/) | Define las tablas en un esquema y las consulta con tipos. |
| Estilos | [Tailwind CSS](https://tailwindcss.com/) | Diseño rápido con clases utilitarias. |
| Tests | [Vitest](https://vitest.dev/) | Pruebas rápidas de la lógica de balances. |

## 🚀 Cómo ejecutarlo en local

Necesitas [Node.js](https://nodejs.org/) 20.19 o superior (recomendado: 22 LTS).

```bash
# 1. Instalar dependencias (también genera el cliente de Prisma)
npm install

# 2. Crear el archivo de variables de entorno
cp .env.example .env

# 3. Crear la base de datos SQLite con las tablas
npm run db:migrate

# 4. Arrancar la app en modo desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Otros comandos útiles:

| Comando | Qué hace |
|---|---|
| `npm test` | Ejecuta los tests de la lógica de balances. |
| `npm run lint` | Revisa el código con ESLint. |
| `npm run db:studio` | Abre Prisma Studio para ver y editar la base de datos en el navegador. |
| `npm run build` | Compila la app para producción. |

## 📁 Estructura del proyecto

```
prisma/
  schema.prisma        # Modelo de datos: Group, Participant, Expense
  migrations/          # Historial de cambios de la base de datos
src/
  app/                 # Páginas y rutas (App Router de Next.js)
    page.tsx           # Inicio: lista de grupos
    groups/new/        # Crear grupo
    groups/[groupId]/  # Detalle del grupo: balances y gastos
      expenses/new/    # Añadir gasto
  components/          # Componentes de React reutilizables
  lib/
    prisma.ts          # Conexión a la base de datos
    money.ts           # Convertir y formatear importes (en centavos)
    balances.ts        # Cálculo de balances (+ tests)
```

### Decisiones de diseño

- **Importes en centavos**: se guardan como enteros (`1250` = 12,50) para evitar errores de redondeo con decimales.
- **Reparto exacto**: si un gasto no se divide exacto (10 entre 3), los centavos sobrantes se asignan uno a uno, así la suma de los balances siempre es cero.
- **Server Actions**: los formularios llaman directamente a funciones del servidor, sin necesidad de crear una API REST.
- **Sin login**: en la v1 la página de inicio muestra todos los grupos de la base de datos. Antes de publicar la app en internet habrá que cambiarlo (ver roadmap: compartir por enlace).

## 📄 Licencia

MIT
