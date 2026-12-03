/** @odoo-module **/

import { Component, useState } from '@odoo/owl';
import { registry } from '@web/core/registry';
import { useService } from '@web/core/utils/hooks';

class HelpdeskChat extends Component {
    static template = 'helpdesk_mgmt_chat_ui.ChatView';

    setup() {
        this.orm = useService('orm');
        this.state = useState({
            tickets: [],
            loading: true,
            error: null,
            selectedTicketId: null,
        });
        this.loadTickets();
    }

    async loadTickets() {
        this.state.loading = true;
        this.state.error = null;
        const preservedTicketId = this.state.selectedTicketId;
        try {
            const tickets = await this.orm.searchRead(
                'helpdesk.ticket',
                [],
                [
                    'id',
                    'name',
                    'number',
                    'partner_id',
                    'stage_id',
                    'priority',
                    'team_id',
                    'user_id',
                    'write_date',
                ],
                { order: 'write_date desc', limit: 40 }
            );
            this.state.tickets = tickets;
            if (preservedTicketId) {
                const exists = tickets.some((ticket) => ticket.id === preservedTicketId);
                this.state.selectedTicketId = exists ? preservedTicketId : null;
            }
        } catch (error) {
            this.state.error = error;
            this.state.tickets = [];
            this.state.selectedTicketId = null;
        } finally {
            this.state.loading = false;
        }
    }

    onClickRefresh() {
        return this.loadTickets();
    }

    selectTicket(ticketId) {
        this.state.selectedTicketId = ticketId;
    }

    get selectedTicket() {
        return this.state.tickets.find(
            (ticket) => ticket.id === this.state.selectedTicketId
        );
    }
}

registry.category('actions').add('helpdesk_mgmt_chat_ui.chat', HelpdeskChat);
