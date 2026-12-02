from odoo.tests import TransactionCase


class TestHelpdeskChatUi(TransactionCase):
    def test_model_available(self):
        self.assertTrue(self.env[helpdesk.chat.ui])
