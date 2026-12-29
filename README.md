# AULA F87 PRO Web Driver

**Неофициальный браузерный драйвер для AULA F87 PRO / Unofficial browser-based driver for AULA F87 PRO**

[![Open driver](https://img.shields.io/badge/Driver-Open%20web%20app-4c7c35)](https://mattewdark.github.io/aula-f87-pro/driver) [![Demo](https://img.shields.io/badge/Demo-Try%20without%20keyboard-3977b8)](https://mattewdark.github.io/aula-f87-pro/driver/?demo=1#led)

> Проект независимый и не связан с AULA. / Independent community project; not affiliated with AULA.

## Быстрые ссылки / Quick links

| Ресурс | Ссылка |
|---|---|
| Открыть драйвер / Open driver | https://mattewdark.github.io/aula-f87-pro/driver |
| Демо без клавиатуры / Demo without a keyboard | https://mattewdark.github.io/aula-f87-pro/driver/?demo=1#led |
| Репозиторий / Repository | https://github.com/mattewdark/aula-f87-pro |
| Оригинальный проект-протокол / Protocol reference | https://github.com/Roserrosie/f87pro-web-driver |

## Возможности / Features

- **Подсветка / Lighting:** выбор поддерживаемых режимов, яркости, скорости и цвета; редактор общей палитры из семи цветов.
- **Назначение клавиш / Key remapping:** чтение и редактирование основного и FN1-слоя; выбор HID-клавиши, комбинации, мышиных и мультимедийных функций; запись с чтением результата.
- **Рисование / Per-key drawing:** выбор цвета из палитры быстрых цветов или системного color picker, непрерывное рисование перетаскиванием мыши, кисть, ластик, заливка, очистка, импорт и экспорт рисунка.
- **Резервные копии / Backups:** локальные копии перед поддерживаемыми операциями записи.
- **Настройки / Settings:** доступные параметры сна и антидребезга.
- **Интерфейс / UI:** русский и английский языки, светлая и тёмная темы, адаптивная компоновка.
- **Демо / Demo:** тестирование интерфейса без физической клавиатуры и без записи на устройство.

## Требования / Requirements

- Desktop **Google Chrome** or **Microsoft Edge** with WebHID support.
- Windows mode on the keyboard (обычно `Fn + W`, если эта комбинация предусмотрена вашей ревизией).
- USB cable and a secure context: the hosted HTTPS page or `http://localhost`.
- WebHID is unavailable in many mobile browsers, Safari, Firefox, and ordinary `file://` pages.

## Подключение / Connect the keyboard

1. Переведите клавиатуру в проводной USB-режим и подключите кабель передачи данных.
2. Откройте [веб-драйвер](https://mattewdark.github.io/aula-f87-pro/driver) в Chrome или Edge.
3. Нажмите **«Подключить клавиатуру»** и выберите устройство AULA / Gaming Keyboard с USB VID:PID `258A:010C`.
4. Откройте нужную вкладку. В разделе «Клавиши» дождитесь чтения основного и FN1-слоя.
5. Изменения сначала попадают в черновик. Нажмите **«Применить к клавиатуре»**, чтобы записать их.

Если идентификатор устройства не совпадает с ожидаемой сигнатурой F87 PRO, драйвер оставляет устройство в режиме чтения. Не обходите эту проверку для другой ревизии без подтверждённого протокола.

## Рисование / Drawing

Выберите цвет в поле кисти или нажмите один из цветных кружков. В режиме **«Кисть»** удерживайте левую кнопку мыши и ведите по клавишам — каждая затронутая клавиша будет окрашена. **«Ластик»** возвращает клавишу в неосвещённое состояние. Рисунок можно залить одним цветом, очистить, сохранить в JSON или загрузить ранее сохранённый JSON.

При подключённой совместимой клавиатуре редактор пытается передавать обновления RGB в реальном времени. Также доступна отдельная кнопка отправки. Команда пользовательского RGB не имеет подтверждённого чтения текущего кадра, поэтому локальная копия рисунка не является резервной копией текущего состояния подсветки клавиатуры.

## Назначение клавиш / Key remapping

1. Откройте вкладку **«Клавиши»** и выберите **Основной слой** или **FN1**.
2. Нажмите клавишу на виртуальной клавиатуре.
3. Выберите действие в списке или включите запись сочетания и нажмите комбинацию на физической клавиатуре компьютера.
4. Проверьте строку нового назначения и нажмите **«Применить к клавиатуре»**.

FN1-слой использует пустой слот `00 00 00 00` как наследование функции основного слоя. Клавиши F1–F12 и Fn заблокированы в интерфейсе согласно ограничениям исходной OEM-реализации. Макросы и дополнительные слои FN2/Tap в текущем веб-интерфейсе не редактируются.

## Запуск локально / Run locally

В каталоге проекта выполните один из вариантов:

**Python (если установлен):**

```bash
python -m http.server 8000
```

Затем откройте `http://localhost:8000/driver/`.

**Windows:** можно использовать любой локальный статический HTTP-сервер, который отдаёт файлы проекта без преобразования ES-модулей. Для подключения устройства нужен Chrome/Edge и localhost/HTTPS.

Не открывайте `driver/index.html` двойным щелчком: модульные скрипты и WebHID могут не работать в `file://`.

## Структура проекта / Project structure

```text
.
├── driver/
│   ├── index.html       # интерфейс и стили / UI and styles
│   ├── app.js           # запуск, соединение и навигация / bootstrap and HID connection
│   ├── protocol.js      # WebHID transport and device protocol
│   ├── keycodes.js      # key matrix, HID usages and codecs
│   ├── page-led.js      # lighting and palette editor
│   ├── page-keys.js     # key remapping editor
│   ├── page-draw.js     # per-key RGB drawing
│   ├── page-settings.js # settings and configuration
│   ├── layout.js        # 87-key visual layout
│   ├── factory.js       # factory data templates
│   ├── demo.js          # simulated keyboard
│   ├── i18n.js          # RU / EN / source labels
│   └── ui.js            # shared UI helpers and local backups
└── PROTOCOL.md          # protocol notes and safety limits
```

## Протокол и безопасность / Protocol and safety

- The driver communicates through **WebHID Feature Report `0x06`**.
- Supported configuration writes use read → validate → backup → write → read-back verification where the command provides a readable response.
- The app validates device fingerprint, payload length, signatures, and writable byte ranges before configuration writes.
- The custom RGB drawing command `0x08` has no verified read-back command in this implementation. The driver stores a local copy of the outgoing drawing, not the previous keyboard state.
- No firmware update is implemented. No firmware flashing is performed.
- The app does not claim verified Bluetooth or 2.4 GHz configuration support. Use wired USB unless a future version explicitly documents and tests another transport.
- Avoid disconnecting the keyboard or closing the browser while a write is in progress. Keep your own exported configuration/backups before experimenting.

## Известные ограничения / Known limitations

- Physical keyboard behavior must be tested on the exact F87 PRO hardware and firmware revision. The demo mode validates UI behavior, not the physical HID transport.
- Different F87/F87 Pro revisions may expose different features, key maps, and lighting behavior. A matching product name alone does not prove protocol compatibility.
- Some lighting modes are hidden when the firmware capability mask marks them unsupported.
- Per-key RGB drawing uses the project-specific 384-byte payload and needs confirmation on the target device; do not assume every firmware accepts it.
- Wireless configuration is not supported by this web build.

## История изменений / Changelog

### v4.1.0 — 2026-12-29

- Added a fixed quick-color palette to the Drawing tab.
- Reworked pointer handling so dragging paints every key crossed by the cursor; eraser works while dragging too.
- Redesigned the virtual keyboard in Keys and Drawing: dark case and dark unlit keycaps, with clearer raised-key styling.
- Replaced Japanese/Korean glyphs in the FN/HID key list with readable localized labels.
- Hardened key assignment draft handling and added a log entry for each staged key change.
- Updated the live driver and demo URLs in this README.

### v4.0.0

- Added visible version indicator, wider layout, improved dark-theme controls, and one-line button labels.
- Disabled 3D rotation in Keys and Drawing so pointer interactions stay predictable.
- Added animated virtual-key preview and interactive key flashes.

### v3.x

- Added Russian/English interface, theme switching, WebHID connection, LED settings, key remapping, backups, demo mode, and the initial per-key RGB drawing editor.

## Лицензия / License

The project is provided as-is. Check the repository's `LICENSE` file for the applicable license. If no license file is present, all rights remain with the respective authors and reuse is not automatically granted.

## Disclaimer

AULA is a trademark of its respective owner. This is an independent, unofficial community project and is not endorsed by or affiliated with AULA. HID writes can change device settings; use this software at your own risk. The maintainers are not responsible for device damage, lost settings, or firmware incompatibility.
