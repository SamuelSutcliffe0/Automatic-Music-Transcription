from .imports import *


class GroupsScreen:
    def __init__(self, app):

        # add URL rules for the server-side processing
        self.app = app
        self.app.add_url_rule(
            "/display_groups", view_func=self.display_groups, methods=["GET"]
        )
        self.app.add_url_rule(
            "/create_new_group", view_func=self.create_new_group, methods=["POST"]
        )
        self.db, self.cursor = utils.connect()

    @utils.auto_reconnect
    def display_groups(self):

        """
        Display all the groups with their tabs.
        """

        # select all groups
        self.cursor.execute("SELECT group_id, group_name FROM UserGroups")
        groups = self.cursor.fetchall()

        # prepare output
        output = []
        for group in groups:
            group_id = group[0]
            group_name = group[1]

            sub_output = []
            sub_output.append(f"<br><b>{group_name}</b><br>")

            # select all tabs in the group
            self.cursor.execute(
                """
            SELECT tab_id FROM Entries
            WHERE group_id = %s
            """,
                (group_id,),
            )

            tabs = self.cursor.fetchall()

            # recreate all tabs in the group
            for tab_id in tabs:
                sub_output.append("<br>")
                tab_id = tab_id[0]  # remove from tuple
                head = utils.reconstruct_tabnodes(tab_id)
                tab = utils.convert_to_tablature_form(head)
                formatted = "<br>".join(" ".join(str(x) for x in row) for row in tab)
                sub_output.append(f"{formatted}<br>")

            # add group to full output
            output.append((" ".join(sub_output)))

        return jsonify({"message": output})

    @utils.auto_reconnect
    def create_new_group(self):

        """
        Create a new group using the name provided.
        """

        # create new group
        data = request.get_json()
        if not data["name"]:
            return jsonify({"error": "Please enter a name"})

        name = data["name"]

        # check if unique
        self.cursor.execute(
            "SELECT 1 FROM UserGroups WHERE group_name = %s",
            (name,),
        )
        if self.cursor.fetchone():
            return jsonify({"error": "This group name is already in use"})

        # if unique, add to database
        self.cursor.execute(
            "INSERT INTO UserGroups (group_name) VALUES (%s)",
            (name,),
        )
        self.db.commit()

        return ""
