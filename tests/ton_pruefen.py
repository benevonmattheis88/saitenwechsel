"""Stimmen die berechneten Töne? Misst die Grundfrequenz jedes Tons (Saiten 0..5, Bünde 0..9) und vergleicht mit dem Sollwert."""
import sys, pathlib
import numpy as np
sys.path.insert(0, str(pathlib.Path(__file__).parents[1] / "video"))
from gitarre import ton, frequenz, NAMEN, SR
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
