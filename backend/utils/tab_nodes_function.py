from .imports import *
from .connection_functions import connect


class TabNode:
    def __init__(self, string_number: int = None, fret_number: int = None):
        self.__string_number = string_number
        self.__fret_number = fret_number
        self.next = None

    def get_string_number(self):
        return self.__string_number

    def get_fret_number(self):
        return self.__fret_number


def deconstruct_tabnodes(head: TabNode, user_id: int) -> None:

    db, cursor = connect()

    cursor.execute("INSERT INTO Tabs (user_id) VALUES (%s)", (user_id,))
    db.commit()

    tab_id = cursor.lastrowid

    order_id = 1
    current = head
    while current:
        string_number = current.get_string_number()
        fret_number = current.get_fret_number()
        cursor.execute(
            "INSERT INTO TabNodes (tab_id, order_id, string_number, fret_number) VALUES (%s, %s, %s, %s)",
            (tab_id, order_id, string_number, fret_number),
        )
        current = current.next
        order_id += 1

    db.commit()


def reconstruct_tabnodes(tab_id: int) -> TabNode | None:

    db, cursor = connect()

    cursor.execute(
        "SELECT string_number, fret_number FROM TabNodes WHERE tab_id=%s ORDER BY order_id",
        (tab_id,),
    )
    
    rows = cursor.fetchall()
    dummy = TabNode()
    current = dummy
    for node in rows:
        next = TabNode(node[0], node[1])
        current.next = next
        current = next

    return dummy.next
