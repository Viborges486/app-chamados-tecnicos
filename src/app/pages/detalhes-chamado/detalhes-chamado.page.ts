import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { ChamadosService, Chamado } from '../../services/chamados.service';

@Component({
  selector: 'app-detalhes-chamado',
  templateUrl: './detalhes-chamado.page.html',
  styleUrls: ['./detalhes-chamado.page.scss'],
  standalone: false,
})
export class DetalhesChamadoPage implements OnInit {

  // Chamado selecionado
  chamado: Chamado | undefined;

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
  }

  // Navegar para a tela de atualização de status
  atualizarStatus() {
    if (this.chamado) {
      this.router.navigate(['/atualizar-status', this.chamado.id]);
    }
  }

  // Confirmar e excluir o chamado
  async excluirChamado() {
    const alert = await this.alertController.create({
      header: 'Excluir Chamado',
      message: 'Tem certeza que deseja excluir este chamado? Esta ação não pode ser desfeita.',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          role: 'destructive',
          handler: async () => {
            if (this.chamado) {
              this.chamadosService.excluirChamado(this.chamado.id);
              const toast = await this.toastController.create({
                message: 'Chamado excluído com sucesso!',
                duration: 2000,
                color: 'danger',
                position: 'top',
                icon: 'trash-outline'
              });
              await toast.present();
              this.router.navigate(['/lista-chamados']);
            }
          }
        }
      ]
    });
    await alert.present();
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
