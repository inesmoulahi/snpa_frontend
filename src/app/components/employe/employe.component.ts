import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-employe',
  templateUrl: './employe.component.html',
})
export class EmployeComponent implements OnInit {
  clients: any[] = [];
  articles: any[] = [];
  selectedClient: any = null;
  bonDetails: any[] = [];

  numero_bon = '';
  lieu = '';
  date_bon = '';

  selectedTransport: any = null;
  selectedPaiement: string = '';

  factureGeneree: any = null;

  modesTransport = [
    { nom: 'Camion SNPA', prix: 500, tva: 7 },
    { nom: 'Transport privé', prix: 0, tva: 0 },
    { nom: 'Autre', prix: 0, tva: 0 }
  ];

  modesPaiement = ['Espèce', 'Chèque', 'Virement', 'Autre'];

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadClients();
    this.loadArticles();
  }

  loadClients() {
    this.api.getClients().subscribe(data => {
      this.clients = data;
    });
  }

  loadArticles() {
    this.api.getArticles().subscribe(data => {
      this.articles = data;
    });
  }

  ajouterDetail(article: any) {
    this.bonDetails.push({
      article_id: article.id,
      designation: article.designation,
      nombre_bobines: 1,
      tonnage: 0
    });
  }

  supprimerDetail(index: number) {
    this.bonDetails.splice(index, 1);
  }

  creerBon() {
    if (!this.selectedClient) {
      alert("Sélectionnez un client !");
      return;
    }

    const dataBon = {
      numero_bon: this.numero_bon,
      lieu: this.lieu,
      date_bon: this.date_bon,
      mode_paiement: this.selectedPaiement,
      mode_transport: this.selectedTransport?.nom || '',
      client_id: this.selectedClient.id,
      details: this.bonDetails
    };

    this.api.createBon(dataBon).subscribe(res => {
      alert("Bon créé avec succès. ID: " + res.bon_id);
      this.genererFacture(res.bon_id);
    });
  }

  genererFacture(bon_id: number) {
    let total_ht = 0;
    const detailsFacture = this.bonDetails.map(d => {
      const article = this.articles.find(a => a.id === d.article_id);
      const montant_ht = article.prix_unitaire * d.nombre_bobines;
      total_ht += montant_ht;
      return {
        designation: article.designation,
        quantite: d.nombre_bobines,
        prix_unitaire_ht: article.prix_unitaire,
        montant_ht: montant_ht,
        taux_tva: 19,
        montant_tva: montant_ht * 0.19
      };
    });

    // Ajout transport SNPA si sélectionné
    let montant_transport_ht = 0;
    let montant_transport_tva = 0;

    if (this.selectedTransport?.nom === 'Camion SNPA') {
      montant_transport_ht = this.selectedTransport.prix;
      montant_transport_tva = montant_transport_ht * (this.selectedTransport.tva / 100);
      total_ht += montant_transport_ht;

      detailsFacture.push({
        designation: 'Transport (Camion SNPA)',
        quantite: 1,
        prix_unitaire_ht: montant_transport_ht,
        montant_ht: montant_transport_ht,
        taux_tva: this.selectedTransport.tva,
        montant_tva: montant_transport_tva
      });
    }

    const total_tva = detailsFacture.reduce((sum, d) => sum + d.montant_tva, 0);
    const total_ttc = total_ht + total_tva;

    const dataFacture = {
      bon_livraison_id: bon_id,
      nom_prenom: this.selectedClient.nom + " " + this.selectedClient.prenom,
      matricule_fiscale: this.selectedClient.code_tva,
      date_facture: this.date_bon,
      lieu: this.lieu,
      mode_transport: this.selectedTransport?.nom || '',
      mode_paiement: this.selectedPaiement,
      total_ht: total_ht,
      total_tva: total_tva,
      total_ttc: total_ttc,
      details: detailsFacture
    };

    this.api.createFacture(dataFacture).subscribe(res => {
      this.factureGeneree = {
        facture_id: res.facture_id,
        ...dataFacture
      };
      alert("Facture générée avec succès. ID: " + res.facture_id);
      this.resetForm();
    });
  }

  resetForm() {
    this.numero_bon = '';
    this.lieu = '';
    this.date_bon = '';
    this.selectedTransport = null;
    this.selectedPaiement = '';
    this.bonDetails = [];
    this.selectedClient = null;
  }

  imprimerFacture() {
    const printContent = document.getElementById('facture')?.innerHTML;
    const WindowPrt = window.open('', '', 'left=0,top=0,width=800,height=900,toolbar=0,scrollbars=0,status=0');
    if (WindowPrt && printContent) {
      WindowPrt.document.write(`<html><head><title>Facture</title></head><body>${printContent}</body></html>`);
      WindowPrt.document.close();
      WindowPrt.focus();
      WindowPrt.print();
      WindowPrt.close();
    }
  }
}
