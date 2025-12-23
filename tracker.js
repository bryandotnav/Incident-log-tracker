class Incident {
    constructor(id, description, priority) {
        this.id = id;
        this.description = description;
        this.priority = priority;
        this.status = "open";
        this.assignedTo = null;
        this.history = [
            {
                timestamp: new Date().toISOString(),
                message: "Incident created",
            },
        ]
    }
    assignTicket(name) {
        this.assignedTo = name;
        this.updateTicket(`Assigned ${name}`)
    }
    updateTicket(message) {
        this.history.push({
            timestamp: new Date().toISOString(),
            message,
        });
    }
    resolveTicket(note) {
        this.status = "resolved"
        this.updateTicket(`Resolved ticket ${this.id}: ${note}`)
    }
}

class TicketManager {
    constructor() {
        this.tickets = [];
        this.nextId = 1;
    }
    createTicket(description, priority) {
        const id = this.nextId;
        const newTicket = new Incident(id, description, priority);
        this.tickets.push(newTicket);
        this.nextId++;
        return newTicket;
    }
    getTicketById(id) {
        const ticket = this.tickets;
        return ticket.find((Incident) => Incident.id === id)
    }
    assignTicket(id, name) {
        const ticket = this.tickets.find(ticket => ticket.id === id);
        return ticket.assignTicket(name)
    }
    resolveTicket(id, note) {
        const ticket = this.tickets.find(ticket => ticket.id === id);
        if(!ticket) {
            console.log("ticket does not exist")
        }
        return ticket.resolveTicket(note);
    }
}

const tm = new TicketManager();
/* tests

// Create a ticket
const t1 = tm.createTicket("Server down", "high");
console.log("Created:", t1);

// Assign the ticket
tm.assignTicket(1, "Bryan");
console.log("After assigning:", tm.getTicketById(1));

// Resolve the ticket
tm.resolveTicket(1, "Restarted the server");
console.log("After resolving:", tm.getTicketById(1));

// Return the log
console.log(tm.getHistory())

*/
module.exports = {
    Incident,
    TicketManager
}