"""Configuration loading for the standalone documentation builder."""
from __future__ import annotations

import posixpath
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

import yaml


class ConfigError(Exception):
    """Raised when the site configuration is missing or invalid."""


@dataclass
class Language:
    locale: str
    name: str
    default: bool
    build: bool
    site_name: str
    site_description: str
    copyright: str
    nav_translations: dict[str, str] = field(default_factory=dict)


@dataclass
class NavMarks:
    pages: list[str] = field(default_factory=list)
    sections: list[str] = field(default_factory=list)


@dataclass
class SiteConfig:
    config_path: Path
    project_root: Path
    site_name: str
    site_description: str
    site_url: str
    site_dir: Path
    docs_dir: Path
    use_directory_urls: bool
    repo_name: str
    repo_url: str
    edit_uri: str
    copyright: str
    templates_dir: Path
    static_templates: list[str]
    languages: list[Language]
    fallback_to_default: bool
    nav: list[Any]
    nav_marks: NavMarks
    markdown_extensions: list[str]
    markdown_extension_configs: dict[str, dict[str, Any]]
    prototype_pages_root: Path
    prototype_pages: list[str]

    @property
    def default_language(self) -> Language:
        for language in self.languages:
            if language.default:
                return language
        raise ConfigError("No default language is configured")

    @property
    def build_languages(self) -> list[Language]:
        return [language for language in self.languages if language.build]

    def language(self, locale: str) -> Language:
        for language in self.languages:
            if language.locale == locale:
                return language
        raise ConfigError(f"Unknown locale: {locale}")


def _string(value: Any, field_name: str) -> str:
    if not isinstance(value, str):
        raise ConfigError(f"{field_name} must be a string")
    return value


def _markdown_extensions(raw: Any) -> tuple[list[str], dict[str, dict[str, Any]]]:
    names: list[str] = []
    configs: dict[str, dict[str, Any]] = {}
    if not isinstance(raw, list):
        raise ConfigError("markdown_extensions must be a list")
    for item in raw:
        if isinstance(item, str):
            if item not in names:
                names.append(item)
        elif isinstance(item, dict) and len(item) == 1:
            name, options = next(iter(item.items()))
            name = str(name)
            if options is None:
                options = {}
            if not isinstance(options, dict):
                raise ConfigError(f"markdown_extensions entry {name} must be a mapping")
            if name in configs:
                configs[name].update(options)
            else:
                configs[name] = dict(options)
            if name not in names:
                names.append(name)
        else:
            raise ConfigError("markdown_extensions entries must be strings or single-key mappings")
    return names, configs


def _nav_marks(raw: Any) -> NavMarks:
    if raw is None:
        return NavMarks()
    if not isinstance(raw, dict):
        raise ConfigError("nav_marks must be a mapping")
    unknown = sorted(str(key) for key in set(raw) - {"pages", "sections"})
    if unknown:
        raise ConfigError(f"Unknown nav_marks keys: {', '.join(unknown)}")

    def entries(key: str) -> list[str]:
        value = raw.get(key) or []
        if not isinstance(value, list) or any(
            not isinstance(item, str) or not item.strip() for item in value
        ):
            raise ConfigError(f"nav_marks.{key} must be a list of non-empty strings")
        return [item.strip() for item in value]

    pages = [posixpath.normpath(item.replace("\\", "/").lstrip("/")) for item in entries("pages")]
    return NavMarks(pages=list(dict.fromkeys(pages)), sections=list(dict.fromkeys(entries("sections"))))


