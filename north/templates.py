"""Jinja environment and template context helpers."""
from __future__ import annotations

from types import SimpleNamespace

from jinja2 import Environment, FileSystemLoader, pass_context

from .reading import reading_html, reading_title
from .urls import normalize_url


@pass_context
def url_filter(context, value):
    page = context.get("page")
    if page is not None:
        return normalize_url(str(value), page.url, "")
    return normalize_url(str(value), None, str(context.get("base_url", "")))


def get_env(templates_dir):
    env = Environment(loader=FileSystemLoader(str(templates_dir)), auto_reload=False)
    env.filters["url"] = url_filter
    env.filters["north_reading"] = reading_html
    env.filters["north_title"] = reading_title
    return env


def config_view(config, language) -> SimpleNamespace:
    return SimpleNamespace(
        site_name=language.site_name,
        site_description=language.site_description,
        site_url=config.site_url,
        site_dir=str(config.site_dir),
        docs_dir=str(config.docs_dir),
        use_directory_urls=config.use_directory_urls,
        repo_name=config.repo_name,
        repo_url=config.repo_url,
        edit_uri=config.edit_uri,
        copyright=language.copyright,
        theme=SimpleNamespace(templates=config.templates_dir.name),
        extra={},
    )
