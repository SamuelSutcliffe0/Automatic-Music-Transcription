from .imports import *


class AdminSQLTerminalScreen:
    def __init__(self, app):

        # add URL rules for the server-side processing
        self.app = app
        self.app.add_url_rule("/admin_SQL", view_func=self.admin_SQL, methods=["POST"])
        self.app.add_url_rule(
            "/admin_logout", view_func=self.admin_logout, methods=["POST"]
        )
        self.app.add_url_rule(
            "/admin_stats", view_func=self.admin_stats, methods=["GET"]
        )

        self.db, self.cursor = utils.connect()

    @utils.auto_reconnect
    def admin_SQL(self):

        """
        Runs an admin's SQL query from the admin terminal.
        """

        # receive form fields from frontend
        data = request.get_json()
        query = data["query"]

        # try executing the provided SQL
        try:
            self.cursor.execute(query)
            response = self.cursor.fetchall()
            self.db.commit()

        # return error
        except Exception as e:
            return jsonify({"error": f"Incorrect SQL: {e}"})

        # return SQL result if relevant
        if response:
            try:
                return jsonify(
                    {
                        "message": "<br>".join(
                            ", ".join(str(item) for item in row) for row in response
                        )
                    }
                )
            except Exception as e:
                return jsonify({"error": f"Unable to send response: {e}"})
        else:
            return jsonify({"message": "No Response"})

    def admin_logout(self):

        """
        Removes session cookies when an admin user logs out.
        """

        # when logging out, the session's details are removed such that they can't be used by manually routing to other pages after logout
        session.clear()
        return ""

    @utils.auto_reconnect
    def admin_stats(self):

        """
        Calculates the preset admin SQL statistics for the current database.
        """

        # average number of tabs per user
        average_tabs_per_user = None
        self.cursor.execute("""
        SELECT AVG(number_of_tabs) FROM (
            SELECT COUNT(Tabs.tab_id) AS number_of_tabs
            FROM Users
            LEFT JOIN Tabs
            ON (Users.user_id = Tabs.user_id)
            GROUP BY Users.user_id
        ) AS T
        """)
        average_tabs_per_user = self.cursor.fetchone()[0]

        # average tab length across all users
        average_tab_length = None
        self.cursor.execute("""
        SELECT AVG(length_of_tabs) FROM (
            SELECT COUNT(TabNodes.node_id) AS length_of_tabs
            FROM Tabs
            INNER JOIN TabNodes
            ON (Tabs.tab_id = TabNodes.tab_id)
            GROUP BY Tabs.tab_id
        ) AS T

        """)
        average_tab_length = self.cursor.fetchone()[0]

        # format and return output
        return jsonify({"message": f"<b>Average Tab Length: {average_tab_length},<br>Average Number of Tabs Per User: {average_tabs_per_user}</b>"})
