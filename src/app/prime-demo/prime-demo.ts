import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'prime-demo',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    DialogModule,
    InputTextModule,
    ButtonModule,
    ToastModule,
  ],
  templateUrl: './prime-demo.html',
  providers: [MessageService],
})
export class PrimeDemoComponent {
  customers = [
    { name: 'Alice', email: 'alice@example.com', city: 'Kozhikode' },
    { name: 'Bob', email: 'bob@example.com', city: 'Kannur' },
    { name: 'Charlie', email: 'charlie@example.com', city: 'Thrissur' },
  ];

  selectedCustomer: any = {};
  visible = false;

  constructor(private messageService: MessageService) {}

  showDialog() {
    this.visible = true;
  }

  save() {
    this.visible = false;
    this.messageService.add({
      severity: 'success',
      summary: 'Saved',
      detail: 'Customer updated',
    });
  }
}
