from .imports import *


class SignUpScreen:
    def __init__(self, app):
        self.app = app
        self.app.add_url_rule("/signup", view_func=self.signup, methods=["POST"])

        self.db, self.cursor = utils.connect()

    @utils.auto_reconnect
    def signup(self):

        # generate unique user salt of 4 byte binary
        salt = os.urandom(4)

        # recieve form fields from frontend
        data = request.get_json()
        username = data["username"]
        password = utils.hash(data["password"], salt)
        confirm_password = utils.hash(data["confirm_password"], salt)

        # check for empty fields
        if not username or not password or not confirm_password:
            return jsonify({"error": "Please Complete All Fields"})

        # check password matches the confirm password section
        if password != confirm_password:
            return jsonify({"error": "Passwords Don't Match"})

        # SQL query to check username not taken
        self.cursor.execute("SELECT 1 FROM Users WHERE username=%s", (username,))
        row = self.cursor.fetchone()
        if row:
            return jsonify({"error": "Username Already Taken"})
            
        if not valid(username,password):
            return jsonify({"error": "Inavlid Username or Password (Didn't meet complexity standards)"})

        # SQL to add the new user to database
        self.cursor.execute(
            "INSERT INTO Users (username, password, salt) VALUES (%s, %s, %s)",
            (username, password, salt),
        )
        self.db.commit()
        return jsonify({"message": "Signup Successful"})

    def valid(self,username,password):

        if len(password) < 8:
            return False
        if re.search(re.escape(username), password):
            return False

        if not re.match(r"^[A-Z][A-Za-z0-9_]*{4,39}$", username):
            return False 

        categories = 0
        if re.search(r"[a-z]", password): 
            categories += 1
        if re.search(r"[A-Z]", password): 
            categories += 1
        if re.search(r"[0-9]", password): 
            categories += 1
        if re.search(r"[^\w]", password): 
            categories += 1
        return categories >= 3

