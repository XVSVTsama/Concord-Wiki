---
hide:
  - navigation
  - toc
description: "Неофициальная документация ядра Concord: установка и полный справочник конфигурации — входящие, исходящие, группы прокси, DNS, правила, MITM, Mesh и API."
---

# Неофициальная документация Concord

<div id="proj-hero-slot"></div>

!!! warning "Заявление о неофициальности"
    Этот сайт — **сторонняя неофициальная документация**, не связанная с официальным проектом [concord-net/concord](https://github.com/concord-net/concord) и не одобренная им. Содержание составлено третьей стороной и может отставать или содержать ошибки; в отношении полей и поведения следует руководствоваться официальным репозиторием и исходным кодом.

## Как читать этот сайт {#how-to-read}

Этот сайт основан на документации по конфигурации mihomo из [Meta-Docs](https://github.com/MetaCubeX/Meta-Docs), переработанной после сверки с исходным кодом Concord, с добавлением собственного содержания Concord. Страницы или разделы со значком <span class="concord-new-badge">✦ Новое в Concord</span> и фиолетовым заголовком — это важное содержание, полностью новое в Concord по сравнению с mihomo (например, MITM, JSON-RPC API, сторожевой таймер памяти); со значком <span class="concord-new-badge">✦ Архитектура Concord</span> — содержание, для которого в mihomo есть соответствующее понятие, но в Concord оно архитектурно переделано (например, Mesh); со значком <span class="concord-new-badge">✦ Введено в Concord</span> — существующие понятия, протоколы или имена политик, введённые в Concord и отсутствующие в mihomo (например, протокол NaiveProxy, группа прокси smart, варианты REJECT); значки отмечают только важное содержание. Фиолетовый заголовок (включая заголовки страниц «Архитектура» и «Введено») означает, что поле уникально для Concord либо его семантика (включая архитектурные изменения семантики) и фактическое поведение достаточно отличаются от соответствующего поля mihomo; поле с той же семантикой, что и общее поле, принимает цвет этого общего поля — фиолетовый, если общее поле фиолетовое, и глобальный цвет в противном случае.

Concord — прокси-ядро, написанное на Rust.

Оно читает файлы конфигурации в формате Clash (профили) и устанавливает исходящие соединения через группы прокси в соответствии с правилами маршрутизации. Может работать самостоятельно, а также встраиваться в приложение и управляться через API управления.

## Основные возможности

- **Конфигурация Clash**: правила маршрутизации, группы прокси, провайдеры прокси, провайдеры правил и DNS. Группа прокси может быть `select`, `url-test`, `fallback`, `load-balance` или `smart`.

    Узлы, которые нельзя построить или которые не поддерживаются, откладываются по отдельности со структурированным предупреждением. Остальная конфигурация загружается как обычно. Предупреждения можно посмотреть с помощью `concord -t`.
- **Перехват HTTPS (MITM) и совместимость с модулями**: MITM для указанных хостов. Поддерживается перезапись заголовков запросов, URL и тела, включая фильтры `jq`, Map Local и подмену тела запроса (mock).

    Поддерживаются скрипты QuickJS (`http-request`, `http-response`, `rule`, `dns`), правила `URL-REGEX`, `USER-AGENT` и `SCRIPT`, а также варианты REJECT. Можно напрямую читать модули Surge `.sgmodule`, плагины Loon, фрагменты Quantumult X и модули Stash `.stoverride`. Подробнее см. [MITM](config/mitm/index.md).
- **Исходящие протоколы и серверные входящие соединения**: к исходящим относятся Shadowsocks, ShadowsocksR, VMess, VLESS (REALITY), Trojan, AnyTLS, Snell (до v6), Hysteria, Hysteria2, TUIC, ShadowQUIC, mieru, WireGuard (опции AmneziaWG), OpenVPN, MASQUE, Tailscale (см. [Mesh](config/mesh/tailscale.md)), NaiveProxy, Gost relay, SSH, SOCKS5 и HTTP; транспортный уровень включает WebSocket, gRPC, HTTP/2, HTTPUpgrade, xhttp, ShadowTLS, JLS, gost-plugin и sing-mux, поддерживаются ECH и браузерные отпечатки TLS. Есть также особые исходящие `direct`, `reject`, `dns` и `rematch`.

    Тот же исполняемый файл может через `listeners` запускать серверные входящие соединения протоколов, включая Shadowsocks, VMess, VLESS (Vision), Trojan, AnyTLS, TUIC, Hysteria2 (masquerade), ShadowTLS v1–v3, sing-mux и Mux.Cool.
- **Встроенный TUN**: собственный пользовательский стек TCP/IP на Rust с поддержкой CUBIC, Reno и BBR. Поддерживаются macOS, Linux, Windows и Android.

    Есть также прослушивание mixed, HTTP, SOCKS, redirect и TProxy. Подробнее см. [Входящие (inbound)](config/inbound/index.md).
- **API управления и встраивания**: JSON-RPC 2.0 (включая потоковую передачу в реальном времени), а также Clash REST API, используемый панелями управления metacubexd, zashboard, yacd и др. Подробнее см. [API](api/index.md).

Данные о производительности и методику измерений см. в официальной [документации по производительности](https://github.com/concord-net/concord/blob/main/docs/performance.md).

## Платформы

| Платформа | Архитектуры | Форма |
|---|---|---|
| macOS | arm64, x86_64 | Исполняемый файл `concord` |
| Linux | arm64, x86_64 | Исполняемый файл `concord` |
| Windows | arm64, x86_64 | Исполняемый файл `concord.exe` |
| Android | arm64, armv7, x86_64 | Библиотека `libconcord.so` |

Готовые сборки публикуются в [Releases](https://github.com/concord-net/concord/releases) вместе с файлом контрольных сумм `SHA256SUMS`.

Сборкам для Linux требуется glibc. Сборкам для macOS требуется macOS 13 или новее. Бинарные файлы не подписаны, сборки для macOS не нотаризованы.

При использовании `mesh.tailscale` также нужна библиотека Tailscale, размещённая в том же каталоге, что и исполняемый файл. В архивах из Releases эта библиотека прилагается; к отдельному исполняемому файлу — нет.

## Быстрый старт

### Сборка

```sh
git clone https://github.com/concord-net/concord
cd concord
cargo build --release -p concord-desktop
```

Исполняемый файл создаётся по пути `target/release/concord` (в Windows — `concord.exe`). Версия инструментария Rust зафиксирована в файле репозитория `rust-toolchain.toml`, `rustup` установит её при первом использовании.

### Запуск

```sh
target/release/concord run -c config.yaml
```

| Опция | Описание |
|---|---|
| `-c`, `-f`, `--config <файл>` | Файл конфигурации для запуска (по умолчанию: `config.yaml` в домашнем каталоге) |
| `-d`, `--directory <каталог>` | Домашний каталог (по умолчанию: `~/.config/concord`) |
| `--memory-watchdog` | Включить сторожевой таймер памяти процесса (memory watchdog) |
| `--memory-limit <байты>` | Включить сторожевой таймер с фиксированным лимитом памяти, в байтах |
| `--memory-safety-margin <байты>` | Запас безопасности сторожевого таймера, в байтах |
| `--memory-report-only` | Сторожевой таймер только сообщает, не закрывая соединения |
| `-h`, `--help` | Показать опции |

`run` загружает конфигурацию и открывает объявленные в ней прослушивающие сокеты: `mixed-port`, `port`, `socks-port`, `redir-port`, `tproxy-port`, `tun`, `listeners`, `tunnels`, `ss-config`, `vmess-config`. Журнал выводится в стандартный поток ошибок в соответствии с `log-level`.

Ctrl-C или SIGTERM останавливает работу. В macOS и Linux SIGHUP перечитывает конфигурацию; если новая конфигурация не проходит проверку, продолжает использоваться прежняя. Для TUN требуются права на создание устройства и изменение маршрутов.

В домашнем каталоге (`-d`) хранятся рабочая копия `config.yaml`, кэши провайдеров прокси и провайдеров правил, а также данные Geo.

При каждом запуске и перезагрузке файл, указанный через `-c`, заменяет рабочую копию. Редактируйте сам файл `-c`, а не рабочую копию.

### Проверка конфигурации

Только проверка, без запуска; предупреждения выводятся в формате JSON:

```sh
concord -t -c config.yaml
```

Вывод выглядит как `{"warnings": [{"level", "code", "path", "message"}]}`.

`level` со значением `warning` означает, что элемент меняет поведение, `info` — прочие уведомления. Если конфигурацию нельзя загрузить, выводится `{"error": "..."}` и работа завершается с кодом состояния 1. Добавьте `--android`, чтобы проверять так, как загружает сборка для Android.

## Навигация по документации

<div class="grid cards" markdown>

-   :material-rocket-launch:{ .lg .middle } __Начало работы__

    ---

    Установка, запуск и службы, клиенты и панели управления, часто задаваемые вопросы.

    [:octicons-arrow-right-24: Перейти к началу работы](startup/install.md)

-   :material-cog:{ .lg .middle } __Конфигурация__

    ---

    Описание полей общих настроек, DNS, входящих соединений, исходящих прокси, групп прокси и правил маршрутизации; в руководстве — полный пример.

    [:octicons-arrow-right-24: Смотреть конфигурацию](config/index.md) · [Полный пример](handbook/example.md)

-   :material-shield-lock:{ .lg .middle } __MITM__ <span class="concord-new-badge">✦ Новое в Concord</span>

    ---

    Перехват HTTPS, перезапись, скрипты и совместимость с модулями Surge/Loon/Quantumult X/Stash.

    [:octicons-arrow-right-24: Смотреть MITM](config/mitm/index.md)

-   :material-lan:{ .lg .middle } __Mesh__ <span class="concord-new-badge">✦ Архитектура Concord</span>

    ---

    Архитектурная форма, при которой вся машина присоединяется к tailnet и берёт маршрутизацию на себя.

    [:octicons-arrow-right-24: Смотреть Mesh](config/mesh/index.md)

-   :material-api:{ .lg .middle } __API управления__

    ---

    JSON-RPC 2.0 и Clash REST API: управление конфигурацией, соединениями, трафиком и журналом.

    [:octicons-arrow-right-24: Смотреть API](api/index.md)

-   :material-book-open-variant:{ .lg .middle } __Как читать этот сайт__

    ---

    Указание источников и значение фиолетовых значков: отметки нового, архитектуры и введённого.

    [:octicons-arrow-right-24: Читать пояснение](#how-to-read)

</div>

Исходный код и выпуски: [concord-net/concord](https://github.com/concord-net/concord).

Эта страница и раздел начала работы переведены и адаптированы из `README.md` и `docs/usage.md` репозитория concord-net/concord (коммит `62ba5f98e7de41dc517dc0166fa4b15f241a26c4`), переведены и переработаны 2026-12-16 и опубликованы по лицензии [GPL-3.0-or-later](https://github.com/XVSVTsama/Concord-Wiki/blob/main/LICENSE). Документация по конфигурации составлена и переработана на основе [MetaCubeX/Meta-Docs](https://github.com/MetaCubeX/Meta-Docs); права на неё принадлежат первоначальным авторам.
