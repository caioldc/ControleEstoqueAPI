using System.ComponentModel.DataAnnotations;

namespace ControleEstoque.API.DTOs
{
    public class ProdutoCreateDTO
    {
        [Required(ErrorMessage = "O nome do produto é obrigatório.")]
        [StringLength(100, ErrorMessage = "O nome do produto deve ter no máximo 100 caracteres.")]
        public string Nome { get; set; }

        [Range(0.01, double.MaxValue, ErrorMessage = "O preço do produto deve ser maior que zero.")]
        public decimal Preco { get; set; }

        [Range(0, int.MaxValue, ErrorMessage = "A quantidade do produto deve ser maior ou igual a zero.")]
        public int Quantidade { get; set; }
    }
}
