# Centro Oftalmológico Santa Lucía

Landing page oficial preparada para desplegarse en Vercel con Vite y React.

## Contenido

- Servicios médicos y ópticos.
- Equipo de especialistas.
- Matriz, Sucursal y Bombolí Shopping.
- Buscador de campañas para 26 ciudades.
- Testimonio en video.
- Formulario y botones conectados a WhatsApp.
- Diseño adaptable a computadora, tablet y celular.

## Probar el proyecto localmente

Necesitas Node.js 22 o superior.

```bash
npm install
npm run dev
```

Después abre la dirección que aparezca en la terminal.

## Comprobar la versión de producción

```bash
npm run build
npm run preview
```

La compilación final se genera dentro de la carpeta `dist`.

## Publicar en Vercel mediante GitHub

1. Crea un repositorio nuevo en GitHub.
2. Sube todos los archivos de esta carpeta, excepto `node_modules` y `dist`.
3. Entra en https://vercel.com/new e inicia sesión con GitHub.
4. Importa el repositorio.
5. Verifica la configuración:
   - Framework Preset: `Vite`
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
6. Presiona `Deploy`.

## Conectar un dominio propio

1. Abre el proyecto en Vercel.
2. Entra en `Settings` y luego en `Domains`.
3. Agrega el dominio principal y su variante con `www`.
4. Copia en el proveedor del dominio los registros DNS que indique Vercel.
5. Espera hasta que Vercel muestre `Valid Configuration`.

Vercel generará automáticamente el certificado HTTPS cuando el dominio quede
configurado correctamente.

## Datos incorporados

- Teléfono y WhatsApp: 099 849 1526.
- Correo: santalucia202222@hotmail.com.
- Matriz: Av. Quito y Río Chimbo, frente al Banco del Austro.

Las direcciones exactas y horarios de Sucursal y Bombolí Shopping se consultan
por WhatsApp hasta que se incorporen los datos definitivos.
