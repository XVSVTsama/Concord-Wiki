---
hide:
  - navigation
  - toc
description: "Неофициальная документация по конфигурации ядра Concord: конфигурация, MITM, Mesh и API."
---

# Неофициальная документация Concord

<div id="proj-hero-slot"></div>

!!! warning "Заявление о неофициальности"
    Этот сайт — **сторонняя неофициальная документация**, не связанная с официальным проектом [concord-net/concord](https://github.com/concord-net/concord) и не одобренная им. Содержание может отставать или содержать ошибки; в отношении полей и поведения следует руководствоваться официальным репозиторием и исходным кодом.

Concord — прокси-ядро на Rust. Оно читает конфигурацию в формате Clash.

Этот сайт описывает его поля конфигурации и поведение.


<div class="grid cards" markdown>

-   :material-cog:{ .lg .middle } __Конфигурация__

    ---

    Общие настройки, DNS, входящие соединения, исходящие прокси, группы прокси и правила маршрутизации; в руководстве — полный пример.

    [:octicons-arrow-right-24: Смотреть конфигурацию](config/index.md) · [Полный пример](handbook/example.md)

-   :material-shield-lock:{ .lg .middle } __MITM__ <span class="concord-new-badge">✦ Новое в Concord</span>

    ---

    Перехват HTTPS, перезапись, скрипты и совместимость с модулями.

    [:octicons-arrow-right-24: Смотреть MITM](config/mitm/index.md)

-   :material-lan:{ .lg .middle } __Mesh__ <span class="concord-new-badge">✦ Архитектура Concord</span>

    ---

    Вся машина присоединяется к tailnet и берёт маршрутизацию на себя.

    [:octicons-arrow-right-24: Смотреть Mesh](config/mesh/index.md)

-   :material-api:{ .lg .middle } __API управления__

    ---

    JSON-RPC 2.0 и Clash REST API.

    [:octicons-arrow-right-24: Смотреть API](api/index.md)


</div>
