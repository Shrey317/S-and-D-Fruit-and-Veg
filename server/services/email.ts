import { resend, FROM_EMAIL } from "@/lib/resend";
import { formatPrice } from "@/lib/utils";

type OrderEmailData = {
  user: { name: string; email: string };
  orderNumber: string;
  items: {
    productName: string;
    price: { toString(): string } | number;
    unit: string;
    quantity: number;
  }[];
  total: { toString(): string } | number;
  fulfillmentType: string;
  address?: {
    street: string;
    suburb: string;
    city: string;
    postalCode: string;
  } | null;
};

export async function sendOrderConfirmationEmail(order: OrderEmailData) {
  const itemsHtml = order.items
    .map(
      (item) => `
      <tr>
        <td style="padding: 12px 0; border-bottom: 1px solid #E9E4DC; font-family: 'Inter', Arial, sans-serif; color: #6B4F3A;">
          ${item.productName}
        </td>
        <td style="padding: 12px 0; border-bottom: 1px solid #E9E4DC; font-family: 'Inter', Arial, sans-serif; color: #6B4F3A; text-align: center;">
          ${item.quantity}
        </td>
        <td style="padding: 12px 0; border-bottom: 1px solid #E9E4DC; font-family: 'Inter', Arial, sans-serif; color: #2D6A4F; text-align: right; font-weight: 600;">
          ${formatPrice(Number(item.price) * item.quantity)}
        </td>
      </tr>`
    )
    .join("");

  const fulfillmentHtml =
    order.fulfillmentType === "DELIVERY" && order.address
      ? `
      <div style="background: #FAF7F2; padding: 16px; border-radius: 12px; margin-top: 20px;">
        <p style="margin: 0 0 4px; font-weight: 600; color: #2D6A4F; font-family: 'Inter', Arial, sans-serif;">Delivery Address:</p>
        <p style="margin: 0; color: #6B4F3A; font-family: 'Inter', Arial, sans-serif;">
          ${order.address.street}<br/>
          ${order.address.suburb}, ${order.address.city}<br/>
          ${order.address.postalCode}
        </p>
      </div>`
      : `
      <div style="background: #FAF7F2; padding: 16px; border-radius: 12px; margin-top: 20px;">
        <p style="margin: 0 0 4px; font-weight: 600; color: #2D6A4F; font-family: 'Inter', Arial, sans-serif;">Pickup Location:</p>
        <p style="margin: 0; color: #6B4F3A; font-family: 'Inter', Arial, sans-serif;">
          155 Gemsbok Street, Lenasia, Extension 1, 1827<br/>
          Mon–Sun: 08:45 – 18:00
        </p>
      </div>`;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 0; background-color: #FAF7F2; font-family: 'Inter', Arial, sans-serif;">
      <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border-radius: 16px; overflow: hidden; margin-top: 20px; margin-bottom: 20px;">
        <!-- Header -->
        <div style="background: #2D6A4F; padding: 32px 24px; text-align: center;">
          <h1 style="margin: 0; color: #FFFFFF; font-family: 'Georgia', serif; font-size: 24px; font-weight: 700;">
            🌿 S & D Fruit and Veg
          </h1>
        </div>

        <!-- Body -->
        <div style="padding: 32px 24px;">
          <h2 style="margin: 0 0 8px; color: #2D6A4F; font-family: 'Georgia', serif; font-size: 22px;">
            Thank you for your order, ${order.user.name}!
          </h2>
          <p style="margin: 0 0 24px; color: #8B6F5A; font-size: 14px;">
            Order ${order.orderNumber}
          </p>

          <!-- Items Table -->
          <table style="width: 100%; border-collapse: collapse;">
            <thead>
              <tr>
                <th style="padding: 8px 0; border-bottom: 2px solid #2D6A4F; text-align: left; font-family: 'Inter', Arial, sans-serif; color: #2D6A4F; font-size: 13px; text-transform: uppercase;">Item</th>
                <th style="padding: 8px 0; border-bottom: 2px solid #2D6A4F; text-align: center; font-family: 'Inter', Arial, sans-serif; color: #2D6A4F; font-size: 13px; text-transform: uppercase;">Qty</th>
                <th style="padding: 8px 0; border-bottom: 2px solid #2D6A4F; text-align: right; font-family: 'Inter', Arial, sans-serif; color: #2D6A4F; font-size: 13px; text-transform: uppercase;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${itemsHtml}
            </tbody>
          </table>

          <!-- Total -->
          <div style="margin-top: 16px; padding: 16px 0; border-top: 2px solid #2D6A4F; text-align: right;">
            <span style="font-family: 'Inter', Arial, sans-serif; color: #6B4F3A; font-size: 16px;">Total: </span>
            <span style="font-family: 'Inter', Arial, sans-serif; color: #2D6A4F; font-size: 22px; font-weight: 700;">
              ${formatPrice(Number(order.total))}
            </span>
          </div>

          <!-- Fulfillment -->
          ${fulfillmentHtml}

          <!-- Message -->
          <p style="margin: 24px 0 0; color: #6B4F3A; font-family: 'Inter', Arial, sans-serif; font-size: 14px; line-height: 1.6;">
            We'll be in touch to confirm your order. If you have any questions, feel free to reach out via WhatsApp or give us a call.
          </p>
        </div>

        <!-- Footer -->
        <div style="background: #FAF7F2; padding: 24px; text-align: center; border-top: 1px solid #E9E4DC;">
          <p style="margin: 0 0 4px; color: #6B4F3A; font-family: 'Inter', Arial, sans-serif; font-size: 13px; font-weight: 600;">
            S & D Fruit and Veg
          </p>
          <p style="margin: 0 0 4px; color: #8B6F5A; font-family: 'Inter', Arial, sans-serif; font-size: 12px;">
            155 Gemsbok Street, Lenasia, Extension 1, 1827
          </p>
          <p style="margin: 0; color: #8B6F5A; font-family: 'Inter', Arial, sans-serif; font-size: 12px;">
            📞 064 325 9288 &nbsp;|&nbsp; 📞 083 504 3385
          </p>
        </div>
      </div>
    </body>
    </html>
  `;

  await resend.emails.send({
    from: FROM_EMAIL,
    to: order.user.email,
    subject: `Order Confirmation - ${order.orderNumber} | S & D Fruit and Veg`,
    html,
  });
}
