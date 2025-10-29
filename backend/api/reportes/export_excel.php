
// ============================================
// api/reportes/export_excel.php - Exportar Excel con PHPSpreadsheet
// ============================================
<?php
// Requiere: composer require phpoffice/phpspreadsheet

require '../vendor/autoload.php';
include_once '../database.php';

use PhpOffice\PhpSpreadsheet\Spreadsheet;
use PhpOffice\PhpSpreadsheet\Writer\Xlsx;
use PhpOffice\PhpSpreadsheet\Style\Alignment;
use PhpOffice\PhpSpreadsheet\Style\Fill;

$database = new Database();
$db = $database->getConnection();

$query = "SELECT g.label as grupo, i.matricula, i.fecha 
          FROM inscripciones i
          INNER JOIN grupos g ON i.grupo_id = g.id
          ORDER BY g.id, i.fecha DESC";

try {
    $stmt = $db->prepare($query);
    $stmt->execute();
    
    $spreadsheet = new Spreadsheet();
    $sheet = $spreadsheet->getActiveSheet();
    
    // Título
    $sheet->setCellValue('A1', 'REPORTE DE INSCRIPCIONES');
    $sheet->mergeCells('A1:C1');
    $sheet->getStyle('A1')->getFont()->setBold(true)->setSize(16);
    $sheet->getStyle('A1')->getAlignment()->setHorizontal(Alignment::HORIZONTAL_CENTER);
    
    // Encabezados
    $sheet->setCellValue('A3', 'Grupo');
    $sheet->setCellValue('B3', 'Matrícula');
    $sheet->setCellValue('C3', 'Fecha de Inscripción');
    
    $headerStyle = [
        'font' => ['bold' => true],
        'fill' => [
            'fillType' => Fill::FILL_SOLID,
            'startColor' => ['rgb' => '4472C4']
        ],
        'alignment' => ['horizontal' => Alignment::HORIZONTAL_CENTER]
    ];
    $sheet->getStyle('A3:C3')->applyFromArray($headerStyle);
    
    // Datos
    $row = 4;
    while ($data = $stmt->fetch(PDO::FETCH_ASSOC)) {
        $sheet->setCellValue('A' . $row, $data['grupo']);
        $sheet->setCellValue('B' . $row, $data['matricula']);
        $sheet->setCellValue('C' . $row, date('d/m/Y H:i:s', strtotime($data['fecha'])));
        $row++;
    }
    
    // Ajustar anchos
    $sheet->getColumnDimension('A')->setWidth(30);
    $sheet->getColumnDimension('B')->setWidth(20);
    $sheet->getColumnDimension('C')->setWidth(25);
    
    // Descargar
    header('Content-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    header('Content-Disposition: attachment;filename="inscripciones_' . date('Y-m-d') . '.xlsx"');
    header('Cache-Control: max-age=0');
    
    $writer = new Xlsx($spreadsheet);
    $writer->save('php://output');
    
} catch(Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Error al exportar: ' . $e->getMessage()
    ]);
}
