"""Generador reproducible de catalogo_uniformes.js para la release 6.2.0 -> 6.2.1.

Uso:
  python generar_catalogo_621.py            # dry-run: valida y muestra conteos
  python generar_catalogo_621.py --write    # escribe catalogo_uniformes.js
"""
import argparse
import collections
import copy
import json
import re
import sys
from pathlib import Path

UNIF = Path(__file__).resolve().parents[1]
REPO = UNIF.parent
EXTRACT = Path(r"C:\Users\David\Documents\proyectos\_extraccion_621\full_extract")
STATE_PATH = EXTRACT / "release_state.json"
DIFF_PATH = EXTRACT / "diff_620_vs_621_report.json"
CATALOG_JS = UNIF / "catalogo_uniformes.js"
SNAP_DIR = UNIF / "versiones" / "6.2.0"
MANIFEST = json.loads((SNAP_DIR / "manifiesto.json").read_text(encoding="utf-8"))
STATE = json.loads(STATE_PATH.read_text(encoding="utf-8"))
DIFF = json.loads(DIFF_PATH.read_text(encoding="utf-8"))

VER_OLD = "6.2.0"
VER_NEW = "6.2.1"


def parse_consts(text):
    """Extrae CATALOG y CATALOG_HISTORIAL del JS generado sin ejecutarlo."""
    out = {}
    for name, nxt in [("CATALOG", "const CATALOG_HISTORIAL"),
                      ("CATALOG_HISTORIAL", "const CATALOG_RETIRADOS")]:
        m = re.search(r"const " + name + r"\s*=\s*", text)
        assert m, f"no se encontro {name}"
        end = text.index("\n" + nxt, m.end())
        out[name], _ = json.JSONDecoder().raw_decode(text[m.end():end])
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--write", action="store_true")
    args = ap.parse_args()

    src = parse_consts(CATALOG_JS.read_text(encoding="utf-8"))
    catalog = copy.deepcopy(src["CATALOG"])
    history = copy.deepcopy(src["CATALOG_HISTORIAL"])

    changed_ids = {x["kit_id"] for x in DIFF["r_ll_620_vs_621"]["changed_all"]}
    archived_paths = {f["kit_id"]: f["archive_path"] for f in MANIFEST["files"]}
    assert set(archived_paths) <= changed_ids
    not_in_catalog = changed_ids - set(archived_paths)
    assert len(not_in_catalog) == 15, ("kits cambiados sin entrada en catalogo", len(not_in_catalog))

    new_kits = {k["kit_id"]: k["metadata"] for k in STATE["step2_assets"]["new"]}
    assert set(new_kits) == {"u5082_p5", "u1255_p3"}

    before = collections.Counter(u.get("version_status") for t in catalog for u in t["uniformes"])
    print("ANTES  CATALOG:", dict(before), "total", sum(before.values()),
          "| HIST:", sum(len(t["uniformes"]) for t in history), flush=True)

    # 1) Estados de CATALOG: solo los 282 del diff son 'actualizado' en 6.2.1;
    #    se identifica la entrada exacta por (kit_id, ruta_6.2.0) porque existen
    #    variantes Oficial/Alternativo que comparten kit_id con otra ruta.
    #    Los estados anteriores ('actualizado'/'nuevo' de 6.2.0) pasan a 'sin_cambios'.
    changed_pairs = {(f["kit_id"], f["ruta"]) for f in MANIFEST["files"]}
    assert len(changed_pairs) == len(archived_paths) == 282
    found_changed = set()
    for team in catalog:
        for u in team["uniformes"]:
            pair = (u["kit_id"], u["ruta"])
            if pair in changed_pairs:
                u["version_status"] = "actualizado"
                found_changed.add(pair)
            else:
                u["version_status"] = "sin_cambios"
    assert found_changed == changed_pairs, (
        "faltan kits cambiados en catalogo", changed_pairs - found_changed)

    # 2) Historial: version anterior (6.2.0) de cada kit actualizado en 6.2.1.
    #    Se agrupa por equipo/continente/liga exactamente como el historial existente.
    hist_index = {}
    for team in history:
        key = (team["continenteFolder"], team["ligaFolder"], team["equipo"])
        hist_index[key] = team

    old_uniformes = {u["kit_id"]: u for t in src["CATALOG"] for u in t["uniformes"]}
    new_hist_entries = collections.defaultdict(list)
    for team in src["CATALOG"]:
        key = (team["continenteFolder"], team["ligaFolder"], team["equipo"])
        for u in team["uniformes"]:
            pair = (u["kit_id"], u["ruta"])
            if pair not in changed_pairs:
                continue
            prev = copy.deepcopy(u)
            prev["ruta"] = "versiones/" + VER_OLD + "/" + archived_paths[pair[0]]
            prev["version_status"] = "actualizado"
            prev["version_origen"] = VER_OLD
            prev["version_destino"] = VER_NEW
            prev["historico"] = True
            new_hist_entries[key].append(prev)

    for key, entries in new_hist_entries.items():
        if key not in hist_index:
            base_team = next(t for t in src["CATALOG"]
                             if (t["continenteFolder"], t["ligaFolder"], t["equipo"]) == key)
            team = {k: v for k, v in base_team.items() if k != "uniformes"}
            team["uniformes"] = []
            history.append(team)
            hist_index[key] = team
        hist_index[key]["uniformes"].extend(entries)

    # 3) Kits nuevos: agregar al equipo existente (sin duplicar equipo).
    catalog_index = {(t["continenteFolder"], t["ligaFolder"], t["equipo"]): t for t in catalog}
    added = set()
    for kid, meta in new_kits.items():
        # Resolver equipo por prefijo numerico del kit_id (u5082 -> eFootball_5082, u1255 -> SA_o_Paulo_F.C)
        team_num = int(re.match(r"u(\d+)_", kid).group(1))
        candidates = [t for t in catalog if any(
            re.match(r"u(\d+)_", u["kit_id"]) and int(re.match(r"u(\d+)_", u["kit_id"]).group(1)) == team_num
            for u in t["uniformes"])]
        assert len(candidates) == 1, (kid, len(candidates))
        team = candidates[0]
        assert not any(u["kit_id"] == kid for u in team["uniformes"]), ("duplicado", kid)
        u = {k: v for k, v in meta.items() if k != "atlas_3d"}
        team["uniformes"].append(u)
        added.add(kid)

    # Recalcular _history_count
    for team in history:
        team["_history_count"] = len(team["uniformes"])

    # 4) Validaciones
    after = collections.Counter(u.get("version_status") for t in catalog for u in t["uniformes"])
    hist_counter = collections.Counter(u.get("version_status") for t in history for u in t["uniformes"])
    print("DEBUG after:", dict(after), "hist:", dict(hist_counter), flush=True)
    assert after["nuevo"] == 2 and after["actualizado"] == 282
    assert after["sin_cambios"] == before["sin_cambios"] - 282 + before["actualizado"] + before["nuevo"]
    assert sum(after.values()) == sum(before.values()) + 2
    assert hist_counter["actualizado"] == before["actualizado"] + 282
    assert hist_counter["retirado"] == 237  # retirados de 6.0.1 se conservan sin cambios

    hist_621 = [u for t in history for u in t["uniformes"]
                if u.get("version_destino") == VER_NEW and u.get("version_origen") == VER_OLD]
    assert len(hist_621) == 282
    assert {u["kit_id"] for u in hist_621} == set(archived_paths)
    assert all((UNIF / u["ruta"]).is_file() for u in hist_621), "falta PNG archivado"

    for team in catalog:
        ids = [u["kit_id"] for u in team["uniformes"]]
        # Permitir duplicados solo si provienen del esquema 6.2.0 (variantes Oficial/Alternativo)
        key = (team["continenteFolder"], team["ligaFolder"], team["equipo"])
        src_ids = [u["kit_id"] for t in src["CATALOG"]
                   if (t["continenteFolder"], t["ligaFolder"], t["equipo"]) == key
                   for u in t["uniformes"]]
        for kid, cnt in collections.Counter(ids).items():
            expected = src_ids.count(kid) + (1 if kid in added else 0)
            assert cnt == expected, ("nuevo duplicado invalido", team["equipo"], kid)

    cat_kits = [u for t in catalog for u in t["uniformes"]]
    missing = []
    for u in cat_kits:
        for field in ("ruta", "silueta", "combinada"):
            val = u.get(field)
            if val and not (UNIF / val).is_file():
                missing.append((u["kit_id"], field, val))
    assert not missing, ("rutas rotas", missing[:5])

    print("DESPUES CATALOG:", dict(after), "total", sum(after.values()),
          "| HIST:", dict(hist_counter), "total", sum(hist_counter.values()), flush=True)
    print("Nuevos agregados:", sorted(added), "| historial 6.2.0->6.2.1:", len(hist_621), flush=True)

    if not args.write:
        print("DRY-RUN: no se escribio catalogo_uniformes.js", flush=True)
        return

    lines = [
        f'const CATALOG_VERSION = "{VER_NEW}";',
        "const CATALOG = " + json.dumps(catalog, ensure_ascii=False, separators=(",", ":")) + ";",
        "const CATALOG_HISTORIAL = " + json.dumps(history, ensure_ascii=False, separators=(",", ":")) + ";",
        'const CATALOG_RETIRADOS = CATALOG_HISTORIAL.map(t => Object.assign({}, t, {uniformes: t.uniformes.filter(u => u.version_status === "retirado")})).filter(t => t.uniformes.length);',
        "window.CATALOG = CATALOG;",
        "window.CATALOG_HISTORIAL = CATALOG_HISTORIAL;",
        "window.CATALOG_RETIRADOS = CATALOG_RETIRADOS;",
        "",
    ]
    CATALOG_JS.write_text("\n".join(lines), encoding="utf-8")
    print("ESCRITO:", CATALOG_JS, "bytes", CATALOG_JS.stat().st_size, flush=True)

    STATE["step3_catalog"] = {
        "status": "done",
        "generator_script": str(Path(__file__).resolve()),
        "counts": {"catalog": dict(after), "catalog_total": sum(after.values()),
                   "historial": dict(hist_counter), "historial_total": sum(hist_counter.values()),
                   "new_kits": sorted(added), "updated": 282, "retirados": 0},
        "catalog_version": VER_NEW,
    }
    STATE_PATH.write_text(json.dumps(STATE, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("handoff actualizado", flush=True)


if __name__ == "__main__":
    main()
