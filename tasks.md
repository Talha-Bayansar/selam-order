Perfect clarification 👍 — so the **admins authenticate**, but **users don’t need accounts** to place orders. That means your app needs two flows:

- **Admin flow (secure, authenticated)** → for campaign setup, order management, claim/payment tracking.
- **User flow (public, no login)** → for browsing campaigns, placing orders with email, and receiving updates.

Here’s the updated **feature roadmap** with this distinction:

---

# 🗂 Updated Feature Roadmap (Admin Auth + Public User Orders)

## **Phase 1 – Core Ordering Flow (MVP)**

1. **Admin Authentication**
   - Secure login for admins (email/password, or mosque member ID).
   - Role distinction: Admin vs. Public User.

2. **Campaign Setup (Admin)**
   - Admin creates campaign with start date, end date, pickup date.
   - Define product(s): sucuk type, price, quantity options.
   - Generates a **public campaign link**.

3. **Public Campaign Page (User)**
   - Accessible via link, no login required.
   - Shows product info, prices, order deadline, pickup date.

4. **Order Placement (User)**
   - Simple form: name, email, product, quantity.
   - Order stored in database.
   - Confirmation email sent automatically.

5. **Admin Dashboard**
   - View all orders with customer details (name, email, quantity).
   - Export totals (Excel/PDF) for manufacturer.

---

## **Phase 2 – Pickup & Claim Management**

6. **Claim Codes / QR Codes**
   - Generated per order, sent via email.
   - Admin scans/checks code at pickup.

7. **Claim Tracking (Admin)**
   - Mark orders as “claimed” when picked up.
   - Prevents double claiming or wrong person claiming.

8. **Payment Status (Admin)**
   - Mark as “paid” or “pending” at pickup.
   - Simple toggle in dashboard.

---

## **Phase 3 – Email Communication & Notifications**

9. **Deadline Reminder Emails**
   - Automatic reminder before order deadline.

10. **Arrival Notification Emails**

- Sent when sausages arrive and pickup is open.

11. **Pickup Confirmation Emails**

- Sent after admin marks order as claimed.

12. **Order History (Email-Based)**

- Users receive a summary of their past orders via email.
- No login needed.

---

## **Phase 4 – Scalability & Multi-Campaign Support**

13. **Campaign Lifecycle Automation**

- Orders open/close automatically based on dates.
- Pickup phase opens automatically.

14. **Recurring Campaigns**

- Duplicate past campaigns with one click.

15. **Multi-Product Support**

- Add other items (dates, sweets, etc.) for future campaigns.

16. **Multi-Admin Roles**

- Different volunteers can authenticate and manage campaigns independently.

---

## **Phase 5 – Enhancements & Nice-to-Haves**

17. **Poster/Story Generator**

- Auto-create flyer with campaign info for WhatsApp/Instagram.

18. **Analytics**

- Track sales per campaign, revenue, unclaimed items.

19. **Optional Online Payment**

- Integrate PayPal, iDEAL, Bancontact, or bank transfer.

20. **Multilingual Support**

- Turkish, Dutch, English for community inclusivity.

---

# ✅ Suggested Implementation Order

1. **Phase 1 (MVP)** → Admin authentication, campaign setup, public campaign page, email-based order form, admin dashboard.
2. **Phase 2** → Claim codes, claim tracking, payment status.
3. **Phase 3** → Email notifications (deadline, arrival, pickup confirmation).
4. **Phase 4** → Campaign lifecycle automation, recurring campaigns, multi-product/admin support.
5. **Phase 5** → Poster generator, analytics, online payment, multilingual support.

---

👉 This way, **admins authenticate for control**, but **users stay frictionless** with just email-based ordering.

Would you like me to now sketch a **data model (tables/entities)** that reflects this split (Admin, Campaign, Order, Claim, EmailNotification) so you can wire it into your backend cleanly?
