/** @odoo-module **/

import { Component } from '@odoo/owl';
import { registry } from '@web/core/registry';
import { useService } from '@web/core/utils/hooks';

class HelpdeskChat extends Component {
    static template = 'helpdesk_mgmt_chat_ui.ChatView';

    setup() {
        this.orm = useService('orm');
        this.actionService = useService('action');
        this.selectedTicketId = null;
    }

    onClickRefresh() {
        return this.actionService.reload();
    }
}

registry.category('actions').add('helpdesk_mgmt_chat_ui.chat', HelpdeskChat);
