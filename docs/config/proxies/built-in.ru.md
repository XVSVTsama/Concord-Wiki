# Встроенные исходящие

Следующие имена не нужно определять в `proxies`; их можно напрямую использовать в правилах и группах прокси. `direct` и `reject` также можно записать в `proxies`; см. [Общие поля](./index.md#节点类型).

## DIRECT

Прямое соединение, данные выходят напрямую.

## REJECT

Отклонение; блокирует выход данных.

## REJECT-DROP

Отклонение. В отличие от `REJECT`, эта политика молча отбрасывает запрос.

Следующие семь вариантов REJECT происходят от имён политик Surge и Loon. В обычных соединениях они отклоняют так же, как `REJECT`; на HTTP-запросы, перехваченные MITM, отвечают в соответствии с именем. `REJECT-IMG` — название `REJECT-TINYGIF` в Loon, а `REJECT-VIDEO` — название `REJECT-200` в Loon.

## <span class="concord-new-field">REJECT-NO-DROP</span> <span class="concord-new-badge">✦ Введено в Concord</span> {#reject-no-drop}

Отклонение; поведение то же, что у `REJECT`.

## <span class="concord-new-field">REJECT-TINYGIF / REJECT-IMG</span> <span class="concord-new-badge">✦ Введено в Concord</span> {#reject-tinygif-reject-img}

Отклонение; HTTP-запросы MITM возвращают крошечное изображение GIF.

## <span class="concord-new-field">REJECT-DICT</span> <span class="concord-new-badge">✦ Введено в Concord</span> {#reject-dict}

Отклонение; HTTP-запросы MITM возвращают пустой объект JSON `{}`.

## <span class="concord-new-field">REJECT-ARRAY</span> <span class="concord-new-badge">✦ Введено в Concord</span> {#reject-array}

Отклонение; HTTP-запросы MITM возвращают пустой массив JSON `[]`.

## <span class="concord-new-field">REJECT-200 / REJECT-VIDEO</span> <span class="concord-new-badge">✦ Введено в Concord</span> {#reject-200-reject-video}

Отклонение; HTTP-запросы MITM возвращают пустой ответ с кодом состояния 200.

## PASS

Обход. При совпадении с `PASS` он считается совпавшим исходящим, текущая совпавшая ветвь правил пропускается, и сопоставление продолжается со следующими правилами.

Если `PASS` совпал внутри `SUB-RULE`, сопоставление выходит из текущего подправила и возвращается к основным правилам; сопоставление следующих правил внутри тех же `sub-rules` не продолжается.

## PASS-RULE

Обход. Похож на `PASS`, с отличием: при совпадении `PASS-RULE` внутри `SUB-RULE` сопоставление не выходит из подправила; пропускается только текущая совпавшая ветвь правил, и сопоставление продолжается вперёд внутри `sub-rules`. При совпадении в основных правилах обрабатывается как `REJECT`.

## COMPATIBLE

Совместимый; появляется, когда группа прокси не может выбрать ни одного узла, эквивалентен `DIRECT`.

## GLOBAL

Глобальная группа прокси, содержащая все исходящие и группы прокси; используется режимом `global`.

## <span class="concord-new-field">TAILSCALE</span> <span class="concord-new-badge">✦ Архитектура Concord</span> {#tailscale}

Появляется после включения `mesh.tailscale`; трафик выходит через присоединённый tailnet. Конфигурацию см. в разделе [mesh](../mesh/tailscale.md). Когда не включён, этого имени не существует.
