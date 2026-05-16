using Microsoft.EntityFrameworkCore;
using DigitalCardsAPI.Models;

namespace DigitalCardsAPI.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Card> Cards { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Используем КОНКРЕТНУЮ дату, а не DateTime.UtcNow
            var fixedDate = new DateTime(2024, 01, 01, 0, 0, 0, DateTimeKind.Utc);

            modelBuilder.Entity<Card>().HasData(
                new Card
                {
                    Id = 1,
                    FirstName = "Иван",
                    LastName = "Иванов",
                    Company = "IT Solutions",
                    Position = "Frontend Developer",
                    Email = "ivan@itsolutions.ru",
                    Phone = "+7 (999) 123-45-67",
                    CreatedAt = fixedDate // <--- ИСПРАВЛЕНО ЗДЕСЬ
                },
                new Card
                {
                    Id = 2,
                    FirstName = "Анна",
                    LastName = "Смирнова",
                    Company = "Design Studio",
                    Position = "UI/UX Дизайнер",
                    Email = "anna@designstudio.ru",
                    Phone = "+7 (999) 765-43-21",
                    CreatedAt = fixedDate // <--- ИСПРАВЛЕНО ЗДЕСЬ
                },
                new Card
                {
                    Id = 3,
                    FirstName = "Петр",
                    LastName = "Алексеев",
                    Company = "DataCorp",
                    Position = "Data Scientist",
                    Email = "petr@datacorp.ru",
                    Phone = "+7 (999) 111-22-33",
                    CreatedAt = fixedDate // <--- ИСПРАВЛЕНО ЗДЕСЬ
                }
            );
        }
    }
}