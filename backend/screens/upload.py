from .imports import *


class UploadScreen:
    def __init__(self, app):

        # add URL rules for the server-side processing
        self.app = app
        self.app.add_url_rule(
            "/upload_tab", view_func=self.upload_tab, methods=["POST"]
        )

        self.db, self.cursor = utils.connect()

    @utils.auto_reconnect
    def upload_tab(self):

        """
        Create a new tab from the uploaded audio file.
        """

        audio_file = request.files["file"]
        user_id = session.get("user_id")
        if not user_id:
            return jsonify({"error": "User not logged in correctly"})

        head = utils.create_tab(audio_file)
        utils.deconstruct_tabnodes(head, user_id)

        return jsonify({"message": "upload successful"})
