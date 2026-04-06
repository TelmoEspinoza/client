import { Component } from '@angular/core';

@Component({
  selector: 'app-order-detail',
  imports: [],
  templateUrl: './order-detail.html',
  styleUrl: './order-detail.css',
})
export class OrderDetail {
  // Real-time data (normally comes from API)
  customerName: string = 'Frank Wright';
  orderId: string = 'ORD-10021';
  productName: string = 'Angular Course - Full Stack Bundle';
  // Real-time flags
  isPaymentDone: boolean = true;
  isPremiumCustomer: boolean = true;
  // Inventory data (real-time)
  stockLeft: number = 3;
  // Business rule: priority order gets special highlight
  isHighPriorityOrder: boolean = true;
   deliveryProgressPercent: number = 25;  
  // Returns status label
  getPaymentLabel(): string {
    return this.isPaymentDone ? 'Paid' : 'Pending';
  }
  getMembershipLabel(): string {
    return this.isPremiumCustomer ? 'Premium' : 'Regular';
  }

    // ----------------------------------------------------------
  // Progress Bar Width (Style Binding)
  // ----------------------------------------------------------
  // Progress bar needs a numeric percentage (0–100).
  // Template usage: [style.width.%]="getProgressWidth()"
  //
  // Defensive programming:
  // - Ensures invalid values (e.g., -20 or 150) do not break the UI.
  // - Guarantees progress bar remains within visible limits.
  getProgressWidth(): number {
    return Math.max(0, Math.min(this.deliveryProgressPercent, 100));
  }
  // ----------------------------------------------------------
  // Invoice Opacity (Style Binding)
  // ----------------------------------------------------------
  // Controls how "disabled" the invoice link looks.
  // Paid  -> opacity 1 (normal visibility)
  // Unpaid -> opacity 0.5 (faded/disabled look)
  getInvoiceOpacity(): string {
    return this.isPaymentDone ? '1' : '0.5';
  }
    // ==========================================================
  // INVOICE RESOURCE (Enabled only after payment)
  // ==========================================================
  // In real projects, invoice links are often returned only after successful payment.
  // Until then, the link should look disabled and should not be clickable.
  invoiceUrl: string = 'https://example.com/invoice/ORD-10021.pdf';

  
}
