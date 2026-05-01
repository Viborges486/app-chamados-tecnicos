import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { ChamadosService, Chamado } from '../../services/chamados.service';

@Component({
  selector: 'app-atualizar-status',
  templateUrl: './atualizar-status.page.html',
  styleUrls: ['./atualizar-status.page.scss'],
  standalone: false,
})
export class AtualizarStatusPage implements OnInit {

  // Chamado que será atualizado
  chamado: Chamado | undefined;

  // Campos do formulário
  novoStatus: string = '';
  observacao: string = '';

  // Opções de status disponíveis
  statusOptions: string[] = ['Aberto', 'Em atendimento', 'Concluído', 'Cancelado'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private chamadosService: ChamadosService,
    private alertController: AlertController,
    private toastController: ToastController
  ) { }

  ngOnInit() {
    // Buscar o chamado pelo ID da rota
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.chamado = this.chamadosService.buscarChamadoPorId(id);

    // Preencher os campos com os dados atuais
    if (this.chamado) {
      this.novoStatus = this.chamado.status;
      this.observacao = this.chamado.observacao || '';
    }
  }

  // Salvar a atualização de status
  async salvar() {
    if (!this.novoStatus) {
      const alert = await this.alertController.create({
        header: 'Erro',
        message: 'Selecione um status.',
        buttons: ['OK']
      });
      await alert.present();
      return;
    }

    if (this.chamado) {
      // Atualizar via service
      this.chamadosService.atualizarStatus(this.chamado.id, this.novoStatus, this.observacao);

      // Mostrar toast de sucesso
      const toast = await this.toastController.create({
        message: 'Status atualizado com sucesso!',
        duration: 2000,
        color: 'success',
        position: 'top',
        icon: 'checkmark-circle-outline'
      });
      await toast.present();

      // Voltar para os detalhes do chamado
      this.router.navigate(['/detalhes-chamado', this.chamado.id]);
    }
  }
}
