from .imports import *


class TabsScreen:
    def __init__(self, app):

        # add URL rules for the server-side processing
        self.app = app
        self.app.add_url_rule(
            "/display_tabs", view_func=self.display_tabs, methods=["GET"]
        )
        self.app.add_url_rule(
            "/manage_entries", view_func=self.manage_entries, methods=["POST"]
        )
        self.app.add_url_rule(
            "/get_entries", view_func=self.get_entries, methods=["POST"]
        )

        self.db, self.cursor = utils.connect()

    @utils.auto_reconnect
    def display_tabs(self):

        """
        Returns every tab the user currently logged in has created.
        """

        # check if the user's session exists
        if not session["username"] and not session["user_id"]:
            return jsonify({"error": "Login Error, please try relogging in"})

        # take all the tab_ids that match with the user_id
        user_id = session["user_id"]
        self.cursor.execute(
            "SELECT tab_id FROM Tabs WHERE user_id=%s ORDER BY tab_id", (user_id,)
        )
        row = self.cursor.fetchall()

        # for each tab_id, recreate the tab and add it to the output
        output = []

        for data in row:
            tab_id = data[0]

            head = utils.reconstruct_tabnodes(tab_id)
            tab = utils.convert_to_tablature_form(head)

            formatted = "\n".join(" ".join(str(x) for x in row) for row in tab)

            output.append({"tab_id": tab_id, "tab": formatted})

        return jsonify({"message": output})

    @utils.auto_reconnect
    def get_entries(self):

        """
        Find and return up to date entries for tabs to have checkbox entries in frontend.
        """

        # get the post data
        data = request.get_json()
        tab_id = data["tab_id"]

        self.cursor.execute(
            """
        SELECT group_id, group_name FROM UserGroups
        ORDER BY group_id
        """
        )

        # find which groups the tab is in and return a list of all the groups
        all_groups = list(self.cursor.fetchall())
        groups_in = self.get_groups_in(tab_id)

        # format and send response

        output = []

        for group in all_groups:
            output.append(
                {
                    "group_id": group[0],
                    "group_name": group[1],
                    "checked": (group in groups_in),
                }
            )

        return jsonify({"message": output})

    @utils.auto_reconnect
    def get_groups_in(self, tab_id):

        """
        Get all the groups the tab is in.
        """

        self.cursor.execute(
            """
            SELECT UserGroups.group_id, UserGroups.group_name
            FROM Entries
            INNER JOIN UserGroups
            ON Entries.group_id = UserGroups.group_id
            WHERE Entries.tab_id=%s
            ORDER BY UserGroups.group_id
            """,
            (tab_id,),
        )
        return list(self.cursor.fetchall())

    @utils.auto_reconnect
    def add_to_group(self, tab_id, group_id):

        """
        Add new entry into a group.
        """

        self.cursor.execute(
            "INSERT INTO Entries (tab_id, group_id) VALUES (%s,%s)",
            (tab_id, group_id),
        )
        self.db.commit()

    @utils.auto_reconnect
    def remove_from_group(self, tab_id, group_id):

        """
        Remove an entry from a group.
        """

        self.cursor.execute(
            """
        DELETE FROM Entries 
        WHERE tab_id = %s
        AND group_id = %s
        """,
            (tab_id, group_id),
        )
        self.db.commit()

    @utils.auto_reconnect
    def manage_entries(self):

        """
        Find which groups the tab is no longer in and remove it from those groups in the database, and vice versa for new groups.
        """

        # receive updated check list for groups the tab is in
        data = request.get_json()

        tab_id = data["tab_id"]
        groups = data["groups"]
        
        # find the groups it is in and then remove/add to other groups where appropriate
        current_groups = self.get_groups_in(tab_id)
        current_ids = {group[0] for group in current_groups}

        for group in groups:
            group_id = group["group_id"]

            if group["checked"] and group_id not in current_ids:
                self.add_to_group(tab_id, group_id)

            elif not group["checked"] and group_id in current_ids:
                self.remove_from_group(tab_id, group_id)

        # empty return to fulfil frontend await
        return ""
