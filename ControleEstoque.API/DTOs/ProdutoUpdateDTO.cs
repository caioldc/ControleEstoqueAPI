namespace ControleEstoque.API.DTOs
{
    public class ProdutoUpdateDTO
    {
        public string Nome { get; set; }
        public decimal Preco { get; set; }
        public int Quantidade { get; set; }
    }
}