def load_config(config_path: str | Path, site_dir_override: str | Path | None = None) -> SiteConfig:
    path = Path(config_path).expanduser().resolve()
    if not path.is_file():
        raise ConfigError(f"Configuration file not found: {path}")
    try:
        raw = yaml.safe_load(path.read_text(encoding="utf-8"))
    except (OSError, yaml.YAMLError) as exc:
        raise ConfigError(f"Could not read configuration {path}: {exc}") from exc
    if not isinstance(raw, dict):
        raise ConfigError("Configuration root must be a mapping")

    project_root = path.parent
    site_name = _string(raw.get("site_name", ""), "site_name")
    site_description = _string(raw.get("site_description", ""), "site_description")
    site_url = _string(raw.get("site_url", ""), "site_url").rstrip("/") + "/"
    copyright_text = _string(raw.get("copyright", ""), "copyright")
    docs_dir = project_root / _string(raw.get("docs_dir", "docs"), "docs_dir")
    if site_dir_override is not None:
        site_dir = Path(site_dir_override).expanduser()
        if not site_dir.is_absolute():
            site_dir = (Path.cwd() / site_dir).resolve()
        else:
            site_dir = site_dir.resolve()
    else:
        site_dir = (project_root / _string(raw.get("site_dir", "site"), "site_dir")).resolve()

    theme = raw.get("theme") or {}
    if not isinstance(theme, dict):
        raise ConfigError("theme must be a mapping")
    templates = _string(theme.get("templates", "theme-north"), "theme.templates")
    templates_dir = project_root / templates
    static_templates = theme.get("static_templates") or []
    if not isinstance(static_templates, list):
        raise ConfigError("theme.static_templates must be a list")

    raw_languages = raw.get("languages")
    if not isinstance(raw_languages, list) or not raw_languages:
        raise ConfigError("languages must be a non-empty list")
    languages: list[Language] = []
    seen: set[str] = set()
    for entry in raw_languages:
        if not isinstance(entry, dict):
            raise ConfigError("Each language entry must be a mapping")
        locale = _string(entry.get("locale"), "language.locale")
        if locale in seen:
            raise ConfigError(f"Duplicate locale: {locale}")
        seen.add(locale)
        translations = entry.get("nav_translations") or {}
        if not isinstance(translations, dict):
            raise ConfigError(f"nav_translations for {locale} must be a mapping")
        languages.append(Language(
            locale=locale,
            name=str(entry.get("name", locale)),
            default=bool(entry.get("default", False)),
            build=bool(entry.get("build", True)),
            site_name=str(entry.get("site_name", site_name)),
            site_description=str(entry.get("site_description", site_description)),
            copyright=str(entry.get("copyright", copyright_text)),
            nav_translations={str(key): str(value) for key, value in translations.items()},
        ))
    defaults = [language for language in languages if language.default]
    if len(defaults) != 1:
        raise ConfigError("Exactly one language must be marked default: true")
    if not any(language.build for language in languages):
        raise ConfigError("At least one language must have build: true")

    nav = raw.get("nav") or []
    if not isinstance(nav, list):
        raise ConfigError("nav must be a list")
    nav_marks = _nav_marks(raw.get("nav_marks"))
    extensions, extension_configs = _markdown_extensions(raw.get("markdown_extensions", []))
    use_directory_urls = bool(raw.get("use_directory_urls", True))
    if not use_directory_urls:
        raise ConfigError("use_directory_urls: false is not supported by this builder")

    prototype_raw = raw.get("prototype_pages") or {}
    if isinstance(prototype_raw, list):
        prototype_root = project_root / "prototype" / "pages"
        prototype_pages = [posixpath.normpath(str(item)) for item in prototype_raw]
    elif isinstance(prototype_raw, dict):
        prototype_root = project_root / _string(prototype_raw.get("root", "prototype/pages"), "prototype_pages.root")
        pages = prototype_raw.get("pages") or [
            "index.md",
            "config/general.md",
            "config/mitm/modules/surge/script.md",
        ]
        if not isinstance(pages, list):
            raise ConfigError("prototype_pages.pages must be a list")
        prototype_pages = [posixpath.normpath(str(item)) for item in pages]
    else:
        prototype_root = project_root / "prototype" / "pages"
        prototype_pages = [
            "index.md",
            "config/general.md",
            "config/mitm/modules/surge/script.md",
        ]

    return SiteConfig(
        config_path=path,
        project_root=project_root,
        site_name=site_name,
        site_description=site_description,
        site_url=site_url,
        site_dir=site_dir,
        docs_dir=docs_dir.resolve(),
        use_directory_urls=use_directory_urls,
        repo_name=str(raw.get("repo_name", "")),
        repo_url=str(raw.get("repo_url", "")),
        edit_uri=str(raw.get("edit_uri", "")),
        copyright=copyright_text,
        templates_dir=templates_dir.resolve(),
        static_templates=[str(name) for name in static_templates],
        languages=languages,
        fallback_to_default=bool(raw.get("fallback_to_default", True)),
        nav=nav,
        nav_marks=nav_marks,
        markdown_extensions=extensions,
        markdown_extension_configs=extension_configs,
        prototype_pages_root=prototype_root.resolve(),
        prototype_pages=prototype_pages,
    )
