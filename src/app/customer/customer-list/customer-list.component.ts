import { Component, OnInit } from '@angular/core';
import {
  HttpClient,
  HttpClientModule,
  provideHttpClient,
} from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../environments/environment';

interface Customer {
  id: number;
  name: string;
  email: string;
  documentNumber: string;
  phone?: string;
  address?: string;
}

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customer-list.component.html',
  styleUrls: ['./customer-list.component.scss'],
})
export class CustomerListComponent implements OnInit {
  constructor(private http: HttpClient) {}
  customers: Customer[] = [];
  demoCustomers: Customer[] = [
    {
      id: 1,
      name: 'Juan Pérez',
      email: 'juan@example.com',
      documentNumber: '12345678',
      phone: '987654321',
    },
    {
      id: 2,
      name: 'María López',
      email: 'maria@example.com',
      documentNumber: '87654321',
      phone: '987654322',
    },
    {
      id: 3,
      name: 'Carlos Gómez',
      email: 'carlos@example.com',
      documentNumber: '11223344',
      phone: '987654323',
    },
    {
      id: 4,
      name: 'Ana Torres',
      email: 'ana@example.com',
      documentNumber: '44332211',
      phone: '987654324',
    },
    {
      id: 5,
      name: 'Luis Ramírez',
      email: 'luis@example.com',
      documentNumber: '55667788',
      phone: '987654325',
    },
    {
      id: 6,
      name: 'Sofía Mendoza',
      email: 'sofia@example.com',
      documentNumber: '99887766',
      phone: '987654326',
    },
    {
      id: 7,
      name: 'Jorge Castillo',
      email: 'jorge@example.com',
      documentNumber: '66778899',
      phone: '987654327',
    },
    {
      id: 8,
      name: 'Laura Ruiz',
      email: 'laura@example.com',
      documentNumber: '33445566',
      phone: '987654328',
    },
    {
      id: 9,
      name: 'Andrés Blanco',
      email: 'andres@example.com',
      documentNumber: '22334455',
      phone: '987654329',
    },
    {
      id: 10,
      name: 'Claudia Vega',
      email: 'claudia@example.com',
      documentNumber: '44556677',
      phone: '987654330',
    },
  ];
  loading = true;
  error: string | null = null;

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.loading = true;
    this.error = null;

    this.http.get<Customer[]>(`${environment.apiUrl}/customers`).subscribe({
      next: (data) => {
        this.customers = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading customers:', err);
        this.error =
          'Error al cargar los clientes. Por favor, intente nuevamente.';
        this.loading = false;
      },
    });
  }

  deleteCustomer(id: number): void {
    if (confirm('¿Está seguro que desea eliminar este cliente?')) {
      this.http.delete(`${environment.apiUrl}/customers/${id}`).subscribe({
        next: () => {
          this.customers = this.customers.filter((c) => c.id !== id);
          alert('Cliente eliminado con éxito');
        },
        error: (err) => {
          console.error('Error deleting customer:', err);
          alert('Error al eliminar el cliente');
        },
      });
    }
  }
}
