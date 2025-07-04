# App de simulación de Ecommerce para prueba tecnica

## Descripción
Aplicación desarrollada con Django rest framework, React y PostgreSQL para simular un ecommerce
### Link a vídeo
[Vídeo mostrando la app](https://youtu.be/77dloM8alzU)

## Características
En esta App podrás hacer:
- Listado de productos
- Ver producto detallado
- Agregar producto al carrito desde el listado de productos o desde el detalle de producto
- Ver carrito y modificar las cantidades (Se actualizan los subtotales y total dinamicamente)
- Confirmar carrito y generar orden de pedido
- Ver ordenes (Id, fecha y total)
- Ver detalle de orden (todos los productos incluidos y sus precios)
- Los usuarios admin pueden crear, editar o eliminar productos

## Tecnologías usadas
- Backend
  -  Django, Django Rest Framework, protección de rutas y autenticación JWT
  - PostgreSQL: La app se conecta a una base de datos posgres
- Frontend
  - React: creada con vite
  - TypeScript: Para un mejor tipado y control de la app
  - React router dom: Para navegar entre diferentes páginas
  - Zustand: Para el manejo de estados y acciones globales
  - React hook form: Para trabajar con formularios de manera ágil
  - Zod: Definir esquemas para typar la información recibida de la API
  - Toastify: Para mostrar notificaciones
  - Tailwind: Dar estilos a la App
  - Axios: Para manejar las peticiones de la API

> [!IMPORTANT]
> Sigue atentamente los siguientes pasos para correr esta app en tu computador:

## Pasos

### Descarga los archivos de la app e instala el interprete de python
- Clona este repositorio abriendo cualquier bash y escribiendo el siguiente comando `https://github.com/JestebanPedraza/pruebatecnica-coguasimales.git`
- Instala python en su versión 3.10+
- 
### Configuración del Backend:
- Abre el repositorio recién creado y navega hasta el directorio ./backend
- Crea el entorno virtual de tu preferencia, si lo haces con el módulo virtualenv sigue estos pasos:
    - Estando en `./backend` abre una terminal y ejecuta `pip install virtualenv`
    - Activa tu entorno virtual escribiendo `.\venv\Scripts\activate`
    - Instala las dependencias registradas en el archivo requirements.txt (Puedes instalarlas todas con el siguiente comando `pip instal -r .\requirements.txt`
- Ejecuta el siguiente código para activar el servidor `python manage.py runserver`
Con esto corremos nuestra API sin embargo ningún EndPoint funcionará porque aún falta configurar la base de datos

### Configurar Base de datos:
- Instala PostgreSQL en tu dispositivo `https://www.postgresql.org/download/`
- instala pg admin para acceder al panel de administrador de PostgreSQL `https://www.pgadmin.org/download/`
- Abre pgAdmin y crea una base de datos con el nombre de tu preferencia
Ten en cuenta el nombre de usuario y contraseña que configuraste al instalar PostgeSQL

### Variables de entorno
- Para poder configurar la base de datos y algunas variables imporntantes en django tienes que crear un archivo .env en el directorio backend/. Ahí tienes que copiar el contenido de la template .env.template y colocar los nombres correspondientes a tus configuraciones.
- También debes crear un archivo .env.local en la carpeta frontend/ecommerce y colocar la dirección IP y puerto que utilice el servidor, puedes guiarte de esta templete `VITE_API_URL=http://127.0.0.1:{puerto}/api`

### Frontend
- En una nueva terminal navega hasta la carpeta frontend/ecommerce y ejecuta el siguiente comando `npm install`
- El paso anterior instalará todos los paquetes necesarios para ejecutar la app

## Ejecución
Finalmente debes correr tanto el backend como el frontend. Abre dos terminales y en una de ellas navega hasta /backend, activa tu entorno virtual `.\venv\Scripts\activate` y luego `python manage.py runserver`, por último crea un super usuario de django (admin del sitio) `python manage.py createsuperuser`. Para finalizar en la otra terminal navega hasta frontend/ecommerce y ejecuta `npm run dev`, copia el enlace que muestra la terminal para acceder a la app.
