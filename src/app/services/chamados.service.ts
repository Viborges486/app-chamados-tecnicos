import { Injectable } from '@angular/core';

// Interface para o modelo de Chamado
export interface Chamado {
  id: number;
  solicitante: string;
  setor: string;
  titulo: string;
  descricao: string;
  prioridade: string;
  dataAbertura: string;
  tecnico: string;
  status: string;
  observacao: string;
}

// Interface para o modelo de Técnico
export interface Tecnico {
  id: number;
  nome: string;
  especialidade: string;
  contato: string;
  situacao: string;
}

@Injectable({
  providedIn: 'root',
})
export class ChamadosService {

  // Arrays para armazenar os dados em memória
  chamados: Chamado[] = [];
  tecnicos: Tecnico[] = [];

  // Contadores de ID auto-incremento
  private proximoIdChamado: number = 1;
  private proximoIdTecnico: number = 1;

  constructor() {
    // Dados iniciais de exemplo para facilitar a demonstração
    this.tecnicos = [
      { id: 1, nome: 'Carlos Técnico', especialidade: 'Hardware', contato: 'carlos@email.com', situacao: 'Ativo' },
      { id: 2, nome: 'Ana Suporte', especialidade: 'Software', contato: 'ana@email.com', situacao: 'Ativo' },
      { id: 3, nome: 'Pedro Redes', especialidade: 'Rede', contato: 'pedro@email.com', situacao: 'Ativo' },
    ];
    this.proximoIdTecnico = 4;

    this.chamados = [
      {
        id: 1,
        solicitante: 'João Silva',
        setor: 'Financeiro',
        titulo: 'Computador não liga',
        descricao: 'O computador do setor financeiro não está ligando.',
        prioridade: 'Alta',
        dataAbertura: '2026-04-30',
        tecnico: 'Carlos Técnico',
        status: 'Aberto',
        observacao: ''
      },
      {
        id: 2,
        solicitante: 'Maria Oliveira',
        setor: 'RH',
        titulo: 'Impressora com defeito',
        descricao: 'A impressora do RH está imprimindo com falhas.',
        prioridade: 'Média',
        dataAbertura: '2026-04-29',
        tecnico: 'Ana Suporte',
        status: 'Em atendimento',
        observacao: 'Aguardando peça de reposição.'
      },
    ];
    this.proximoIdChamado = 3;
  }

  // ==================== MÉTODOS DE CHAMADOS ====================

  // Adicionar um novo chamado ao array
  adicionarChamado(chamado: Chamado): void {
    chamado.id = this.proximoIdChamado++;
    this.chamados.push(chamado);
  }

  // Retornar a lista de chamados
  listarChamados(): Chamado[] {
    return this.chamados;
  }

  // Buscar um chamado pelo ID
  buscarChamadoPorId(id: number): Chamado | undefined {
    return this.chamados.find(c => c.id === id);
  }

  // Excluir um chamado pelo ID
  excluirChamado(id: number): void {
    this.chamados = this.chamados.filter(c => c.id !== id);
  }

  // Atualizar o status e a observação de um chamado
  atualizarStatus(id: number, status: string, observacao: string): void {
    const chamado = this.chamados.find(c => c.id === id);
    if (chamado) {
      chamado.status = status;
      chamado.observacao = observacao;
    }
  }

  // ==================== MÉTODOS DE TÉCNICOS ====================

  // Adicionar um novo técnico ao array
  adicionarTecnico(tecnico: Tecnico): void {
    tecnico.id = this.proximoIdTecnico++;
    this.tecnicos.push(tecnico);
  }

  // Retornar a lista de técnicos
  listarTecnicos(): Tecnico[] {
    return this.tecnicos;
  }

  // Retornar apenas técnicos ativos (para seleção em formulários)
  listarTecnicosAtivos(): Tecnico[] {
    return this.tecnicos.filter(t => t.situacao === 'Ativo');
  }

  // Excluir um técnico pelo ID
  excluirTecnico(id: number): void {
    this.tecnicos = this.tecnicos.filter(t => t.id !== id);
  }

  // ==================== MÉTODOS DE RESUMO ====================

  // Contar chamados por status
  contarPorStatus(status: string): number {
    return this.chamados.filter(c => c.status === status).length;
  }

  // Contar chamados por prioridade
  contarPorPrioridade(prioridade: string): number {
    return this.chamados.filter(c => c.prioridade === prioridade).length;
  }
}
