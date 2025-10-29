
// ============================================
// api/grupos/update.php - Actualizar grupo
// ============================================
<?php
include_once '../config.php';
include_once '../database.php';

$database = new Database();
$db = $database->getConnection();

$data = json_decode(file_get_contents("php://input"));

if (!isset($data->id)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'ID de grupo requerido'
    ]);
    exit();
}

$query = "UPDATE grupos 
          SET label = :label, 
              limite = :limite, 
              link = :link, 
              message = :message
          WHERE id = :id";

try {
    $stmt = $db->prepare($query);
    
    $stmt->bindParam(':id', $data->id);
    $stmt->bindParam(':label', $data->label);
    $stmt->bindParam(':limite', $data->limite);
    $stmt->bindParam(':link', $data->link);
    $stmt->bindParam(':message', $data->message);
    
    if($stmt->execute()) {
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'message' => 'Grupo actualizado exitosamente'
        ]);
    }
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Error al actualizar grupo: ' . $e->getMessage()
    ]);
}