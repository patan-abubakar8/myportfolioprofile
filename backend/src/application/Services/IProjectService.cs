using System.Collections.Generic;
using System.Threading.Tasks;
using Portfolio.Api.Domain.Entities;

namespace Portfolio.Api.Application.Services
{
    public interface IProjectService
    {
        Task<IEnumerable<Project>> GetAllProjectsAsync();
        Task<Project?> GetProjectByIdAsync(int id);
        Task<Project> CreateProjectAsync(Project project);
        Task<bool> UpdateProjectAsync(int id, Project project);
        Task<bool> DeleteProjectAsync(int id);
        Task<int> GetProjectsCountAsync();
    }
}
