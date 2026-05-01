import { Component } from '@angular/core';

@Component({
  selector: 'app-sobre',
  templateUrl: './sobre.page.html',
  styleUrls: ['./sobre.page.scss'],
  standalone: false,
})
export class SobrePage {

  // Informações do aplicativo
  appInfo = {
    nome: 'Chamados Técnicos',
    versao: '1.0.0',
    aluno: 'Vitor',
    disciplina: 'Desenvolvimento Mobile',
    objetivo: 'Desenvolver um aplicativo mobile para controle de chamados técnicos, aplicando conceitos de páginas, navegação, formulários, arrays, services e componentes visuais do Ionic.',
    tecnologias: [
      { nome: 'Ionic Framework', icone: 'logo-ionic', descricao: 'Framework para apps híbridos' },
      { nome: 'Angular', icone: 'logo-angular', descricao: 'Framework frontend' },
      { nome: 'TypeScript', icone: 'code-slash-outline', descricao: 'Linguagem tipada' },
      { nome: 'SCSS', icone: 'color-palette-outline', descricao: 'Pré-processador CSS' },
    ]
  };

  constructor() { }
}
