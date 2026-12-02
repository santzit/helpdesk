# Helpdesk Mgmt Chat UI

This module adds a Chatwoot-style helpdesk agent interface to OCA Helpdesk 18.0.

## Goals

- Provide a three-column agent workspace for ticket inbox, conversation timeline, and customer/ticket details.
- Leverage existing `helpdesk.ticket` records and `mail.message` threads so nothing is duplicated.
- Integrate with the `helpdesk_mgmt` module and reuse its security model.

## Installation

1. Install `helpdesk_mgmt` and its dependencies (`mail`, `web`).
2. Install `helpdesk_mgmt_chat_ui` from the `helpdesk` repository branch `18.0-chat_ui`.
3. Open the **Helpdesk** menu and click **helpdesk-chat-tickets** to launch the new interface.
