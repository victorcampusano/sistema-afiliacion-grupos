<?php
include_once '../config.php';
include_once '../database.php';

$database = new Database();
$db = $database->getConnection();

$data = json_decode(file_get_contents("php://input"));

if (!isset($data->label) || !isset($data->limite)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Datos incompletos']);
    exit();
}

$query = "INSERT INTO grupos (label, limite, link, message)
          VALUES (:label, :limite, :link, :message)";

try {
    $stmt = $db->prepare($query);
    $stmt->bindParam(':label', $data->label);
    $stmt->bindParam(':limite', $data->limite);
    $stmt->bindParam(':link', $data->link);
    $stmt->bindParam(':message', $data->message);
    $stmt->execute();

    http_response_code(201);
    echo json_encode(['success' => true, 'message' => 'Grupo creado exitosamente', 'id' => $db->lastInsertId()]);
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Error al crear grupo: ' . $e->getMessage()]);
}
