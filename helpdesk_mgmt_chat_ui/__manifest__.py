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
        "views/assets.xml",
        "views/helpdesk_mgmt_chat_ui_views.xml",
        "views/helpdesk_mgmt_chat_ui_templates.xml",
    ],
    "installable": True,
    "application": False,
    "auto_install": False,
}
