{
    "name": "Helpdesk Chat UI",
    "summary": "Three-column agent workspace for OCA Helpdesk 18",
    "version": "18.0.1.0.0",
    "category": "Helpdesk",
    "license": "AGPL-3",
    "author": "Santzit",
    "website": "https://github.com/santzit/helpdesk",
    "depends": [
        "helpdesk_mgmt",
        "mail",
        "web",
    ],
    "data": [
        "security/ir.model.access.csv",
        "views/helpdesk_mgmt_chat_ui_views.xml",
    ],
    "assets": {
        "web.assets_backend": [
            "helpdesk_mgmt_chat_ui/static/src/js/helpdesk_mgmt_chat_ui.js",
            "helpdesk_mgmt_chat_ui/static/src/xml/helpdesk_mgmt_chat_ui.xml",
            "helpdesk_mgmt_chat_ui/static/src/scss/helpdesk_mgmt_chat_ui.scss",
        ],
    },
    "installable": True,
    "application": False,
    "auto_install": False,
}
