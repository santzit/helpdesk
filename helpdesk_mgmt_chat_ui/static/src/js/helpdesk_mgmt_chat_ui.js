odoo.define(helpdesk_mgmt_chat_ui.HelpdeskChat, function (require) {
    use strict;

    const AbstractAction = require(web.AbstractAction);
    const actionRegistry = require(web.action_registry);

    const HelpdeskChat = AbstractAction.extend({
        template: helpdesk_mgmt_chat_ui.ChatView,
        events: {
            click .helpdesk-chat-refresh: _onClickRefresh,
        },
        init: function () {
            this._super.apply(this, arguments);
            this.selectedTicketId = false;
        },
        start: function () {
            return this._super.apply(this, arguments);
        },
        _onClickRefresh: function () {
            this.on_reload();
        },
    });

    actionRegistry.add(helpdesk_mgmt_chat_ui.chat, HelpdeskChat);
});
