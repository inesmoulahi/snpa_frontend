import { Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';

@Component({
  selector: 'app-article-management',
  templateUrl: './article-management.component.html',
})
export class ArticleManagementComponent implements OnInit {
  articles: any[] = [];
  articleForm: any = {};

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadArticles();
  }

  loadArticles() {
    this.api.getArticles().subscribe(res => this.articles = res);
  }

  addOrUpdateArticle() {
    if (!this.articleForm.designation || !this.articleForm.code_article) {
      alert("Veuillez remplir tous les champs obligatoires.");
      return;
    }
    const action = this.articleForm.id ? this.api.updateArticle(this.articleForm) : this.api.addArticle(this.articleForm);
    action.subscribe(() => {
      this.loadArticles();
      this.articleForm = {};
    });
  }

  selectArticle(article: any) {
    this.articleForm = { ...article };
  }

  deleteArticle(id: number) {
    this.api.deleteArticle(id).subscribe(() => this.loadArticles());
  }
}
