import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { ChamadosService, Chamado, Tecnico } from '../../services/chamados.service';

@Component({
  selector: 'app-cadastro-chamado',
  templateUrl: './cadastro-chamado.page.html',
  styleUrls: ['./cadastro-chamado.page.scss'],
  standalone: false,
})
export class CadastroChamadoPage implements OnInit {

  // Campos do formulário
  solicitante: string = '';
  setor: string = '';
  titulo: string = '';
  descricao: string = '';
  prioridade: string = '';
  dataAbertura: string = '';
  tecnicoSelecionado: string = '';
  status: string = 'Aberto';

  // Lista de técnicos ativos para o select
  tecnicosAtivos: Tecnico[] = [];

  // Opções de prioridade
  prioridades: string[] = ['Baixa', 'Média', 'Alta', 'Urgente'];

  // Opções de setor
  setores: string[] = ['Financeiro', 'RH', 'TI', 'Comercial', 'Administrativo', 'Jurídico', 'Marketing', 'Operações'];

  constructor(
    private chamadosService: ChamadosService,
    private router: Router,
    private alertController: AlertController,
    private toastController: ToastController
  ) { }

  ngOnInit() {
    // Carregar técnicos ativos para o select
    this.tecnicosAtivos = this.chamadosService.listarTecnicosAtivos();
    // Data de abertura padrão: hoje
    this.dataAbertura = new Date().toISOString().split('T')[0];
  }

  // Validar e cadastrar o chamado
  async cadastrar() {
    // Validações obrigatórias
    if (!this.solicitante.trim()) {
      this.mostrarErro('O campo Solicitante é obrigatório.');
      return;
    }
    if (!this.titulo.trim()) {
      this.mostrarErro('O campo Título é obrigatório.');
      return;
    }
    if (!this.descricao.trim()) {
      this.mostrarErro('O campo Descrição é obrigatório.');
      return;
    }
    if (!this.prioridade) {
      this.mostrarErro('Selecione uma Prioridade.');
      return;
    }
    if (!this.tecnicoSelecionado) {
      this.mostrarErro('Selecione um Técnico responsável.');
      return;
    }

    // Criar o objeto chamado
    const novoChamado: Chamado = {
      id: 0, // Será atribuído pelo service
      solicitante: this.solicitante.trim(),
      setor: this.setor || 'Não informado',
      titulo: this.titulo.trim(),
      descricao: this.descricao.trim(),
      prioridade: this.prioridade,
      dataAbertura: this.dataAbertura,
      tecnico: this.tecnicoSelecionado,
      status: this.status,
      observacao: ''
    };

    // Adicionar ao array via service
    this.chamadosService.adicionarChamado(novoChamado);

    // Mostrar toast de sucesso
    const toast = await this.toastController.create({
      message: 'Chamado cadastrado com sucesso!',
      duration: 2000,
      color: 'success',
      position: 'top',
      icon: 'checkmark-circle-outline'
    });
    await toast.present();

    // Navegar para a lista de chamados
    this.router.navigate(['/lista-chamados']);
  }

  // Exibir mensagem de erro
  async mostrarErro(mensagem: string) {
    const alert = await this.alertController.create({
      header: 'Campo obrigatório',
      message: mensagem,
      buttons: ['OK']
    });
    await alert.present();
  }
}
