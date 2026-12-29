import { FEATURE_FLAGS } from "../flags";

export async function getOpenTickets(query: { tag?: string }, store: any) {
  const open = await store.tickets.list({ status: "open" });
  if (FEATURE_FLAGS.ENABLE_TAG_FILTER && query.tag) {
    return open.filter((t: any) => t.tags.includes(query.tag));
  }
  return open;
}

export async function postAssignTicket(req: { ticketId: string; agentId: string }, store: any) {
  return store.tickets.update(req.ticketId, { assigneeId: req.agentId });
}

export async function postSendCannedReply(
  req: { ticketId: string; templateSlug: string; agentId: string },
  store: any,
  mailer: any,
) {
  if (!FEATURE_FLAGS.ENABLE_CANNED_REPLIES) {
    return { status: 404, error: "Canned replies disabled" };
  }
  const template = await store.templates.findBySlug(req.templateSlug);
  const ticket = await store.tickets.findById(req.ticketId);
  await mailer.reply(ticket.customerEmail, template.body);
  await store.tickets.update(req.ticketId, { status: "replied", lastRepliedBy: req.agentId });
  return { status: 200 };
}
