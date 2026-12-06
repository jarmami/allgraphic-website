<?php
// Allgraphic — quote form handler
// Sends submissions from the home page quote form to jramirez@allgraphic.net

header('Content-Type: application/json');

$to = 'jramirez@allgraphic.net';

function respond($ok, $message) {
    http_response_code($ok ? 200 : 400);
    echo json_encode(['ok' => $ok, 'message' => $message]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(false, 'Invalid request method.');
}

// Honeypot — if filled, silently pretend success so bots move on
if (!empty($_POST['companyWebsite'])) {
    respond(true, 'OK');
}

function clean($value) {
    $value = trim($value ?? '');
    // Strip anything that looks like header-injection attempts
    $value = str_replace(["\r", "\n"], ' ', $value);
    return htmlspecialchars($value, ENT_QUOTES, 'UTF-8');
}

$name        = clean($_POST['name'] ?? '');
$business    = clean($_POST['business'] ?? '');
$email       = trim($_POST['email'] ?? '');
$projectType = clean($_POST['projectType'] ?? '');
$timeline    = clean($_POST['timeline'] ?? '');
$details     = clean($_POST['details'] ?? '');
// Optional fields sent by the packaging-division pages
$phone       = clean($_POST['phone'] ?? '');
$website     = clean($_POST['website'] ?? '');
$skus        = clean($_POST['skus'] ?? '');
$page        = clean($_POST['page'] ?? 'home');

if ($name === '' || $email === '' || $projectType === '') {
    respond(false, 'Missing required fields.');
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(false, 'Invalid email address.');
}

$subject = ($projectType === 'free-audit' ? 'Free packaging audit request — ' : 'New quote request — ') . $name . ($business !== '' ? ' (' . $business . ')' : '');

$bodyLines = [
    'New quote request from allgraphic.net',
    '',
    'Name: ' . $name,
    'Business: ' . ($business !== '' ? $business : '—'),
    'Email: ' . $email,
    'Project type: ' . $projectType,
    'Timeline: ' . ($timeline !== '' ? $timeline : '—'),
    'Phone: ' . ($phone !== '' ? $phone : '—'),
    'Website: ' . ($website !== '' ? $website : '—'),
    'SKUs managed: ' . ($skus !== '' ? $skus : '—'),
    'Sent from: ' . $page,
    '',
    'What are we making?',
    ($details !== '' ? $details : '—'),
];
$body = implode("\n", $bodyLines);

$headers = [
    'From: Allgraphic Website <no-reply@allgraphic.net>',
    'Reply-To: ' . $name . ' <' . $email . '>',
    'Content-Type: text/plain; charset=UTF-8',
];

$sent = mail($to, $subject, $body, implode("\r\n", $headers));

if ($sent) {
    respond(true, 'Sent.');
} else {
    respond(false, 'Could not send the message. Please try WhatsApp instead.');
}
