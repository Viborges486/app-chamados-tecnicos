import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ChamadosService, Chamado } from '../../services/chamados.service';

@Component({
  selector: 'app-lista-chamados',
  templateUrl: './lista-chamados.page.html',
  styleUrls: ['./lista-chamados.page.scss'],
  standalone: false,
})
export class ListaChamadosPage implements OnInit {

  // Lista de chamados
  chamados: Chamado[] = [];

  constructor(
    private chamadosService: ChamadosService,
    private router: Router
  ) { }

  ngOnInit() { }

  // Atualizar a lista sempre que a página for exibida
  ionViewWillEnter() {
    this.chamados = this.chamadosService.listarChamados();
  }

  // Navegar para os detalhes de um chamado
  verDetalhes(id: number) {
    this.router.navigate(['/detalhes-chamado', id]);
  }

  // Retorna a classe CSS do badge de prioridade
  getBadgePrioridade(prioridade: string): string {
    const mapa: { [key: string]: string } = {
      'Baixa': 'badge-prioridade badge-baixa',
      'Média': 'badge-prioridade badge-media',
      'Alta': 'badge-prioridade badge-alta',
      'Urgente': 'badge-prioridade badge-urgente'
    };
    return mapa[prioridade] || 'badge-prioridade';
  }

  // Retorna a classe CSS do badge de status
  getBadgeStatus(status: string): string {
    const mapa: { [key: string]: string } = {
      'Aberto': 'badge-status badge-aberto',
      'Em atendimento': 'badge-status badge-em-atendimento',
      'Concluído': 'badge-status badge-concluido',
      'Cancelado': 'badge-status badge-cancelado'
    };
    return mapa[status] || 'badge-status';
  }
}
