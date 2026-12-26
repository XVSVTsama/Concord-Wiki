---
description: "Строка перезаписи url-rewrite MITM в Concord: замена URL, перенаправления и действия отклонения."
---

# url-rewrite {#url-rewrite}

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
^https://ads\.example\.com/ reject-img
^https://ads\.example\.com/ reject-dict
^https://tracker\.example\.com/ _ reject
^https://tracker\.example\.com/ reject _
^https://api\.example\.com/config url reject-dict
^https://api\.example\.com/ "(?i)^User-Agent: .*OldApp" url-and-header reject-200
```

`url-rewrite` выполняет только первое совпавшее правило. Имена действий чувствительны к регистру и должны быть записаны строчными буквами; если действие опущено, по умолчанию используется `header` — замена цели запроса на URL замены с последующей отправкой. Действиям отклонения URL замены не нужен; вместо него можно указать заполнитель `_`. При `url-and-header` правило выполняется только при совпадении и URL, и текста заголовков запроса.

## Область замены {#url-rewrite-replacement-scope}

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ header
```

Перезапись URL заменяет только первый совпавший фрагмент; несопоставленное содержимое до и после него сохраняется без изменений. В тексте замены можно ссылаться на группы захвата.

## Действия с URL замены {#url-rewrite-with-replacement}

`header`, `302` и `307` требуют действительный URL замены, и вместо него нельзя указывать `_`.

## Действия без URL замены {#url-rewrite-reject-actions}

`reject`, `reject-200`, `reject-img`, `reject-tinygif`, `reject-dict` и `reject-array` не используют URL замены и сразу формируют ответ.

## После header {#after-header-action}

После изменения цели действием `header` последующее сопоставление Map Local проверяется по новому URL; сам список `url-rewrite` повторно не выполняется.

## После отклонения или перенаправления {#after-reject-or-redirect}

Действия отклонения и перенаправления сразу формируют ответ; Map Local, обработка тела запроса и последующие этапы больше не выполняются.

## header {#header}

```text
^https://old\.example\.com/(.*)$ https://new.example.com/$1 header
```

Только заменяет цель запроса на URL замены и продолжает отправку; клиент не получает ни перенаправления, ни какого-либо уведомления.

## 302 {#302}

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 302
```

Сразу возвращает код состояния 302 с `Location`, равным URL замены, и пустым телом.

## 307 {#307}

```text
^https://api\.example\.com/v1/ https://api.example.com/v2/ 307
```

Сразу возвращает код состояния 307, `Location` также равен URL замены, тело пустое.

## reject {#reject}

```text
^https://tracker\.example\.com/ _ reject
```

Возвращает пустой ответ с кодом состояния 404; запрос не отправляется на вышестоящий сервер.

## reject-200 {#reject-200}

```text
^https://api\.example\.com/ _ reject-200
```

Возвращает пустой ответ с кодом состояния 200.

## reject-img {#reject-img}

```text
^https://ads\.example\.com/banner reject-img
```

Возвращает 200, тело — изображение GIF 1×1, с `Content-Type: image/gif`.

## reject-tinygif {#reject-tinygif}

```text
^https://ads\.example\.com/banner reject-tinygif
```

`reject-tinygif` работает так же, как `reject-img`: возвращает 200 и GIF 1×1 с `Content-Type: image/gif`.

## reject-dict {#reject-dict}

```text
^https://ads\.example\.com/ reject-dict
```

Возвращает 200, тело — `{}`, `Content-Type` — `application/json`.

## reject-array {#reject-array}

```text
^https://ads\.example\.com/list reject-array
```

Возвращает 200, тело — `[]`, `Content-Type` — `application/json`.
