from odoo import models


class HelpdeskChatUi(models.AbstractModel):
    _name = "helpdesk.chat.ui"
    _description = "Helpdesk chat UI helpers"

    def get_ticket_template(self):
        return {
            "columns": [
                "Tickets",
                "Conversation",
                "Details",
            ],
        }
