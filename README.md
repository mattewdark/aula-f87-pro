# AULA F87 PRO Web Driver

Неофициальный веб-драйвер для клавиатуры AULA F87 PRO. Проект позволяет управлять подсветкой, редактировать назначения клавиш, рисовать индивидуальную RGB-подсветку и изменять доступные настройки через WebHID.

> Независимый проект сообщества. Не связан с производителем AULA и не поддерживается им официально.

---

# Русская версия

## Содержание

- [Быстрые ссылки](#ru-ссылки)
- [Возможности](#ru-возможности)
- [Требования](#ru-требования)
- [Подключение клавиатуры](#ru-подключение)
- [Рисование подсветки](#ru-рисование)
- [Назначение клавиш](#ru-клавиши)
- [Локальный запуск](#ru-запуск)
- [Структура проекта](#ru-структура)
- [Протокол и безопасность](#ru-безопасность)
- [Известные ограничения](#ru-ограничения)
- [История изменений](#ru-история)
- [Лицензия и отказ от ответственности](#ru-лицензия)

## Быстрые ссылки {#ru-ссылки}

| Ресурс | Ссылка |
|---|---|
| Веб-драйвер | https://mattewdark.github.io/aula-f87-pro/driver |
| Демо без клавиатуры | https://mattewdark.github.io/aula-f87-pro/driver/?demo=1#led |
| Репозиторий проекта | https://github.com/mattewdark/aula-f87-pro |
| Проект, использованный как справочный источник протокола | https://github.com/Roserrosie/f87pro-web-driver |

## Возможности {#ru-возможности}

- **Управление подсветкой:** доступные режимы, яркость, скорость и цвет.
- **Палитра:** настройка общей палитры цветов, если функция поддерживается прошивкой.
- **Назначение клавиш:** просмотр и редактирование основного и FN1-слоя в пределах поддерживаемой таблицы клавиш.
- **Рисование:** индивидуальная окраска клавиш, кисть, ластик, заливка, очистка, импорт и экспорт рисунка.
- **Настройки:** доступные параметры устройства, включая сон и антидребезг, если они поддерживаются конкретной ревизией.
- **Интерфейс:** русский и английский языки, светлая и тёмная темы.
- **Демо:** просмотр интерфейса и проверка части визуальных функций без физической клавиатуры.

## Требования {#ru-требования}

- Настольный Google Chrome или Microsoft Edge с поддержкой WebHID.
- Проводное USB-подключение кабелем, который передаёт данные.
- Открытие сайта через HTTPS или локального сервера на `http://localhost`.
- Для некоторых ревизий клавиатуры может потребоваться переключение в проводной режим. Комбинации переключения зависят от ревизии; проверьте руководство своей клавиатуры.

WebHID обычно недоступен в Safari, Firefox, большинстве мобильных браузеров и при открытии HTML-файла напрямую через `file://`.

## Подключение клавиатуры {#ru-подключение}

1. Переключите клавиатуру в проводной USB-режим.
2. Подключите её к компьютеру USB-кабелем с передачей данных.
3. Откройте веб-драйвер в Chrome или Edge.
4. Нажмите кнопку подключения и выберите устройство AULA, если браузер его показывает.
5. Перейдите в нужный раздел и дождитесь чтения данных.
6. Перед записью проверьте выбранные параметры. Не отключайте клавиатуру во время передачи команд.

Если идентификатор устройства или сигнатура не совпадают с ожидаемыми, драйвер может ограничить запись. Не обходите эту проверку для другой модели или ревизии без подтверждённого протокола.

## Рисование подсветки {#ru-рисование}

1. Откройте раздел «Рисование».
2. Выберите цвет в палитре или через системный выбор цвета.
3. В режиме кисти удерживайте левую кнопку мыши и ведите курсор по клавишам. Все пройденные клавиши должны окрашиваться.
4. Выберите ластик, чтобы убрать цвет с клавиш.
5. Используйте заливку или очистку, если нужно изменить всё полотно.
6. При необходимости экспортируйте рисунок в файл и позже загрузите его обратно.

При подключённой совместимой клавиатуре приложение может отправлять RGB-данные устройству. Поддержка конкретной команды зависит от прошивки. Для пользовательского RGB-кадра нет подтверждённого чтения предыдущего состояния, поэтому экспорт рисунка не является резервной копией текущей подсветки клавиатуры.

## Назначение клавиш {#ru-клавиши}

1. Откройте раздел «Клавиши».
2. Выберите основной слой или FN1.
3. Выберите клавишу на виртуальной клавиатуре.
4. Укажите новое назначение доступным способом в интерфейсе.
5. Проверьте результат в списке изменений и только после этого применяйте его к устройству.

Пустой слот `00 00 00 00` в FN1 может означать наследование назначения основного слоя. Некоторые специальные клавиши и функции могут быть недоступны для изменения из-за ограничений прошивки или исходной таблицы OEM. Макросы и дополнительные слои не следует считать поддерживаемыми, если они не представлены в интерфейсе.

## Локальный запуск {#ru-запуск}

В корневой папке проекта запустите локальный HTTP-сервер:

```bash
python -m http.server 8000
```

Затем откройте в Chrome или Edge адрес:

```text
http://localhost:8000/driver/
```

Не открывайте `driver/index.html` двойным щелчком: ES-модули и WebHID могут не работать в режиме `file://`.

## Структура проекта {#ru-структура}

```text
.
├── driver/
│   ├── index.html       # интерфейс и стили
│   ├── app.js           # запуск, соединение и навигация
│   ├── protocol.js      # WebHID и протокол устройства
│   ├── keycodes.js      # коды клавиш и таблицы назначений
│   ├── page-led.js      # настройки подсветки и палитра
│   ├── page-keys.js     # редактор назначений клавиш
│   ├── page-draw.js     # редактор индивидуальной RGB-подсветки
│   ├── page-settings.js # настройки устройства
│   ├── layout.js        # расположение клавиш
│   ├── factory.js       # шаблоны заводских данных
│   ├── demo.js          # демонстрационный режим
│   ├── i18n.js          # переводы интерфейса
│   ├── ui.js            # общие элементы интерфейса
│   └── view3d.js        # визуализация клавиатуры
└── PROTOCOL.md          # заметки о протоколе и ограничениях
```

## Протокол и безопасность {#ru-безопасность}

- Обмен с устройством выполняется через WebHID Feature Report `0x06`.
- Перед изменением конфигурации приложение использует доступные проверки сигнатур, длины данных и диапазонов записи.
- Для команд, поддерживающих ответное чтение, может выполняться проверка результата после записи.
- Команда пользовательского RGB-рисунка `0x08` не имеет подтверждённой команды чтения предыдущего кадра.
- Обновление или прошивка микропрограммы в этом проекте не реализованы.
- Поддержка Bluetooth и радиоканала 2,4 ГГц не подтверждена. Используйте USB, если для вашей ревизии не опубликована отдельная проверенная инструкция.
- Не отключайте устройство и не закрывайте страницу во время записи.

## Известные ограничения {#ru-ограничения}

- Физическое поведение необходимо проверять на конкретной ревизии F87 PRO и её версии прошивки.
- Демо проверяет интерфейс и визуальные сценарии, но не подтверждает работу физического HID-устройства.
- Разные ревизии F87 и F87 PRO могут иметь отличающиеся таблицы клавиш, эффекты и команды.
- Наличие пункта в интерфейсе не гарантирует, что конкретная прошивка поддерживает соответствующую функцию.
- Рисование использует специфичный RGB-пакет длиной 384 байта; его совместимость с каждой ревизией не гарантируется.

## История изменений {#ru-история}

### v4.1.1 — 2026-12-29

- Изменена прокрутка верхней панели.
- Обновлена обработка нажатий виртуальных клавиш в предпросмотре эффектов.
- Исправлено отображение неосвещённых клавиш.
- Переработана обработка указателя в редакторе рисунка.
- Дополнены русские подписи команд, клавиш и слоёв.

### v4.1.0 — 2026-12-29

- Добавлена палитра быстрых цветов в редактор рисунка.
- Обновлено рисование перетаскиванием мыши и работа ластика.
- Изменено оформление виртуальной клавиатуры.
- Обновлены подписи клавиш FN.
- Обновлены ссылки на драйвер и демо.

### v4.0.0

- Добавлен заметный номер версии.
- Расширена рабочая область и обновлены элементы тёмной темы.
- Улучшено расположение кнопок и интерактивная виртуальная клавиатура.

### v3.x

- Добавлены русский и английский языки, темы, WebHID-подключение, настройки подсветки, назначение клавиш, резервные копии, демо и первоначальный редактор RGB-рисования.

## Лицензия и отказ от ответственности {#ru-лицензия}

Условия использования и распространения определяются файлом `LICENSE` в репозитории. Если файл лицензии отсутствует, права на код автоматически не предоставляются.

AULA является товарным знаком соответствующего правообладателя. Этот проект не является официальным продуктом AULA, не одобрен и не поддерживается производителем. Запись HID-команд может изменить настройки устройства. Используйте программу на свой риск. Авторы не несут ответственности за несовместимость прошивки, потерю настроек или повреждение оборудования.

---

# English version

## Contents

- [Quick links](#en-links)
- [Features](#en-features)
- [Requirements](#en-requirements)
- [Connecting the keyboard](#en-connecting)
- [Per-key lighting editor](#en-drawing)
- [Key remapping](#en-remapping)
- [Run locally](#en-local)
- [Project structure](#en-structure)
- [Protocol and safety](#en-safety)
- [Known limitations](#en-limitations)
- [Changelog](#en-changelog)
- [License and disclaimer](#en-license)

## Quick links {#en-links}

| Resource | Link |
|---|---|
| Web driver | https://mattewdark.github.io/aula-f87-pro/driver |
| Demo without a keyboard | https://mattewdark.github.io/aula-f87-pro/driver/?demo=1#led |
| Project repository | https://github.com/mattewdark/aula-f87-pro |
| Protocol reference project | https://github.com/Roserrosie/f87pro-web-driver |

## Features {#en-features}

- **Lighting control:** available effects, brightness, speed, and color.
- **Color palette:** edit the shared color palette when supported by the firmware.
- **Key remapping:** view and edit the main and FN1 layers within the supported key table.
- **Per-key drawing:** paint individual keys, use a brush and eraser, fill or clear the canvas, and import or export a drawing.
- **Settings:** available device options, including sleep and debounce settings when supported by the hardware revision.
- **Interface:** Russian and English languages, light and dark themes.
- **Demo:** explore the interface and test selected visual features without a physical keyboard.

## Requirements {#en-requirements}

- Desktop Google Chrome or Microsoft Edge with WebHID support.
- A wired USB connection using a data-capable cable.
- The site must be served over HTTPS or from `http://localhost`.
- Some keyboard revisions may require switching to wired mode. Check the instructions for your exact revision.

WebHID is generally unavailable in Safari, Firefox, most mobile browsers, and pages opened directly through `file://`.

## Connecting the keyboard {#en-connecting}

1. Switch the keyboard to wired USB mode.
2. Connect it using a USB data cable.
3. Open the web driver in Chrome or Edge.
4. Click the connect button and select the AULA device if it appears in the browser picker.
5. Open the required section and wait for the device data to load.
6. Review all changes before writing them. Do not disconnect the keyboard while a command is being sent.

If the device identifier or fingerprint does not match the expected signature, the driver may restrict write operations. Do not bypass this check for another model or revision without a confirmed protocol.

## Per-key lighting editor {#en-drawing}

1. Open the Drawing section.
2. Choose a color from the palette or the system color picker.
3. With the brush selected, hold the left mouse button and move across the keys. Every key crossed by the pointer should be painted.
4. Select the eraser to clear the color from keys.
5. Use fill or clear to modify the whole canvas.
6. Export the drawing if you want to save it, then import the file later to restore the canvas.

When a compatible keyboard is connected, the app may send RGB data to the device. Support depends on the firmware. The custom RGB frame command does not have a confirmed read-back command, so an exported drawing is not a backup of the keyboard's previous lighting state.

## Key remapping {#en-remapping}

1. Open the Keys section.
2. Select the Main or FN1 layer.
3. Select a key on the virtual keyboard.
4. Choose a new assignment using an available interface option.
5. Review the pending changes before applying them to the device.

An empty FN1 slot (`00 00 00 00`) may mean that the key inherits its Main-layer assignment. Some special keys and functions may be unavailable because of firmware or OEM-table limitations. Macros and additional layers should not be considered supported unless they are explicitly exposed by the interface.

## Run locally {#en-local}

From the project root, start a local HTTP server:

```bash
python -m http.server 8000
```

Then open this address in Chrome or Edge:

```text
http://localhost:8000/driver/
```

Do not open `driver/index.html` by double-clicking it. ES modules and WebHID may not work from a `file://` URL.

## Project structure {#en-structure}

```text
.
├── driver/
│   ├── index.html       # interface and styles
│   ├── app.js           # bootstrap, connection, and navigation
│   ├── protocol.js      # WebHID transport and device protocol
│   ├── keycodes.js      # key codes and assignment tables
│   ├── page-led.js      # lighting and palette editor
│   ├── page-keys.js     # key remapping editor
│   ├── page-draw.js     # per-key RGB drawing editor
│   ├── page-settings.js # device settings
│   ├── layout.js        # keyboard layout
│   ├── factory.js       # factory data templates
│   ├── demo.js          # demo mode
│   ├── i18n.js          # interface translations
│   ├── ui.js            # shared UI helpers
│   └── view3d.js        # keyboard visualization
└── PROTOCOL.md          # protocol notes and limitations
```

## Protocol and safety {#en-safety}

- Device communication uses WebHID Feature Report `0x06`.
- Before configuration writes, the app performs the available signature, payload-length, and writable-range checks.
- Read-back verification may be performed for commands that provide a readable response.
- The custom RGB drawing command `0x08` has no confirmed command for reading the previous frame.
- Firmware updates and flashing are not implemented.
- Bluetooth and 2.4 GHz wireless configuration are not confirmed. Use USB unless a separately tested method is documented for your revision.
- Do not disconnect the device or close the page while a write is in progress.

## Known limitations {#en-limitations}

- Physical behavior must be tested on the exact F87 PRO hardware and firmware revision.
- Demo mode validates the interface and visual flows, not the physical HID connection.
- Different F87 and F87 PRO revisions may expose different key maps, effects, and commands.
- A control being visible in the interface does not guarantee support in every firmware revision.
- Per-key drawing uses a device-specific 384-byte RGB payload; compatibility with every revision is not guaranteed.

## Changelog {#en-changelog}

### v4.1.1 — 2026-12-29

- Changed the top navigation scrolling behavior.
- Updated virtual-key press handling in the effect preview.
- Fixed the appearance of unlit keycaps.
- Reworked pointer handling in the drawing editor.
- Expanded Russian labels for commands, keys, and layers.

### v4.1.0 — 2026-12-29

- Added a quick-color palette to the drawing editor.
- Updated mouse-drag painting and eraser behavior.
- Refreshed the virtual keyboard appearance.
- Updated FN key labels.
- Updated the driver and demo links.

### v4.0.0

- Added a visible version indicator.
- Expanded the workspace and refreshed dark-theme controls.
- Improved button layout and the interactive virtual keyboard.

### v3.x

- Added Russian and English languages, themes, WebHID connection, lighting settings, key remapping, backups, demo mode, and the initial RGB drawing editor.

## License and disclaimer {#en-license}

Use and redistribution are governed by the `LICENSE` file in the repository. If no license file is present, rights to reuse the code are not automatically granted.

AULA is a trademark of its respective owner. This is an independent, unofficial project and is not endorsed by or affiliated with AULA. HID writes may change device settings. Use this software at your own risk. The authors are not responsible for firmware incompatibility, lost settings, or hardware damage.
