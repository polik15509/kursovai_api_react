using Microsoft.EntityFrameworkCore;
using DigitalCardsAPI.Data;

var builder = WebApplication.CreateBuilder(args);

// 1. Подключаем PostgreSQL
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

// 2. Добавляем контроллеры
builder.Services.AddControllers();

// 3. Настройка CORS (разрешаем React стучаться к API)
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp",
        policy =>
        {
            policy.WithOrigins("http://localhost:5173")
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

// 4. Swagger (теперь ошибки быть не должно)
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// 5. Используем Swagger только при разработке
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("AllowReactApp"); // Обязательно до маппинга контроллеров!

app.UseAuthorization();

app.MapControllers();

app.Run();