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
for T in ([(0, 0), (1, 2), (2, 2)], [(1, 0), (2, 2), (3, 2)], [(0, 3), (1, 5)], [(1, 5), (2, 7)], [(0, 7), (1, 9)]):
    x = akkordton(T, 2.0, True)[int(.2 * SR):int(1.4 * SR)]
    F, f = np.abs(np.fft.rfft(x * np.hanning(len(x)), 1 << 19)), np.fft.rfftfreq(1 << 19, 1 / SR)
    g = frequenz(*T[0]) / 2
    stark = [f[i] for i in range(1, len(F) - 1) if 50 < f[i] < 700 and F[i] > F[i - 1] and F[i] > F[i + 1] and F[i] > 0.12 * F.max()]
    assert stark and all(abs(q / g - round(q / g)) < 0.04 * max(1, q / g / 6) for q in stark), (T, [round(q / g, 2) for q in stark])
print("Gedämpfte Töne und verzerrte Powerchords in Ordnung")
