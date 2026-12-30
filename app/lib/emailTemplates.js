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



export function bookingCompletedTemplate(booking) {
  return `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Booking Completed</title>
</head>

<body style="margin:0;padding:40px;background:#f4f7fb;font-family:Arial,sans-serif;">

<div style="max-width:650px;margin:auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e5e7eb;">

<div style="background:#16a34a;padding:30px;text-align:center;">
<h1 style="margin:0;color:#fff;">
✅ Booking Completed
</h1>

<p style="margin-top:10px;color:#dcfce7;font-size:15px;">
Mechanic Near You
</p>
</div>

<div style="padding:35px;">

<p style="font-size:16px;color:#111827;">
Hi <strong>${booking.customerName}</strong>,
</p>

<p style="font-size:15px;color:#4b5563;line-height:1.8;">
Your vehicle service has been successfully completed.
Thank you for trusting <strong>Mechanic Near You</strong>.
We appreciate your support and hope to serve you again.
</p>

<table width="100%" cellpadding="10" style="margin-top:25px;border-collapse:collapse;">

<tr>
<td><strong>Booking ID</strong></td>
<td>${booking.bookingId}</td>
</tr>

<tr>
<td><strong>Service</strong></td>
<td>${booking.serviceName}</td>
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
<td><strong>Date</strong></td>
<td>${booking.preferredDate}</td>
</tr>

<tr>
<td><strong>Time</strong></td>
<td>${booking.preferredTime}</td>
</tr>

</table>

<hr style="margin:35px 0;border:none;border-top:1px solid #e5e7eb;">

<p style="font-size:14px;color:#6b7280;line-height:1.7;">
If you need any future repairs or maintenance,
our team is always here to help.
</p>


<div style="text-align:center;margin:35px 0;">
  <a
    href="https://www.mechanicnearyou.com.au/book-service"
    style="
      display:inline-block;
      background:#16a34a;
      color:#ffffff;
      text-decoration:none;
      padding:14px 30px;
      border-radius:8px;
      font-weight:600;
      font-size:15px;
    "
  >
    Book Another Service
  </a>
</div>

<p style="margin-top:30px;font-size:14px;color:#9ca3af;text-align:center;">
© Mechanic Near You • Melbourne, Australia
</p>


<p style="margin-top:8px;font-size:13px;color:#9ca3af;text-align:center;">
Need assistance? Contact us at
<a href="mailto:support@mechanicnearyou.com.au"
   style="color:#2563eb;text-decoration:none;">
  support@mechanicnearyou.com.au
</a>
</p>

</div>

</div>

</body>
</html>
`;
}



export function bookingCancelledTemplate(booking) {
  return `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Booking Cancelled</title>
</head>

<body style="margin:0;padding:40px;background:#f4f7fb;font-family:Arial,sans-serif;">

<div style="max-width:650px;margin:auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e5e7eb;">

<div style="background:#dc2626;padding:30px;text-align:center;">
<h1 style="margin:0;color:#fff;">
❌ Booking Cancelled
</h1>

<p style="margin-top:10px;color:#fecaca;font-size:15px;">
Mechanic Near You
</p>
</div>

<div style="padding:35px;">

<p style="font-size:16px;color:#111827;">
Hi <strong>${booking.customerName}</strong>,
</p>

<p style="font-size:15px;color:#4b5563;line-height:1.8;">
Your booking has been cancelled.
If this was unexpected or you would like to make a new booking,
please contact our team anytime.
</p>

<table width="100%" cellpadding="10" style="margin-top:25px;border-collapse:collapse;">

<tr>
<td><strong>Booking ID</strong></td>
<td>${booking.bookingId}</td>
</tr>

<tr>
<td><strong>Service</strong></td>
<td>${booking.serviceName}</td>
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
<td><strong>Date</strong></td>
<td>${booking.preferredDate}</td>
</tr>

<tr>
<td><strong>Time</strong></td>
<td>${booking.preferredTime}</td>
</tr>

</table>

<hr style="margin:35px 0;border:none;border-top:1px solid #e5e7eb;">

<p style="font-size:14px;color:#6b7280;line-height:1.7;">
If you still require assistance,
our support team will be happy to help you arrange another appointment.
</p>

<div style="text-align:center;margin:35px 0;">
  <a
    href="https://www.mechanicnearyou.com.au/book-service"
    style="
      display:inline-block;
      background:#dc2626;
      color:#ffffff;
      text-decoration:none;
      padding:14px 30px;
      border-radius:8px;
      font-weight:600;
      font-size:15px;
    "
  >
    Book Again
  </a>
</div>

<p style="margin-top:30px;font-size:14px;color:#9ca3af;text-align:center;">
© Mechanic Near You • Melbourne, Australia
</p>

<p style="margin-top:8px;font-size:13px;color:#9ca3af;text-align:center;">
Need assistance? Contact us at
<a href="mailto:support@mechanicnearyou.com.au"
   style="color:#2563eb;text-decoration:none;">
  support@mechanicnearyou.com.au
</a>
</p>

</div>

</div>

</body>
</html>
`;
}


