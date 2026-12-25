#!/usr/bin/env python3
# taller.py t1.0 - Equipos sugeridos de la pestaña 🔧 Taller del concesionario: escribe taller.json
# con los datos de Coriolis (https://github.com/EDCD/coriolis-data). El juego es de Frontier Developments.
#   git clone --depth 1 https://github.com/EDCD/coriolis-data /otra/carpeta
#   python3 tools/taller.py /otra/carpeta     (repetir cuando Coriolis añada naves o cambie precios)
# El equipo es criterio nuestro. Dos niveles por actividad: "b" básico y "a" bueno.
import json, os, sys
from glob import glob

NAVES = {   # símbolo de Coriolis: nombre de la nave en el diario del juego (la web lo busca en minúsculas)
    "adder": "Adder", "alliance_challenger": "TypeX_3", "alliance_chieftain": "TypeX", "alliance_crusader": "TypeX_2",
    "anaconda": "Anaconda", "asp": "Asp", "asp_scout": "Asp_Scout", "beluga": "BelugaLiner", "cobra_mk_iii": "CobraMkIII",
    "cobra_mk_iv": "CobraMkIV", "cobramkv": "CobraMkV", "diamondback": "DiamondBack", "diamondback_explorer": "DiamondBackXL",
    "dolphin": "Dolphin", "eagle": "Eagle", "explorer_nx": "Explorer_NX", "federal_assault_ship": "Federation_Dropship_MkII",
    "federal_corvette": "Federation_Corvette", "federal_dropship": "Federation_Dropship", "federal_gunship": "Federation_Gunship",
    "fer_de_lance": "FerDeLance", "hauler": "Hauler", "imperial_clipper": "Empire_Trader", "imperial_corsair": "Corsair",
    "imperial_courier": "Empire_Courier", "imperial_cutter": "Cutter", "imperial_eagle": "Empire_Eagle", "keelback": "Independant_Trader",
    "kestrel": "smallcombat01_nx", "krait_mkii": "Krait_MkII", "krait_phantom": "Krait_Light", "mamba": "Mamba", "mandalay": "Mandalay",
    "orca": "Orca", "panthermkii": "PantherMkII", "python": "Python", "python_nx": "Python_NX", "sidewinder": "SideWinder",
    "type_10_defender": "Type9_Military", "type_11_prospector": "LakonMiner", "type_6_transporter": "Type6", "type_7_transport": "Type7",
    "type_8_transport": "Type8", "type_9_heavy": "Type9", "viper": "Viper", "viper_mk_iv": "Viper_MkIV", "vulture": "Vulture"}
COMBATE = set("""sidewinder eagle imperial_eagle imperial_courier viper viper_mk_iv cobra_mk_iii cobramkv vulture kestrel diamondback
    alliance_chieftain alliance_crusader alliance_challenger federal_assault_ship federal_gunship federal_dropship fer_de_lance mamba
    krait_mkii python python_nx imperial_corsair anaconda federal_corvette imperial_cutter type_10_defender""".split())
MINERIA = set("""cobra_mk_iii cobra_mk_iv cobramkv keelback asp type_6_transporter type_7_transport type_8_transport type_9_heavy
    type_10_defender type_11_prospector krait_mkii krait_phantom python imperial_corsair anaconda imperial_cutter panthermkii""".split())
CARGA = set("""sidewinder hauler adder cobra_mk_iii cobra_mk_iv cobramkv keelback asp dolphin type_6_transporter type_7_transport
    type_8_transport type_9_heavy type_10_defender type_11_prospector krait_mkii krait_phantom python mandalay imperial_clipper
    imperial_corsair anaconda imperial_cutter orca beluga panthermkii explorer_nx""".split())
EXPLORA = set("""sidewinder hauler adder cobra_mk_iii cobramkv diamondback diamondback_explorer dolphin asp asp_scout krait_phantom
    krait_mkii mandalay explorer_nx orca beluga anaconda imperial_courier type_6_transporter""".split())
TAM = {1: "pequeño", 2: "mediano", 3: "grande", 4: "enorme"}
NIVEL = {"E": 1, "D": 2, "C": 3, "B": 4, "A": 5}
HUECO = {0: "Tiny", 1: "Small", 2: "Medium", 3: "Large", 4: "Huge"}


