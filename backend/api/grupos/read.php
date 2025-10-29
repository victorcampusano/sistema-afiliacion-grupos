<?php
include_once '../config.php';
include_once '../database.php';

$database = new Database();
$db = $database->getConnection();

$query = "SELECT g.*, 
          COUNT(i.id) as inscritos,
          (g.limite - COUNT(i.id)) as disponibles
          FROM grupos g
          LEFT JOIN inscripciones i ON g.id = i.grupo_id
          GROUP BY g.id
          ORDER BY g.id";

try {
    $stmt = $db->prepare($query);
    $stmt->execute();
    $grupos = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'data' => $grupos
    ]);
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Error al obtener grupos: ' . $e->getMessage()
    ]);
}