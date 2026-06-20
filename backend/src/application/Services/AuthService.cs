using System.Linq;
using Microsoft.Extensions.Configuration;
using Portfolio.Api.Infrastructure.Data;
using Portfolio.Api.Shared.Helpers;

namespace Portfolio.Api.Application.Services
{
    public class AuthService : IAuthService
    {
        private readonly AppDbContext _context;
        private readonly IConfiguration _configuration;

        public AuthService(AppDbContext context, IConfiguration configuration)
        {
            _context = context;
            _configuration = configuration;
        }

        public string? login(string username, string password)
        {
            var user = _context.Users.FirstOrDefault(u => u.Username == username);
            if (user == null || !HashHelper.verifyPassword(password, user.PasswordHash))
            {
                return null;
            }

            var secretKey = _configuration["Jwt:SecretKey"] ?? "supersecretportfoliojwtkeywith32characters!";
            var issuer = _configuration["Jwt:Issuer"] ?? "PortfolioApi";
            var audience = _configuration["Jwt:Audience"] ?? "PortfolioClients";
            var expireMinutes = int.Parse(_configuration["Jwt:ExpireMinutes"] ?? "60");

            return JwtHelper.generateToken(user, secretKey, issuer, audience, expireMinutes);
        }
    }
}
