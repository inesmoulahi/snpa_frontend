import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-client-management',
  templateUrl: './client-management.component.html',
})
export class ClientManagementComponent implements OnInit {
  clients: any[] = [];
  clientForm: any = {};

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadClients();
  }

  loadClients() {
    this.api.getClients().subscribe(res => this.clients = res);
  }

  addOrUpdateClient() {
    const action = this.clientForm.id ? this.api.updateClient(this.clientForm) : this.api.addClient(this.clientForm);
    action.subscribe(() => {
      this.loadClients();
      this.clientForm = {};
    });
  }

  selectClient(client: any) {
    this.clientForm = { ...client };
  }

  deleteClient(id: number) {
    this.api.deleteClient(id).subscribe(() => this.loadClients());
  }
}
