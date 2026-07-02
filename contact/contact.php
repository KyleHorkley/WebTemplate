<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

require_once __DIR__ . "/../vendor/autoload.php";

$name = isset($_POST["name"]) ? htmlspecialchars($_POST["name"]) : "";
$email = isset($_POST["email"]) ? filter_var(filter_input(INPUT_POST, "email", FILTER_SANITIZE_EMAIL), FILTER_VALIDATE_EMAIL) : "";
$message = isset($_POST["message"]) ? htmlspecialchars($_POST["message"]) : "";

if (isset($_POST["g-recaptcha-response"])) {
	$captcha = $_POST["g-recaptcha-response"];
}

else {
	http_response_code(403);
	echo "Please complete reCAPTCHA";
	exit;
}

$secretKey = "{SECRET_KEY}";
$url = "https://www.google.com/recaptcha/api/siteverify?secret=" . urlencode($secretKey) . "&response=" . urlencode($captcha);
$response = file_get_contents($url);
$responseKeys = json_decode($response, true);

if ($responseKeys["success"] && !empty($name) && !empty($email) && !empty($message)) {
	$mail = new PHPMailer(true);

	try {
		$mail->isSMTP();
		$mail->Host = "smtppro.zoho.com";
		$mail->SMTPAuth = true;
		$mail->Username = "no-reply@{DOMAIN}.{TLD}";
		$mail->Password = "{PASSWORD}";
		$mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
		$mail->Port = 587;
		$mail->setFrom("no-reply@{DOMAIN}.{TLD}", "{SITE_NAME}");
		$mail->addReplyTo($email, $name);
		$mail->addAddress("{EMAIL}");
		$mail->isHTML(true);
		$mail->Subject = "Contact Form Submission";
		$mail->Body = "Name: $name<br/>Email: $email<br/>Message: $message";
		$mail->send();
	}

	catch (Exception) {
		http_response_code(500);
		error_log($mail->ErrorInfo);
		echo "Message failed to send. Please try again later.";
	}
}

else if ($responseKeys["success"]) {
	http_response_code(403);
	echo "Missing required fields";
}

else {
	http_response_code(403);
	echo "Failed reCAPTCHA";
}
