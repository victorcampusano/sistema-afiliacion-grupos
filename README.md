# 🎓 Sistema de Afiliación a Grupos

Sistema web completo para gestión de inscripciones de estudiantes a grupos con panel administrativo.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![PHP](https://img.shields.io/badge/PHP-7.4+-purple.svg)
![React](https://img.shields.io/badge/React-18.2+-blue.svg)

## 📸 Screenshots

[Agregar capturas de pantalla aquí]

## ✨ Características

- ✅ Inscripción de estudiantes por matrícula
- ✅ Múltiples grupos configurables
- ✅ Límites de capacidad por grupo
- ✅ Panel administrativo completo
- ✅ Exportación de reportes (CSV/Excel)
- ✅ Validaciones automáticas
- ✅ Interfaz moderna y responsive
- ✅ API RESTful documentada

## 🛠️ Tecnologías

### Backend
- PHP 7.4+
- MySQL 5.7+
- Apache/Nginx
- Composer (opcional)

### Frontend
- React 18.2
- Tailwind CSS
- Lucide React Icons

## 📦 Instalación Rápida

### 1. Clonar repositorio
```bash
git clone https://github.com/TU-USUARIO/sistema-afiliacion-grupos.git
cd sistema-afiliacion-grupos
```

### 2. Configurar Backend
```bash
cd backend

# Crear base de datos
mysql -u root -p < install.sql

# Configurar credenciales
cp database.php database.php.bak
nano database.php
# Actualizar: $host, $db_name, $username, $password

# Instalar dependencias (opcional, para Excel)
composer install
```

### 3. Configurar Frontend
```bash
cd ../frontend

# Instalar dependencias
npm install

# Configurar API URL
cp .env.example .env
nano .env
# Actualizar REACT_APP_API_URL

# Iniciar desarrollo
npm start
```

### 4. Acceder
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost/sistema-afiliacion-grupos/backend/api/
- **Credenciales Admin**: admin123

## 📖 Documentación

- [Guía de Instalación Completa](docs/INSTALACION.md)
- [Documentación de API](docs/API.md)
- [Configuración Avanzada](docs/CONFIGURACION.md)

## 🔒 Seguridad

**IMPORTANTE**: Antes de desplegar en producción:

1. Cambiar contraseña del admin en `backend/config.php`
2. Actualizar credenciales de base de datos
3. Habilitar HTTPS
4. Configurar permisos de archivos correctamente

## 📊 Estructura del Proyecto

├── backend/          # API REST en PHP
├── frontend/         # Aplicación React
└── docs/            # Documentación

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT - ver [LICENSE](LICENSE) para más detalles.

## 👤 Autor

Tu Nombre - [@tu-usuario](https://github.com/vcampusano)

## 🙏 Agradecimientos

- Tailwind CSS
- Lucide Icons
- PHPSpreadsheet

## 📞 Soporte

Si tienes problemas o preguntas:
- 🐛 [Reportar un bug](https://github.com/vcampusano/sistema-afiliacion-grupos/issues)
- 💬 [Hacer una pregunta](https://github.com/vcampusano/sistema-afiliacion-grupos/discussions)

---

⭐ Si este proyecto te fue útil, considera darle una estrella en GitHub!