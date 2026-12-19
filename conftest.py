"""Pytest bootstrap: backend modules live in py_modules/ (Decky CLI layout)."""

import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parent / "py_modules"))


@pytest.fixture(autouse=True)
def isolate_privileged_core_configs(monkeypatch, tmp_path):
    """Never write or purge the host's live /run configs in root test runs."""
    monkeypatch.setattr("backend.src.core_process._ROOT_CONFIG_DIR", tmp_path / "run" / "xray-decky")
