using Microsoft.EntityFrameworkCore;
using ControleEstoque.API.Data;

var builder = WebApplication.CreateBuilder(args);
// Adicionar Interfaces Externa na mesma rede, para que o sistema possa se comunicar com outros sistemas
builder.WebHost.UseUrls(
    "http://0.0.0.0:5286",
    "https://0.0.0.0:7191");

// Adiciona suporte aos Controllers
builder.Services.AddControllers();

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// 
builder.Services.AddCors(options =>
{
    options.AddPolicy("MinhaPoliticaCors", policy =>
    {
        policy
            .AllowAnyOrigin()
            .AllowAnyMethod()
            .AllowAnyHeader();
    });
});

// Adiciona Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Habilita Swagger
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

// app.UseHttpsRedirection();
app.UseCors("MinhaPoliticaCors");
app.UseAuthorization();
app.MapControllers();
app.Run();