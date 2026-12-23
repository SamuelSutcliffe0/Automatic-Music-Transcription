from .imports import *


class SignUpScreen:
    def __init__(self, app):

        # add URL rules for the server-side processing
        self.app = app
        self.app.add_url_rule("/signup", view_func=self.signup, methods=["POST"])

        self.db, self.cursor = utils.connect()

    @utils.auto_reconnect
    def signup(self):

        """
        Takes the user's signup credentials, validates them and adds them to the database if they are valid.
        """

        # generate unique user salt of 4 byte binary
        salt = os.urandom(4)

        # receive form fields from frontend
        data = request.get_json()
        username = data["username"]
        raw_password = data["password"]
        raw_confirm = data["confirm_password"]

        # check if the entered fields are valid
        validity = utils.valid(username, raw_password, raw_confirm)
        if validity:
            return jsonify({"error": validity})

        # SQL query to check username not taken
        self.cursor.execute("SELECT 1 FROM Users WHERE username=%s", (username,))
        row = self.cursor.fetchone()
        if row:
            return jsonify({"error": "Username Already Taken"})

        # hash password for storing in database
        password = utils.hash(raw_password, salt)

        # SQL to add the new user to database
        self.cursor.execute(
            "INSERT INTO Users (username, password, salt) VALUES (%s, %s, %s)",
            (username, password, salt),
        )
        self.db.commit()

        # return status to the frontend to avoid leaving
        return jsonify({"message": "Signup Successful"})
