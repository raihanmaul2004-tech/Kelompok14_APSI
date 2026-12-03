<?php
declare(strict_types=1);

const DB_HOST = '127.0.0.1';
const DB_NAME = 'risol_yummy_web';
const DB_USER = 'root';

function databaseConfig(string $name, string $default): string
{
    $value = getenv($name);
    return $value === false ? $default : $value;
}

function database(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $pdo = new PDO(
        'mysql:host=' . databaseConfig('DB_HOST', DB_HOST)
            . ';dbname=' . databaseConfig('DB_NAME', DB_NAME)
            . ';charset=utf8mb4',
        databaseConfig('DB_USER', DB_USER),
        databaseConfig('DB_PASS', ''),
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]
    );

    return $pdo;
}
