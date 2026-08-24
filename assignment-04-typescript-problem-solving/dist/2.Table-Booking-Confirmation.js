"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const formatBookingConfirmation = (booking) => {
    return `${booking.name}'s table for ${booking.guests} guests is confirmed at ${booking.time}.`;
};
console.log(formatBookingConfirmation({ name: "Aisha", guests: 4, time: "7:00 PM" }));
console.log(formatBookingConfirmation({ name: "Rahim", guests: 2, time: "8:30 PM" }));
//# sourceMappingURL=2.Table-Booking-Confirmation.js.map