"""Generate every MP3 and waveform file the app uses from docs/lessons*.js.

Usage (from the repo root):
    python scripts/generate_audio.py                    # all lessons and drills
    python scripts/generate_audio.py --only s3,ec2      # specific lesson IDs (or 'drills')
    python scripts/generate_audio.py --check            # also transcribe with Whisper and print mismatches
"""
import argparse, json, re, subprocess
from pathlib import Path
import numpy as np, soundfile as sf, sherpa_onnx as so

ROOT = Path(__file__).resolve().parents[1]
DOCS, MODELS = ROOT / "docs", ROOT / "models"
KOKORO = MODELS / "kokoro-en-v0_19"
WHISPER = MODELS / "sherpa-onnx-whisper-base.en"
SAY = {"EC2": "E C 2", "S3": "S 3", "EBS": "E B S", "VPC": "V P C"}

def load():
    raw = (DOCS / "lessons.js").read_text()
    base = json.loads(raw[raw.index("["):raw.rindex("]") + 1])
    raw2 = (DOCS / "lessons2.js").read_text()
    p1, p2 = raw2.split("window.DRILLS=")
    more = json.loads(p1[p1.index("["):p1.rindex("]") + 1])
    drills = json.loads(p2[:p2.rindex("]") + 1])
    return base, more, drills

def load_peaks(path):
    if not path.exists(): return {}
    raw = path.read_text()
    return json.loads(raw[raw.index("{"):raw.rindex("}") + 1])

def words(x):
    return re.sub(r"[^a-z0-9 ]", "", x.lower().replace("-", " ")).split()

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true")
    ap.add_argument("--only", help="comma-separated lesson IDs or 'drills' to regenerate only selected items")
    args = ap.parse_args()
    only = set(x.strip() for x in args.only.split(",") if x.strip()) if args.only else None

    base, more, drills = load()
    if only:
        valid = {l["id"] for l in base + more} | {"drills"}
        unknown = only - valid
        if unknown:
            raise SystemExit(f"Unknown --only target(s): {', '.join(sorted(unknown))}")

    k = str(KOKORO) + "/"
    tts = so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(
        kokoro=so.OfflineTtsKokoroModelConfig(model=k + "model.onnx", voices=k + "voices.bin",
            tokens=k + "tokens.txt", data_dir=k + "espeak-ng-data"), num_threads=2)))
    asr = None
    if args.check:
        w = str(WHISPER) + "/base.en-"
        asr = so.OfflineRecognizer.from_whisper(encoder=w + "encoder.int8.onnx",
            decoder=w + "decoder.int8.onnx", tokens=w + "tokens.txt", num_threads=2)
    out = DOCS / "audio"; out.mkdir(exist_ok=True)

    def save(a, sr, name):
        tmp = out / "_tmp.wav"; sf.write(tmp, a, sr)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(tmp), "-ac", "1", "-b:a", "64k",
                        str(out / f"{name}.mp3")], check=True)
        tmp.unlink()

    def make(text, voice, name, speed):
        x = re.sub(r"[\[\]]", "", text)
        for a, b in SAY.items(): x = x.replace(a, b)
        g = tts.generate(x, sid=voice, speed=speed)
        a = np.array(g.samples, dtype=np.float32); sr = g.sample_rate
        nz = np.where(abs(a) > .01)[0]
        a = a[max(0, nz[0] - int(.05 * sr)):nz[-1] + int(.15 * sr)]; a *= .85 / abs(a).max()
        save(a, sr, name)
        if asr:
            s = asr.create_stream(); s.accept_waveform(sr, a); asr.decode_stream(s)
            if words(s.result.text) != words(text): print("CHECK", name, "|", x, "|", s.result.text)
        pk = [float(np.sqrt((c ** 2).mean())) for c in np.array_split(a, 64)]; m = max(pk)
        return a, sr, {"d": round(len(a) / sr, 2), "p": [round(q / m * 99) for q in pk]}

    def lessons(L, peaks, default_voice):
        for n, l in enumerate(L):
            if only and l["id"] not in only: continue
            peaks[l["id"]] = []; full = []
            lv = l.get("lv", 0); speed = [1.0, 1.05, 1.12][lv]; gap = .45 if lv == 0 else .35
            for i, s in enumerate(l["s"]):
                assert len(re.findall(r"\[.+?\]", s["en"])) == 1, s["en"]
                v = s.get("v", l.get("v", default_voice(n)))
                a, sr, p = make(s["en"], v, f"{l['id']}-{i+1}", speed)
                peaks[l["id"]].append(p); full += [a, np.zeros(int(gap * sr), np.float32)]
            save(np.concatenate(full), sr, l["id"] + "-full"); print("done", l["id"])

    P1 = load_peaks(DOCS / "peaks.js") if only else {}
    P2 = load_peaks(DOCS / "peaks2.js") if only else {}
    lessons(base, P1, lambda n: [1, 6][n % 2])
    lessons(more, P2, lambda n: 1)
    if not only or "drills" in only:
        for i, d in enumerate(drills):
            for c in "ab": P2[f"d{i+1}{c}"] = [make(d[c], [1, 6, 3, 9][i % 4], f"d{i+1}{c}", 1.0)[2]]
    (DOCS / "peaks.js").write_text("window.PEAKS=" + json.dumps(P1, separators=(",", ":")) + ";")
    (DOCS / "peaks2.js").write_text("Object.assign(window.PEAKS," + json.dumps(P2, separators=(",", ":")) + ");")

if __name__ == "__main__":
    main()
