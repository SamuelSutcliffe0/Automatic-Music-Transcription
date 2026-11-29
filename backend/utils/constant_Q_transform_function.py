import cmath
import math
import numpy as np

def apply_zero_padding(x, Nk):
    pad_length = math.ceil(Nk / 2)
    return np.pad(x, (pad_length, pad_length))

def calculate_window_function(n, Nk):
    alpha = 25/46
    return  alpha - ((1 - alpha)*cmath.cos((2 * cmath.pi * n)/(Nk - 1)))

def calculate_window_length(q, B, fs, fk):
    return int(round(((q * fs)/(fk * (2 ** (1/B) - 1)))))

def calculate_frequency_atom(n, Nk, fk, fs):
    w = calculate_window_function(n, Nk)
    i =  complex(0,1)
    return ((1 / Nk) * (w) * cmath.exp(-i * 2 * cmath.pi * n * fk * (1  /  fs)))

def calculate_central_frequency(f1, k, B):
    return (f1 * (2 ** ((k)/B)))

def constant_q_transform(signal, sample_frequency):
    
    x_raw = np.array(signal)
    fs = sample_frequency
    f1 = 82.41
    B = 12
    bins = 84
    q = 1
    hop_size_scale = 1/4
    Xcq = [[] for _ in range(84)]

    Fks = []
    Nks = []
    Hks = []
    for k in range(bins):
        fk = calculate_central_frequency(f1, k, B)
        Fks.append(fk)

        Nk = calculate_window_length(q, B, fs, fk)
        Nks.append(Nk)

        Hk = int(round(Nk * hop_size_scale))
        Hk = max(Hk, 50)
        Hks.append(Hk)

    x = apply_zero_padding(x_raw, Nks[0])

    for k in range(bins):
        
        fk = Fks[k]
        Nk = Nks[k]
        Hk = Hks[k]

        atoms = []
        for r in range(0, Nk):
            atoms.append(calculate_frequency_atom(r, Nk, fk, fs))

        for n in range(Nk//2, len(x) - Nk//2, Hk):

            coefficient_sum = 0

            for r in range(Nk):
                j = n - Nk//2 + r
                coefficient_sum += ( x[j] * atoms[r].conjugate() )
                
            Xcq[k].append(abs(coefficient_sum) ** 2) # append power not complex form


    return Xcq


def extract_dominant_frequency(signal, sample_frequency):
    X = constant_q_transform(signal, sample_frequency)

    mean_X = [np.mean(bin) for bin in X]

    best_bin = np.argmax(mean_X)
    dominant_f = 82.41 * (2 ** (best_bin / 12))
    return dominant_f