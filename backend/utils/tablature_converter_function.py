from .imports import *
from .tab_nodes_function import *


def convert_to_tablature_form(head: TabNode):

    tab = []
    tab.append(["|e", "|B", "|G", "|D", "|A", "|E"])

    current = head
    while current:
        string_number = current.get_string_number()
        fret_number = current.get_fret_number()
        note = []

        for i in range(6, 0, -1):
            if str(i) == str(string_number):
                note.append(f"-{fret_number}-")
            else:
                note.append("---" if fret_number < 10 else "----")
        tab.append(note)

        current = current.next

    tab.append(["|" for _ in range(6)])
    tab = np.array(tab)

    return tab.T.tolist()
