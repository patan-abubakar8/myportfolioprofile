namespace Portfolio.Api.Application.Services
{
    public interface IAuthService
    {
        string? login(string username, string password);
    }
}
