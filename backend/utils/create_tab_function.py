from .imports import *
from .determine_note_function import *
from .constant_Q_transform_function import *
from .tab_nodes_function import *


def create_tab(audio_file):

    audio_track, sample_frequency = librosa.load(audio_file)
    length = len(audio_track)
    pick_attack_interval = 0.1  # time removed from each onset to account for bias from pick attack, as discussed in analysis
    pick_attack_interval_samples = round(pick_attack_interval * sample_frequency)
    onsets = librosa.onset.onset_detect(
        y=audio_track, sr=sample_frequency, units="samples"
    )
    notes = []
    for i in range(len(onsets)):
        # skip onsets too close to the next one (pick attack)
        if i < len(onsets) - 1:
            if onsets[i + 1] - onsets[i] <= pick_attack_interval_samples:
                continue
            start = onsets[i] + pick_attack_interval_samples
            end = onsets[i + 1]
        else:
            # last onset
            if length - onsets[i] <= pick_attack_interval_samples:
                continue
            start = onsets[i] + pick_attack_interval_samples
            end = length

        if start >= end:
            continue  # if pick attack window larger than the analysed timeframe
        analysis_interval = audio_track[start:end]
        note = determine_note(
            extract_dominant_frequency(
                constant_q_transform(analysis_interval, sample_frequency),
                sample_frequency,
            )
        )
        notes.append(note)

    # construct into a linked list to store into database

    dummy = TabNode()
    current = dummy

    for note in notes:
        next = TabNode(note["string"], note["fret"])
        current.next = next
        current = next

    return dummy.next
