/* Tudo que muda de uma escola para outra fica aqui.
   ATENÇÃO: login só de demonstração. Não há servidor, e estas senhas ficam visíveis no código.
   Antes de usar com alunos de verdade, trocar por um login real. */
window.CONFIG = {
  nome: 'Vintém', slogan: 'Quem aprende, rende.', escola: 'Escola de demonstração',
  acessos: {
    aluno: { usuario: 'aluno123', senha: '123aluno', nome: 'Aluno', descricao: 'Para ver a trilha, fazer as tarefas e treinar.' },
    professor: { usuario: 'professor123', senha: '123professor', nome: 'Professor', descricao: 'Para preparar a aula, passar tarefas e ver onde a turma errou.' },
    escola: { usuario: 'escola123', senha: '123escola', nome: 'Coordenação', descricao: 'Para acompanhar as turmas e conferir a BNCC.' },
  },
};
