import { Component, OnInit } from '@angular/core';
import { AlertController, ToastController } from '@ionic/angular';
import { ChamadosService, Tecnico } from '../../services/chamados.service';

@Component({
  selector: 'app-lista-tecnicos',
  templateUrl: './lista-tecnicos.page.html',
  styleUrls: ['./lista-tecnicos.page.scss'],
  standalone: false,
})
export class ListaTecnicosPage implements OnInit {

  // Lista de técnicos
  tecnicos: Tecnico[] = [];

  constructor(
    private chamadosService: ChamadosService,
    private alertController: AlertController,
    private toastController: ToastController
  ) { }

  ngOnInit() { }

  // Atualizar a lista sempre que a página for exibida
  ionViewWillEnter() {
    this.tecnicos = this.chamadosService.listarTecnicos();
  }

  // Confirmar e excluir um técnico
  async excluirTecnico(tecnico: Tecnico) {
    const alert = await this.alertController.create({
      header: 'Excluir Técnico',
      message: `Deseja excluir o técnico "${tecnico.nome}"?`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          role: 'destructive',
          handler: async () => {
            this.chamadosService.excluirTecnico(tecnico.id);
            this.tecnicos = this.chamadosService.listarTecnicos();

            const toast = await this.toastController.create({
              message: 'Técnico excluído com sucesso!',
              duration: 2000,
              color: 'danger',
              position: 'top',
              icon: 'trash-outline'
            });
            await toast.present();
          }
        }
      ]
    });
    await alert.present();
  }

  // Retorna a cor do badge de situação
  getSituacaoCor(situacao: string): string {
    return situacao === 'Ativo' ? 'success' : 'medium';
  }

  // Retorna o ícone da especialidade
  getEspecialidadeIcone(especialidade: string): string {
    const mapa: { [key: string]: string } = {
      'Hardware': 'hardware-chip-outline',
      'Software': 'code-slash-outline',
      'Rede': 'wifi-outline',
      'Impressora': 'print-outline',
      'Sistema interno': 'server-outline',
      'Outros': 'ellipsis-horizontal-outline'
    };
    return mapa[especialidade] || 'build-outline';
  }
}
