# Менеджер задач на React, Express и MySQL

Для запуска нужны MySQL 8 и Node.js 22.12 или новее.

1. В MySQL Workbench откройте database.sql в кодировке UTF-8 и выполните скрипт. Он создаст todo_db.tasks и добавит три примера, если таблица пуста.
2. Скопируйте server/.env.example в server/.env. Укажите имя пользователя MySQL и пароль. В PowerShell для копирования используйте Copy-Item server/.env.example server/.env
3. В корне проекта выполните npm install, затем npm run server.
4. Откройте http://localhost:3001/api/health и http://localhost:3001/api/tasks.
5. Во втором терминале в папке проекта выполните npm run dev. Откройте адрес Vite.

Для проверки изменений в MySQL выполните SELECT * FROM todo_db.tasks ORDER BY id;
Поиск на сервере использует GET /api/tasks?q=React. Список задач хранится в MySQL, тема оформления — в браузере.
