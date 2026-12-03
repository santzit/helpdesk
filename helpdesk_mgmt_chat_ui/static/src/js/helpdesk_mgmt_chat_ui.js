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
            selectedTicket: null,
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
                const matched = tickets.find((ticket) => ticket.id === preservedTicketId) || null;
                this.state.selectedTicketId = matched ? preservedTicketId : null;
                this.state.selectedTicket = matched;
            }
        } catch (error) {
            this.state.error = error;
            this.state.tickets = [];
            this.state.selectedTicketId = null;
            this.state.selectedTicket = null;
        } finally {
            this.state.loading = false;
        }
    }

    onClickRefresh() {
        return this.loadTickets();
    }

    selectTicket(ticketId) {
        const ticket = this.state.tickets.find((record) => record.id === ticketId) || null;
        this.state.selectedTicketId = ticket ? ticketId : null;
        this.state.selectedTicket = ticket;
    }
}

registry.category('actions').add('helpdesk_mgmt_chat_ui.chat', HelpdeskChat);
