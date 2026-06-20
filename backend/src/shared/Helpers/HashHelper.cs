using System.Security.Cryptography;
using System.Text;

namespace Portfolio.Api.Shared.Helpers
{
    public static class HashHelper
    {
        public static string hashPassword(string password)
        {
            using var sha256 = SHA256.Create();
            var bytes = sha256.ComputeHash(Encoding.UTF8.GetBytes(password));
            var builder = new StringBuilder();
            foreach (var b in bytes)
            {
                builder.Append(b.ToString("x2"));
            }
            return builder.ToString();
        }

        public static bool verifyPassword(string password, string hashedPassword)
        {
            return hashPassword(password) == hashedPassword;
        }
    }
}
