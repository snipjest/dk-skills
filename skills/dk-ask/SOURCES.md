# Источники DK Skills

Пак — персональная адаптация, а не официальное издание Matt Pocock или Superpowers. Ответы пользователю — на русском; инструкции — на английском с сохранением подходящих авторских формулировок.

## Закреплённые версии

- [Matt Pocock — mattpocock/skills, c00d7366b32ef2322bdf338c32962d7599c189d9](https://github.com/mattpocock/skills/tree/c00d7366b32ef2322bdf338c32962d7599c189d9).
- [Superpowers — obra/superpowers, 522986dabe61efd8bee711a6ffe30df679cf6195](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195).
- Пять личных навыков пользователя: backend-notes, git-commits, ponytail-my, figma-mcp и package-updates.

MIT-уведомления сохранены без изменений: [Matt Pocock](licenses/matt-pocock.txt), [Superpowers](licenses/superpowers.txt). Их необходимо сохранять при распространении соответствующих заимствований.

## Общие персональные изменения

- Все 20 имён имеют префикс `dk-`. Технические имена, ссылки и указатели адаптированы к устанавливаемой структуре.
- Общие ограничения находятся в [shared/workflow.md](shared/workflow.md). Они не превращают анализ, спецификацию, план и реализацию в автоматическую цепочку.
- Рабочие материалы — в `.scratch/` текущего проекта, не в трекере или установочном каталоге.
- Нет обязательных TDD, коммитов, PR, независимого ревью каждой задачи или автоматического запуска оркестрации.
- Проверка результата обязательна; её форма зависит от задачи. Метаданные вызова зависят от среды.
- Локальная история сборки, обсуждения и персональные пути в пак не включены.

## dk-grilling

Источники: Matt `productivity/grilling`; Superpowers `brainstorming`.

Сохранены дерево решений, раунды, frontier и зависимые вопросы. Добавлены прицельное чтение проекта до вопросов, интерактивный инструмент при наличии, разрешённые рабочие записи и граница analysis-only. Исследовательские субагенты требуют разрешения; автоматические design-документы, коммиты и переходы к планированию не перенесены.

## dk-to-spec

Источник: Matt `engineering/to-spec`.

Сохранены синтез состоявшегося обсуждения и основные разделы. Вместо обязательного трекера — локальный spec.md. Нет искусственно раздутых историй, обязательных тестовых seams или автоматического плана; пути и код допустимы только в обоснованном согласованном объёме, включая проверенный прототип.

## dk-writing-plans

Источники: Superpowers `writing-plans`; Matt `engineering/to-tickets`.

Сохранены самостоятельные результаты, вертикальные срезы, реальные зависимости, expand–contract, ориентация на свежего исполнителя и самопроверка. Один план содержит задачи и прогресс. Убраны обязательные TDD, коммиты, тикеты и независимое ревью каждого пункта. Режим исполнения выбирает пользователь.

## dk-implement

Источники: Matt `engineering/implement`; Superpowers `subagent-driven-development`.

Исполняет только порученный объём, проверяет фактические изменения и обновляет существующий план. Оркестрация — отдельно выбранный режим. Нет автоматических Git-действий, per-task reviewers или бесконечных циклов исправлений. Если готовый фронтенд требует изменений на бэкенде, предлагает backend-notes без автоматической записи.

## dk-diagnosing-bugs

Источник: Matt `engineering/diagnosing-bugs`.

Сохранены воспроизведение, минимизация, 3–5 опровержимых гипотез, одна переменная за раз, защита секретов и измерения до оптимизации. Допустим наблюдаемый ручной сценарий; новый регрессионный тест не обязателен. Диагноз не означает разрешение на фикс; Git bisection и внешние изменения не разрешаются автоматически.

## dk-code-review

Источники: Matt `engineering/code-review`; Superpowers `receiving-code-review`.

Сохранены Standards/Spec, фиксированная точка сравнения, учёт незакоммиченных и явно указанных файлов. Smell baseline сохранён как вторичная эвристика, не требование рефакторинга. Обязательные два reviewer-агента заменены текущим проходом либо явно разрешённым независимым ревью. Замечания проверяются, но не исправляются автоматически.

## dk-research

Источник: Matt `engineering/research`.

Дословно сохранён исходный запуск фонового исследователя со свежим контекстом. Прямой запрос навыка разрешает именно этого исследователя, не произвольное делегирование. Сохранены первичные источники и проверяемые ссылки; результат — один research.md в `.scratch/`.

## dk-prototype

Источники: Matt `engineering/prototype`, `LOGIC.md`, `UI.md`; принцип согласованного эксперимента из Superpowers `brainstorming`.

Сохранены две ветки, простой запуск и видимое состояние. Для логики — самостоятельный HTML; для поиска дизайна — три варианта, для проверки выбранного решения — один. Изменение реальной страницы, внедрение, Git-действия и удаление вариантов не следуют из прототипа автоматически.

## dk-domain-modeling

Источник: Matt `engineering/domain-modeling` с форматами словаря и ADR.

Сохранены предметный словарь, немедленная запись согласованных определений, реальные сценарии и три условия значимого ADR. Новые рабочие материалы — в `.scratch/domain/`; существующие проектные документы остаются авторитетными. Автоматическое удаление старых решений не перенесено.

## dk-codebase-design

Источник: Matt `engineering/codebase-design`, `DEEPENING.md`, `DESIGN-IT-TWICE.md`.

Сохранены глубокие модули, точные интерфейсы и сравнение альтернатив. Нет переименования привычных Vue-компонентов, незапрошенного рефакторинга, абстракций ради будущего, обязательной новой тестовой инфраструктуры или автоматического запуска группы проектировщиков.

## dk-wayfinder

Источник: Matt `engineering/wayfinder`.

Сохранены destination, типы вопросов, зависимости, frontier и fog of war. Один map.md заменяет дублирующий discussion.md; отдельные тикеты и трекер необязательны. Нет лимита одного нересёрчевого вопроса за сессию, запуска всех исследователей, веток или push. Карта решений не разрешает реализацию конечного проекта.

## dk-retro

Источники: Matt `engineering/retro`; Superpowers `diagnosing-superpowers` и его справочники context-safety/redaction-policy.

Объединены разбор среды и доказательное описание произошедшего. Факты отделены от предложений; метрики и причины не выдумываются. Нет семи обязательных аналитиков, автоматической правки инструкций, CI, выгрузки журналов или публикации issues.

## dk-writing-for-agents

Источники: Matt `productivity/writing-for-agents` и `SKILL-MECHANICS.md`; Superpowers `writing-skills`.

Основной справочник Покока сохранён дословно. Механика запуска уточнена с учётом среды. Сравнение baseline/with-guidance — отдельно согласуемый режим; нет обязательного теста перед черновиком, удаления непроверенных текстов, массовых прогонов или автоматического deployment через Git.

## dk-ask

Источник: Matt `engineering/ask-matt`.

Сохранены навигатор, понятие flow и чтение актуальных инструкций до рекомендации. Маршруты ограничены выбранным паком. Нет обязательных трекера, TDD, коммитов, ревью каждого тикета, startup-hook или числового smart-zone порога. Общие файлы упакованы внутри этого каталога, но их чтение не вызывает навигатор.

## dk-handoff

Источник: Matt `productivity/handoff`.

Сохранены дата, проверка изменяемых фактов, suggested skills и ссылки вместо копирования. Файл — в `.scratch/`; добавлен короткий стартовый запрос. Нет автоматических создания сессии, переноса, очистки контекста или исполнения.

## dk-backend-notes

Личный `backend-notes`: изменено только поле `name`. Инструкции и имена выходных заметок сохранены; `agents/openai.yaml` удалён, запрет неявного вызова задаёт `disable-model-invocation: true` в `SKILL.md`. Связи с основным процессом находятся снаружи навыка, в общих правилах и навигаторе.

## dk-git-commits

Личный `git-commits`: изменено только поле `name`. Формат сообщений, защита индекса и остальные инструкции сохранены. Явный Git-запрос остаётся отдельной границей разрешения.

## dk-ponytail

Личный `ponytail-my`: переименован; обязательный новый тест или assert заменён ссылкой на общую проверку поведения. Остальные формулировки, включая `grep`, однострочные комментарии и формат `shortcut`, сохранены. Это сквозной подход, не новый этап.

## dk-figma-mcp

Личный `figma-mcp`, адаптированный по запросу пользователя. Вместо единственной команды Claude Code — проверка активного клиента и его проектной конфигурации. Только выбранный проект, без глобальной активации и полного плагина. Чтение по умолчанию; сервер не объявляется технически read-only без реального ограничения.

Первичные документы: [Figma: setup](https://developers.figma.com/docs/figma-mcp-server/remote-server-installation/), [Figma: tools](https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/), [OpenCode: MCP](https://opencode.ai/docs/mcp-servers), [OpenCode: config](https://opencode.ai/docs/config).

## dk-package-updates

Личный `package-updates`: изменено только поле `name`. Основная инструкция и `references/javascript-compatibility.md` сохранены. Включён как отдельный вход для проверки и обновления зависимостей без неявной миграции проекта.

## Покрытие исходных наборов

Это судьба исходных ролей, а не утверждение, что весь авторский процесс перенесён.

**Matt Pocock — 27:** ask-matt → dk-ask; setup-matt-pocock-skills → исключён; grill-with-docs → dk-grilling/domain-modeling; to-spec → dk-to-spec; to-tickets → dk-writing-plans; implement → dk-implement; implement-spec → его режим оркестрации; triage → исключён; wayfinder → dk-wayfinder; improve-codebase-architecture → исключён; retro → dk-retro; prototype → dk-prototype; research → dk-research; diagnosing-bugs → dk-diagnosing-bugs; tdd → исключён как обязательный или отдельный процесс; domain-modeling → dk-domain-modeling; codebase-design → dk-codebase-design; code-review → dk-code-review; pr → исключён; handoff → dk-handoff; wizard → исключён; grill-me → dk-grilling; grilling → dk-grilling; to-questionnaire → исключён; teach → исключён; wait-what → исключён; writing-for-agents → dk-writing-for-agents.

**Superpowers — 15:** using-superpowers → явный dk-ask, без startup-hook; brainstorming → dk-grilling/prototype; writing-plans → dk-writing-plans; executing-plans → dk-implement; subagent-driven-development → выбранная оркестрация; using-git-worktrees → только отдельное разрешение; test-driven-development → исключён как обязательный или отдельный процесс; systematic-debugging → dk-diagnosing-bugs; verification-before-completion → общие правила; requesting-code-review → предложение и разрешённое ревью; receiving-code-review → проверка замечаний; finishing-a-development-branch → не включён; dispatching-parallel-agents → согласуемый режим исполнения; diagnosing-superpowers → dk-retro; writing-skills → отдельно согласуемая проверка поведения инструкций.
