"""End-to-end profile checks. Set DECKY_CORE_DIR for optional Linux core checks."""
import base64
import json
import os
from pathlib import Path
import subprocess

import pytest

from backend.src.config_parser import parse_share_link
from backend.src.exporter import profile_to_share_link
from backend.src.singbox_manager import build_singbox_config
from backend.src.xray_manager import XrayManager


UUID = "abcd1234-1234-4234-8234-123456789abc"
KEY = base64.urlsafe_b64encode(bytes(range(32))).decode().rstrip("=")
PQ = base64.urlsafe_b64encode(b"a" * 1952).decode().rstrip("=")
REALITY = (f"vless://{UUID}@192.0.2.1:443?security=reality&type=raw&fp=chrome"
           f"&password={KEY}&sid=12ab&sni=example.org&pqv={PQ}&spx=%2Fhome")
TLS = (f"vless://{UUID}@[2001:db8::1]:443?security=tls&type=xhttp"
       "&serverName=example.org&fingerprint=firefox&path=%2Ffoo&mode=auto"
       "&alpn=h2&pcs=" + "ad" * 32 + "&vcn=example.org")


def roundtrip(link):
    profile = parse_share_link(link)
    assert profile
    exported = profile_to_share_link(profile)
    assert exported
    restored = parse_share_link(exported)
    assert restored == profile
    return restored


def test_reality_long_and_short_names_survive_export():
    for link in (REALITY, REALITY.replace("password=", "pbk=").replace("pqv=", "mldsa65Verify=")):
        profile = roundtrip(link)
        stream = XrayManager()._build_xray_config(profile, False)["outbounds"][0]["streamSettings"]
        settings = stream["realitySettings"]
        assert settings["publicKey"] == KEY
        assert settings["mldsa65Verify"] == PQ
        assert settings["spiderX"] == "/home"


def test_tls_aliases_and_ipv6_survive_export():
    profile = roundtrip(TLS)
    assert profile["tlsConfig"]["fingerprint"] == "firefox"
    assert profile["tlsConfig"]["serverName"] == "example.org"
    assert profile["tlsConfig"]["pinnedPeerCertSha256"] == "ad" * 32
    assert profile["transport"]["path"] == "/foo"


@pytest.mark.skipif(not os.getenv("DECKY_CORE_DIR"), reason="Linux core binaries not supplied")
@pytest.mark.parametrize("tun", [False, True], ids=["proxy", "tun"])
@pytest.mark.parametrize("link", [
    REALITY, TLS, "trojan://demo@192.0.2.1:443?security=tls&type=grpc&serviceName=test",
    "hy2://demo@192.0.2.1:443?sni=example.org&obfs=salamander&obfs-password=demo",
    f"tuic://{UUID}:demo@192.0.2.1:443?sni=example.org&alpn=h3",
    "ss://YWVzLTI1Ni1nY206ZGVtbw@192.0.2.1:443",
    "socks://192.0.2.1:1080",
], ids=["reality", "xhttp", "trojan", "hy2", "tuic", "ss", "socks"])
def test_real_core_accepts_config(tmp_path, link, tun):
    root = Path(os.environ["DECKY_CORE_DIR"]).resolve()
    profile = parse_share_link(link)
    assert profile
    rules = [{"match": {"type": "domain", "value": "example.org"}, "action": "reject"}]
    rules.append({"match": {"type": "domain", "value": "domain:example.com"}, "action": "direct"})
    if profile["core"] == "sing-box":
        config = build_singbox_config(profile, tun, route_rules=rules)
        args = [root / "sing-box", "check", "-c"]
    else:
        config = XrayManager()._build_xray_config(profile, tun, route_rules=rules)
        args = [root / "xray", "run", "-test", "-c"]
    path = tmp_path / "config.json"
    path.write_text(json.dumps(config))
    result = subprocess.run([*args, path], capture_output=True, text=True, timeout=10)
    assert result.returncode == 0, result.stdout + result.stderr

@pytest.mark.parametrize(("value", "field"), [
    ("domain:example.org", "domain_suffix"),
    ("full:example.org", "domain"),
    ("regexp:example.org", "domain_regex"),
    ("keyword:example.org", "domain_keyword"),
])
def test_singbox_domain_match_prefix(value, field):
    profile = parse_share_link(f"tuic://{UUID}:demo@192.0.2.1:443")
    rules = [{"match": {"type": "domain", "value": value}, "action": "direct"}]
    config = build_singbox_config(profile, route_rules=rules)
    assert config["route"]["rules"][-1][field] == ["example.org"]


@pytest.mark.skipif(not os.getenv("DECKY_CORE_DIR"), reason="Linux core binaries not supplied")
def test_real_singbox_rule_sets(tmp_path):
    from backend.src.singbox_rules import RULE_SET_FILES
    directory = Path("bin/srss")
    if not directory.is_dir():
        pytest.skip("Run scripts/fetch-singbox-rules.sh bin/srss first")
    profile = parse_share_link(f"tuic://{UUID}:demo@192.0.2.1:443")
    rules = []
    for filename in RULE_SET_FILES:
        kind, name = filename[:-4].split("-", 1)
        rules.append({"match": {"type": kind, "value": f"{kind}:{name}"}, "action": "direct"})
    config = build_singbox_config(profile, True, route_rules=rules, rule_set_dir=directory)
    assert len(config["route"]["rule_set"]) == len(RULE_SET_FILES)
    path = tmp_path / "config.json"
    path.write_text(json.dumps(config))
    result = subprocess.run([Path(os.environ["DECKY_CORE_DIR"]) / "sing-box", "check", "-c", path],
                            capture_output=True, text=True, timeout=15)
    assert result.returncode == 0, result.stdout + result.stderr