def carga_modulos(raiz):
    """símbolo en minúsculas -> módulo de tienda (sin los pre-modificados, que no tienen precio)"""
    M = {}
    for f in glob(os.path.join(raiz, "modules", "*", "*.json")):
        with open(f, encoding="utf-8") as h:
            for grupo, L in json.load(h).items():
                for x in L:
                    if x.get("symbol") and x.get("cost") and not x.get("preEngineered"):
                        M.setdefault(x["symbol"].lower(), {**x, "grupo": grupo})
    return M


class Montaje:
    def __init__(self, M, nave, v):
        self.M, self.nave, self.p, self.v = M, nave, v["properties"], v
        self.std = v["slots"]["standard"]
        self.puesto = []            # (hueco, nombre, módulo)
        self.libres, self.armas, self.utiles = [], [], []
        self.huecos()

    # nombres de los huecos como en el diario del juego, con las mismas reglas que usa Coriolis al importar
    def huecos(self):
        n = {}
        for x in self.v["slots"]["hardpoints"]:
            c, pre = (x["class"], x["name"]) if isinstance(x, dict) else (x, "")
            n[c] = n.get(c, 0) + 1
            if self.nave == "type_8_transport" and c == 1 and n[c] == 3:
                n[c] += 1
            h = {"hueco": f"{HUECO[c]}{pre}Hardpoint{n[c]}", "c": c, "solo": set(x["eligible"]) if isinstance(x, dict) else None}
            (self.armas if c else self.utiles).append(h)
        k, cuenta = (0 if self.nave == "type_9_heavy" else 1), {}
        especial = {"Military": "Military0", "Cargo": "Cargo0", "Limpets": "LimpetController0", "Fighter": "FighterBay0"}
        for x in self.v["slots"]["internal"]:
            if isinstance(x, dict):
                if x["name"] in especial:
                    cuenta[x["name"]] = cuenta.get(x["name"], 0) + 1
                    self.libres.append({"hueco": especial[x["name"]] + str(cuenta[x["name"]]), "c": x["class"], "solo": set(x["eligible"])})
                continue
            if k == {"anaconda": 11, "type_9_heavy": 9, "type_10_defender": 9}.get(self.nave):
                k += 2
            elif k == 4 and self.nave == "vulture":
                k += 1
            self.libres.append({"hueco": f"Slot{k:02d}_Size{x}", "c": x, "solo": None})
            k += 1

    def mod(self, simbolo):
        return self.M.get(simbolo.lower())

    def pon(self, hueco, nombre, simbolo):
        m = self.mod(simbolo)
        if not m:
            raise KeyError(f"{self.nave}: no hay módulo {simbolo}")
        self.puesto.append((hueco, nombre, m))
        return m

    def interno(self, nombre, patron, ideal=8, minimo=1):
        """Pone el módulo en el hueco más pequeño donde quepa el tamaño ideal; si no hay, en el mayor que quede."""
        L = sorted(self.libres, key=lambda h: (h["solo"] is None, h["c"]))   # primero los huecos reservados
        L = [h for h in L if h["c"] >= ideal] + sorted([h for h in L if h["c"] < ideal], key=lambda h: -h["c"])
        for h in L:
            for c in range(min(ideal, h["c"]), minimo - 1, -1):
                m = self.mod(patron.format(c))
                if m and (h["solo"] is None or m["grupo"] in h["solo"]):
                    self.libres.remove(h)
                    return self.pon(h["hueco"], nombre, m["symbol"])
        return None

    def util(self, nombre, simbolo, n=1):
        for _ in range(min(n, len(self.utiles))):
            self.pon(self.utiles.pop(0)["hueco"], nombre, simbolo)

    def suma(self, campo):
        return sum(m.get(campo) or 0 for _, _, m in self.puesto)