export function bookingAcceptedTemplate(booking) {
  return `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Booking Accepted</title>
</head>

<body style="margin:0;padding:40px;background:#f4f7fb;font-family:Arial,sans-serif;">

<div style="max-width:650px;margin:auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e5e7eb;">

<div style="background:#2563eb;padding:30px;text-align:center;">

<h1 style="margin:0;color:#fff;">
🎉 Booking Accepted
</h1>

<p style="margin-top:10px;color:#dbeafe;font-size:15px;">
Mechanic Near You
</p>

</div>

<div style="padding:35px;">

<p style="font-size:16px;color:#111827;">
Hi <strong>${booking.customerName}</strong>,
</p>

<p style="font-size:15px;color:#4b5563;line-height:1.8;">

Great news!

Your booking has now been accepted by our team.

Our mechanic will contact you before the scheduled appointment if any additional information is required.

</p>

<table
width="100%"
cellpadding="10"
style="margin-top:25px;border-collapse:collapse;"
>

<tr>
<td><strong>Booking ID</strong></td>
<td>${booking.bookingId}</td>
</tr>

<tr>
<td><strong>Service</strong></td>
<td>${booking.serviceName}</td>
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
<td><strong>Date</strong></td>
<td>${booking.preferredDate}</td>
</tr>

<tr>
<td><strong>Time</strong></td>
<td>${booking.preferredTime}</td>
</tr>

</table>

<hr style="margin:35px 0;border:none;border-top:1px solid #e5e7eb;">

<p style="font-size:14px;color:#6b7280;line-height:1.7;">

Please make sure your vehicle is available at the scheduled time.

If you need to make any changes, simply reply to this email or contact our support team.

</p>

<div style="text-align:center;margin:35px 0;">

<a
href="https://www.mechanicnearyou.com.au"
style="
display:inline-block;
background:#2563eb;
color:#ffffff;
text-decoration:none;
padding:14px 30px;
border-radius:8px;
font-weight:600;
font-size:15px;
"
>

View Website

</a>

</div>

<p
style="
margin-top:30px;
font-size:14px;
color:#9ca3af;
text-align:center;
"
>

© Mechanic Near You • Melbourne, Australia

</p>

<p
style="
margin-top:8px;
font-size:13px;
color:#9ca3af;
text-align:center;
"
>

Need assistance?

<a href="mailto:support@mechanicnearyou.com.au"
   style="color:#2563eb;text-decoration:none;">
  support@mechanicnearyou.com.au
</a>

</p>

</div>

</div>

</body>

</html>
`;
}
const escapeReminderHtml = (value) =>
  String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export function serviceReminderTemplate(booking, { bookUrl, unsubscribeUrl }) {
  const first =
    escapeReminderHtml(String(booking.customerName || "").trim().split(/\s+/)[0]) ||
    "there";
  const car = escapeReminderHtml(
    [booking.vehicleMake, booking.vehicleModel].filter(Boolean).join(" ")
  );

  return `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Your car service is nearly due</title>
</head>
<body style="margin:0;padding:32px;background:#f4f7fb;font-family:Arial,sans-serif;">
<div style="max-width:620px;margin:auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e5e7eb;">
<div style="background:#2563eb;padding:26px;text-align:center;">
<h1 style="margin:0;color:#fff;font-size:22px;">Your car service is nearly due</h1>
<p style="margin-top:8px;color:#dbeafe;font-size:14px;">Mechanic Near You</p>
</div>
<div style="padding:30px;">
<p style="font-size:16px;color:#111827;">Hi ${first},</p>
<p style="font-size:15px;color:#4b5563;line-height:1.8;">
It's been about a year since we serviced your ${car || "car"}. Most cars need a service every 12 months, so it's nearly time again. Keeping to the schedule protects your warranty and stops small problems turning into big ones.
</p>
<p style="font-size:15px;color:#4b5563;line-height:1.8;">
We'll come to your home or work again, 7 days, 7am to 9pm, and confirm the price before we start.
</p>
<p style="text-align:center;margin:28px 0;">
<a href="${bookUrl}" style="background:#2563eb;color:#ffffff;text-decoration:none;padding:14px 28px;border-radius:10px;font-weight:bold;display:inline-block;">Book my service</a>
</p>
<p style="font-size:15px;color:#4b5563;line-height:1.8;text-align:center;">
Or call Ankit on <a href="tel:+61406396397" style="color:#2563eb;">0406 396 397</a>
</p>
<p style="font-size:15px;color:#4b5563;line-height:1.8;">Thanks,<br>Ankit Bedi<br>Mechanic Near You</p>
</div>
<div style="padding:18px 30px;background:#f9fafb;border-top:1px solid #e5e7eb;font-size:12px;color:#6b7280;line-height:1.6;">
You're getting this one-off reminder because we serviced your car. Mechanic Near You, 19 Wollahra Rise, Wyndham Vale VIC 3024. ABN 54 702 592 836.<br>
<a href="${unsubscribeUrl}" style="color:#6b7280;">Unsubscribe from service reminders</a>
</div>
</div>
</body>
</html>`;
}
