from .imports import *


class WelcomeScreen:
    def __init__(self, app):

        # add URL rules for the server-side processing
        self.app = app
        self.app.add_url_rule("/logout", view_func=self.logout, methods=["POST"])
        self.app.add_url_rule("/welcome", view_func=self.welcome, methods=["GET"])

    def logout(self):

        """
        Removes session cookies when a user logs out.
        """

        # when logging out, the session's details are removed such that they can't be used by manually routing to other pages after logout
        session.clear()
        return ""

    def welcome(self):
        
        """
        Creates welcome message using the user's username from saved session credentials.
        """

        # gives session name to frontend
        username = session.get("username")
        if not username:
            return jsonify({"error": "Not logged in"}), 401

        return jsonify({"message": username})
