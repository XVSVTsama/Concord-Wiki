"""Command line entry point for the standalone documentation builder."""
from __future__ import annotations

import argparse

from . import __version__
from .builder import build_site
from .config import ConfigError


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(prog="north", description="Standalone documentation site builder")
    parser.add_argument("--version", action="version", version="north " + __version__)
    subparsers = parser.add_subparsers(dest="command")
    build = subparsers.add_parser("build", help="Build the documentation site")
    build.add_argument("--strict", action="store_true", help="Treat warnings as errors")
    build.add_argument("-f", "--config", default="north.yml", help="Path to north.yml")
    build.add_argument("-d", "--site-dir", default=None, help="Override the output directory")
    args = parser.parse_args(argv)
    if args.command is None:
        parser.print_help()
        return 2
    if args.command == "build":
        try:
            return build_site(args.config, args.site_dir, args.strict)
        except ConfigError as exc:
            print(f"ERROR - {exc}")
            return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
