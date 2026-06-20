using System.Collections.Generic;
using System.Threading.Tasks;
using Portfolio.Api.Domain.Entities;

namespace Portfolio.Api.Domain.Interfaces
{
    public interface IProjectRepository
    {
        Task<IEnumerable<Project>> GetAllAsync();
        Task<Project?> GetByIdAsync(int id);
        Task AddAsync(Project project);
        Task UpdateAsync(Project project);
        Task DeleteAsync(Project project);
        Task<bool> ExistsAsync(int id);
        Task<int> CountAsync();
    }
}
