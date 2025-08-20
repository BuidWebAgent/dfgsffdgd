<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require '../../PHPMailer/src/Exception.php';
require '../../PHPMailer/src/PHPMailer.php';
require '../../PHPMailer/src/SMTP.php';


$mail = new PHPMailer(true);

try {
    // SMTP configuration
    $mail->isSMTP();
    $mail->Host       = 'combafit.net';
    $mail->SMTPAuth   = true;
    $mail->Username   = 'sales@combafit.net';
    $mail->Password   = 'Combafit@123'; // Replace with actual password
    $mail->SMTPSecure = 'ssl';
    $mail->Port       = 465;

    // Email headers
    $mail->setFrom('sales@combafit.net', 'Combafit Website');
    $mail->addAddress('sales@combafit.net'); // Send to yourself

    // Form data
    $name    = htmlspecialchars($_POST['name']);
    $email   = htmlspecialchars($_POST['email']);
    $message = nl2br(htmlspecialchars($_POST['message']));

    // Email content
    $mail->isHTML(true);
    $mail->Subject = 'New Customer Inquiry';
    $mail->Body    = "
        <h2>New Inquiry from Combafit Website</h2>
        <p><strong>Name:</strong> {$name}</p>
        <p><strong>Email:</strong> {$email}</p>
        <p><strong>Message:</strong><br>{$message}</p>
    ";

    $mail->send();
    echo '✅ Message sent successfully!';
} catch (Exception $e) {
    echo "❌ Message could not be sent. Error: {$mail->ErrorInfo}";
}
?>
