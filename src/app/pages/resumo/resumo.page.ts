import { Component, OnInit } from '@angular/core';
import { ChamadosService } from '../../services/chamados.service';

@Component({
  selector: 'app-resumo',
  templateUrl: './resumo.page.html',
  styleUrls: ['./resumo.page.scss'],
  standalone: false,
})
export class ResumoPage implements OnInit {

  // Totais gerais
  totalChamados: number = 0;
  totalTecnicos: number = 0;

  // Totais por status
  totalAberto: number = 0;
  totalEmAtendimento: number = 0;
  totalConcluido: number = 0;
  totalCancelado: number = 0;

  // Totais por prioridade
  totalBaixa: number = 0;
  totalMedia: number = 0;
  totalAlta: number = 0;
  totalUrgente: number = 0;

  constructor(private chamadosService: ChamadosService) { }

  ngOnInit() { }

  // Atualizar os totais sempre que a página for exibida
  ionViewWillEnter() {
    this.calcularTotais();
  }

  // Calcular todos os totais com base nos arrays
  calcularTotais() {
    const chamados = this.chamadosService.listarChamados();
    const tecnicos = this.chamadosService.listarTecnicos();

    // Totais gerais
    this.totalChamados = chamados.length;
    this.totalTecnicos = tecnicos.length;

    // Totais por status
    this.totalAberto = this.chamadosService.contarPorStatus('Aberto');
    this.totalEmAtendimento = this.chamadosService.contarPorStatus('Em atendimento');
    this.totalConcluido = this.chamadosService.contarPorStatus('Concluído');
    this.totalCancelado = this.chamadosService.contarPorStatus('Cancelado');

    // Totais por prioridade
    this.totalBaixa = this.chamadosService.contarPorPrioridade('Baixa');
    this.totalMedia = this.chamadosService.contarPorPrioridade('Média');
    this.totalAlta = this.chamadosService.contarPorPrioridade('Alta');
    this.totalUrgente = this.chamadosService.contarPorPrioridade('Urgente');
  }
}
