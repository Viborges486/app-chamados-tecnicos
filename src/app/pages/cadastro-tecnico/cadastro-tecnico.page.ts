import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { ChamadosService, Tecnico } from '../../services/chamados.service';

@Component({
  selector: 'app-cadastro-tecnico',
  templateUrl: './cadastro-tecnico.page.html',
  styleUrls: ['./cadastro-tecnico.page.scss'],
  standalone: false,
})
export class CadastroTecnicoPage {

  // Campos do formulário
  nome: string = '';
  especialidade: string = '';
  contato: string = '';
  situacao: string = 'Ativo';

  // Opções de especialidade
  especialidades: string[] = ['Hardware', 'Software', 'Rede', 'Impressora', 'Sistema interno', 'Outros'];

  // Opções de situação
  situacoes: string[] = ['Ativo', 'Inativo'];

  constructor(
    private chamadosService: ChamadosService,
    private router: Router,
    private alertController: AlertController,
    private toastController: ToastController
  ) { }

  // Validar e cadastrar o técnico
  async cadastrar() {
    // Validações obrigatórias
    if (!this.nome.trim()) {
      this.mostrarErro('O campo Nome é obrigatório.');
      return;
    }
    if (!this.especialidade) {
      this.mostrarErro('Selecione uma Especialidade.');
      return;
    }
    if (!this.contato.trim()) {
      this.mostrarErro('O campo Contato é obrigatório.');
      return;
    }

    // Criar o objeto técnico
    const novoTecnico: Tecnico = {
      id: 0, // Será atribuído pelo service
      nome: this.nome.trim(),
      especialidade: this.especialidade,
      contato: this.contato.trim(),
      situacao: this.situacao
    };

    // Adicionar ao array via service
    this.chamadosService.adicionarTecnico(novoTecnico);

    // Mostrar toast de sucesso
    const toast = await this.toastController.create({
      message: 'Técnico cadastrado com sucesso!',
      duration: 2000,
      color: 'success',
      position: 'top',
      icon: 'checkmark-circle-outline'
    });
    await toast.present();

    // Navegar para a lista de técnicos
    this.router.navigate(['/lista-tecnicos']);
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
