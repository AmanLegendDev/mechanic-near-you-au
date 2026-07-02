export function customerBookingTemplate(booking) {
  return `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
</head>

<body style="margin:0;padding:30px;background:#f5f5f5;font-family:Arial,sans-serif;">

<div style="max-width:650px;margin:auto;background:#ffffff;border-radius:10px;padding:30px;">

<h2 style="margin-top:0;color:#0f172a;">
Booking Confirmation
</h2>

<p>
Hi <strong>${booking.customerName}</strong>,
</p>

<p>
Thank you for choosing
<strong>Mechanic Near You</strong>.
Your booking has been successfully received.
</p>

<hr>

<table width="100%" cellpadding="8">

<tr>
<td><strong>Booking ID</strong></td>
<td>${booking.bookingId}</td>
</tr>

<tr>
<td><strong>Vehicle</strong></td>
<td>
${booking.vehicleMake || ""}

${booking.vehicleModel || ""}

${booking.vehicleYear || ""}
</td>
</tr>

<tr>
<td><strong>Service</strong></td>
<td>${booking.serviceName}</td>
</tr>

<tr>
<td><strong>Date</strong></td>
<td>${booking.preferredDate}</td>
</tr>

<tr>
<td><strong>Time</strong></td>
<td>${booking.preferredTime}</td>
</tr>

<tr>
<td><strong>Address</strong></td>
<td>${booking.address}</td>
</tr>

<tr>
<td><strong>Contact</strong></td>
<td>${booking.phone}</td>
</tr>

</table>

<hr>

<p>
Our mechanic will contact you before arrival.
</p>

<p>
Thank you for choosing us.
</p>

</div>

</body>
</html>
`;
}

export function adminBookingTemplate(booking) {
  return `
<!DOCTYPE html>

<html>

<head>
<meta charset="UTF-8">
</head>

<body style="margin:0;padding:30px;background:#f5f5f5;font-family:Arial,sans-serif;">

<div style="max-width:700px;margin:auto;background:#fff;padding:30px;border-radius:10px;">

<h2>
🚗 New Booking Received
</h2>

<table width="100%" cellpadding="8">

<tr>
<td><strong>Booking ID</strong></td>
<td>${booking.bookingId}</td>
</tr>

<tr>
<td><strong>Customer</strong></td>
<td>${booking.customerName}</td>
</tr>

<tr>
<td><strong>Phone</strong></td>
<td>${booking.phone}</td>
</tr>

<tr>
<td><strong>Email</strong></td>
<td>${booking.email || "-"}</td>
</tr>

<tr>
<td><strong>Vehicle</strong></td>
<td>

${booking.vehicleMake || ""}

${booking.vehicleModel || ""}

${booking.vehicleYear || ""}

</td>
</tr>

<tr>
<td><strong>Registration</strong></td>
<td>${booking.registrationNumber || "-"}</td>
</tr>

<tr>
<td><strong>Service</strong></td>
<td>${booking.serviceName}</td>
</tr>

<tr>
<td><strong>Issue</strong></td>
<td>${booking.issueDescription || "-"}</td>
</tr>

<tr>
<td><strong>Address</strong></td>
<td>${booking.address}</td>
</tr>

<tr>
<td><strong>Date</strong></td>
<td>${booking.preferredDate}</td>
</tr>

<tr>
<td><strong>Time</strong></td>
<td>${booking.preferredTime}</td>
</tr>

</table>

</div>

</body>

</html>
`;
}