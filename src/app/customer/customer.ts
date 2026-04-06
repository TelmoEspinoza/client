import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-customer',
  imports: [FormsModule],
  templateUrl: './customer.html',
  styleUrl: './customer.css',
})
export class Customer implements OnInit {
  customerObj: any = {
    id: 0,
    name: '',
    email: '',
    address: '',
  };
  http = inject(HttpClient);
  customersList: any[] = [];

  ngOnInit(): void {
    this.getAllCustomers();
  }

  getAllCustomers() {
    this.http.get('https://localhost:7207/api/customer').subscribe({
      next: (result: any) => {
        this.customersList = result;
      },
      error: (error) => {
        console.log('Error fetching customers:', error);
      },
    });
  }

  onSaveCustomer() {
    this.http.post('https://localhost:7207/api/customer', this.customerObj).subscribe({
      next: (result) => {
        this.getAllCustomers();
        console.log('Customer saved successfully:', result);
      },
      error: (error) => {
        console.log('Error saving customer:', error);
      },
    });
  }
  onEditCustomer(customer: any) {
    this.http.put(`https://localhost:7207/api/customer/${customer.id}`, customer).subscribe({
      next: (result) => {
        this.getAllCustomers();
        console.log('Customer updated successfully:', result);
      },
      error: (error) => {
        console.log('Error updating customer:', error);
      },
    });
  }
  onDeleteCustomer(customerId: number) {
    this.http.delete(`https://localhost:7207/api/customer/${customerId}`).subscribe({
      next: (result) => {
        this.getAllCustomers();
        console.log('Customer deleted successfully:', result);
      },
      error: (error) => {
        console.log('Error deleting customer:', error);
      },
    });
  }
}
