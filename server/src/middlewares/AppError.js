// Erro operacional com status HTTP e mensagem segura para o cliente.
class AppError extends Error {
  constructor(status, mensagem, detalhes) {
    super(mensagem);
    this.status = status;
    this.detalhes = detalhes;
    this.operacional = true;
  }
}
module.exports = AppError;
