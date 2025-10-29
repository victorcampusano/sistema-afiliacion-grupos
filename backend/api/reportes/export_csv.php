
// ============================================
// api/reportes/export_csv.php - Exportar CSV
// ============================================
<?php
include_once '../config.php';
include_once '../database.php';

$database = new Database();
$db = $database->getConnection();

$query = "SELECT g.label as grupo, i.matricula, i.fecha 
          FROM inscripciones i
          INNER JOIN grupos g ON i.grupo_id = g.id
          ORDER BY g.id, i.fecha DESC";

try {
    $stmt = $db->prepare($query);
    $stmt->execute();
    
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename=inscripciones_' . date('Y-m-d') . '.csv');
    
    $output = fopen('php://output', 'w');
    
    // BOM para UTF-8
    fprintf($output, chr(0xEF).chr(0xBB).chr(0xBF));
    
    // Encabezados
    fputcsv($output, ['Grupo', 'Matrícula', 'Fecha de Inscripción']);
    
    // Datos
    while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
        fputcsv($output, [
            $row['grupo'],
            $row['matricula'],
            date('d/m/Y H:i:s', strtotime($row['fecha']))
        ]);
    }
    
    fclose($output);
    
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Error al exportar: ' . $e->getMessage()
    ]);
}