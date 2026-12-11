# Развёртывание в одном командном Git-репозитории

Перед сдачей замените «Участник 2/3» на реальные имена, создайте доступ участникам и заполните URL Pages. Не имитируйте коммиты.

## Рекомендуемая последовательность

1. Лид на GitHub создаёт **один пустой** репозиторий `cybershield-brandbook` и приглашает других участников в Settings → Collaborators. Каждый принимает приглашение.
2. Лид клонирует репозиторий, создаёт `main` с **общим каркасом**, а не со всеми заранее завершёнными страницами. Для этого можно использовать `GIT_STARTER/` из архива лида. Эта папка содержит рабочий бриф, общие CSS/JS и простые заглушки остальных экранов. На Git отправляйте её **содержимое**, а не саму папку.
3. Лид создаёт личную ветку `feature/lead-brief`. Дорабатывает собственную часть, сохраняет коммит, открывает PR в `main`. PR лида проверяет участник 2 или 3 и одобряет по фактической проверке.
4. Участник 2 клонирует **тот же** репозиторий и из свежего `main` создаёт `feature/colors-typography`. Заменяет только файлы, названные в своём `OWNED_FILES.txt`, тестирует, коммитит и открывает PR.
5. Участник 3 делает аналогично в `feature/layouts-pdf`, меняет только собственные файлы и открывает PR.
6. После проверки лид сливает PR через **Create a merge commit**. После каждого merge проверяет соседние экраны, сохранение, навигацию. Последним шагом публикация `main` через Pages.
7. В README укажите ссылку на опубликованный сайт, имена участников, их роли, ветки, источники и **фактически использованные** 2–3 промпта с результатами.

## Команды для каждого участника

```bash
git clone https://github.com/ORG/cybershield-brandbook.git
cd cybershield-brandbook
git switch main
git pull --ff-only origin main
git switch -c feature/colors-typography  # замените на свою ветку
# отредактировать только свои файлы
git status
git add colors.html typography.html css/colors.css css/typography.css js/customize.js
git commit -m "Build interactive colors and typography pages"
git push -u origin feature/colors-typography
```

Далее на GitHub: Pull requests → New pull request → `base: main`, `compare: feature/colors-typography`. Проверяющий смотрит код, открывает страницу и пишет результат проверки. Если есть замечания, автор исправляет и делает новый `commit` и `push` в ту же ветку.

## После merge (участникам)

```bash
git fetch origin
git switch feature/colors-typography
git merge origin/main
```

Не используйте `force push`, `reset --hard` и не копируйте весь ZIP поверх репозитория коллег.

## GitHub Pages

Settings → Pages → Build and deployment → Deploy from a branch → `main` → `/ (root)` → Save. После публикации откройте ссылку Pages на телефоне и компьютере, проверьте всё заново. Если платформа другая, используйте её аналог Pages.
