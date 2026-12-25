"""Stimmen die berechneten Töne? Misst die Grundfrequenz jedes Tons (Saiten 0..5, Bünde 0..9) und vergleicht mit dem Sollwert."""
import sys, pathlib
import numpy as np
sys.path.insert(0, str(pathlib.Path(__file__).parents[1] / "video"))
from gitarre import akkordton, gedaempft, ton, frequenz, NAMEN, SR
aus = 0
for s in range(6):
    for b in range(10):
        x = ton(s, b, 1.6)[int(.1 * SR):int(1.1 * SR)]
        F = np.abs(np.fft.rfft(x * np.hanning(len(x)), 1 << 20)); f = np.fft.rfftfreq(1 << 20, 1 / SR)
        soll = frequenz(s, b)
        # Harmonische Summe um den Sollwert: hier liegt das Maximum, wenn die Tonhöhe stimmt
        k = np.linspace(-80, 80, 641); g = [sum(np.interp(n * soll * 2 ** (c / 1200), f, F) for n in range(1, 9)) for c in k]
        c = k[int(np.argmax(g))]; aus = max(aus, abs(c))
        assert abs(c) < 3, (NAMEN[s], b, c)
print(f"60 Töne geprüft, größte Abweichung {aus:.2f} Cent; E tief {frequenz(0):.2f} Hz, A {frequenz(1):.2f}, hohes E {frequenz(5):.2f}")

# Gedämpfte Töne: kürzer als offene, die Tonhöhe bleibt erkennbar
for s in (0, 1):
    x, y = gedaempft(s, 0, 0.6), ton(s, 0, 0.6)
    e = lambda z, a, b: float(np.sum(z[int(a * SR):int(b * SR)] ** 2))
    assert e(x, 0.25, 0.5) / e(x, 0, 0.25) < 0.02 < 0.2 < e(y, 0.25, 0.5) / e(y, 0, 0.25), s
    F, f = np.abs(np.fft.rfft(x, 1 << 19)), np.fft.rfftfreq(1 << 19, 1 / SR)
    k = np.linspace(-200, 200, 401); g = [sum(np.interp(n * frequenz(s) * 2 ** (c / 1200), f, F) for n in range(1, 5)) for c in k]
    assert abs(k[int(np.argmax(g))]) < 25, (NAMEN[s], k[int(np.argmax(g))])
# Verzerrter Powerchord: Grundton und Quinte bilden zusammen einen tieferen gemeinsamen Ton, alle starken Anteile sind Vielfache davon
for T in ([(0, 0), (1, 2), (2, 2)], [(1, 0), (2, 2), (3, 2)], [(0, 3), (1, 5)], [(1, 5), (2, 7)], [(0, 7), (1, 9)], [(0, 2), (1, 4)], [(0, 4), (1, 6)], [(1, 4), (2, 6)]):
    x = akkordton(T, 2.0, True)[int(.2 * SR):int(1.4 * SR)]
    F, f = np.abs(np.fft.rfft(x * np.hanning(len(x)), 1 << 19)), np.fft.rfftfreq(1 << 19, 1 / SR)
    g = frequenz(*T[0]) / 2
    stark = [f[i] for i in range(1, len(F) - 1) if 50 < f[i] < 700 and F[i] > F[i - 1] and F[i] > F[i + 1] and F[i] > 0.12 * F.max()]
    assert stark and all(abs(q / g - round(q / g)) < 0.04 * max(1, q / g / 6) for q in stark), (T, [round(q / g, 2) for q in stark])
print("Gedämpfte Töne und verzerrte Powerchords in Ordnung")

# Offene Akkorde: Jede gegriffene Saite ist mit ihrem Grundton zu hören, ein Aufschlag klingt wie ein Abschlag mit denselben Saiten
import rifffilm
for k in ("Em", "E", "A", "D", "Am", "G", "C"):
    T = [q[:2] for q in rifffilm.AKKORDE[k][1]]
    x = akkordton(T, 2.0)[int(.2 * SR):int(1.6 * SR)]
    F, f = np.abs(np.fft.rfft(x * np.hanning(len(x)), 1 << 19)), np.fft.rfftfreq(1 << 19, 1 / SR)
    for s, b in T:
        q = frequenz(s, b); nah = (f > q * 0.985) & (f < q * 1.015)
        spitze = f[nah][int(np.argmax(F[nah]))]
        assert abs(1200 * np.log2(spitze / q)) < 6 and F[nah].max() > 0.05 * F.max(), (k, NAMEN[s], b, spitze, q)
L = rifffilm.gruppen(rifffilm.RIFFS["scheinwerfer"]["toene"])
assert [len(d) for d in (rifffilm.klang_je(L, i, 1) for i in range(3))] == [6, 6, 3] and rifffilm.griffname(rifffilm.voll(L)[2]) == "Em"
assert [round(d, 2) for d in rifffilm.klang_je(L, 1, 1)] == [1.02, 1.02, 1.02, 0.52, 0.52, 0.52]
# Wechsel im Schlagmuster: Beim letzten Aufschlag vor dem neuen Griff liegen nur noch die gemeinsamen Finger
L = rifffilm.gruppen(rifffilm.RIFFS["rueckenwind"]["toene"]); V = rifffilm.voll(L)
frei = [i for i, a in enumerate(L) if a[0] % 4 == 3.5]
assert len(frei) == 4 and all({q[1] for q in L[i][2]} == {0} for i in frei)
assert [rifffilm.gegriffen(V[i]) for i in frei][:2] == [{2: (1, 2)}] * 2 and all(len(rifffilm.gegriffen(V[i - 1])) >= 2 for i in frei)
print("Offene Akkorde und Schlagmuster in Ordnung")
