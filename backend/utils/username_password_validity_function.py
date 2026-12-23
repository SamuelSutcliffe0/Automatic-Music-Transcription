from .imports import *


def valid(username, password, confirm_password):

    if not username or not password or not confirm_password:
        return "Please Complete All Fields"

    if password != confirm_password:
        return "Passwords Don't Match"

    if len(password) < 8:
        return "Password must be at least 8 characters long"
    if re.search(re.escape(username), password):
        return "Password cannot contain username"

    if not re.match(r"^[A-Z][A-Za-z0-9_]{4,39}$", username):
        return "Username doesn't meet standards"

    with open("utils/common_passwords.txt", "r") as file:
        lines = {line.strip() for line in file}
        if password in lines:
            return "Password is too common and therefore vulnerable"

    categories = 0
    if re.search(r"[a-z]", password):
        categories += 1
    if re.search(r"[A-Z]", password):
        categories += 1
    if re.search(r"[0-9]", password):
        categories += 1
    if re.search(r"[^\w]", password):
        categories += 1
    if categories < 3:
        return "Password doesn't meet complexity standards"

    return
