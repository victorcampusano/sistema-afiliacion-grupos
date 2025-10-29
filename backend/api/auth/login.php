
// ============================================
// api/auth/login.php - Login de administrador
// ============================================
<?php
include_once '../config.php';

$data = json_decode(file_get_contents("php://input"));

if (!isset($data->password)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Contraseña requerida'
    ]);
    exit();
}

if ($data->password === ADMIN_PASSWORD) {
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Login exitoso'
    ]);
} else {
    http_response_code(401);
    echo json_encode([
        'success' => false,
        'message' => 'Contraseña incorrecta'
    ]);
}