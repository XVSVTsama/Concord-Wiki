# External Controller

## external-controller

Configures the external control service used to control the Concord kernel through a RESTful API.

Standalone runs read the fields in this section from the configuration file (`external-controller`, `secret`, `external-controller-cors`, and `external-ui` / `external-ui-name`); applications embedding Concord set the controller address, secret and CORS themselves and serve no external UI, and the corresponding fields in the configuration file are ignored and noted.

API listen address; default empty, meaning no listener is opened.

```{.yaml linenums="1"}
external-controller: 127.0.0.1:9090
```

A start or SIGHUP reload updates the controller address, secret, CORS and external UI from the profile; a reload of data through the control API's `PUT /configs` leaves the controller where it is, and leaves the external UI directory unchanged.

### secret

API access secret; default empty. Requests must send the secret in the `Authorization: Bearer <secret>` header.

```{.yaml linenums="1"}
secret: ""
```

### external-controller-cors

CORS configuration for API requests.

`allow-origins` specifies the browser origins allowed to call the API; default `['*']`, and an empty list is likewise treated as `*`. `allow-private-network` controls whether private-network access is allowed; default `true`.

```{.yaml linenums="1"}
external-controller-cors:
  allow-origins:
    - '*'
  allow-private-network: true
```

### external-ui

The static directory of a dashboard served by the controller under `/ui/` when Concord runs on its own; empty by default (nothing is served). The directory must be inside the home directory (the home directory itself works, but every file in it can then be read without the `secret`, including `config.yaml` and the `secret` in it); a directory that passes through a symlink, an existing path that is not a directory, or a directory outside the home directory refuses the profile, and the error names the key and path. A directory that does not exist yet is still accepted and served once it appears.

`GET /ui` is redirected to `/ui/`, and the files in the directory are served under `/ui/` without the `secret`; methods other than `GET` need the `secret` first and then get 405. A file reached through a symlink inside the directory answers 404. The directory is read at start and on a SIGHUP reload together with the controller and `secret`; `PUT /configs` does not change it. Removing `external-ui` and reloading with SIGHUP closes `/ui/`. `external-ui-url` is not supported; the core downloads no dashboard files.

### external-ui-name

An optional relative name checked to stay inside the `external-ui` directory; it does not move the directory served, so a dashboard in `external-ui/<name>` is still at `/ui/<name>/`. Empty by default. An absolute path, or a `..` that leaves `external-ui`, refuses the profile.
