# StudyEnglish - Backend

REST API бэкенд для сервиса изучения английского языка. Контракт всех эндпоинтов см. в `docs/api.md`. Обязательно сверяйтесь с ним при правках API!

## Используемые технологии
- Spring Boot
- Java 25
- БД PostgreSQL 18 (порт 5433)
- Docker-compose
- Flyway (миграции для схемы + сид-данных)
- JWT: OAuth2 Resource Server
- Refresh-токен в HttpOnly-куках (Path=`/api/auth`)
- Maven

## Как запустить
```bash
docker-compose up -d
.\mvnw spring-boot:run -DskipTests
```

API будет доступен по адресу `http://localhost:8080`
Спецификация к API будет доступна по адресу `http://localhost:8080/swagger-ui/index.html`

Все миграции применяются автоматически при старте. При первом запуске создается Администратор.

## Данные и атрибуция

Словарная база построена на основании открытых данных под лицензией Creative Commons Attribution-ShareAlike

Уровневая разметка [CEFR-J Wordlist](http://www.cefr-j.org/)

Англо-русские переводы - [WikiDict/FreeDict](https://www.wikdict.com/)

Подробности + конвейер подготовки см. в `tools/` и в `backend/README.md`

При использовании проекта атрибуция источников **обязательна**