# Proxy Manager

Приложение для управления прокси-серверами.

Позволяет добавлять, редактировать, удалять прокси, вручную обновлять статус работоспособности и автоматически проверять статусы через Laravel Scheduler.

![Proxy Manager preview](docs/preview.png)

## Стек

- PHP 8.2+
- Laravel 12
- MySQL 8
- Vue 3
- TypeScript
- SCSS
- Vite
- Docker / Laravel Sail

## Возможности

- Просмотр списка прокси
- Добавление нового прокси
- Редактирование прокси
- Удаление прокси
- Ручное обновление статуса прокси
- Автоматическая проверка статусов каждые 5 минут
- Пароль прокси не возвращается в API-ответах

## Запуск через Docker

Для запуска нужен установленный Docker Desktop.

### 1. Клонировать проект

```bash
git clone https://github.com/Yanikoo/proxy-manager.git
cd proxy-manager
```

### 2. Установить PHP-зависимости

```bash
composer install
```

### 3. Создать `.env`

```bash
cp .env.example .env
```

### 4. Проверить настройки `.env`

Для Docker должны быть такие настройки базы:

```env
DB_CONNECTION=mysql
DB_HOST=mysql
DB_PORT=3306
DB_DATABASE=proxy_manager
DB_USERNAME=sail
DB_PASSWORD=password
```

Если порты `80`, `3306` или `5173` заняты, можно использовать такие настройки:

```env
APP_URL=http://localhost:8080
APP_PORT=8080

FORWARD_DB_PORT=3308
VITE_PORT=5174
```

### 5. Запустить контейнеры

```bash
./vendor/bin/sail up -d
```

### 6. Сгенерировать ключ приложения

```bash
./vendor/bin/sail artisan key:generate
```

### 7. Выполнить миграции

```bash
./vendor/bin/sail artisan migrate
```

### 8. Установить frontend-зависимости

```bash
./vendor/bin/sail npm install
```

### 9. Запустить frontend

```bash
./vendor/bin/sail npm run dev
```

Приложение будет доступно по адресу:

```text
http://localhost:8080
```

Если используются стандартные порты Sail, приложение будет доступно по адресу:

```text
http://localhost
```

## Автоматическая проверка статусов

Команда ручной проверки всех прокси:

```bash
./vendor/bin/sail artisan proxies:check
```

Запуск Laravel Scheduler:

```bash
./vendor/bin/sail artisan schedule:work
```

Проверка статусов настроена на выполнение каждые 5 минут.

## API endpoints

### Получить список прокси

```http
GET /api/proxies
```

### Создать прокси

```http
POST /api/proxies
```

Пример body:

```json
{
  "host": "127.0.0.1",
  "port": 8080,
  "username": null,
  "password": null
}
```

### Получить один прокси

```http
GET /api/proxies/{id}
```

### Обновить прокси

```http
PATCH /api/proxies/{id}
```

### Удалить прокси

```http
DELETE /api/proxies/{id}
```

### Ручное обновление статуса прокси

```http
POST /api/proxies/{id}/check
```

## Проверки перед сдачей

```bash
./vendor/bin/sail npx vue-tsc --noEmit
./vendor/bin/sail npm run build
./vendor/bin/sail pint
```