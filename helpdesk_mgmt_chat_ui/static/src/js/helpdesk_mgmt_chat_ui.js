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
            selectedTicket: null,
        });
        this.loadTickets();
    }

    async loadTickets() {
        this.state.loading = true;
        this.state.error = null;
        const preservedTicketId = this.state.selectedTicket && this.state.selectedTicket.id;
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
                this.state.selectedTicket =
                    tickets.find((ticket) => ticket.id === preservedTicketId) || null;
            }
        } catch (error) {
            this.state.error = error;
            this.state.tickets = [];
            this.state.selectedTicket = null;
        } finally {
            this.state.loading = false;
        }
    }

    onClickRefresh() {
        return this.loadTickets();
    }

    selectTicket(ticketId) {
        const ticket = this.state.tickets.find((record) => record.id === ticketId);
        this.state.selectedTicket = ticket || null;
    }
}

registry.category('actions').add('helpdesk_mgmt_chat_ui.chat', HelpdeskChat);
