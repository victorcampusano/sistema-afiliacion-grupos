# Backend - Sistema de Afiliación

API REST construida en PHP para el sistema de afiliación a grupos.

## 🚀 Instalación

1. Copiar carpeta a servidor web
2. Ejecutar `install.sql`
3. Configurar `database.php`
4. Instalar dependencias: `composer install`

## 📡 Endpoints

### Autenticación
- `POST /api/auth/login.php` - Login administrador

### Grupos
- `GET /api/grupos/read.php` - Listar grupos
- `POST /api/grupos/create.php` - Crear grupo
- `POST /api/grupos/update.php` - Actualizar grupo

### Inscripciones
- `GET /api/inscripciones/read.php` - Listar inscripciones
- `POST /api/inscripciones/create.php` - Inscribir usuario

### Reportes
- `GET /api/reportes/export_csv.php` - Exportar CSV
- `GET /api/reportes/export_excel.php` - Exportar Excel

## 🔧 Configuración

Actualizar en `database.php`:
```php
private $host = 'localhost';
private $db_name = 'sistema_afiliacion';
private $username = 'root';
private $password = '';
```

## 🔐 Seguridad

En producción:
1. Cambiar `ADMIN_PASSWORD` en `config.php`
2. Habilitar HTTPS
3. Configurar permisos de archivos