def monta(M, nave, v, act, bueno, ahorro=0):
    """ahorro 0..3: cuánto se recorta el consumo si la planta de energía no llega"""
    b = Montaje(M, nave, v)
    p, s = b.p, b.std
    ligera = act in ("explora", "carga")
    nivel = lambda bien, mal: NIVEL[bien if bueno else mal]
    escudo = next(c for c in range(1, 9) if (b.mod(f"Int_ShieldGenerator_Size{c}_Class2") or {}).get("maxmass", 0) >= p["hullMass"] * 1.2)

    if act == "explora":
        b.interno("Recolector de combustible", "Int_FuelScoop_Size{}_Class%d" % nivel("A", "D"))
        b.interno("Escudo", "Int_ShieldGenerator_Size{}_Class2", escudo, max(1, escudo - 1))
        b.interno("Escáner de superficie", "Int_DetailedSurfaceScanner_Tiny", 1)
        if ahorro < 2:
            b.interno("Hangar para SRV", "Int_BuggyBay_Size{}_Class2", 4, 2)
        if not ahorro:
            b.interno("Reparador de módulos", "Int_Repairer_Size{}_Class%d" % nivel("A", "D"), 3)
        b.interno("Ayuda al supercrucero", "Int_SupercruiseAssist", 1)
        b.interno("Ordenador de atraque", "Int_DockingComputer_Advanced", 1)
        b.interno("Bodega", "Int_CargoRack_Size{}_Class1", 3)
        b.util("Disipador de calor", "Hpt_HeatSinkLauncher_Turret_Tiny", 2)
    elif act == "carga":
        b.interno("Escudo", "Int_ShieldGenerator_Size{}_Class%d" % (2 if ahorro else nivel("A", "D")), escudo, max(1, escudo - 1))
        b.interno("Ordenador de atraque", "Int_DockingComputer_Advanced", 1)
        b.interno("Ayuda al supercrucero", "Int_SupercruiseAssist", 1)
        if nave == "panthermkii":                   # sus dos huecos reservados llevan la bodega grande
            b.interno("Bodega Mk II", "Int_LargeCargoRack_Size{}_Class1", 8, 8)
            b.interno("Bodega Mk II", "Int_LargeCargoRack_Size{}_Class1", 7, 7)
        while b.interno("Bodega", "Int_CargoRack_Size{}_Class1"):
            pass
        b.util("Señuelos", "Hpt_ChaffLauncher_Tiny")
        if bueno:
            b.util("Defensa puntual", "Hpt_PlasmaPointDefence_Turret_Tiny")
    elif act == "mina":
        n = 0
        for h in sorted(b.armas, key=lambda h: -min(h["c"], 2)):
            if n < 3 and (h["solo"] is None or "ml" in h["solo"]):
                b.pon(h["hueco"], "Láser minero", "Hpt_MiningLaser_Fixed_" + ("Medium" if h["c"] > 1 and ahorro < 2 else "Small"))
                n += 1
        b.interno("Refinería", "Int_Refinery_Size{}_Class%d" % nivel("A", "D"), 4)
        for _ in range(2 if bueno and len(b.libres) > 7 else 1):
            b.interno("Drones recolectores", "Int_DroneControl_Collection_Size{}_Class%d" % nivel("A", "D"), 5 if any(h["hueco"].startswith("Limpet") for h in b.libres) else 3)
        b.interno("Drones prospectores", "Int_DroneControl_Prospector_Size{}_Class%d" % nivel("A", "D"), 1)
        b.interno("Escudo", "Int_ShieldGenerator_Size{}_Class%d" % (2 if ahorro else nivel("A", "D")), escudo, max(1, escudo - 1))
        while b.interno("Bodega", "Int_CargoRack_Size{}_Class1"):
            pass
        b.util("Analizador de pulsos", "Hpt_MRAScanner_Size0_Class%d" % (1 if ahorro else nivel("C", "E")))
    else:
        b.interno("Escudo de carga rápida", "Int_ShieldGenerator_Size{}_Class3_Fast", 8, max(1, escudo - 1))
        mayor = max(h["c"] for h in b.armas)
        for h in b.armas:
            t = ("Small", "Medium", "Large", "Huge")[h["c"] - 1]
            if h["c"] == mayor and bueno and not ahorro:
                b.pon(h["hueco"], "Láser de haz " + TAM[h["c"]], f"Hpt_BeamLaser_Gimbal_{t}")
            elif h["c"] == mayor:
                b.pon(h["hueco"], "Láser de pulsos " + TAM[h["c"]], f"Hpt_PulseLaser_Gimbal_{t}")
            else:
                b.pon(h["hueco"], "Multicañón " + TAM[h["c"]], f"Hpt_MultiCannon_Gimbal_{t}")
        b.util("Señuelos", "Hpt_ChaffLauncher_Tiny")
        b.util("Potenciador de escudo", "Hpt_ShieldBooster_Size0_Class%d" % (1 if ahorro > 1 or not bueno else 5), 0 if ahorro > 2 else 8)
        while b.interno("Refuerzo de casco", "Int_HullReinforcement_Size{}_Class%d" % (2 if bueno else 1), 5):
            pass

    b.pon("FuelTank", "Depósito", f"Int_FuelTank_Size{s[6]}_Class3")
    b.pon("LifeSupport", "Soporte vital", f"Int_LifeSupport_Size{s[3]}_Class2")
    b.pon("Radar", "Sensores", f"Int_Sensors_Size{s[5]}_Class2")
    salto = b.pon("FrameShiftDrive", "Motor de salto SCO", f"Int_Hyperdrive_Overcharge_Size{s[2]}_Class%d" % (5 if bueno or act == "explora" else 3))
    for c in range(nivel("D" if ligera else "A", "D" if ligera else "C"), 6):       # que dé para usar el turbo
        d = b.mod(f"Int_PowerDistributor_Size{s[4]}_Class{c}")
        if d["engcap"] > p["boostEnergy"]:
            break
    b.pon("PowerDistributor", "Distribuidor", d["symbol"])
    masa = p["hullMass"] + b.suma("mass") + b.suma("fuel") + b.suma("cargo")
    for c in range(nivel("D" if act == "explora" else "A", "D" if ligera else "C"), 6):   # que mueva la nave llena
        t = b.mod(f"Int_Engine_Size{s[1]}_Class{c}")
        if t["maxmass"] >= masa * 1.05:
            break
    b.pon("MainEngines", "Propulsores", t["symbol"])
    gasto = b.suma("power") + .6                    # .6 = compuerta de carga
    P = [x for k, x in M.items() if x["grupo"] == "pp" and k.startswith("int_powerplant_size") and x["class"] <= s[0] and x["pgen"] >= gasto]
    if not P:
        if ahorro < 3:
            return monta(M, nave, v, act, bueno, ahorro + 1)
        raise ValueError(f"{nave} {act}: no hay planta para {gasto:.1f} MW")
    b.pon("PowerPlant", "Planta de energía", min(P, key=lambda x: (x["mass"], x["cost"]) if bueno else (x["cost"],))["symbol"])
    vacia = p["hullMass"] + b.suma("mass")
    al = (salto["maxfuel"] / salto["fuelmul"]) ** (1 / salto["fuelpower"]) * salto["optmass"] / (vacia + salto["maxfuel"])
    return b, round(al, 1)


