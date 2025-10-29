<?php
/**
 * Configuración de Conexión a Base de Datos
 * Sistema de Afiliación a Grupos v1.0
 */

class Database {
    // ⚙️ CONFIGURACIÓN - ACTUALIZAR ESTOS VALORES
    private $host = 'localhost';
    private $db_name = 'sistema_afiliacion';
    private $username = 'root';
    private $password = '';
    private $charset = 'utf8mb4';
    
    public $conn;

    public function getConnection() {
        $this->conn = null;
        
        try {
            $dsn = "mysql:host=" . $this->host . 
                   ";dbname=" . $this->db_name . 
                   ";charset=" . $this->charset;
            
            $options = [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ];
            
            $this->conn = new PDO($dsn, $this->username, $this->password, $options);
            
        } catch(PDOException $exception) {
            error_log("Error de conexión: " . $exception->getMessage());
            die(json_encode([
                'success' => false,
                'message' => 'Error de conexión a la base de datos'
            ]));
        }
        
        return $this->conn;
    }
}
?>