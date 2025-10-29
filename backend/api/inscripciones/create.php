
// ============================================
// api/inscripciones/create.php - Inscribir usuario
// ============================================
<?php
include_once '../config.php';
include_once '../database.php';

$database = new Database();
$db = $database->getConnection();

$data = json_decode(file_get_contents("php://input"));

// Validar matrícula (alfanumérico sin espacios)
if (!isset($data->matricula) || !isset($data->grupo_id)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Datos incompletos'
    ]);
    exit();
}

if (!preg_match('/^[a-zA-Z0-9]+$/', $data->matricula)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'La matrícula debe ser alfanumérica sin espacios'
    ]);
    exit();
}

// Verificar si ya está inscrito
$checkQuery = "SELECT id FROM inscripciones WHERE matricula = :matricula";
$checkStmt = $db->prepare($checkQuery);
$checkStmt->bindParam(':matricula', $data->matricula);
$checkStmt->execute();

if ($checkStmt->rowCount() > 0) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Esta matrícula ya está inscrita en un grupo'
    ]);
    exit();
}

// Verificar límite del grupo
$limitQuery = "SELECT g.limite, COUNT(i.id) as inscritos 
               FROM grupos g 
               LEFT JOIN inscripciones i ON g.id = i.grupo_id 
               WHERE g.id = :grupo_id 
               GROUP BY g.id";
$limitStmt = $db->prepare($limitQuery);
$limitStmt->bindParam(':grupo_id', $data->grupo_id);
$limitStmt->execute();
$limitData = $limitStmt->fetch(PDO::FETCH_ASSOC);

if ($limitData && $limitData['inscritos'] >= $limitData['limite']) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Este grupo ha alcanzado el límite de personas'
    ]);
    exit();
}

// Insertar inscripción
$insertQuery = "INSERT INTO inscripciones (matricula, grupo_id) 
                VALUES (:matricula, :grupo_id)";

try {
    $db->beginTransaction();
    
    $stmt = $db->prepare($insertQuery);
    $stmt->bindParam(':matricula', $data->matricula);
    $stmt->bindParam(':grupo_id', $data->grupo_id);
    
    if($stmt->execute()) {
        // Obtener información del grupo
        $grupoQuery = "SELECT * FROM grupos WHERE id = :grupo_id";
        $grupoStmt = $db->prepare($grupoQuery);
        $grupoStmt->bindParam(':grupo_id', $data->grupo_id);
        $grupoStmt->execute();
        $grupo = $grupoStmt->fetch(PDO::FETCH_ASSOC);
        
        $db->commit();
        
        http_response_code(201);
        echo json_encode([
            'success' => true,
            'message' => 'Inscripción exitosa',
            'grupo' => $grupo
        ]);
    }
} catch(PDOException $e) {
    $db->rollBack();
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Error al inscribir: ' . $e->getMessage()
    ]);
}