def main():
    raiz = sys.argv[1]
    M, V = carga_modulos(raiz), {}
    for f in glob(os.path.join(raiz, "ships", "*.json")):
        with open(f, encoding="utf-8") as h:
            V.update(json.load(h))
    ids, mods, naves = {}, [], {}
    for nave, fd in NAVES.items():
        v, E = V[nave], {}
        for act, quien in (("explora", EXPLORA), ("carga", CARGA), ("mina", MINERIA), ("combate", COMBATE)):
            if nave not in quien:
                continue
            E[act] = {}
            for nivel in "ba":
                b, al = monta(M, nave, v, act, nivel == "a")
                L = []
                for hueco, nombre, m in b.puesto:
                    k = (nombre, m["symbol"])
                    if k not in ids:
                        ids[k] = len(mods)
                        mods.append([nombre, f"{m['class'] or ''}{m['rating']}" if m["class"] else "", m["cost"], m["symbol"]])
                    L.append([hueco, ids[k]])
                E[act][nivel] = {"al": al, "t": int(b.suma("cargo")), "m": L}
        naves[fd.lower()] = {"fd": fd, "casco": v["properties"]["hullCost"], "e": E}
    destino = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "taller.json")
    with open(destino, "w", encoding="utf-8") as f:
        json.dump({"ver": "t1.0", "mods": mods, "naves": naves}, f, ensure_ascii=False, separators=(",", ":"))
    print(f"taller.json: {len(naves)} naves, {sum(len(x['e']) for x in naves.values())} equipos con dos niveles, {len(mods)} módulos")


if __name__ == "__main__":
    main()
