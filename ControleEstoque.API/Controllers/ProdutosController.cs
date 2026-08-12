using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using ControleEstoque.API.Models;
using ControleEstoque.API.Data;
using Microsoft.EntityFrameworkCore;
using ControleEstoque.API.DTOs;


namespace ControleEstoque.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProdutosController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ProdutosController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<ProdutoResponseDTO>>> Get()
        {
            var produtos = await _context.Produtos.ToListAsync();
                        
            var response = produtos.Select(produto => new ProdutoResponseDTO
            {
                Id = produto.Id,
                Nome = produto.Nome,
                Preco = produto.Preco,
                Quantidade = produto.Quantidade
            });

            return Ok(response);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ProdutoResponseDTO>> Get(int id)
        {
            var produto = await _context.Produtos.FirstOrDefaultAsync(p => p.Id == id);

            if (produto == null)
            {
                return NotFound($"Produto com ID {id} não encontrado.");
            }

            var response = new ProdutoResponseDTO
            {
                Id = produto.Id,
                Nome = produto.Nome,
                Preco = produto.Preco,
                Quantidade = produto.Quantidade
            };
            return Ok(response);
        }

        [HttpPost]
        public async Task<ActionResult<ProdutoResponseDTO>> Post( [FromBody] ProdutoCreateDTO produtoDTO)
        {
            var produto = new Produto
            {
                Nome = produtoDTO.Nome,
                Preco = produtoDTO.Preco,
                Quantidade = produtoDTO.Quantidade
            };

            _context.Produtos.Add(produto);
            await _context.SaveChangesAsync();

            var response = new ProdutoResponseDTO
            {
                Id = produto.Id,
                Nome = produto.Nome,
                Preco = produto.Preco,
                Quantidade = produto.Quantidade
            };

            return CreatedAtAction(nameof(Get), new { id = produto.Id }, response);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Put(int id, [FromBody] ProdutoUpdateDTO produtoDTO)
        {
            var produto = await _context.Produtos.FirstOrDefaultAsync(p => p.Id == id);

            if (produto == null)
            {
                return NotFound($"Produto com ID {id} não encontrado.");
            }

            produto.Nome = produtoDTO.Nome;
            produto.Preco = produtoDTO.Preco;
            produto.Quantidade = produtoDTO.Quantidade;

            await _context.SaveChangesAsync();

            var response = new ProdutoResponseDTO
            {
                Id = produto.Id,
                Nome = produto.Nome,
                Preco = produto.Preco,
                Quantidade = produto.Quantidade
            };

            return Ok(response);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var existingProduto = await _context.Produtos.FirstOrDefaultAsync(p => p.Id == id);

            if (existingProduto == null)
            {
                return NotFound($"Produto com ID {id} não encontrado.");
            }

            _context.Produtos.Remove(existingProduto);
            await _context.SaveChangesAsync();

            return Ok($"Produto com ID {id} removido com sucesso.");
        }
    }
}